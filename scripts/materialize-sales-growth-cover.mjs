import { readFile, writeFile } from 'node:fs/promises';

const sourcePath = 'public/images/articles/como-vender-mais-capa.svg';
const outputPath = 'public/images/articles/como-vender-mais-capa.webp';

const svg = await readFile(sourcePath, 'utf8');
const match = svg.match(/href="data:image\/webp;base64,([^"]+)"/);

if (!match) {
  throw new Error(`WebP embutido não encontrado em ${sourcePath}.`);
}

const imageBuffer = Buffer.from(match[1], 'base64');
await writeFile(outputPath, imageBuffer);
console.log(`Materialized native WebP cover: ${outputPath}`);
