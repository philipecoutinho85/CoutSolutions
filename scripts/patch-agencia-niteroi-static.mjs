import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { agencySeo } from '../src/data/marketingNiteroiSeoContent.js';

function escapeHtml(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
}

const faqHtml = agencySeo.faqs.map(({ question, answer }) =>
  `<article style="margin:0 0 22px"><h3 style="font-size:19px;margin:0 0 8px">${escapeHtml(question)}</h3><p style="margin:0;color:#475569;line-height:1.75">${escapeHtml(answer)}</p></article>`
).join('\n    ');


const outputPath = join('dist', 'agencia-de-marketing-em-niteroi', 'index.html');
let html = await readFile(outputPath, 'utf8');

const metaTitle = agencySeo.title;
const metaDescription = agencySeo.description;

html = html
  .replace(/<title>[\s\S]*?<\/title>/i, `<title>${metaTitle}</title>`)
  .replace(/<meta name="description" content="[^"]*"\s*\/?\s*>/i, `<meta name="description" content="${metaDescription}" />`)
  .replace(/<meta property="og:title" content="[^"]*"\s*\/?\s*>/i, `<meta property="og:title" content="${metaTitle}" />`)
  .replace(/<meta property="og:description" content="[^"]*"\s*\/?\s*>/i, `<meta property="og:description" content="${metaDescription}" />`);

