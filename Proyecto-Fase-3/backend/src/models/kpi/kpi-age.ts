import { KPI } from "../kpi";
import { BankRow } from "../bankRow";

/**
 * Utility: dado un array de límites de edad (edges), devuelve la etiqueta de bucket.
 * edges example: [0, 25, 35, 45, 55, 65, 200] -> buckets: "0-24","25-34","35-44","45-54","55-64","65+"
 */
function getAgeBucketLabel(age: number, edges: number[]): string {
  for (let i = 0; i < edges.length - 1; i++) {
    const lo = edges[i];
    const hi = edges[i + 1];
    if (age >= lo && age < hi) {
      if (hi === edges[edges.length - 1]) {
        return `${lo}+`;
      } else {
        return `${lo}-${hi - 1}`;
      }
    }
  }
  // fallback
  return "unknown";
}

/**
 * Conversion por segmento de edad (por defecto: [0,25,35,45,55,65,200])
 * Retorna: Record<bucketLabel, { rate:number, yes:number, total:number }>
 */
export class ConversionByAgeSegmentKPI implements KPI {
  id: string;
  name: string;
  private edges: number[];

  constructor(id: string, name = "Conversion by Age Segment", edges?: number[]) {
    this.id = id;
    this.name = name;
    // default buckets: 0-24,25-34,35-44,45-54,55-64,65+
    this.edges = edges && edges.length >= 2 ? edges : [0, 25, 35, 45, 55, 65, 200];
  }

  compute(rows: BankRow[]) {
    // init buckets
    const buckets: Record<string, { yes: number; total: number }> = {};
    for (let i = 0; i < this.edges.length - 1; i++) {
      const lo = this.edges[i];
      const hi = this.edges[i + 1];
      const label = hi === this.edges[this.edges.length - 1] ? `${lo}+` : `${lo}-${hi - 1}`;
      buckets[label] = { yes: 0, total: 0 };
    }
    buckets["unknown"] = { yes: 0, total: 0 };

    for (const r of rows) {
      const ageRaw = (r as any).age;
      const ageNum = typeof ageRaw === "number" ? ageRaw : Number(ageRaw);
      let label = "unknown";
      if (!Number.isNaN(ageNum) && isFinite(ageNum)) {
        label = getAgeBucketLabel(ageNum, this.edges);
      }
      buckets[label] ??= { yes: 0, total: 0 };
      buckets[label].total++;
      if (r.y === "yes") buckets[label].yes++;
    }

    // compute rates
    const out: Record<string, { rate: number; yes: number; total: number }> = {};
    for (const k of Object.keys(buckets)) {
      const { yes, total } = buckets[k];
      out[k] = { rate: total === 0 ? 0 : yes / total, yes, total };
    }
    return out;
  }
}