import { readFile, writeFile } from 'node:fs/promises';

const outputPath = 'dist/insights/como-vender-mais/index.html';
const previousImage = '/images/articles/como-vender-mais-capa.svg';
const nativeImage = '/images/articles/como-vender-mais-capa.webp';

let html = await readFile(outputPath, 'utf8');

if (!html.includes(previousImage) && !html.includes(nativeImage)) {
  throw new Error('A capa do artigo Como vender mais não foi encontrada no HTML gerado.');
}

html = html.replaceAll(previousImage, nativeImage);

if (!html.includes(nativeImage)) {
  throw new Error('A capa WebP nativa não foi aplicada ao artigo Como vender mais.');
}

await writeFile(outputPath, html, 'utf8');
console.log(`Patched native cover: ${outputPath}`);
