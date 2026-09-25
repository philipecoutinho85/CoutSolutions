import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFile} from 'node:fs/promises';

for(const route of ['/ferramentas','/ferramentas/calculadora-cac','/ferramentas/google-ads-budget-planner']) test(`crawlable HTML and metadata ${route}`,async()=>{
  const html=await readFile('dist'+route+'/index.html','utf8');
  assert.equal((html.match(/<h1[ >]/g)||[]).length,1);
  assert.equal((html.match(/rel="canonical"/g)||[]).length,1);
  assert.ok(html.includes(`rel="canonical" href="https://www.coutsolutions.com.br${route}"`));
  assert.match(html,/<meta name="robots" content="index, follow/);
  for(const name of ['og:title','og:description','og:url','og:image','twitter:title','twitter:description','twitter:image'])assert.ok(html.includes(`="${name}"`));
  const schemas=[...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(x=>JSON.parse(x[1]));
  assert.equal(schemas.length,1);assert.ok(schemas[0]['@graph'].some(x=>x['@type']==='BreadcrumbList'));
  assert.ok(!(html.includes('aggregateRating')||html.includes('"review"')));
  if(route.includes('calculadora-cac')){assert.match(html,/O que é CAC/);assert.match(html,/id="cac-marketing"/);assert.ok(schemas[0]['@graph'].some(x=>x['@type']==='WebApplication'));}
  if(route.includes('google-ads-budget-planner')){assert.match(html,/Quanto investir em Google Ads/);assert.match(html,/id="budget-budget"/);assert.match(html,/Como calcular um cenário de orçamento para Google Ads/);assert.ok(schemas[0]['@graph'].some(x=>x['@type']==='WebApplication'));assert.ok(schemas[0]['@graph'].some(x=>x['@type']==='FAQPage'));}
  assert.ok((await readFile('dist/sitemap.xml','utf8')).includes(`<loc>https://www.coutsolutions.com.br${route}</loc>`));
});

test('404 file is custom, noindex and no SPA rewrite for unknown URLs',async()=>{
  const html=await readFile('dist/404.html','utf8');assert.match(html,/noindex,follow/);assert.match(html,/Esta página não foi encontrada/);
  const config=JSON.parse(await readFile('vercel.json','utf8'));assert.ok(config.rewrites.every(x=>!x.source.includes(':path*')));
});
