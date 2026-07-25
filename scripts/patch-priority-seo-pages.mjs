import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const DIST_DIR = 'dist';
const BASE_URL = 'https://www.coutsolutions.com.br';

const niteroiAgencyFaqs = [
  {
    question: 'Uma clínica em Icaraí precisa de uma estratégia diferente de um comércio no Centro?',
    answer: 'Sim. Em Icaraí, o peso da confiança, da especialidade e da apresentação profissional costuma ser maior. No Centro, muitas vezes a decisão passa por localização, conveniência e comparação rápida. O site, o SEO e a campanha precisam refletir essas diferenças.'
  },
  {
    question: 'Como aparecer para buscas como agência de marketing em Niterói?',
    answer: 'O caminho envolve página local bem estruturada, título claro, conteúdo útil, SEO técnico, autoridade, velocidade, dados estruturados e conexão entre site, Google e canais de contato. O objetivo é responder à intenção real de quem procura apoio de marketing na cidade, não apenas repetir termos.'
  },
  {
    question: 'Como o SEO local ajuda empresas da Região Oceânica?',
    answer: 'A Região Oceânica tem buscas muito ligadas a proximidade e deslocamento. Trabalhamos páginas e conteúdos que deixam claro onde a empresa atende, quais serviços oferece e como o cliente pode entrar em contato sem precisar procurar informações em vários lugares.'
  },
  {
    question: 'A Cout Solutions atende negócios de São Francisco, Santa Rosa e Pendotiba?',
    answer: 'Sim. O planejamento pode considerar cada bairro separadamente, principalmente quando o serviço depende de reputação local, indicação, agenda ou atendimento presencial.'
  },
  {
    question: 'Quais serviços costumam fazer mais sentido para empresas de Niterói?',
    answer: 'Para Niterói, normalmente avaliamos site profissional, SEO local, páginas por serviço, tráfego pago, melhoria de conversão e automações de atendimento. A prioridade muda conforme o negócio depende mais de busca no Google, indicação ou relacionamento recorrente.'
  },
  {
    question: 'A estratégia também considera clientes que vêm do Rio ou de São Gonçalo?',
    answer: 'Quando isso é relevante para a empresa, sim. Muitos negócios em Niterói recebem demanda de cidades próximas, então a comunicação precisa explicar área de atendimento, diferenciais e facilidade de contato sem perder foco local.'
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
    description: 'Agência de marketing digital em Niterói para empresas que precisam de SEO local, sites, tráfego pago, automação e IA para gerar contatos qualificados.',
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${BASE_URL}/agencia-de-marketing-em-niteroi#webpage`,
          url: `${BASE_URL}/agencia-de-marketing-em-niteroi`,
          name: 'Agência de Marketing Digital em Niterói | Cout Solutions',
          description: 'Agência de marketing digital em Niterói para empresas que precisam de SEO local, sites, tráfego pago, automação e IA para gerar contatos qualificados.',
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
          description: 'Agência de marketing digital em Niterói para empresas que precisam de SEO local, sites, tráfego pago, automação e IA para gerar contatos qualificados.',
          foundingDate: '2015',
          areaServed: ['Niterói', 'Icaraí', 'Centro de Niterói', 'Santa Rosa', 'São Francisco', 'Região Oceânica', 'Pendotiba', 'Rio de Janeiro'],
          serviceType: ['Agência de marketing em Niterói', 'Agência de marketing digital em Niterói', 'Marketing digital em Niterói', 'SEO local em Niterói', 'Criação de sites em Niterói', 'Tráfego pago', 'Inteligência artificial para empresas'],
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
