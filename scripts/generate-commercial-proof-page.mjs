import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const DIST_DIR = 'dist';
const BASE_URL = 'https://www.coutsolutions.com.br';
const ROUTE = '/provas-comerciais';
const CANONICAL_URL = `${BASE_URL}${ROUTE}`;
const TITLE = 'Resultados e Evidências, Cases e Depoimentos | Cout Solutions';
const DESCRIPTION = 'Veja cases verificáveis, critérios de evidência e a política da Cout Solutions para depoimentos autorizados, sem fotos obrigatórias ou resultados inventados.';
const OLD_AUTHOR_ID = `${BASE_URL}/autor/philipe-coutinho#person`;
const AUTHOR_ID = `${BASE_URL}/#philipe-coutinho`;

const cases = [
  {
    name: 'Funil digital com rastreamento de origem e roteamento de leads',
    url: `${BASE_URL}/cases/funil-digital-rastreamento-origem`
  },
  {
    name: 'Landing page de recrutamento integrada ao CRM',
    url: `${BASE_URL}/cases/landing-page-integrada-crm`
  }
];

const faqItems = [
  {
    question: 'A Cout Solutions publica depoimentos sem foto?',
    answer: 'Sim. A fotografia não é obrigatória. Um depoimento pode ser publicado apenas em texto, desde que o autor aprove o conteúdo e a forma de identificação utilizada.'
  },
  {
    question: 'Os depoimentos podem ser anônimos?',
    answer: 'A identificação pode ser reduzida quando houver necessidade de confidencialidade, mas o relato não é inventado. A forma final precisa ser autorizada por quem forneceu o depoimento.'
  },
  {
    question: 'Por que alguns clientes não são identificados nos cases?',
    answer: 'Os projetos podem envolver dados pessoais, processos internos, credenciais, campanhas ou estratégias comerciais. A anonimização protege essas informações sem impedir a descrição das entregas técnicas.'
  },
  {
    question: 'Como verificar o que foi executado?',
    answer: 'Cada case separa desafio, estratégia, arquitetura, entregas, evidências disponíveis e limites do que está sendo afirmado.'
  }
];

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${CANONICAL_URL}#webpage`,
      url: CANONICAL_URL,
      name: 'Resultados e evidências, cases e depoimentos da Cout Solutions',
      description: 'Cases verificáveis, critérios de evidência e política para depoimentos autorizados.',
      inLanguage: 'pt-BR',
      isPartOf: { '@id': `${BASE_URL}/#website` },
      about: { '@id': `${BASE_URL}/#organization` },
      mainEntity: { '@id': `${CANONICAL_URL}#cases` },
      breadcrumb: { '@id': `${CANONICAL_URL}#breadcrumb` }
    },
    {
      '@type': 'ItemList',
      '@id': `${CANONICAL_URL}#cases`,
      name: 'Cases verificáveis da Cout Solutions',
      itemListElement: cases.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        url: item.url
      }))
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL_URL}#faq`,
      mainEntity: faqItems.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer }
      }))
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${CANONICAL_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${BASE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Resultados e evidências', item: CANONICAL_URL }
      ]
    }
  ]
};

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function replaceRequired(html, pattern, replacement, label) {
  if (!pattern.test(html)) throw new Error(`Não foi possível atualizar ${label} em ${ROUTE}.`);
  return html.replace(pattern, replacement);
}

function renderStaticContent() {
  const caseLinks = cases
    .map((item) => `<li><a href="${escapeHtml(item.url)}">${escapeHtml(item.name)}</a></li>`)
    .join('');

  const faq = faqItems
    .map((item) => `<section><h2>${escapeHtml(item.question)}</h2><p>${escapeHtml(item.answer)}</p></section>`)
    .join('');

  return `<main id="seo-static-content" style="max-width:960px;margin:0 auto;padding:110px 24px 72px;font-family:'SF Pro Display','SF Pro Text',-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;color:#0f172a"><p style="font-size:13px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#fd3661;margin:0 0 16px">Evidência antes da promessa</p><h1 style="font-size:clamp(34px,6vw,58px);line-height:1.08;margin:0 0 24px">Resultados e evidências: cases verificáveis e depoimentos somente com autorização</h1><p style="font-size:20px;line-height:1.7;color:#475569;margin:0">Esta página reúne o que pode ser demonstrado publicamente sobre a execução dos projetos, sem fotografias de clientes, avaliações inventadas ou métricas sem comprovação.</p><section style="margin-top:38px"><h2>Critérios de verificação</h2><p>Os cases identificam arquitetura, entregas, evidências disponíveis e limites do que está sendo afirmado.</p></section><section style="margin-top:38px"><h2>Cases publicados</h2><ul>${caseLinks}</ul></section><section style="margin-top:38px"><h2>Depoimentos autorizados sem foto obrigatória</h2><p>Um depoimento pode ser publicado somente em texto, desde que o autor revise e aprove o conteúdo e a forma de identificação.</p></section>${faq}</main>`;
}

async function patchAuthorIds(directory) {
  const entries = await readdir(directory, { withFileTypes: true });

  for (const entry of entries) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      await patchAuthorIds(path);
      continue;
    }

    if (!entry.isFile() || !entry.name.endsWith('.html')) continue;
    const html = await readFile(path, 'utf8');
    if (!html.includes(OLD_AUTHOR_ID)) continue;
    await writeFile(path, html.replaceAll(OLD_AUTHOR_ID, AUTHOR_ID), 'utf8');
    console.log(`Patched author entity: ${path}`);
  }
}

const baseHtml = await readFile(join(DIST_DIR, 'index.html'), 'utf8');
let html = baseHtml;
html = replaceRequired(html, /<title>.*?<\/title>/s, `<title>${escapeHtml(TITLE)}</title>`, 'title');
html = replaceRequired(html, /<meta name="description" content=".*?"\s*\/>/s, `<meta name="description" content="${escapeHtml(DESCRIPTION)}" />`, 'description');
html = replaceRequired(html, /<link rel="canonical" href=".*?"\s*\/>/s, `<link rel="canonical" href="${CANONICAL_URL}" />`, 'canonical');
html = replaceRequired(html, /<meta property="og:title" content=".*?"\s*\/>/s, `<meta property="og:title" content="${escapeHtml(TITLE)}" />`, 'og:title');
html = replaceRequired(html, /<meta property="og:description" content=".*?"\s*\/>/s, `<meta property="og:description" content="${escapeHtml(DESCRIPTION)}" />`, 'og:description');
html = replaceRequired(html, /<meta property="og:url" content=".*?"\s*\/>/s, `<meta property="og:url" content="${CANONICAL_URL}" />`, 'og:url');
html = replaceRequired(html, /<meta name="twitter:title" content=".*?"\s*\/>/s, `<meta name="twitter:title" content="${escapeHtml(TITLE)}" />`, 'twitter:title');
html = replaceRequired(html, /<meta name="twitter:description" content=".*?"\s*\/>/s, `<meta name="twitter:description" content="${escapeHtml(DESCRIPTION)}" />`, 'twitter:description');
html = replaceRequired(html, /<div id="root"><\/div>/s, `<div id="root">${renderStaticContent()}</div>`, 'conteúdo estático');
html = html.replace('</head>', `    <script id="seo-static-route-schema" data-route="${ROUTE}" type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>\n  </head>`);

const outputPath = join(DIST_DIR, ROUTE, 'index.html');
await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, html, 'utf8');
console.log(`Generated commercial proof HTML: ${outputPath}`);

await patchAuthorIds(DIST_DIR);
