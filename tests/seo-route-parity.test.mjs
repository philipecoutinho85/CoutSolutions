import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createJsonLdScript } from '../src/lib/seoMeta.ts';

test('React replaces only the route graph, preserving global entity JSON-LD and cleaning up on unmount', () => {
  const nodes = new Map();
  const element = id => ({
    id,
    textContent: '',
    setAttribute(name, value) { this[name] = value; },
    remove() { nodes.delete(this.id); },
  });
  nodes.set('seo-static-route-schema', element('seo-static-route-schema'));
  nodes.set('global-entity', element('global-entity'));
  const before = globalThis.document;
  globalThis.document = {
    getElementById: id => nodes.get(id) ?? null,
    querySelector: selector => nodes.get(selector.slice(1)) ?? null,
    createElement: () => element(''),
    head: { appendChild(node) { nodes.set(node.id, node); } }
  };
  try {
    const graph = { '@context': 'https://schema.org', '@graph': [{ '@type': 'Service' }] };
    const cleanup = createJsonLdScript('react-route-schema', graph);
    assert.equal(nodes.has('seo-static-route-schema'), false);
    assert.equal(nodes.has('global-entity'), true);
    assert.deepEqual(JSON.parse(nodes.get('react-route-schema').textContent), graph);
    cleanup();
    assert.deepEqual([...nodes.keys()], ['global-entity']);
    // Re-mount (React StrictMode) must not create duplicates.
    const second = createJsonLdScript('react-route-schema', graph);
    assert.deepEqual([...nodes.keys()], ['global-entity', 'react-route-schema']);
    second();
  } finally {
    if (before === undefined) delete globalThis.document;
    else globalThis.document = before;
  }
});
