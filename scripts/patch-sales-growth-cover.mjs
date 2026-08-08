import { readFile, writeFile } from 'node:fs/promises';

const outputPath = 'dist/insights/como-vender-mais/index.html';
const BASE_URL = 'https://www.coutsolutions.com.br';

const replacements = new Map([
  ['/images/articles/como-vender-mais-capa.svg', 'https://images.unsplash.com/photo-1758599543152-a73184816eba?auto=format&fit=crop&fm=jpg&q=88&w=1600'],
  ['/images/articles/como-vender-mais-capa.webp', 'https://images.unsplash.com/photo-1758599543152-a73184816eba?auto=format&fit=crop&fm=jpg&q=88&w=1600'],
  ['/images/articles/como-vender-mais-capa-final.jpg', 'https://images.unsplash.com/photo-1758599543152-a73184816eba?auto=format&fit=crop&fm=jpg&q=88&w=1600'],
  ['/images/articles/como-vender-mais-analise.svg', 'https://images.unsplash.com/photo-1758518727929-4506fc031e1c?auto=format&fit=crop&fm=jpg&q=82&w=1600'],
  ['/images/articles/como-vender-mais-funil.svg', 'https://images.unsplash.com/photo-1769740333462-9a63bfa914bc?auto=format&fit=crop&fm=jpg&q=82&w=1600'],
  ['/images/articles/como-vender-mais-nutricao.svg', 'https://images.unsplash.com/photo-1758518727077-ffb66ffccced?auto=format&fit=crop&fm=jpg&q=82&w=1600'],
  ['/images/articles/como-vender-mais-mensuracao.svg', 'https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?auto=format&fit=crop&fm=jpg&q=82&w=1600']
]);

let html = await readFile(outputPath, 'utf8');

for (const [source, target] of replacements) {
  const encodedTarget = target.replaceAll('&', '&amp;');
  html = html
    .replaceAll(`${BASE_URL}${source}`, encodedTarget)
    .replaceAll(source, encodedTarget);
}

// Proteção contra concatenação indevida de domínio + URL externa no HTML pré-renderizado.
html = html
  .replaceAll(`${BASE_URL}https://`, 'https://')
  .replaceAll(`${BASE_URL}http://`, 'http://');

const expectedImages = [...replacements.values()];
if (!expectedImages.every((url) => html.includes(url) || html.includes(url.replaceAll('&', '&amp;')))) {
  throw new Error('Nem todas as imagens exclusivas do artigo Como vender mais foram aplicadas ao HTML gerado.');
}

if (html.includes(`${BASE_URL}https://`) || html.includes(`${BASE_URL}http://`)) {
  throw new Error('Foi detectada uma URL externa concatenada ao domínio da Cout Solutions.');
}

await writeFile(outputPath, html, 'utf8');
console.log(`Patched and normalized article image URLs: ${outputPath}`);
