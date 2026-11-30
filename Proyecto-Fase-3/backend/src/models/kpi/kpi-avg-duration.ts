import { KPI } from "../kpi";
import { BankRow } from "../bankRow";

/** Average duration overall */
export class AvgDurationKPI implements KPI {
  id: string; name: string;
  constructor(id: string, name = "Avg Duration") { this.id = id; this.name = name; }
  compute(rows: BankRow[]) {
    let total = 0, count = 0;
    for (const r of rows) {
      if (typeof r.duration === "number" && !isNaN(r.duration)) {
        total += r.duration; count++;
      }
    }
    return count === 0 ? 0 : total / count;
  }
}