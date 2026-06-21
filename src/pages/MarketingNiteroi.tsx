import CityMarketingPage from '../components/CityMarketingPage';
import { Target, Globe, Search, TrendingUp, Cpu, CheckCircle2 } from 'lucide-react';

export default function MarketingNiteroi() {
  return (
    <CityMarketingPage
      cityName="Niterói"
      routePath="/agencia-de-marketing-em-niteroi"
      metaTitle="Cout Solutions - Agência de Marketing Digital em Niterói"
      metaDescription="Agência de marketing digital em Niterói para empresas que querem aparecer no Google, gerar contatos qualificados e crescer com SEO local, sites, tráfego pago e IA."
      badge="Agência de Marketing Digital em Niterói"
      heroTitle={'Agência de Marketing em Niterói para empresas que precisam <span class="text-[#fd3661]">aparecer no Google antes dos concorrentes</span>'}
      heroDescription="Se a sua empresa disputa clientes em Icaraí, Centro, Santa Rosa, São Francisco ou Região Oceânica, a Cout Solutions estrutura site, SEO local, tráfego pago e automações para transformar busca em contato comercial."
      heroNote="Estratégia local para empresas de Icaraí, Centro, Santa Rosa, São Francisco e Região Oceânica que precisam transformar presença digital em contatos reais."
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
      contextTitle="Por que contar com uma agência de marketing em Niterói"
      contextText="Niterói tem uma lógica comercial própria: serviços premium em Icaraí e São Francisco, clínicas e escritórios em Santa Rosa, comércio consolidado no Centro, expansão residencial na Região Oceânica e negócios que atendem também Rio e São Gonçalo. Nesse cenário, quem procura uma agência de marketing em Niterói ou uma agência de marketing digital em Niterói normalmente compara localização, reputação, clareza e rapidez de contato antes de chamar no WhatsApp."
      decisionSection={
        <section className="bg-white px-6 pb-20 lg:px-20 lg:pb-24 dark:bg-slate-900">
          <div className="mx-auto max-w-7xl rounded-[2rem] border border-slate-200 bg-slate-50 p-8 lg:p-10 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <span className="mb-4 inline-flex rounded-full bg-[#fd3661]/10 px-4 py-1.5 text-xs font-black uppercase tracking-[0.18em] text-[#fd3661]">critério de escolha</span>
                <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">Como escolher uma agência de marketing digital em Niterói sem cair em promessa genérica</h2>
                <p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-400">A decisão não deve depender apenas de quem aparece primeiro no Google. Para uma empresa local, o parceiro certo precisa entender bairro, intenção de busca, página de destino, velocidade de contato e capacidade real de transformar visita em conversa comercial.</p>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  ['Leitura de bairro', 'Icaraí, Centro, Santa Rosa e Região Oceânica têm jornadas de compra diferentes.'],
                  ['Página de conversão', 'O usuário precisa entender oferta, confiança e próximo passo sem depender de navegação confusa.'],
                  ['SEO com intenção', 'A página deve responder à busca local sem parecer uma lista repetida de palavras-chave.'],
                  ['Atendimento mensurável', 'Tráfego, formulário e WhatsApp precisam mostrar quais contatos vieram de cada ação.']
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
      servicesIntro="O trabalho começa pela leitura do momento da empresa: se ela precisa aparecer melhor nas buscas locais, converter melhor no site, organizar campanhas pagas ou automatizar atendimento. A partir disso, estruturamos uma presença digital que conversa com o público de Niterói sem depender de texto genérico."
      differentiationTitle="Mais do que uma agência de marketing: uma estrutura digital para crescer em Niterói"
      differentiationText="Em Niterói, reputação local, indicação e presença digital caminham juntas. Por isso, a Cout Solutions não trata marketing como uma sequência de posts ou anúncios isolados. A estratégia conecta site, SEO local, páginas por serviço, tráfego pago, WhatsApp, dados e automações para que a jornada seja coerente desde a busca no Google até o primeiro contato comercial."
      authorityTitle="Atuação no mercado desde 2015"
      authorityText="A trajetória da Cout Solutions reúne repertório em marketing, performance, comunicação, tecnologia e projetos digitais. Essa maturidade permite orientar empresas de Niterói com mais critério, evitando ações isoladas e priorizando o que realmente ajuda a ganhar visibilidade, autoridade e oportunidades comerciais."
      localTitle="Atendimento estratégico para empresas de Niterói"
      localText="Uma clínica em Icaraí, um escritório no Centro, um restaurante em São Francisco, um comércio em Santa Rosa ou um serviço na Região Oceânica não precisam da mesma abordagem. A estratégia considera bairro, tipo de serviço, intenção de busca, reputação local e facilidade de contato para criar páginas, campanhas e mensagens mais aderentes ao comportamento do cliente niteroiense."
      areaServed={["Niterói", "Icaraí", "Centro de Niterói", "Santa Rosa", "São Francisco", "Região Oceânica", "Pendotiba", "Rio de Janeiro"]}
      serviceTypes={["Agência de marketing em Niterói", "Agencia de marketing Niteroi", "Agencia de marketing digital Niterói", "Agencia de marketing digital em Niterói", "Marketing digital em Niterói", "SEO local em Niterói", "Criação de sites em Niterói", "Tráfego pago", "Inteligência artificial para empresas"]}
      reasons={["Leitura específica de Icaraí, Centro, Santa Rosa e Região Oceânica", "Estratégia antes da execução de posts ou anúncios", "SEO, site e tráfego conectados à jornada comercial", "Capacidade de integrar tecnologia, dados e IA", "Conteúdo pensado para intenção de busca local", "Atendimento consultivo para empresas de Niterói e RJ"]}
      services={[
        { icon: Target, title: 'Posicionamento para serviços premium de Niterói', description: 'Planejamento de mensagem para clínicas, escritórios, restaurantes e negócios de Icaraí, São Francisco e Santa Rosa que dependem de confiança antes do contato.' },
        { icon: Globe, title: 'Sites comerciais para bairros de alta decisão', description: 'Páginas institucionais e landing pages pensadas para explicar diferenciais, localização e canais de atendimento para clientes que pesquisam em Icaraí, Centro e Região Oceânica.' },
        { icon: Search, title: 'SEO local para agência de marketing em Niterói', description: 'Arquitetura de conteúdo voltada a buscas locais por serviço, bairro e intenção de contratação, evitando páginas genéricas e fortalecendo a presença orgânica de empresas niteroienses.' },
        { icon: TrendingUp, title: 'Tráfego pago com leitura de intenção local', description: 'Campanhas segmentadas para quem busca atendimento próximo, agenda rápida, reserva ou orçamento em Niterói, com mensuração do caminho até WhatsApp e formulário.' },
        { icon: Cpu, title: 'Automações para atendimento consultivo', description: 'Fluxos de organização de leads, respostas iniciais e qualificação para negócios que recebem contatos de Niterói, Rio e São Gonçalo pelo mesmo canal comercial.' }
      ]}
      faqs={[
        { question: 'Uma clínica em Icaraí precisa de uma estratégia diferente de um comércio no Centro?', answer: 'Sim. Em Icaraí, o peso da confiança, da especialidade e da apresentação profissional costuma ser maior. No Centro, muitas vezes a decisão passa por localização, conveniência e comparação rápida. O site, o SEO e a campanha precisam refletir essas diferenças.' },
        { question: 'Como aparecer para buscas como agência de marketing em Niterói?', answer: 'O caminho envolve página local bem estruturada, título claro, conteúdo útil, SEO técnico, autoridade, velocidade, dados estruturados e conexão entre site, Google e canais de contato. O objetivo é responder à intenção real de quem procura apoio de marketing na cidade, não apenas repetir termos.' },
        { question: 'Como o SEO local ajuda empresas da Região Oceânica?', answer: 'A Região Oceânica tem buscas muito ligadas a proximidade e deslocamento. Trabalhamos páginas e conteúdos que deixam claro onde a empresa atende, quais serviços oferece e como o cliente pode entrar em contato sem precisar procurar informações em vários lugares.' },
        { question: 'A Cout Solutions atende negócios de São Francisco, Santa Rosa e Pendotiba?', answer: 'Sim. O planejamento pode considerar cada bairro separadamente, principalmente quando o serviço depende de reputação local, indicação, agenda ou atendimento presencial.' },
        { question: 'Quais serviços costumam fazer mais sentido para empresas de Niterói?', answer: 'Para Niterói, normalmente avaliamos site profissional, SEO local, páginas por serviço, tráfego pago, melhoria de conversão e automações de atendimento. A prioridade muda conforme o negócio depende mais de busca no Google, indicação ou relacionamento recorrente.' },
        { question: 'A estratégia também considera clientes que vêm do Rio ou de São Gonçalo?', answer: 'Quando isso é relevante para a empresa, sim. Muitos negócios em Niterói recebem demanda de cidades próximas, então a comunicação precisa explicar área de atendimento, diferenciais e facilidade de contato sem perder foco local.' }
      ]}
    />
  );
}
