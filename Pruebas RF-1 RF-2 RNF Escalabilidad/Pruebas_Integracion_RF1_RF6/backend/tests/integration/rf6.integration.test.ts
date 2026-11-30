import express from 'express';
import type { AddressInfo } from 'node:net';
import type { Server } from 'node:http';
import mongoose from 'mongoose';
import * as bcrypt from 'bcryptjs';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import AuthController from '../../src/controllers/AuthController';
import { Permission, Session, User } from '../../src/models/User';

const REQUIRED_DB_NAME = 'qa_integration_test';
const mongoTestUri = process.env.MONGODB_TEST_URI;

function validateTestDatabaseUri(uri: string): void {
  let parsed: URL;
  try {
    parsed = new URL(uri);
  } catch {
    throw new Error('MONGODB_TEST_URI debe ser una URI válida de MongoDB.');
  }
  const databaseName = decodeURIComponent(parsed.pathname.replace(/^\//, '').split('/')[0] || '');
  if (databaseName !== REQUIRED_DB_NAME) {
    throw new Error(`Seguridad: las pruebas RF-6 solo pueden usar la base '${REQUIRED_DB_NAME}'. URI recibida con otra base.`);
  }
}

describe.skipIf(!mongoTestUri)('Integración RF-6: AuthController + AccessControlFacade + AuthService + MongoDB', () => {
  let server: Server | undefined;
  let baseUrl: string;
  let managerId: string;
  let executiveId: string;

  beforeAll(async () => {
    validateTestDatabaseUri(mongoTestUri!);
    await mongoose.connect(mongoTestUri!);
    if (mongoose.connection.name !== REQUIRED_DB_NAME) {
      throw new Error(`Conexión rechazada: la base activa no es ${REQUIRED_DB_NAME}.`);
    }
    await mongoose.connection.dropDatabase();
  });

  beforeEach(async () => {
    await Promise.all([
      User.deleteMany({}),
      Session.deleteMany({}),
      Permission.deleteMany({}),
    ]);

    const [manager, executive] = await User.create([
      {
        email: 'gerencia@qa.local',
        password: await bcrypt.hash('Gerencia-QA-123!', 10),
        role: 'gerencia',
        isActive: true,
      },
      {
        email: 'ejecutivo@qa.local',
        password: await bcrypt.hash('Ejecutivo-QA-123!', 10),
        role: 'ejecutivo',
        isActive: true,
      },
    ]);
    managerId = manager._id.toString();
    executiveId = executive._id.toString();

    // Fixture explícito: representa la configuración RBAC existente en MongoDB.
    await Permission.create([
      { role: 'gerencia', resource: 'users', actions: ['read', 'write', 'delete', 'manage'] },
      { role: 'ejecutivo', resource: 'users', actions: ['read'] },
    ]);

    const app = express();
    app.use(express.json());
    app.use('/auth', new AuthController().router);
    server = app.listen(0, '127.0.0.1');
    await new Promise<void>((resolve, reject) => {
      server?.once('listening', resolve);
      server?.once('error', reject);
    });
    const address = server.address() as AddressInfo;
    baseUrl = `http://127.0.0.1:${address.port}`;
    vi.spyOn(console, 'log').mockImplementation(() => undefined);
  });

  afterEach(async () => {
    vi.restoreAllMocks();
    if (server) {
      await new Promise<void>((resolve, reject) => {
        server!.close((error) => error ? reject(error) : resolve());
      });
      server = undefined;
    }
  });

  afterAll(async () => {
    if (mongoose.connection.readyState === 1) {
      await mongoose.connection.dropDatabase();
      await mongoose.disconnect();
    }
  });

  async function login(email: string, password: string): Promise<{ sessionId: string }> {
    const response = await fetch(`${baseUrl}/auth/login`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    expect(response.status).toBe(200);
    return await response.json() as { sessionId: string };
  }

  it('RF6-INT-01 crea una sesión persistente al iniciar sesión y la invalida al cerrar sesión', async () => {
    const loginResult = await login('gerencia@qa.local', 'Gerencia-QA-123!');

    // Efectos secundarios de autenticación: lastLogin y Session almacenados en MongoDB.
    const storedUser = await User.findById(managerId);
    expect(storedUser?.lastLogin).toBeInstanceOf(Date);

    const storedSession = await Session.findById(loginResult.sessionId);
    expect(storedSession).not.toBeNull();
    expect(storedSession?.isActive).toBe(true);
    expect(storedSession?.userId.toString()).toBe(managerId);

    const logoutResponse = await fetch(`${baseUrl}/auth/logout`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ sessionId: loginResult.sessionId }),
    });
    expect(logoutResponse.status).toBe(200);

    const inactiveSession = await Session.findById(loginResult.sessionId);
    expect(inactiveSession?.isActive).toBe(false);

    const profileResponse = await fetch(`${baseUrl}/auth/profile`, {
      headers: { 'x-session-id': loginResult.sessionId },
    });
    expect(profileResponse.status).toBe(401);
  });

  it('RF6-INT-02 permite a Gerencia crear un usuario persistido y bloquea la misma operación a Ejecutivo', async () => {
    const managerSession = await login('gerencia@qa.local', 'Gerencia-QA-123!');

    const createResponse = await fetch(`${baseUrl}/auth/users`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-session-id': managerSession.sessionId,
      },
      body: JSON.stringify({
        email: 'nuevo.ejecutivo@qa.local',
        password: 'Nuevo-Ejecutivo-123!',
        role: 'ejecutivo',
      }),
    });
    expect(createResponse.status).toBe(201);

    // Efectos secundarios: el usuario queda en MongoDB y la contraseña no se guarda en claro.
    const persistedUser = await User.findOne({ email: 'nuevo.ejecutivo@qa.local' });
    expect(persistedUser).not.toBeNull();
    expect(persistedUser?.role).toBe('ejecutivo');
    expect(persistedUser?.password).not.toBe('Nuevo-Ejecutivo-123!');
    expect(await bcrypt.compare('Nuevo-Ejecutivo-123!', persistedUser!.password)).toBe(true);

    const executiveSession = await login('ejecutivo@qa.local', 'Ejecutivo-QA-123!');
    const deniedResponse = await fetch(`${baseUrl}/auth/users`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-session-id': executiveSession.sessionId,
      },
      body: JSON.stringify({
        email: 'usuario.no.autorizado@qa.local',
        password: 'No-Autorizado-123!',
        role: 'ejecutivo',
      }),
    });
    expect(deniedResponse.status).toBe(403);
    expect(await User.findOne({ email: 'usuario.no.autorizado@qa.local' })).toBeNull();
    expect(await User.countDocuments({ _id: executiveId })).toBe(1);
  });
});
