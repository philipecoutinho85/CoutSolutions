import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { editorialArticleList } from '../src/data/editorialArticles.mjs';
import { caseEvidence } from '../src/data/agencyCaseEvidence.js';

const DIST_DIR = 'dist';
const BASE_URL = 'https://www.coutsolutions.com.br';
const AUTHOR_ID = `${BASE_URL}/#philipe-coutinho`;
const ORGANIZATION_ID = `${BASE_URL}/#organization`;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function absoluteUrl(value) {
  if (!value) return '';
  return /^https?:\/\//i.test(value) ? value : `${BASE_URL}${value}`;
}

function replaceRequired(html, pattern, replacement, label, route) {
  if (!pattern.test(html)) throw new Error(`Não foi possível atualizar ${label} em ${route}.`);
  return html.replace(pattern, replacement);
}

function replaceOptional(html, pattern, replacement) {
  return pattern.test(html) ? html.replace(pattern, replacement) : html;
}

function createSectionId(title, index) {
  const normalized = title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  return `${normalized || 'secao'}-${index + 1}`;
}

function paragraphText(paragraph) {
  return typeof paragraph === 'string' ? paragraph : paragraph.text;
}

function renderRichParagraph(paragraph) {
  if (typeof paragraph === 'string' || !paragraph.links?.length) {
    return escapeHtml(paragraphText(paragraph));
  }

  let cursor = 0;
  let html = '';

  for (const link of paragraph.links) {
    const position = paragraph.text.indexOf(link.label, cursor);
    if (position < 0) continue;

    html += escapeHtml(paragraph.text.slice(cursor, position));
    const href = link.external ? link.path : `${BASE_URL}${link.path}`;
    const attributes = link.external
      ? ' target="_blank" rel="noopener noreferrer external"'
      : '';

    html += `<a href="${escapeHtml(href)}"${attributes} style="color:#fd3661;font-weight:700;text-decoration:underline;text-underline-offset:4px">${escapeHtml(link.label)}</a>`;
    cursor = position + link.label.length;
  }

  html += escapeHtml(paragraph.text.slice(cursor));
  return html;
}

function formatDate(date) {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(new Date(`${date}T00:00:00Z`));
}

