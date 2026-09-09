import test from 'node:test';
import assert from 'node:assert/strict';
import { initAutomotiveMotion } from '../src/lib/automotiveMotion.js';

test('Automotive camera settles, respects pause and touch, and removes every listener/frame', () => {
  const previous = Object.fromEntries(['matchMedia', 'document', 'IntersectionObserver', 'requestAnimationFrame', 'cancelAnimationFrame'].map(name => [name, globalThis[name]]));
  const events = new Map();
  const mediaEvents = new Map();
  const styles = new Map();
  const frames = new Map();
  let serial = 0;
  let observer;
  let paused = false;
  let controller;
  const media = { matches: true, addEventListener: (name, fn) => mediaEvents.set(name, fn), removeEventListener: name => mediaEvents.delete(name) };
  const stage = {
    style: { setProperty: (name, value) => styles.set(name, value), removeProperty: name => styles.delete(name) },
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 1200, height: 800 }),
    addEventListener: (name, fn, options) => { assert.equal(options.passive, true); events.set(name, fn); },
    removeEventListener: name => events.delete(name),
  };
  globalThis.matchMedia = () => media;
  globalThis.document = { hidden: false };
  globalThis.IntersectionObserver = class {
    constructor(callback) { this.callback = callback; observer = this; }
    observe() {}
    disconnect() { this.disconnected = true; }
  };
  globalThis.requestAnimationFrame = fn => { frames.set(++serial, fn); return serial; };
  globalThis.cancelAnimationFrame = id => frames.delete(id);
  const step = now => { const callbacks = [...frames.values()]; frames.clear(); callbacks.forEach(fn => fn(now)); };
  try {
    controller = initAutomotiveMotion({ querySelector: () => stage }, () => paused);
    observer.callback([{ isIntersecting: true }]);
    events.get('pointermove')({ clientX: 1200, clientY: 800 });
    for (let i = 1; i <= 100; i++) step(i * 16);
    assert.equal(frames.size, 0, 'No continuous JS loop when the camera has settled');
    assert.ok(parseFloat(styles.get('--auto-x')) < -11.9);
    assert.ok(parseFloat(styles.get('--auto-y')) > -6.01);
    assert.ok(parseFloat(styles.get('--auto-near-x')) > 21.9);
    events.get('pointerleave')(); assert.equal(frames.size, 1);
    paused = true; controller.sync(); assert.equal(frames.size, 0);
    assert.equal(styles.get('--auto-x'), '0.00px');
    events.get('pointermove')({ clientX: 0, clientY: 0 }); assert.equal(frames.size, 0);
    paused = false; controller.sync();
    media.matches = false; mediaEvents.get('change')();
    events.get('pointermove')({ clientX: 0, clientY: 0 }); assert.equal(frames.size, 0, 'Touch does not move the camera');
    media.matches = true; mediaEvents.get('change')();
    events.get('pointermove')({ clientX: 0, clientY: 0 }); assert.equal(frames.size, 1);
    document.hidden = true; controller.sync(); assert.equal(frames.size, 0);
    document.hidden = false; observer.callback([{ isIntersecting: false }]);
    events.get('pointermove')({ clientX: 0, clientY: 0 }); assert.equal(frames.size, 0);
    observer.callback([{ isIntersecting: true }]);
    events.get('pointermove')({ clientX: 0, clientY: 0 }); assert.equal(frames.size, 1);
    controller.destroy(); controller = null;
    assert.equal(frames.size, 0);
    assert.equal(events.size, 0);
    assert.equal(mediaEvents.size, 0);
    assert.equal(styles.size, 0);
    assert.equal(observer.disconnected, true);
  } finally {
    controller?.destroy();
    for (const [name, value] of Object.entries(previous)) {
      if (value === undefined) delete globalThis[name]; else globalThis[name] = value;
    }
  }
});
