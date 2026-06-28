import assert from 'node:assert/strict';
import test from 'node:test';
import { app } from '../src/app.js';

const startServer = async () => {
  const server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  return server;
};

test('signup and auth routes work without a live MongoDB connection', async () => {
  const server = await startServer();
  const address = server.address();
  const baseUrl = `http://127.0.0.1:${address.port}`;

  try {
    const signupResponse = await fetch(`${baseUrl}/api/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Alex Demo',
        email: 'alex@example.com',
        password: 'password123',
        organization: 'WatchTower Labs'
      })
    });

    assert.equal(signupResponse.status, 201);
    const signupBody = await signupResponse.json();
    assert.ok(signupBody.token);
    assert.equal(signupBody.user.email, 'alex@example.com');

    const meResponse = await fetch(`${baseUrl}/api/auth/me`, {
      headers: { Authorization: `Bearer ${signupBody.token}` }
    });

    assert.equal(meResponse.status, 200);
    const meBody = await meResponse.json();
    assert.equal(meBody.user.email, 'alex@example.com');
  } finally {
    await new Promise((resolve, reject) => server.close((error) => (error ? reject(error) : resolve())));
  }
});
