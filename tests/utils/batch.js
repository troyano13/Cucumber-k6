const http = require('k6/http');
const { check } = require('k6')
const { getConfig } = require('../../config/environments.js');

const config = getConfig();
const params = {
  headers: {
    'Content-Type': 'application/json'
  }
}

function executeEntryBatch(requests) {
  const responses = http.batch(requests.map(req => ({
    method: req.method,
    url: `${config.baseUrl}${req.path}`,
    body: req.payload ? JSON.stringify(req.payload) : undefined,
    params: params
  })));

  responses.forEach((response, index) => {
    const request = requests[index];
    check(response, {
      [`${request.name || request.path} status is valid`]:
        (r) => Array.isArray(request.expectedStatus)
          ? request.expectedStatus.includes(r.status)
          : r.status === request.expectedStatus,
      [`${request.name || request.path} response time < ${request.maxDuration || 2000}ms`]: 
        (r) => r.timings.duration < (request.maxDuration || 2000)
    });
  });

  return responses;
}

function executeExitBatch(requests) {
  const responses = http.batch(requests.map(req => ({
    method: req.method,
    url: `${config.baseUrl}${req.path}`,
    body: req.payload ? JSON.stringify(req.payload) : undefined,
    params: params
  })));

  responses.forEach((response, index) => {
    const request = requests[index];
    check(response, {
      [`${request.name || request.path} status is valid`]:
        (r) => Array.isArray(request.expectedStatus)
          ? request.expectedStatus.includes(r.status)
          : r.status === request.expectedStatus,
      [`${request.name || request.path} response time < ${request.maxDuration || 2000}ms`]:
        (r) => r.timings.duration < (request.maxDuration || 2000)
    });
  });

  return responses;
}

module.exports = {
  executeEntryBatch,
  executeExitBatch
}