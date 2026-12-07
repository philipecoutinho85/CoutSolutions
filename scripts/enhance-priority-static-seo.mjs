import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const DIST_DIR = 'dist';
const BASE_URL = 'https://www.coutsolutions.com.br';

const pages = [
  {
    route: '/criacao-de-sites-em-niteroi',
    title: 'Criação de Sites em Niterói para Empresas | Cout Solutions',
    description: 'Criação de sites em Niterói com SEO, experiência mobile, copy e mensuração para empresas que querem transformar visitas em contatos qualificados.',
    label: 'Criação de sites em Niterói',
    heading: 'Criação de Sites em Niterói para empresas que precisam de presença digital, SEO e geração de leads',
    summary: 'A Cout Solutions desenvolve sites profissionais e landing pages para empresas de Niterói que desejam apresentar seus serviços com clareza, oferecer uma experiência moderna no celular e facilitar o contato com potenciais clientes. Cada projeto considera SEO, desempenho, formulários e mensuração, conforme as necessidades do negócio.',
    serviceName: 'Criação de sites em Niterói',
    serviceType: ['Criação de sites em Niterói', 'Sites institucionais profissionais', 'Landing pages comerciais', 'SEO técnico para sites', 'Copy e posicionamento', 'UX e experiência mobile', 'Mensuração e conversão digital'],
    areaServed: ['Niterói', 'Icaraí', 'Centro de Niterói', 'Santa Rosa', 'São Francisco', 'Região Oceânica', 'Pendotiba', 'Rio de Janeiro', 'Brasil'],
    cta: 'Solicitar orçamento para o meu site',
    sections: [
      {
        title: 'Um site bonito não basta. Ele precisa gerar confiança, busca e conversão.',
        paragraphs: [
          'Em Niterói, muitos clientes pesquisam antes de entrar em contato. Eles avaliam o site, comparam a clareza da oferta, observam se a empresa parece confiável e decidem rapidamente se vale iniciar uma conversa. Por isso, a criação de sites precisa unir design, estratégia, SEO, copy e experiência mobile.',
          'A Cout Solutions constrói sites pensando em presença digital completa: páginas comerciais, conteúdo, rastreamento, CTAs, performance e estrutura para futuras campanhas de tráfego pago e crescimento orgânico.'
        ]
      },
      {
        title: 'Criação de sites profissionais com estratégia, SEO e clareza comercial',
        paragraphs: ['Cada projeto é pensado para apresentar melhor a empresa, reduzir dúvidas do visitante e criar uma base digital preparada para aquisição.'],
        bullets: [
          'Sites institucionais profissionais para organizar a apresentação da empresa e reforçar credibilidade.',
          'Landing pages comerciais para campanhas, serviços específicos, captação de leads e validação de ofertas.',
          'Estrutura preparada para SEO com title, description, headings, canonical, sitemap, performance, linkagem interna e conteúdo alinhado à intenção de busca.',
          'Copy e posicionamento para explicar com clareza o que a empresa faz, para quem faz e por que merece confiança.',
          'Performance e experiência mobile para reduzir atrito em celular e desktop.',
          'Analytics, eventos e integrações para transformar o site em um ativo comercial mensurável.'
        ]
      },
      {
        title: 'Como funciona a criação de um site profissional',
        paragraphs: ['As etapas de desenvolvimento são ajustadas ao escopo e às necessidades de cada empresa.'],
        bullets: [
          'Diagnóstico: identificação dos objetivos, público e necessidades do site.',
          'Planejamento: definição da estrutura, páginas, conteúdo e jornada do usuário.',
          'Desenvolvimento: experiência responsiva, funcionalidades e fundamentos técnicos de SEO.',
          'Publicação: testes de navegação, caminhos de contato e mensuração conforme o projeto.'
        ]
      },
      {
        title: 'Landing page ou site institucional para minha empresa?',
        paragraphs: ['Se você vende um serviço e quer receber pedidos de orçamento para ele, uma landing page reúne a oferta, as dúvidas e o formulário em uma página. Se seus clientes pesquisam serviços diferentes, um site institucional permite dedicar uma página a cada um e mostrar trabalhos relacionados.']
      },
      {
        title: 'Quanto custa criar um site e o que define o prazo?',
        paragraphs: ['Para preparar a proposta, avaliamos quantas páginas serão criadas, quem fornece textos e fotos, se há conteúdo a migrar e quais integrações o formulário exige. Para receber uma estimativa de investimento e prazo, informe os serviços que quer divulgar, a data desejada e, se já tiver site, o endereço atual.']
      },
      {
        title: 'Estudo de interface da Cout Lab',
        paragraphs: ['Cout Lab · Estudo conceitual automotivo. A imagem de abertura apresenta o veículo antes da comparação de versões.'],
        image: '/images/case-automotive-original.png'
      }
    ],
    links: [
      ['/seo-em-niteroi', 'SEO em Niterói'],
      ['/trafego-pago-em-niteroi', 'Tráfego pago em Niterói'],
      ['/agencia-de-marketing-em-niteroi', 'Agência de marketing digital em Niterói'],
      ['/servicos/criacao-de-sites', 'Criação de sites profissionais'],
      ['/insights/site-institucional-ou-landing-page', 'Site institucional ou landing page'],
      ['/insights/como-medir-site-gera-oportunidades', 'Como medir se o site gera oportunidades']
    ],
    faqs: [
      ['O que está incluído na criação de um site profissional?', 'O escopo é definido conforme o objetivo de cada empresa. O projeto pode contemplar planejamento da estrutura, design responsivo, organização de conteúdo, fundamentos técnicos de SEO, formulários, mensuração e integrações. As funcionalidades são definidas após a análise das necessidades do negócio.'],
      ['Vale a pena investir em um site profissional?', 'Sim. Um site profissional fortalece credibilidade, melhora a apresentação da empresa, ajuda o cliente a entender os serviços e cria uma base para SEO, campanhas de tráfego pago e captação de oportunidades.'],
      ['A Cout Solutions cria landing pages em Niterói?', 'Sim. A Cout Solutions desenvolve landing pages para campanhas, serviços específicos, lançamentos, captação de leads e validação de ofertas, sempre com foco em clareza, conversão e mensuração.'],
      ['O site pode ajudar minha empresa a aparecer no Google?', 'Um site com boa estrutura técnica e conteúdo relevante pode melhorar as condições para ser encontrado nas buscas. No entanto, o posicionamento depende também da concorrência, da qualidade do conteúdo e da autoridade do domínio. Nenhuma posição é garantida.'],
      ['Minha empresa precisa de site se já usa Instagram?', 'Sim. Redes sociais ajudam na visibilidade, mas o site é o ativo próprio da empresa. Ele fortalece autoridade, aparece no Google, organiza informações e reduz dependência de plataformas externas.'],
      ['A Cout Solutions é uma empresa de criação de sites em Niterói?', 'Sim. A Cout Solutions nasceu em Niterói e desenvolve sites profissionais para empresas que precisam melhorar presença digital, clareza comercial, SEO, experiência mobile, mensuração e geração de oportunidades qualificadas.'],
      ['A Cout Solutions atende apenas Niterói?', 'Não. A Cout Solutions atende empresas de Niterói, Rio de Janeiro e outras regiões. Esta página é focada na intenção de busca de empresas que procuram criação de sites em Niterói.']
    ]
  },
  {
    route: '/seo-em-niteroi',
    title: 'SEO em Niterói | Apareça no Google e Gere Leads Qualificados',
    description: 'SEO em Niterói para empresas que querem aparecer no Google, corrigir problemas técnicos, fortalecer presença digital e gerar oportunidades qualificadas.',
    label: 'SEO local em Niterói',
    heading: 'SEO em Niterói para empresas que querem aparecer no Google e gerar oportunidades orgânicas',
    summary: 'A Cout Solutions estrutura SEO técnico, conteúdo, páginas locais, dados e arquitetura de links para transformar seu site em um canal real de aquisição para buscas feitas em Niterói e região.',
    serviceName: 'SEO em Niterói',
    serviceType: ['SEO em Niterói', 'SEO local', 'SEO técnico', 'Arquitetura de páginas', 'Conteúdo estratégico', 'Google Search Console', 'Otimização de CTR e indexação'],
    areaServed: ['Niterói', 'Icaraí', 'Centro de Niterói', 'Santa Rosa', 'São Francisco', 'Região Oceânica', 'Pendotiba', 'Rio de Janeiro', 'Brasil'],
    cta: 'Solicitar diagnóstico SEO',
    sections: [
      {
        title: 'Estar no Google não basta. Sua empresa precisa aparecer para as buscas certas.',
        paragraphs: [
          'Empresas de Niterói competem por atenção em um mercado local cada vez mais digital. Quando um cliente pesquisa por uma solução, ele compara sites, autoridade, clareza, reputação e velocidade antes de entrar em contato.',
          'O SEO local organiza essa presença para capturar demanda qualificada e transformar o site em um ativo de aquisição orgânica, não apenas uma vitrine institucional.'
        ],
        bullets: [
          'Aparecer para buscas locais com intenção comercial em Niterói.',
          'Organizar páginas, conteúdos e estrutura técnica para o Google entender os serviços.',
          'Reduzir dependência exclusiva de tráfego pago no médio prazo.',
          'Acompanhar a evolução por consultas, páginas, cliques, impressões e leads.'
        ]
      },
      {
        title: 'Como estruturamos SEO para empresas em Niterói',
        bullets: [
          'Diagnóstico técnico: indexação, canonical, sitemap, robots, headings, performance, links internos e barreiras de rastreamento.',
          'Pesquisa de intenção local: mapeamento de termos comerciais e consultas relacionadas aos serviços da empresa.',
          'Arquitetura de páginas: organização de páginas comerciais, páginas locais, artigos de apoio e links internos para criar relevância temática.',
          'Otimização contínua: acompanhamento de Search Console, consultas, impressões, CTR, páginas indexadas e oportunidades de melhoria.'
        ]
      },
      {
        title: 'SEO técnico, conteúdo estratégico e mensuração',
        paragraphs: ['A estratégia combina correções técnicas, conteúdo orientado por intenção e leitura de dados. Nenhuma dessas frentes, isoladamente, substitui a necessidade de uma arquitetura coerente.'],
        bullets: [
          'SEO técnico para rastreamento, indexação, canonical, sitemap, headings, performance e dados estruturados.',
          'Conteúdo estratégico conectado a serviços, localização e jornada de decisão.',
          'Mensuração por Search Console e GA4 para analisar impressões, cliques, consultas, eventos e geração de leads.'
        ]
      }
    ],
    links: [
      ['/agencia-de-marketing-em-niteroi', 'Agência de marketing digital em Niterói'],
      ['/criacao-de-sites-em-niteroi', 'Criação de sites em Niterói'],
      ['/trafego-pago-em-niteroi', 'Tráfego pago em Niterói'],
      ['/servicos/seo', 'Serviço de SEO']
    ],
    faqs: [
      ['SEO em Niterói funciona para empresas locais?', 'Sim. SEO local funciona quando a empresa possui páginas específicas, conteúdo útil, estrutura técnica correta, boa experiência mobile, links internos e consistência na presença digital. O objetivo é aparecer para pessoas que já pesquisam soluções na região.'],
      ['Quanto tempo leva para ranquear no Google?', 'Não existe prazo garantido. Em buscas locais menos competitivas, sinais iniciais podem surgir em semanas. Resultados consistentes costumam depender de conteúdo, autoridade, indexação, concorrência e otimizações contínuas.'],
      ['SEO substitui anúncios pagos?', 'Não obrigatoriamente. SEO constrói presença orgânica e autoridade no médio prazo. Tráfego pago acelera aquisição enquanto o SEO amadurece. A melhor estratégia geralmente combina os dois canais.'],
      ['A Cout Solutions faz SEO técnico e conteúdo?', 'Sim. A atuação envolve auditoria técnica, estrutura de páginas, conteúdo estratégico, SEO local, linkagem interna, dados estruturados e acompanhamento pelo Google Search Console.']
    ]
  },
  {
    route: '/trafego-pago-em-niteroi',
    title: 'Tráfego Pago em Niterói | Google Ads e Meta Ads | Cout Solutions',
    description: 'Tráfego pago em Niterói para empresas que querem gerar leads com Google Ads, Meta Ads, landing pages, eventos, estratégia e mensuração profissional.',
    label: 'Tráfego pago em Niterói',
    heading: 'Tráfego pago em Niterói para empresas que querem gerar leads com estratégia e mensuração',
    summary: 'A Cout Solutions estrutura campanhas de Google Ads e Meta Ads com foco em mensagem, página, eventos, dados e conversão. O objetivo é transformar investimento em mídia em oportunidades comerciais reais.',
    serviceName: 'Tráfego pago em Niterói',
    serviceType: ['Tráfego pago em Niterói', 'Google Ads', 'Meta Ads', 'Gestão de tráfego pago', 'Landing pages para campanhas', 'Mensuração de conversões', 'Otimização de mídia'],
    areaServed: ['Niterói', 'Icaraí', 'Centro de Niterói', 'Santa Rosa', 'São Francisco', 'Região Oceânica', 'Pendotiba', 'Rio de Janeiro', 'Brasil'],
    cta: 'Solicitar diagnóstico de mídia',
    sections: [
      {
        title: 'Anunciar não é impulsionar. É construir uma máquina de aquisição mensurável.',
        paragraphs: [
          'Muitas empresas investem em anúncios sem clareza de oferta, sem página adequada, sem eventos e sem leitura comercial. O resultado é tráfego sem previsibilidade.',
          'A gestão de tráfego pago precisa conectar campanha, criativo, página, formulário, Analytics e acompanhamento de leads para transformar mídia em uma operação mensurável.'
        ],
        bullets: [
          'Acelerar geração de oportunidades enquanto o SEO amadurece.',
          'Validar ofertas, mensagens e páginas de conversão com mais velocidade.',
          'Atrair demanda qualificada em Niterói, Rio de Janeiro e região.',
          'Medir cliques, leads e comportamento para melhorar decisões comerciais.'
        ]
      },
      {
        title: 'Como estruturamos campanhas de tráfego pago',
        bullets: [
          'Diagnóstico de oferta: serviço, público, diferenciais, ticket, região de atuação e objetivo comercial.',
          'Estrutura de campanha: Google Ads e Meta Ads conforme intenção, segmentação, criativos, páginas e conversão esperada.',
          'Página e mensagem: copy, CTA, página de destino e narrativa alinhados para reduzir desperdício de mídia.',
          'Otimização e leitura de dados: eventos, leads, taxa de conversão, custo por oportunidade e sinais de qualidade.'
        ]
      },
      {
        title: 'Google Ads, Meta Ads e medição no mesmo sistema',
        bullets: [
          'Google Ads para capturar demanda ativa de pessoas que já pesquisam serviços, soluções e empresas na região.',
          'Meta Ads para gerar atenção, reconhecimento, tráfego qualificado e oportunidades em Instagram e Facebook.',
          'Eventos no GA4, conversões, cliques, formulários e análise de comportamento para identificar o que realmente gera oportunidade.'
        ]
      }
    ],
    links: [
      ['/criacao-de-sites-em-niteroi', 'Criação de sites em Niterói'],
      ['/seo-em-niteroi', 'SEO em Niterói'],
      ['/agencia-de-marketing-em-niteroi', 'Agência de marketing digital em Niterói'],
      ['/servicos/trafego-pago', 'Gestão de tráfego pago']
    ],
    faqs: [
      ['Tráfego pago em Niterói funciona para empresas locais?', 'Sim, desde que a campanha esteja conectada a uma oferta clara, boa página de destino, segmentação correta, acompanhamento de eventos e leitura comercial dos leads. Apenas impulsionar posts dificilmente resolve o problema.'],
      ['Qual a diferença entre tráfego pago e SEO?', 'Tráfego pago compra visibilidade imediata por meio de anúncios. SEO constrói presença orgânica no médio prazo. Em muitos casos, a melhor estratégia é usar tráfego pago para acelerar demanda enquanto o SEO fortalece a autoridade do site.'],
      ['A Cout Solutions faz Google Ads e Meta Ads?', 'Sim. A Cout Solutions estrutura campanhas de tráfego pago com foco em estratégia, página de destino, mensuração, eventos e geração de oportunidades comerciais.'],
      ['Preciso de site para anunciar?', 'É altamente recomendado. Campanhas sem site ou landing page profissional tendem a depender demais de mensagens soltas e podem perder confiança, mensuração e conversão. O site é a base para transformar clique em oportunidade.']
    ]
  },
  {
    route: '/marketing-para-advogados',
    title: 'Marketing para Advogados | Estratégia e Growth | Cout Solutions',
    description: 'Marketing para advogados e escritórios com estratégia, site, SEO, tráfego, dados e automação, respeitando os limites éticos da publicidade jurídica.',
    label: 'Marketing para advogados',
    heading: 'Seu escritório pode ter excelência jurídica e ainda passar despercebido.',
    summary: 'A Cout Solutions estrutura estratégia, tecnologia e presença digital para escritórios que querem ser percebidos com a mesma autoridade que entregam no Direito.',
    serviceName: 'Marketing para Advogados',
    serviceType: ['Marketing para advogados', 'Marketing jurídico', 'SEO para advogados', 'Criação de sites para advogados', 'Tráfego pago para advogados', 'Mensuração e dados para escritórios', 'Automação para escritórios de advocacia'],
    areaServed: ['Brasil'],
    cta: 'Solicitar diagnóstico estratégico',
    sections: [
      {
        title: 'Você estudou anos para construir autoridade. Seu digital transmite isso em segundos?',
        paragraphs: ['Quando a presença digital não acompanha a qualidade técnica, o mercado não consegue perceber a diferença antes da primeira conversa.'],
        bullets: [
          'Dependência excessiva de indicação para gerar novas conversas.',
          'Site que informa, mas não diferencia o escritório nem organiza a decisão.',
          'Conteúdo publicado sem uma estratégia clara de posicionamento e descoberta.',
          'Investimento em mídia sem saber quais contatos realmente vieram de cada canal.',
          'Ferramentas, formulários e atendimento funcionando como iniciativas separadas.'
        ]
      },
      {
        title: 'Da reputação à mensuração, uma arquitetura única.',
        paragraphs: ['O Cout Legal Growth System organiza a operação digital do escritório em uma sequência lógica. Cada camada prepara a próxima.'],
        bullets: [
          'Reputação: o que o escritório precisa preservar e tornar perceptível.',
          'Descoberta: como ser encontrado por quem já demonstra intenção.',
          'Experiência: como site, conteúdo e linguagem constroem confiança.',
          'Contato: como facilitar o próximo passo sem apelo comercial agressivo.',
          'Dados: como entender origem, interesse e qualidade das interações.',
          'Evolução: como otimizar o sistema sem perder coerência de posicionamento.'
        ]
      },
      {
        title: 'Marketing jurídico não deveria depender de uma única plataforma.',
        paragraphs: ['O objetivo é construir ativos e processos que continuem produzindo valor: presença no Google, experiência própria, dados de primeira parte, tecnologia e uma operação capaz de aprender.'],
        bullets: [
          'SEO, arquitetura de páginas e conteúdo para aumentar a presença do escritório nas buscas relevantes.',
          'Site, experiência, mensagem e prova de consistência para transmitir autoridade antes da primeira conversa.',
          'Mídia e jornadas desenhadas para gerar descoberta e contato dentro de uma comunicação sóbria e informativa.',
          'Mensuração de origem, comportamento, formulários e canais de contato.',
          'Fluxos entre página, formulário, WhatsApp, CRM e rotina interna.',
          'Automação e inteligência artificial aplicadas com revisão humana e contexto.'
        ]
      },
      {
        title: 'Crescer sem descaracterizar a advocacia.',
        paragraphs: ['O Provimento 205/2021 da OAB permite o marketing jurídico dentro dos preceitos éticos da profissão. Por isso, estratégia e criação precisam considerar objetividade, veracidade, discrição, sobriedade e os limites contra captação indevida ou mercantilização.'],
        bullets: [
          'Mensagem informativa e sustentada por informações verdadeiras.',
          'Sem promessa de resultado ou garantia comercial artificial.',
          'Sem transformar autoridade jurídica em linguagem de varejo.',
          'Revisão do contexto antes de automação, mídia ou escala.',
          'Tecnologia como apoio à operação, não como substituição do julgamento profissional.'
        ]
      }
    ],
    links: [
      ['/servicos/criacao-de-sites', 'Criação de sites profissionais'],
      ['/servicos/seo', 'Serviço de SEO'],
      ['/servicos/trafego-pago', 'Gestão de tráfego pago'],
      ['/insights', 'Insights sobre marketing, SEO e tecnologia']
    ],
    faqs: [
      ['O que é marketing para advogados?', 'Marketing para advogados é a aplicação planejada de posicionamento, conteúdo, site, SEO, mídia, dados e tecnologia à realidade da advocacia. A estratégia precisa respeitar os limites éticos e regulatórios aplicáveis à publicidade profissional.'],
      ['Advogado pode fazer marketing digital?', 'Sim. O Provimento 205/2021 da OAB admite marketing jurídico, desde que a comunicação respeite os preceitos éticos da profissão e as limitações previstas nas normas da advocacia, incluindo objetividade, veracidade, discrição e sobriedade.'],
      ['Advogados podem anunciar no Google?', 'A publicidade profissional pode utilizar anúncios pagos ou não nos meios admitidos pelas normas da OAB, desde que não configure captação indevida de clientela, mercantilização, promessa de resultado ou outras práticas vedadas. A estratégia deve ser desenhada dentro desses limites.'],
      ['Um escritório precisa de site mesmo usando Instagram e LinkedIn?', 'Redes sociais ajudam na distribuição e no relacionamento, mas o site é um ativo próprio para organizar áreas de atuação, autoridade, conteúdo, presença no Google, experiência mobile e caminhos de contato. Também permite mensurar melhor a jornada digital.'],
      ['Qual é a diferença da Cout Solutions para uma agência de marketing jurídico?', 'A Cout Solutions trabalha a operação digital como um sistema: posicionamento, experiência, SEO, mídia, tracking, CRM, automação e dados são conectados ao mesmo objetivo. O foco não é entregar peças isoladas, mas estruturar uma presença digital coerente, mensurável e capaz de evoluir.'],
      ['A Cout Solutions promete clientes ou resultados?', 'Não. A proposta é construir estratégia, presença, tecnologia e mensuração para melhorar a capacidade do escritório de ser encontrado, percebido e acompanhado digitalmente. Resultados dependem de mercado, posicionamento, execução, concorrência, atendimento e outros fatores que não permitem garantia séria.']
    ]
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

function escapeJson(value) {
  return value.replace(/</g, '\\u003c');
}

function replaceRequired(html, pattern, replacement, label, route) {
  if (!pattern.test(html)) throw new Error(`Não foi possível atualizar ${label} em ${route}.`);
  return html.replace(pattern, replacement);
}

function renderSection(section, index) {
  const paragraphs = (section.paragraphs || [])
    .map((paragraph) => `<p style="margin:0 0 16px;color:#475569;line-height:1.78">${escapeHtml(paragraph)}</p>`)
    .join('');
  const bullets = (section.bullets || []).length
    ? `<ul style="margin:18px 0 0;padding-left:22px;color:#334155;line-height:1.8">${section.bullets.map((item) => `<li style="margin:0 0 8px">${escapeHtml(item)}</li>`).join('')}</ul>`
    : '';

  return `<section aria-labelledby="seo-static-section-${index + 1}" style="margin-top:46px"><h2 id="seo-static-section-${index + 1}" style="font-size:30px;line-height:1.2;margin:0 0 18px;color:#0f172a">${escapeHtml(section.title)}</h2>${paragraphs}${bullets}${section.image ? `<img src="${escapeHtml(section.image)}" alt="Automóvel grafite em cenário escuro" width="1672" height="941" loading="lazy" style="max-width:100%;height:auto">` : ''}</section>`;
}

function renderStaticContent(page) {
  const sections = page.sections.map(renderSection).join('');
  const links = `<nav aria-label="Conteúdos e serviços relacionados" style="margin-top:46px;border-top:1px solid #e2e8f0;padding-top:30px"><h2 style="font-size:26px;line-height:1.2;margin:0 0 16px;color:#0f172a">Conteúdos e serviços relacionados</h2><ul style="padding-left:22px;line-height:1.9">${page.links.map(([href, label]) => `<li><a href="${escapeHtml(href)}" style="color:#9f1239;font-weight:700">${escapeHtml(label)}</a></li>`).join('')}</ul></nav>`;
  const faq = `<section style="margin-top:46px"><h2 style="font-size:28px;line-height:1.2;margin:0 0 18px">Perguntas frequentes</h2>${page.faqs.map(([question, answer]) => `<article style="margin:0 0 22px"><h3 style="font-size:19px;margin:0 0 8px">${escapeHtml(question)}</h3><p style="margin:0;color:#475569;line-height:1.75">${escapeHtml(answer)}</p></article>`).join('')}</section>`;

  return `<main id="seo-static-content" data-seo-static="priority-v2" style="max-width:960px;margin:0 auto;padding:110px 24px 72px;font-family:Inter,Arial,sans-serif;color:#0f172a"><p style="font-size:13px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#fd3661;margin:0 0 16px">${escapeHtml(page.label)}</p><h1 style="font-size:clamp(34px,6vw,58px);line-height:1.08;margin:0 0 24px">${escapeHtml(page.heading)}</h1><p style="font-size:20px;line-height:1.7;color:#475569;margin:0">${escapeHtml(page.summary)}</p><p style="margin-top:32px"><a href="/#contact" style="display:inline-block;background:#fd3661;color:#fff;text-decoration:none;font-weight:800;padding:14px 22px;border-radius:10px">${escapeHtml(page.cta)}</a></p>${sections}${links}${faq}</main>`;
}

function buildSchema(page) {
  const canonical = `${BASE_URL}${page.route}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${canonical}#webpage`,
        url: canonical,
        name: page.title,
        description: page.description,
        inLanguage: 'pt-BR',
        isPartOf: { '@id': `${BASE_URL}/#website` },
        breadcrumb: { '@id': `${canonical}#breadcrumb` },
        mainEntity: { '@id': `${canonical}#service` }
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonical}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Cout Solutions', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: page.serviceName, item: canonical }
        ]
      },
      {
        '@type': 'Service',
        '@id': `${canonical}#service`,
        name: page.serviceName,
        url: canonical,
        description: page.description,
        areaServed: page.areaServed,
        serviceType: page.serviceType,
        provider: {
          '@id': `${BASE_URL}/#organization`,
          '@type': 'Organization',
          name: 'Cout Solutions',
          url: `${BASE_URL}/`
        }
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonical}#faq`,
        mainEntity: page.faqs.map(([question, answer]) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer }
        }))
      }
    ]
  };
}

