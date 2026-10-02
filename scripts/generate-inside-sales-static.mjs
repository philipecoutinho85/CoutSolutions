import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { insideSalesArticles } from '../src/data/insideSalesArticles.mjs';

const DIST_DIR = 'dist';
const BASE_URL = 'https://www.coutsolutions.com.br';

const esc = (value) => String(value)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#039;');
const absolute = (value) => /^https?:\/\//i.test(value) ? value : BASE_URL + value;
const paragraphText = (paragraph) => typeof paragraph === 'string' ? paragraph : paragraph.text;

function rich(paragraph) {
  if (typeof paragraph === 'string' || !paragraph.links?.length) return esc(paragraphText(paragraph));

  let output = '';
  let cursor = 0;
  for (const link of paragraph.links) {
    const position = paragraph.text.indexOf(link.label, cursor);
    if (position < 0) continue;
    output += esc(paragraph.text.slice(cursor, position));
    const href = link.external ? link.path : absolute(link.path);
    output += '<a href="' + esc(href) + '"' + (link.external ? ' target="_blank" rel="noopener noreferrer external"' : '') + ' style="color:#fd3661;font-weight:700;text-decoration:underline;text-underline-offset:4px">' + esc(link.label) + '</a>';
    cursor = position + link.label.length;
  }
  return output + esc(paragraph.text.slice(cursor));
}

function sectionId(title, index) {
  return title.normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + (index + 1);
}

