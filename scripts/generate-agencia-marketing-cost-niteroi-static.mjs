import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { agenciaMarketingCostNiteroiArticle as article } from '../src/data/agenciaMarketingCostNiteroiArticle.mjs';

const BASE_URL = 'https://www.coutsolutions.com.br';
const route = `/insights/${article.slug}`;
const canonicalUrl = `${BASE_URL}${route}`;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function absoluteUrl(value) {
  return /^https?:\/\//i.test(value) ? value : `${BASE_URL}${value}`;
}

function paragraphText(paragraph) {
  return typeof paragraph === 'string' ? paragraph : paragraph.text;
}

function renderParagraph(paragraph) {
  if (typeof paragraph === 'string' || !paragraph.links?.length) return escapeHtml(paragraphText(paragraph));
  let cursor = 0;
  let html = '';
  for (const link of paragraph.links) {
    const position = paragraph.text.indexOf(link.label, cursor);
    if (position < 0) continue;
    html += escapeHtml(paragraph.text.slice(cursor, position));
    const href = link.external ? link.path : `${BASE_URL}${link.path}`;
    const attrs = link.external ? ' target="_blank" rel="noopener noreferrer external"' : '';
    html += `<a href="${escapeHtml(href)}"${attrs} style="color:#fd3661;font-weight:700;text-decoration:underline">${escapeHtml(link.label)}</a>`;
    cursor = position + link.label.length;
  }
  return html + escapeHtml(paragraph.text.slice(cursor));
}

function sectionId(title, index) {
  const slug = title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  return `${slug || 'secao'}-${index + 1}`;
}

const wordCount = [
  article.title, article.introduction, article.directAnswer, article.editorialPerspective,
  ...article.sections.flatMap((section) => [section.title, ...section.paragraphs.map(paragraphText), ...(section.bullets || [])]),
  ...article.faqs.flatMap((faq) => [faq.question, faq.answer])
].join(' ').trim().split(/\s+/).filter(Boolean).length;
const readingMinutes = Math.max(4, Math.ceil(wordCount / 210));
const ids = article.sections.map((section, index) => sectionId(section.title, index));

const sectionsHtml = article.sections.map((section, index) => `<section aria-labelledby="${ids[index]}" style="margin-top:48px"><h2 id="${ids[index]}" style="font-size:30px;line-height:1.2;color:#0f172a">${escapeHtml(section.title)}</h2>${section.paragraphs.map((paragraph) => `<p style="font-size:17px;line-height:1.8;color:#475569">${renderParagraph(paragraph)}</p>`).join('')}${section.bullets?.length ? `<ul style="font-size:17px;line-height:1.75;color:#475569">${section.bullets.map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join('')}</ul>` : ''}</section>`).join('');

const faqHtml = article.faqs.map((faq) => `<div style="border:1px solid #e2e8f0;border-radius:18px;padding:22px;margin:0 0 14px"><h3 style="color:#0f172a">${escapeHtml(faq.question)}</h3><p style="font-size:16px;line-height:1.7;color:#475569">${escapeHtml(faq.answer)}</p></div>`).join('');
const referencesHtml = article.references.map((reference) => `<li><a href="${escapeHtml(reference.url)}" target="_blank" rel="noopener noreferrer external">${escapeHtml(reference.label)}</a></li>`).join('');
const relatedHtml = article.relatedLinks.map((link) => `<li><a href="${BASE_URL}${escapeHtml(link.path)}">${escapeHtml(link.label)}</a></li>`).join('');
const indexHtml = article.sections.map((section, index) => `<li><a href="#${ids[index]}" style="display:inline-flex;align-items:flex-start;gap:8px;font-size:14px;font-weight:600;line-height:1.6;color:#334155;text-decoration:none"><span style="color:#fd3661">${String(index + 1).padStart(2, '0')}.</span><span style="text-decoration:underline;text-decoration-color:#e2e8f0;text-underline-offset:4px">${escapeHtml(section.title)}</span></a></li>`).join('');

