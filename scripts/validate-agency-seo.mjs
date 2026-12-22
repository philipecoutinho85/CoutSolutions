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
const actualH1 = main.split('<h1')[1]?.split('>')[1]?.split('<')[0];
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

const mobileHero = await readFile('dist/images/marketing-brand-portal-768.webp');
assert.ok(mobileHero.length > 1000 && mobileHero.length < 120_000, 'Imagem mobile de destaque ausente ou pesada');
assert.equal(mobileHero.toString('ascii', 0, 4), 'RIFF', 'Imagem WebP inválida');
assert.equal(mobileHero.toString('ascii', 8, 12), 'WEBP', 'Imagem WebP inválida');
assert.ok(html.includes('href="/images/marketing-brand-portal-768.webp"'), 'Preload da imagem mobile ausente');
console.log('PASS — imagem mobile WebP e preload no HTML da página de agência.');

const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'));
const agencyChunk = manifest['src/pages/MarketingNiteroi.tsx']?.file;
assert.ok(agencyChunk && html.includes('href="/' + agencyChunk + '" crossorigin data-agency-route-preload'), 'Preload do chunk da agência ausente');
assert.ok((await readFile('dist/' + agencyChunk)).length > 0, 'Chunk de agência ausente');
for (const example of agencySeo.caseExamples) {
  assert.ok(main.includes('href="' + example.path + '"'), 'Exemplo técnico sem link no HTML de agência');
  const caseHtml = await readFile('dist' + example.path + '/index.html', 'utf8');
  const caseMain = caseHtml.match(/<main id="seo-static-content"[\s\S]*?<\/main>/)?.[0];
  assert.ok(caseMain?.includes('href="/agencia-de-marketing-em-niteroi"'), 'Link de retorno ausente');
  assert.ok(caseMain?.includes('Limites do case'), 'Limites do case não disponíveis sem JavaScript');
  assert.ok(caseMain.replace(/<[^>]*>/g, ' ').trim().split(/\s+/).length > 170, 'Conteúdo inicial do case incompleto');
}
console.log('PASS — preload da rota, exemplos técnicos e conteúdo estático dos cases.');

const solutions = homepage.match(/<section[^>]*id="solucoes"[^>]*>[\s\S]*?<\/section>/)?.[0];
assert.ok(solutions && solutions.includes('solutions-deck'), 'Seção Soluções em slides ausente');
assert.equal((solutions.match(/<article class="cs-deck-slide"/g) || []).length, 4, 'Quatro soluções devem existir no HTML inicial');
assert.equal((solutions.match(/role="tab"/g) || []).length, 4, 'Quatro abas acessíveis necessárias');
assert.equal((solutions.match(/aria-selected="true"/g) || []).length, 1, 'Uma aba inicial selecionada');
for (const slug of ['estrategia', 'web', 'tecnologia', 'performance']) {
  assert.ok(solutions.includes('aria-controls="panel-' + slug + '"') && solutions.includes('id="panel-' + slug + '"'), 'Tab/painel desconectados: ' + slug);
}
for (const route of ['/servicos/criacao-de-sites', '/servicos/automacao-com-ia', '/servicos/trafego-pago', '/agencia-de-marketing-em-niteroi']) assert.ok(solutions.includes('href="' + route + '"'), 'Link perdido em Soluções: ' + route);
assert.ok(solutions.includes('data-contact="true"') && solutions.includes('class="cs-deck-prev"') && solutions.includes('class="cs-deck-next"'), 'CTA ou controles ausentes');
console.log('PASS — quatro slides, links, CTA e controles de Soluções.');

const journal = homepage.match(/<section[^>]*id="insights"[^>]*>[\s\S]*?<\/section>/)?.[0];
assert.ok(journal && journal.includes('cs-journal'), 'Insights editorial ausente');
assert.equal((journal.match(/<article\b/g) || []).length, 3, 'Três artigos de Insights devem existir no HTML');
for (const route of ['/insights', "/insights/como-medir-site-gera-oportunidades", "/insights/site-institucional-ou-landing-page", "/insights/como-qualificar-leads"]) assert.ok(journal.includes('href="' + route + '"'), 'Link perdido em Insights: ' + route);
console.log('PASS — Insights: três artigos e arquivo editorial preservados.');