function renderArticle(article) {
  const route = '/insights/' + article.slug;
  const canonicalUrl = BASE_URL + route;
  const sectionIds = article.sections.map((section, index) => sectionId(section.title, index));
  const words = [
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
  ].join(' ').split(/\\s+/).filter(Boolean).length;
  const minutes = Math.max(5, Math.ceil(words / 210));

  const tocItems = article.sections.map((section, index) =>
    '<li><a href="#' + sectionIds[index] + '" style="color:#374151;text-decoration:underline;text-underline-offset:4px"><span style="color:#fd3661;font-weight:800">' +
    String(index + 1).padStart(2, '0') + '.</span> ' + esc(section.title) + '</a></li>'
  ).join('');
  const toc = '<nav aria-label="Índice do artigo" style="background:#f8fafc;border:1px solid #e5e7eb;border-radius:18px;padding:24px;margin:32px 0 44px"><h2 style="font-size:22px;line-height:1.25;margin:0 0 16px;color:#111827">Neste artigo</h2><ol style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px 24px;font-size:15px;line-height:1.5;padding-left:24px;margin:0">' + tocItems + '</ol></nav>';

  const sections = article.sections.map((section, index) => {
    const paragraphs = section.paragraphs.map((paragraph) =>
      '<p style="font-size:17px;line-height:1.85;color:#292d33;margin:0 0 24px">' + rich(paragraph) + '</p>'
    ).join('');
    const bullets = section.bullets?.length
      ? '<ul style="font-size:17px;line-height:1.75;color:#292d33;padding-left:24px;margin-top:8px">' +
        section.bullets.map((bullet) => '<li style="margin-bottom:10px">' + esc(bullet) + '</li>').join('') + '</ul>'
      : '';
    return '<section aria-labelledby="' + sectionIds[index] + '" style="margin-top:52px"><h2 id="' + sectionIds[index] + '" style="font-size:30px;line-height:1.2;margin:0 0 20px;color:#111827">' + esc(section.title) + '</h2>' + paragraphs + bullets + '</section>';
  }).join('');

  const faq = '<section style="margin-top:56px" aria-labelledby="faq-title"><h2 id="faq-title" style="font-size:30px;line-height:1.2;margin:0 0 20px;color:#111827">Perguntas frequentes</h2>' +
    article.faqs.map((item) => '<article style="background:#fff;border:1px solid #e5e7eb;border-radius:18px;padding:22px;margin:14px 0"><h3 style="margin:0 0 10px;color:#111827">' + esc(item.question) + '</h3><p style="line-height:1.75;margin:0;color:#292d33">' + esc(item.answer) + '</p></article>').join('') + '</section>';
  const references = '<section style="margin-top:56px;background:#07080b;color:#fff;border-radius:24px;padding:28px" aria-labelledby="references-title"><h2 id="references-title" style="color:#fff;margin-top:0">Fontes consultadas</h2><ul style="line-height:1.7">' +
    article.references.map((reference) => '<li style="margin:12px 0"><a href="' + esc(reference.url) + '" target="_blank" rel="noopener noreferrer external" style="color:#ff7894">' + esc(reference.label) + '</a></li>').join('') + '</ul></section>';
  const related = '<section style="margin-top:56px" aria-labelledby="related-title"><h2 id="related-title" style="font-size:30px;line-height:1.2;margin:0 0 20px;color:#111827">Próximas leituras</h2><ul style="font-size:17px;line-height:1.85;padding-left:24px">' +
    article.relatedLinks.map((link) => '<li><a href="' + esc(absolute(link.path)) + '" style="color:#fd3661;font-weight:700">' + esc(link.label) + '</a></li>').join('') + '</ul></section>';

  const staticContent = '<main id="seo-static-content" style="font-family:Inter,Arial,sans-serif;background:#fafafa;color:#111827">' +
    '<header style="background:#07080b;color:#fff;padding:110px 24px 54px"><div style="max-width:800px;margin:auto"><nav style="font-size:14px;color:#a9abb4;margin-bottom:28px"><a href="' + BASE_URL + '/" style="color:#a9abb4">Início</a> / <a href="' + BASE_URL + '/insights" style="color:#a9abb4">Insights</a></nav><p style="font-size:12px;font-weight:800;letter-spacing:.16em;color:#fd3661">' + esc(article.category) + ' · ' + esc(article.dateLabel) + '</p><h1 style="font-size:clamp(36px,6vw,58px);line-height:1.08;margin:18px 0 24px">' + esc(article.title) + '</h1><p style="font-size:20px;line-height:1.7;color:#d1d5db">' + esc(article.introduction) + '</p><p style="font-size:14px;color:#a9abb4">Por Philipe Coutinho · ' + minutes + ' min de leitura</p></div></header>' +
    '<div style="max-width:800px;margin:auto;padding:42px 24px 80px"><img src="' + esc(absolute(article.image)) + '" alt="' + esc(article.imageAlt) + '" width="1600" height="900" style="width:100%;height:auto;border-radius:24px;margin-bottom:34px">' +
    '<section style="border-left:4px solid #fd3661;background:#fff;padding:24px 28px;margin-bottom:28px" aria-labelledby="direct-answer-title"><h2 id="direct-answer-title" style="font-size:22px;margin:0 0 12px;color:#111827">Resposta direta</h2><p style="font-size:18px;line-height:1.75;margin:0;color:#292d33">' + esc(article.directAnswer) + '</p></section>' +
    '<section style="background:#fff;border:1px solid #e5e7eb;border-radius:18px;padding:22px;margin-bottom:10px" aria-labelledby="editorial-method-title"><h2 id="editorial-method-title" style="font-size:22px;margin:0 0 12px;color:#111827">Critério editorial</h2><p style="font-size:17px;line-height:1.75;margin:0;color:#292d33">' + esc(article.editorialPerspective) + '</p></section>' +
    toc + sections + faq + references + related +
    '<section style="margin-top:56px;background:#111827;color:#fff;border-radius:24px;padding:30px" aria-labelledby="cta-title"><h2 id="cta-title" style="color:#fff;margin-top:0">Quer praticar Inside Sales com situações reais?</h2><p style="line-height:1.75;color:#e5e7eb">Use o simulador para treinar discovery, objeções e decisões comerciais antes da próxima conversa.</p><a href="' + BASE_URL + '/ferramentas/simulador-inside-sales" style="display:inline-block;background:#fd3661;color:#fff;text-decoration:none;font-weight:800;padding:14px 20px;border-radius:12px">Abrir simulador de Inside Sales</a></section></div></main>';

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': canonicalUrl + '#article',
        headline: article.title,
        description: article.metaDescription,
        url: canonicalUrl,
        image: absolute(article.image),
        datePublished: article.datePublished,
        dateModified: article.dateModified,
        articleSection: article.category,
        inLanguage: 'pt-BR',
        isAccessibleForFree: true,
        wordCount: words,
        timeRequired: 'PT' + minutes + 'M',
        keywords: article.keywords,
        about: article.keywords.map((name) => ({ '@type': 'Thing', name })),
        author: { '@type': 'Person', '@id': BASE_URL + '/#philipe-coutinho', name: 'Philipe Coutinho', url: BASE_URL + '/autor/philipe-coutinho' },
        publisher: { '@type': 'Organization', '@id': BASE_URL + '/#organization', name: 'Cout Solutions', url: BASE_URL + '/' },
        citation: article.references.map((reference) => reference.url),
        mainEntityOfPage: { '@id': canonicalUrl + '#webpage' }
      },
      {
        '@type': 'WebPage',
        '@id': canonicalUrl + '#webpage',
        url: canonicalUrl,
        name: article.title,
        description: article.metaDescription,
        inLanguage: 'pt-BR',
        isPartOf: { '@id': BASE_URL + '/#website' },
        breadcrumb: { '@id': canonicalUrl + '#breadcrumb' }
      },
      {
        '@type': 'BreadcrumbList',
        '@id': canonicalUrl + '#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: BASE_URL + '/' },
          { '@type': 'ListItem', position: 2, name: 'Insights', item: BASE_URL + '/insights' },
          { '@type': 'ListItem', position: 3, name: article.title, item: canonicalUrl }
        ]
      },
      {
        '@type': 'FAQPage',
        '@id': canonicalUrl + '#faq',
        mainEntity: article.faqs.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer }
        }))
      }
    ]
  };

  return { article, route, canonicalUrl, staticContent, schema };
}

