import { readFileSync } from 'node:fs';
import { isSolanaMint, safeHttps } from '../src/config/token-validation.js';

const localFile = new URL('./token.json', import.meta.url);
const tokenSlot = '<script id="token-settings" type="application/json">';

export function readTokenSettings(env = process.env, file = localFile) {
  // An environment mint starts a new pair so it cannot inherit another token's buy link.
  let address = env.TOKEN_CA;
  let buyUrl = env.TOKEN_BUY_URL;
  if (address === undefined) {
    try {
      const local = JSON.parse(readFileSync(file, 'utf8'));
      address = local.contractAddress;
      buyUrl ??= local.buyUrl;
    } catch {
      console.warn('Cannot read backend/token.json. The contract is pending.');
    }
  }

  const mint = typeof address === 'string' ? address.trim() : '';
  if (mint && !isSolanaMint(mint)) console.warn('Invalid TOKEN_CA or contractAddress. Check the Solana mint.');
  const contractAddress = isSolanaMint(mint) ? mint : '';
  return { contractAddress, buyUrl: contractAddress ? safeHttps(buyUrl) : '' };
}

export function renderTokenSettings(html, settings) {
  // Only these public fields go into the page. Escape HTML's script terminator.
  const data = JSON.stringify({ contractAddress: settings.contractAddress, buyUrl: settings.buyUrl });
  return html.replace(tokenSlot + '{}', () => tokenSlot + data.replaceAll('<', '\\u003c'));
}
