import { mkdir, readFile, writeFile } from 'node:fs/promises';

const assets = [
  ['assets/experience/case-automotive.b64', 'public/images/case-automotive.webp'],
  ['assets/experience/earth-coutsolutions.b64', 'public/images/earth-coutsolutions.webp']
];

await mkdir('public/images', { recursive: true });

for (const [source, destination] of assets) {
  const encoded = (await readFile(source, 'utf8')).trim();
  if (!encoded || !/^[A-Za-z0-9+/=]+$/.test(encoded)) {
    throw new Error(`Asset codificado inválido: ${source}`);
  }
  await writeFile(destination, Buffer.from(encoded, 'base64'));
}

console.log('Materialized homepage experience assets.');
