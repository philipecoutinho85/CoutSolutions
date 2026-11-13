import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const cases = [
  { slug: 'sobre-a-cout-solutions', heading: 'Sobre a Cout Solutions' },
  { slug: 'autor/philipe-coutinho', heading: 'Philipe Coutinho' }
];

for (const item of cases) {
  const html = await readFile(`dist/${item.slug}/index.html`, 'utf8');
  const url = `https://www.coutsolutions.com.br/${item.slug}`;
  const content = html.match(/<main id="seo-static-content"[\\s\\S]*?<\\/main>/)?.[0];
  assert.ok(content, `Missing static content: ${item.slug}`);
  assert.ok(html.includes(`<link rel="canonical" href="${url}"`), `Canonical mismatch: ${item.slug}`);
  assert.ok(content.includes(`>${item.heading}</h1>`), `H1 mismatch: ${item.slug}`);
  assert.ok(content.includes('href="https://www.coutsolutions.com.br/agencia-de-marketing-em-niteroi"'), `Commercial link missing: ${item.slug}`);
  const words = content.replace(/<[^>]*>/g, ' ').replace(/\\s+/g, ' ').trim().split(' ').filter(Boolean);
  assert.ok(words.length >= 190, `Static entity page too thin (${words.length} words): ${item.slug}`);
  assert.equal([...html.matchAll(/id="seo-static-route-schema"/g)].length, 1, `Expected one static page schema: ${item.slug}`);
  console.log(`PASS entity SEO: ${item.slug} (${words.length} words)`);
}
