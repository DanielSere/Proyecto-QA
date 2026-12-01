// RF-5 Exportación y reportes consolidados - Pruebas unitarias
// Responsable: Natalia Sofía Rodríguez Solano
// Se prueban los exportadores de forma aislada, sin servidor ni base de datos.

import { describe, it, expect } from 'vitest';
import ExcelJS from 'exceljs';
import JSZip from 'jszip';
import { ExcelExporter } from '../../src/models/export/excel-exporter';
import { CSVExporter } from '../../src/models/export/csv-exporter';
import { PDFExporter } from '../../src/models/export/pdf-exporter';
import { kpisSinteticos, filtrosEdad30a40, pngMinimo } from '../fixtures/rf5-kpis';

async function leerExcel(buffer: Buffer) {
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.load(buffer);
  return wb;
}

describe('RF-5 ExcelExporter', () => {
  it('RF5-UT-01: genera un libro Excel con las 11 hojas de KPI', async () => {
    const buffer = await new ExcelExporter().generate({ kpis: kpisSinteticos });
    const wb = await leerExcel(buffer);
    expect(wb.worksheets.map((h) => h.name)).toEqual([
      'Resumen Global',
      'Conversión por Trabajo',
      'Conversión por Mes',
      'Conversión por Edad',
      'Éxito por Canal',
      'Contactos por Mes',
      'Contactos por Trabajo',
      'Impacto Poutcome',
      'Eficiencia por Campaña',
      'Series Campañas',
      'Intentos Relativos',
    ]);
  });

  it('RF5-UT-02: la hoja Resumen Global contiene los mismos KPI que recibió', async () => {
    const wb = await leerExcel(await new ExcelExporter().generate({ kpis: kpisSinteticos }));
    const hoja = wb.getWorksheet('Resumen Global')!;
    expect(hoja.getRow(1).values).toEqual([, 'Métrica', 'Valor']);
    expect(hoja.getCell('B2').value).toBe(0.25); // Tasa de conversión
    expect(hoja.getCell('B4').value).toBe(100); // Total contactos
    expect(hoja.getCell('B5').value).toBe(180); // Duración promedio
  });

  it('RF5-UT-03: las columnas con datos tienen un ancho visible (no quedan ocultas al abrir en Excel)', async () => {
    // Se revisa el XML interno del .xlsx: si una columna se marca con customWidth
    // pero sin atributo width, Excel la muestra con ancho 0 (oculta).
    const buffer = await new ExcelExporter().generate({ kpis: kpisSinteticos });
    const zip = await JSZip.loadAsync(buffer);
    const hojas = Object.keys(zip.files).filter((f) => /^xl\/worksheets\/sheet\d+\.xml$/.test(f));
    expect(hojas.length).toBe(11);
    for (const ruta of hojas) {
      const xml = await zip.file(ruta)!.async('string');
      const columnas = xml.match(/<col [^>]*\/>/g) ?? [];
      for (const col of columnas) {
        expect(col, `${ruta}: ${col}`).toMatch(/width="\d+(\.\d+)?"/);
      }
    }
  });

  it('RF5-UT-04: el reporte Excel indica los filtros aplicados (SRS RF-5)', async () => {
    const wb = await leerExcel(
      await new ExcelExporter().generate({ kpis: kpisSinteticos, filters: filtrosEdad30a40 })
    );
    const textoCompleto = wb.worksheets
      .flatMap((h) => h.getSheetValues().flat())
      .filter((v) => v !== undefined && v !== null)
      .map((v) => String(v).toLowerCase())
      .join(' ');
    expect(textoCompleto).toMatch(/filtro/);
  });

  it('RF5-UT-05: rechaza una entrada sin KPI con un error controlado', async () => {
    await expect(new ExcelExporter().generate({} as any)).rejects.toThrow();
  });
});

describe('RF-5 CSVExporter', () => {
  it('RF5-UT-06: aplana el objeto de KPI en pares Key,Value', async () => {
    const csv = (await new CSVExporter().generate({ conv_global: { rate: 0.25, total: 100 } })).toString('utf-8');
    const lineas = csv.trim().split('\n');
    expect(lineas[0]).toBe('Key,Value');
    expect(lineas).toContain('conv_global.rate,0.25');
    expect(lineas).toContain('conv_global.total,100');
  });

  it('RF5-UT-07: rechaza un arreglo como entrada', async () => {
    await expect(new CSVExporter().generate([] as any)).rejects.toThrow('non-array JSON object');
  });
});

describe('RF-5 PDFExporter', () => {
  it('RF5-UT-08: genera un PDF válido a partir de una imagen del dashboard', async () => {
    const pdf = await new PDFExporter().generate([pngMinimo]);
    expect(pdf.subarray(0, 4).toString()).toBe('%PDF');
    expect(pdf.length).toBeGreaterThan(500);
  });

  it('RF5-UT-09: rechaza la generación sin imágenes', async () => {
    await expect(new PDFExporter().generate([])).rejects.toThrow('non-empty array');
  });
});
