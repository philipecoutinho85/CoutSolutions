import React from 'react';
import { renderToString } from 'react-dom/server';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import CacPage from '../src/tools/CacPage';
import GoogleAdsBudgetPlanner from '../src/tools/GoogleAdsBudgetPlanner';
import ToolsHub from '../src/tools/ToolsHub';
import { baseUrl, budgetPlannerPath, cacPath, getTool, toolSchema } from '../src/tools/catalog';

const template = await readFile('dist/tools.html', 'utf8');
const escape = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const routes = [
  { route: '/ferramentas', title: 'Ferramentas de Growth | Cout Solutions', description: 'Ferramentas gratuitas da Cout Solutions para analisar aquisição, conversão e crescimento. Use seus próprios dados e transforme números em decisões melhores.', schema: toolSchema(null), component: <ToolsHub /> },
  { route: cacPath, title: getTool('cac').title, description: getTool('cac').description, schema: toolSchema('cac'), component: <CacPage /> },
  { route: budgetPlannerPath, title: getTool('google-ads-budget-planner').title, description: getTool('google-ads-budget-planner').description, schema: toolSchema('google-ads-budget-planner'), component: <GoogleAdsBudgetPlanner /> },
];

for (const item of routes) {
  let html = template.replace(/<title>.*?<\/title>/s, `<title>${escape(item.title)}</title>`)
    .replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${baseUrl + item.route}" />`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${escape(item.description)}" />`);
  for (const [key, value] of Object.entries({ 'og:title': item.title, 'og:description': item.description, 'og:url': baseUrl + item.route, 'twitter:title': item.title, 'twitter:description': item.description })) {
    html = html.replace(new RegExp(`<meta (?:name|property)="${key}"[^>]*>`), `<meta ${key.startsWith('og:') ? 'property' : 'name'}="${key}" content="${escape(value)}" />`);
  }
  html = html.replace('</head>', `<script type="application/ld+json" id="cout-tools-schema">${JSON.stringify(item.schema).replace(/</g, '\\u003c')}</script></head>`)
    .replace('<div id="root"></div>', `<div id="root">${renderToString(item.component)}</div>`);
  await mkdir('dist' + item.route, { recursive: true });
  await writeFile('dist' + item.route + '/index.html', html);
  console.log('Prerendered ' + item.route);
}

// Do not expose an additional indexable /tools.html copy.
await rm('dist/tools.html');
await writeFile('dist/404.html', `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><title>Página não encontrada | Cout Solutions</title><link rel="icon" href="/favicon.svg"><style>body{margin:0;background:#111216;color:#f5f6f8;font:16px/1.7 system-ui,sans-serif}main{max-width:760px;margin:12vh auto;padding:30px}img{width:40px;height:40px;object-fit:contain}h1{font-size:clamp(2rem,6vw,4rem);line-height:1.1;letter-spacing:-.04em}a{color:#ff7897;text-underline-offset:5px}nav{display:flex;gap:24px;flex-wrap:wrap}.code{color:#fd3661;letter-spacing:.2em}</style></head><body><main><a href="/" aria-label="Cout Solutions — início"><img src="/logo.svg" alt="Cout Solutions"></a><p class="code">404</p><h1>Esta página não foi encontrada.</h1><p>O endereço pode estar incorreto ou a página pode ter sido removida.</p><nav aria-label="Continue navegando"><a href="/">Voltar ao início</a><a href="/ferramentas">Explorar ferramentas</a><a href="/insights">Ler Insights</a></nav></main></body></html>`);

// Add crawlable contextual entries without changing the existing Insights layout.
const insightsPath = 'dist/insights/index.html';
let insights = await readFile(insightsPath, 'utf8');
insights = insights.replace('</main>', '<p>Para aplicar a leitura aos seus números, explore as <a href="/ferramentas">ferramentas de Growth</a>, a <a href="/ferramentas/calculadora-cac">calculadora de CAC</a> e o <a href="/ferramentas/google-ads-budget-planner">Google Ads Budget Planner</a>.</p></main>');
await writeFile(insightsPath, insights);
