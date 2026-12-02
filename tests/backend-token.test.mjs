import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { once } from 'node:events';
import { copyFile, mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import http from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { createSiteServer } from '../backend/site.mjs';
import { readTokenSettings } from '../backend/token-settings.mjs';

const mint = 'So11111111111111111111111111111111111111112';
const pending = { contractAddress: '', buyUrl: '' };
const slot = /<script id="token-settings" type="application\/json">(.*?)<\/script>/s;

function request(socketPath, path, method = 'GET') {
  return new Promise((resolve, reject) => {
    const req = http.request({ socketPath, path, method, agent: false }, res => {
      let body = '';
      res.setEncoding('utf8');
      res.on('data', chunk => { body += chunk; });
      res.on('error', reject);
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body }));
    });
    req.on('error', reject);
    req.end();
  });
}

test('mint configuration supports local edits, environment overrides and a pending launch', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'nightowl-token-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const file = join(dir, 'token.json');
  await writeFile(file, JSON.stringify(pending));
  assert.deepEqual(readTokenSettings({}, file), pending);

  const local = { contractAddress: mint, buyUrl: 'https://example.com/market' };
  await writeFile(file, JSON.stringify(local));
  assert.deepEqual(readTokenSettings({}, file), local);
  assert.deepEqual(readTokenSettings({ TOKEN_CA: ' ' + mint + ' ' }, file), { contractAddress: mint, buyUrl: '' });
  assert.deepEqual(readTokenSettings({ TOKEN_CA: '', TOKEN_BUY_URL: local.buyUrl }, file), pending);
  assert.deepEqual(readTokenSettings({ TOKEN_CA: 'invalid' }, file), pending);
  assert.deepEqual(readTokenSettings({ TOKEN_CA: mint, TOKEN_BUY_URL: 'http://example.com' }, file),
    { contractAddress: mint, buyUrl: '' });
});

test('the same build serves the current public mint at both entry points', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'nightowl-site-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  await mkdir(join(dir, 'dist'));
  const index = new URL('../index.html', import.meta.url);
  await copyFile(index, join(dir, 'index.html'));
  await copyFile(index, join(dir, 'dist/index.html'));

  const env = { TOKEN_CA: mint, TOKEN_BUY_URL: 'https://example.com/swap?tag=$&', PRIVATE_KEY: 'secret-test-marker' };
  for (const production of [false, true]) {
    for (const settings of [pending, readTokenSettings(env)]) {
      const server = createSiteServer({ root: dir, production, token: settings });
      const ipc = process.platform === 'win32' ? '\\\\.\\pipe\\nightowl-' + randomUUID() : join(dir, 'site.sock');
      server.listen(ipc);
      await once(server, 'listening');
      try {
        for (const path of ['/', '/index.html']) {
          const page = await request(ipc, path);
          assert.equal(page.status, 200);
          assert.equal(page.headers['cache-control'], 'no-store');
          assert.deepEqual(JSON.parse(page.body.match(slot)[1]), settings);
          assert.ok(!page.body.includes(env.PRIVATE_KEY));
          const head = await request(ipc, path, 'HEAD');
          assert.equal(head.body, '');
          assert.equal(Number(head.headers['content-length']), Buffer.byteLength(page.body));
        }
        assert.equal((await request(ipc, '/backend/token.json')).status, 404);
      } finally {
        await new Promise(resolve => server.close(resolve));
      }
    }
  }
});
