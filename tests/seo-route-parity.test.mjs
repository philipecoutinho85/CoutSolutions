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

test('Casa Niterói has a crawlable case with no unverified external URL', async () => {
  const { readFile } = await import('node:fs/promises');
  const [home, index, detail, sitemap, logo] = await Promise.all(['dist/index.html','dist/cases/index.html','dist/cases/casa-niteroi/index.html','dist/sitemap.xml','dist/cases/casa-niteroi-logo.webp'].map(path=>readFile(path)));
  for (const html of [home,index]) assert.ok(html.toString().includes('href="/cases/casa-niteroi"'));
  assert.ok(home.toString().includes('Ver todos os projetos'));
  assert.ok(detail.toString().includes('https://www.coutsolutions.com.br/cases/casa-niteroi'));
  assert.ok(detail.toString().includes('href="/criacao-de-sites-em-niteroi"'));
  assert.ok(!detail.toString().includes('Visitar site do projeto'));
  assert.ok(sitemap.toString().includes('<loc>https://www.coutsolutions.com.br/cases/casa-niteroi</loc>'));
  assert.equal(logo.toString('ascii',0,4),'RIFF');
  assert.equal(logo.toString('ascii',8,12),'WEBP');
  assert.ok(logo.length<30000);
});

test('Too Clean is accurately documented with original branding and no unverified website link', async () => {
  const { readFile } = await import('node:fs/promises');
  const [index, detail, sitemap, logo] = await Promise.all(['dist/cases/index.html','dist/cases/too-clean/index.html','dist/sitemap.xml','dist/cases/too-clean-logo.webp'].map(path=>readFile(path)));
  assert.ok(index.toString().includes('href="/cases/too-clean"'));
  assert.ok(detail.toString().includes('https://www.coutsolutions.com.br/cases/too-clean'));
  assert.ok(detail.toString().includes('Higienização de estofados'));
  assert.ok(!detail.toString().includes('Visitar site do projeto'));
  assert.ok(sitemap.toString().includes('<loc>https://www.coutsolutions.com.br/cases/too-clean</loc>'));
  assert.equal(logo.toString('ascii',0,4),'RIFF');
  assert.equal(logo.toString('ascii',8,12),'WEBP');
  assert.ok(logo.length<30000);
});
