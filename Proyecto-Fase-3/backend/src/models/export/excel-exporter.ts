import { Exporter } from '../exporter';
import ExcelJS from 'exceljs';

export class ExcelExporter extends Exporter<object> {
  async generate(data: any): Promise<Buffer> {
    this.validateData(data);

    const workbook = new ExcelJS.Workbook();
    
    // Crear hojas específicas para cada categoría de KPIs
    this.createSummarySheet(workbook, data.kpis);
    this.createConversionByJobSheet(workbook, data.kpis.conv_by_job);
    this.createConversionByMonthSheet(workbook, data.kpis.conv_by_month);
    this.createConversionByAgeSheet(workbook, data.kpis.conv_by_age);
    this.createSuccessByChannelSheet(workbook, data.kpis.success_by_channel);
    this.createContactsSheets(workbook, data.kpis);
    this.createPoutcomeSheet(workbook, data.kpis.poutcome_impact);
    this.createCampaignAnalysisSheets(workbook, data.kpis.eff_by_campaign);
    this.createRelativeAttemptsSheet(workbook, data.kpis.conv_rel_attempts_default);

    const buffer = await workbook.xlsx.writeBuffer();
    return Buffer.from(buffer);
  }

  private createSummarySheet(workbook: ExcelJS.Workbook, kpis: any): void {
    const worksheet = workbook.addWorksheet('Resumen Global');
    
    // Encabezados
    worksheet.addRow(['Métrica', 'Valor']);
    worksheet.addRow(['Tasa de Conversión Global', kpis.conv_global.rate]);
    worksheet.addRow(['Conversiones Sí', kpis.conv_global.yes]);
    worksheet.addRow(['Total Contactos', kpis.conv_global.total]);
    worksheet.addRow(['Duración Promedio', kpis.avg_duration]);
    worksheet.addRow(['Éxito por Contacto', kpis.success_per_contact.rate]);
    worksheet.addRow(['Éxitos Totales', kpis.success_per_contact.successes]);
    worksheet.addRow(['Total de Contactos', kpis.success_per_contact.totalContacts]);

    this.formatSheet(worksheet);
  }

  private createConversionByJobSheet(workbook: ExcelJS.Workbook, convByJob: any): void {
    const worksheet = workbook.addWorksheet('Conversión por Trabajo');
    
    worksheet.addRow(['Trabajo', 'Tasa de Conversión', 'Sí', 'Total']);
    
    Object.entries(convByJob).forEach(([job, data]: [string, any]) => {
      worksheet.addRow([job, data.rate, data.yes, data.total]);
    });

    this.formatSheet(worksheet);
  }

  private createConversionByMonthSheet(workbook: ExcelJS.Workbook, convByMonth: any): void {
    const worksheet = workbook.addWorksheet('Conversión por Mes');
    
    worksheet.addRow(['Mes', 'Tasa de Conversión', 'Sí', 'Total']);
    
    Object.entries(convByMonth).forEach(([month, data]: [string, any]) => {
      worksheet.addRow([month, data.rate, data.yes, data.total]);
    });

    this.formatSheet(worksheet);
  }

  private createConversionByAgeSheet(workbook: ExcelJS.Workbook, convByAge: any): void {
    const worksheet = workbook.addWorksheet('Conversión por Edad');
    
    worksheet.addRow(['Grupo de Edad', 'Tasa de Conversión', 'Sí', 'Total']);
    
    Object.entries(convByAge).forEach(([ageGroup, data]: [string, any]) => {
      worksheet.addRow([ageGroup, data.rate, data.yes, data.total]);
    });

    this.formatSheet(worksheet);
  }

  private createSuccessByChannelSheet(workbook: ExcelJS.Workbook, successByChannel: any): void {
    const worksheet = workbook.addWorksheet('Éxito por Canal');
    
    worksheet.addRow(['Canal', 'Tasa de Éxito', 'Sí', 'Total']);
    
    Object.entries(successByChannel).forEach(([channel, data]: [string, any]) => {
      worksheet.addRow([channel, data.rate, data.yes, data.total]);
    });

    this.formatSheet(worksheet);
  }

  private createContactsSheets(workbook: ExcelJS.Workbook, kpis: any): void {
    // Contactos por Mes
    const monthSheet = workbook.addWorksheet('Contactos por Mes');
    monthSheet.addRow(['Mes', 'Número de Contactos']);
    
    Object.entries(kpis.contacts_by_month).forEach(([month, contacts]: [string, any]) => {
      monthSheet.addRow([month, contacts]);
    });
    this.formatSheet(monthSheet);

    // Contactos por Trabajo
    const jobSheet = workbook.addWorksheet('Contactos por Trabajo');
    jobSheet.addRow(['Trabajo', 'Número de Contactos']);
    
    Object.entries(kpis.contacts_by_job_top10).forEach(([job, contacts]: [string, any]) => {
      jobSheet.addRow([job, contacts]);
    });
    this.formatSheet(jobSheet);
  }

