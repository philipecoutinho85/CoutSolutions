import { readFile, writeFile } from 'node:fs/promises';

const outputPath = 'dist/index.html';
const title = 'Agência de Marketing Digital em Niterói | Cout Solutions';
const description = 'Agência de marketing digital em Niterói desde 2015. Estratégia, sites, SEO, tráfego pago e mensuração para gerar oportunidades comerciais.';

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function replaceRequired(html, pattern, replacement, label) {
  if (!pattern.test(html)) throw new Error(`Não foi possível atualizar ${label} na homepage.`);
  return html.replace(pattern, replacement);
}

const serviceLinks = [
  ['Sites e landing pages', '/servicos/criacao-de-sites'],
  ['SEO', '/servicos/seo'],
  ['Tráfego pago', '/servicos/trafego-pago'],
  ['Mensuração e estruturação de leads', '/cases/funil-digital-rastreamento-origem']
];

const processSteps = [
  ['Diagnóstico do negócio', 'Oferta, site, busca, tráfego, dados e atendimento são avaliados antes da recomendação.'],
  ['Plano de ação', 'Prioridades, escopo, indicadores e sequência de implementação são organizados com clareza.'],
  ['Implementação', 'Páginas, campanhas, rastreamento e integrações são executados conforme o plano aprovado.'],
  ['Mensuração e evolução', 'Origem, contatos e qualidade percebida orientam os próximos ajustes.']
];

const faqItems = [
  ['A Cout Solutions garante primeira posição ou quantidade de vendas?', 'Não. A empresa compromete-se com escopo, implementação, mensuração e transparência, sem prometer resultados fora de seu controle.'],
  ['Como saber qual serviço contratar primeiro?', 'O diagnóstico inicial identifica o gargalo prioritário antes de indicar site, SEO, tráfego, mensuração ou tecnologia complementar.'],
  ['Quem conduz a estratégia?', 'A direção estratégica é liderada por Philipe Coutinho, fundador da Cout Solutions e profissional formado em Marketing com mais de 17 anos de atuação declarada.'],
  ['Os cases publicados são reais?', 'Os cases reais são anonimizados e descrevem arquitetura, entregas, evidências disponíveis e limitações, sem métricas inventadas.']
];

