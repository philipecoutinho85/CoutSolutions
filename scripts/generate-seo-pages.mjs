import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const DIST_DIR = 'dist';
const BASE_URL = 'https://www.coutsolutions.com.br';

function localAgencyPage(cityName, route, areas = []) {
  const locationLabel = cityName === 'Rio de Janeiro' ? 'no Rio de Janeiro' : `em ${cityName}`;
  return {
    route,
    title: `Agência de Marketing Digital ${locationLabel} | Cout Solutions`,
    description: `Agência de marketing digital ${locationLabel} para empresas que precisam de site, SEO, tráfego pago, automação e inteligência artificial para gerar contatos qualificados.`,
    heading: `Agência de marketing digital ${locationLabel} para transformar presença digital em oportunidades comerciais`,
    summary: `A Cout Solutions estrutura site, SEO local, páginas comerciais, mídia paga e automações para empresas que precisam ser encontradas, transmitir confiança e facilitar o contato de potenciais clientes ${locationLabel}.`,
    serviceName: `Agência de marketing digital ${locationLabel}`,
    schemaType: 'ProfessionalService',
    schemaId: 'professional-service',
    areaServed: [cityName, ...areas],
    serviceType: ['Marketing digital', 'SEO local', 'Criação de sites', 'Tráfego pago', 'Automação com IA'],
    keyPoints: [
      'Diagnóstico da presença digital e da jornada entre busca, página e contato.',
      'Estrutura de SEO local e páginas orientadas por intenção comercial.',
      'Integração entre site, campanhas, mensuração e atendimento.'
    ]
  };
}

function servicePage({ route, title, description, heading, summary, serviceName, serviceType, keyPoints }) {
  return {
    route,
    title,
    description,
    heading,
    summary,
    serviceName,
    schemaType: 'Service',
    schemaId: 'service',
    areaServed: ['Niterói', 'São Gonçalo', 'Maricá', 'Rio de Janeiro', 'Brasil'],
    serviceType,
    keyPoints
  };
}

