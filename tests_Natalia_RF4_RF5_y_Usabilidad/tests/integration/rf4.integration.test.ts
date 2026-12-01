// RF-4 Explorador tabular de datos - Pruebas de integración
// Responsable: Natalia Sofía Rodríguez Solano
// Se monta el DashboardController real con el DatasetRepository y el StorageService
// reales sobre una carpeta temporal. Se llama la API por HTTP y se verifica el
// efecto en el almacenamiento (archivos JSON), no solo la respuesta.
// No requiere MongoDB: estas rutas guardan los datos en archivos.

import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import express from 'express';
import request from 'supertest';
import fs from 'fs/promises';
import os from 'os';
import path from 'path';
import DashboardController from '../../src/controllers/DashboardController';
import { DatasetRepository } from '../../src/services/datasetRepository';
import { StorageService } from '../../src/services/storageService';
import { filasValidas, filaInvalida, filtroEdad30a40 } from '../fixtures/rf4-rows';

let app: express.Express;
let carpeta: string;
let datasetId: string;

beforeAll(async () => {
  carpeta = await fs.mkdtemp(path.join(os.tmpdir(), 'rf4-'));
  const storage = new StorageService(carpeta);
  const repo = new DatasetRepository(storage);
  app = express();
  app.use(express.json({ limit: '10mb' }));
  app.use('/dashboard', new DashboardController(repo, storage).router);
});

afterAll(async () => {
  await fs.rm(carpeta, { recursive: true, force: true });
});

describe('RF-4 API /dashboard', () => {
  it('RF4-INT-01: POST /dashboard guarda solo las filas válidas en el almacenamiento', async () => {
    const res = await request(app)
      .post('/dashboard')
      .send({ filename: 'sintetico-rf4.csv', rows: [...filasValidas, filaInvalida] });

    expect(res.status).toBe(201);
    expect(res.body.invalidRows).toBe(1);
    datasetId = res.body.dataset.id;

    // Efecto en almacenamiento: <id>.json con 5 filas y <id>_errors.json con 1
    const guardadas = JSON.parse(await fs.readFile(path.join(carpeta, `${datasetId}.json`), 'utf8'));
    const errores = JSON.parse(await fs.readFile(path.join(carpeta, `${datasetId}_errors.json`), 'utf8'));
    expect(guardadas).toHaveLength(5);
    expect(errores).toHaveLength(1);
    expect(guardadas[0].emp_var_rate).toBe(1.1); // nombre de columna normalizado
  });

  it('RF4-INT-02: POST /dashboard/:id/rows sin filtros devuelve las mismas filas guardadas', async () => {
    const res = await request(app).post(`/dashboard/${datasetId}/rows`).send({});
    const guardadas = JSON.parse(await fs.readFile(path.join(carpeta, `${datasetId}.json`), 'utf8'));
    expect(res.status).toBe(200);
    expect(res.body.count).toBe(5);
    expect(res.body.rows).toEqual(guardadas);
  });

  it('RF4-INT-03: POST /dashboard/:id/rows con Edad 30-40 devuelve solo los registros filtrados', async () => {
    const res = await request(app).post(`/dashboard/${datasetId}/rows`).send({ filters: [filtroEdad30a40] });
    expect(res.status).toBe(200);
    expect(res.body.count).toBe(3);
    expect(res.body.rows.every((r: any) => r.age >= 30 && r.age <= 40)).toBe(true);
  });

  it('RF4-INT-04: la fila con pdays=999 conserva el valor original para exportarlo', async () => {
    const res = await request(app).post(`/dashboard/${datasetId}/rows`).send({});
    // El dataset original indica 999 (no contactado). La tabla y la exportación lo reciben de aquí.
    expect(res.body.rows[0].pdays).toBe(999);
  });

  it('RF4-INT-05: GET /dashboard expone el nombre del dataset en el campo que usa la exportación', async () => {
    const res = await request(app).get('/dashboard');
    const ds = res.body.find((d: any) => d.id === datasetId);
    // La vista Tabla arma el nombre del archivo exportado con currentDataset.name
    expect(ds.name).toBe('sintetico-rf4.csv');
  });

  it('RF4-INT-06: POST /dashboard/:id/rows de un dataset inexistente responde 404', async () => {
    const res = await request(app).post('/dashboard/no-existe/rows').send({});
    expect(res.status).toBe(404);
  });
});
