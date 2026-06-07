import http from 'k6/http';
import { check } from 'k6';

/* ===============================
   OPTIONS
================================ */
export const options = {
  vus: parseInt(__ENV.VUS || '50'),
  iterations: parseInt(__ENV.ITER || '200'),
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<10000'],
  },
};

/* ===============================
   SETUP → LOGIN UNA SOLA VEZ
================================ */
export function setup() {
  const loginUrl =
    ' https://fakestoreapi.com/products';

  const payload = JSON.stringify({
    email: 'example@example.com',
    password: 'example@example.com',
  });

  const res = http.post(loginUrl, payload, {
    headers: { 'Content-Type': 'application/json' },
    timeout: '30s',
    tags: { endpoint: 'login' },
  });

  if (res.status !== 200) {
    throw new Error(`Login failed: ${res.status}`);
  }

  const token = JSON.parse(res.body).object;
  return { token };
}

/* ===============================
   TEST → SOLO ENDPOINT
================================ */
export default function (data) {
  const url = __ENV.URL;

  const headers = {
    Authorization: `Bearer ${data.token}`,
    'Content-Type': 'application/json',
  };

  const payload = JSON.stringify({
    data: 'test'
  });

  const res = http.post(url, payload, {
    headers,
    timeout: '30s',
    tags: { endpoint: 'transaction_concurrency' },
  });

  check(res, {
    'status is 200': (r) => r.status === 200,
  });
}
