import React from 'react';
import { renderToString } from 'react-dom/server';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import CacPage from '../src/tools/CacPage';
import FunnelPage from '../src/tools/FunnelPage';
import RoiRoasPage from '../src/tools/RoiRoasPage';
import UtmPage from '../src/tools/UtmPage';
import InsideSalesPage from '../src/tools/InsideSalesPage';
import ToolsHub from '../src/tools/ToolsHub';
import { baseUrl, getToolMeta, toolSchema, type ToolPage } from '../src/tools/catalog';

const template = await readFile('dist/tools.html', 'utf8');
const escape = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const pages: Array<{
  page: ToolPage;
  route: string;
  title: string;
  description: string;
  element: React.ReactElement;
}> = [
  {
    page: 'hub',
    route: '/ferramentas',
    title: 'Ferramentas de Growth | Cout Solutions',
    description: 'Ferramentas gratuitas da Cout Solutions para aquisição, funil de vendas, ROI, ROAS, UTM, Inside Sales, mensuração e crescimento com seus próprios dados.',
    element: <ToolsHub />,
  },
  {
    page: 'cac',
    route: getToolMeta('cac').path,
    title: getToolMeta('cac').title,
    description: getToolMeta('cac').description,
    element: <CacPage />,
  },
  {
    page: 'funnel',
    route: getToolMeta('funnel').path,
    title: getToolMeta('funnel').title,
    description: getToolMeta('funnel').description,
    element: <FunnelPage />,
  },
  {
    page: 'roi-roas',
    route: getToolMeta('roi-roas').path,
    title: getToolMeta('roi-roas').title,
    description: getToolMeta('roi-roas').description,
    element: <RoiRoasPage />,
  },
  {
    page: 'utm',
    route: getToolMeta('utm').path,
    title: getToolMeta('utm').title,
    description: getToolMeta('utm').description,
    element: <UtmPage />,
  },
  {
    page: 'inside-sales',
    route: getToolMeta('inside-sales').path,
    title: getToolMeta('inside-sales').title,
    description: getToolMeta('inside-sales').description,
    element: <InsideSalesPage />,
  },
];

for (const page of pages) {
  let html = template
    .replace(/<title>.*?<\/title>/s, `<title>${escape(page.title)}</title>`)
    .replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${baseUrl + page.route}" />`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${escape(page.description)}" />`);

  for (const [key, value] of Object.entries({
    'og:title': page.title,
    'og:description': page.description,
    'og:url': baseUrl + page.route,
    'twitter:title': page.title,
    'twitter:description': page.description,
  })) {
    html = html.replace(
      new RegExp(`<meta (?:name|property)="${key}"[^>]*>`),
      `<meta ${key.startsWith('og:') ? 'property' : 'name'}="${key}" content="${escape(value)}" />`,
    );
  }

  html = html
    .replace(
      '</head>',
      `<script type="application/ld+json" id="cout-tools-schema">${JSON.stringify(toolSchema(page.page)).replace(/</g, '\\u003c')}</script></head>`,
    )
    .replace('<div id="root"></div>', `<div id="root">${renderToString(page.element)}</div>`);

  await mkdir('dist' + page.route, { recursive: true });
  await writeFile('dist' + page.route + '/index.html', html);
  console.log('Prerendered ' + page.route);
}

await rm('dist/tools.html');
await writeFile(
  'dist/404.html',
  `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><title>Página não encontrada | Cout Solutions</title><link rel="icon" href="/favicon.svg"><style>body{margin:0;background:#111216;color:#f5f6f8;font:16px/1.7 system-ui,sans-serif}main{max-width:760px;margin:12vh auto;padding:30px}img{width:40px;height:40px;object-fit:contain}h1{font-size:clamp(2rem,6vw,4rem);line-height:1.1;letter-spacing:-.04em}a{color:#ff7897;text-underline-offset:5px}nav{display:flex;gap:24px;flex-wrap:wrap}.code{color:#fd3661;letter-spacing:.2em}</style></head><body><main><a href="/" aria-label="Cout Solutions — início"><img src="/logo.svg" alt="Cout Solutions"></a><p class="code">404</p><h1>Esta página não foi encontrada.</h1><p>O endereço pode estar incorreto ou a página pode ter sido removida.</p><nav aria-label="Continue navegando"><a href="/">Voltar ao início</a><a href="/ferramentas">Explorar ferramentas</a><a href="/insights">Ler Insights</a></nav></main></body></html>`,
);

const insightsPath = 'dist/insights/index.html';
let insights = await readFile(insightsPath, 'utf8');
insights = insights.replace(
  '</main>',
  '<p>Para aplicar a leitura aos seus números, explore as <a href="/ferramentas">ferramentas de Growth</a>, a <a href="/ferramentas/calculadora-cac">calculadora de CAC</a>, a <a href="/ferramentas/calculadora-funil-de-vendas">calculadora de funil de vendas</a>, a <a href="/ferramentas/calculadora-roi-roas">calculadora de ROI e ROAS</a>, o <a href="/ferramentas/gerador-utm">gerador de UTM</a> e o <a href="/ferramentas/simulador-inside-sales">simulador de Inside Sales</a>.</p></main>',
);
await writeFile(insightsPath, insights);

const sitemapPath = 'dist/sitemap.xml';
let sitemap = await readFile(sitemapPath, 'utf8');
for (const route of pages.map(page => page.route)) {
  const loc = `<loc>${baseUrl}${route}</loc>`;
  if (!sitemap.includes(loc)) {
    sitemap = sitemap.replace('</urlset>', `  <url><loc>${baseUrl}${route}</loc><lastmod>2026-09-29</lastmod></url>\n</urlset>`);
  }
}
await writeFile(sitemapPath, sitemap);
