import { KPI } from "./kpi";
import { BankRow } from "./bankRow";


/** Conversion rate global */
export class ConversionRateKPI implements KPI {
  id: string;
  name: string;
  constructor(id: string, name = "Conversion Rate") { this.id = id; this.name = name; }
  compute(rows: BankRow[]) {
    const total = rows.length;
    if (total === 0) return 0;
    const yes = rows.reduce((s, r) => s + (r.y === "yes" ? 1 : 0), 0);
    return {"rate": yes / total,
            "yes": yes,
            "total": total
    };
  }
}