function articleWordCount(article) {
  return [
    article.title,
    article.introduction,
    article.directAnswer,
    article.editorialPerspective,
    ...article.sections.flatMap((section) => [
      section.title,
      ...section.paragraphs.map(paragraphText),
      ...(section.bullets || [])
    ]),
    ...article.faqs.flatMap((faq) => [faq.question, faq.answer])
  ]
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function articleSchema(article) {
  const route = `/insights/${article.slug}`;
  const canonicalUrl = `${BASE_URL}${route}`;
  const wordCount = articleWordCount(article);
  const readingMinutes = Math.max(4, Math.ceil(wordCount / 210));

  const graph = [
    {
      '@type': 'BlogPosting',
      '@id': `${canonicalUrl}#article`,
      headline: article.title,
      description: article.metaDescription,
      url: canonicalUrl,
      image: {
        '@type': 'ImageObject',
        url: absoluteUrl(article.image)
      },
      inLanguage: 'pt-BR',
      datePublished: article.datePublished,
      dateModified: article.dateModified,
      articleSection: article.category,
      wordCount,
      timeRequired: `PT${readingMinutes}M`,
      isAccessibleForFree: true,
      keywords: article.keywords,
      about: article.keywords.map((name) => ({ '@type': 'Thing', name })),
      author: {
        '@type': 'Person',
        '@id': AUTHOR_ID,
        name: 'Philipe Coutinho',
        url: `${BASE_URL}/autor/philipe-coutinho`
      },
      publisher: {
        '@type': 'Organization',
        '@id': ORGANIZATION_ID,
        name: 'Cout Solutions',
        url: `${BASE_URL}/`,
        logo: {
          '@type': 'ImageObject',
          url: `${BASE_URL}/logo.svg`
        }
      },
      citation: article.references.map((reference) => reference.url),
      mainEntityOfPage: { '@id': `${canonicalUrl}#webpage` }
    },
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: article.title,
      description: article.metaDescription,
      inLanguage: 'pt-BR',
      isPartOf: { '@id': `${BASE_URL}/#website` },
      breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` }
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${BASE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Insights', item: `${BASE_URL}/insights` },
        { '@type': 'ListItem', position: 3, name: article.title, item: canonicalUrl }
      ]
    }
  ];

  if (article.faqs.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: article.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer
        }
      }))
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph
  };
}

function renderArticleContent(article) {
  const sectionIds = article.sections.map((section, index) => createSectionId(section.title, index));
  const wordCount = articleWordCount(article);
  const readingMinutes = Math.max(4, Math.ceil(wordCount / 210));

  const indexHtml = article.sections
    .map(
      (section, index) =>
        `<li style="margin:0 0 10px"><a href="#${sectionIds[index]}" style="color:#334155;font-weight:700;text-decoration:underline;text-underline-offset:4px">${String(index + 1).padStart(2, '0')}. ${escapeHtml(section.title)}</a></li>`
    )
    .join('');

  const sectionsHtml = article.sections
    .map((section, index) => {
      const paragraphs = section.paragraphs
        .map(
          (paragraph) =>
            `<p style="font-size:17px;line-height:1.8;color:#475569;margin:0 0 18px">${renderRichParagraph(paragraph)}</p>`
        )
        .join('');
      const bullets = section.bullets?.length
        ? `<ul style="font-size:17px;line-height:1.75;color:#475569;margin:0 0 20px;padding-left:24px">${section.bullets
            .map((bullet) => `<li style="margin:0 0 8px">${escapeHtml(bullet)}</li>`)
            .join('')}</ul>`
        : '';

      return `<section aria-labelledby="${sectionIds[index]}" style="margin-top:46px"><h2 id="${sectionIds[index]}" style="font-size:30px;line-height:1.2;margin:0 0 18px;color:#0f172a">${escapeHtml(section.title)}</h2>${paragraphs}${bullets}</section>`;
    })
    .join('');

  const faqHtml = article.faqs.length
    ? `<section style="margin-top:54px"><h2 style="font-size:30px;line-height:1.2;margin:0 0 20px;color:#0f172a">Perguntas frequentes</h2>${article.faqs
        .map(
          (faq) =>
            `<div style="border:1px solid #e2e8f0;border-radius:18px;padding:22px;margin:0 0 14px"><h3 style="font-size:19px;line-height:1.35;margin:0 0 10px;color:#0f172a">${escapeHtml(faq.question)}</h3><p style="font-size:16px;line-height:1.7;color:#475569;margin:0">${escapeHtml(faq.answer)}</p></div>`
        )
        .join('')}</section>`
    : '';

  const referencesHtml = article.references
    .map(
      (reference) =>
        `<li style="margin:0 0 12px"><a href="${escapeHtml(reference.url)}" target="_blank" rel="noopener noreferrer external" style="color:#334155;font-weight:700">${escapeHtml(reference.label)}</a></li>`
    )
    .join('');

  const relatedHtml = article.relatedLinks
    .map(
      (link) =>
        `<li style="margin:0 0 12px"><a href="${BASE_URL}${escapeHtml(link.path)}" style="color:#334155;font-weight:700">${escapeHtml(link.label)}</a></li>`
    )
    .join('');

  return `<main id="seo-static-content" style="max-width:900px;margin:0 auto;padding:110px 24px 80px;font-family:Inter,Arial,sans-serif;color:#0f172a">
    <nav aria-label="Navegação estrutural" style="font-size:14px;color:#64748b;margin-bottom:28px"><a href="${BASE_URL}/" style="color:#64748b">Início</a> / <a href="${BASE_URL}/insights" style="color:#64748b">Insights</a></nav>
    <p style="font-size:12px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#fd3661;margin:0 0 14px">${escapeHtml(article.category)} · ${escapeHtml(article.dateLabel)}</p>
    <h1 style="font-size:clamp(36px,6vw,58px);line-height:1.08;margin:0 0 24px">${escapeHtml(article.title)}</h1>
    <p style="font-size:20px;line-height:1.7;color:#475569;margin:0 0 18px">${escapeHtml(article.introduction)}</p>
    <p style="font-size:14px;line-height:1.6;color:#64748b;margin:0 0 30px">Por <a href="${BASE_URL}/autor/philipe-coutinho" style="color:#334155;font-weight:700">Philipe Coutinho</a> · Atualizado em ${escapeHtml(formatDate(article.dateModified))} · ${readingMinutes} min de leitura</p>
    <figure style="margin:0 0 36px"><img src="${escapeHtml(absoluteUrl(article.image))}" alt="${escapeHtml(article.imageAlt)}" width="1200" height="675" style="display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:24px"></figure>
    <section style="border:1px solid rgba(253,54,97,.25);background:rgba(253,54,97,.05);border-radius:24px;padding:28px;margin:0 0 24px"><h2 style="font-size:22px;margin:0 0 12px;color:#fd3661">Resposta direta</h2><p style="font-size:18px;line-height:1.7;font-weight:700;margin:0">${escapeHtml(article.directAnswer)}</p></section>
    <section style="border:1px solid #e2e8f0;border-radius:24px;padding:26px;margin:0 0 30px"><h2 style="font-size:22px;margin:0 0 12px">Critério editorial</h2><p style="font-size:16px;line-height:1.75;color:#475569;margin:0">${escapeHtml(article.editorialPerspective)}</p></section>
    <nav aria-label="Índice do artigo" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:24px;padding:26px;margin:0 0 36px"><h2 style="font-size:22px;margin:0 0 16px">Neste artigo</h2><ol style="margin:0;padding-left:22px">${indexHtml}</ol></nav>
    ${sectionsHtml}
    ${faqHtml}
    <section style="margin-top:54px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:24px;padding:28px"><h2 style="font-size:28px;margin:0 0 12px">Fontes consultadas</h2><p style="font-size:15px;line-height:1.7;color:#64748b;margin:0 0 18px">Documentação e referências utilizadas para sustentar definições, critérios técnicos e boas práticas.</p><ul style="margin:0;padding-left:22px">${referencesHtml}</ul></section>
    <section style="margin-top:44px;border-top:1px solid #e2e8f0;padding-top:30px"><h2 style="font-size:28px;margin:0 0 18px">Próximas leituras</h2><ul style="margin:0;padding-left:22px">${relatedHtml}</ul></section>
  </main>`;
}

function caseSchema({ route, headline, description, keywords, image }) {
  const canonicalUrl = `${BASE_URL}${route}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${canonicalUrl}#article`,
        headline,
        description,
        url: canonicalUrl,
        inLanguage: 'pt-BR',
        datePublished: '2026-07-28',
        dateModified: '2026-07-28',
        isAccessibleForFree: true,
        keywords,
        ...(image ? { image: absoluteUrl(image) } : {}),
        author: { '@id': AUTHOR_ID },
        publisher: { '@id': ORGANIZATION_ID },
        mainEntityOfPage: { '@id': `${canonicalUrl}#webpage` }
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: headline,
        description,
        inLanguage: 'pt-BR',
        isPartOf: { '@id': `${BASE_URL}/#website` },
        breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` }
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Cases', item: `${BASE_URL}/cases` },
          { '@type': 'ListItem', position: 3, name: headline, item: canonicalUrl }
        ]
      }
    ]
  };
}

const casePages = [
  {
    route: '/cases',
    title: 'Cases de Sites, Automação e Integração | Cout Solutions',
    description: 'Conheça cases anonimizados da Cout Solutions com desafios, arquitetura, entregas verificáveis e limites claros, sem métricas ou resultados inventados.',
    content: `<main id="seo-static-content" style="max-width:960px;margin:0 auto;padding:110px 24px 72px;font-family:Inter,Arial,sans-serif;color:#0f172a"><p style="font-size:13px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#fd3661;margin:0 0 16px">Cout Solutions</p><h1 style="font-size:clamp(34px,6vw,58px);line-height:1.08;margin:0 0 24px">Cases com contexto, arquitetura e entregas verificáveis</h1><p style="font-size:20px;line-height:1.7;color:#475569;margin:0">Projetos anonimizados sobre landing pages, rastreamento de origem, automação e integração com CRM.</p></main>`,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': `${BASE_URL}/cases#webpage`,
          url: `${BASE_URL}/cases`,
          name: 'Cases da Cout Solutions',
          description: 'Cases anonimizados sobre sites, automação, rastreamento e integração de leads.',
          inLanguage: 'pt-BR',
          isPartOf: { '@id': `${BASE_URL}/#website` }
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${BASE_URL}/cases#breadcrumb`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Início', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Cases', item: `${BASE_URL}/cases` }
          ]
        }
      ]
    }
  },
  {
    route: '/cases/funil-digital-rastreamento-origem',
    title: 'Funil digital com rastreamento de origem | Cout Solutions',
    description: 'Case anonimizado de funil digital com três jornadas de captação, payload padronizado, UTMs, webhook, roteamento por origem, planilha e integração com CRM.',
    content: `<main id="seo-static-content" style="max-width:960px;margin:0 auto;padding:110px 24px 72px;font-family:Inter,Arial,sans-serif;color:#0f172a"><h1 style="font-size:clamp(34px,6vw,58px);line-height:1.08;margin:0 0 24px">Funil digital com rastreamento de origem e roteamento de leads</h1><p style="font-size:20px;line-height:1.7;color:#475569;margin:0">Uma operação com diferentes páginas de captação precisava preservar a origem de cada lead e encaminhar somente a submissão final para os destinos corretos.</p></main>`,
    image: '/cases/case-01-funil-digital.webp',
    schema: caseSchema({
      route: '/cases/funil-digital-rastreamento-origem',
      headline: 'Funil digital com rastreamento de origem e roteamento de leads',
      description: 'Case anonimizado de funil digital com três jornadas de captação, payload padronizado, UTMs, webhook, roteamento por origem, planilha e integração com CRM.',
      keywords: ['Rastreamento de origem', 'UTM', 'Landing pages', 'Webhook', 'Automação de leads', 'CRM'],
      image: '/cases/case-01-funil-digital.webp'
    })
  },
  {
    route: '/cases/landing-page-integrada-crm',
    title: 'Landing page integrada ao CRM | Cout Solutions',
    description: 'Case anonimizado de landing page de recrutamento integrada à API de formulários do CRM, com campos padronizados, validação, rastreabilidade e logs.',
    content: `<main id="seo-static-content" style="max-width:960px;margin:0 auto;padding:110px 24px 72px;font-family:Inter,Arial,sans-serif;color:#0f172a"><h1 style="font-size:clamp(34px,6vw,58px);line-height:1.08;margin:0 0 24px">Landing page de recrutamento integrada ao CRM</h1><p style="font-size:20px;line-height:1.7;color:#475569;margin:0">Uma operação de recrutamento precisava transformar a inscrição em uma entrada confiável para o CRM, preservando dados profissionais e capacidade de diagnóstico.</p></main>`,
    schema: caseSchema({
      route: '/cases/landing-page-integrada-crm',
      headline: 'Landing page de recrutamento integrada ao CRM',
      description: 'Case anonimizado de landing page de recrutamento integrada à API de formulários do CRM, com campos padronizados, validação, rastreabilidade e logs.',
      keywords: ['Landing page de recrutamento', 'Integração com CRM', 'API de formulários', 'Validação de dados', 'Rastreabilidade']
    })
  }
];

