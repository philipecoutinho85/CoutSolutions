import test from 'node:test';
import assert from 'node:assert/strict';
import { CONNECTIONS, LOCATIONS, locationVector, projectGlobe, rotateGlobe, routePoint, viewToGlobeMatrix } from '../src/lib/earthGeometry.js';
import { initEarthGlobe } from '../src/lib/earthGlobe.js';

test('Geographic markers and the shader use inverse rotations at every longitude', () => {
  for (let angle = 0; angle < Math.PI * 2; angle += .17) {
    for (const location of LOCATIONS) {
      const original = locationVector(location);
      const rotated = rotateGlobe(original, angle);
      const matrix = viewToGlobeMatrix(angle);
      const restored = original.map((_, i) => rotated.reduce((n, v, j) => n + v * matrix[j * 3 + i], 0));
      restored.forEach((v, i) => assert.ok(Math.abs(v - original[i]) < .000001));
    }
  }
});

test('Every continental route stays above the Earth and reaches the correct markers', () => {
  const positions = LOCATIONS.map(locationVector);
  for (const [a, b] of CONNECTIONS) {
    for (let i = 0; i <= 100; i++) {
      const p = routePoint(positions[a], positions[b], i / 100);
      assert.ok(Math.hypot(...p) >= 1.0079 && Math.hypot(...p) <= 1.139);
      if (i === 0 || i === 100) p.forEach((v, j) => assert.ok(Math.abs(v - positions[i === 0 ? a : b][j] * 1.008) < 1e-9));
    }
  }
  assert.equal(projectGlobe([0, 0, -1], 0).visible, false);
  assert.equal(projectGlobe([0, 0, 1], 0).visible, true);
  assert.equal(projectGlobe([1.2, 0, -.1], 0).visible, true);
});

function environment() {
  class Element {
    attributes = {};
    children = [];
    events = new Map();
    classes = new Set();
    classList = { add: name => this.classes.add(name), remove: name => this.classes.delete(name) };
    setAttribute(name, value) { this.attributes[name] = value; }
    append(child) { this.children.push(child); }
    replaceChildren() { this.children = []; }
    addEventListener(name, fn) { this.events.set(name, fn); }
    removeEventListener(name) { this.events.delete(name); }
    getBoundingClientRect() { return { width: 390 }; }
  }
  const calls = [];
  const gl = new Proxy({}, { get: (_, name) => {
    if (name === 'getShaderPrecisionFormat') return () => ({ precision: 23 });
    if (name === 'getShaderParameter' || name === 'getProgramParameter') return () => true;
    if (name === 'getError') return () => 'NO_ERROR';
    if (/^[A-Z_0-9]+$/.test(name)) return name;
    return (...args) => { calls.push([name, ...args]); return {}; };
  } });
  const canvas = new Element();
  canvas.getContext = () => gl;
  const network = new Element();
  const earth = new Element();
  earth.querySelector = selector => selector.includes('canvas') ? canvas : network;
  const images = [];
  const observers = [];
  const frames = new Map();
  let serial = 0;
  class Observer {
    constructor(callback) { this.callback = callback; observers.push(this); }
    observe() {}
    disconnect() { this.disconnected = true; }
  }
  const globals = {
    window: Object.assign(new Element(), { devicePixelRatio: 3 }),
    document: { hidden: false, createElementNS: () => new Element() },
    Image: class { constructor() { images.push(this); this.naturalWidth = 2048; this.naturalHeight = 1024; } },
    IntersectionObserver: Observer,
    ResizeObserver: Observer,
    requestAnimationFrame: fn => { frames.set(++serial, fn); return serial; },
    cancelAnimationFrame: id => frames.delete(id),
  };
  const old = Object.fromEntries(Object.keys(globals).map(key => [key, globalThis[key]]));
  Object.assign(globalThis, globals);
  return { earth, canvas, network, images, observers, frames, calls,
    enter() { observers[0].callback([{ isIntersecting: true }]); },
    load() { images.forEach(image => image.onload?.()); },
    step(now) { const callbacks = [...frames.values()]; frames.clear(); callbacks.forEach(fn => fn(now)); },
    restore() { Object.keys(globals).forEach(key => { if (old[key] === undefined) delete globalThis[key]; else globalThis[key] = old[key]; }); },
  };
}

test('Globe lazily loads, pauses for system/user/offscreen, resumes without jumps, and releases resources', () => {
  const env = environment();
  let paused = true;
  let globe;
  try {
    globe = initEarthGlobe(env.earth, () => paused);
    assert.equal(env.images.length, 0);
    env.enter();
    env.load();
    assert.ok(env.earth.classes.has('globe-ready'));
    assert.equal(env.canvas.width, 780); // Mobile DPR is capped at 2.
    assert.equal(env.frames.size, 0);
    paused = false; globe.sync(); env.step(100); env.step(140);
    const before = env.calls.filter(c => c[0] === 'uniform1f' && typeof c[2] === 'number').length;
    assert.equal(env.frames.size, 1);
    paused = true; globe.sync(); env.step(5000);
    assert.equal(env.frames.size, 0);
    assert.equal(env.calls.filter(c => c[0] === 'uniform1f' && typeof c[2] === 'number').length, before);
    paused = false; globe.sync();
    document.hidden = true; globe.sync(); assert.equal(env.frames.size, 0);
    document.hidden = false; globe.sync(); assert.equal(env.frames.size, 1);
    env.observers[0].callback([{ isIntersecting: false }]); assert.equal(env.frames.size, 0);
    env.enter(); assert.equal(env.frames.size, 1);
    globe.destroy();
    assert.equal(env.frames.size, 0);
    assert.ok(env.observers.every(observer => observer.disconnected));
    assert.equal(env.calls.filter(call => call[0] === 'deleteTexture').length, 3);
    assert.equal(env.calls.filter(call => call[0] === 'deleteProgram').length, 1);
    assert.equal(env.canvas.events.size, 0);
    assert.equal(env.network.children.length, 0);
    globe.sync(); assert.equal(env.frames.size, 0);
    globe = null;
  } finally { globe?.destroy(); env.restore(); }
});

test('Failed texture or lost GPU context preserves the image fallback', () => {
  for (const failure of ['texture', 'context', 'unmount-before-load']) {
    const env = environment();
    try {
      const globe = initEarthGlobe(env.earth, () => false);
      env.enter();
      if (failure === 'texture') env.images[0].onerror();
      else if (failure === 'context') { env.load(); env.canvas.events.get('webglcontextlost')({ preventDefault() {} }); }
      else globe.destroy();
      assert.equal(env.earth.classes.has('globe-ready'), false);
      assert.equal(env.frames.size, 0);
      env.load();
      assert.equal(env.frames.size, 0);
      if (failure !== 'unmount-before-load') globe.destroy();
    } finally { env.restore(); }
  }
});
