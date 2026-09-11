import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const outputPath = join('dist', 'agencia-de-marketing-em-niteroi', 'index.html');
let html = await readFile(outputPath, 'utf8');

const metaTitle = 'Agência de Marketing Digital em Niterói | Cout Solutions';
const metaDescription = 'Marketing digital em Niterói com estratégia, SEO, sites, tráfego pago, CRM, automação e mensuração. Cout Solutions, fundada em Niterói em 2015.';

html = html
  .replace(/<title>[\s\S]*?<\/title>/i, `<title>${metaTitle}</title>`)
  .replace(/<meta name="description" content="[^"]*"\s*\/?\s*>/i, `<meta name="description" content="${metaDescription}" />`)
  .replace(/<meta property="og:title" content="[^"]*"\s*\/?\s*>/i, `<meta property="og:title" content="${metaTitle}" />`)
  .replace(/<meta property="og:description" content="[^"]*"\s*\/?\s*>/i, `<meta property="og:description" content="${metaDescription}" />`);

const staticContent = `<main id="seo-static-content" style="max-width:960px;margin:0 auto;padding:110px 24px 72px;font-family:Inter,Arial,sans-serif;color:#0f172a">
  <p style="font-size:13px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#fd3661;margin:0 0 16px">Cout Solutions · Marketing Digital em Niterói</p>
  <h1 style="font-size:clamp(34px,6vw,58px);line-height:1.08;margin:0 0 24px">Marketing digital em Niterói com estratégia, tecnologia e growth</h1>
  <p style="font-size:20px;line-height:1.7;color:#475569;margin:0">A Cout Solutions é uma empresa digital fundada em Niterói em 2015. Integramos posicionamento, SEO, sites, mídia, dados, CRM e automação para transformar presença digital em uma estrutura mais clara de aquisição, conversão e crescimento.</p>
  <p style="margin-top:32px"><a href="/#contact" style="display:inline-block;background:#fd3661;color:#fff;text-decoration:none;font-weight:800;padding:14px 22px;border-radius:10px">Solicitar diagnóstico</a></p>

  <section style="margin-top:46px" aria-labelledby="o-que-faz-agencia">
    <h2 id="o-que-faz-agencia" style="font-size:28px;line-height:1.2;margin:0 0 18px">O que uma agência de marketing digital em Niterói faz?</h2>
    <p style="margin:0;color:#475569;line-height:1.8">Uma agência de marketing digital em Niterói ajuda empresas a organizar posicionamento, presença no Google, site, mídia, dados, CRM e automação para atrair demanda, reduzir fricção na jornada e medir oportunidades comerciais. O ponto central não é usar todos os canais, mas conectar apenas os que fazem sentido para o objetivo e o estágio de cada negócio.</p>
  </section>

  <section style="margin-top:46px" aria-labelledby="quando-contratar">
    <h2 id="quando-contratar" style="font-size:28px;line-height:1.2;margin:0 0 18px">Quando faz sentido contratar marketing digital em Niterói?</h2>
    <p style="margin:0;color:#475569;line-height:1.8">Faz sentido quando a empresa precisa aumentar visibilidade, melhorar a conversão do site, estruturar aquisição, conectar mídia e SEO à jornada comercial ou entender de onde vêm os contatos. Se o gargalo ainda não está claro, o primeiro passo deve ser diagnóstico e mensuração, não a contratação automática de um pacote de canais.</p>
  </section>

  <section style="margin-top:46px" aria-labelledby="como-escolher">
    <h2 id="como-escolher" style="font-size:28px;line-height:1.2;margin:0 0 18px">Como escolher uma agência de marketing digital em Niterói</h2>
    <p style="margin:0 0 18px;color:#475569;line-height:1.8">A melhor escolha depende do problema que precisa ser resolvido. Procure uma empresa que consiga diagnosticar o negócio, explicar prioridades, integrar marketing e tecnologia, definir critérios de mensuração e manter contas, dados e ativos sob controle do cliente.</p>
    <ul style="padding-left:22px;line-height:1.8;color:#475569">
      <li><strong>Diagnóstico do negócio:</strong> objetivo, oferta, público, capacidade de atendimento e histórico de aquisição antes da execução.</li>
      <li><strong>Prioridade de canais:</strong> SEO, site, mídia, CRM e automação devem entrar na sequência adequada ao gargalo.</li>
      <li><strong>Mensuração e propriedade:</strong> contas, dados e ativos devem permanecer acessíveis à empresa.</li>
      <li><strong>Governança e revisão:</strong> decisões precisam ser revistas com base em dados, contexto e aprendizado.</li>
    </ul>
    <p style="margin:18px 0 0;color:#475569;line-height:1.8">Conheça <a href="/sobre-a-cout-solutions">a Cout Solutions</a> e a página de <a href="/autor/philipe-coutinho">Philipe Coutinho, fundador e responsável pela direção estratégica</a>.</p>
  </section>

  <section style="margin-top:46px" aria-labelledby="servicos-marketing-niteroi">
    <h2 id="servicos-marketing-niteroi" style="font-size:28px;line-height:1.2;margin:0 0 18px">O que a Cout Solutions pode estruturar para sua empresa</h2>
    <p style="margin:0 0 18px;color:#475569;line-height:1.8">Nem toda empresa precisa contratar todos os canais ao mesmo tempo. O trabalho começa identificando onde a jornada perde valor: descoberta, posicionamento, página, geração do contato, atendimento, CRM ou mensuração.</p>
    <ul style="padding-left:22px;line-height:1.8;color:#475569">
      <li><strong>Estratégia, posicionamento e growth:</strong> diagnóstico de objetivo, oferta, público, diferenciais, jornada e canais.</li>
      <li><strong>Sites e landing pages comerciais:</strong> páginas com mensagem, prova, experiência mobile, formulários, tracking e próximos passos.</li>
      <li><strong>SEO, AEO e presença orgânica:</strong> arquitetura técnica, páginas comerciais, conteúdo, links internos, respostas claras e autoridade temática.</li>
      <li><strong>Tráfego pago e performance:</strong> campanhas alinhadas à oferta e à página de destino, com mensuração.</li>
      <li><strong>CRM, automação e inteligência aplicada:</strong> integrações para registrar origem, organizar contatos e reduzir tarefas repetitivas.</li>
    </ul>
    <p style="margin:18px 0 0;color:#475569;line-height:1.8">Veja também <a href="/criacao-de-sites-em-niteroi">criação de sites em Niterói</a>, <a href="/seo-em-niteroi">SEO em Niterói</a> e <a href="/trafego-pago-em-niteroi">tráfego pago em Niterói</a>.</p>
  </section>

  <section style="margin-top:46px" aria-labelledby="sistema-growth">
    <h2 id="sistema-growth" style="font-size:28px;line-height:1.2;margin:0 0 18px">Marketing, tecnologia e growth trabalhando como um sistema</h2>
    <p style="margin:0;color:#475569;line-height:1.8">A Cout Solutions conecta posicionamento, site, SEO, mídia, dados, CRM e automação para que cada frente cumpra uma função clara. O objetivo é evitar que campanhas levem para páginas fracas, que o SEO gere visitas sem próximo passo ou que contatos cheguem ao comercial sem origem, contexto e critérios de acompanhamento.</p>
  </section>

  <section style="margin-top:46px" aria-labelledby="autoridade-cout">
    <h2 id="autoridade-cout" style="font-size:28px;line-height:1.2;margin:0 0 18px">Cout Solutions: fundada em Niterói em 2015</h2>
    <p style="margin:0;color:#475569;line-height:1.8">A Cout Solutions nasceu em Niterói em 2015 e atua de forma 100% digital. A experiência acumulada combina marketing, tecnologia, aquisição, páginas comerciais, SEO, mensuração, automação e inteligência aplicada a negócios. A atuação é orientada por diagnóstico, documentação e evolução contínua, sem promessas de posição, volume de leads ou vendas garantidas.</p>
  </section>

  <section style="margin-top:46px" aria-labelledby="faq-marketing-niteroi">
    <h2 id="faq-marketing-niteroi" style="font-size:28px;line-height:1.2;margin:0 0 18px">Perguntas frequentes sobre marketing digital em Niterói</h2>
    <article style="margin:0 0 22px"><h3 style="font-size:19px;margin:0 0 8px">O que uma agência de marketing digital em Niterói deve entregar?</h3><p style="margin:0;color:#475569;line-height:1.75">Deve entregar diagnóstico, prioridades, plano de execução, responsáveis, critérios de mensuração e ciclos de revisão. Site, SEO, tráfego pago, CRM ou automação só fazem sentido quando estão ligados a um problema concreto do negócio.</p></article>
    <article style="margin:0 0 22px"><h3 style="font-size:19px;margin:0 0 8px">Como escolher a melhor agência de marketing digital em Niterói para minha empresa?</h3><p style="margin:0;color:#475569;line-height:1.75">Não existe uma melhor agência para todos os negócios. Avalie experiência, clareza de diagnóstico, integração entre marketing e tecnologia, transparência sobre métricas, propriedade dos ativos e aderência ao objetivo e ao momento operacional.</p></article>
    <article style="margin:0 0 22px"><h3 style="font-size:19px;margin:0 0 8px">Quanto custa contratar marketing digital em Niterói?</h3><p style="margin:0;color:#475569;line-height:1.75">O investimento depende do escopo, dos canais envolvidos, da maturidade da operação, da necessidade de tecnologia e do volume de execução. O valor deve ser definido depois do diagnóstico, evitando pacotes genéricos sem relação com o objetivo comercial.</p></article>
    <article style="margin:0 0 22px"><h3 style="font-size:19px;margin:0 0 8px">Marketing digital e tráfego pago são a mesma coisa?</h3><p style="margin:0;color:#475569;line-height:1.75">Não. Tráfego pago é uma das frentes possíveis. Marketing digital pode envolver posicionamento, site, SEO, conteúdo, mídia, CRM, automação, dados e mensuração.</p></article>
    <article style="margin:0 0 22px"><h3 style="font-size:19px;margin:0 0 8px">A Cout Solutions trabalha apenas com empresas de Niterói?</h3><p style="margin:0;color:#475569;line-height:1.75">Não. A Cout Solutions foi fundada em Niterói, mas opera de forma 100% digital e pode atender empresas de outras regiões do Brasil e de mercados conectados.</p></article>
    <article style="margin:0 0 22px"><h3 style="font-size:19px;margin:0 0 8px">Como a Cout Solutions mede se a estratégia está funcionando?</h3><p style="margin:0;color:#475569;line-height:1.75">A mensuração pode combinar Google Search Console, GA4, plataformas de mídia, eventos no site, formulários, UTMs, CRM e registros do processo comercial para diferenciar visibilidade, interação, contato e oportunidade confirmada.</p></article>
  </section>
</main>`;

const pattern = /<main id="seo-static-content"[\s\S]*?<\/main>/;
if (!pattern.test(html)) {
  throw new Error('HTML estático da página de agência em Niterói não encontrado.');
}

html = html.replace(pattern, staticContent);
await writeFile(outputPath, html, 'utf8');
console.log(`Static content aligned for SEO/AEO/GEO: ${outputPath}`);
