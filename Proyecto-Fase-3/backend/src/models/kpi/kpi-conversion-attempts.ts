import { KPI } from "./kpi";
import { BankRow } from "./bankRow";

type GroupOut = {
  key: string;                // etiqueta del grupo (ej. "1", "2", "3-5", "11+")
  campaignMin: number;        // bin min (inclusive)
  campaignMax: number;        // bin max (exclusive, Number.POSITIVE_INFINITY for +)
  yes: number;                // número de éxitos en el grupo
  total: number;              // número de filas (clientes) en el grupo
  sumCampaigns: number;       // suma de campaign en el grupo (total intentos)
  conversionRate: number;     // yes / total
  efficiency: number;         // yes / sumCampaigns
  relConversion?: number;     // conversionRate / globalConversionRate (>=0)
  relEfficiency?: number;     // efficiency / globalEfficiency (>=0)
};

export class ConversionRelativeToAttemptsKPI implements KPI {
  id: string;
  name: string;
  private bins: Array<{ min: number; max: number; label: string }> | null;

  /**
   * bins: array of objects {min (inclusive), max (exclusive), label}
   * If bins is null => group by exact campaign numeric values (no binning).
   * Example bins (default): 1,2,3-5,6-10,11+
   */
  constructor(id = "conv_rel_attempts", name = "Conversion relative to Attempts", bins: Array<{min:number; max:number; label:string}> | null = null) {
    this.id = id;
    this.name = name;
    if (bins) this.bins = bins;
    else {
      // default bins: 1,2,3-5,6-10,11+
      this.bins = [
        { min: 1, max: 2, label: "1" },
        { min: 2, max: 3, label: "2" },
        { min: 3, max: 6, label: "3-5" },
        { min: 6, max: 11, label: "6-10" },
        { min: 11, max: Number.POSITIVE_INFINITY, label: "11+" }
      ];
    }
  }

  private findBinIndex(campaignVal: number) {
    if (!this.bins) return undefined;
    for (let i = 0; i < this.bins.length; i++) {
      const b = this.bins[i];
      if (campaignVal >= b.min && campaignVal < b.max) return i;
    }
    return undefined;
  }

  compute(rows: BankRow[]) {
    // global counters
    let globalYes = 0;
    let globalTotalRows = 0;
    let globalSumCampaigns = 0;

    // structure for groups
    const groupsMap = new Map<string, { yes: number; total: number; sumCampaigns: number; min: number; max: number }>();

    // if no bins => group by exact campaign value
    const useBins = Array.isArray(this.bins) && this.bins.length > 0;

    for (const r of rows) {
      const campaignRaw = (r as any).campaign;
      const campaignVal = Number.isFinite(Number(campaignRaw)) ? Number(campaignRaw) : 0;

      globalTotalRows += 1;
      globalSumCampaigns += campaignVal;
      if (r.y === "yes") globalYes++;

      if (useBins) {
        const binIndex = this.findBinIndex(campaignVal);
        const bin = binIndex !== undefined ? this.bins![binIndex] : { min: 0, max: 0, label: "UNKNOWN" };
        const key = bin.label;
        const existing = groupsMap.get(key) ?? { yes: 0, total: 0, sumCampaigns: 0, min: bin.min, max: bin.max };
        existing.total++;
        existing.sumCampaigns += campaignVal;
        if (r.y === "yes") existing.yes++;
        groupsMap.set(key, existing);
      } else {
        // group by exact campaign value as string
        const key = String(campaignVal);
        const existing = groupsMap.get(key) ?? { yes: 0, total: 0, sumCampaigns: 0, min: campaignVal, max: campaignVal + 1 };
        existing.total++;
        existing.sumCampaigns += campaignVal;
        if (r.y === "yes") existing.yes++;
        groupsMap.set(key, existing);
      }
    }

    // global baselines
    const globalConversionRate = globalTotalRows === 0 ? 0 : globalYes / globalTotalRows;
    const globalEfficiency = globalSumCampaigns === 0 ? 0 : globalYes / globalSumCampaigns;

    // build ordered groups array (preserve bins order if bins used)
    let groupsArr: GroupOut[] = [];
    if (useBins) {
      for (const b of this.bins!) {
        const key = b.label;
        const rec = groupsMap.get(key) ?? { yes: 0, total: 0, sumCampaigns: 0, min: b.min, max: b.max };
        const conv = rec.total === 0 ? 0 : rec.yes / rec.total;
        const eff  = rec.sumCampaigns === 0 ? 0 : rec.yes / rec.sumCampaigns;
        groupsArr.push({
          key,
          campaignMin: rec.min,
          campaignMax: rec.max,
          yes: rec.yes,
          total: rec.total,
          sumCampaigns: rec.sumCampaigns,
          conversionRate: conv,
          efficiency: eff,
          relConversion: globalConversionRate === 0 ? 0 : conv / globalConversionRate,
          relEfficiency: globalEfficiency === 0 ? 0 : eff / globalEfficiency
        });
      }
    } else {
      // sort numeric keys ascending
      const entries = Array.from(groupsMap.entries())
        .map(([k, v]) => ({ key: k, rec: v, numKey: Number(k) }))
        .sort((a,b) => a.numKey - b.numKey);
      for (const e of entries) {
        const rec = e.rec;
        const conv = rec.total === 0 ? 0 : rec.yes / rec.total;
        const eff  = rec.sumCampaigns === 0 ? 0 : rec.yes / rec.sumCampaigns;
        groupsArr.push({
          key: e.key,
          campaignMin: rec.min,
          campaignMax: rec.max,
          yes: rec.yes,
          total: rec.total,
          sumCampaigns: rec.sumCampaigns,
          conversionRate: conv,
          efficiency: eff,
          relConversion: globalConversionRate === 0 ? 0 : conv / globalConversionRate,
          relEfficiency: globalEfficiency === 0 ? 0 : eff / globalEfficiency
        });
      }
    }

    // also create series arrays for quick graphing
    const labels = groupsArr.map(g => g.key);
    const conversionSeries = groupsArr.map(g => g.conversionRate);
    const efficiencySeries = groupsArr.map(g => g.efficiency);
    const relConversionSeries = groupsArr.map(g => g.relConversion ?? 0);
    const relEfficiencySeries = groupsArr.map(g => g.relEfficiency ?? 0);
    const yesSeries = groupsArr.map(g => g.yes);
    const totalSeries = groupsArr.map(g => g.total);
    const sumCampaignsSeries = groupsArr.map(g => g.sumCampaigns);

    return {
      summary: {
        globalYes,
        globalTotalRows,
        globalSumCampaigns,
        globalConversionRate,
        globalEfficiency
      },
      groups: groupsArr,
      series: {
        labels,
        conversionRate: conversionSeries,
        efficiency: efficiencySeries,
        relConversion: relConversionSeries,
        relEfficiency: relEfficiencySeries,
        yes: yesSeries,
        total: totalSeries,
        sumCampaigns: sumCampaignsSeries
      }
    };
  }
}
