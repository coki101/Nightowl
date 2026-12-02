import http from 'node:http';
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { extname, resolve, sep } from 'node:path';
import { renderTokenSettings } from './token-settings.mjs';

const mime = {
  '.js': 'application/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml',
  '.glb': 'model/gltf-binary', '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8', '.html': 'text/html; charset=utf-8',
};

export function createSiteServer({ root, production, token }) {
  const base = production ? resolve(root, 'dist') : root;
  const assets = resolve(base, production ? 'assets' : 'public/assets');

  return http.createServer((req, res) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    if (!['GET', 'HEAD'].includes(req.method)) {
      res.writeHead(405, { Allow: 'GET, HEAD' }).end();
      return;
    }

    let path;
    try {
      path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    } catch {
      res.writeHead(400).end();
      return;
    }
    if (path === '/health') {
      res.writeHead(200, { 'Content-Type': mime['.json'] }).end(req.method === 'HEAD' ? undefined : '{"status":"ok"}');
      return;
    }
    if (path === '/' || path === '/index.html') {
      const html = renderTokenSettings(readFileSync(resolve(base, 'index.html'), 'utf8'), token);
      res.writeHead(200, {
        'Content-Type': mime['.html'], 'Content-Length': Buffer.byteLength(html), 'Cache-Control': 'no-store',
      });
      res.end(req.method === 'HEAD' ? undefined : html);
      return;
    }

    const isAsset = path.startsWith('/assets/');
    if (!isAsset && !path.startsWith('/src/')) {
      res.writeHead(404).end('Not found');
      return;
    }
    const directory = isAsset ? assets : resolve(base, 'src');
    const file = resolve(directory, '.' + path.slice(isAsset ? '/assets'.length : '/src'.length));
    if (!file.startsWith(directory + sep) || !mime[extname(file)] || !existsSync(file) || !statSync(file).isFile()) {
      res.writeHead(404).end('Not found');
      return;
    }
    res.writeHead(200, {
      'Content-Type': mime[extname(file)], 'Content-Length': statSync(file).size,
      'Cache-Control': production && isAsset ? 'public, max-age=86400' : 'no-cache',
    });
    if (req.method === 'HEAD') res.end();
    else createReadStream(file).pipe(res);
  });
}
