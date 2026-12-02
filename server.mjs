import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createSiteServer } from './backend/site.mjs';
import { readTokenSettings } from './backend/token-settings.mjs';

const root = fileURLToPath(new URL('.', import.meta.url));
const production = process.argv[2] !== '--source' && existsSync(resolve(root, 'dist/index.html'));
const port = Number(process.env.PORT || 5173);
const server = createSiteServer({ root, production, token: readTokenSettings() });

server.listen(port, '0.0.0.0', () => {
  console.log(`Nightowl ${production ? 'production' : 'source'} listening on http://localhost:${port}`);
});
