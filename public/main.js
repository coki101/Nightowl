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
