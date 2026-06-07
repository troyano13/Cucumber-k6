const { sleep } = require('k6');
const { executeEntryBatch, executeExitBatch } = require('../utils/batch.js');
const { entryEndpointData, exitEndpointData } = require('../data/endpoints.js');
const { siteData } = require('../data/site.js');
const { randomIntBetween } = require('https://jslib.k6.io/k6-utils/1.0.0/index.js');

export const options = {
  vus: 10,
  duration: '10s',
  thresholds: {
    'http_req_duration': ['p(95)<2000'],
    'http_req_failed': ['rate<0.01'],
    'http_reqs': ['rate > 10']
  }
};

export default function() {
  const dataIndex = Math.floor(Math.random() * siteData.site.length);
  const flowData = siteData.site[dataIndex];

  const isValidLane = (lane) => lane && lane.encode && lane.tag;
  for (let validLaneKey in isValidLane) {
    if(!validLaneKey) {
      throw new Error("Error: Hay propiedades en los carriles que contienen valores inválidos.");
    }
  }

  const entry = [
    {
      ...entryEndpointData,
      path: entryEndpointData.path,
      payload: {
        encode: flowData.entry.encode,
        tag: flowData.entry.tag
      }
    }
  ];

  const exit = [
    {
      ...exitEndpointData,
      path: exitEndpointData.path,
      payload: {
        encode: flowData.out.encode,
        tag: flowData.out.tag
      }
    }
  ];

  executeEntryBatch(entry);
  sleep(randomIntBetween(__ENV.WAIT_FROM, __ENV.WAIT_UNTIL));
  executeExitBatch(exit);
}
