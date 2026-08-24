import CityMarketingPage from '../components/CityMarketingPage';
import { Target, Globe, Search, TrendingUp, Cpu, CheckCircle2 } from 'lucide-react';

export default function MarketingNiteroi() {
  return (
    <CityMarketingPage
      cityName="Niterói"
      routePath="/agencia-de-marketing-em-niteroi"
      metaTitle="Agência de Marketing Digital em Niterói | Cout Solutions"
      metaDescription="Agência de marketing digital em Niterói desde 2015. Estratégia, SEO local, sites, tráfego pago e mensuração para gerar oportunidades comerciais."
      badge="Agência de Marketing Digital em Niterói"
      heroTitle={'Agência de marketing digital em Niterói para transformar presença em <span class="text-[#fd3661]">oportunidades comerciais</span>'}
      heroDescription="A Cout Solutions atua desde 2015 estruturando estratégia, SEO local, sites, tráfego pago e mensuração para empresas que precisam organizar sua aquisição digital e facilitar o caminho entre descoberta, confiança e contato comercial."
      heroNote="Diagnóstico antes da execução, canais conectados à jornada comercial e mensuração para identificar o que realmente contribui para a geração de oportunidades."
      heroVisual={
        <div className="relative mx-auto max-w-xl rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-2xl shadow-[#fd3661]/10 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90">
          <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[#fd3661]/20 blur-2xl" />
          <div className="absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-slate-900/10 blur-2xl dark:bg-white/10" />
          <div className="relative flex flex-col gap-5">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400"><Search className="h-4 w-4 text-[#fd3661]" /> Busca local no Google</div>
              <div className="rounded-xl bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-sm dark:bg-slate-900 dark:text-slate-100">agência de marketing digital em Niterói</div>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-[#fd3661] p-4 text-white shadow-lg shadow-[#fd3661]/20">
                <div className="text-2xl font-black">1º</div>
                <div className="text-xs font-semibold uppercase tracking-wide opacity-90">ser encontrado</div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
                <Globe className="mb-2 h-5 w-5 text-[#fd3661]" />
                <div className="text-sm font-bold text-slate-900 dark:text-white">página que convence</div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
                <TrendingUp className="mb-2 h-5 w-5 text-[#fd3661]" />
                <div className="text-sm font-bold text-slate-900 dark:text-white">contato comercial</div>
              </div>
            </div>
            <div className="rounded-2xl bg-slate-900 p-5 text-white dark:bg-white dark:text-slate-900">
              <div className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#fd3661]">Mapa de relevância local</div>
              <div className="flex flex-wrap gap-2 text-sm font-semibold">
                <span className="rounded-full bg-white/10 px-3 py-1 dark:bg-slate-900/10">Icaraí</span>
                <span className="rounded-full bg-white/10 px-3 py-1 dark:bg-slate-900/10">Centro</span>
                <span className="rounded-full bg-white/10 px-3 py-1 dark:bg-slate-900/10">Santa Rosa</span>
                <span className="rounded-full bg-white/10 px-3 py-1 dark:bg-slate-900/10">Região Oceânica</span>
              </div>
            </div>
          </div>
        </div>
      }
      contextTitle="Quando faz sentido contratar uma agência de marketing em Niterói"
      contextText="A contratação faz sentido quando a empresa já percebe um gargalo, mas não consegue resolvê-lo com ações isoladas: o site recebe visitas e não gera contato, a marca aparece pouco nas buscas, os anúncios não estão conectados a páginas adequadas ou os dados não permitem entender de onde vêm as oportunidades. Em Niterói, a estratégia também precisa considerar o alcance real do negócio, a concorrência local e a forma como o cliente compara alternativas antes de entrar em contato."
      decisionSection={
        <section className="bg-white px-6 pb-20 lg:px-20 lg:pb-24 dark:bg-slate-900">
          <div className="mx-auto max-w-7xl rounded-[2rem] border border-slate-200 bg-slate-50 p-8 lg:p-10 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <span className="mb-4 inline-flex rounded-full bg-[#fd3661]/10 px-4 py-1.5 text-xs font-black uppercase tracking-[0.18em] text-[#fd3661]">critério de escolha</span>
                <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">O que avaliar antes de contratar uma agência de marketing digital em Niterói</h2>
                <p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-400">Uma boa contratação começa pelo diagnóstico, não pela lista de serviços. A agência precisa entender o modelo de negócio, identificar o gargalo prioritário, explicar por que determinado canal faz sentido e definir como o resultado será acompanhado sem prometer aquilo que não controla.</p>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  ['Diagnóstico do negócio', 'Objetivo, oferta, público, capacidade de atendimento e histórico de aquisição precisam ser compreendidos antes da execução.'],
                  ['Prioridade de canais', 'SEO, site, mídia ou automação devem entrar na sequência certa, de acordo com o gargalo identificado.'],
                  ['Mensuração e propriedade', 'Contas, dados e ativos precisam permanecer acessíveis à empresa, com indicadores ligados à jornada comercial.'],
                  ['Processo de revisão', 'A estratégia precisa ser revisada com base em dados e aprendizado, sem mudar várias variáveis ao mesmo tempo.']
                ].map(([title, text]) => (
                  <div key={title} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#fd3661]/10 text-[#fd3661]"><CheckCircle2 className="h-5 w-5" /></div>
                    <h3 className="text-lg font-black text-slate-900 dark:text-white">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      }
      servicesIntro="Nem toda empresa precisa contratar todos os canais ao mesmo tempo. O trabalho começa identificando onde a jornada perde valor: descoberta, mensagem, página, geração do contato, atendimento ou mensuração. A partir desse diagnóstico, definimos prioridades e conectamos apenas as frentes necessárias para o momento do negócio."
      differentiationTitle="Estratégia integrada sem depender de um único canal"
      differentiationText="A Cout Solutions conecta posicionamento, site, SEO, mídia e dados para que cada frente cumpra uma função clara na jornada. O objetivo não é acumular entregas, mas evitar que uma campanha leve para uma página fraca, que o SEO gere visitas sem próximo passo ou que os contatos cheguem sem origem e contexto suficientes para avaliação comercial."
      authorityTitle="Cout Solutions: atuação no mercado desde 2015"
      authorityText="A Cout Solutions foi fundada em 2015 e reúne experiência prática em marketing, aquisição, páginas comerciais, SEO, mensuração, automação e tecnologia aplicada a negócios. Essa trajetória é usada para organizar prioridades, documentar decisões e manter a execução conectada ao objetivo comercial, sem promessas de posição, volume de leads ou vendas garantidas."
      localTitle="Estratégia local sem páginas genéricas"
      localText="Atender empresas de Niterói não significa repetir o nome da cidade ou dos bairros em cada parágrafo. A estratégia local parte da área de atendimento, do tipo de serviço, da intenção de busca e da forma como o cliente toma a decisão. Quando faz sentido, páginas e campanhas podem considerar regiões como Icaraí, Centro, Santa Rosa, São Francisco, Pendotiba e Região Oceânica sem criar conteúdo artificial ou duplicado."
      areaServed={["Niterói", "Icaraí", "Centro de Niterói", "Santa Rosa", "São Francisco", "Região Oceânica", "Pendotiba", "Rio de Janeiro"]}
      serviceTypes={["Agência de marketing em Niterói", "Agência de marketing digital em Niterói", "Marketing digital em Niterói", "SEO local em Niterói", "Criação de sites em Niterói", "Gestão de tráfego pago", "Automação e mensuração digital"]}
      reasons={["Diagnóstico antes de recomendar canais ou entregas", "SEO, site e mídia conectados à jornada comercial", "Mensuração de origem, eventos e contatos confirmados", "Ativos e contas mantidos sob controle da empresa", "Conteúdo local sem repetição artificial de cidade e bairros", "Revisões baseadas em dados, contexto e prioridade"]}
      services={[
        { icon: Target, title: 'Estratégia e posicionamento digital', description: 'Diagnóstico de objetivo, oferta, público, diferenciais e canais para definir uma sequência de atuação coerente com o momento da empresa.' },
        { icon: Globe, title: 'Sites e landing pages comerciais', description: 'Páginas que organizam mensagem, prova, experiência mobile, formulários e próximos passos para reduzir atrito entre interesse e contato.' },
        { icon: Search, title: 'SEO local e presença orgânica', description: 'Arquitetura técnica, páginas comerciais, conteúdo e links internos orientados pela intenção de quem procura serviços em Niterói e região.' },
        { icon: TrendingUp, title: 'Tráfego pago conectado à mensuração', description: 'Campanhas em Google Ads e Meta Ads alinhadas à oferta e à página de destino, com rastreamento para separar clique, tentativa e contato confirmado.' },
        { icon: Cpu, title: 'Automação e organização do fluxo de leads', description: 'Integrações e automações aplicadas quando ajudam a registrar origem, organizar contatos, reduzir tarefas repetitivas e melhorar a continuidade do atendimento.' }
      ]}
      faqs={[
        { question: 'O que uma agência de marketing digital em Niterói deve entregar?', answer: 'Mais do que uma lista de canais, a agência deve entregar diagnóstico, prioridades, plano de execução, responsáveis, critérios de mensuração e revisões periódicas. Site, SEO, tráfego pago ou automação só fazem sentido quando estão ligados a um problema concreto do negócio.' },
        { question: 'A Cout Solutions trabalha apenas com empresas de Niterói?', answer: 'Não. A Cout Solutions tem origem em Niterói e atende empresas de outras regiões de forma digital. Esta página existe para empresas que procuram uma atuação conectada ao mercado de Niterói e à intenção de busca local.' },
        { question: 'SEO, tráfego pago e criação de sites precisam ser contratados juntos?', answer: 'Não. A prioridade depende do diagnóstico. Uma empresa pode precisar primeiro corrigir o site, outra pode ter uma boa página e precisar ampliar a demanda, e outra pode já receber contatos, mas não conseguir medir a origem ou a qualidade deles.' },
        { question: 'Quanto tempo leva para perceber resultado em marketing digital?', answer: 'Não existe prazo universal ou resultado garantido. Tráfego pago pode gerar dados rapidamente, enquanto SEO costuma exigir um período maior de construção e consolidação. O acompanhamento deve considerar o ponto de partida, a concorrência, o volume de dados e a capacidade comercial da empresa.' },
        { question: 'A Cout Solutions trabalha apenas com gestão de redes sociais?', answer: 'Não. A atuação é voltada à estrutura digital que sustenta aquisição e conversão, como estratégia, sites, SEO, mídia paga, mensuração e automação. Conteúdo pode fazer parte do projeto quando existe uma função clara na jornada, mas a empresa não é posicionada como um pacote de postagens.' },
        { question: 'Como a Cout Solutions mede se a estratégia está funcionando?', answer: 'A mensuração depende do projeto, mas pode combinar Google Search Console, GA4, plataformas de mídia, eventos no site, formulários, UTMs e registros do processo comercial. O objetivo é diferenciar visibilidade e interação de contatos realmente confirmados.' }
      ]}
    />
  );
}
