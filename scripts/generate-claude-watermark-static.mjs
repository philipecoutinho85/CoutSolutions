import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { claudeWatermarkArticle } from '../src/data/claudeWatermarkArticle.mjs';
import { applyArticleVisualOverride } from '../src/data/articleVisualOverrides.mjs';

const BASE_URL = 'https://www.coutsolutions.com.br';
const article = applyArticleVisualOverride(claudeWatermarkArticle);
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
    html += `<a href="${escapeHtml(href)}"${attrs} style="color:#fd3661;font-weight:700;text-decoration:underline;text-underline-offset:4px">${escapeHtml(link.label)}</a>`;
    cursor = position + link.label.length;
  }

  html += escapeHtml(paragraph.text.slice(cursor));
  return html;
}

function sectionId(title, index) {
  const normalized = title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  return `${normalized || 'secao'}-${index + 1}`;
}

const wordCount = [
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

const readingMinutes = Math.max(4, Math.ceil(wordCount / 210));

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BlogPosting',
      '@id': `${canonicalUrl}#article`,
      headline: article.title,
      description: article.metaDescription,
      url: canonicalUrl,
      image: { '@type': 'ImageObject', url: absoluteUrl(article.image) },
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
        '@id': `${BASE_URL}/#philipe-coutinho`,
        name: 'Philipe Coutinho',
        url: `${BASE_URL}/autor/philipe-coutinho`
      },
      publisher: {
        '@type': 'Organization',
        '@id': `${BASE_URL}/#organization`,
        name: 'Cout Solutions',
        url: `${BASE_URL}/`,
        logo: { '@type': 'ImageObject', url: `${BASE_URL}/logo.svg` }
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
    },
    {
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: article.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer }
      }))
    }
  ]
};

const ids = article.sections.map((section, index) => sectionId(section.title, index));
const indexHtml = article.sections
  .map((section, index) => `<li style="margin:0 0 10px"><a href="#${ids[index]}" style="color:#334155;font-weight:700;text-decoration:underline;text-underline-offset:4px">${String(index + 1).padStart(2, '0')}. ${escapeHtml(section.title)}</a></li>`)
  .join('');

const sectionsHtml = article.sections.map((section, index) => {
  const image = section.image && section.imageAlt
    ? `<figure style="margin:24px 0 26px"><img src="${escapeHtml(absoluteUrl(section.image))}" alt="${escapeHtml(section.imageAlt)}" width="1200" height="675" loading="lazy" style="display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:24px"></figure>`
    : '';
  const paragraphs = section.paragraphs
    .map((paragraph) => `<p style="font-size:17px;line-height:1.8;color:#475569;margin:0 0 18px">${renderParagraph(paragraph)}</p>`)
    .join('');
  const bullets = section.bullets?.length
    ? `<ul style="font-size:17px;line-height:1.75;color:#475569;margin:0 0 20px;padding-left:24px">${section.bullets.map((bullet) => `<li style="margin:0 0 8px">${escapeHtml(bullet)}</li>`).join('')}</ul>`
    : '';
  return `<section aria-labelledby="${ids[index]}" style="margin-top:46px"><h2 id="${ids[index]}" style="font-size:30px;line-height:1.2;margin:0 0 18px;color:#0f172a">${escapeHtml(section.title)}</h2>${image}${paragraphs}${bullets}</section>`;
}).join('');

const faqHtml = article.faqs
  .map((faq) => `<div style="border:1px solid #e2e8f0;border-radius:18px;padding:22px;margin:0 0 14px"><h3 style="font-size:19px;line-height:1.35;margin:0 0 10px;color:#0f172a">${escapeHtml(faq.question)}</h3><p style="font-size:16px;line-height:1.7;color:#475569;margin:0">${escapeHtml(faq.answer)}</p></div>`)
  .join('');
const referencesHtml = article.references
  .map((reference) => `<li style="margin:0 0 12px"><a href="${escapeHtml(reference.url)}" target="_blank" rel="noopener noreferrer external" style="color:#334155;font-weight:700">${escapeHtml(reference.label)}</a></li>`)
  .join('');
const relatedHtml = article.relatedLinks
  .map((link) => `<li style="margin:0 0 12px"><a href="${BASE_URL}${escapeHtml(link.path)}" style="color:#334155;font-weight:700">${escapeHtml(link.label)}</a></li>`)
  .join('');