const commercialPages = [
  {
    ...localAgencyPage('Niterói', '/agencia-de-marketing-em-niteroi', ['Icaraí', 'Centro de Niterói', 'Santa Rosa', 'São Francisco', 'Região Oceânica']),
    title: 'Agência de Marketing Digital em Niterói | Cout Solutions',
    description: 'Agência de marketing digital em Niterói para empresas que precisam de SEO local, sites, tráfego pago, automação e IA para gerar contatos qualificados.'
  },
  servicePage({
    route: '/criacao-de-sites-em-niteroi',
    title: 'Criação de Sites em Niterói | Cout Solutions',
    description: 'Criação de sites em Niterói para empresas que precisam de site profissional, SEO, velocidade, landing pages e estrutura para gerar contatos qualificados.',
    heading: 'Criação de sites em Niterói com SEO, velocidade e estrutura de conversão',
    summary: 'A Cout Solutions desenvolve sites empresariais e landing pages com mensagem clara, experiência mobile, fundamentos técnicos de SEO e caminhos objetivos para contato comercial.',
    serviceName: 'Criação de sites em Niterói',
    serviceType: ['Criação de sites em Niterói', 'Desenvolvimento de sites', 'Landing pages', 'Sites preparados para SEO'],
    keyPoints: ['Arquitetura de informação e mensagem comercial.', 'Experiência responsiva e desempenho no celular.', 'SEO técnico, mensuração e integração com formulários.']
  }),
  servicePage({
    route: '/seo-em-niteroi',
    title: 'SEO em Niterói para Empresas | Cout Solutions',
    description: 'SEO em Niterói para empresas que precisam aparecer no Google, organizar páginas comerciais, fortalecer a busca local e gerar contatos mais qualificados.',
    heading: 'SEO em Niterói para empresas que precisam aparecer quando o cliente já está procurando',
    summary: 'O trabalho reúne diagnóstico técnico, intenção de busca, conteúdo comercial, arquitetura interna e sinais locais para ampliar a presença orgânica de forma mensurável.',
    serviceName: 'SEO em Niterói',
    serviceType: ['SEO em Niterói', 'SEO local', 'Otimização para Google', 'Conteúdo orientado por busca'],
    keyPoints: ['Auditoria técnica e correção de indexação.', 'Mapeamento de consultas com intenção de contratação.', 'Páginas locais, conteúdo e links internos.']
  }),
  servicePage({
    route: '/trafego-pago-em-niteroi',
    title: 'Tráfego Pago em Niterói | Google Ads e Meta Ads',
    description: 'Gestão de tráfego pago em Niterói com Google Ads, Meta Ads, páginas de destino, mensuração e foco em oportunidades comerciais.',
    heading: 'Tráfego pago em Niterói conectado a páginas, dados e atendimento comercial',
    summary: 'Campanhas são planejadas junto com oferta, página de destino e mensuração para reduzir desperdício e identificar quais anúncios geram contatos válidos.',
    serviceName: 'Tráfego pago em Niterói',
    serviceType: ['Google Ads', 'Meta Ads', 'Gestão de tráfego pago', 'Landing pages para campanhas'],
    keyPoints: ['Estrutura de campanhas por intenção e público.', 'Página de destino alinhada ao anúncio.', 'Mensuração de leads confirmados e origem da conversão.']
  }),
  servicePage({
    route: '/servicos/seo',
    title: 'Serviço de SEO e Presença no Google | Cout Solutions',
    description: 'Serviço de SEO técnico, SEO local, conteúdo e páginas comerciais para empresas que precisam ampliar visibilidade orgânica e gerar demanda qualificada.',
    heading: 'SEO técnico, local e comercial para transformar busca em oportunidade',
    summary: 'A estratégia combina rastreamento, indexação, intenção de busca, estrutura de páginas, conteúdo e autoridade para aumentar a presença em consultas relevantes.',
    serviceName: 'Serviço de SEO',
    serviceType: ['SEO técnico', 'SEO local', 'Estratégia de conteúdo', 'Otimização de páginas'],
    keyPoints: ['Auditoria de rastreamento, indexação e desempenho.', 'Estratégia de páginas por serviço, localidade e intenção.', 'Monitoramento no Google Search Console e conversões.']
  }),
  servicePage({
    route: '/servicos/trafego-pago',
    title: 'Gestão de Tráfego Pago e Performance | Cout Solutions',
    description: 'Gestão de Google Ads e Meta Ads com planejamento, páginas de destino, rastreamento e análise de oportunidades comerciais.',
    heading: 'Tráfego pago com estrutura para medir o que realmente gera negócio',
    summary: 'A Cout Solutions conecta campanha, oferta, página e atendimento para que a empresa consiga diferenciar clique, tentativa de contato e lead confirmado.',
    serviceName: 'Gestão de tráfego pago',
    serviceType: ['Google Ads', 'Meta Ads', 'Mídia de performance', 'Otimização de conversão'],
    keyPoints: ['Planejamento de campanhas e segmentação.', 'Landing pages e mensagens coerentes com o anúncio.', 'Eventos de conversão e leitura da qualidade dos leads.']
  }),
  servicePage({
    route: '/servicos/criacao-de-sites',
    title: 'Criação de Sites Profissionais com SEO | Cout Solutions',
    description: 'Serviço de criação de sites profissionais, sites empresariais e landing pages com SEO, velocidade, UX, autoridade de marca e conversão.',
    heading: 'Criação de sites profissionais com SEO, clareza e conversão',
    summary: 'Sites são estruturados para comunicar valor, funcionar bem no celular, serem compreendidos pelos mecanismos de busca e conduzir o visitante ao contato.',
    serviceName: 'Criação de sites profissionais',
    serviceType: ['Criação de sites profissionais', 'Sites empresariais', 'Landing pages comerciais', 'Sites preparados para conversão'],
    keyPoints: ['Design responsivo e hierarquia de mensagem.', 'Fundamentos técnicos de SEO e performance.', 'Formulários, analytics e atribuição de origem.']
  }),
  servicePage({
    route: '/servicos/automacao-com-ia',
    title: 'Automação com Inteligência Artificial para Empresas | Cout Solutions',
    description: 'Automação com IA para atendimento, qualificação de leads, conteúdo, integrações e processos empresariais com objetivo claro e mensuração.',
    heading: 'Automação com inteligência artificial aplicada a processos empresariais',
    summary: 'A Cout Solutions identifica tarefas repetitivas, pontos de espera e fluxos de informação que podem ser organizados com automação e inteligência artificial.',
    serviceName: 'Automação com inteligência artificial',
    serviceType: ['Automação de processos', 'Inteligência artificial para empresas', 'Integrações', 'Qualificação de leads'],
    keyPoints: ['Mapeamento do processo antes da automação.', 'Integração entre ferramentas e dados.', 'Critérios de controle, revisão humana e mensuração.']
  }),
  servicePage({
    route: '/servicos/aplicativos-mobile',
    title: 'Desenvolvimento de Aplicativos Mobile | Cout Solutions',
    description: 'Desenvolvimento de aplicativos mobile para empresas que precisam digitalizar jornadas, criar novos canais e integrar serviços e dados.',
    heading: 'Aplicativos mobile conectados ao objetivo do negócio',
    summary: 'O desenvolvimento começa pela necessidade do usuário, fluxo principal, integrações e critérios de sucesso antes da escolha da tecnologia.',
    serviceName: 'Desenvolvimento de aplicativos mobile',
    serviceType: ['Aplicativos mobile', 'Produtos digitais', 'Integrações', 'Experiência do usuário'],
    keyPoints: ['Definição de escopo e jornada principal.', 'Interface responsiva e arquitetura do produto.', 'Integrações, testes e evolução por etapas.']
  }),
  servicePage({
    route: '/servicos/solucoes-em-nuvem',
    title: 'Soluções em Nuvem para Empresas | Cout Solutions',
    description: 'Soluções em nuvem, integrações e arquitetura digital para empresas que precisam de disponibilidade, segurança e capacidade de evolução.',
    heading: 'Soluções em nuvem para sustentar operações e produtos digitais',
    summary: 'A arquitetura é definida conforme volume, integrações, criticidade, segurança e necessidade de crescimento, evitando complexidade sem propósito.',
    serviceName: 'Soluções em nuvem',
    serviceType: ['Cloud computing', 'Arquitetura em nuvem', 'Integrações', 'Infraestrutura digital'],
    keyPoints: ['Diagnóstico de requisitos e riscos.', 'Arquitetura proporcional à operação.', 'Monitoramento, segurança e continuidade.']
  }),
  servicePage({
    route: '/marketing-para-advogados',
    title: 'Marketing para Advogados | Estratégia e Growth | Cout Solutions',
    description: 'Marketing para advogados e escritórios com estratégia, site, SEO, tráfego, dados e automação, respeitando os limites éticos da publicidade jurídica.',
    heading: 'Marketing para advogados com estratégia, tecnologia e presença digital',
    summary: 'A Cout Solutions conecta posicionamento, site, SEO, mídia, dados, CRM e automação para escritórios que querem transformar competência jurídica em uma presença digital mais clara, confiável e mensurável.',
    serviceName: 'Marketing para advogados',
    serviceType: ['Marketing para advogados', 'Marketing jurídico', 'SEO para advogados', 'Criação de sites para advogados', 'Tráfego pago para advogados', 'Automação para escritórios de advocacia'],
    keyPoints: ['Diagnóstico antes da escolha de canais.', 'Experiência digital compatível com a reputação do escritório.', 'Integração entre marketing, tecnologia, dados e atendimento.', 'Estratégia construída considerando os limites éticos da publicidade na advocacia.']
  }),
  localAgencyPage('São Gonçalo', '/agencia-de-marketing-em-sao-goncalo', ['Centro de São Gonçalo', 'Alcântara']),
  localAgencyPage('Maricá', '/agencia-de-marketing-em-marica', ['Centro de Maricá', 'Itaipuaçu', 'Inoã']),
  localAgencyPage('Rio de Janeiro', '/agencia-de-marketing-no-rio-de-janeiro', ['Centro', 'Zona Sul', 'Barra da Tijuca']),
  localAgencyPage('Petrópolis', '/agencia-de-marketing-em-petropolis', ['Centro de Petrópolis', 'Itaipava']),
  localAgencyPage('Teresópolis', '/agencia-de-marketing-em-teresopolis', ['Centro de Teresópolis', 'Várzea']),
  servicePage({
    route: '/nichos/marketing-para-clinicas',
    title: 'Marketing Digital para Clínicas | Cout Solutions',
    description: 'Marketing digital para clínicas com site, SEO local, páginas de serviços, mídia paga, automação e mensuração da geração de contatos.',
    heading: 'Marketing digital para clínicas com foco em presença, confiança e contato',
    summary: 'A estrutura digital organiza especialidades, páginas, busca local, campanhas e atendimento sem substituir as obrigações éticas e regulatórias de cada profissão.',
    serviceName: 'Marketing digital para clínicas',
    serviceType: ['Marketing para clínicas', 'SEO local para clínicas', 'Criação de sites para clínicas', 'Tráfego pago'],
    keyPoints: ['Páginas claras para serviços e especialidades.', 'Presença local e experiência mobile.', 'Mensuração de origem e qualidade dos contatos.']
  })
];

