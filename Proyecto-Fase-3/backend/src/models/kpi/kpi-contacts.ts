import { KPI } from "./kpi";
import { BankRow } from "./bankRow";

/**
 * ContactsByCategoryKPI
 * - categoryColumn: la columna categórica a agrupar (ej: "month", "job", "education", "contact")
 * - sumField: campo numérico que sumar (por defecto "campaign")
 * - topN: si se da, devuelve solo los topN categorías y agrupa el resto como "OTHER"
 */
export class ContactsByCategoryKPI implements KPI {
  id: string;
  name: string;
  private categoryColumn: keyof BankRow | string;
  private sumField: keyof BankRow | string;
  private topN: number | null;

  constructor(
    id: string,
    name: string,
    categoryColumn: keyof BankRow | string,
    sumField: keyof BankRow | string = "campaign",
    topN: number | null = null
  ) {
    this.id = id;
    this.name = name;
    this.categoryColumn = categoryColumn;
    this.sumField = sumField;
    this.topN = topN;
  }

  compute(rows: BankRow[]): Record<string, number> {
    const counts: Record<string, number> = {};

    for (const r of rows) {
      // obtener la clave de la categoría (fallback a "UNKNOWN")
      const rawKey = (r as any)[this.categoryColumn];
      const key = rawKey === undefined || rawKey === null || rawKey === "" ? "UNKNOWN" : String(rawKey);

      // obtener valor a sumar (campaign por defecto)
      const valRaw = (r as any)[this.sumField];
      const val = typeof valRaw === "number" ? valRaw : Number(valRaw || 0);
      if (Number.isNaN(val)) continue;

      counts[key] = (counts[key] || 0) + val;
    }

    // si no hay topN, devolver counts tal cual (sin ordenar)
    if (!this.topN) return counts;

    // ordenar por valor descendente y mantener topN
    const entries = Object.entries(counts);
    entries.sort((a, b) => b[1] - a[1]);

    const top = entries.slice(0, this.topN);
    const rest = entries.slice(this.topN);

    const out: Record<string, number> = {};
    let otherSum = 0;
    for (const [k, v] of top) out[k] = v;
    for (const [, v] of rest) otherSum += v;
    if (otherSum > 0) out["OTHER"] = otherSum;

    return out;
  }
}
