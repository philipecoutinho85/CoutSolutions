import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const DIST_DIR = 'dist';
const BASE_URL = 'https://www.coutsolutions.com.br';
const ROUTE = '/provas-comerciais';
const CANONICAL_URL = `${BASE_URL}${ROUTE}`;
const TITLE = 'Provas Técnicas, Cases e Avaliações | Cout Solutions';
const DESCRIPTION = 'Examine provas técnicas anonimizadas, artefatos documentados, cases com limites claros e avaliações públicas da Cout Solutions, sem resultados inventados.';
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

const proofStats = [
  ['2', 'cases técnicos publicados'],
  ['3', 'jornadas de captação documentadas'],
  ['34', 'campos no payload estruturado'],
  ['6', 'avaliações públicas reproduzidas']
];

const testimonials = [
  ['Felipe Cabral', 'Atendimento excelente e serviço de 100% qualidade. Recomendo!!!'],
  ['Daniel Daltro', 'Super atenciosos e profissionais. Cumprem bem prazos e as metas.'],
  ['Luan Alves', 'Serviço Ágil, Rápido e Eficiente, totalmente recomendável.'],
  ['Etyenne Porto de Araújo', 'Excelência e competência, equipe responsável e comprometida. Ótimo atendimento ao cliente. Recomendo!'],
  ['Fernanda Homem', 'Excelente agência, com profissionais comprometidos. Recomendo'],
  ['Gih Viana', 'Qualidade e agilidade. Super indico']
];

const faqItems = [
  {
    question: 'É possível comprovar um projeto sem revelar o nome do cliente?',
    answer: 'Sim. O case pode identificar setor, problema, escopo, arquitetura, entregas e artefatos sem divulgar nome, dados pessoais, credenciais ou estratégia confidencial.'
  },
  {
    question: 'O que acontece quando o cliente não autoriza depoimento?',
    answer: 'A prova deve migrar do testemunho para a materialidade: escopo executado, documentação, estrutura técnica, registros, código, validações e limites. Não se cria uma fala fictícia.'
  },
  {
    question: 'Os depoimentos podem ser publicados sem foto?',
    answer: 'Sim. A fotografia não é obrigatória. Um depoimento pode ser publicado apenas em texto, desde que o autor aprove o conteúdo e a forma de identificação utilizada.'
  },
  {
    question: 'Como uma empresa interessada pode validar evidências reservadas?',
    answer: 'Quando houver pertinência, autorização e proteção de confidencialidade, determinados artefatos podem ser avaliados em conversa privada, com ocultação de dados pessoais, credenciais e informações estratégicas.'
  },
  {
    question: 'A Cout Solutions garante resultados a partir desses cases?',
    answer: 'Não. Os cases demonstram capacidade de execução e organização técnica. Resultado comercial depende também de oferta, preço, concorrência, atendimento, orçamento, mercado e decisões do cliente.'
  }
];

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${CANONICAL_URL}#webpage`,
      url: CANONICAL_URL,
      name: 'Provas técnicas, cases e avaliações da Cout Solutions',
      description: 'Provas técnicas anonimizadas, artefatos documentados, cases e avaliações públicas.',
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
        { '@type': 'ListItem', position: 2, name: 'Provas técnicas e avaliações', item: CANONICAL_URL }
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
  const stats = proofStats
    .map(([value, label]) => `<article style="border:1px solid #e2e8f0;border-radius:18px;padding:20px"><strong style="display:block;font-size:34px;color:#fd3661">${escapeHtml(value)}</strong><span>${escapeHtml(label)}</span></article>`)
    .join('');

  const caseLinks = cases
    .map((item) => `<li><a href="${escapeHtml(item.url)}">${escapeHtml(item.name)}</a></li>`)
    .join('');

  const testimonialCards = testimonials
    .map(([name, text]) => `<article style="border:1px solid #e2e8f0;border-radius:18px;padding:20px"><blockquote style="margin:0 0 12px;line-height:1.7">“${escapeHtml(text)}”</blockquote><strong>${escapeHtml(name)}</strong></article>`)
    .join('');

  const faq = faqItems
    .map((item) => `<section><h2>${escapeHtml(item.question)}</h2><p>${escapeHtml(item.answer)}</p></section>`)
    .join('');

  return `<main id="seo-static-content" style="max-width:1080px;margin:0 auto;padding:110px 24px 72px;font-family:'SF Pro Display','SF Pro Text',-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;color:#0f172a"><p style="font-size:13px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#fd3661;margin:0 0 16px">Prova por materialidade</p><h1 style="font-size:clamp(34px,6vw,58px);line-height:1.08;margin:0 0 24px">Provas técnicas que preservam o cliente sem esconder o que foi executado</h1><p style="font-size:20px;line-height:1.7;color:#475569;margin:0">Confidencialidade não é ausência de prova. Esta página reúne escopo, arquitetura, campos, regras, integrações, validações, logs e avaliações públicas.</p><section style="margin-top:38px"><h2>Resumo verificável</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px">${stats}</div><p style="color:#64748b;font-size:13px">Os números descrevem artefatos documentados, não faturamento, conversão, vendas ou retorno financeiro.</p></section><section style="margin-top:38px"><h2>Cases publicados</h2><ul>${caseLinks}</ul><p>Os cases separam evidência pública, documentação reservada e resultados que não são afirmados.</p></section><section style="margin-top:38px"><h2>Avaliações públicas reproduzidas</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px">${testimonialCards}</div></section><section style="margin-top:38px"><h2>Validação privada</h2><p>Quando houver pertinência, autorização e proteção de confidencialidade, artefatos adicionais podem ser avaliados com ocultação de dados pessoais, credenciais e informações estratégicas.</p></section>${faq}</main>`;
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
