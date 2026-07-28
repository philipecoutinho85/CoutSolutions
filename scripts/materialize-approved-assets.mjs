import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const approvedAssets = [
  {
    parts: [
      'assets/approved/case-01.part1.b64',
      'assets/approved/case-01.part2.b64'
    ],
    output: join('public', 'cases', 'case-01-funil-digital.webp')
  }
];

for (const asset of approvedAssets) {
  const encoded = (await Promise.all(asset.parts.map((path) => readFile(path, 'utf8'))))
    .join('')
    .replace(/\s+/g, '');

  await mkdir(dirname(asset.output), { recursive: true });
  await writeFile(asset.output, Buffer.from(encoded, 'base64'));
  console.log(`Materialized approved asset: ${asset.output}`);
}