for (const page of pages) {
  const outputPath = join(DIST_DIR, page.route, 'index.html');
  let html = await readFile(outputPath, 'utf8');
  const canonical = `${BASE_URL}${page.route}`;
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const schema = escapeJson(JSON.stringify(buildSchema(page)));

  html = replaceRequired(html, /<title>.*?<\/title>/s, `<title>${title}</title>`, 'title', page.route);
  html = replaceRequired(html, /<meta name="description" content=".*?"\s*\/>/s, `<meta name="description" content="${description}" />`, 'description', page.route);
  html = replaceRequired(html, /<link rel="canonical" href=".*?"\s*\/>/s, `<link rel="canonical" href="${canonical}" />`, 'canonical', page.route);
  html = replaceRequired(html, /<meta property="og:title" content=".*?"\s*\/>/s, `<meta property="og:title" content="${title}" />`, 'og:title', page.route);
  html = replaceRequired(html, /<meta property="og:description" content=".*?"\s*\/>/s, `<meta property="og:description" content="${description}" />`, 'og:description', page.route);
  html = replaceRequired(html, /<meta property="og:url" content=".*?"\s*\/>/s, `<meta property="og:url" content="${canonical}" />`, 'og:url', page.route);
  html = replaceRequired(html, /<meta name="twitter:title" content=".*?"\s*\/>/s, `<meta name="twitter:title" content="${title}" />`, 'twitter:title', page.route);
  html = replaceRequired(html, /<meta name="twitter:description" content=".*?"\s*\/>/s, `<meta name="twitter:description" content="${description}" />`, 'twitter:description', page.route);
  html = replaceRequired(html, /<main id="seo-static-content"[\s\S]*?<\/main>/s, renderStaticContent(page), 'camada estática', page.route);
  html = replaceRequired(
    html,
    /<script id="seo-static-route-schema"(?: data-route=".*?")? type="application\/ld\+json">.*?<\/script>/s,
    `<script id="seo-static-route-schema" type="application/ld+json">${schema}</script>`,
    'schema estruturado',
    page.route
  );

  await writeFile(outputPath, html, 'utf8');
  console.log(`Enhanced priority static SEO: ${outputPath}`);
}