const utilityPages = [
  {
    route: '/insights',
    title: 'Insights sobre Marketing, SEO e Inteligência Artificial | Cout Solutions',
    description: 'Análises da Cout Solutions sobre marketing digital, SEO, tecnologia, inteligência artificial, posicionamento e crescimento empresarial.',
    heading: 'Insights sobre marketing, SEO, tecnologia e inteligência artificial',
    summary: 'Conteúdos para empresas que precisam interpretar mudanças de mercado e tomar decisões digitais com mais clareza.',
    pageType: 'CollectionPage',
    keyPoints: ['SEO e presença em mecanismos de busca.', 'Marketing, posicionamento e geração de demanda.', 'Inteligência artificial e automação aplicada.']
  },
  {
    route: '/privacy',
    title: 'Política de Privacidade | Cout Solutions',
    description: 'Política de privacidade da Cout Solutions e informações sobre tratamento de dados pessoais.',
    heading: 'Política de Privacidade',
    summary: 'Informações institucionais sobre tratamento de dados pessoais no site da Cout Solutions.',
    noindex: true
  },
  {
    route: '/terms',
    title: 'Termos de Uso | Cout Solutions',
    description: 'Termos de uso do site da Cout Solutions.',
    heading: 'Termos de Uso',
    summary: 'Condições aplicáveis à navegação e ao uso do site da Cout Solutions.',
    noindex: true
  },
  {
    route: '/cookies',
    title: 'Política de Cookies | Cout Solutions',
    description: 'Política de cookies e preferências de medição do site da Cout Solutions.',
    heading: 'Política de Cookies',
    summary: 'Informações sobre cookies, consentimento e tecnologias de medição utilizadas no site.',
    noindex: true
  },
  {
    route: '/search',
    title: 'Busca no Site | Cout Solutions',
    description: 'Busca interna de conteúdos e serviços da Cout Solutions.',
    heading: 'Busca no site',
    summary: 'Use a busca para localizar serviços e conteúdos publicados pela Cout Solutions.',
    noindex: true
  }
];

