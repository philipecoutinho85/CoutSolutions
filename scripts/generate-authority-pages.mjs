import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const DIST_DIR = 'dist';
const BASE_URL = 'https://www.coutsolutions.com.br';
const AUTHOR_ID = `${BASE_URL}/#philipe-coutinho`;
const ORGANIZATION_ID = `${BASE_URL}/#organization`;

function articleSchema({ route, headline, description, keywords, citations = [], image }) {
  const canonicalUrl = `${BASE_URL}${route}`;
  const breadcrumbItems = route.startsWith('/cases/')
    ? [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${BASE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Cases', item: `${BASE_URL}/cases` },
        { '@type': 'ListItem', position: 3, name: headline, item: canonicalUrl }
      ]
    : [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${BASE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Insights', item: `${BASE_URL}/insights` },
        { '@type': 'ListItem', position: 3, name: headline, item: canonicalUrl }
      ];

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
        ...(image ? { image } : {}),
        author: { '@id': AUTHOR_ID },
        publisher: { '@id': ORGANIZATION_ID },
        ...(citations.length ? { citation: citations } : {}),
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
        itemListElement: breadcrumbItems
      }
    ]
  };
}

const caseImage = `${BASE_URL}/cases/case-01-funil-digital.webp`;

const pages = [
  {
    route: '/cases',
    title: 'Cases de Sites, Automação e Integração | Cout Solutions',
    description: 'Conheça cases anonimizados da Cout Solutions com desafios, arquitetura, entregas verificáveis e limites claros, sem métricas ou resultados inventados.',
    heading: 'Cases com contexto, arquitetura e entregas verificáveis',
    summary: 'Projetos anonimizados sobre landing pages, rastreamento de origem, automação e integração com CRM.',
    sections: [
      {
        title: 'Cases publicados',
        paragraphs: [
          'Funil digital com rastreamento de origem e roteamento de leads.',
          'Landing page de recrutamento integrada ao CRM.'
        ]
      },
      {
        title: 'Critério editorial',
        paragraphs: [
          'Nenhuma métrica, fotografia de cliente ou resultado financeiro foi inventado. O CASE-01 usa uma representação editorial aprovada; as demais imagens continuam bloqueadas até aprovação expressa.'
        ]
      }
    ],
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
          isPartOf: { '@id': `${BASE_URL}/#website` },
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Funil digital com rastreamento de origem e roteamento de leads', url: `${BASE_URL}/cases/funil-digital-rastreamento-origem` },
              { '@type': 'ListItem', position: 2, name: 'Landing page de recrutamento integrada ao CRM', url: `${BASE_URL}/cases/landing-page-integrada-crm` }
            ]
          }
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
    heading: 'Funil digital com rastreamento de origem e roteamento de leads',
    summary: 'Uma operação com diferentes páginas de captação precisava preservar a origem de cada lead e encaminhar somente a submissão final para os destinos corretos.',
    image: '/cases/case-01-funil-digital.webp',
    imageAlt: 'Estação de trabalho genérica com site em tons verde e azul-petróleo, painel de desempenho e mapa de estratégia digital',
    imageCaption: 'Representação editorial aprovada do contexto do projeto. A imagem não retrata cliente, equipe, escritório ou interface real.',
    sections: [
      {
        title: 'O desafio',
        paragraphs: [
          'Três jornadas de captação precisavam compartilhar uma estrutura comum sem misturar origens, perder UTMs ou tratar etapas intermediárias como lead final.'
        ]
      },
      {
        title: 'A solução',
        paragraphs: [
          'Foi criado um payload único com identificador, origem, UTMs, consentimento, status e dados de qualificação. O webhook recebe apenas a conclusão e roteia o registro para planilha e CRM.'
        ]
      },
      {
        title: 'Entregas verificáveis',
        paragraphs: [
          'Três jornadas, estrutura de 34 campos, envio final único, regras condicionais por origem e registros de status e erro.'
        ]
      }
    ],
    schema: articleSchema({
      route: '/cases/funil-digital-rastreamento-origem',
      headline: 'Funil digital com rastreamento de origem e roteamento de leads',
      description: 'Case anonimizado de funil digital com três jornadas de captação, payload padronizado, UTMs, webhook, roteamento por origem, planilha e integração com CRM.',
      keywords: ['Rastreamento de origem', 'UTM', 'Landing pages', 'Webhook', 'Automação de leads', 'CRM'],
      image: caseImage
    })
  },
  {
    route: '/cases/landing-page-integrada-crm',
    title: 'Landing page integrada ao CRM | Cout Solutions',
    description: 'Case anonimizado de landing page de recrutamento integrada à API de formulários do CRM, com campos padronizados, validação, rastreabilidade e logs.',
    heading: 'Landing page de recrutamento integrada ao CRM',
    summary: 'Uma operação de recrutamento precisava transformar a inscrição em uma entrada confiável para o CRM, preservando dados profissionais e capacidade de diagnóstico.',
    sections: [
      {
        title: 'O desafio',
        paragraphs: [
          'A página precisava coletar dados profissionais sem transcrição manual e diferenciar preenchimento, tentativa de envio e confirmação do CRM.'
        ]
      },
      {
        title: 'A solução',
        paragraphs: [
          'Os campos foram mapeados para propriedades oficiais do CRM e o envio passou a usar a API de formulários com validação, resposta explícita e logs de diagnóstico.'
        ]
      },
      {
        title: 'Entregas verificáveis',
        paragraphs: [
          'Landing page responsiva, campos padronizados, integração por API, tratamento de resposta e registros técnicos para manutenção.'
        ]
      }
    ],
    schema: articleSchema({
      route: '/cases/landing-page-integrada-crm',
      headline: 'Landing page de recrutamento integrada ao CRM',
      description: 'Case anonimizado de landing page de recrutamento integrada à API de formulários do CRM, com campos padronizados, validação, rastreabilidade e logs.',
      keywords: ['Landing page de recrutamento', 'Integração com CRM', 'API de formulários', 'Validação de dados', 'Rastreabilidade']
    })
  },
  {
    route: '/insights/como-medir-site-gera-oportunidades',
    title: 'Como medir se um site gera oportunidades | Cout Solutions',
    description: 'Aprenda a medir um site da impressão no Google ao lead confirmado, separando cliques, eventos, origem, qualificação e resultado comercial.',
    heading: 'Como medir se um site realmente gera oportunidades comerciais',
    summary: 'Um site gera oportunidades quando preserva a origem da visita, confirma tecnicamente o contato e relaciona o lead à qualificação ou ao resultado comercial.',
    sections: [
      {
        title: 'Resposta direta',
        paragraphs: [
          'Tráfego, rolagem e clique em botão são etapas do funil. O lead deve ser registrado somente após confirmação técnica da submissão.'
        ]
      },
      {
        title: 'Cadeia mínima',
        paragraphs: [
          'Impressão, acesso, interação, submissão aceita, qualificação e resultado comercial precisam ser medidos separadamente.'
        ]
      },
      {
        title: 'Fontes oficiais',
        paragraphs: [
          'O conteúdo usa documentação oficial do Google Analytics e do Google Search Console para definições de eventos, cliques, impressões e posição.'
        ]
      }
    ],
    schema: articleSchema({
      route: '/insights/como-medir-site-gera-oportunidades',
      headline: 'Como medir se um site realmente gera oportunidades comerciais',
      description: 'Aprenda a medir um site da impressão no Google ao lead confirmado, separando cliques, eventos, origem, qualificação e resultado comercial.',
      keywords: ['Mensuração de sites', 'GA4', 'Generate lead', 'Search Console', 'UTM', 'Qualificação de leads'],
      citations: [
        'https://support.google.com/analytics/answer/9267735?hl=pt-BR',
        'https://support.google.com/analytics/answer/13965727?hl=pt-br',
        'https://support.google.com/webmasters/answer/7576553?hl=pt-BR',
        'https://support.google.com/webmasters/answer/7042828?hl=pt-BR'
      ]
    })
  },
  {
    route: '/insights/site-institucional-ou-landing-page',
    title: 'Site institucional ou landing page? | Cout Solutions',
    description: 'Compare site institucional e landing page por objetivo, origem do tráfego, SEO, confiança, mensuração e qualidade dos leads.',
    heading: 'Site institucional ou landing page: qual é melhor para gerar leads?',
    summary: 'A landing page concentra uma oferta e uma ação. O site institucional organiza confiança, serviços, SEO e diferentes intenções. Muitas operações precisam dos dois.',
    sections: [
      {
        title: 'Resposta direta',
        paragraphs: [
          'Use landing page para campanha e oferta específicas. Use site institucional para autoridade, múltiplos serviços e descoberta orgânica.'
        ]
      },
      {
        title: 'Arquitetura híbrida',
        paragraphs: [
          'O site funciona como base institucional e orgânica, enquanto landing pages atendem campanhas, públicos e ofertas delimitadas.'
        ]
      },
      {
        title: 'Como medir',
        paragraphs: [
          'Compare origem, contato confirmado, qualificação e avanço comercial, sem tratar cliques como resultado final.'
        ]
      }
    ],
    schema: articleSchema({
      route: '/insights/site-institucional-ou-landing-page',
      headline: 'Site institucional ou landing page: qual é melhor para gerar leads?',
      description: 'Compare site institucional e landing page por objetivo, origem do tráfego, SEO, confiança, mensuração e qualidade dos leads.',
      keywords: ['Site institucional', 'Landing page', 'Geração de leads', 'SEO', 'Tráfego pago', 'Conversão'],
      citations: [
        'https://support.google.com/analytics/answer/9267735?hl=pt-BR',
        'https://support.google.com/analytics/answer/12946393?hl=pt-BR',
        'https://support.google.com/webmasters/answer/7576553?hl=pt-BR',
        'https://developers.google.com/search/docs/appearance/ai-features?hl=pt-br'
      ]
    })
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

function renderStaticContent(page) {
  const imageHtml = page.image
    ? `<figure style="margin:38px 0 0"><img src="${escapeHtml(page.image)}" alt="${escapeHtml(page.imageAlt || '')}" width="720" height="480" style="display:block;width:100%;height:auto;border-radius:24px"><figcaption style="font-size:14px;line-height:1.6;color:#64748b;text-align:center;margin-top:12px">${escapeHtml(page.imageCaption || '')}</figcaption></figure>`
    : '';

  const sectionsHtml = page.sections
    .map((section) => `<section style="margin-top:38px"><h2 style="font-size:28px;line-height:1.25;margin:0 0 14px">${escapeHtml(section.title)}</h2>${section.paragraphs.map((paragraph) => `<p style="font-size:17px;line-height:1.75;color:#475569;margin:0 0 14px">${escapeHtml(paragraph)}</p>`).join('')}</section>`)
    .join('');

  return `<main id="seo-static-content" style="max-width:960px;margin:0 auto;padding:110px 24px 72px;font-family:Inter,Arial,sans-serif;color:#0f172a"><p style="font-size:13px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#fd3661;margin:0 0 16px">Cout Solutions</p><h1 style="font-size:clamp(34px,6vw,58px);line-height:1.08;margin:0 0 24px">${escapeHtml(page.heading)}</h1><p style="font-size:20px;line-height:1.7;color:#475569;margin:0">${escapeHtml(page.summary)}</p>${imageHtml}${sectionsHtml}</main>`;
}

const baseHtml = await readFile(join(DIST_DIR, 'index.html'), 'utf8');

for (const page of pages) {
  const canonicalUrl = `${BASE_URL}${page.route}`;
  const absoluteImage = page.image ? `${BASE_URL}${page.image}` : null;
  let html = baseHtml;
  html = replaceRequired(html, /<title>.*?<\/title>/s, `<title>${escapeHtml(page.title)}</title>`, 'title', page.route);
  html = replaceRequired(html, /<meta name="description" content=".*?"\s*\/>/s, `<meta name="description" content="${escapeHtml(page.description)}" />`, 'description', page.route);
  html = replaceRequired(html, /<link rel="canonical" href=".*?"\s*\/>/s, `<link rel="canonical" href="${canonicalUrl}" />`, 'canonical', page.route);
  html = replaceRequired(html, /<meta property="og:title" content=".*?"\s*\/>/s, `<meta property="og:title" content="${escapeHtml(page.title)}" />`, 'og:title', page.route);
  html = replaceRequired(html, /<meta property="og:description" content=".*?"\s*\/>/s, `<meta property="og:description" content="${escapeHtml(page.description)}" />`, 'og:description', page.route);
  html = replaceRequired(html, /<meta property="og:url" content=".*?"\s*\/>/s, `<meta property="og:url" content="${canonicalUrl}" />`, 'og:url', page.route);
  html = replaceRequired(html, /<meta name="twitter:title" content=".*?"\s*\/>/s, `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`, 'twitter:title', page.route);
  html = replaceRequired(html, /<meta name="twitter:description" content=".*?"\s*\/>/s, `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`, 'twitter:description', page.route);

  if (absoluteImage) {
    html = replaceRequired(html, /<meta property="og:image" content=".*?"\s*\/>/s, `<meta property="og:image" content="${absoluteImage}" />`, 'og:image', page.route);
    html = replaceRequired(html, /<meta name="twitter:image" content=".*?"\s*\/>/s, `<meta name="twitter:image" content="${absoluteImage}" />`, 'twitter:image', page.route);
  }

  html = replaceRequired(html, /<div id="root"><\/div>/s, `<div id="root">${renderStaticContent(page)}</div>`, 'conteúdo estático', page.route);
  html = html.replace('</head>', `    <script id="seo-static-route-schema" data-route="${page.route}" type="application/ld+json">${JSON.stringify(page.schema).replace(/</g, '\\u003c')}</script>\n  </head>`);

  const outputPath = join(DIST_DIR, page.route, 'index.html');
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, html, 'utf8');
  console.log(`Generated authority HTML: ${outputPath}`);
}
