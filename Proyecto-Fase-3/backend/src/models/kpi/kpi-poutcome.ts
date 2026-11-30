import { KPI } from "./kpi";
import { BankRow } from "./bankRow";

/**
 * KPI: Impacto del historial previo (poutcome) sobre la aceptación (y)
 * Devuelve Record<poutcome, { rate, yes, total }>
 */
export class PoutcomeImpactKPI implements KPI {
  id: string;
  name: string;
  // opcional: lista de poutcome que quieres forzar el orden (por defecto null -> tomará los observados)
  private orderedPoutcomes: string[] | null;

  constructor(id: string = "poutcome_impact", name: string = "Impacto: Poutcome vs Aceptación", orderedPoutcomes: string[] | null = null) {
    this.id = id;
    this.name = name;
    this.orderedPoutcomes = orderedPoutcomes;
  }

  compute(rows: BankRow[]) {
    const counts: Record<string, { yes: number; total: number }> = {};

    // contar yes/total por poutcome
    for (const r of rows) {
      const raw = (r as any).poutcome;
      const p = (raw === undefined || raw === null || raw === "") ? "unknown" : String(raw);
      if (!counts[p]) counts[p] = { yes: 0, total: 0 };
      counts[p].total++;
      if (r.y === "yes") counts[p].yes++;
    }

    // Decide orden: si se pasó ordered use it (y asegúrate incluir cualquier observado extra al final)
    const observed = Object.keys(counts);
    let order = this.orderedPoutcomes ? [...this.orderedPoutcomes] : observed.slice();
    // append any observed not in ordered list
    for (const o of observed) if (!order.includes(o)) order.push(o);

    // build final record with rate
    const out: Record<string, { rate: number; yes: number; total: number }> = {};
    for (const key of order) {
      const { yes = 0, total = 0 } = counts[key] ?? { yes: 0, total: 0 };
      out[key] = { rate: total === 0 ? 0 : yes / total, yes, total };
    }
    return out;
  }
}
