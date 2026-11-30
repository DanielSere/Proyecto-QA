import { KPI } from "./kpi";
import { BankRow } from "./bankRow";

/** Success per contact: successes / total contacts (campaign counts) */
export class SuccessPerContactKPI implements KPI {
  id: string; name: string;
  constructor(id: string, name = "Success per Contact") { this.id = id; this.name = name; }
  compute(rows: BankRow[]) {
    let successes = 0; let totalContacts = 0;
    for (const r of rows) {
      if (r.y === "yes") successes++;
      const c = Number(r.campaign || 0);
      if (!isNaN(c)) totalContacts += c;
    }
    return {"rate": totalContacts === 0 ? 0 : successes / totalContacts,
            "successes": successes,
            "totalContacts": totalContacts
    };
  }
}