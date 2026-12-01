// RF-5 Exportación y reportes consolidados - Pruebas de integración
// Responsable: Natalia Sofía Rodríguez Solano
// Se monta el ExportController real en Express y se llama la API por HTTP.
// Se verifica el efecto (el archivo generado), no solo el código de respuesta.
// No requiere MongoDB: el módulo de exportación no usa la base de datos.

import { describe, it, expect, beforeAll } from 'vitest';
import express from 'express';
import request from 'supertest';
import ExcelJS from 'exceljs';
import ExportController from '../../src/controllers/ExportController';
import { kpisSinteticos, filtrosEdad30a40, pngMinimo } from '../fixtures/rf5-kpis';

let app: express.Express;

beforeAll(() => {
  app = express();
  app.use(express.json({ limit: '10mb' }));
  app.use('/exports', new ExportController().router);
});

describe('RF-5 API /exports', () => {
  it('RF5-INT-01: POST /exports/:id/excel devuelve un .xlsx cuyo contenido coincide con los KPI enviados', async () => {
    const res = await request(app)
      .post('/exports/ds-prueba/excel')
      .send({ kpis: kpisSinteticos, filters: [] });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.filename).toBe('dataset-ds-prueba-report.xlsx');

    const wb = new ExcelJS.Workbook();
    await wb.xlsx.load(Buffer.from(res.body.data, 'base64'));
    const resumen = wb.getWorksheet('Resumen Global')!;
    expect(resumen.getCell('B2').value).toBe(kpisSinteticos.conv_global.rate);
    expect(resumen.getCell('B4').value).toBe(kpisSinteticos.conv_global.total);
  });

  it('RF5-INT-02: POST /exports/:id/csv devuelve los KPI del dataset (no datos de ejemplo)', async () => {
    const res = await request(app)
      .post('/exports/ds-prueba/csv')
      .send({ kpis: kpisSinteticos, filters: [] });

    expect(res.status).toBe(200);
    const csv = Buffer.from(res.body.data, 'base64').toString('utf-8');
    expect(csv).not.toContain('Example');
    expect(csv).toContain('0.25'); // tasa de conversión enviada
  });

  it('RF5-INT-03: POST /exports/:id/pdf con una imagen devuelve un PDF válido', async () => {
    const res = await request(app)
      .post('/exports/ds-prueba/pdf')
      .field('kpis', JSON.stringify({ data: kpisSinteticos }))
      .attach('images', pngMinimo, { filename: 'dashboard.png', contentType: 'image/png' });

    expect(res.status).toBe(200);
    const pdf = Buffer.from(res.body.data, 'base64');
    expect(pdf.subarray(0, 4).toString()).toBe('%PDF');
  });

  it('RF5-INT-04: POST /exports/:id/pdf sin imágenes responde 400 (error de la persona usuaria, no del servidor)', async () => {
    const res = await request(app).post('/exports/ds-prueba/pdf').field('kpis', '{}');
    expect(res.status).toBe(400);
  });

  it('RF5-INT-05: POST /exports/:id/excel sin cuerpo responde 400', async () => {
    const res = await request(app).post('/exports/ds-prueba/excel').send();
    expect(res.status).toBe(400);
  });

  it('RF5-INT-06: el Excel generado con filtros indica cuáles filtros se aplicaron', async () => {
    const res = await request(app)
      .post('/exports/ds-prueba/excel')
      .send({ kpis: kpisSinteticos, filters: filtrosEdad30a40 });

    const wb = new ExcelJS.Workbook();
    await wb.xlsx.load(Buffer.from(res.body.data, 'base64'));
    const nombresHojas = wb.worksheets.map((h) => h.name.toLowerCase()).join(' ');
    const resumen = wb.getWorksheet('Resumen Global')!;
    const textoResumen = JSON.stringify(resumen.getSheetValues()).toLowerCase();
    expect(nombresHojas + ' ' + textoResumen).toMatch(/filtro/);
  });
});
