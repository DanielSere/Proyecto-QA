import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE_URL = (__ENV.BASE_URL || 'http://127.0.0.1:3000').replace(/\/$/, '');
const EMAIL = __ENV.QA_MANAGER_EMAIL;
const PASSWORD = __ENV.QA_MANAGER_PASSWORD;
const DATASET_ID = __ENV.DATASET_ID;

if (!EMAIL || !PASSWORD) {
  throw new Error('Defina QA_MANAGER_EMAIL y QA_MANAGER_PASSWORD con una cuenta sintética de pruebas.');
}
if (!DATASET_ID) {
  throw new Error('Defina DATASET_ID con el id de un dataset sintético cargado en el backend actual.');
}

export const options = {
  scenarios: {
    dashboard_kpis_increasing_load: {
      executor: 'ramping-vus',
      startVUs: 1,
      stages: [
        { duration: '30s', target: 1 },
        { duration: '30s', target: 5 },
        { duration: '30s', target: 10 },
        { duration: '30s', target: 0 },
      ],
      gracefulRampDown: '10s',
    },
  },
  thresholds: {
    http_req_duration: ['p(95)<3000'],
    http_req_failed: ['rate<0.01'],
    checks: ['rate>0.99'],
  },
  summaryTrendStats: ['avg', 'min', 'med', 'p(90)', 'p(95)', 'max'],
};

export function setup() {
  const response = http.post(
    `${BASE_URL}/auth/login`,
    JSON.stringify({ email: EMAIL, password: PASSWORD }),
    { headers: { 'Content-Type': 'application/json' }, tags: { endpoint: 'setup_login' } },
  );

  if (response.status !== 200) {
    throw new Error(`No se pudo autenticar para la prueba de dashboard. HTTP ${response.status}`);
  }

  const body = response.json();
  if (!body.sessionId) {
    throw new Error('El login no devolvió sessionId; no se puede preparar la sesión de prueba.');
  }

  return { sessionId: body.sessionId };
}

export default function (data) {
  const response = http.get(
    `${BASE_URL}/dashboard/${encodeURIComponent(DATASET_ID)}/kpis`,
    {
      headers: { 'X-Session-Id': data.sessionId },
      tags: { endpoint: 'dashboard_kpis' },
    },
  );

  let body = {};
  try {
    body = response.json();
  } catch (_) {
    body = {};
  }

  check(response, {
    'dashboard KPI responde HTTP 200': (r) => r.status === 200,
    'respuesta contiene objeto kpis': () => body.kpis !== undefined && body.kpis !== null,
  });

  sleep(1);
}