const staticContent = `<main id="seo-static-content" style="max-width:900px;margin:0 auto;padding:110px 24px 80px;font-family:Inter,Arial,sans-serif;color:#0f172a">
<nav aria-label="Navegação estrutural" style="font-size:14px;color:#64748b;margin-bottom:28px"><a href="${BASE_URL}/" style="color:#64748b">Início</a> / <a href="${BASE_URL}/insights" style="color:#64748b">Insights</a></nav>
<p style="font-size:12px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#fd3661;margin:0 0 14px">${escapeHtml(article.category)} · ${escapeHtml(article.dateLabel)}</p>
<h1 style="font-size:clamp(36px,6vw,58px);line-height:1.08;margin:0 0 24px">${escapeHtml(article.title)}</h1>
<p style="font-size:20px;line-height:1.7;color:#475569;margin:0 0 18px">${escapeHtml(article.introduction)}</p>
<p style="font-size:14px;line-height:1.6;color:#64748b;margin:0 0 30px">Por <a href="${BASE_URL}/autor/philipe-coutinho" style="color:#334155;font-weight:700">Philipe Coutinho</a> · ${readingMinutes} min de leitura</p>
<figure style="margin:0 0 36px"><img src="${escapeHtml(absoluteUrl(article.image))}" alt="${escapeHtml(article.imageAlt)}" width="1200" height="675" style="display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:24px"></figure>
<section style="border:1px solid rgba(253,54,97,.25);background:rgba(253,54,97,.05);border-radius:24px;padding:28px;margin:0 0 24px"><h2 style="font-size:22px;margin:0 0 12px;color:#fd3661">Resposta direta</h2><p style="font-size:18px;line-height:1.7;font-weight:700;margin:0">${escapeHtml(article.directAnswer)}</p></section>
<section style="border:1px solid #e2e8f0;border-radius:24px;padding:26px;margin:0 0 30px"><h2 style="font-size:22px;margin:0 0 12px">Critério editorial</h2><p style="font-size:16px;line-height:1.75;color:#475569;margin:0">${escapeHtml(article.editorialPerspective)}</p></section>
<nav aria-label="Índice do artigo" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:24px;padding:26px;margin:0 0 36px"><h2 style="font-size:22px;margin:0 0 16px">Neste artigo</h2><ol style="margin:0;padding-left:22px">${indexHtml}</ol></nav>
${sectionsHtml}
<section style="margin-top:54px"><h2 style="font-size:30px;line-height:1.2;margin:0 0 20px;color:#0f172a">Perguntas frequentes</h2>${faqHtml}</section>
<section style="margin-top:54px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:24px;padding:28px"><h2 style="font-size:28px;margin:0 0 12px">Fontes consultadas</h2><ul style="margin:0;padding-left:22px">${referencesHtml}</ul></section>
<section style="margin-top:44px;border-top:1px solid #e2e8f0;padding-top:30px"><h2 style="font-size:28px;margin:0 0 18px">Próximas leituras</h2><ul style="margin:0;padding-left:22px">${relatedHtml}</ul></section>
</main>`;

let html = await readFile(join('dist', 'index.html'), 'utf8');
html = html.replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(article.metaTitle)}</title>`);
html = html.replace(/<meta name="description" content="[^"]*"\s*\/>/i, `<meta name="description" content="${escapeHtml(article.metaDescription)}" />`);
html = html.replace(/<link rel="canonical" href="[^"]*"\s*\/>/i, `<link rel="canonical" href="${canonicalUrl}" />`);
html = html.replace(/<meta property="og:type" content="[^"]*"\s*\/>/i, '<meta property="og:type" content="article" />');
html = html.replace(/<meta property="og:title" content="[^"]*"\s*\/>/i, `<meta property="og:title" content="${escapeHtml(article.metaTitle)}" />`);
html = html.replace(/<meta property="og:description" content="[^"]*"\s*\/>/i, `<meta property="og:description" content="${escapeHtml(article.metaDescription)}" />`);
html = html.replace(/<meta property="og:url" content="[^"]*"\s*\/>/i, `<meta property="og:url" content="${canonicalUrl}" />`);
html = html.replace(/<meta property="og:image" content="[^"]*"\s*\/>/i, `<meta property="og:image" content="${absoluteUrl(article.image)}" />`);
html = html.replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/i, `<meta name="twitter:title" content="${escapeHtml(article.metaTitle)}" />`);
html = html.replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/i, `<meta name="twitter:description" content="${escapeHtml(article.metaDescription)}" />`);
html = html.replace(/<meta name="twitter:image" content="[^"]*"\s*\/>/i, `<meta name="twitter:image" content="${absoluteUrl(article.image)}" />`);
html = html.replace('</head>', `  <script id="seo-static-route-schema" data-route="${route}" type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>\n  </head>`);
html = html.replace('<div id="root"></div>', `<div id="root">${staticContent}</div>`);

const outputPath = join('dist', 'insights', article.slug, 'index.html');
await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, html, 'utf8');

const sitemapPath = join('dist', 'sitemap.xml');
let sitemap = await readFile(sitemapPath, 'utf8');
if (!sitemap.includes(canonicalUrl)) {
  sitemap = sitemap.replace('</urlset>', `  <url>\n    <loc>${canonicalUrl}</loc>\n    <lastmod>${article.dateModified}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.85</priority>\n  </url>\n</urlset>`);
  await writeFile(sitemapPath, sitemap, 'utf8');
}

const llmsPath = join('dist', 'llms.txt');
let llms = await readFile(llmsPath, 'utf8');
if (!llms.includes(canonicalUrl)) {
  llms = llms.replace(
    '## Citable editorial content',
    `## Citable editorial content\n\n- Claude watermark, authorship and AI content trust: ${canonicalUrl}`
  );
  llms = llms.replace(/Updated: \d{4}-\d{2}-\d{2}/, `Updated: ${article.dateModified}`);
  await writeFile(llmsPath, llms, 'utf8');
}

console.log(`Static SEO article generated: ${route}`);
