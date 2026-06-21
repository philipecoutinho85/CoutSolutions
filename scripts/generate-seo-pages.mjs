import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const DIST_DIR = 'dist';
const BASE_URL = 'https://www.coutsolutions.com.br';

const pages = [
  {
    route: '/agencia-de-marketing-em-niteroi',
    title: 'Cout Solutions - Agência de Marketing Digital em Niterói',
    description: 'Agência de marketing digital em Niterói para empresas que querem aparecer no Google, gerar contatos qualificados e crescer com SEO local, sites, tráfego pago e IA.'
  }
];

function replaceTag(html, pattern, replacement) {
  if (!pattern.test(html)) {
    return html;
  }

  return html.replace(pattern, replacement);
}

function escapeJson(value) {
  return value.replace(/</g, '\\u003c');
}

function buildRouteHtml(baseHtml, page) {
  const canonicalUrl = `${BASE_URL}${page.route}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: page.title,
        description: page.description,
        inLanguage: 'pt-BR',
        isPartOf: {
          '@id': `${BASE_URL}/#website`
        }
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${canonicalUrl}#professional-service`,
        name: 'Cout Solutions',
        url: canonicalUrl,
        description: page.description,
        areaServed: ['Niterói', 'Icaraí', 'Centro de Niterói', 'Santa Rosa', 'São Francisco', 'Região Oceânica'],
        serviceType: ['Agência de marketing digital em Niterói', 'SEO local em Niterói', 'Criação de sites em Niterói', 'Tráfego pago em Niterói'],
        parentOrganization: {
          '@id': `${BASE_URL}/#organization`
        }
      }
    ]
  };

  let html = baseHtml;

  html = replaceTag(html, /<title>.*?<\/title>/s, `<title>${page.title}</title>`);
  html = replaceTag(html, /<meta name="description" content=".*?"\s*\/>/s, `<meta name="description" content="${page.description}" />`);
  html = replaceTag(html, /<link rel="canonical" href=".*?"\s*\/>/s, `<link rel="canonical" href="${canonicalUrl}" />`);
  html = replaceTag(html, /<meta property="og:title" content=".*?"\s*\/>/s, `<meta property="og:title" content="${page.title}" />`);
  html = replaceTag(html, /<meta property="og:description" content=".*?"\s*\/>/s, `<meta property="og:description" content="${page.description}" />`);
  html = replaceTag(html, /<meta property="og:url" content=".*?"\s*\/>/s, `<meta property="og:url" content="${canonicalUrl}" />`);
  html = replaceTag(html, /<meta name="twitter:title" content=".*?"\s*\/>/s, `<meta name="twitter:title" content="${page.title}" />`);
  html = replaceTag(html, /<meta name="twitter:description" content=".*?"\s*\/>/s, `<meta name="twitter:description" content="${page.description}" />`);

  return html.replace(
    '</head>',
    `    <script type="application/ld+json">${escapeJson(JSON.stringify(jsonLd))}</script>\n  </head>`
  );
}

const baseHtml = await readFile(join(DIST_DIR, 'index.html'), 'utf8');

await Promise.all(
  pages.map(async (page) => {
    const outputPath = join(DIST_DIR, page.route, 'index.html');
    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, buildRouteHtml(baseHtml, page), 'utf8');
    console.log(`Generated SEO HTML: ${outputPath}`);
  })
);
