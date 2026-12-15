import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import app from '../src/app.js';
import { addMonths, warrantyInfo } from '../src/warranty.js';

let server, url;
before(() => new Promise((done) => {
  server = app.listen(0, () => { url = `http://localhost:${server.address().port}/api/items`; done(); });
}));
after(async () => { server.close(); await mongoose.disconnect(); });

const send = (method, path = '', body) => fetch(url + path, {
  method, headers: { 'Content-Type': 'application/json' }, body: body && JSON.stringify(body),
});

test('month-end dates are clamped', () => {
  assert.equal(addMonths('2028-01-31', 1).toISOString().slice(0, 10), '2028-02-29');
});

test('status boundaries', () => {
  const at = (now) => warrantyInfo('2026-01-01', 12, new Date(now)).status;
  assert.equal(at('2026-12-01'), 'active');
  assert.equal(at('2026-12-02'), 'expiring');
  assert.equal(at('2027-01-01'), 'expiring');
  assert.equal(at('2027-01-02'), 'expired');
});

test('rejects invalid input and ids', async () => {
  assert.equal((await send('POST', '', {})).status, 400);
  const future = { name: 'TV', purchaseDate: '2999-01-01', warrantyMonths: 12 };
  assert.equal((await send('POST', '', future)).status, 400);
  assert.equal((await send('DELETE', '/abc')).status, 400);
});

// Runs only against a disposable database: TEST_MONGO_URI=... npm test
test('create, read, update, delete', { skip: !process.env.TEST_MONGO_URI }, async () => {
  await mongoose.connect(process.env.TEST_MONGO_URI);
  const res = await send('POST', '', { name: 'TV', purchaseDate: '2026-01-01', warrantyMonths: 12 });
  assert.equal(res.status, 201);
  const { _id } = await res.json();
  assert.ok((await (await send('GET')).json()).some((i) => i._id === _id));
  assert.equal((await (await send('PUT', `/${_id}`, { name: 'OLED TV' })).json()).name, 'OLED TV');
  assert.equal((await send('DELETE', `/${_id}`)).status, 204);
  assert.equal((await send('DELETE', `/${_id}`)).status, 404);
});
