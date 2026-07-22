import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const DIST_DIR = 'dist';

const priorityPages = [
  {
    route: '/criacao-de-sites-em-niteroi',
    previousTitle: 'Criação de Sites em Niterói | Cout Solutions',
    title: 'Criação de Sites em Niterói para Empresas | Cout Solutions',
    previousDescription: 'Criação de sites em Niterói para empresas que precisam de site profissional, SEO, velocidade, landing pages e estrutura para gerar contatos qualificados.',
    description: 'Criação de sites em Niterói com SEO, experiência mobile, copy e mensuração para empresas que querem transformar visitas em contatos qualificados.'
  },
  {
    route: '/servicos/criacao-de-sites',
    previousTitle: 'Criação de Sites Profissionais com SEO | Cout Solutions',
    title: 'Criação de Sites Profissionais e Landing Pages | Cout Solutions',
    previousDescription: 'Serviço de criação de sites profissionais, sites empresariais e landing pages com SEO, velocidade, UX, autoridade de marca e conversão.',
    description: 'Sites profissionais e landing pages para empresas, com arquitetura comercial, SEO técnico, experiência mobile, formulários e mensuração de conversões.'
  },
  {
    route: '/agencia-de-marketing-em-niteroi',
    previousTitle: 'Agência de Marketing Digital em Niterói | Cout Solutions',
    title: 'Agência de Marketing Digital em Niterói | Cout Solutions',
    previousDescription: 'Agência de marketing digital em Niterói para empresas que precisam de SEO local, sites, tráfego pago, automação e IA para gerar contatos qualificados.',
    description: 'Agência de marketing digital em Niterói para empresas que precisam de SEO local, sites, tráfego pago, automação e IA para gerar contatos qualificados.'
  }
];

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function replaceRequired(html, pattern, replacement, label, route) {
  if (!pattern.test(html)) {
    throw new Error(`Não foi possível atualizar ${label} em ${route}.`);
  }

  return html.replace(pattern, replacement);
}

for (const page of priorityPages) {
  const outputPath = join(DIST_DIR, page.route, 'index.html');
  let html = await readFile(outputPath, 'utf8');
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);

  html = replaceRequired(html, /<title>.*?<\/title>/s, `<title>${title}</title>`, 'title', page.route);
  html = replaceRequired(html, /<meta name="description" content=".*?"\s*\/>/s, `<meta name="description" content="${description}" />`, 'description', page.route);
  html = replaceRequired(html, /<meta property="og:title" content=".*?"\s*\/>/s, `<meta property="og:title" content="${title}" />`, 'og:title', page.route);
  html = replaceRequired(html, /<meta property="og:description" content=".*?"\s*\/>/s, `<meta property="og:description" content="${description}" />`, 'og:description', page.route);
  html = replaceRequired(html, /<meta name="twitter:title" content=".*?"\s*\/>/s, `<meta name="twitter:title" content="${title}" />`, 'twitter:title', page.route);
  html = replaceRequired(html, /<meta name="twitter:description" content=".*?"\s*\/>/s, `<meta name="twitter:description" content="${description}" />`, 'twitter:description', page.route);

  html = html.split(page.previousTitle).join(page.title);
  html = html.split(page.previousDescription).join(page.description);

  await writeFile(outputPath, html, 'utf8');
  console.log(`Patched priority SEO metadata: ${outputPath}`);
}