const staticContent = `<main id="seo-static-content" style="max-width:960px;margin:0 auto;padding:110px 24px 72px;font-family:Inter,Arial,sans-serif;color:#0f172a">
  <p style="font-size:13px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#fd3661;margin:0 0 16px">Cout Solutions · Marketing Digital em Niterói</p>
  <h1 style="font-size:clamp(34px,6vw,58px);line-height:1.08;margin:0 0 24px">${escapeHtml(agencySeo.headlinePrefix)}</h1>
  <p style="font-size:20px;line-height:1.7;color:#475569;margin:0">${escapeHtml(agencySeo.intro)}</p>
  <p style="margin-top:32px"><a href="#contact" style="display:inline-block;background:#fd3661;color:#fff;text-decoration:none;font-weight:800;padding:14px 22px;border-radius:10px">Solicitar diagnóstico</a></p>
  <p>${escapeHtml(agencySeo.attendance)}</p>

  <section style="margin-top:46px" aria-labelledby="o-que-faz-agencia">
    <h2 id="o-que-faz-agencia" style="font-size:28px;line-height:1.2;margin:0 0 18px">O que faz uma agência de marketing em Niterói?</h2>
    <p style="margin:0;color:#475569;line-height:1.8">Uma agência de marketing em Niterói ajuda empresas a atrair clientes e organizar a presença digital. Na Cout Solutions, o serviço pode incluir diagnóstico da oferta, criação de sites e landing pages, SEO local, campanhas Google Ads e Meta Ads, mensuração, CRM e automação. O escopo é escolhido conforme a necessidade comercial, sem obrigar a contratação de todos os canais.</p>
  </section>

  <section style="margin-top:46px" aria-labelledby="quando-contratar">
    <h2 id="quando-contratar" style="font-size:28px;line-height:1.2;margin:0 0 18px">Quando faz sentido contratar marketing digital em Niterói?</h2>
    <p style="margin:0;color:#475569;line-height:1.8">Faz sentido quando a empresa precisa aumentar visibilidade, melhorar a conversão do site, estruturar aquisição, conectar mídia e SEO à jornada comercial ou entender de onde vêm os contatos. Se o gargalo ainda não está claro, o primeiro passo deve ser diagnóstico e mensuração, não a contratação automática de um pacote de canais.</p>
    <ol style="padding-left:22px;line-height:1.8;color:#475569"><li><strong>Diagnóstico:</strong> objetivos, público, oferta e gargalos.</li><li><strong>Plano:</strong> canais prioritários, entregas e responsáveis.</li><li><strong>Execução:</strong> site, SEO, mídia ou automação conforme o projeto.</li><li><strong>Medição:</strong> buscas, contatos e oportunidades acompanhados.</li></ol>
  </section>

  <section style="margin-top:46px" aria-labelledby="como-escolher">
    <h2 id="como-escolher" style="font-size:28px;line-height:1.2;margin:0 0 18px">Como contratar uma agência de marketing em Niterói</h2>
    <p style="margin:0 0 18px;color:#475569;line-height:1.8">Antes de contratar, identifique o problema principal: falta de visitas qualificadas, poucos contatos, campanhas pouco eficientes ou dificuldade de acompanhar oportunidades. A Cout Solutions começa pelo diagnóstico, define uma sequência de entregas e esclarece como o trabalho será acompanhado. Contas e dados devem permanecer sob controle da empresa contratante.</p>
    <ul style="padding-left:22px;line-height:1.8;color:#475569">
      <li><strong>Diagnóstico do negócio:</strong> objetivo, oferta, público, capacidade de atendimento e histórico de aquisição antes da execução.</li>
      <li><strong>Prioridade de canais:</strong> SEO, site, mídia, CRM e automação devem entrar na sequência adequada ao gargalo.</li>
      <li><strong>Mensuração e propriedade:</strong> contas, dados e ativos devem permanecer acessíveis à empresa.</li>
      <li><strong>Governança e revisão:</strong> decisões precisam ser revistas com base em dados, contexto e aprendizado.</li>
    </ul>
    <p style="margin:18px 0 0;color:#475569;line-height:1.8">Conheça <a href="/sobre-a-cout-solutions">a Cout Solutions</a> e a página de <a href="/autor/philipe-coutinho">Philipe Coutinho, fundador e responsável pela direção estratégica</a>.</p>
  </section>

  <section style="margin-top:46px" aria-labelledby="servicos-marketing-niteroi">
    <h2 id="servicos-marketing-niteroi" style="font-size:28px;line-height:1.2;margin:0 0 18px">Serviços de marketing digital para empresas de Niterói</h2>
    <p style="margin:0 0 18px;color:#475569;line-height:1.8">Nem toda empresa precisa contratar todos os canais ao mesmo tempo. O trabalho começa identificando onde a jornada perde valor: descoberta, posicionamento, página, geração do contato, atendimento, CRM ou mensuração.</p>
    <ul style="padding-left:22px;line-height:1.8;color:#475569">
      <li><strong>Estratégia e planejamento:</strong> diagnóstico de negócio, público, oferta e concorrência com prioridades de execução.</li>
      <li><strong>Sites e landing pages:</strong> páginas responsivas com conteúdo claro, formulários, integrações e rastreamento conforme o escopo.</li>
      <li><strong>SEO local e orgânico:</strong> auditoria técnica, páginas comerciais, Search Console e acompanhamento de buscas relevantes.</li>
      <li><strong>Google Ads e Meta Ads:</strong> campanhas alinhadas à oferta, página de destino e conversões verificáveis.</li>
      <li><strong>CRM, mensuração e automação:</strong> eventos, UTMs, integrações e processos para organizar e acompanhar contatos.</li>
    </ul>
    <p style="margin:18px 0 0;color:#475569;line-height:1.8">Veja também <a href="/criacao-de-sites-em-niteroi">criação de sites em Niterói</a>, <a href="/seo-em-niteroi">SEO em Niterói</a> e <a href="/trafego-pago-em-niteroi">tráfego pago em Niterói</a>.</p>
  </section>

  <section style="margin-top:46px" aria-labelledby="sistema-growth">
    <h2 id="sistema-growth" style="font-size:28px;line-height:1.2;margin:0 0 18px">Marketing, tecnologia e growth trabalhando como um sistema</h2>
    <p style="margin:0;color:#475569;line-height:1.8">A Cout Solutions conecta posicionamento, site, SEO, mídia, dados, CRM e automação para que cada frente cumpra uma função clara. O objetivo é evitar que campanhas levem para páginas fracas, que o SEO gere visitas sem próximo passo ou que contatos cheguem ao comercial sem origem, contexto e critérios de acompanhamento.</p>
  </section>

  <section style="margin-top:46px" aria-labelledby="autoridade-cout">
    <h2 id="autoridade-cout" style="font-size:28px;line-height:1.2;margin:0 0 18px">Cout Solutions: fundada em Niterói em 2015</h2>
    <p style="margin:0;color:#475569;line-height:1.8">A Cout Solutions nasceu em Niterói em 2015. A experiência acumulada combina marketing, tecnologia, aquisição, páginas comerciais, SEO, mensuração, automação e inteligência aplicada a negócios. A atuação é orientada por diagnóstico, documentação e evolução contínua, sem promessas de posição, volume de leads ou vendas garantidas.</p>
    <p style="margin:18px 0 0;color:#475569;line-height:1.8">Conheça recursos próprios de análise publicados pela Cout Solutions: a <a href="/ferramentas/calculadora-cac">Calculadora de CAC</a> e a <a href="/ferramentas/calculadora-funil-de-vendas">Calculadora de Funil de Vendas</a>. São ferramentas demonstráveis, não cases de clientes.</p>
    <h3 style="font-size:22px;margin:24px 0 12px">Projetos e arquiteturas documentados</h3>
    <p style="color:#475569;line-height:1.8">Conheça exemplos técnicos já publicados, com o escopo executado e seus limites. Os estudos são anonimizados e não apresentam resultados financeiros ou volumes de conversão.</p>
    ${agencySeo.caseExamples.map(example => `<div style="margin:18px 0"><p><a href="${escapeHtml(example.path)}" style="font-weight:700;text-decoration:underline">${escapeHtml(example.title)}</a></p><p style="color:#475569;line-height:1.8">${escapeHtml(example.description)}</p></div>`).join('')}
  </section>

  <section style="margin-top:46px" aria-labelledby="faq-marketing-niteroi">
    <h2 id="faq-marketing-niteroi" style="font-size:28px;line-height:1.2;margin:0 0 18px">Perguntas frequentes sobre marketing digital em Niterói</h2>
    ${faqHtml}
  </section>
</main>`;

