import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { agencySeo } from '../src/data/marketingNiteroiSeoContent.js';

const DIST_DIR = 'dist';
const BASE_URL = 'https://www.coutsolutions.com.br';

const niteroiAgencyFaqs = agencySeo.faqs;

const seoNiteroiFaqs = [
  {
    question: 'SEO em Niterói funciona para empresas locais?',
    answer: 'Sim. SEO local funciona quando a empresa possui páginas específicas, conteúdo útil, estrutura técnica correta, boa experiência mobile, links internos e consistência na presença digital. O objetivo é aparecer para pessoas que já pesquisam soluções na região.'
  },
  {
    question: 'O que avaliar ao contratar uma agência de SEO em Niterói?',
    answer: 'Avalie se a empresa começa por diagnóstico, separa as intenções de busca, trabalha SEO técnico e conteúdo, mede resultados pelo Search Console e mantém transparência sobre dados e prioridades. Promessas de posição garantida ou prazo fixo para chegar ao topo não são um critério confiável de contratação.'
  },
  {
    question: 'Quanto tempo leva para ranquear no Google?',
    answer: 'Não existe prazo garantido. Em buscas locais menos competitivas, sinais iniciais podem surgir em semanas. Resultados consistentes costumam depender de conteúdo, autoridade, indexação, concorrência e otimizações contínuas.'
  },
  {
    question: 'SEO substitui anúncios pagos?',
    answer: 'Não obrigatoriamente. SEO constrói presença orgânica e autoridade no médio prazo. Tráfego pago acelera aquisição enquanto o SEO amadurece. A melhor estratégia geralmente combina os dois canais.'
  },
  {
    question: 'A Cout Solutions faz SEO técnico e conteúdo?',
    answer: 'Sim. A atuação envolve auditoria técnica, estrutura de páginas, conteúdo estratégico, SEO local, linkagem interna, dados estruturados e acompanhamento pelo Google Search Console.'
  }
];

const priorityPages = [
  {
    route: '/criacao-de-sites-em-niteroi',
    previousTitle: 'Criação de Sites em Niterói | Cout Solutions',
    title: 'Criação de Sites em Niterói para Empresas | Cout Solutions',
    previousDescription: 'Criação de sites em Niterói para empresas que precisam de site profissional, SEO, velocidade, landing pages e estrutura para gerar contatos qualificados.',
    description: 'Criação de sites em Niterói com SEO, experiência mobile, copy e mensuração para empresas que querem transformar visitas em contatos qualificados.'
  },
  {
    route: '/servicos/criacao-de-sites',
    previousTitle: 'Criação de Sites Profissionais com SEO | Cout Solutions',
    title: 'Criação de Sites Profissionais e Landing Pages | Cout Solutions',
    previousDescription: 'Serviço de criação de sites profissionais, sites empresariais e landing pages com SEO, velocidade, UX, autoridade de marca e conversão.',
    description: 'Sites profissionais e landing pages para empresas, com arquitetura comercial, SEO técnico, experiência mobile, formulários e mensuração de conversões.'
  },
  {
    route: '/seo-em-niteroi',
    previousTitle: 'SEO em Niterói | Apareça no Google e Gere Leads Qualificados',
    title: 'SEO em Niterói | Apareça no Google e Gere Leads Qualificados',
    previousDescription: 'SEO em Niterói para empresas que querem aparecer no Google, corrigir problemas técnicos, fortalecer presença digital e gerar oportunidades qualificadas.',
    description: 'SEO em Niterói para empresas que querem aparecer no Google, corrigir problemas técnicos, fortalecer presença digital e gerar oportunidades qualificadas.',
    bodyReplacements: [
      [
        'Como estruturamos SEO para empresas em Niterói',
        'Como uma agência de SEO em Niterói estrutura aquisição orgânica'
      ],
      [
        'Pesquisa de intenção local: mapeamento de termos comerciais e consultas relacionadas aos serviços da empresa.',
        'Pesquisa de intenção local: mapeamento de termos de contratação, dúvidas e consultas relacionadas aos serviços da empresa, separando cada intenção para evitar sobreposição entre páginas.'
      ]
    ],
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': `${BASE_URL}/seo-em-niteroi#service`,
          name: 'SEO em Niterói',
          url: `${BASE_URL}/seo-em-niteroi`,
          description: 'SEO em Niterói para empresas que querem aparecer no Google, corrigir problemas técnicos, fortalecer presença digital e gerar oportunidades qualificadas.',
          serviceType: ['SEO em Niterói', 'Agência de SEO em Niterói', 'Consultoria de SEO em Niterói', 'SEO local', 'SEO técnico'],
          areaServed: ['Niterói', 'Icaraí', 'Centro de Niterói', 'Santa Rosa', 'São Francisco', 'Região Oceânica', 'Pendotiba', 'Rio de Janeiro'],
          provider: {
            '@id': `${BASE_URL}/#organization`,
            '@type': 'Organization',
            name: 'Cout Solutions',
            url: `${BASE_URL}/`
          }
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${BASE_URL}/seo-em-niteroi#breadcrumb`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'SEO em Niterói', item: `${BASE_URL}/seo-em-niteroi` }
          ]
        },
        {
          '@type': 'FAQPage',
          '@id': `${BASE_URL}/seo-em-niteroi#faq`,
          mainEntity: seoNiteroiFaqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer }
          }))
        }
      ]
    }
  },
  {
    route: '/agencia-de-marketing-em-niteroi',
    previousTitle: 'Agência de Marketing Digital em Niterói | Cout Solutions',
    title: agencySeo.title,
    previousDescription: 'Agência de marketing digital em Niterói para empresas que precisam de SEO local, sites, tráfego pago, automação e IA para gerar contatos qualificados.',
    description: agencySeo.description,
    bodyReplacements: [
      [
        'Agência de marketing digital em Niterói para transformar presença digital em oportunidades comerciais',
        'Agência de marketing digital em Niterói para transformar presença em oportunidades comerciais'
      ],
      [
        'A Cout Solutions estrutura site, SEO local, páginas comerciais, mídia paga e automações para empresas que precisam ser encontradas, transmitir confiança e facilitar o contato de potenciais clientes em Niterói.',
        'A Cout Solutions atua desde 2015 e integra estratégia, SEO local, sites, tráfego pago e mensuração para empresas que precisam organizar aquisição digital e transformar presença em oportunidades comerciais em Niterói.'
      ],
      [
        'Diagnóstico da presença digital e da jornada entre busca, página e contato.',
        'Diagnóstico do negócio, da presença digital e da jornada entre descoberta, página e contato.'
      ],
      [
        'Estrutura de SEO local e páginas orientadas por intenção comercial.',
        'SEO local, conteúdo e páginas comerciais alinhados à intenção de quem procura serviços em Niterói.'
      ],
      [
        'Integração entre site, campanhas, mensuração e atendimento.',
        'Integração entre site, campanhas, mensuração e processo comercial, com prioridades definidas antes da execução.'
      ]
    ],
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${BASE_URL}/agencia-de-marketing-em-niteroi#webpage`,
          url: `${BASE_URL}/agencia-de-marketing-em-niteroi`,
          name: agencySeo.title,
          description: agencySeo.description,
          inLanguage: 'pt-BR',
          isPartOf: { '@id': `${BASE_URL}/#website` },
          breadcrumb: { '@id': `${BASE_URL}/agencia-de-marketing-em-niteroi#breadcrumb` },
          mainEntity: { '@id': `${BASE_URL}/agencia-de-marketing-em-niteroi#professional-service` }
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${BASE_URL}/agencia-de-marketing-em-niteroi#breadcrumb`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Agência de Marketing em Niterói', item: `${BASE_URL}/agencia-de-marketing-em-niteroi` }
          ]
        },
        {
          '@type': 'ProfessionalService',
          '@id': `${BASE_URL}/agencia-de-marketing-em-niteroi#professional-service`,
          name: 'Cout Solutions — Agência de Marketing em Niterói',
          url: `${BASE_URL}/agencia-de-marketing-em-niteroi`,
          description: agencySeo.description,
          foundingDate: '2015',
          areaServed: agencySeo.areaServed,
          address: agencySeo.address,
          serviceType: agencySeo.serviceTypes,
          provider: {
            '@id': `${BASE_URL}/#organization`,
            '@type': 'Organization',
            name: 'Cout Solutions',
            url: `${BASE_URL}/`
          }
        },
        {
          '@type': 'FAQPage',
          '@id': `${BASE_URL}/agencia-de-marketing-em-niteroi#faq`,
          mainEntity: niteroiAgencyFaqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer }
          }))
        }
      ]
    }
  }
];

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeJson(value) {
  return value.replace(/</g, '\\u003c');
}

