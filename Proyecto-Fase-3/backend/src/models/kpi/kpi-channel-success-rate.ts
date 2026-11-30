import { KPI } from "../kpi";
import { BankRow } from "../bankRow";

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