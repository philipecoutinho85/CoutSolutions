import { useEffect } from 'react';
import { ArrowRight, Bot, Building2, CheckCircle2, Globe, Search, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import { applySeoMeta, createJsonLdScript, restoreDefaultSeoMeta } from '../lib/seoMeta';

const canonicalUrl = 'https://www.coutsolutions.com.br/sobre-a-cout-solutions';

const pillars = [
  {
    icon: Search,
    title: 'Presença encontrada',
    description: 'SEO, arquitetura de conteúdo e páginas comerciais estruturados para aproximar a marca de pessoas que já demonstram intenção real de avançar.'
  },
  {
    icon: Globe,
    title: 'Experiência que posiciona valor',
    description: 'Sites e landing pages concebidos para traduzir complexidade em clareza, sustentar percepção de valor e conduzir o visitante ao próximo passo.'
  },
  {
    icon: Target,
    title: 'Aquisição com rastreabilidade',
    description: 'Campanhas, formulários, eventos e dados conectados para entender de onde cada oportunidade veio e onde a jornada pode ser otimizada.'
  },
  {
    icon: Bot,
    title: 'Tecnologia que amplia capacidade',
    description: 'Automação e inteligência artificial aplicadas com propósito para reduzir fricção operacional, organizar processos e apoiar decisões melhores.'
  }
];

export default function AboutCoutSolutions() {
  useEffect(() => {
    const cleanupSeo = applySeoMeta({
      title: 'Sobre a Cout Solutions | Estratégia, Marketing e Tecnologia',
      description: 'Conheça a Cout Solutions, empresa digital fundada em 2015 que integra estratégia, marketing, tecnologia, dados, automação e inteligência artificial para construir estruturas comerciais mais inteligentes.',
      canonicalUrl
    });

    const cleanupSchema = createJsonLdScript('schema-about-cout-solutions', {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'AboutPage',
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: 'Sobre a Cout Solutions',
          description: 'Página institucional sobre a origem, atuação, método e princípios da Cout Solutions.',
          inLanguage: 'pt-BR',
          isPartOf: { '@id': 'https://www.coutsolutions.com.br/#website' },
          about: { '@id': 'https://www.coutsolutions.com.br/#organization' },
          breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` }
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumb`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.coutsolutions.com.br/' },
            { '@type': 'ListItem', position: 2, name: 'Sobre a Cout Solutions', item: canonicalUrl }
          ]
        }
      ]
    });

    return () => {
      cleanupSchema();
      cleanupSeo();
      restoreDefaultSeoMeta();
    };
  }, []);

  return (
    <div className="flex w-full flex-col">
      <section className="relative overflow-hidden bg-slate-950 px-6 py-24 text-white lg:px-20 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(253,54,97,0.24),transparent_34%)]" />
        <div className="relative mx-auto max-w-6xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-[#fd3661]">
            <Building2 className="h-4 w-4" /> Empresa digital fundada em 2015
          </span>
          <h1 className="mt-7 max-w-5xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Marketing, tecnologia e inteligência conectados para transformar presença digital em vantagem comercial
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-relaxed text-slate-300 sm:text-xl">
            Desde 2015, a Cout Solutions estrutura ecossistemas digitais para empresas que não querem apenas aparecer na internet. Querem ser encontradas, compreendidas, escolhidas e capazes de medir o caminho entre atenção e oportunidade comercial.
          </p>
        </div>
      </section>

      <section className="bg-white px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-900">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.24em] text-[#fd3661]">Origem e propósito</span>
            <h2 className="mt-4 text-3xl font-black leading-tight text-slate-900 sm:text-4xl dark:text-white">Estratégia antes da execução. Integração antes da escala.</h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              A Cout Solutions nasceu para resolver um problema recorrente no ambiente digital: empresas investindo em site, mídia, SEO, automação e tecnologia como iniciativas isoladas, sem uma lógica única de negócio conectando cada decisão.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              Por isso, o trabalho começa antes da ferramenta. Entendemos o contexto, identificamos o gargalo e desenhamos a estrutura necessária para que marketing, tecnologia, dados e operação avancem na mesma direção. O objetivo não é executar mais. É investir melhor.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              O atendimento é on-line para todo o Brasil e presencial em Icaraí, Niterói, somente com agendamento. O endereço é Rua Otávio Carneiro, 100 – Sala 1106 – Icaraí, Niterói – RJ.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              Conheça os serviços da nossa <Link to="/agencia-de-marketing-em-niteroi" className="font-semibold underline underline-offset-4">agência de marketing em Niterói</Link> ou a abordagem para <Link to="/criacao-de-sites-em-niteroi" className="font-semibold underline underline-offset-4">criação de sites em Niterói</Link>.
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 dark:border-slate-800 dark:bg-slate-950">
            <h3 className="text-2xl font-black text-slate-900 dark:text-white">Princípios de atuação</h3>
            <div className="mt-7 space-y-5">
              {[
                'Diagnóstico antes de recomendar canal, ferramenta ou tecnologia.',
                'Decisões conectadas a objetivo comercial e capacidade operacional.',
                'Marketing, tecnologia e dados tratados como partes do mesmo sistema.',
                'Mensuração para transformar percepção em evidência e aprendizado.',
                'Transparência sobre escopo, limites, prioridades e próximos passos.'
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#fd3661]" />
                  <p className="leading-relaxed text-slate-700 dark:text-slate-300">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-950/50">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <span className="text-sm font-bold uppercase tracking-[0.24em] text-[#fd3661]">Como a empresa atua</span>
            <h2 className="mt-4 text-3xl font-black leading-tight text-slate-900 sm:text-4xl dark:text-white">Uma estrutura digital forte não depende de uma única disciplina</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article key={pillar.title} className="rounded-2xl border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#fd3661]/10 text-[#fd3661]"><Icon className="h-6 w-6" /></div>
                  <h3 className="mt-6 text-xl font-black text-slate-900 dark:text-white">{pillar.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{pillar.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-900">
        <div className="mx-auto max-w-5xl rounded-3xl bg-slate-950 p-8 text-white sm:p-12">
          <span className="text-sm font-bold uppercase tracking-[0.24em] text-[#fd3661]">Padrão de decisão</span>
          <h2 className="mt-4 text-3xl font-black sm:text-4xl">Toda recomendação precisa responder a uma pergunta: por que isso merece o investimento?</h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-300">
            A Cout Solutions combina experiência acumulada desde 2015 com leitura estratégica, execução digital e uso responsável de tecnologia. Cada projeto é tratado como uma decisão de negócio: com contexto, prioridade, critérios claros e responsabilidade sobre o que está sendo recomendado.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-16 text-center dark:bg-slate-950">
        <h2 className="text-3xl font-black text-slate-900 dark:text-white">Sua presença digital está à altura do valor que sua empresa entrega?</h2>
        <Link to="/#contact" className="mt-7 inline-flex h-14 items-center gap-2 rounded-xl bg-[#fd3661] px-8 text-lg font-black text-white">
          Solicitar diagnóstico estratégico <ArrowRight className="h-5 w-5" />
        </Link>
      </section>
    </div>
  );
}
