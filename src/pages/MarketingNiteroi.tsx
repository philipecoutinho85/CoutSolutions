import CityMarketingPage from '../components/CityMarketingPage';
import { Link } from 'react-router-dom';
import { Target, Globe, Search, TrendingUp, Cpu, CheckCircle2 } from 'lucide-react';

export default function MarketingNiteroi() {
  return (
    <CityMarketingPage
      cityName="Niterói"
      routePath="/agencia-de-marketing-em-niteroi"
      metaTitle="Agência de Marketing Digital em Niterói | Cout Solutions"
      metaDescription="Marketing digital em Niterói com estratégia, SEO, sites, tráfego pago, CRM, automação e mensuração. Cout Solutions, fundada em Niterói em 2015."
      badge="Agência de Marketing Digital em Niterói"
      heroTitle={'Marketing digital em Niterói com <span class="text-[#fd3661]">estratégia, tecnologia e growth</span>'}
      heroDescription="A Cout Solutions é uma empresa digital fundada em Niterói em 2015. Integramos posicionamento, SEO, sites, mídia, dados, CRM e automação para transformar presença digital em uma estrutura mais clara de aquisição, conversão e crescimento."
      heroNote="Atendimento 100% digital. O trabalho começa pelo diagnóstico do negócio e pela definição do problema prioritário antes da escolha de canais, ferramentas ou entregas."
      heroVisual={
        <div className="relative mx-auto max-w-xl rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-2xl shadow-[#fd3661]/10 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90">
          <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[#fd3661]/20 blur-2xl" />
          <div className="absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-slate-900/10 blur-2xl dark:bg-white/10" />
          <div className="relative flex flex-col gap-5">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400"><Search className="h-4 w-4 text-[#fd3661]" /> Intenção de busca local</div>
              <div className="rounded-xl bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-sm dark:bg-slate-900 dark:text-slate-100">marketing digital em Niterói</div>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
                <div className="text-xs font-black uppercase tracking-[0.16em] text-[#fd3661]">01 · Descoberta</div>
                <div className="mt-2 text-sm font-bold text-slate-900 dark:text-white">ser encontrado</div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
                <Globe className="mb-2 h-5 w-5 text-[#fd3661]" />
                <div className="text-sm font-bold text-slate-900 dark:text-white">construir confiança</div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
                <TrendingUp className="mb-2 h-5 w-5 text-[#fd3661]" />
                <div className="text-sm font-bold text-slate-900 dark:text-white">gerar oportunidade</div>
              </div>
            </div>
            <div className="rounded-2xl bg-slate-900 p-5 text-white dark:bg-white dark:text-slate-900">
              <div className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#fd3661]">Contexto local</div>
              <div className="flex flex-wrap gap-2 text-sm font-semibold">
                <span className="rounded-full bg-white/10 px-3 py-1 dark:bg-slate-900/10">Niterói</span>
                <span className="rounded-full bg-white/10 px-3 py-1 dark:bg-slate-900/10">Icaraí</span>
                <span className="rounded-full bg-white/10 px-3 py-1 dark:bg-slate-900/10">Centro</span>
                <span className="rounded-full bg-white/10 px-3 py-1 dark:bg-slate-900/10">Região Oceânica</span>
              </div>
            </div>
          </div>
        </div>
      }
      contextTitle="O que uma agência de marketing digital em Niterói faz?"
      contextText="Uma agência de marketing digital em Niterói ajuda empresas a organizar posicionamento, presença no Google, site, mídia, dados, CRM e automação para atrair demanda, reduzir fricção na jornada e medir oportunidades comerciais. O ponto central não é usar todos os canais, mas conectar apenas os que fazem sentido para o objetivo e o estágio de cada negócio."
      decisionSection={
        <>
          <section className="bg-white px-6 pb-12 lg:px-20 lg:pb-16 dark:bg-slate-900">
            <div className="mx-auto max-w-7xl rounded-[2rem] border border-[#fd3661]/20 bg-[#fd3661]/5 p-8 lg:p-10 dark:bg-[#fd3661]/10">
              <span className="mb-4 inline-flex rounded-full bg-[#fd3661]/10 px-4 py-1.5 text-xs font-black uppercase tracking-[0.18em] text-[#fd3661]">resposta direta</span>
              <h2 className="max-w-4xl text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">Quando faz sentido contratar marketing digital em Niterói?</h2>
              <p className="mt-5 max-w-5xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">Faz sentido quando a empresa precisa aumentar visibilidade, melhorar a conversão do site, estruturar aquisição, conectar mídia e SEO à jornada comercial ou entender de onde vêm os contatos. Se o gargalo ainda não está claro, o primeiro passo deve ser diagnóstico e mensuração, não a contratação automática de um pacote de canais.</p>
            </div>
          </section>

          <section className="bg-white px-6 pb-20 lg:px-20 lg:pb-24 dark:bg-slate-900">
            <div className="mx-auto max-w-7xl rounded-[2rem] border border-slate-200 bg-slate-50 p-8 lg:p-10 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
                <div>
                  <span className="mb-4 inline-flex rounded-full bg-[#fd3661]/10 px-4 py-1.5 text-xs font-black uppercase tracking-[0.18em] text-[#fd3661]">critério de escolha</span>
                  <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">Como escolher uma agência de marketing digital em Niterói</h2>
                  <p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-400">A melhor escolha depende do problema que precisa ser resolvido. Procure uma empresa que consiga diagnosticar o negócio, explicar prioridades, integrar marketing e tecnologia, definir critérios de mensuração e manter contas, dados e ativos sob controle do cliente.</p>
                  <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold">
                    <Link to="/sobre-a-cout-solutions" className="text-[#fd3661] underline decoration-[#fd3661]/30 underline-offset-4 hover:decoration-[#fd3661]">Conheça a Cout Solutions</Link>
                    <Link to="/autor/philipe-coutinho" className="text-[#fd3661] underline decoration-[#fd3661]/30 underline-offset-4 hover:decoration-[#fd3661]">Fundador e direção estratégica</Link>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {[
                    ['Diagnóstico do negócio', 'Objetivo, oferta, público, capacidade de atendimento e histórico de aquisição precisam ser compreendidos antes da execução.'],
                    ['Prioridade de canais', 'SEO, site, mídia, CRM ou automação devem entrar na sequência certa, de acordo com o gargalo identificado.'],
                    ['Mensuração e propriedade', 'Contas, dados e ativos precisam permanecer acessíveis à empresa, com indicadores ligados à jornada comercial.'],
                    ['Governança e revisão', 'A estratégia deve ser revisada com base em dados, contexto e aprendizado, sem alterar várias variáveis ao mesmo tempo.']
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
        </>
      }
      servicesIntro="Nem toda empresa precisa contratar todos os canais ao mesmo tempo. O trabalho começa identificando onde a jornada perde valor: descoberta, posicionamento, página, geração do contato, atendimento, CRM ou mensuração. A partir desse diagnóstico, definimos prioridades e conectamos as frentes necessárias para o momento do negócio."
      differentiationTitle="Marketing, tecnologia e growth trabalhando como um sistema"
      differentiationText="A Cout Solutions conecta posicionamento, site, SEO, mídia, dados, CRM e automação para que cada frente cumpra uma função clara. O objetivo é evitar que a campanha leve para uma página fraca, que o SEO gere visitas sem próximo passo ou que contatos cheguem ao comercial sem origem, contexto e critérios de acompanhamento."
      authorityTitle="Cout Solutions: fundada em Niterói em 2015"
      authorityText="A Cout Solutions nasceu em Niterói em 2015 e atua de forma 100% digital. A experiência acumulada combina marketing, tecnologia, aquisição, páginas comerciais, SEO, mensuração, automação e inteligência aplicada a negócios. A atuação é orientada por diagnóstico, documentação e evolução contínua, sem promessas de posição, volume de leads ou vendas garantidas."
      localTitle="Niterói como origem, operação digital sem fronteiras"
      localText="A página responde à intenção de empresas que procuram marketing digital em Niterói, mas a operação da Cout Solutions não depende de presença física local para executar projetos. O contexto de Niterói é tratado com precisão, considerando intenção de busca, área de atendimento e jornada comercial, sem criar conteúdo artificial por bairro ou repetir palavras-chave de forma excessiva."
      areaServed={["Niterói", "Icaraí", "Centro de Niterói", "Santa Rosa", "São Francisco", "Região Oceânica", "Pendotiba", "Rio de Janeiro", "Brasil"]}
      serviceTypes={["Agência de marketing digital em Niterói", "Marketing digital em Niterói", "Estratégia de marketing digital", "Growth marketing", "SEO local em Niterói", "Criação de sites em Niterói", "Gestão de tráfego pago", "CRM, automação e mensuração digital"]}
      reasons={["Fundada em Niterói em 2015 e operação 100% digital", "Diagnóstico antes de recomendar canais ou entregas", "Marketing, tecnologia, dados e automação conectados", "SEO, site e mídia ligados à jornada comercial", "Mensuração de origem, eventos e contatos confirmados", "Ativos e contas mantidos sob controle da empresa"]}
      services={[
        { icon: Target, title: 'Estratégia, posicionamento e growth', description: 'Diagnóstico de objetivo, oferta, público, diferenciais, jornada e canais para definir prioridades coerentes com o momento da empresa.' },
        { icon: Globe, title: 'Sites e landing pages comerciais', description: 'Páginas que organizam mensagem, prova, experiência mobile, formulários, tracking e próximos passos para reduzir atrito entre interesse e contato.' },
        { icon: Search, title: 'SEO, AEO e presença orgânica', description: 'Arquitetura técnica, páginas comerciais, conteúdo e links internos orientados por intenção, respostas claras e autoridade temática.' },
        { icon: TrendingUp, title: 'Tráfego pago e performance', description: 'Campanhas alinhadas à oferta e à página de destino, com rastreamento para diferenciar clique, tentativa de contato e oportunidade confirmada.' },
        { icon: Cpu, title: 'CRM, automação e inteligência aplicada', description: 'Integrações e automações para registrar origem, organizar contatos, reduzir tarefas repetitivas e dar continuidade ao processo comercial.' }
      ]}
      faqs={[
        { question: 'O que uma agência de marketing digital em Niterói deve entregar?', answer: 'Deve entregar diagnóstico, prioridades, plano de execução, responsáveis, critérios de mensuração e ciclos de revisão. Site, SEO, tráfego pago, CRM ou automação só fazem sentido quando estão ligados a um problema concreto do negócio.' },
        { question: 'Como escolher a melhor agência de marketing digital em Niterói para minha empresa?', answer: 'Não existe uma melhor agência para todos os negócios. Avalie experiência, clareza de diagnóstico, capacidade de integrar marketing e tecnologia, transparência sobre métricas, propriedade dos ativos e aderência ao seu objetivo, orçamento e momento operacional.' },
        { question: 'Quanto custa contratar marketing digital em Niterói?', answer: 'O investimento depende do escopo, dos canais envolvidos, da maturidade da operação, da necessidade de tecnologia e do volume de execução. A Cout Solutions prefere definir o investimento depois de entender o problema e as prioridades, evitando pacotes genéricos sem relação com o objetivo comercial.' },
        { question: 'Marketing digital e tráfego pago são a mesma coisa?', answer: 'Não. Tráfego pago é uma das frentes possíveis. Marketing digital pode envolver posicionamento, site, SEO, conteúdo, mídia, CRM, automação, dados e mensuração. A combinação depende do diagnóstico e da jornada comercial.' },
        { question: 'A Cout Solutions trabalha apenas com empresas de Niterói?', answer: 'Não. A Cout Solutions foi fundada em Niterói e mantém essa origem na sua identidade, mas opera de forma 100% digital e pode atender empresas de outras regiões do Brasil e de mercados conectados.' },
        { question: 'SEO, tráfego pago e criação de sites precisam ser contratados juntos?', answer: 'Não. A prioridade depende do gargalo identificado. Uma empresa pode precisar primeiro corrigir o site, outra pode precisar ampliar demanda e outra pode já receber contatos, mas não conseguir medir origem, qualidade ou evolução comercial.' },
        { question: 'Quanto tempo leva para perceber resultado em marketing digital?', answer: 'Não existe prazo universal ou resultado garantido. Mídia paga pode gerar dados rapidamente, enquanto SEO costuma exigir um período maior de construção e consolidação. O acompanhamento deve considerar ponto de partida, concorrência, volume de dados e capacidade comercial.' },
        { question: 'Como a Cout Solutions mede se a estratégia está funcionando?', answer: 'A mensuração pode combinar Google Search Console, GA4, plataformas de mídia, eventos no site, formulários, UTMs, CRM e registros do processo comercial. O objetivo é separar visibilidade e interação de contatos e oportunidades efetivamente confirmados.' }
      ]}
    />
  );
}
