import { readFile, writeFile } from 'node:fs/promises';

const outputPath = 'dist/insights/como-medir-site-gera-oportunidades/index.html';
const originalImage = 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=85';
const originalImageEscaped = originalImage.replaceAll('&', '&amp;');
const previousApprovedSvg = 'https://www.coutsolutions.com.br/images/articles/art-01-medicao-oportunidades.svg';
const previousApprovedWebp = 'https://www.coutsolutions.com.br/images/articles/art-01-medicao-oportunidades.webp';
const previousGitHubImage = 'https://raw.githubusercontent.com/philipecoutinho85/CoutSolutions/f543c3a467cb4124fcb2be347e8db2f54ecf5370/public/images/articles/art-01-medicao-oportunidades.webp';
const approvedImage = 'https://images.unsplash.com/photo-1781246435700-afec19012b45?auto=format&fit=crop&fm=jpg&q=82&w=1600';
const approvedImageEscaped = approvedImage.replaceAll('&', '&amp;');
const previousAlt = 'Painel de dados exibido em uma tela, representando mensuração de visitas, conversões e oportunidades comerciais';
const previousApprovedAlt = 'Profissional analisando em um notebook um painel de métricas, funil de conversão e origem de oportunidades comerciais';
const approvedAlt = 'Notebook exibindo gráficos e indicadores de desempenho em uma mesa de trabalho iluminada pela luz natural';

let html = await readFile(outputPath, 'utf8');

const candidates = [
  originalImage,
  originalImageEscaped,
  previousApprovedSvg,
  previousApprovedWebp,
  previousGitHubImage,
  approvedImage,
  approvedImageEscaped
];

if (!candidates.some((candidate) => html.includes(candidate))) {
  throw new Error('A imagem do artigo de mensuração não foi encontrada no HTML gerado.');
}

html = html
  .replaceAll(originalImageEscaped, approvedImageEscaped)
  .replaceAll(originalImage, approvedImage)
  .replaceAll(previousApprovedSvg, approvedImage)
  .replaceAll(previousApprovedWebp, approvedImage)
  .replaceAll(previousGitHubImage, approvedImage)
  .replaceAll(previousAlt, approvedAlt)
  .replaceAll(previousApprovedAlt, approvedAlt);

if (!html.includes(approvedImage) && !html.includes(approvedImageEscaped)) {
  throw new Error('A nova capa do artigo de mensuração não foi aplicada ao HTML gerado.');
}

await writeFile(outputPath, html, 'utf8');
console.log(`Patched article cover: ${outputPath}`);