assert.ok(journal.includes('cs-reading-room'), 'Nova direção visual de Insights ausente');
assert.equal((journal.match(/class="cs-reading-link"/g) || []).length, 3, 'Três chamadas editoriais necessárias');
assert.ok(!journal.includes('<svg') && !journal.includes('<img') && !journal.includes('<script'), 'Insights deve permanecer sem ilustrações e recursos adicionais');

assert.ok(solutions.includes('solutions-studio'), 'Novo palco de Soluções ausente');
assert.equal((solutions.match(/class="cs-slide-scope"/g) || []).length, 4, 'Entregas de cada solução preservadas');

const sitesHtml = await readFile('dist/criacao-de-sites-em-niteroi/index.html', 'utf8');
const sitesMain = sitesHtml.match(/<main id="seo-static-content"[\s\S]*?<\/main>/)?.[0];
assert.ok(sitesMain, 'Conteúdo estático de criação de sites ausente');
assert.match(sitesMain, /<h1[^>]*>Criação de sites em Niterói com estratégia, SEO e conversão<\/h1>/);
assert.equal(count(sitesMain, /<h1\b/g), 1);
assert.ok(sitesHtml.includes('<link rel="canonical" href="https://www.coutsolutions.com.br/criacao-de-sites-em-niteroi"'));
for (const route of ['/agencia-de-marketing-em-niteroi', '/insights/quanto-custa-criar-site-profissional-niteroi']) {
  assert.ok(sitesMain.includes('href="' + route + '"'), 'Link contextual ausente: ' + route);
}
assert.ok(homepage.includes('href="/criacao-de-sites-em-niteroi"'), 'Link para criação de sites ausente na Home');
const vercel = JSON.parse(await readFile('vercel.json', 'utf8'));
const legacyRoutes = ["/category/marketing","/potencialize-seu-negocio-e-atraia-mais-clientes-com-marketing-digital","/blog/marketing-de-referencia-saiba-como-planejar-a-sua-estrategia","/o-poder-do-marketing-digital"];
for (const route of legacyRoutes) {
  const rule = vercel.redirects.find(entry => entry.source === route && !entry.has);
  const slashRule = vercel.redirects.find(entry => entry.source === route + '/' && !entry.has);
  assert.ok(rule?.permanent && slashRule?.permanent && rule.destination === slashRule.destination, 'Redirecionamento legado divergente: ' + route);
  assert.ok(vercel.redirects.indexOf(rule) < vercel.redirects.findIndex(entry => entry.source === '/:path*'), 'Redirecionamento deve preceder a normalização de host');
}
console.log('PASS — H1, canonical, links de criação de sites e redirecionamentos legados.');

assert.deepEqual(service.address, agencySeo.address, 'Endereço estruturado da agência divergente');
for (const source of [main, sitesMain, homepage]) {
  assert.ok(source.includes(agencySeo.addressLabel), 'Endereço confirmado deve aparecer no HTML inicial');
}
assert.ok(homepage.includes('/images/case-automotive-original-768.webp') && homepage.includes('/images/case-automotive-original-1536.webp'));
for (const image of ['sites-niteroi-commercial-hero-1536.webp', 'sites-niteroi-commercial-hero-768.webp', 'case-automotive-original-1536.webp', 'case-automotive-original-768.webp']) {
  const bytes = await readFile('dist/images/' + image);
  assert.equal(bytes.toString('ascii', 0, 4), 'RIFF');
  assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
  assert.equal(bytes.readUInt32LE(4) + 8, bytes.length, 'WebP truncado: ' + image);
  assert.ok(bytes.length < 200000, 'Imagem excede orçamento: ' + image);
}
assert.ok(vercel.redirects.some(rule => rule.source === '/apresentacao-institucional.html' && rule.permanent));
assert.ok(vercel.headers.some(rule => rule.source === '/apresentacao-institucional' && rule.headers.some(header => header.key === 'X-Robots-Tag' && header.value.includes('noindex'))));
console.log('PASS — endereço local, imagens WebP responsivas e apresentação institucional.');
