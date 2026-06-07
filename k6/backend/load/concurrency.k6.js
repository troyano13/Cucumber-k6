import http from 'k6/http';
import { check } from 'k6';


export const options = {
  vus: parseInt(__ENV.VUS || '50'),
  //iterations: parseInt(__ENV.ITER || '200'),
  stages: [
    { duration: '30s', target: 50 }, // sube a 50 usuarios
    { duration: '1m', target: 50 },  // se mantiene
    { duration: '30s', target: 0 },  // baja
  ],
  thresholds: {
    http_req_failed: ['rate<0.01'], // menos de 1% de errores
    http_req_duration: ['p(95)<3000'],
  },
};




export default function () {
  const method = (__ENV.METHOD || 'GET').toUpperCase();
  const url = __ENV.URL;
  const expectedStatus = parseInt(__ENV.STATUS || '200');
  const expectedField = __ENV.FIELD || '';


  let res;


  if (method === 'POST') {
    const payload = JSON.stringify({
        data: 'test'
    });
    res = http.post(url, payload, { headers: { 'Content-Type': 'application/json' } });
  } else if (method === 'PUT') {
    const payload = JSON.stringify({ update: 'ok' });
    res = http.put(url, payload, { headers: { 'Content-Type': 'application/json' } });
  } else {
    res = http.get(url);
  }


  check(res, {
    [`status is ${expectedStatus}`]: (r) => r.status === expectedStatus,
    [`body includes ${expectedField}`]: (r) => r.body && r.body.includes(expectedField),
  });
}

