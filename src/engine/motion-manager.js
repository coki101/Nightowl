import { config } from '../config/project.config.js';

export function motionAllowed({ enabled = true, paused = false, reduced = false, hidden = false } = {}) {
  return enabled && !paused && !reduced && !hidden;
}

export function qualityProfile(width, dpr = 1, memory = 8) {
  if (width < 721 || memory <= 2) return { name: 'mobile', dpr: 1 };
  if (width <= 1050 || memory <= 4) return { name: 'balanced', dpr: Math.min(dpr, 1.25) };
  return { name: 'high', dpr: Math.min(dpr, 1.5) };
}

export function initMotionManager() {
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const button = document.querySelector('[data-motion]');

  // The hero owns the pause button. Its state also governs the viewer and CSS animations.
  function sync() {
    const paused = button.getAttribute('aria-pressed') === 'true';
    const allowed = motionAllowed({ enabled: config.motion, paused, reduced: reduced.matches, hidden: document.hidden });
    const quality = qualityProfile(innerWidth, devicePixelRatio, navigator.deviceMemory ?? 8);
    root.dataset.motionState = allowed ? 'on' : 'off';
    root.dataset.userMotion = paused ? 'paused' : 'running';
    root.dataset.quality = quality.name;
    document.dispatchEvent(new CustomEvent('nightowl:motion', { detail: { allowed, paused, quality } }));
  }

  button.addEventListener('click', sync);
  reduced.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('resize', sync, { passive: true });
  sync();
}
