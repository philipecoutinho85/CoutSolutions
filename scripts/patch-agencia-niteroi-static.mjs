import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const outputPath = join('dist', 'agencia-de-marketing-em-niteroi', 'index.html');
let html = await readFile(outputPath, 'utf8');

const staticContent = `<main id="seo-static-content" style="max-width:960px;margin:0 auto;padding:110px 24px 72px;font-family:Inter,Arial,sans-serif;color:#0f172a">
  <p style="font-size:13px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#fd3661;margin:0 0 16px">Cout Solutions · Agência de Marketing Digital em Niterói</p>
  <h1 style="font-size:clamp(34px,6vw,58px);line-height:1.08;margin:0 0 24px">Agência de marketing digital em Niterói para transformar presença em oportunidades comerciais</h1>
  <p style="font-size:20px;line-height:1.7;color:#475569;margin:0">A Cout Solutions atua desde 2015 estruturando estratégia, SEO local, sites, tráfego pago e mensuração para empresas que precisam organizar sua aquisição digital e facilitar o caminho entre descoberta, confiança e contato comercial.</p>
  <p style="margin-top:32px"><a href="/#contact" style="display:inline-block;background:#fd3661;color:#fff;text-decoration:none;font-weight:800;padding:14px 22px;border-radius:10px">Solicitar diagnóstico</a></p>

  <section style="margin-top:46px">
    <h2 style="font-size:28px;line-height:1.2;margin:0 0 18px">Quando faz sentido contratar uma agência de marketing em Niterói</h2>
    <p style="margin:0;color:#475569;line-height:1.8">A contratação faz sentido quando a empresa já percebe um gargalo, mas não consegue resolvê-lo com ações isoladas: o site recebe visitas e não gera contato, a marca aparece pouco nas buscas, os anúncios não estão conectados a páginas adequadas ou os dados não permitem entender de onde vêm as oportunidades. Em Niterói, a estratégia também precisa considerar o alcance real do negócio, a concorrência local e a forma como o cliente compara alternativas antes de entrar em contato.</p>
  </section>

  <section style="margin-top:46px">
    <h2 style="font-size:28px;line-height:1.2;margin:0 0 18px">O que avaliar antes de contratar uma agência de marketing digital em Niterói</h2>
    <p style="margin:0 0 18px;color:#475569;line-height:1.8">Uma boa contratação começa pelo diagnóstico, não pela lista de serviços. A agência precisa entender o modelo de negócio, identificar o gargalo prioritário, explicar por que determinado canal faz sentido e definir como o resultado será acompanhado sem prometer aquilo que não controla.</p>
    <ul style="padding-left:22px;line-height:1.8;color:#475569">
      <li>Diagnóstico do negócio: objetivo, oferta, público, capacidade de atendimento e histórico de aquisição.</li>
      <li>Prioridade de canais: SEO, site, mídia ou automação devem entrar na sequência certa.</li>
      <li>Mensuração e propriedade: contas, dados e ativos precisam permanecer acessíveis à empresa.</li>
      <li>Processo de revisão: decisões devem ser revistas com base em dados e aprendizado.</li>
    </ul>
  </section>

  <section style="margin-top:46px">
    <h2 style="font-size:28px;line-height:1.2;margin:0 0 18px">O que a Cout Solutions pode fazer pela sua empresa</h2>
    <p style="margin:0 0 18px;color:#475569;line-height:1.8">Nem toda empresa precisa contratar todos os canais ao mesmo tempo. O trabalho começa identificando onde a jornada perde valor: descoberta, mensagem, página, geração do contato, atendimento ou mensuração.</p>
    <ul style="padding-left:22px;line-height:1.8;color:#475569">
      <li><strong>Estratégia e posicionamento digital:</strong> diagnóstico de objetivo, oferta, público, diferenciais e canais.</li>
      <li><strong>Sites e landing pages comerciais:</strong> páginas com mensagem, prova, experiência mobile, formulários e próximos passos.</li>
      <li><strong>SEO local e presença orgânica:</strong> arquitetura técnica, páginas comerciais, conteúdo e links internos orientados por intenção.</li>
      <li><strong>Tráfego pago conectado à mensuração:</strong> campanhas alinhadas à oferta e à página de destino, com rastreamento.</li>
      <li><strong>Automação e organização do fluxo de leads:</strong> integrações para registrar origem, organizar contatos e reduzir tarefas repetitivas.</li>
    </ul>
    <p style="margin:18px 0 0;color:#475569;line-height:1.8">Veja também <a href="/criacao-de-sites-em-niteroi">criação de sites em Niterói</a>, <a href="/seo-em-niteroi">SEO em Niterói</a> e <a href="/trafego-pago-em-niteroi">tráfego pago em Niterói</a>.</p>
  </section>

  <section style="margin-top:46px">
    <h2 style="font-size:28px;line-height:1.2;margin:0 0 18px">Estratégia integrada sem depender de um único canal</h2>
    <p style="margin:0;color:#475569;line-height:1.8">A Cout Solutions conecta posicionamento, site, SEO, mídia e dados para que cada frente cumpra uma função clara na jornada. O objetivo não é acumular entregas, mas evitar que uma campanha leve para uma página fraca, que o SEO gere visitas sem próximo passo ou que os contatos cheguem sem origem e contexto suficientes para avaliação comercial.</p>
  </section>

  <section style="margin-top:46px">
    <h2 style="font-size:28px;line-height:1.2;margin:0 0 18px">Cout Solutions: atuação no mercado desde 2015</h2>
    <p style="margin:0;color:#475569;line-height:1.8">A Cout Solutions foi fundada em 2015 e reúne experiência prática em marketing, aquisição, páginas comerciais, SEO, mensuração, automação e tecnologia aplicada a negócios. Essa trajetória é usada para organizar prioridades, documentar decisões e manter a execução conectada ao objetivo comercial, sem promessas de posição, volume de leads ou vendas garantidas.</p>
  </section>

  <section style="margin-top:46px">
    <h2 style="font-size:28px;line-height:1.2;margin:0 0 18px">Perguntas frequentes sobre agência de marketing em Niterói</h2>
    <article style="margin:0 0 22px"><h3 style="font-size:19px;margin:0 0 8px">O que uma agência de marketing digital em Niterói deve entregar?</h3><p style="margin:0;color:#475569;line-height:1.75">Mais do que uma lista de canais, a agência deve entregar diagnóstico, prioridades, plano de execução, responsáveis, critérios de mensuração e revisões periódicas.</p></article>
    <article style="margin:0 0 22px"><h3 style="font-size:19px;margin:0 0 8px">A Cout Solutions trabalha apenas com empresas de Niterói?</h3><p style="margin:0;color:#475569;line-height:1.75">Não. A Cout Solutions tem origem em Niterói e atende empresas de outras regiões de forma digital. Esta página existe para empresas que procuram uma atuação conectada ao mercado de Niterói e à intenção de busca local.</p></article>
    <article style="margin:0 0 22px"><h3 style="font-size:19px;margin:0 0 8px">SEO, tráfego pago e criação de sites precisam ser contratados juntos?</h3><p style="margin:0;color:#475569;line-height:1.75">Não. A prioridade depende do diagnóstico e do gargalo identificado em cada empresa.</p></article>
    <article style="margin:0 0 22px"><h3 style="font-size:19px;margin:0 0 8px">Quanto tempo leva para perceber resultado em marketing digital?</h3><p style="margin:0;color:#475569;line-height:1.75">Não existe prazo universal ou resultado garantido. Tráfego pago pode gerar dados rapidamente, enquanto SEO costuma exigir um período maior de construção e consolidação.</p></article>
    <article style="margin:0 0 22px"><h3 style="font-size:19px;margin:0 0 8px">Como a Cout Solutions mede se a estratégia está funcionando?</h3><p style="margin:0;color:#475569;line-height:1.75">A mensuração pode combinar Google Search Console, GA4, plataformas de mídia, eventos no site, formulários, UTMs e registros do processo comercial.</p></article>
  </section>
</main>`;

const pattern = /<main id="seo-static-content"[\s\S]*?<\/main>/;
if (!pattern.test(html)) {
  throw new Error('HTML estático da página de agência em Niterói não encontrado.');
}

html = html.replace(pattern, staticContent);
await writeFile(outputPath, html, 'utf8');
console.log(`Static content aligned: ${outputPath}`);