const pattern = /<main id="seo-static-content"[\s\S]*?<\/main>/;
if (!pattern.test(html)) {
  throw new Error('HTML estático da página de agência em Niterói não encontrado.');
}

html = html.replace(pattern, staticContent);

// Preload the compressed mobile hero before React initializes this route.
const mobileHeroPreload = '<link rel="preload" as="image" href="/images/marketing-brand-portal-768.webp" type="image/webp" media="(max-width: 1000px)" fetchpriority="high" />';
if (!html.includes(mobileHeroPreload)) {
  html = html.replace('</head>', `  ${mobileHeroPreload}\n</head>`);
}
// Fetch this route's code ahead of React's lazy import.
const manifest = JSON.parse(await readFile(join('dist', '.vite', 'manifest.json'), 'utf8'));
const desktopHeroPreload = '<link rel="preload" as="image" href="/images/marketing-brand-portal-1536.webp" type="image/webp" media="(min-width: 1000.02px)" fetchpriority="high" />';
if (!html.includes(desktopHeroPreload)) {
  html = html.replace('</head>', `  ${desktopHeroPreload}\n</head>`);
}
const entry = manifest['src/pages/MarketingNiteroi.tsx'];
if (!entry?.file || !entry.file.startsWith('assets/') || !entry.file.endsWith('.js')) throw new Error('Chunk de agência ausente no manifesto Vite.');
const routePreload = `<link rel="modulepreload" href="/${escapeHtml(entry.file)}" crossorigin data-agency-route-preload />`;
if (!html.includes('data-agency-route-preload')) html = html.replace('</head>', `  ${routePreload}\n</head>`);
await writeFile(outputPath, html, 'utf8');
console.log(`Static content aligned for SEO/AEO/GEO: ${outputPath}`);
