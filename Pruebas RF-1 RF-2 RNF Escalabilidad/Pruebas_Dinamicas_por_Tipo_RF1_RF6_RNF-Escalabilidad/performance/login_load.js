import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE_URL = (__ENV.BASE_URL || 'http://127.0.0.1:3000').replace(/\/$/, '');
const EMAIL = __ENV.QA_MANAGER_EMAIL;
const PASSWORD = __ENV.QA_MANAGER_PASSWORD;

if (!EMAIL || !PASSWORD) {
  throw new Error('Defina QA_MANAGER_EMAIL y QA_MANAGER_PASSWORD con una cuenta sintética de pruebas.');
}

export const options = {
  scenarios: {
    login_increasing_load: {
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
    http_req_duration: ['p(95)<1000'],
    http_req_failed: ['rate<0.01'],
    checks: ['rate>0.99'],
  },
  summaryTrendStats: ['avg', 'min', 'med', 'p(90)', 'p(95)', 'max'],
};

export default function () {
  const response = http.post(
    `${BASE_URL}/auth/login`,
    JSON.stringify({ email: EMAIL, password: PASSWORD }),
    { headers: { 'Content-Type': 'application/json' }, tags: { endpoint: 'login' } },
  );

  let body = {};
  try {
    body = response.json();
  } catch (_) {
    body = {};
  }

  check(response, {
    'login responde HTTP 200': (r) => r.status === 200,
    'login devuelve success=true': () => body.success === true,
    'login devuelve un sessionId': () => typeof body.sessionId === 'string' && body.sessionId.length > 0,
  });

  // Limita el ritmo por VU y evita una carga local innecesariamente agresiva.
  sleep(1);
}