  private createPoutcomeSheet(workbook: ExcelJS.Workbook, poutcome: any): void {
    const worksheet = workbook.addWorksheet('Impacto Poutcome');
    
    worksheet.addRow(['Resultado Previo', 'Tasa de Conversión', 'Sí', 'Total']);
    
    Object.entries(poutcome).forEach(([outcome, data]: [string, any]) => {
      worksheet.addRow([outcome, data.rate, data.yes, data.total]);
    });

    this.formatSheet(worksheet);
  }

  private createCampaignAnalysisSheets(workbook: ExcelJS.Workbook, effByCampaign: any): void {
    // Resumen de Campañas
    const summarySheet = workbook.addWorksheet('Eficiencia por Campaña');
    summarySheet.addRow(['Métrica', 'Valor']);
    summarySheet.addRow(['Total Filas', effByCampaign.summary.totalRows]);
    summarySheet.addRow(['Total Sí', effByCampaign.summary.totalYes]);
    summarySheet.addRow(['Total Campañas', effByCampaign.summary.totalCampaignsSummed]);
    summarySheet.addRow(['Eficiencia Global', effByCampaign.summary.globalEfficiency]);
    
    summarySheet.addRow([]); // Línea en blanco
    
    // Grupos de Campañas
    summarySheet.addRow(['Valor Campaña', 'Sí', 'Total Filas', 'Suma Campañas', 'Eficiencia', 'Tasa Conversión']);
    effByCampaign.groups.forEach((group: any) => {
      summarySheet.addRow([
        group.campaignValue,
        group.yes,
        group.totalRows,
        group.sumCampaigns,
        group.efficiency,
        group.conversionRate
      ]);
    });

    this.formatSheet(summarySheet);

    // Series temporales (si es necesario)
    const seriesSheet = workbook.addWorksheet('Series Campañas');
    seriesSheet.addRow(['Campaña', 'Eficiencia', 'Tasa Conversión']);
    
    for (let i = 0; i < effByCampaign.series.x.length; i++) {
      seriesSheet.addRow([
        effByCampaign.series.x[i],
        effByCampaign.series.efficiency[i],
        effByCampaign.series.conversionRate[i]
      ]);
    }

    this.formatSheet(seriesSheet);
  }

  private createRelativeAttemptsSheet(workbook: ExcelJS.Workbook, relAttempts: any): void {
    const worksheet = workbook.addWorksheet('Intentos Relativos');
    
    // Resumen
    worksheet.addRow(['Métrica', 'Valor']);
    worksheet.addRow(['Sí Global', relAttempts.summary.globalYes]);
    worksheet.addRow(['Total Filas', relAttempts.summary.globalTotalRows]);
    worksheet.addRow(['Suma Campañas', relAttempts.summary.globalSumCampaigns]);
    worksheet.addRow(['Tasa Conversión Global', relAttempts.summary.globalConversionRate]);
    worksheet.addRow(['Eficiencia Global', relAttempts.summary.globalEfficiency]);
    
    worksheet.addRow([]); // Línea en blanco
    
    // Grupos
    worksheet.addRow(['Grupo', 'Mín Camp', 'Máx Camp', 'Sí', 'Total', 'Suma Camp', 'Tasa Conv', 'Eficiencia', 'Conv Rel', 'Efic Rel']);
    relAttempts.groups.forEach((group: any) => {
      worksheet.addRow([
        group.key,
        group.campaignMin,
        group.campaignMax,
        group.yes,
        group.total,
        group.sumCampaigns,
        group.conversionRate,
        group.efficiency,
        group.relConversion,
        group.relEfficiency
      ]);
    });

    this.formatSheet(worksheet);
  }

  private formatSheet(worksheet: ExcelJS.Worksheet): void {
    // Auto-ajustar columnas
    worksheet.columns.forEach(column => {
      if (column.values) {
        const maxLength = Math.max(
          ...column.values.map(v => v ? v.toString().length : 0)
        );
        column.width = Math.min(Math.max(maxLength + 2, 10), 50);
      }
    });

    // Formatear encabezados
    const headerRow = worksheet.getRow(1);
    headerRow.font = { bold: true };
    headerRow.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFE6E6FA' }
    };
  }

  protected validateData(data: object): void {
    if (typeof data !== 'object' || data === null || Array.isArray(data)) {
      throw new Error('ExcelExporter requires a non-array JSON object.');
    }
  }
}