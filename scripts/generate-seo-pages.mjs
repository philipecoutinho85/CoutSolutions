import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const DIST_DIR = 'dist';
const BASE_URL = 'https://www.coutsolutions.com.br';

const pages = [
  {
    route: '/agencia-de-marketing-em-niteroi',
    title: 'Agência de Marketing Digital em Niterói | Cout Solutions',
    description: 'Agência de marketing digital em Niterói para empresas que precisam de SEO local, sites, tráfego pago, automação e IA para gerar contatos qualificados.',
    serviceName: 'Agência de marketing digital em Niterói',
    schemaType: 'ProfessionalService',
    schemaId: 'professional-service',
    areaServed: ['Niterói', 'Icaraí', 'Centro de Niterói', 'Santa Rosa', 'São Francisco', 'Região Oceânica'],
    serviceType: ['Agência de marketing digital em Niterói', 'Agência de marketing em Niterói', 'Empresa de marketing digital em Niterói', 'Serviços de marketing digital em Niterói']
  },
  {
    route: '/criacao-de-sites-em-niteroi',
    title: 'Criação de Sites em Niterói | Cout Solutions',
    description: 'Criação de sites em Niterói para empresas que precisam de site profissional, SEO, velocidade, landing pages e estrutura para gerar contatos qualificados.',
    serviceName: 'Criação de sites em Niterói',
    schemaType: 'Service',
    schemaId: 'service',
    includePrimaryEntity: false,
    areaServed: ['Niterói', 'Icaraí', 'Centro de Niterói', 'Santa Rosa', 'São Francisco', 'Região Oceânica', 'Rio de Janeiro'],
    serviceType: ['Criação de sites em Niterói', 'Desenvolvimento de sites em Niterói', 'Site profissional em Niterói', 'Landing pages em Niterói']
  },
  {
    route: '/servicos/criacao-de-sites',
    title: 'Criação de Sites Profissionais com SEO | Cout Solutions',
    description: 'Serviço de criação de sites profissionais, sites empresariais e landing pages com SEO, velocidade, UX, autoridade de marca e conversão.',
    serviceName: 'Criação de sites profissionais',
    schemaType: 'Service',
    schemaId: 'service',
    areaServed: ['Niterói', 'São Gonçalo', 'Maricá', 'Rio de Janeiro', 'Brasil'],
    serviceType: ['Criação de sites profissionais', 'Desenvolvimento de sites empresariais', 'Landing pages comerciais', 'Sites preparados para conversão']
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
  const primaryEntityId = `${canonicalUrl}#${page.schemaId}`;
  const graph = [
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: page.title,
      description: page.description,
      inLanguage: 'pt-BR',
      isPartOf: {
        '@id': `${BASE_URL}/#website`
      },
      ...(page.includePrimaryEntity === false ? {} : { mainEntity: { '@id': primaryEntityId } })
    }
  ];

  if (page.includePrimaryEntity !== false) {
    graph.push({
      '@type': page.schemaType,
      '@id': primaryEntityId,
      name: page.serviceName,
      url: canonicalUrl,
      description: page.description,
      areaServed: page.areaServed,
      serviceType: page.serviceType,
      provider: {
        '@id': `${BASE_URL}/#organization`,
        '@type': 'Organization',
        name: 'Cout Solutions',
        url: `${BASE_URL}/`
      }
    });
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': graph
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
    `    <script id="seo-static-route-schema" type="application/ld+json">${escapeJson(JSON.stringify(jsonLd))}</script>\n  </head>`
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
