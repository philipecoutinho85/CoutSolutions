import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const DIST_DIR = 'dist';
const BASE_URL = 'https://www.coutsolutions.com.br';

const niteroiAgencyFaqs = [
  {
    question: 'O que uma agência de marketing digital em Niterói deve entregar?',
    answer: 'Mais do que uma lista de canais, a agência deve entregar diagnóstico, prioridades, plano de execução, responsáveis, critérios de mensuração e revisões periódicas. Site, SEO, tráfego pago ou automação só fazem sentido quando estão ligados a um problema concreto do negócio.'
  },
  {
    question: 'A Cout Solutions trabalha apenas com empresas de Niterói?',
    answer: 'Não. A Cout Solutions tem origem em Niterói e atende empresas de outras regiões de forma digital. Esta página existe para empresas que procuram uma atuação conectada ao mercado de Niterói e à intenção de busca local.'
  },
  {
    question: 'SEO, tráfego pago e criação de sites precisam ser contratados juntos?',
    answer: 'Não. A prioridade depende do diagnóstico. Uma empresa pode precisar primeiro corrigir o site, outra pode ter uma boa página e precisar ampliar a demanda, e outra pode já receber contatos, mas não conseguir medir a origem ou a qualidade deles.'
  },
  {
    question: 'Quanto tempo leva para perceber resultado em marketing digital?',
    answer: 'Não existe prazo universal ou resultado garantido. Tráfego pago pode gerar dados rapidamente, enquanto SEO costuma exigir um período maior de construção e consolidação. O acompanhamento deve considerar o ponto de partida, a concorrência, o volume de dados e a capacidade comercial da empresa.'
  },
  {
    question: 'A Cout Solutions trabalha apenas com gestão de redes sociais?',
    answer: 'Não. A atuação é voltada à estrutura digital que sustenta aquisição e conversão, como estratégia, sites, SEO, mídia paga, mensuração e automação. Conteúdo pode fazer parte do projeto quando existe uma função clara na jornada, mas a empresa não é posicionada como um pacote de postagens.'
  },
  {
    question: 'Como a Cout Solutions mede se a estratégia está funcionando?',
    answer: 'A mensuração depende do projeto, mas pode combinar Google Search Console, GA4, plataformas de mídia, eventos no site, formulários, UTMs e registros do processo comercial. O objetivo é diferenciar visibilidade e interação de contatos realmente confirmados.'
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
    route: '/agencia-de-marketing-em-niteroi',
    previousTitle: 'Agência de Marketing Digital em Niterói | Cout Solutions',
    title: 'Agência de Marketing Digital em Niterói | Cout Solutions',
    previousDescription: 'Agência de marketing digital em Niterói para empresas que precisam de SEO local, sites, tráfego pago, automação e IA para gerar contatos qualificados.',
    description: 'Agência de marketing digital em Niterói desde 2015. Estratégia, SEO local, sites, tráfego pago e mensuração para gerar oportunidades comerciais.',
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
          name: 'Agência de Marketing Digital em Niterói | Cout Solutions',
          description: 'Agência de marketing digital em Niterói desde 2015. Estratégia, SEO local, sites, tráfego pago e mensuração para gerar oportunidades comerciais.',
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
          name: 'Agência de Marketing Digital em Niterói',
          url: `${BASE_URL}/agencia-de-marketing-em-niteroi`,
          description: 'Agência de marketing digital em Niterói desde 2015. Estratégia, SEO local, sites, tráfego pago e mensuração para gerar oportunidades comerciais.',
          foundingDate: '2015',
          areaServed: ['Niterói', 'Icaraí', 'Centro de Niterói', 'Santa Rosa', 'São Francisco', 'Região Oceânica', 'Pendotiba', 'Rio de Janeiro'],
          serviceType: ['Agência de marketing em Niterói', 'Agência de marketing digital em Niterói', 'Marketing digital em Niterói', 'SEO local em Niterói', 'Criação de sites em Niterói', 'Gestão de tráfego pago', 'Automação e mensuração digital'],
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
