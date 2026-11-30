import { KPI } from "./kpi";
import { BankRow } from "./bankRow";

/** Conversion rate by a categorical column (job, month, education, contact, poutcome, etc.) */
export class ConversionByCategoryKPI implements KPI {
  id: string;
  name: string;
  column: keyof BankRow;
  constructor(id: string, name: string, column: keyof BankRow) {
    this.id = id; this.name = name; this.column = column;
  }
  compute(rows: BankRow[]) {
    const groups: Record<string, { yes: number; total: number }> = {};
    for (const r of rows) {
      const key = String(r[this.column] ?? "UNKNOWN");
      if (!groups[key]) groups[key] = { yes: 0, total: 0 };
      groups[key].total++;
      if (r.y === "yes") groups[key].yes++;
    }
    const out: Record<string, object> = {};
    for (const k of Object.keys(groups)) {
      out[k] = {"rate": groups[k].yes / groups[k].total,
                "yes": groups[k].yes,
                "total": groups[k].total

      };
    }
    return out;
  }
}