import { cp, mkdir, readdir, rm } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { viewerModels } from '../src/config/viewer-models.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = resolve(root, 'dist');

async function checkModules(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = resolve(dir, entry.name);
    if (entry.isDirectory()) await checkModules(path);
    else if (entry.name.endsWith('.js')) {
      const result = spawnSync(process.execPath, ['--check', path], { stdio: 'inherit' });
      if (result.status !== 0) throw new Error(`Syntax error in ${path}`);
    }
  }
}

await checkModules(resolve(root, 'src'));
await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await cp(resolve(root, 'index.html'), resolve(dist, 'index.html'));
await cp(resolve(root, 'src'), resolve(dist, 'src'), { recursive: true });

// Keep the cover and every option in its 3D viewer available in production.
const assets = ['nightowl-white-owl.svg', 'nightowl-favicon.svg', 'images/city.webp', 'images/hero-owl.webp', 'vendor'];
for (const name of Object.values(viewerModels)) {
  assets.push(`images/${name}.webp`, `models/${name}.glb`);
}
for (const asset of assets) {
  await cp(resolve(root, 'public/assets', asset), resolve(dist, 'assets', asset), { recursive: true });
}
console.log('Production cover built in dist/');
