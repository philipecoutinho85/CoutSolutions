import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const DIST_DIR = 'dist';
const BASE_URL = 'https://www.coutsolutions.com.br';

const pages = [
  {
    route: '/sobre-a-cout-solutions',
    title: 'Sobre a Cout Solutions | Marketing, Sites, SEO e IA',
    description: 'Conheça a Cout Solutions, empresa digital fundada em 2015 por Philipe Coutinho para integrar marketing, sites, SEO, dados, automação e inteligência artificial.',
    heading: 'Sobre a Cout Solutions',
    summary: 'Empresa digital fundada em Niterói em 2015 por Philipe Coutinho, com atuação em marketing, sites, SEO, tráfego pago, automação e inteligência artificial aplicada a negócios.',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'AboutPage',
          '@id': `${BASE_URL}/sobre-a-cout-solutions#webpage`,
          url: `${BASE_URL}/sobre-a-cout-solutions`,
          name: 'Sobre a Cout Solutions',
          description: 'Página institucional sobre a origem, atuação, metodologia e liderança da Cout Solutions.',
          inLanguage: 'pt-BR',
          isPartOf: { '@id': `${BASE_URL}/#website` },
          about: { '@id': `${BASE_URL}/#organization` },
          breadcrumb: { '@id': `${BASE_URL}/sobre-a-cout-solutions#breadcrumb` }
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${BASE_URL}/sobre-a-cout-solutions#breadcrumb`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Sobre a Cout Solutions', item: `${BASE_URL}/sobre-a-cout-solutions` }
          ]
        }
      ]
    }
  },
  {
    route: '/autor/philipe-coutinho',
    title: 'Philipe Coutinho | Fundador da Cout Solutions',
    description: 'Perfil profissional de Philipe Coutinho, fundador da Cout Solutions, formado em Marketing e atuante em estratégia digital, aquisição, SEO, mensuração, automação e IA.',
    heading: 'Philipe Coutinho',
    summary: 'Fundador da Cout Solutions, formado em Marketing e profissional com mais de 17 anos de atuação em marketing digital, estratégia, aquisição, sites, SEO, mensuração, automação e inteligência artificial aplicada a negócios.',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Person',
          '@id': `${BASE_URL}/#philipe-coutinho`,
          name: 'Philipe Coutinho',
          url: `${BASE_URL}/autor/philipe-coutinho`,
          jobTitle: 'Fundador da Cout Solutions',
          description: 'Profissional formado em Marketing, com mais de 17 anos de atuação em marketing digital, estratégia, aquisição, sites, SEO, mensuração, automação e inteligência artificial aplicada a negócios.',
          worksFor: { '@id': `${BASE_URL}/#organization` },
          founder: { '@id': `${BASE_URL}/#organization` },
          knowsAbout: [
            'Estratégia digital',
            'SEO',
            'Criação de sites',
            'Aquisição de demanda',
            'Mensuração de marketing',
            'Automação',
            'Inteligência artificial aplicada a negócios'
          ]
        },
        {
          '@type': 'ProfilePage',
          '@id': `${BASE_URL}/autor/philipe-coutinho#webpage`,
          url: `${BASE_URL}/autor/philipe-coutinho`,
          name: 'Philipe Coutinho | Fundador da Cout Solutions',
          description: 'Perfil profissional de Philipe Coutinho, fundador da Cout Solutions.',
          inLanguage: 'pt-BR',
          mainEntity: { '@id': `${BASE_URL}/#philipe-coutinho` },
          isPartOf: { '@id': `${BASE_URL}/#website` },
          breadcrumb: { '@id': `${BASE_URL}/autor/philipe-coutinho#breadcrumb` }
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${BASE_URL}/autor/philipe-coutinho#breadcrumb`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Philipe Coutinho', item: `${BASE_URL}/autor/philipe-coutinho` }
          ]
        }
      ]
    }
  }
];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function replaceRequired(html, pattern, replacement, label, route) {
  if (!pattern.test(html)) throw new Error(`Não foi possível atualizar ${label} em ${route}.`);
  return html.replace(pattern, replacement);
}

const baseHtml = await readFile(join(DIST_DIR, 'index.html'), 'utf8');

for (const page of pages) {
  const canonicalUrl = `${BASE_URL}${page.route}`;
  let html = baseHtml;
  html = replaceRequired(html, /<title>.*?<\/title>/s, `<title>${escapeHtml(page.title)}</title>`, 'title', page.route);
  html = replaceRequired(html, /<meta name="description" content=".*?"\s*\/>/s, `<meta name="description" content="${escapeHtml(page.description)}" />`, 'description', page.route);
  html = replaceRequired(html, /<meta name="robots" content=".*?"\s*\/>/s, `<meta name="robots" content="${page.robots}" />`, 'robots', page.route);
  html = replaceRequired(html, /<link rel="canonical" href=".*?"\s*\/>/s, `<link rel="canonical" href="${canonicalUrl}" />`, 'canonical', page.route);
  html = replaceRequired(html, /<meta property="og:title" content=".*?"\s*\/>/s, `<meta property="og:title" content="${escapeHtml(page.title)}" />`, 'og:title', page.route);
  html = replaceRequired(html, /<meta property="og:description" content=".*?"\s*\/>/s, `<meta property="og:description" content="${escapeHtml(page.description)}" />`, 'og:description', page.route);
  html = replaceRequired(html, /<meta property="og:url" content=".*?"\s*\/>/s, `<meta property="og:url" content="${canonicalUrl}" />`, 'og:url', page.route);
  html = replaceRequired(html, /<meta name="twitter:title" content=".*?"\s*\/>/s, `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`, 'twitter:title', page.route);
  html = replaceRequired(html, /<meta name="twitter:description" content=".*?"\s*\/>/s, `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`, 'twitter:description', page.route);

  const staticContent = `<main id="seo-static-content" style="max-width:960px;margin:0 auto;padding:110px 24px 72px;font-family:Inter,Arial,sans-serif;color:#0f172a"><p style="font-size:13px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#fd3661;margin:0 0 16px">Cout Solutions</p><h1 style="font-size:clamp(34px,6vw,58px);line-height:1.08;margin:0 0 24px">${escapeHtml(page.heading)}</h1><p style="font-size:20px;line-height:1.7;color:#475569;margin:0">${escapeHtml(page.summary)}</p></main>`;
  html = replaceRequired(html, /<div id="root"><\/div>/s, `<div id="root">${staticContent}</div>`, 'conteúdo estático', page.route);

  if (page.schema) {
    html = html.replace('</head>', `    <script id="seo-static-route-schema" data-route="${page.route}" type="application/ld+json">${JSON.stringify(page.schema).replace(/</g, '\\u003c')}</script>\n  </head>`);
  }

  const outputPath = join(DIST_DIR, page.route, 'index.html');
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, html, 'utf8');
  console.log(`Generated entity HTML: ${outputPath}`);
}
