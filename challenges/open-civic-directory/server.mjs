import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const read = (relative) => readFile(new URL(relative, import.meta.url));
const resources = JSON.parse(await read('./fixtures/resources.json'));
const assets = new Map([
  ['/', ['./public/index.html', 'text/html; charset=utf-8']],
  ['/styles.css', ['./public/styles.css', 'text/css; charset=utf-8']],
  ['/app.js', ['./public/app.js', 'text/javascript; charset=utf-8']],
]);

function json(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(body));
}

export function makeServer() {
  return createServer(async (req, res) => {
    try {
      if (req.method !== 'GET') {
        res.setHeader('Allow', 'GET');
        return json(res, 405, { error: 'Method not allowed' });
      }
      const url = new URL(req.url, 'http://localhost');
      if (url.pathname === '/health') return json(res, 200, { status: 'ok' });
      if (url.pathname === '/api/resources') {
        // Backend track extension point: query validation and pagination.
        return json(res, 200, { resources });
      }
      // Full-stack track extension point: individual resource endpoint.
      const asset = assets.get(url.pathname);
      if (asset) {
        const content = await read(asset[0]);
        res.writeHead(200, { 'Content-Type': asset[1] });
        return res.end(content);
      }
      return json(res, 404, { error: 'Not found' });
    } catch {
      return json(res, 500, { error: 'Could not complete request' });
    }
  });
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const port = Number(process.env.PORT ?? '4173');
  if (!Number.isInteger(port) || port < 1024 || port > 65535) {
    console.error('PORT must be an integer from 1024 to 65535.');
    process.exitCode = 1;
  } else {
    makeServer().listen(port, '127.0.0.1', () => {
      console.log('Fictional directory running at http://127.0.0.1:' + port);
    });
  }
}
