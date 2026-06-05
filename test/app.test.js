const assert = require('node:assert/strict');
const http = require('node:http');
const test = require('node:test');
const { app } = require('../src/server');

function request(server, path) {
  const { port } = server.address();

  return new Promise((resolve, reject) => {
    const req = http.get({ hostname: '127.0.0.1', port, path }, (res) => {
      let body = '';

      res.setEncoding('utf8');
      res.on('data', (chunk) => {
        body += chunk;
      });
      res.on('end', () => {
        resolve({ statusCode: res.statusCode, headers: res.headers, body });
      });
    });

    req.on('error', reject);
  });
}

test('health endpoint returns ok', async () => {
  const server = app.listen(0);

  try {
    const response = await request(server, '/health');
    assert.equal(response.statusCode, 200);
    assert.deepEqual(JSON.parse(response.body), { status: 'ok' });
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('homepage renders the pipeline dashboard', async () => {
  const server = app.listen(0);

  try {
    const response = await request(server, '/');

    assert.equal(response.statusCode, 200);
    assert.match(response.body, /Cloud-Native CI\/CD Pipeline/);
    assert.match(response.body, /Kubernetes Deploy/);
    assert.match(response.body, /pipeline\.svg/);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('status endpoint exposes build metadata', async () => {
  const server = app.listen(0);

  try {
    const response = await request(server, '/api/status');
    const body = JSON.parse(response.body);

    assert.equal(response.statusCode, 200);
    assert.equal(body.service, 'cloud-native-cicd-app');
    assert.equal(body.status, 'ok');
    assert.ok(body.version);
    assert.ok(body.startedAt);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
