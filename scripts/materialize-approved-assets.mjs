import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const approvedAssets = [
  {
    parts: [
      'assets/approved/case-01.part1.b64',
      'assets/approved/case-01.part2.b64'
    ],
    output: join('public', 'cases', 'case-01-funil-digital.webp'),
    minimumBytes: 25_000
  }
];

function validateWebp(buffer, minimumBytes, output) {
  const riff = buffer.subarray(0, 4).toString('ascii');
  const webp = buffer.subarray(8, 12).toString('ascii');
  const declaredSize = buffer.readUInt32LE(4) + 8;

  if (riff !== 'RIFF' || webp !== 'WEBP') {
    throw new Error(`Ativo aprovado inválido: ${output} não possui cabeçalho WebP.`);
  }

  if (buffer.length < minimumBytes || declaredSize !== buffer.length) {
    throw new Error(`Ativo aprovado incompleto: ${output} possui ${buffer.length} bytes; RIFF declara ${declaredSize}.`);
  }
}

for (const asset of approvedAssets) {
  const encoded = (await Promise.all(asset.parts.map((path) => readFile(path, 'utf8'))))
    .join('')
    .replace(/\s+/g, '');
  const buffer = Buffer.from(encoded, 'base64');

  validateWebp(buffer, asset.minimumBytes, asset.output);
  await mkdir(dirname(asset.output), { recursive: true });
  await writeFile(asset.output, buffer);
  console.log(`Materialized approved asset: ${asset.output} (${buffer.length} bytes)`);
}
