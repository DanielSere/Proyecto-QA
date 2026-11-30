import { z } from "zod";


export interface BankRow {
  age: number;
  job: string;
  marital: string;
  education: string;
  default: "no" | "yes" | "unknown";
  housing: "no" | "yes" | "unknown";
  loan: "no" | "yes" | "unknown";

  contact: "cellular" | "telephone";
  month: string;         // canonical short month "jan".."dec"
  day_of_week: string;   // "mon".."fri"
  duration: number;      // seconds

  campaign: number;
  pdays: number | null;      // null when 999 -> not previously contacted
  previous: number;
  poutcome: "failure" | "nonexistent" | "success";

  emp_var_rate: number;
  cons_price_idx: number;
  cons_conf_idx: number;
  euribor3m: number;
  nr_employed: number;

  y: "yes" | "no";
}

/**
 * Zod schema for validation (use preprocessors to coerce strings -> numbers)
 */
export const BankRowSchema = z.object({
  age: z.preprocess((v) => Number(v), z.number().int().min(0)),
  job: z.string(),
  marital: z.string(),
  education: z.string(),
  default: z.enum(["no", "yes", "unknown"]),
  housing: z.enum(["no", "yes", "unknown"]),
  loan: z.enum(["no", "yes", "unknown"]),

  contact: z.enum(["cellular", "telephone"]),
  month: z.string(),
  day_of_week: z.string(),
  duration: z.preprocess((v) => Number(v), z.number().nonnegative()),

  campaign: z.preprocess((v) => Number(v), z.number().nonnegative()),

  // ---- pdays robusto: acepta undefined, null, "", "999", 999, "5" etc. ----
  pdays: z.preprocess((v) => {
    // treat absent/empty as null
    if (v === undefined || v === null || (typeof v === "string" && v.trim() === "")) return null;
    const n = Number(v);
    if (Number.isNaN(n)) return null;
    // 999 means not previously contacted -> map to null
    if (n === 999) return null;
    return n;
  }, z.union([z.number(), z.null()])),
  // ----------------------------------------------------------------------

  previous: z.preprocess((v) => Number(v), z.number().nonnegative()),
  poutcome: z.enum(["failure", "nonexistent", "success"]),

  emp_var_rate: z.preprocess((v) => Number(v), z.number()),
  cons_price_idx: z.preprocess((v) => Number(v), z.number()),
  cons_conf_idx: z.preprocess((v) => Number(v), z.number()),
  euribor3m: z.preprocess((v) => Number(v), z.number()),
  nr_employed: z.preprocess((v) => Number(v), z.number()),

  y: z.enum(["yes", "no"])
});



/**
 * Normalize a raw row coming from frontend (the frontend may have keys like 'emp.var.rate' or 'emp_var_rate').
 * Returns an object with canonical keys expected by BankRowSchema.
 */
export function normalizeRow(raw: Record<string, any>): Record<string, any> {
  // helper that returns the first exact present key (including falsy values like 0)
  const pick = (...keys: string[]) => {
    for (const k of keys) {
      if (k in raw) return raw[k];
    }
    return undefined;
  };

  // raw month (could be already 'may' / 'nov' etc.)
  const rawMonth = pick("month", "Month");
  const monthStr = rawMonth !== undefined && rawMonth !== null ? String(rawMonth).toLowerCase() : rawMonth;
  const monthMap: Record<string, string> = {
    "1": "jan","01":"jan","jan":"jan","january":"jan",
    "2":"feb","02":"feb","feb":"feb","february":"feb",
    "3":"mar","03":"mar","mar":"mar","march":"mar",
    "4":"apr","04":"apr","apr":"apr","april":"apr",
    "5":"may","05":"may","may":"may",
    "6":"jun","06":"jun","jun":"jun","june":"jun",
    "7":"jul","07":"jul","jul":"jul","july":"jul",
    "8":"aug","08":"aug","aug":"aug","august":"aug",
    "9":"sep","09":"sep","sep":"sep","september":"sep",
    "10":"oct","oct":"oct","october":"oct",
    "11":"nov","nov":"nov","november":"nov",
    "12":"dec","dec":"dec","december":"dec"
  };
  const month = monthMap[monthStr] ?? monthStr;

  // Map dot-notation keys (and other variants) to canonical keys.
  // IMPORTANT: do NOT coerce types here — schema will handle coercion and pdays=999 -> null
  const normalized: Record<string, any> = {
    age: pick("age", "Age"),
    job: pick("job"),
    marital: pick("marital"),
    education: pick("education"),
    default: pick("default"),
    housing: pick("housing"),
    loan: pick("loan"),

    contact: pick("contact"),
    month,
    day_of_week: pick("day_of_week", "dayOfWeek", "day-of-week"),
    duration: pick("duration"),

    campaign: pick("campaign"),
    // keep pdays as provided (e.g., 999). Zod preprocess will convert 999 -> null.
    pdays: pick("pdays"),
    previous: pick("previous"),
    poutcome: pick("poutcome"),

    // economic vars: accept 'emp.var.rate' and other variants, map to canonical snake_case
    emp_var_rate: pick("emp.var.rate", "emp_var_rate", "empVarRate"),
    cons_price_idx: pick("cons.price.idx", "cons_price_idx", "consPriceIdx"),
    cons_conf_idx: pick("cons.conf.idx", "cons_conf_idx", "consConfIdx"),
    euribor3m: pick("euribor3m", "euribor_3m"),
    nr_employed: pick("nr.employed", "nr_employed", "nrEmployed"),

    y: pick("y", "target")
  };

  return normalized;
}