const pages = [...commercialPages, ...utilityPages];

function replaceTag(html, pattern, replacement) {
  if (!pattern.test(html)) return html;
  return html.replace(pattern, replacement);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function escapeJson(value) {
  return value.replace(/</g, '\\u003c');
}

function buildFaqs(page) {
  if (!page.serviceName) return [];
  return [
    {
      question: `Como funciona o serviço de ${page.serviceName}?`,
      answer: `O trabalho começa pelo diagnóstico do objetivo, da presença atual e dos pontos que impedem a empresa de ser encontrada ou converter visitas em contatos. A execução é definida conforme prioridade, dados disponíveis e capacidade de atendimento.`
    },
    {
      question: `Quais resultados devem ser acompanhados?`,
      answer: 'Visibilidade, consultas relevantes, acessos às páginas comerciais, cliques em chamadas para contato, leads confirmados e origem das oportunidades devem ser acompanhados em conjunto.'
    },
    {
      question: 'Como solicitar uma análise inicial?',
      answer: 'O formulário de diagnóstico do site registra o serviço de interesse, a página de origem e os dados necessários para que a equipe entenda o contexto antes do contato.'
    }
  ];
}

function buildJsonLd(page, canonicalUrl) {
  const graph = [
    {
      '@type': page.pageType || 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: page.title,
      description: page.description,
      inLanguage: 'pt-BR',
      isPartOf: { '@id': `${BASE_URL}/#website` },
      breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
      ...(page.serviceName ? { mainEntity: { '@id': `${canonicalUrl}#${page.schemaId}` } } : {})
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Cout Solutions', item: `${BASE_URL}/` },
        { '@type': 'ListItem', position: 2, name: page.heading, item: canonicalUrl }
      ]
    }
  ];

  if (page.serviceName) {
    graph.push({
      '@type': page.schemaType,
      '@id': `${canonicalUrl}#${page.schemaId}`,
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

    const faqs = buildFaqs(page);
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer }
      }))
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

