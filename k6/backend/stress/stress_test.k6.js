import http from 'k6/http';

export const options = {

  stages: [
    { duration: '1m', target: 50 },
    { duration: '1m', target: 100 },
    { duration: '1m', target: 200 },
    { duration: '1m', target: 400 },
    { duration: '1m', target: 600 },
    { duration: '1m', target: 0 },
  ]
};

export default function () {

  const payload = JSON.stringify({
    name: `User${Date.now()}`,
    gender: 'female',
    email: `user${Date.now()}@mail.com`,
    status: 'active'
  });

  http.post(
    'https://gorest.co.in/public/v2/users',
    payload,
    {
      headers:{
        Authorization:`Bearer ${__ENV.GOREST_TOKEN}`,
        'Content-Type':'application/json'
      }
    }
  );
}