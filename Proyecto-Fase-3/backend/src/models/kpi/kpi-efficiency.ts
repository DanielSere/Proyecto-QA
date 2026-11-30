import { KPI } from "./kpi";
import { BankRow } from "./bankRow";

type GroupStat = {
  campaignValue: number; // x
  yes: number;
  totalRows: number;
  sumCampaigns: number; // sum of campaign values in this group
  efficiency: number; // yes / sumCampaigns
  conversionRate: number; // yes / totalRows
};

/** Simple linear regression (least-squares) for points (x[], y[]).
 * Returns { slope, intercept } or null if not enough data.
 */
function linearRegression(xs: number[], ys: number[]) {
  const n = xs.length;
  if (n < 2) return null;
  let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;
  for (let i = 0; i < n; i++) {
    const x = xs[i], y = ys[i];
    sumX += x; sumY += y; sumXY += x * y; sumXX += x * x;
  }
  const denom = (n * sumXX - sumX * sumX);
  if (Math.abs(denom) < 1e-12) return null;
  const slope = (n * sumXY - sumX * sumY) / denom;
  const intercept = (sumY - slope * sumX) / n;
  return { slope, intercept };
}

/**
 * KPI: Índice de eficiencia por campaña
 * - Agrupa por campaign (valor numérico)
 * - Calcula efficiency por grupo y conversion rate por grupo
 * - Devuelve puntos ordenados y parámetros para graficar líneas
 */
export class CampaignEfficiencyKPI implements KPI {
  id: string;
  name: string;

  constructor(id = "eff_by_campaign", name = "Efficiency by Campaign") {
    this.id = id;
    this.name = name;
  }

  compute(rows: BankRow[]) {
    // aggregate by campaign value
    const map = new Map<number, { yes: number; totalRows: number; sumCampaigns: number }>();

    let globalYes = 0;
    let globalSumCampaigns = 0;

    for (const r of rows) {
      const campaignVal = Number((r as any).campaign ?? 0);
      const c = Number.isFinite(campaignVal) ? campaignVal : 0;

      const rec = map.get(c) ?? { yes: 0, totalRows: 0, sumCampaigns: 0 };
      rec.totalRows += 1;
      rec.sumCampaigns += c;
      if (r.y === "yes") {
        rec.yes += 1;
        globalYes += 1;
      }
      globalSumCampaigns += c;
      map.set(c, rec);
    }

    // Build array of group stats, sorted by campaign value asc
    const groups: GroupStat[] = Array.from(map.entries())
      .map(([campaignValue, v]) => {
        const yes = v.yes;
        const totalRows = v.totalRows;
        const sumCampaigns = v.sumCampaigns;
        const efficiency = sumCampaigns === 0 ? 0 : yes / sumCampaigns;
        const conversionRate = totalRows === 0 ? 0 : yes / totalRows;
        return { campaignValue, yes, totalRows, sumCampaigns, efficiency, conversionRate };
      })
      .sort((a, b) => a.campaignValue - b.campaignValue);

    // Prepare points for scatter: x = campaignValue, y = efficiency (or conversionRate if desired)
    const xs = groups.map(g => g.campaignValue);
    const effYs = groups.map(g => g.efficiency);
    const crYs = groups.map(g => g.conversionRate);

    // linear regressions
    const regEff = linearRegression(xs, effYs); // trendline for efficiency
    const regCr = linearRegression(xs, crYs);   // trendline for conversion rate

    const globalEfficiency = globalSumCampaigns === 0 ? 0 : globalYes / globalSumCampaigns;

    // Output structure: contains everything frontend might need
    return {
      summary: {
        totalRows: rows.length,
        totalYes: globalYes,
        totalCampaignsSummed: globalSumCampaigns,
        globalEfficiency // single number
      },
      groups, // array of GroupStat ordered by campaignValue
      series: {
        x: xs,
        efficiency: effYs,
        conversionRate: crYs
      },
      regression: {
        efficiency: regEff, // {slope, intercept} | null
        conversionRate: regCr
      }
    };
  }
}
