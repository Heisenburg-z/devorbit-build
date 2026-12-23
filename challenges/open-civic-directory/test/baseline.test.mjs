import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeServer } from '../server.mjs';
import { classify, evaluate } from '../classifier.mjs';

test('directory serves page, assets and fictional warning', async () => {
  await withServer(async base => {
    const page = await fetch(base + '/');
    assert.equal(page.status, 200);
    assert.match(await page.text(), /Training data only/);
    for (const file of ['/app.js', '/styles.css']) assert.equal((await fetch(base + file)).status, 200);
  });
});

test('directory collection returns all nine fictional resources with stable IDs', async () => {
  await withServer(async base => {
    const response = await fetch(base + '/api/resources');
    assert.equal(response.status, 200);
    const { resources } = await response.json();
    assert.equal(resources.length, 9);
    assert.equal(new Set(resources.map(row => row.id)).size, 9);
    assert.ok(resources.every(row => typeof row.stepFree === 'boolean'));
  });
});

test('health and unknown route', async () => {
  await withServer(async base => {
    assert.deepEqual(await (await fetch(base + '/health')).json(), { status: 'ok' });
    assert.equal((await fetch(base + '/not-found')).status, 404);
    assert.equal((await fetch(base + '/api/resources', { method: 'POST' })).status, 405);
  });
});

test('classifier returns a supported label and evaluation reports all rows', () => {
  assert.ok(['unknown', 'library', 'study', 'recycling'].includes(classify('books')));
  const result = evaluate();
  assert.equal(result.total, 8);
  assert.equal(result.predictions.length, 8);
  assert.ok(result.accuracy >= 0 && result.accuracy <= 1);
});

async function withServer(run) {
  const server = makeServer();
  try {
    await new Promise((resolve, reject) => {
      server.once('error', reject);
      server.listen(0, '127.0.0.1', resolve);
    });
    await run('http://127.0.0.1:' + server.address().port);
  } finally {
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
  }
}
