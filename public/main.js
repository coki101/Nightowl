/* Public configuration only. No wallet access or transactions are performed. */
(() => {
  const clean = value => typeof value === 'string' ? value.trim() : '';
  const tokenCenter = 'https://nightowl.com/token-center';

  function httpsUrl(value) {
    try {
      const url = new URL(clean(value));
      return url.protocol === 'https:' && !url.username && !url.password ? url.href : '';
    } catch { return ''; }
  }

  // Solana mint addresses are base58 strings representing exactly 32 bytes.
  function solanaMint(value) {
    if (!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(value)) return false;
    const alphabet = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
    let number = 0n;
    for (const char of value) number = number * 58n + BigInt(alphabet.indexOf(char));
    const significantBytes = number === 0n ? 0 : Math.ceil(number.toString(16).length / 2);
    return significantBytes + (value.match(/^1*/)?.[0].length || 0) === 32;
  }

  async function copyAddress(address, contract, status) {
    try {
      await navigator.clipboard.writeText(contract);
      status.textContent = 'CA copiado.';
    } catch {
      const selection = window.getSelection();
      if (!selection) { status.textContent = 'Selecciona y copia el CA manualmente.'; return; }
      const range = document.createRange();
      range.selectNodeContents(address);
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'CA seleccionado. Cópialo manualmente.';
    }
  }

  function applyConfig(config) {
    const token = config?.token;
    const address = document.querySelector('[data-ca]');
    const network = clean(token?.network) || 'Solana';
    const ticker = clean(token?.ticker).replace(/^\$+/, '') || 'OWL';
    const contract = clean(token?.contract);
    const valid = network.toLowerCase() === 'solana' && solanaMint(contract);
    const buyUrl = httpsUrl(token?.buyUrl);
    const copy = document.getElementById('copy');
    const status = document.getElementById('copy-status');
    const notice = document.getElementById('buy-status');
    document.querySelector('[data-network]').textContent = '· ' + network;
    if (valid) {
      address.textContent = contract;
      copy.disabled = false;
      copy.addEventListener('click', () => copyAddress(address, contract, status));
      notice.textContent = 'CA configurado. Contrasta la dirección y el destino con el Token Center oficial antes de comprar.';
    } else if (contract) {
      address.textContent = 'CA no válido: comprueba la configuración';
      notice.textContent = 'La dirección configurada no es un mint de Solana válido. Consulta el Token Center.';
    }
    // Fail closed to official sale information if the custom configuration is incomplete.
    for (const link of document.querySelectorAll('[data-buy]')) {
      link.href = valid && buyUrl ? buyUrl : tokenCenter;
      link.textContent = 'Buy-in $' + ticker + ' ↗';
    }
    const socials = document.getElementById('social');
    for (const item of Array.isArray(config?.socials) ? config.socials : []) {
      const href = httpsUrl(item?.url);
      const label = clean(item?.label);
      if (!href || !label) continue;
      const link = document.createElement('a');
      link.href = href;
      link.textContent = label;
      socials.append(link);
    }
    socials.hidden = !socials.childElementCount;
  }

  fetch('./config.json', { cache: 'no-cache' })
    .then(response => { if (!response.ok) throw new Error('Config unavailable'); return response.json(); })
    .then(applyConfig)
    .catch(() => { /* HTML already contains working official links and safe defaults. */ });
})();