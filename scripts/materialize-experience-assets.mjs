import { mkdir, readFile, writeFile } from 'node:fs/promises';

const assets = [
  ['assets/experience/earth-coutsolutions.b64', 'public/images/earth-coutsolutions.webp']
];

await mkdir('public/images', { recursive: true });

// The car is committed at its original resolution; never rebuild it from fragments.
const car = await readFile('public/images/case-automotive-original.png');
if (car.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a'
    || car.readUInt32BE(16) !== 1672 || car.readUInt32BE(20) !== 941) {
  throw new Error('Imagem original do carro ausente ou com resolução incorreta.');
}

for (const [source, destination] of assets) {
  const encoded = (await readFile(source, 'utf8')).trim();
  if (!encoded || !/^[A-Za-z0-9+/=]+$/.test(encoded)) {
    throw new Error(`Asset codificado inválido: ${source}`);
  }
  await writeFile(destination, Buffer.from(encoded, 'base64'));
}

console.log('Materialized homepage experience assets.');
