// Datos sintéticos para las pruebas de RF-5 (exportación y reportes).
// No contienen datos personales: son KPI inventados con la misma forma
// que devuelve GET /dashboard/:id/kpis.

export const kpisSinteticos = {
  conv_global: { rate: 0.25, yes: 25, total: 100 },
  avg_duration: 180,
  success_per_contact: { rate: 0.1, successes: 25, totalContacts: 250 },
  conv_by_job: {
    admin: { rate: 0.3, yes: 15, total: 50 },
    technician: { rate: 0.2, yes: 10, total: 50 },
  },
  conv_by_month: {
    may: { rate: 0.2, yes: 12, total: 60 },
    jun: { rate: 0.325, yes: 13, total: 40 },
  },
  conv_by_age: {
    '25-34': { rate: 0.2, yes: 8, total: 40 },
    '35-44': { rate: 0.283, yes: 17, total: 60 },
  },
  success_by_channel: {
    cellular: { rate: 0.3, yes: 21, total: 70 },
    telephone: { rate: 0.133, yes: 4, total: 30 },
  },
  contacts_by_month: { may: 150, jun: 100 },
  contacts_by_job_top10: { admin: 130, technician: 120 },
  poutcome_impact: {
    nonexistent: { rate: 0.2, yes: 16, total: 80 },
    success: { rate: 0.45, yes: 9, total: 20 },
  },
  eff_by_campaign: {
    summary: { totalRows: 100, totalYes: 25, totalCampaignsSummed: 250, globalEfficiency: 0.1 },
    groups: [
      { campaignValue: 1, yes: 15, totalRows: 50, sumCampaigns: 50, efficiency: 0.3, conversionRate: 0.3 },
      { campaignValue: 4, yes: 10, totalRows: 50, sumCampaigns: 200, efficiency: 0.05, conversionRate: 0.2 },
    ],
    series: { x: [1, 4], efficiency: [0.3, 0.05], conversionRate: [0.3, 0.2] },
  },
  conv_rel_attempts_default: {
    summary: {
      globalYes: 25,
      globalTotalRows: 100,
      globalSumCampaigns: 250,
      globalConversionRate: 0.25,
      globalEfficiency: 0.1,
    },
    groups: [
      {
        key: '1-2', campaignMin: 1, campaignMax: 2, yes: 15, total: 50, sumCampaigns: 60,
        conversionRate: 0.3, efficiency: 0.25, relConversion: 1.2, relEfficiency: 2.5,
      },
    ],
  },
};

// Filtro que la persona usuaria tenía aplicado al exportar (Edad 30-40).
export const filtrosEdad30a40 = [{ field: 'age', op: 'between', value: [30, 40] }];

// Imagen PNG de 1x1 píxel, para simular la captura del dashboard.
export const pngMinimo = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64'
);
