const expectedStatus = [200, 409, 412]

let entryEndpointData = {
  "name": "/api/v1/mini-park/in",
  "path": "/api/v1/mini-park/in",
  "method": "POST",
  "expectedStatus": expectedStatus,
  "payload": {
    "encode": "{encode}",
    "tag": "{tag}"
  }
}

let exitEndpointData = {
  "name": "/api/v1/mini-park/out",
  "path": "/api/v1/mini-park/out",
  "method": "POST",
  "expectedStatus": expectedStatus,
  "payload": {
    "encode": "{encode}",
    "tag": "{tag}"
  }
}

module.exports = {
  entryEndpointData,
  exitEndpointData
}