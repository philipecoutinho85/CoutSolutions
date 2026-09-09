// Produces a portable, offline HTML without changing the approved source text.
// Production remains split into small, independently loaded files.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { build } from 'esbuild';
const root = path.resolve(import.meta.dirname, '..');
const publicRoot = path.join(root, 'public');
const sourceRoot = path.join(publicRoot, 'apresentacao-institucional');
const output = path.resolve(process.argv[2] || 'cout-solutions-institucional.html');
const mime = { '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png' };
const cache = new Map();
async function embed(url) {
  if (!cache.has(url)) cache.set(url, `data:${mime[path.extname(url)]};base64,${(await readFile(path.join(publicRoot, url))).toString('base64')}`);
  return cache.get(url);
}
const bundle = await build({
  entryPoints: [path.join(sourceRoot, 'experience.js')], bundle: true, write: false,
  format: 'iife', minify: true, target: 'es2020',
  plugins: [{ name: 'embed-globe-textures', setup(build) {
    build.onLoad({ filter: /earthGlobe\.js$/ }, async ({ path: file }) => {
      let contents = await readFile(file, 'utf8');
      for (const match of contents.matchAll(/'((?:\/images\/)[^']+)'/g)) {
        contents = contents.replaceAll(match[0], JSON.stringify(await embed(match[1])));
      }
      return { contents, loader: 'js' };
    });
  } }],
});
let html = await readFile(path.join(sourceRoot, 'index.html'), 'utf8');
for (const match of html.matchAll(/src="(\/(?:images\/[^"<>]+|logo\.svg))"/g)) {
  html = html.replaceAll(match[0], `src="${await embed(match[1])}"`);
}
html = html.replace('<link rel="stylesheet" href="/apresentacao-institucional/experience.css">', `<style>${await readFile(path.join(sourceRoot, 'experience.css'), 'utf8')}</style>`);
html = html.replace('<script type="module" src="/apresentacao-institucional/experience.js"></script>', `<script>${bundle.outputFiles[0].text.replace(/<\/script/gi, '<\\/script')}</script>`);
html = html.replace('href="/#sobre"', 'href="https://www.coutsolutions.com.br/#sobre"');
await mkdir(path.dirname(output), { recursive: true });
await writeFile(output, html);
console.log(`Portable institutional HTML: ${output} (${Buffer.byteLength(html)} bytes; ${cache.size} embedded assets)`);
