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
  },
  {
    parts: [
      'src/assets/marketing-niteroi-orbit/part01.txt',
      'src/assets/marketing-niteroi-orbit/part02.txt',
      'src/assets/marketing-niteroi-orbit/part03.txt',
      'src/assets/marketing-niteroi-orbit/part04.txt',
      'src/assets/marketing-niteroi-orbit/part05.txt',
      'src/assets/marketing-niteroi-orbit/part06.txt',
      'src/assets/marketing-niteroi-orbit/part07.txt',
      'src/assets/marketing-niteroi-orbit/part08.txt',
      'src/assets/marketing-niteroi-orbit/part09.txt',
      'src/assets/marketing-niteroi-orbit/part10.txt',
      'src/assets/marketing-niteroi-orbit/part11.txt',
      'src/assets/marketing-niteroi-orbit/part12.txt',
      'src/assets/marketing-niteroi-orbit/part13.txt'
    ],
    output: join('public', 'images', 'marketing-niteroi-orbita-hero.webp'),
    minimumBytes: 120_000,
    partLength: 12_958
  },
  {
    parts: [
      'src/assets/marketing-niteroi-realistic-hero/base64.txt'
    ],
    output: join('public', 'images', 'marketing-niteroi-realistic-hero.webp'),
    minimumBytes: 70_000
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
  const encodedParts = await Promise.all(
    asset.parts.map(async (path, index) => {
      const content = (await readFile(path, 'utf8')).replace(/\s+/g, '');

      if (!asset.partLength || index === asset.parts.length - 1) {
        return content;
      }

      if (content.length < asset.partLength) {
        throw new Error(`Parte incompleta: ${path} possui ${content.length} caracteres; esperado ao menos ${asset.partLength}.`);
      }

      return content.slice(0, asset.partLength);
    })
  );

  const encoded = encodedParts.join('');
  const buffer = Buffer.from(encoded, 'base64');

  validateWebp(buffer, asset.minimumBytes, asset.output);
  await mkdir(dirname(asset.output), { recursive: true });
  await writeFile(asset.output, buffer);
  console.log(`Materialized approved asset: ${asset.output} (${buffer.length} bytes)`);
}
