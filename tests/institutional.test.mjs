import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { initInstitutionalEntry } from '../src/lib/institutionalEntry.js';

test('Every approved paragraph and title is retained in the isolated document', async () => {
  const original = JSON.parse(await readFile(new URL('./fixtures/institutional-copy.json', import.meta.url), 'utf8'));
  const html = await readFile(new URL('../public/apresentacao-institucional/index.html', import.meta.url), 'utf8');
  const normalized = html.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');
  for (const approved of original) assert.ok(normalized.includes(approved), `Approved text missing: ${approved}`);
});

test('Institutional entry restores position and focus, tolerates denied storage, and removes listeners', () => {
  const originals = Object.fromEntries(['location','sessionStorage','scrollY','window','requestAnimationFrame','cancelAnimationFrame'].map(key => [key, globalThis[key]]));
  const listeners = new Map(), browserListeners = new Map();
  let saved = null, focused = false, scrolled = null, scheduled;
  const entry = { addEventListener: (type, fn) => listeners.set(type, fn), removeEventListener: type => listeners.delete(type), focus: () => focused = true };
  Object.assign(globalThis, {
    location: { pathname: '/', search: '?origin=site', hash: '#sobre' }, scrollY: 2150,
    sessionStorage: { getItem: () => saved, setItem: (_key, value) => saved = value, removeItem: () => saved = null },
    window: { addEventListener: (type, fn) => browserListeners.set(type, fn), removeEventListener: type => browserListeners.delete(type), scrollTo: options => scrolled = options.top },
    requestAnimationFrame: fn => { scheduled = fn; return 1; }, cancelAnimationFrame: () => scheduled = undefined,
  });
  try {
    const cleanup = initInstitutionalEntry({ querySelector: () => entry });
    listeners.get('click')();
    assert.equal(JSON.parse(saved).y, 2150);
    assert.equal(JSON.parse(saved).path, '/?origin=site#sobre');
    browserListeners.get('pageshow')(); scheduled();
    assert.equal(scrolled, 2150); assert.equal(focused, true); assert.equal(saved, null);
    globalThis.sessionStorage.setItem = () => { throw new Error('Storage disabled'); };
    assert.doesNotThrow(() => listeners.get('click')());
    cleanup();
    assert.equal(listeners.size, 0); assert.equal(browserListeners.size, 0);
  } finally {
    for (const [key, value] of Object.entries(originals)) {
      if (value === undefined) delete globalThis[key]; else globalThis[key] = value;
    }
  }
});
