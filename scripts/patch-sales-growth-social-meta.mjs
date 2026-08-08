import { readFile, writeFile } from 'node:fs/promises';

const outputPath = 'dist/insights/como-vender-mais/index.html';
const OG_WIDTH = '1600';
const OG_HEIGHT = '900';
const OG_TYPE = 'image/jpeg';
const OG_ALT = 'Profissionais concluindo um acordo comercial com um aperto de mãos diante de um edifício corporativo';

let html = await readFile(outputPath, 'utf8');

const ogImageTag = html.match(/<meta property="og:image" content="([^"]+)"\s*\/>/i)?.[0];
const ogImageUrl = html.match(/<meta property="og:image" content="([^"]+)"\s*\/>/i)?.[1];

if (!ogImageTag || !ogImageUrl) {
  throw new Error('Meta tag og:image não encontrada no artigo Como vender mais.');
}

if (/coutsolutions\.com\.brhttps?:\/\//i.test(ogImageUrl)) {
  throw new Error(`og:image inválido detectado: ${ogImageUrl}`);
}

html = html
  .replace(/\s*<meta property="og:image:secure_url" content="[^"]*"\s*\/>/gi, '')
  .replace(/\s*<meta property="og:image:width" content="[^"]*"\s*\/>/gi, '')
  .replace(/\s*<meta property="og:image:height" content="[^"]*"\s*\/>/gi, '')
  .replace(/\s*<meta property="og:image:type" content="[^"]*"\s*\/>/gi, '')
  .replace(/\s*<meta property="og:image:alt" content="[^"]*"\s*\/>/gi, '')
  .replace(/\s*<meta name="twitter:image:alt" content="[^"]*"\s*\/>/gi, '');

const socialMeta = `${ogImageTag}\n    <meta property="og:image:secure_url" content="${ogImageUrl}" />\n    <meta property="og:image:width" content="${OG_WIDTH}" />\n    <meta property="og:image:height" content="${OG_HEIGHT}" />\n    <meta property="og:image:type" content="${OG_TYPE}" />\n    <meta property="og:image:alt" content="${OG_ALT}" />\n    <meta name="twitter:image:alt" content="${OG_ALT}" />`;

html = html.replace(ogImageTag, socialMeta);

for (const required of ['og:image:secure_url', 'og:image:width', 'og:image:height', 'og:image:type', 'og:image:alt']) {
  if (!html.includes(required)) {
    throw new Error(`Meta tag ${required} não foi aplicada.`);
  }
}

await writeFile(outputPath, html, 'utf8');
console.log(`Patched Open Graph image metadata: ${outputPath}`);