function replaceRequired(html, pattern, replacement, label, route) {
  if (!pattern.test(html)) {
    throw new Error(`Não foi possível atualizar ${label} em ${route}.`);
  }

  return html.replace(pattern, replacement);
}

for (const page of priorityPages) {
  const outputPath = join(DIST_DIR, page.route, 'index.html');
  let html = await readFile(outputPath, 'utf8');
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);

  html = replaceRequired(html, /<title>.*?<\/title>/s, `<title>${title}</title>`, 'title', page.route);
  html = replaceRequired(html, /<meta name="description" content=".*?"\s*\/>/s, `<meta name="description" content="${description}" />`, 'description', page.route);
  html = replaceRequired(html, /<meta property="og:title" content=".*?"\s*\/>/s, `<meta property="og:title" content="${title}" />`, 'og:title', page.route);
  html = replaceRequired(html, /<meta property="og:description" content=".*?"\s*\/>/s, `<meta property="og:description" content="${description}" />`, 'og:description', page.route);
  html = replaceRequired(html, /<meta name="twitter:title" content=".*?"\s*\/>/s, `<meta name="twitter:title" content="${title}" />`, 'twitter:title', page.route);
  html = replaceRequired(html, /<meta name="twitter:description" content=".*?"\s*\/>/s, `<meta name="twitter:description" content="${description}" />`, 'twitter:description', page.route);

  html = html.split(page.previousTitle).join(page.title);
  html = html.split(page.previousDescription).join(page.description);

  if (page.bodyReplacements) {
    for (const [previousText, nextText] of page.bodyReplacements) {
      if (!html.includes(previousText)) {
        throw new Error(`Não foi possível atualizar conteúdo estático em ${page.route}: ${previousText}`);
      }
      html = html.split(previousText).join(nextText);
    }
  }

  if (page.structuredData) {
    const schema = escapeJson(JSON.stringify(page.structuredData));
    html = replaceRequired(
      html,
      /<script id="seo-static-route-schema"(?: data-route=".*?")? type="application\/ld\+json">.*?<\/script>/s,
      `<script id="seo-static-route-schema" data-route="${page.route}" type="application/ld+json">${schema}</script>`,
      'schema estruturado',
      page.route
    );
  } else {
    html = replaceRequired(
      html,
      /<script id="seo-static-route-schema" type="application\/ld\+json">/s,
      `<script id="seo-static-route-schema" data-route="${page.route}" type="application/ld+json">`,
      'identificação da rota no schema',
      page.route
    );
  }

  await writeFile(outputPath, html, 'utf8');
  console.log(`Patched priority SEO metadata and schema: ${outputPath}`);
}
