// Prueba de carga de RF-2 con k6.  Uso:  k6 run -e DS=<idDataset> tests/performance/rf2-carga.js
// El dataset (bank-additional-full.csv, 41.188 filas) se carga antes por POST /dashboard.
import http from "k6/http";
import { check } from "k6";

const BASE = __ENV.BASE || "http://localhost:3000";
const DS = __ENV.DS;
const etapas = [
  { duration: "8s", target: 1 },
  { duration: "8s", target: 5 },
  { duration: "8s", target: 10 },
  { duration: "8s", target: 25 },
];

export const options = {
  scenarios: {
    pf01_filtros_combinados: { executor: "ramping-vus", stages: etapas, exec: "pf01", tags: { escenario: "pf01" } },
    pf02_filas_filtradas: { executor: "ramping-vus", startTime: "40s", stages: etapas, exec: "pf02", tags: { escenario: "pf02" } },
  },
  thresholds: {
    // Umbral declarado de antemano: p95 menor a 3 s y menos de 1 % de errores
    "http_req_duration{escenario:pf01}": ["p(95)<3000"],
    "http_req_duration{escenario:pf02}": ["p(95)<3000"],
    "http_req_failed{escenario:pf01}": ["rate<0.01"],
    "http_req_failed{escenario:pf02}": ["rate<0.01"],
  },
};

const json = { headers: { "Content-Type": "application/json" } };

export function pf01() {
  const filters = [
    { type: "eq", column: "job", value: "admin." },
    { type: "eq", column: "job", value: "technician" },
    { type: "between", column: "age", from: "25", to: "45" },
    { type: "eq", column: "housing", value: "yes" },
  ];
  const r = http.post(`${BASE}/dashboard/${DS}/query`, JSON.stringify({ filters, page: 1, pageSize: 50 }), json);
  check(r, { "200": (x) => x.status === 200 });
}

export function pf02() {
  const r = http.post(`${BASE}/dashboard/${DS}/rows`, JSON.stringify({ filters: [{ type: "eq", column: "job", value: "admin." }] }), json);
  check(r, { "200": (x) => x.status === 200 });
}
