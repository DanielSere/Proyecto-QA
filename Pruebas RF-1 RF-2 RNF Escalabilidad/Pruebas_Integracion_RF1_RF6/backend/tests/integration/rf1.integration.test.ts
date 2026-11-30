import express from 'express';
import type { AddressInfo } from 'node:net';
import type { Server } from 'node:http';
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import DashboardController from '../../src/controllers/DashboardController';
import { DatasetRepository } from '../../src/services/datasetRepository';
import { StorageService } from '../../src/services/storageService';

const validBankRow = {
  age: '35',
  job: 'admin.',
  marital: 'single',
  education: 'university.degree',
  default: 'no',
  housing: 'yes',
  loan: 'no',
  contact: 'cellular',
  month: 'may',
  day_of_week: 'mon',
  duration: '120',
  campaign: '1',
  pdays: '999',
  previous: '0',
  poutcome: 'nonexistent',
  'emp.var.rate': '-1.8',
  'cons.price.idx': '93.994',
  'cons.conf.idx': '-36.4',
  euribor3m: '4.857',
  'nr.employed': '5191.0',
  y: 'yes',
};

describe('Integración RF-1: DashboardController + DatasetRepository + StorageService', () => {
  let dataDir: string;
  let storage: StorageService;
  let repo: DatasetRepository;
  let server: Server | undefined;
  let baseUrl: string;

  beforeEach(async () => {
    dataDir = await mkdtemp(path.join(os.tmpdir(), 'qa-rf1-integration-'));
    storage = new StorageService(dataDir);
    repo = new DatasetRepository(storage);

    const app = express();
    app.use(express.json({ limit: '10mb' }));
    app.use('/dashboard', new DashboardController(repo, storage).router);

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
    await rm(dataDir, { recursive: true, force: true });
  });

  it('RF1-INT-01 persiste filas válidas, reporte de errores y agregaciones al crear un dataset', async () => {
    const invalidBankRow = { ...validBankRow, contact: 'email' };

    const response = await fetch(`${baseUrl}/dashboard`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        filename: 'clientes.csv',
        ownerId: 'qa-user-01',
        rows: [validBankRow, invalidBankRow],
      }),
    });

    expect(response.status).toBe(201);
    const responseBody = await response.json() as {
      dataset: { id: string; filename: string; ownerId: string; rowsCount: number };
      invalidRows: number;
    };
    const datasetId = responseBody.dataset.id;

    // Efectos secundarios: archivos reales escritos por StorageService.
    const filenames = await readdir(dataDir);
    expect(filenames).toContain(`${datasetId}.json`);
    expect(filenames).toContain(`${datasetId}_aggs.json`);
    expect(filenames).toContain(`${datasetId}_errors.json`);
    expect(responseBody.invalidRows).toBe(1);
    expect(responseBody.dataset.rowsCount).toBe(1);
    expect(responseBody.dataset.filename).toBe('clientes.csv');
    expect(responseBody.dataset.ownerId).toBe('qa-user-01');

    const persistedRows = JSON.parse(
      await readFile(path.join(dataDir, `${datasetId}.json`), 'utf8'),
    ) as Array<Record<string, unknown>>;
    expect(persistedRows).toHaveLength(1);
    expect(persistedRows[0].age).toBe(35);
    expect(persistedRows[0].duration).toBe(120);
    expect(persistedRows[0].pdays).toBeNull();
    expect(persistedRows[0].emp_var_rate).toBe(-1.8);

    const persistedErrors = JSON.parse(
      await readFile(path.join(dataDir, `${datasetId}_errors.json`), 'utf8'),
    ) as Array<{ row: { contact: string } }>;
    expect(persistedErrors).toHaveLength(1);
    expect(persistedErrors[0].row.contact).toBe('email');

    const persistedAggregates = JSON.parse(
      await readFile(path.join(dataDir, `${datasetId}_aggs.json`), 'utf8'),
    ) as { total: number; totalYes: number; conversionRate: number };
    expect(persistedAggregates.total).toBe(1);
    expect(persistedAggregates.totalYes).toBe(1);
    expect(persistedAggregates.conversionRate).toBe(1);

    // Efecto observable entre peticiones: el endpoint recupera los datos guardados.
    const aggregatesResponse = await fetch(`${baseUrl}/dashboard/${datasetId}/aggs`);
    expect(aggregatesResponse.status).toBe(200);
    const aggregateBody = await aggregatesResponse.json() as { aggs: typeof persistedAggregates };
    expect(aggregateBody.aggs.total).toBe(1);
    expect(aggregateBody.aggs.conversionRate).toBe(1);

    const kpisResponse = await fetch(`${baseUrl}/dashboard/${datasetId}/kpis`);
    expect(kpisResponse.status).toBe(200);
    const kpiBody = await kpisResponse.json() as {
      kpis: { conv_global: { rate: number; yes: number; total: number } };
    };
    expect(kpiBody.kpis.conv_global).toEqual({ rate: 1, yes: 1, total: 1 });

    const listResponse = await fetch(`${baseUrl}/dashboard/`);
    const listedDatasets = await listResponse.json() as Array<{ id: string }>;
    expect(listedDatasets.some((dataset) => dataset.id === datasetId)).toBe(true);
  });

  it('RF1-INT-03 rechaza desde la API una edad fuera del rango definido por el SRS', async () => {
    const outOfRangeRow = { ...validBankRow, age: '16' };

    const response = await fetch(`${baseUrl}/dashboard`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        filename: 'clientes_edad_fuera_rango.csv',
        ownerId: 'qa-user-01',
        rows: [outOfRangeRow],
      }),
    });

    expect(response.status).toBe(201);
    const responseBody = await response.json() as {
      dataset: { id: string; rowsCount: number };
      invalidRows: number;
    };

    // El SRS establece una edad mínima de 17 años. El caso debe detectar si la
    // validación se pierde entre el endpoint y el esquema BankRowSchema.
    expect(responseBody.invalidRows).toBe(1);
    expect(responseBody.dataset.rowsCount).toBe(0);

    const datasetId = responseBody.dataset.id;
    const persistedRows = JSON.parse(
      await readFile(path.join(dataDir, `${datasetId}.json`), 'utf8'),
    ) as unknown[];
    const persistedErrors = JSON.parse(
      await readFile(path.join(dataDir, `${datasetId}_errors.json`), 'utf8'),
    ) as Array<{ row: { age: string } }>;
    expect(persistedRows).toHaveLength(0);
    expect(persistedErrors).toHaveLength(1);
    expect(persistedErrors[0].row.age).toBe('16');
  });

  it('RF1-INT-02 rechaza una solicitud incompleta sin guardar archivos ni metadatos', async () => {
    const response = await fetch(`${baseUrl}/dashboard`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ rows: [validBankRow] }),
    });

    expect(response.status).toBe(400);
    expect(await response.json()).toMatchObject({ error: 'filename and rows[] required' });

    // Efectos secundarios esperados: no debe crearse ningún recurso.
    expect(await repo.listAllMetadata()).toHaveLength(0);
    expect(await readdir(dataDir)).toHaveLength(0);
  });
});
