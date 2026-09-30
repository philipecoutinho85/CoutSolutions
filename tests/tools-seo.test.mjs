import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFile} from 'node:fs/promises';

const routes=[
  '/ferramentas',
  '/ferramentas/calculadora-cac',
  '/ferramentas/calculadora-funil-de-vendas',
  '/ferramentas/calculadora-roi-roas',
  '/ferramentas/gerador-utm',
  '/ferramentas/simulador-inside-sales',
];

for(const route of routes) test(`crawlable HTML and metadata ${route}`,async()=>{
  const html=await readFile('dist'+route+'/index.html','utf8');
  assert.equal((html.match(/<h1[ >]/g)||[]).length,1);
  assert.equal((html.match(/rel="canonical"/g)||[]).length,1);
  assert.ok(html.includes(`rel="canonical" href="https://www.coutsolutions.com.br${route}"`));
  assert.match(html,/<meta name="robots" content="index, follow/);
  for(const name of ['og:title','og:description','og:url','og:image','twitter:title','twitter:description','twitter:image'])assert.ok(html.includes(`="${name}"`));
  const schemas=[...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(x=>JSON.parse(x[1]));
  assert.equal(schemas.length,1);
  assert.ok(schemas[0]['@graph'].some(x=>x['@type']==='BreadcrumbList'));
  assert.ok(!(html.includes('aggregateRating')||html.includes('"review"')));

  if(route.includes('calculadora-cac')){
    assert.match(html,/O que é CAC/);
    assert.match(html,/id="cac-marketing"/);
    assert.ok(schemas[0]['@graph'].some(x=>x['@type']==='WebApplication'));
  }

  if(route.includes('calculadora-funil-de-vendas')){
    assert.match(html,/Calculadora de Funil de Vendas/);
    assert.match(html,/O que é funil de vendas/);
    assert.match(html,/simulador de funil de vendas/i);
    assert.match(html,/calcular meta de vendas/i);
    assert.match(html,/quantos leads/i);
    assert.match(html,/id="funnel-revenueGoal"/);
    assert.ok(schemas[0]['@graph'].some(x=>x['@type']==='WebApplication'));
    assert.ok(schemas[0]['@graph'].some(x=>x['@type']==='FAQPage'));
  }

  if(route.includes('calculadora-roi-roas')){
    assert.match(html,/Calculadora de ROAS e ROI/);
    assert.match(html,/Calculadora de ROAS e ROI Grátis \| Cout Solutions/);
    assert.match(html,/Google Ads/);
    assert.match(html,/Meta Ads/);
    assert.match(html,/O que é ROAS/);
    assert.match(html,/ROAS de equilíbrio/);
    assert.match(html,/break even ROAS/i);
    assert.match(html,/id="roi-adSpend"/);
    assert.ok(schemas[0]['@graph'].some(x=>x['@type']==='WebApplication'));
    assert.ok(schemas[0]['@graph'].some(x=>x['@type']==='FAQPage'));
  }

  if(route.includes('gerador-utm')){
    assert.match(html,/Gerador de UTM/);
    assert.match(html,/Gerador de UTM Grátis: Crie Links Rastreáveis \| Cout Solutions/);
    assert.match(html,/O que é UTM/);
    assert.match(html,/gerador de link UTM/i);
    assert.match(html,/como criar um link UTM/i);
    assert.match(html,/utm_id/i);
    assert.match(html,/id="utm-destination"/);
    assert.match(html,/utm_source/);
    assert.ok(schemas[0]['@graph'].some(x=>x['@type']==='WebApplication'));
    assert.ok(schemas[0]['@graph'].some(x=>x['@type']==='FAQPage'));
  }

  if(route.includes('simulador-inside-sales')){
    assert.match(html,/Simulador de Inside Sales/);
    assert.match(html,/O que é Inside Sales/);
    assert.match(html,/simulador de vendas/i);
    assert.match(html,/treinamento de vendas/i);
    assert.match(html,/role play de vendas/i);
    assert.match(html,/treinamento de SDR/i);
    assert.match(html,/objeções de vendas/i);
    assert.ok(schemas[0]['@graph'].some(x=>x['@type']==='WebApplication'));
    assert.ok(schemas[0]['@graph'].some(x=>x['@type']==='FAQPage'));
  }

  assert.ok((await readFile('dist/sitemap.xml','utf8')).includes(`<loc>https://www.coutsolutions.com.br${route}</loc>`));
});

test('tools hub statically links every tool',async()=>{
  const html=await readFile('dist/ferramentas/index.html','utf8');
  for(const route of routes.slice(1)) assert.ok(html.includes(`href="${route}"`));
});

test('404 file is custom, noindex and no SPA rewrite for unknown URLs',async()=>{
  const html=await readFile('dist/404.html','utf8');
  assert.match(html,/noindex,follow/);
  assert.match(html,/Esta página não foi encontrada/);
  const config=JSON.parse(await readFile('vercel.json','utf8'));
  assert.ok(config.rewrites.every(x=>!x.source.includes(':path*')));
});
