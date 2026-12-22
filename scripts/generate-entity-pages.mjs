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
    sections: [
      {
        title: 'Origem e atuação',
        paragraphs: [
          'A Cout Solutions é uma empresa de marketing e tecnologia com origem em Niterói, no Rio de Janeiro. Criada em 2015, atua no planejamento e na execução de projetos digitais para empresas que precisam melhorar sua presença na internet, estruturar a captação de contatos e conectar canais de aquisição à operação comercial.',
          'O atendimento é on-line para todo o Brasil e presencial em Icaraí, Niterói, somente com agendamento. O endereço é Rua Otávio Carneiro, 100 – Sala 1106 – Icaraí, Niterói – RJ.'
        ]
      },
      {
        title: 'Serviços e critérios para definir o escopo',
        paragraphs: [
          'O trabalho pode envolver criação de sites e landing pages, SEO, campanhas de tráfego pago, configuração de mensuração, integração com CRM e automações. Nem todos os serviços são necessários em um mesmo projeto. O ponto de partida é compreender o negócio, o público e a dificuldade que precisa ser resolvida.',
          'A definição do escopo considera quais páginas, canais e processos precisam ser criados ou corrigidos. A avaliação não deve depender apenas de cliques e alcance: também importa entender os contatos recebidos, sua origem e a capacidade da empresa de dar continuidade ao atendimento.'
        ]
      },
      {
        title: 'Método e responsabilidade',
        paragraphs: [
          'A empresa trabalha com diagnóstico inicial, prioridades de execução, implementação e acompanhamento. Domínio, contas de anúncios, ferramentas de análise e dados devem permanecer sob governança da empresa contratante, com acessos e responsabilidades definidos.',
          'Para conhecer a proposta comercial específica para empresas da região, a página sobre agência de marketing em Niterói explica os serviços, o processo e as perguntas frequentes. A Cout Solutions também publica ferramentas para estimar indicadores de aquisição e funil comercial.'
        ]
      }
    ],
    links: [
      { label: 'Agência de marketing em Niterói', href: '/agencia-de-marketing-em-niteroi' },
      { label: 'Criação de sites em Niterói', href: '/criacao-de-sites-em-niteroi' },
      { label: 'Perfil do fundador', href: '/autor/philipe-coutinho' },
      { label: 'Calculadora de CAC', href: '/ferramentas/calculadora-cac' }
    ],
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
    sections: [
      {
        title: 'Trajetória profissional',
        paragraphs: [
          'Philipe Coutinho é fundador da Cout Solutions, empresa criada em Niterói em 2015. Sua trajetória profissional em marketing digital começou antes da fundação da empresa e reúne trabalho com estratégia, aquisição, páginas de internet, SEO, análise de desempenho e integração de processos digitais.',
          'A formação em Marketing fundamenta sua atuação em comunicação, mercado e comportamento do consumidor. Sua experiência é aplicada à definição de prioridades e à conexão entre a presença digital e os objetivos comerciais de cada projeto.'
        ]
      },
      {
        title: 'Áreas de atuação e método',
        paragraphs: [
          'Entre os temas associados ao seu trabalho estão estruturação de sites e landing pages, otimização para mecanismos de busca, mensuração de conversões, campanhas digitais, CRM, automação e inteligência artificial aplicada a negócios. O objetivo é avaliar qual combinação de serviços atende à necessidade identificada, sem exigir todos os canais ao mesmo tempo.',
          'Em projetos digitais, decisões técnicas devem ser acompanhadas de critérios de mensuração e documentação. Indicadores como consultas orgânicas, contatos recebidos e qualidade do acompanhamento comercial ajudam a distinguir execução de resultado.'
        ]
      },
      {
        title: 'Conteúdo e informações sobre a empresa',
        paragraphs: [
          'Os materiais publicados pela Cout Solutions apresentam explicações sobre serviços, decisões de marketing e ferramentas para análise de indicadores. Esses recursos podem ajudar empresas a compreender melhor os termos e as etapas envolvidas antes de contratar um projeto.',
          'A página institucional detalha a proposta da empresa e a página comercial dedicada a Niterói explica como a atuação em marketing digital pode ser organizada segundo o objetivo do negócio. Não há compromisso de posicionamento garantido no Google ou de retorno financeiro predeterminado.'
        ]
      }
    ],
    links: [
      { label: 'Conheça a Cout Solutions', href: '/sobre-a-cout-solutions' },
      { label: 'Agência de marketing em Niterói', href: '/agencia-de-marketing-em-niteroi' },
      { label: 'Conteúdos de marketing e SEO', href: '/insights' },
      { label: 'Calculadora de funil de vendas', href: '/ferramentas/calculadora-funil-de-vendas' }
    ],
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

  const sectionsHtml = page.sections.map((section, index) => {
    const headingId = `entity-section-${index + 1}`;
    const paragraphs = section.paragraphs
      .map((paragraph) => `<p style="font-size:17px;line-height:1.8;color:#475569;margin:0 0 16px">${escapeHtml(paragraph)}</p>`)
      .join('');
    return `<section aria-labelledby="${headingId}" style="margin-top:40px"><h2 id="${headingId}" style="font-size:28px;line-height:1.3;margin:0 0 18px">${escapeHtml(section.title)}</h2>${paragraphs}</section>`;
  }).join('');
  const relatedHtml = page.links
    .map((link) => `<li style="margin:0 0 8px"><a href="${BASE_URL}${escapeHtml(link.href)}" style="color:#fd3661;font-weight:700;text-decoration:underline">${escapeHtml(link.label)}</a></li>`)
    .join('');
  const staticContent = `<main id="seo-static-content" style="max-width:960px;margin:0 auto;padding:110px 24px 72px;font-family:Inter,Arial,sans-serif;color:#0f172a"><nav aria-label="Navegação estrutural" style="margin:0 0 26px"><a href="${BASE_URL}/" style="color:#475569">Início</a></nav><p style="font-size:13px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#fd3661;margin:0 0 16px">Cout Solutions</p><h1 style="font-size:clamp(34px,6vw,58px);line-height:1.08;margin:0 0 24px">${escapeHtml(page.heading)}</h1><p style="font-size:20px;line-height:1.7;color:#475569;margin:0">${escapeHtml(page.summary)}</p>${sectionsHtml}<nav aria-label="Conheça mais" style="margin-top:42px;border-top:1px solid #e2e8f0;padding-top:24px"><h2 style="font-size:24px;margin:0 0 18px">Conheça mais</h2><ul style="padding-left:22px">${relatedHtml}</ul></nav></main>`;
  html = replaceRequired(html, /<div id="root"><\/div>/s, `<div id="root">${staticContent}</div>`, 'conteúdo estático', page.route);

  if (page.schema) {
    html = html.replace('</head>', `    <script id="seo-static-route-schema" data-route="${page.route}" type="application/ld+json">${JSON.stringify(page.schema).replace(/</g, '\\u003c')}</script>\n  </head>`);
  }

  const outputPath = join(DIST_DIR, page.route, 'index.html');
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, html, 'utf8');
  console.log(`Generated entity HTML: ${outputPath}`);
}