function renderStaticContent(page) {
  const points = page.keyPoints || [];
  const faqs = buildFaqs(page);
  const regionalLinkHtml = page.route === '/servicos/criacao-de-sites'
    ? '<p style="margin-top:26px;line-height:1.8">Para empresas da região, conheça nossa <a href="/criacao-de-sites-em-niteroi" style="color:#9f1239;font-weight:700">criação de sites em Niterói</a>.</p>'
    : '';
  const cta = page.noindex ? '' : '<p style="margin-top:32px"><a href="/#contact" style="display:inline-block;background:#fd3661;color:#fff;text-decoration:none;font-weight:800;padding:14px 22px;border-radius:10px">Solicitar diagnóstico</a></p>';
  const pointsHtml = points.length
    ? `<section style="margin-top:40px"><h2 style="font-size:28px;line-height:1.2;margin:0 0 18px">O que esta página apresenta</h2><ul style="padding-left:22px;line-height:1.8">${points.map((point) => `<li>${escapeHtml(point)}</li>`).join('')}</ul></section>`
    : '';
  const faqHtml = faqs.length
    ? `<section style="margin-top:40px"><h2 style="font-size:28px;line-height:1.2;margin:0 0 18px">Perguntas frequentes</h2>${faqs.map((faq) => `<article style="margin:0 0 22px"><h3 style="font-size:19px;margin:0 0 8px">${escapeHtml(faq.question)}</h3><p style="margin:0;color:#475569;line-height:1.75">${escapeHtml(faq.answer)}</p></article>`).join('')}</section>`
    : '';

  return `<main id="seo-static-content" style="max-width:960px;margin:0 auto;padding:110px 24px 72px;font-family:Inter,Arial,sans-serif;color:#0f172a"><p style="font-size:13px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#fd3661;margin:0 0 16px">Cout Solutions</p><h1 style="font-size:clamp(34px,6vw,58px);line-height:1.08;margin:0 0 24px">${escapeHtml(page.heading)}</h1><p style="font-size:20px;line-height:1.7;color:#475569;margin:0">${escapeHtml(page.summary)}</p>${cta}${pointsHtml}${regionalLinkHtml}${faqHtml}</main>`;
}

function buildRouteHtml(baseHtml, page) {
  const canonicalUrl = `${BASE_URL}${page.route}`;
  const robots = page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  const jsonLd = buildJsonLd(page, canonicalUrl);

  let html = baseHtml;
  html = replaceTag(html, /<title>.*?<\/title>/s, `<title>${escapeHtml(page.title)}</title>`);
  html = replaceTag(html, /<meta name="description" content=".*?"\s*\/>/s, `<meta name="description" content="${escapeHtml(page.description)}" />`);
  html = replaceTag(html, /<meta name="robots" content=".*?"\s*\/>/s, `<meta name="robots" content="${robots}" />`);
  html = replaceTag(html, /<link rel="canonical" href=".*?"\s*\/>/s, `<link rel="canonical" href="${canonicalUrl}" />`);
  html = replaceTag(html, /<meta property="og:title" content=".*?"\s*\/>/s, `<meta property="og:title" content="${escapeHtml(page.title)}" />`);
  html = replaceTag(html, /<meta property="og:description" content=".*?"\s*\/>/s, `<meta property="og:description" content="${escapeHtml(page.description)}" />`);
  html = replaceTag(html, /<meta property="og:url" content=".*?"\s*\/>/s, `<meta property="og:url" content="${canonicalUrl}" />`);
  html = replaceTag(html, /<meta name="twitter:title" content=".*?"\s*\/>/s, `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`);
  html = replaceTag(html, /<meta name="twitter:description" content=".*?"\s*\/>/s, `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`);
  html = replaceTag(html, /<div id="root"><\/div>/s, `<div id="root">${renderStaticContent(page)}</div>`);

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
