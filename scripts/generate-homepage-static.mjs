import { readFile, writeFile } from 'node:fs/promises';

const outputPath = 'dist/index.html';
const title = 'Agência de Marketing Digital em Niterói | Cout Solutions';
const description = 'Agência de marketing digital em Niterói desde 2015. Estratégia, sites, SEO, tráfego pago e mensuração para gerar oportunidades comerciais.';

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function replaceRequired(html, pattern, replacement, label) {
  if (!pattern.test(html)) throw new Error(`Não foi possível atualizar ${label} na homepage.`);
  return html.replace(pattern, replacement);
}

// Render the same React content served to visitors; no separate SEO-only copy.
const { build } = await import('vite');
const { mkdtemp, rm } = await import('node:fs/promises');
const { join } = await import('node:path');
const { pathToFileURL } = await import('node:url');
const temp = await mkdtemp(join(process.cwd(), '.home-prerender-'));
let staticContent, faqSchema;
try {
  await build({
    configFile: false,
    esbuild: { jsx: 'automatic' },
    logLevel: 'warn',
    build: { ssr: 'src/entry-home-static.tsx', outDir: temp, emptyOutDir: true, rollupOptions: { output: { entryFileNames: 'home.mjs' } } }
  });
  const rendered = await import(pathToFileURL(join(temp, 'home.mjs')).href);
  staticContent = rendered.render();
  faqSchema = rendered.faqSchema;
} finally {
  await rm(temp, { recursive: true, force: true });
}

let html = await readFile(outputPath, 'utf8');
html = replaceRequired(html, /<title>.*?<\/title>/s, `<title>${escapeHtml(title)}</title>`, 'title');
html = replaceRequired(html, /<meta name="description" content=".*?"\s*\/>/s, `<meta name="description" content="${escapeHtml(description)}" />`, 'description');
html = replaceRequired(html, /<meta property="og:title" content=".*?"\s*\/>/s, `<meta property="og:title" content="${escapeHtml(title)}" />`, 'og:title');
html = replaceRequired(html, /<meta property="og:description" content=".*?"\s*\/>/s, `<meta property="og:description" content="${escapeHtml(description)}" />`, 'og:description');
html = replaceRequired(html, /<meta name="twitter:title" content=".*?"\s*\/>/s, `<meta name="twitter:title" content="${escapeHtml(title)}" />`, 'twitter:title');
html = replaceRequired(html, /<meta name="twitter:description" content=".*?"\s*\/>/s, `<meta name="twitter:description" content="${escapeHtml(description)}" />`, 'twitter:description');
html = replaceRequired(html, /<div id="root"><\/div>/s, `<div id="root">${staticContent}</div>`, 'conteúdo estático');

html = html.replace('</head>', `<script id="json-ld-home-static-faq" type="application/ld+json">${JSON.stringify(faqSchema).replace(/</g, '\\u003c')}</script></head>`);
await writeFile(outputPath, html, 'utf8');
console.log(`Generated static homepage content: ${outputPath}`);
