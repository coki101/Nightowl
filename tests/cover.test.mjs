import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { header } from '../src/components/layout.js';
import { hero } from '../src/sections/hero.js';
import { motionAllowed, qualityProfile } from '../src/engine/motion-manager.js';

test('cover and header expose only valid internal link targets', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const page = html + header() + `<main id="main">${hero()}</main>`;
  assert.equal((page.match(/<section\b/g) ?? []).length, 1);
  assert.match(page, /id="hero-title"/);
  assert.match(page, /class="metrics"/);
  assert.doesNotMatch(page, /<footer\b|class="menu-toggle"/);
  for (const [, target] of page.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(page.includes(`id="${target}"`), target);
  }
});

test('motion respects pause, visibility, configuration and accessibility', () => {
  assert.ok(motionAllowed());
  for (const state of [{ paused: true }, { reduced: true }, { hidden: true }, { enabled: false }]) {
    assert.equal(motionAllowed(state), false);
  }
});

test('quality profile caps resolution for smaller screens and low memory', () => {
  assert.deepEqual(qualityProfile(390, 3), { name: 'mobile', dpr: 1 });
  assert.deepEqual(qualityProfile(768, 2), { name: 'balanced', dpr: 1.25 });
  assert.deepEqual(qualityProfile(1440, 3), { name: 'high', dpr: 1.5 });
  assert.equal(qualityProfile(1440, 2, 2).name, 'mobile');
});
