import { readFile, writeFile } from 'node:fs/promises';
import { astraHomeMarkup } from '../src/content/astra-home/index.js';

const outputPath = 'dist/index.html';
const title = 'Cout Solutions | Marketing, Tecnologia e Experiências Digitais';
const description = 'A Cout Solutions conecta marketing, tecnologia, experiência, dados e automação para transformar complexidade digital em valor, eficiência e crescimento.';

const escapeHtml = value => String(value)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#039;');

const replaceRequired = (html, pattern, replacement, label) => {
  if (!pattern.test(html)) throw new Error(`Não foi possível atualizar ${label} na homepage.`);
  return html.replace(pattern, replacement);
};

let html = await readFile(outputPath, 'utf8');
html = replaceRequired(html, /<title>.*?<\/title>/s, `<title>${escapeHtml(title)}</title>`, 'title');
html = replaceRequired(html, /<meta name="description" content=".*?"\s*\/>/s, `<meta name="description" content="${escapeHtml(description)}" />`, 'description');
html = replaceRequired(html, /<meta property="og:title" content=".*?"\s*\/>/s, `<meta property="og:title" content="${escapeHtml(title)}" />`, 'og:title');
html = replaceRequired(html, /<meta property="og:description" content=".*?"\s*\/>/s, `<meta property="og:description" content="${escapeHtml(description)}" />`, 'og:description');
html = replaceRequired(html, /<meta name="twitter:title" content=".*?"\s*\/>/s, `<meta name="twitter:title" content="${escapeHtml(title)}" />`, 'twitter:title');
html = replaceRequired(html, /<meta name="twitter:description" content=".*?"\s*\/>/s, `<meta name="twitter:description" content="${escapeHtml(description)}" />`, 'twitter:description');
html = replaceRequired(html, /<html(?![^>]*\bcout-astra-active\b)([^>]*)>/s, '<html class="cout-astra-active"$1>', 'classe da experiência');
html = replaceRequired(html, /<div id="root"><\/div>/s, `<div id="root"><div class="js">${astraHomeMarkup}</div></div>`, 'conteúdo estático');

// Home is loaded lazily by React; its styles must still be present without JS.
const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'));
const homeCss = new Set();
function includeStyles(key) {
  const entry = manifest[key];
  if (!entry) return;
  for (const css of entry.css ?? []) homeCss.add(css);
  for (const imported of entry.imports ?? []) includeStyles(imported);
}
includeStyles('src/pages/Home.tsx');
for (const css of homeCss) if (!html.includes(`href="/${css}"`)) html = html.replace('</head>', `<link rel="stylesheet" href="/${css}" /></head>`);
await writeFile(outputPath, html, 'utf8');
console.log(`Generated complete static homepage experience: ${outputPath}`);
