import { readFile, writeFile } from 'node:fs/promises';

const outputPath = 'dist/insights/como-vender-mais/index.html';
const OG_WIDTH = '1600';
const OG_HEIGHT = '900';
const OG_TYPE = 'image/jpeg';
const OG_ALT = 'Profissionais concluindo um acordo comercial com um aperto de mãos diante de um edifício corporativo';

let html = await readFile(outputPath, 'utf8');

const ogImageTag = html.match(/<meta property="og:image" content="[^"]+"\s*\/>/i)?.[0];
if (!ogImageTag) {
  throw new Error('Meta tag og:image não encontrada no artigo Como vender mais.');
}

html = html
  .replace(/\s*<meta property="og:image:width" content="[^"]*"\s*\/>/gi, '')
  .replace(/\s*<meta property="og:image:height" content="[^"]*"\s*\/>/gi, '')
  .replace(/\s*<meta property="og:image:type" content="[^"]*"\s*\/>/gi, '')
  .replace(/\s*<meta property="og:image:alt" content="[^"]*"\s*\/>/gi, '')
  .replace(/\s*<meta name="twitter:image:alt" content="[^"]*"\s*\/>/gi, '');

const socialMeta = `${ogImageTag}\n    <meta property="og:image:width" content="${OG_WIDTH}" />\n    <meta property="og:image:height" content="${OG_HEIGHT}" />\n    <meta property="og:image:type" content="${OG_TYPE}" />\n    <meta property="og:image:alt" content="${OG_ALT}" />\n    <meta name="twitter:image:alt" content="${OG_ALT}" />`;

html = html.replace(ogImageTag, socialMeta);

for (const required of ['og:image:width', 'og:image:height', 'og:image:type', 'og:image:alt']) {
  if (!html.includes(required)) {
    throw new Error(`Meta tag ${required} não foi aplicada.`);
  }
}

await writeFile(outputPath, html, 'utf8');
console.log(`Patched Open Graph image metadata: ${outputPath}`);