const baseHtml = await readFile(join(DIST_DIR, 'index.html'), 'utf8');

async function writeStaticPage({ route, title, description, image, schema, content, article = false }) {
  const canonicalUrl = `${BASE_URL}${route}`;
  const absoluteImage = absoluteUrl(image);
  let html = baseHtml;

  html = replaceRequired(html, /<title>.*?<\/title>/s, `<title>${escapeHtml(title)}</title>`, 'title', route);
  html = replaceRequired(html, /<meta name="description" content=".*?"\s*\/>/s, `<meta name="description" content="${escapeHtml(description)}" />`, 'description', route);
  html = replaceRequired(html, /<link rel="canonical" href=".*?"\s*\/>/s, `<link rel="canonical" href="${canonicalUrl}" />`, 'canonical', route);
  html = replaceRequired(html, /<meta property="og:title" content=".*?"\s*\/>/s, `<meta property="og:title" content="${escapeHtml(title)}" />`, 'og:title', route);
  html = replaceRequired(html, /<meta property="og:description" content=".*?"\s*\/>/s, `<meta property="og:description" content="${escapeHtml(description)}" />`, 'og:description', route);
  html = replaceRequired(html, /<meta property="og:url" content=".*?"\s*\/>/s, `<meta property="og:url" content="${canonicalUrl}" />`, 'og:url', route);
  html = replaceRequired(html, /<meta name="twitter:title" content=".*?"\s*\/>/s, `<meta name="twitter:title" content="${escapeHtml(title)}" />`, 'twitter:title', route);
  html = replaceRequired(html, /<meta name="twitter:description" content=".*?"\s*\/>/s, `<meta name="twitter:description" content="${escapeHtml(description)}" />`, 'twitter:description', route);
  html = replaceOptional(html, /<meta property="og:type" content=".*?"\s*\/>/s, `<meta property="og:type" content="${article ? 'article' : 'website'}" />`);

  if (absoluteImage) {
    html = replaceRequired(html, /<meta property="og:image" content=".*?"\s*\/>/s, `<meta property="og:image" content="${escapeHtml(absoluteImage)}" />`, 'og:image', route);
    html = replaceRequired(html, /<meta name="twitter:image" content=".*?"\s*\/>/s, `<meta name="twitter:image" content="${escapeHtml(absoluteImage)}" />`, 'twitter:image', route);
  }

  html = replaceRequired(html, /<div id="root"><\/div>/s, `<div id="root">${content}</div>`, 'conteúdo estático', route);
  html = html.replace(
    '</head>',
    `    <script id="seo-static-route-schema" data-route="${route}" type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>\n  </head>`
  );

  const outputPath = join(DIST_DIR, route, 'index.html');
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, html, 'utf8');
  console.log(`Generated authority HTML: ${outputPath}`);
}

