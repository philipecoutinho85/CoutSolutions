import { readFile, writeFile } from 'node:fs/promises';

const outputPath = 'dist/insights/como-vender-mais/index.html';
const previousSvg = '/images/articles/como-vender-mais-capa.svg';
const previousWebp = '/images/articles/como-vender-mais-capa.webp';
const nativeImage = '/images/articles/como-vender-mais-capa-final.jpg';

let html = await readFile(outputPath, 'utf8');

if (!html.includes(previousSvg) && !html.includes(previousWebp) && !html.includes(nativeImage)) {
  throw new Error('A capa do artigo Como vender mais não foi encontrada no HTML gerado.');
}

html = html
  .replaceAll(previousSvg, nativeImage)
  .replaceAll(previousWebp, nativeImage);

if (!html.includes(nativeImage)) {
  throw new Error('A capa JPG nativa não foi aplicada ao artigo Como vender mais.');
}

await writeFile(outputPath, html, 'utf8');
console.log(`Patched native JPG cover: ${outputPath}`);