const renderPromises = insideSalesArticles.map(async (article) => {
  const { route, canonicalUrl, staticContent, schema } = renderArticle(article);
  let html = await readFile(join(DIST_DIR, 'index.html'), 'utf8');
  const schemaTag = JSON.stringify(schema).replace(/</g, '\\u003c');

  html = html
    .replace(/<title>.*?<\\/title>/s, '<title>' + esc(article.metaTitle) + '</title>')
    .replace(/<meta name="description" content=".*?"\\s*\\/>/s, '<meta name="description" content="' + esc(article.metaDescription) + '" />')
    .replace(/<link rel="canonical" href=".*?"\\s*\\/>/s, '<link rel="canonical" href="' + canonicalUrl + '" />')
    .replace(/<meta property="og:title" content=".*?"\\s*\\/>/s, '<meta property="og:title" content="' + esc(article.metaTitle) + '" />')
    .replace(/<meta property="og:description" content=".*?"\\s*\\/>/s, '<meta property="og:description" content="' + esc(article.metaDescription) + '" />')
    .replace(/<meta property="og:url" content=".*?"\\s*\\/>/s, '<meta property="og:url" content="' + canonicalUrl + '" />')
    .replace(/<meta property="og:image" content=".*?"\\s*\\/>/s, '<meta property="og:image" content="' + esc(absolute(article.image)) + '" />')
    .replace(/<meta name="twitter:title" content=".*?"\\s*\\/>/s, '<meta name="twitter:title" content="' + esc(article.metaTitle) + '" />')
    .replace(/<meta name="twitter:description" content=".*?"\\s*\\/>/s, '<meta name="twitter:description" content="' + esc(article.metaDescription) + '" />')
    .replace(/<div id="root"><\\/div>/s, '<div id="root">' + staticContent + '</div>')
    .replace('</head>', '<script id="seo-static-route-schema" data-route="' + route + '" type="application/ld+json">' + schemaTag + '</script></head>');

  const target = join(DIST_DIR, route.replace(/^\\//, ''), 'index.html');
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html, 'utf8');

  const sitemapPath = join(DIST_DIR, 'sitemap.xml');
  let sitemap = await readFile(sitemapPath, 'utf8');
  if (!sitemap.includes(canonicalUrl)) {
    sitemap = sitemap.replace('</urlset>', '  <url><loc>' + canonicalUrl + '</loc><lastmod>' + article.dateModified + '</lastmod><changefreq>monthly</changefreq><priority>0.85</priority></url>\\n</urlset>');
    await writeFile(sitemapPath, sitemap, 'utf8');
  }

  console.log('Generated static article: ' + route);
});

await Promise.all(renderPromises);