const staticContent = `<main id="seo-static-content" style="max-width:900px;margin:0 auto;padding:110px 24px 80px;font-family:Inter,Arial,sans-serif;color:#0f172a">
<nav><a href="${BASE_URL}/">Início</a> / <a href="${BASE_URL}/insights">Insights</a></nav>
<p style="font-size:12px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#fd3661">${escapeHtml(article.category)} · ${escapeHtml(article.dateLabel)}</p>
<h1 style="font-size:clamp(36px,6vw,58px);line-height:1.08">${escapeHtml(article.title)}</h1>
<p style="font-size:20px;line-height:1.7;color:#475569">${escapeHtml(article.introduction)}</p>
<p style="font-size:14px;color:#64748b">Por <a href="${BASE_URL}/autor/philipe-coutinho">Philipe Coutinho</a> · Publicado em ${article.datePublished} · ${readingMinutes} min de leitura</p>
<figure><img src="${escapeHtml(absoluteUrl(article.image))}" alt="${escapeHtml(article.imageAlt)}" width="1600" height="900" fetchpriority="high" style="display:block;width:100%;height:auto;border-radius:24px"></figure>
<section style="border:1px solid rgba(253,54,97,.25);background:rgba(253,54,97,.05);border-radius:24px;padding:28px"><h2 style="color:#fd3661">Resposta direta</h2><p style="font-size:18px;line-height:1.7;font-weight:700">${escapeHtml(article.directAnswer)}</p></section>
<section style="border:1px solid #e2e8f0;border-radius:24px;padding:26px;margin-top:24px"><h2>Critério editorial</h2><p style="color:#475569">${escapeHtml(article.editorialPerspective)}</p></section>
<nav aria-label="Índice do artigo" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:24px;padding:28px;margin-top:40px"><div style="display:flex;align-items:center;gap:12px;color:#0f172a"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fd3661" stroke-width="2" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg><h2 style="font-size:22px;margin:0">Neste artigo</h2></div><ol style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:20px 0 0;padding:0;list-style:none">${indexHtml}</ol></nav>
${sectionsHtml}
<section style="margin-top:54px"><h2>Perguntas frequentes</h2>${faqHtml}</section>
<section style="margin-top:54px"><h2>Fontes consultadas</h2><ul>${referencesHtml}</ul></section>
<section style="margin-top:44px"><h2>Próximas leituras</h2><ul>${relatedHtml}</ul></section>
<section style="margin-top:56px;background:#111827;color:#fff;border-radius:24px;padding:30px"><h2 style="color:#fff;margin-top:0">Quer comparar uma estrutura de marketing em Niterói?</h2><p style="line-height:1.75;color:#e5e7eb">A Cout Solutions conecta estratégia, aquisição, tecnologia e mensuração ao processo comercial. Conheça a abordagem para empresas que precisam transformar presença digital em oportunidades acompanháveis.</p><a href="${BASE_URL}/agencia-de-marketing-em-niteroi" style="display:inline-block;background:#fd3661;color:#fff;text-decoration:none;padding:14px 20px;border-radius:12px">Conhecer a agência em Niterói</a></section>
</main>`;

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BlogPosting',
      '@id': `${canonicalUrl}#article`,
      headline: article.title,
      description: article.metaDescription,
      url: canonicalUrl,
      image: { '@type': 'ImageObject', url: absoluteUrl(article.image), width: 1600, height: 900 },
      inLanguage: 'pt-BR',
      datePublished: article.datePublished,
      dateModified: article.dateModified,
      articleSection: article.category,
      wordCount,
      timeRequired: `PT${readingMinutes}M`,
      isAccessibleForFree: true,
      keywords: article.keywords,
      author: { '@type': 'Person', '@id': `${BASE_URL}/#philipe-coutinho`, name: 'Philipe Coutinho', url: `${BASE_URL}/autor/philipe-coutinho` },
      publisher: { '@type': 'Organization', '@id': `${BASE_URL}/#organization`, name: 'Cout Solutions', url: `${BASE_URL}/` },
      citation: article.references.map((reference) => reference.url),
      mainEntityOfPage: { '@id': `${canonicalUrl}#webpage` }
    },
    { '@type': 'WebPage', '@id': `${canonicalUrl}#webpage`, url: canonicalUrl, name: article.title, description: article.metaDescription, inLanguage: 'pt-BR', breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` } },
    { '@type': 'BreadcrumbList', '@id': `${canonicalUrl}#breadcrumb`, itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: `${BASE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Insights', item: `${BASE_URL}/insights` },
      { '@type': 'ListItem', position: 3, name: article.title, item: canonicalUrl }
    ] },
    { '@type': 'FAQPage', '@id': `${canonicalUrl}#faq`, mainEntity: article.faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) }
  ]
};

let html = await readFile(join('dist', 'index.html'), 'utf8');
const replace = (pattern, value) => {
  if (!pattern.test(html)) throw new Error(`Missing expected HTML pattern for ${route}`);
  html = html.replace(pattern, value);
};
replace(/<title>.*?<\/title>/s, `<title>${escapeHtml(article.metaTitle)}</title>`);
replace(/<meta name="description" content=".*?"\s*\/>/s, `<meta name="description" content="${escapeHtml(article.metaDescription)}" />`);
replace(/<link rel="canonical" href=".*?"\s*\/>/s, `<link rel="canonical" href="${canonicalUrl}" />`);
replace(/<meta property="og:title" content=".*?"\s*\/>/s, `<meta property="og:title" content="${escapeHtml(article.metaTitle)}" />`);
replace(/<meta property="og:description" content=".*?"\s*\/>/s, `<meta property="og:description" content="${escapeHtml(article.metaDescription)}" />`);
replace(/<meta property="og:url" content=".*?"\s*\/>/s, `<meta property="og:url" content="${canonicalUrl}" />`);
replace(/<meta property="og:image" content=".*?"\s*\/>/s, `<meta property="og:image" content="${escapeHtml(absoluteUrl(article.image))}" />`);
replace(/<meta name="twitter:title" content=".*?"\s*\/>/s, `<meta name="twitter:title" content="${escapeHtml(article.metaTitle)}" />`);
replace(/<meta name="twitter:description" content=".*?"\s*\/>/s, `<meta name="twitter:description" content="${escapeHtml(article.metaDescription)}" />`);
replace(/<meta name="twitter:image" content=".*?"\s*\/>/s, `<meta name="twitter:image" content="${escapeHtml(absoluteUrl(article.image))}" />`);
replace(/<div id="root"><\/div>/s, `<div id="root">${staticContent}</div>`);
html = html.replace(/<meta property="og:type" content=".*?"\s*\/>/s, '<meta property="og:type" content="article" />');
html = html.replace('</head>', `<script id="seo-static-route-schema" data-route="${route}" type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>\n</head>`);

const outputPath = join('dist', route.slice(1), 'index.html');
await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, html, 'utf8');
console.log(`Generated SEO article HTML: ${outputPath}`);
