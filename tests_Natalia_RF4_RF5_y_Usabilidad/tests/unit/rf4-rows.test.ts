// RF-4 Explorador tabular de datos - Pruebas unitarias
// Responsable: Natalia Sofía Rodríguez Solano
// Se prueba DashboardController.getRows (la operación que alimenta la vista Tabla)
// de forma aislada: el repositorio se reemplaza por un doble en memoria y la
// petición y respuesta HTTP se simulan. No usa red, disco ni base de datos.

import { describe, it, expect, vi } from 'vitest';
import DashboardController from '../../src/controllers/DashboardController';
import { filasValidas, filtroEdad30a40 } from '../fixtures/rf4-rows';

// Filas ya normalizadas como las devuelve el repositorio.
const filas = filasValidas.map((f) => ({ ...f }));

function crearControlador(repo: any) {
  return new DashboardController(repo, {} as any);
}

function repoConFilas(rows: any[]) {
  return { readRows: vi.fn().mockResolvedValue(rows) };
}

function repoSinDataset() {
  return { readRows: vi.fn().mockRejectedValue(new Error('Dataset not found')) };
}

async function llamarGetRows(ctrl: any, id: string, body: any) {
  const res: any = { statusCode: 200, body: undefined };
  res.status = (c: number) => { res.statusCode = c; return res; };
  res.json = (b: any) => { res.body = b; return res; };
  await ctrl.getRows({ params: { id }, body }, res);
  return res;
}

describe('RF-4 DashboardController.getRows', () => {
  it('RF4-UT-01: sin filtros devuelve todas las filas del dataset y su conteo', async () => {
    const repo = repoConFilas(filas);
    const res = await llamarGetRows(crearControlador(repo), 'ds-1', {});
    expect(repo.readRows).toHaveBeenCalledWith('ds-1');
    expect(res.statusCode).toBe(200);
    expect(res.body.count).toBe(5);
    expect(res.body.rows).toHaveLength(5);
    expect(res.body.appliedFilters).toEqual([]);
  });

  it('RF4-UT-02: el filtro Edad 30-40 incluye los límites 30 y 40 y excluye 29 y 41', async () => {
    const res = await llamarGetRows(crearControlador(repoConFilas(filas)), 'ds-1', { filters: [filtroEdad30a40] });
    expect(res.statusCode).toBe(200);
    expect(res.body.rows.map((r: any) => r.age)).toEqual([30, 35, 40]);
    expect(res.body.count).toBe(3);
    expect(res.body.appliedFilters).toEqual([filtroEdad30a40]);
  });

  it('RF4-UT-03: filtros de columnas distintas se combinan con Y (job technician y contact cellular)', async () => {
    const filters = [
      { type: 'eq', column: 'job', value: 'technician' },
      { type: 'eq', column: 'contact', value: 'cellular' },
    ];
    const res = await llamarGetRows(crearControlador(repoConFilas(filas)), 'ds-1', { filters });
    // technician Y cellular: edades 30 y 40
    expect(res.body.rows.map((r: any) => r.age)).toEqual([30, 40]);
  });

  it('RF4-UT-04: un filtro con tipo desconocido se rechaza con 400', async () => {
    const res = await llamarGetRows(crearControlador(repoConFilas(filas)), 'ds-1', {
      filters: [{ type: 'contiene', column: 'age', value: 30 }],
    });
    expect(res.statusCode).toBe(400);
  });

  it('RF4-UT-05: un dataset inexistente responde 404', async () => {
    const res = await llamarGetRows(crearControlador(repoSinDataset()), 'no-existe', {});
    expect(res.statusCode).toBe(404);
  });
});
