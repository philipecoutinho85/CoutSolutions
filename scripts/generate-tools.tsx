import React from 'react';
import { renderToString } from 'react-dom/server';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import CacPage from '../src/tools/CacPage';
import ToolsHub from '../src/tools/ToolsHub';
import { baseUrl, toolsCatalog, toolSchema } from '../src/tools/catalog';

const template = await readFile('dist/tools.html', 'utf8');
const escape = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
for (const calculator of [false, true]) {
  const route = calculator ? toolsCatalog[0].path : '/ferramentas';
  const title = calculator ? toolsCatalog[0].title : 'Ferramentas de Growth | Cout Solutions';
  const description = calculator ? toolsCatalog[0].description : 'Ferramentas gratuitas da Cout Solutions para analisar aquisição, conversão e crescimento. Comece pela calculadora de CAC e simule suas metas.';
  let html = template.replace(/<title>.*?<\/title>/s, `<title>${escape(title)}</title>`)
    .replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${baseUrl + route}" />`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${escape(description)}" />`);
  for (const [key, value] of Object.entries({ 'og:title': title, 'og:description': description, 'og:url': baseUrl + route, 'twitter:title': title, 'twitter:description': description })) {
    html = html.replace(new RegExp(`<meta (?:name|property)="${key}"[^>]*>`), `<meta ${key.startsWith('og:') ? 'property' : 'name'}="${key}" content="${escape(value)}" />`);
  }
  html = html.replace('</head>', `<script type="application/ld+json" id="cout-tools-schema">${JSON.stringify(toolSchema(calculator)).replace(/</g, '\\u003c')}</script></head>`)
    .replace('<div id="root"></div>', `<div id="root">${renderToString(calculator ? <CacPage /> : <ToolsHub />)}</div>`);
  await mkdir('dist' + route, { recursive: true });
  await writeFile('dist' + route + '/index.html', html);
  console.log('Prerendered ' + route);
}
// Do not expose an additional indexable /tools.html copy.
await rm('dist/tools.html');
await writeFile('dist/404.html', `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><title>Página não encontrada | Cout Solutions</title><link rel="icon" href="/favicon.svg"><style>body{margin:0;background:#111216;color:#f5f6f8;font:16px/1.7 system-ui,sans-serif}main{max-width:760px;margin:12vh auto;padding:30px}img{width:40px;height:40px;object-fit:contain}h1{font-size:clamp(2rem,6vw,4rem);line-height:1.1;letter-spacing:-.04em}a{color:#ff7897;text-underline-offset:5px}nav{display:flex;gap:24px;flex-wrap:wrap}.code{color:#fd3661;letter-spacing:.2em}</style></head><body><main><a href="/" aria-label="Cout Solutions — início"><img src="/logo.svg" alt="Cout Solutions"></a><p class="code">404</p><h1>Esta página não foi encontrada.</h1><p>O endereço pode estar incorreto ou a página pode ter sido removida.</p><nav aria-label="Continue navegando"><a href="/">Voltar ao início</a><a href="/ferramentas">Explorar ferramentas</a><a href="/insights">Ler Insights</a></nav></main></body></html>`);

// Add a crawlable contextual entry without changing the existing Insights layout.
const insightsPath = 'dist/insights/index.html';
let insights = await readFile(insightsPath, 'utf8');
insights = insights.replace('</main>', '<p>Para aplicar a leitura aos seus números, explore as <a href="/ferramentas">ferramentas de Growth</a> e a <a href="/ferramentas/calculadora-cac">calculadora de CAC</a>.</p></main>');
await writeFile(insightsPath, insights);
