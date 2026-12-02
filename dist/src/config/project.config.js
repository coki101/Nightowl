// The Node server embeds the public token settings before this module loads.
const token = JSON.parse(globalThis.document?.getElementById('token-settings')?.textContent || '{}');

export const config = Object.freeze({
  name: 'Nightowl AI',
  ticker: 'OWL',
  appUrl: 'https://app.nightowl.com/owl-ai',
  contractAddress: token.contractAddress ?? '',
  buyUrl: token.buyUrl ?? '',
  socials: { x: '', telegram: '', discord: '', github: '' },
  motion: true,
});