const staticContent = `<main id="seo-static-content" style="max-width:1180px;margin:0 auto;padding:96px 24px 72px;font-family:Inter,Arial,sans-serif;color:#0f172a">
  <header style="max-width:820px">
    <p style="font-size:13px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#fd3661;margin:0 0 16px">Agência de marketing digital em Niterói</p>
    <h1 style="font-size:clamp(38px,7vw,68px);line-height:1.04;letter-spacing:-.045em;margin:0 0 24px">Agência de marketing digital em Niterói para transformar presença em oportunidades.</h1>
    <p style="font-size:20px;line-height:1.7;color:#475569;margin:0 0 28px">A Cout Solutions integra sites, SEO, tráfego e rastreamento para sua empresa ser encontrada, gerar confiança e transformar canais digitais em oportunidades comerciais mensuráveis.</p>
    <p style="margin:0"><a href="https://www.coutsolutions.com.br/#contact" style="display:inline-block;background:#fd3661;color:white;font-weight:800;text-decoration:none;padding:14px 22px;border-radius:12px">Solicitar diagnóstico inicial</a> <a href="https://www.coutsolutions.com.br/cases" style="display:inline-block;color:#0f172a;font-weight:800;padding:14px 18px">Ver cases reais</a></p>
  </header>

  <section style="margin-top:64px" aria-labelledby="static-services-title">
    <h2 id="static-services-title" style="font-size:34px;line-height:1.2;margin:0 0 12px">Quatro frentes para transformar atenção em oportunidade</h2>
    <p style="font-size:17px;line-height:1.75;color:#475569;margin:0 0 24px">Página, busca, mídia e mensuração operam como uma única jornada comercial.</p>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px">${serviceLinks.map(([name, path]) => `<a href="https://www.coutsolutions.com.br${path}" style="border:1px solid #e2e8f0;border-radius:18px;padding:20px;color:#0f172a;font-weight:800;text-decoration:none">${escapeHtml(name)}</a>`).join('')}</div>
  </section>

  <section style="margin-top:64px" aria-labelledby="static-fit-title">
    <h2 id="static-fit-title" style="font-size:34px;line-height:1.2;margin:0 0 12px">Para empresas com problema comercial claro e abertura para mensuração</h2>
    <p style="font-size:17px;line-height:1.75;color:#475569;margin:0">A Cout Solutions é indicada para negócios que dependem da internet para gerar oportunidades, possuem atividade digital sem clareza de origem ou precisam organizar páginas, aquisição e atendimento. Não é posicionada como serviço de postagem em redes sociais nem oferece garantias de ranking ou vendas.</p>
  </section>

  <section style="margin-top:64px" aria-labelledby="static-method-title">
    <h2 id="static-method-title" style="font-size:34px;line-height:1.2;margin:0 0 22px">Do diagnóstico à mensuração</h2>
    <ol style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px;margin:0;padding:0;list-style:none">${processSteps.map(([name, text], index) => `<li style="border:1px solid #e2e8f0;border-radius:18px;padding:22px"><strong style="display:block;color:#fd3661;margin-bottom:10px">0${index + 1}. ${escapeHtml(name)}</strong><span style="line-height:1.65;color:#475569">${escapeHtml(text)}</span></li>`).join('')}</ol>
  </section>

  <section style="margin-top:64px" aria-labelledby="static-proof-title">
    <h2 id="static-proof-title" style="font-size:34px;line-height:1.2;margin:0 0 12px">Cases reais com limites de comprovação explícitos</h2>
    <p style="font-size:17px;line-height:1.75;color:#475569;margin:0 0 20px">Os cases são anonimizados para proteger informações comerciais e descrevem problemas, arquitetura e entregas sem inventar receita, conversão ou identidade de cliente.</p>
    <ul style="line-height:1.8;margin:0;padding-left:22px"><li><a href="https://www.coutsolutions.com.br/cases/funil-digital-rastreamento-origem">Funil digital com rastreamento de origem e roteamento de leads</a></li><li><a href="https://www.coutsolutions.com.br/cases/landing-page-integrada-crm">Landing page de recrutamento integrada ao CRM</a></li></ul>
  </section>

  <section style="margin-top:64px" aria-labelledby="static-founder-title">
    <h2 id="static-founder-title" style="font-size:34px;line-height:1.2;margin:0 0 12px">Estratégia liderada por Philipe Coutinho</h2>
    <p style="font-size:17px;line-height:1.75;color:#475569;margin:0">Formado em Marketing, Philipe Coutinho declara mais de 17 anos de atuação em marketing digital e experiência em estratégia, aquisição, páginas comerciais, mensuração, automação e inteligência artificial aplicada a negócios. <a href="https://www.coutsolutions.com.br/autor/philipe-coutinho">Conheça o perfil profissional</a>.</p>
  </section>

  <section style="margin-top:64px" aria-labelledby="static-faq-title">
    <h2 id="static-faq-title" style="font-size:34px;line-height:1.2;margin:0 0 22px">Perguntas frequentes</h2>
    ${faqItems.map(([question, answer]) => `<article style="border-top:1px solid #e2e8f0;padding:20px 0"><h3 style="font-size:19px;margin:0 0 8px">${escapeHtml(question)}</h3><p style="line-height:1.7;color:#475569;margin:0">${escapeHtml(answer)}</p></article>`).join('')}
  </section>
</main>`;

let html = await readFile(outputPath, 'utf8');
html = replaceRequired(html, /<title>.*?<\/title>/s, `<title>${escapeHtml(title)}</title>`, 'title');
html = replaceRequired(html, /<meta name="description" content=".*?"\s*\/>/s, `<meta name="description" content="${escapeHtml(description)}" />`, 'description');
html = replaceRequired(html, /<meta property="og:title" content=".*?"\s*\/>/s, `<meta property="og:title" content="${escapeHtml(title)}" />`, 'og:title');
html = replaceRequired(html, /<meta property="og:description" content=".*?"\s*\/>/s, `<meta property="og:description" content="${escapeHtml(description)}" />`, 'og:description');
html = replaceRequired(html, /<meta name="twitter:title" content=".*?"\s*\/>/s, `<meta name="twitter:title" content="${escapeHtml(title)}" />`, 'twitter:title');
html = replaceRequired(html, /<meta name="twitter:description" content=".*?"\s*\/>/s, `<meta name="twitter:description" content="${escapeHtml(description)}" />`, 'twitter:description');
html = replaceRequired(html, /<div id="root"><\/div>/s, `<div id="root">${staticContent}</div>`, 'conteúdo estático');

await writeFile(outputPath, html, 'utf8');
console.log(`Generated static homepage content: ${outputPath}`);
