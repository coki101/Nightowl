import { contract, launch, logo } from './ui.js';

export function header() {
  return `<header class="header" id="top">
    <div class="nav-shell">
      ${logo()}
      <div class="nav-ca">${contract()}</div>
      ${launch()}
    </div>
  </header>`;
}
