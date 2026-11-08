import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { agencySeo } from '../src/data/marketingNiteroiSeoContent.js';

const url = 'https://www.coutsolutions.com.br/agencia-de-marketing-em-niteroi';
const [html, homepage] = await Promise.all([
  readFile('dist/agencia-de-marketing-em-niteroi/index.html', 'utf8'),
  readFile('dist/index.html', 'utf8')
]);

const count = (text, pattern) => [...text.matchAll(pattern)].length;
const main = html.match(/<main id="seo-static-content"[\s\S]*?<\/main>/)?.[0];
assert.ok(main, 'HTML inicial sem conteúdo da página comercial');
assert.ok(html.includes('<title>' + agencySeo.title + '</title>'), 'SEO title desatualizado');
assert.ok(html.includes('<link rel="canonical" href="' + url + '"'), 'Canonical incorreta');
const actualH1 = main.split('<h1')[1]?.split('>')[1]?.split('</h1>')[0];
assert.equal(actualH1, agencySeo.headlinePrefix, 'H1 inicial divergente');
assert.ok(main.includes(agencySeo.intro), 'Apresentação inicial divergente');
for (const faq of agencySeo.faqs) {
  assert.ok(main.includes(faq.question) && main.includes(faq.answer), 'FAQ ausente no HTML: ' + faq.question);
}
for (const slug of ['criacao-de-sites-em-niteroi', 'seo-em-niteroi', 'trafego-pago-em-niteroi']) {
  assert.ok(main.includes('href="/' + slug + '"'), 'Link de serviço ausente: ' + slug);
}
assert.ok(homepage.includes('href="/agencia-de-marketing-em-niteroi"'), 'Link contextual da Home ausente');
assert.equal(count(html, /id="seo-static-route-schema"/g), 1, 'Schema estático ausente ou duplicado');
const raw = html.match(/<script id="seo-static-route-schema"[^>]*>([\s\S]*?)<\/script>/)?.[1];
assert.ok(raw, 'JSON-LD da rota não encontrado');
const graph = JSON.parse(raw)['@graph'];
assert.ok(Array.isArray(graph), 'JSON-LD deve conter um @graph');
const faqPage = graph.find(entry => entry['@type'] === 'FAQPage');
assert.ok(faqPage, 'FAQPage ausente');
assert.deepEqual(faqPage.mainEntity.map(entry => [entry.name, entry.acceptedAnswer.text]), agencySeo.faqs.map(faq => [faq.question, faq.answer]), 'FAQPage divergente');
const service = graph.find(entry => entry['@type'] === 'ProfessionalService');
assert.ok(service && service.name === 'Cout Solutions — Agência de Marketing em Niterói', 'ProfessionalService inconsistente');
console.log('PASS — agência Niterói: title, canonical, H1, links, FAQ e Schema validados.');
