import { describe, expect, it, vi } from 'vitest';
import { AccessControlFacade } from '../../src/services/AccessControlFacade';
import type { AuthService } from '../../src/services/AuthService';

function buildFacade(authServiceMock: Record<string, any>) {
  const facade = new AccessControlFacade();
  (facade as unknown as { authService: AuthService }).authService = authServiceMock as unknown as AuthService;
  return facade;
}

describe('RF-6 | AccessControlFacade', () => {
  it('RF6-UT-10: impide crear usuarios cuando la sesión no tiene permiso users:manage', async () => {
    const authMock = {
      verifySession: vi.fn().mockResolvedValue(null),
      hasPermission: vi.fn(),
      createUser: vi.fn()
    };
    const facade = buildFacade(authMock);

    await expect(
      facade.createUser('nuevo@banco.com', 'password123', 'ejecutivo', 'session-invalida')
    ).rejects.toThrow('No tiene permisos para crear usuarios');

    expect(authMock.createUser).not.toHaveBeenCalled();
    expect(authMock.hasPermission).not.toHaveBeenCalled();
  });

  it('RF6-UT-11: permite crear usuarios cuando la sesión tiene permiso users:manage', async () => {
    const createdUser = { email: 'nuevo@banco.com', role: 'ejecutivo' };
    const authMock = {
      verifySession: vi.fn().mockResolvedValue({ role: 'gerencia' }),
      hasPermission: vi.fn().mockResolvedValue(true),
      createUser: vi.fn().mockResolvedValue(createdUser)
    };
    const facade = buildFacade(authMock);

    const result = await facade.createUser(
      'nuevo@banco.com', 'password123', 'ejecutivo', 'session-gerencia'
    );

    expect(result).toEqual(createdUser);
    expect(authMock.hasPermission).toHaveBeenCalledWith('gerencia', 'users', 'manage');
    expect(authMock.createUser).toHaveBeenCalledWith(
      'nuevo@banco.com', 'password123', 'ejecutivo'
    );
  });

  it('RF6-UT-12: un usuario sin permiso de gestión no puede actualizar a otra persona', async () => {
    const session = { role: 'ejecutivo', userId: { toString: () => 'user-1' } };
    const authMock = {
      verifySession: vi.fn().mockResolvedValue(session),
      hasPermission: vi.fn().mockResolvedValue(false),
      updateUser: vi.fn()
    };
    const facade = buildFacade(authMock);

    await expect(
      facade.updateUser('user-2', { role: 'gerencia' } as any, 'session-ejecutivo')
    ).rejects.toThrow('No tiene permisos para actualizar este usuario');

    expect(authMock.updateUser).not.toHaveBeenCalled();
  });

  it('RF6-UT-13: limita la actualización propia de un ejecutivo al campo lastLogin', async () => {
    const session = { role: 'ejecutivo', userId: { toString: () => 'user-1' } };
    const updates = { role: 'gerencia', isActive: false, lastLogin: new Date('2026-01-01T00:00:00Z') };
    const authMock = {
      verifySession: vi.fn().mockResolvedValue(session),
      hasPermission: vi.fn().mockResolvedValue(false),
      updateUser: vi.fn().mockResolvedValue({ _id: 'user-1' })
    };
    const facade = buildFacade(authMock);

    await facade.updateUser('user-1', updates as any, 'session-ejecutivo');

    expect(authMock.updateUser).toHaveBeenCalledWith('user-1', {
      lastLogin: updates.lastLogin
    });
  });
});
