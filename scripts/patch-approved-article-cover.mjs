import { readFile, writeFile } from 'node:fs/promises';

const outputPath = 'dist/insights/como-medir-site-gera-oportunidades/index.html';
const previousImage = 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=85';
const previousImageEscaped = previousImage.replaceAll('&', '&amp;');
const previousApprovedSvg = 'https://www.coutsolutions.com.br/images/articles/art-01-medicao-oportunidades.svg';
const previousApprovedWebp = 'https://www.coutsolutions.com.br/images/articles/art-01-medicao-oportunidades.webp';
const approvedImage = 'https://raw.githubusercontent.com/philipecoutinho85/CoutSolutions/f543c3a467cb4124fcb2be347e8db2f54ecf5370/public/images/articles/art-01-medicao-oportunidades.webp';
const previousAlt = 'Painel de dados exibido em uma tela, representando mensuração de visitas, conversões e oportunidades comerciais';
const approvedAlt = 'Profissional analisando em um notebook um painel de métricas, funil de conversão e origem de oportunidades comerciais';

let html = await readFile(outputPath, 'utf8');

const candidates = [previousImage, previousImageEscaped, previousApprovedSvg, previousApprovedWebp, approvedImage];
if (!candidates.some((candidate) => html.includes(candidate))) {
  throw new Error('A imagem do artigo de mensuração não foi encontrada no HTML gerado.');
}

html = html
  .replaceAll(previousImageEscaped, approvedImage)
  .replaceAll(previousImage, approvedImage)
  .replaceAll(previousApprovedSvg, approvedImage)
  .replaceAll(previousApprovedWebp, approvedImage)
  .replaceAll(previousAlt, approvedAlt);

if (!html.includes(approvedImage)) {
  throw new Error('A capa aprovada não foi aplicada ao HTML gerado.');
}

await writeFile(outputPath, html, 'utf8');
console.log(`Patched approved article cover: ${outputPath}`);
