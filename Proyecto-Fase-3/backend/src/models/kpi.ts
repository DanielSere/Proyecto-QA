import { BankRow } from "./bankRow";

/** KPI interface */
export interface KPI {
  id: string;
  name: string;
  compute(rows: BankRow[]): number | Record<string, number> | Record<string, object>;
}

/** Conversion rate global */
export class ConversionRateKPI implements KPI {
  id: string;
  name: string;
  constructor(id: string, name = "Conversion Rate") { this.id = id; this.name = name; }
  compute(rows: BankRow[]) {
    const total = rows.length;
    if (total === 0) return 0;
    const yes = rows.reduce((s, r) => s + (r.y === "yes" ? 1 : 0), 0);
    return yes / total;
  }
}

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
    const out: Record<string, number> = {};
    for (const k of Object.keys(groups)) {
      out[k] = groups[k].yes / groups[k].total;
    }
    return out;
  }
}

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
    return totalContacts === 0 ? 0 : successes / totalContacts;
  }
}

/** Tasa de exito por canal */
export class ChannelSuccessRateKPI implements KPI {
  id: string;
  name: string;
  /**
   * contactColumn: columna que contiene el canal. Por defecto 'contact'.
   * channels: lista de canales que queremos comparar (por defecto cellular vs telephone).
   */
  constructor(id: string, name = "Success Rate by Channel", private contactColumn: keyof BankRow = "contact", private channels: string[] = ["cellular", "telephone"]) {
    this.id = id;
    this.name = name;
  }

  compute(rows: BankRow[]) {
    // contar totales y éxitos por canal objetivo
    const counts: Record<string, { yes: number; total: number }> = {};
    // inicializamos las claves para asegurar que siempre existan en la salida
    for (const c of this.channels) counts[c] = { yes: 0, total: 0 };

    for (const r of rows) {
      const contactVal = (r[this.contactColumn] as unknown) as string | undefined;
      if (!contactVal) continue; // sin canal -> ignoramos
      const channel = String(contactVal).toLowerCase();

      // solo contabilizamos los canales que nos interesan (cellular/telephone por defecto)
      if (!this.channels.includes(channel)) continue;

      counts[channel].total++;
      if (r.y === "yes") counts[channel].yes++;
    }

    // calcular tasas (yes/total). Si total==0 => 0
    const out: Record<string, object> = {};
    for (const c of this.channels) {
      const { yes, total } = counts[c];
      out[c] = {'rate':total === 0 ? 0 : yes / total,
                'yes': yes,
                'total': total

      };
    }

    return out; // Record<string, number> compatible con la interfaz KPI
  }
}

/** KPIManager as before */
export class KPIManager {
  kpis: Map<string, KPI> = new Map();
  add(kpi: KPI) { this.kpis.set(kpi.id, kpi); }
  remove(id: string) { this.kpis.delete(id); }
  list() { return Array.from(this.kpis.values()); }
  computeAll(rows: BankRow[]) {
    const result: Record<string, number | Record<string, number>> = {};
    for (const [id, kpi] of this.kpis.entries()) result[id] = kpi.compute(rows);
    return result;
  }
}
