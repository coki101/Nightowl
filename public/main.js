/* Public configuration only. No wallet access or transactions. */
(() => {
  const OFFICIAL = 'https://nightowl.com/token-center';
  const clean = value => typeof value === 'string' ? value.trim() : '';
  function httpsUrl(value) {
    try { const url = new URL(clean(value)); return url.protocol === 'https:' && !url.username && !url.password ? url.href : ''; }
    catch { return ''; }
  }
  // Syntactic validation only: a Solana mint is a base58-encoded 32-byte value.
  function validMint(value) {
    const alphabet = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
    if (!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(value)) return false;
    let n = 0n;
    for (const char of value) n = n * 58n + BigInt(alphabet.indexOf(char));
    const bytes = n === 0n ? 0 : Math.ceil(n.toString(16).length / 2);
    return bytes + value.match(/^1*/)[0].length === 32;
  }
  async function copyContract(address, value, status) {
    try { await navigator.clipboard.writeText(value); status.textContent = 'CA copiado.'; }
    catch {
      const selection = window.getSelection();
      if (!selection) { status.textContent = 'Copia el CA manualmente.'; return; }
      const range = document.createRange();
      range.selectNodeContents(address);
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'CA seleccionado. Cópialo manualmente.';
    }
  }
  function applyConfig(config) {
    const token = config?.token;
    const ticker = clean(token?.ticker).replace(/^\$+/, '') || 'OWL';
    const network = clean(token?.network) || 'Solana';
    const value = clean(token?.contract);
    const valid = network.toLowerCase() === 'solana' && validMint(value);
    const buyUrl = httpsUrl(token?.buyUrl);
    const address = document.querySelector('[data-ca]');
    const copy = document.getElementById('copy');
    const status = document.getElementById('copy-status');
    const notice = document.getElementById('buy-status');
    document.querySelector('[data-network]').textContent = '· ' + network.toUpperCase();
    document.querySelector('[data-ticker]').textContent = '$' + ticker;
    document.querySelector('[data-chain]').textContent = network;
    if (valid) {
      address.textContent = value;
      copy.disabled = false;
      copy.addEventListener('click', () => copyContract(address, value, status));
      notice.textContent = 'CA configurado. Contrasta la dirección y el destino con el emisor. Los criptoactivos implican riesgo de pérdida.';
    } else if (value) {
      address.textContent = 'CA no válido: revisa la configuración';
      notice.textContent = 'La dirección no tiene un formato Solana válido. Consulta el Token Center oficial.';
    }
    for (const link of document.querySelectorAll('[data-buy]')) {
      link.href = valid && buyUrl ? buyUrl : OFFICIAL;
      link.textContent = 'Buy-in $' + ticker + ' ↗';
    }
    const socials = document.getElementById('social');
    for (const item of Array.isArray(config?.socials) ? config.socials : []) {
      const href = httpsUrl(item?.url), label = clean(item?.label);
      if (!href || !label) continue;
      const link = document.createElement('a');
      link.href = href; link.textContent = label;
      socials.append(link);
    }
    socials.hidden = !socials.childElementCount;
  }
  fetch('./config.json', { cache: 'no-cache' })
    .then(response => { if (!response.ok) throw new Error('Config unavailable'); return response.json(); })
    .then(applyConfig)
    .catch(() => { /* Keep usable HTML defaults and official destinations. */ });
})();

/* Interactive conceptual workspace, independent from the real Nightowl application. */
(() => {
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  function activate(tab, focus = false) {
    if (!tab || !tabs.includes(tab)) return;
    for (const candidate of tabs) {
      const active = candidate === tab;
      candidate.setAttribute('aria-selected', String(active));
      candidate.tabIndex = active ? 0 : -1;
      document.getElementById(candidate.getAttribute('aria-controls')).hidden = !active;
    }
    if (focus) tab.focus();
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(tab));
    tab.addEventListener('keydown', event => {
      const targets = {ArrowDown:(index+1)%tabs.length,ArrowRight:(index+1)%tabs.length,ArrowUp:(index+tabs.length-1)%tabs.length,ArrowLeft:(index+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1};
      if (!Object.hasOwn(targets,event.key)) return;
      event.preventDefault(); activate(tabs[targets[event.key]],true);
    });
  });
  document.querySelectorAll('[data-open-tab]').forEach(link => link.addEventListener('click', () => activate(document.getElementById('tab-' + link.dataset.openTab))));
  // Highlight the visible section without hiding any content or blocking scroll.
  const navigation = [...document.querySelectorAll('.section-nav a')];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio)[0];
      if (!visible) return;
      for (const link of navigation) {
        if (link.hash === '#' + visible.target.id) link.setAttribute('aria-current','location');
        else link.removeAttribute('aria-current');
      }
    }, {rootMargin:'-20% 0px -45% 0px',threshold:[0,.2,.6]});
    for (const link of navigation) { const section = document.getElementById(link.hash.slice(1)); if (section) observer.observe(section); }
  }
})();
