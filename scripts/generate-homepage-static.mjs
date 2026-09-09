import { readFile, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
const immersiveMarkup = execFileSync(process.execPath, ['--import', 'tsx', 'scripts/render-immersive-experience.tsx'], { encoding: 'utf8' });

const outputPath = 'dist/index.html';
const title = 'CoutSolutions | Digital Experience & Growth Systems';
const description = 'Experiências digitais que conectam criatividade, tecnologia, inteligência e crescimento. 100% digital. Brasil e mundo.';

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
html = replaceRequired(html, /<html(?![^>]*\bcout-immersive-active\b)([^>]*)>/s, '<html class="cout-immersive-active"$1>', 'classe da experiência');
html = replaceRequired(html, /<div id="root"><\/div>/s, `<div id="root">${immersiveMarkup}</div>`, 'conteúdo estático');

await writeFile(outputPath, html, 'utf8');
console.log(`Generated complete static homepage experience: ${outputPath}`);