// Reuse the same case data as the React components, including limitations.
function enrichCaseContent(page) {
  const link = '<p style="margin-top:28px"><a href="/agencia-de-marketing-em-niteroi">Agência de marketing em Niterói: serviços e diagnóstico</a></p>';
  if (page.route === '/cases') {
    const examples = caseEvidence.map(item => `<section style="margin-top:32px"><h2><a href="/cases/${escapeHtml(item.slug)}">${escapeHtml(item.title)}</a></h2><p>${escapeHtml(item.summary)}</p><p>${escapeHtml(item.confidentialityNote)}</p></section>`).join('');
    return page.content.replace('</main>', examples + link + '</main>');
  }
  const data = caseEvidence.find(item => page.route === '/cases/' + item.slug);
  if (!data) throw new Error('Dados de case não encontrados: ' + page.route);
  const sections = [
    ['Desafio', data.challenge, false], ['Estratégia', data.strategy, false],
    ['Arquitetura da solução', data.flow, true], ['Entregas', data.deliverables, true],
    ['Evidências documentadas', data.evidence, true], ['Limites do case', data.limitations, true]
  ].map(([title, items, list]) => `<section style="margin-top:32px"><h2>${escapeHtml(title)}</h2>${list ? '<ul>' + items.map(item => '<li>' + escapeHtml(item) + '</li>').join('') + '</ul>' : items.map(item => '<p>' + escapeHtml(item) + '</p>').join('')}</section>`).join('');
  return page.content.replace('</main>', '<p>' + escapeHtml(data.confidentialityNote) + '</p>' + sections + '<p><a href="/cases">Todos os cases</a></p>' + link + '</main>');
}
for (const page of casePages) {
  await writeStaticPage({
    ...page,
    content: enrichCaseContent(page),
    article: page.route.startsWith('/cases/')
  });
}

for (const article of editorialArticleList) {
  await writeStaticPage({
    route: `/insights/${article.slug}`,
    title: article.metaTitle,
    description: article.metaDescription,
    image: article.image,
    schema: articleSchema(article),
    content: renderArticleContent(article),
    article: true
  });
}
