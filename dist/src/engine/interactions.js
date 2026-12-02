import { validContract } from '../components/ui.js';
import { config } from '../config/project.config.js';

export function initInteractions() {
  const toast = document.querySelector('#toast');
  let toastTimer;

  function showToast(message) {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.hidden = false;
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2500);
  }

  for (const button of document.querySelectorAll('[data-copy]')) {
    button.addEventListener('click', async () => {
      if (!validContract) return;
      try {
        await navigator.clipboard.writeText(config.contractAddress);
        showToast('Contract copied');
      } catch {
        showToast('Unable to copy. Select the contract manually.');
      }
    });
  }

  initParallax();
}

function initParallax() {
  const hero = document.querySelector('.hero');
  const art = hero.querySelector('.hero-art');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(pointer: fine)');
  let visible = true;
  let frame = 0;
  let x = 0, y = 0, targetX = 0, targetY = 0;

  function allowed() {
    return config.motion && !reduced.matches && fine.matches && visible &&
      !document.hidden && !hero.classList.contains('user-paused');
  }

  function tick() {
    frame = 0;
    if (!allowed()) return;
    x += (targetX - x) * 0.075;
    y += (targetY - y) * 0.075;
    art.style.setProperty('--mx', `${x.toFixed(2)}px`);
    art.style.setProperty('--my', `${y.toFixed(2)}px`);
    if (Math.abs(x - targetX) + Math.abs(y - targetY) > 0.05) start();
  }

  function start() {
    if (!frame && allowed()) frame = requestAnimationFrame(tick);
  }

  function sync() {
    if (!allowed()) {
      cancelAnimationFrame(frame);
      frame = x = y = targetX = targetY = 0;
      art.style.removeProperty('--mx');
      art.style.removeProperty('--my');
    }
    hero.classList.toggle('motion-off', !config.motion || reduced.matches || !visible || document.hidden);
  }

  hero.addEventListener('pointermove', event => {
    if (!allowed()) return;
    const bounds = hero.getBoundingClientRect();
    targetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 24;
    targetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 13;
    start();
  });
  hero.addEventListener('pointerleave', () => {
    targetX = targetY = 0;
    start();
  });
  reduced.addEventListener('change', sync);
  fine.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  document.addEventListener('nightowl:motion', sync);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { threshold: 0.01 }).observe(hero);
  }
  sync();
}
