import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const cases = [
  { slug: 'sobre-a-cout-solutions', heading: 'Marketing, tecnologia e inteligência conectados para transformar presença digital em vantagem comercial' },
  { slug: 'autor/philipe-coutinho', heading: 'Philipe Coutinho' }
];

for (const item of cases) {
  const html = await readFile(`dist/${item.slug}/index.html`, 'utf8');
  const url = `https://www.coutsolutions.com.br/${item.slug}`;
  const start = html.indexOf('<main id="seo-static-content"');
  const end = html.indexOf('</main>', start);
  const content = start >= 0 && end > start ? html.slice(start, end + 7) : '';
  assert.ok(content, `Missing static content: ${item.slug}`);
  assert.ok(html.includes(`<link rel="canonical" href="${url}"`), `Canonical mismatch: ${item.slug}`);
  assert.ok(content.includes(`>${item.heading}</h1>`), `H1 mismatch: ${item.slug}`);
  assert.ok(content.includes('href="/agencia-de-marketing-em-niteroi"'), `Commercial link missing: ${item.slug}`);
  const words = content.replace(/<[^>]*>/g, ' ').split(' ').filter(Boolean);
  assert.ok(words.length >= 190, `Static entity page too thin (${words.length} words): ${item.slug}`);
  assert.equal([...html.matchAll(/id="seo-static-route-schema"/g)].length, 1, `Expected one static page schema: ${item.slug}`);
  console.log(`PASS entity SEO: ${item.slug} (${words.length} words)`);
}

// Preserve the two visible contextual links in the shared home markup.
const home = await readFile('dist/index.html', 'utf8');
const aboutSection = home.match(/<section\b[^>]*\bid="sobre"[^>]*>[\s\S]*?<\/section>/)?.[0] ?? '';
assert.ok(aboutSection.includes('href="/agencia-de-marketing-em-niteroi"'), 'Home About section: missing agency link');
assert.ok(aboutSection.includes('href="/criacao-de-sites-em-niteroi"'), 'Home About section: missing sites link');
assert.ok(!home.includes('100% digital'), 'Home: exclusive digital service claim is inconsistent with appointment-based attendance');
console.log('PASS home contextual commercial links and appointment copy');
