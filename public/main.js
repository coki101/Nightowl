const tabs = [...document.querySelectorAll('[role="tab"]')];

function activateTab(tab, focus = false) {
  for (const candidate of tabs) {
    const active = candidate === tab;
    candidate.setAttribute('aria-selected', String(active));
    candidate.tabIndex = active ? 0 : -1;
    document.getElementById(candidate.getAttribute('aria-controls')).hidden = !active;
  }
  if (focus) tab.focus();
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateTab(tab));
  tab.addEventListener('keydown', (event) => {
    const destinations = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1
    };
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    activateTab(tabs[destinations[event.key]], true);
  });
});

document.querySelectorAll('.modes-strip a').forEach((link) => {
  link.addEventListener('click', () => activateTab(document.getElementById(link.dataset.select || 'chat')));
});

function httpsUrl(value) {
  if (typeof value !== 'string') return '';
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : '';
  } catch {
    return '';
  }
}

function clean(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function applyConfig(config) {
  const token = config?.token;
  const contract = clean(token?.contract);
  const ticker = clean(token?.ticker).replace(/^\$+/, '');
  const network = clean(token?.network);
  const buyUrl = httpsUrl(token?.buyUrl);
  const label = ticker ? 'Buy-in $' + ticker : 'Buy-in';
  const buy = document.getElementById('token-buy');
  const shortcut = document.querySelector('[data-buy]');
  shortcut.textContent = label;
  if (network) document.querySelector('[data-network]').textContent = '· ' + network;
  if (contract) {
    const address = document.querySelector('[data-ca]');
    address.textContent = contract;
    const copy = document.getElementById('copy');
    const status = document.getElementById('copy-status');
    copy.disabled = false;
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(contract);
        status.textContent = 'CA copiado.';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(address);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = 'Dirección seleccionada. Cópiala manualmente.';
      }
    });
  }
  if (contract && ticker && network && buyUrl) {
    for (const link of [buy, shortcut]) {
      link.href = buyUrl;
      link.textContent = label;
      link.hidden = false;
    }
    document.getElementById('buy-status').textContent = 'Comprueba la red y el CA completo antes de continuar.';
  }
  const socialNav = document.getElementById('social');
  for (const social of Array.isArray(config?.socials) ? config.socials : []) {
    const url = httpsUrl(social?.url);
    const name = clean(social?.label);
    if (!url || !name) continue;
    const link = document.createElement('a');
    link.href = url;
    link.textContent = name;
    socialNav.append(link);
  }
  socialNav.hidden = !socialNav.childElementCount;
}

try {
  const response = await fetch('./config.json', { cache: 'no-cache' });
  if (response.ok) applyConfig(await response.json());
} catch {
  // The page and the official destinations remain available with defaults.
}
