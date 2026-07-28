import { useEffect } from 'react';
import { ArrowRight, Bot, Building2, CheckCircle2, Globe, Search, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import { applySeoMeta, createJsonLdScript, restoreDefaultSeoMeta } from '../lib/seoMeta';

const canonicalUrl = 'https://www.coutsolutions.com.br/sobre-a-cout-solutions';

const pillars = [
  {
    icon: Search,
    title: 'Presença encontrada',
    description: 'SEO, arquitetura de conteúdo e páginas comerciais para aproximar a empresa de pessoas que já demonstram intenção de contratar.'
  },
  {
    icon: Globe,
    title: 'Experiência que explica valor',
    description: 'Sites e landing pages estruturados para apresentar serviços, evidências e próximos passos com clareza no celular e no computador.'
  },
  {
    icon: Target,
    title: 'Aquisição mensurável',
    description: 'Campanhas, formulários e eventos conectados para diferenciar acesso, tentativa de contato e lead efetivamente confirmado.'
  },
  {
    icon: Bot,
    title: 'Tecnologia aplicada',
    description: 'Automação e inteligência artificial usadas para organizar processos, reduzir tarefas repetitivas e apoiar decisões empresariais.'
  }
];

export default function AboutCoutSolutions() {
  useEffect(() => {
    const cleanupSeo = applySeoMeta({
      title: 'Sobre a Cout Solutions | Marketing, Sites, SEO e IA',
      description: 'Conheça a Cout Solutions, empresa digital fundada em 2015 por Philipe Coutinho para integrar marketing, sites, SEO, dados, automação e inteligência artificial.',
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
          description: 'Página institucional sobre a origem, atuação, metodologia e liderança da Cout Solutions.',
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
            A Cout Solutions conecta marketing, tecnologia e inteligência para transformar presença digital em estrutura comercial
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-relaxed text-slate-300 sm:text-xl">
            Fundada em Niterói por Philipe Coutinho, a Cout Solutions atua de forma digital no desenvolvimento de sites, SEO, tráfego pago, automações e soluções com inteligência artificial para empresas que precisam ser encontradas, compreendidas e escolhidas.
          </p>
        </div>
      </section>

      <section className="bg-white px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-900">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.24em] text-[#fd3661]">Origem e propósito</span>
            <h2 className="mt-4 text-3xl font-black leading-tight text-slate-900 sm:text-4xl dark:text-white">Uma empresa construída para integrar estratégia e execução</h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              A Cout Solutions surgiu em 2015 a partir da experiência de Philipe Coutinho em marketing digital. Ao longo da trajetória, a atuação passou a integrar comunicação, tecnologia, dados e automação, evitando que site, mídia, SEO e atendimento sejam tratados como iniciativas desconectadas.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              A operação é digital e atende empresas de Niterói, Rio de Janeiro e outras regiões. O trabalho começa pelo diagnóstico do problema comercial e segue com a estrutura mais adequada ao estágio, à capacidade de atendimento e aos objetivos de cada empresa.
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 dark:border-slate-800 dark:bg-slate-950">
            <h3 className="text-2xl font-black text-slate-900 dark:text-white">Princípios de atuação</h3>
            <div className="mt-7 space-y-5">
              {[
                'Estratégia antes da ferramenta ou do canal.',
                'Clareza de oferta, público e objetivo comercial.',
                'Mensuração do caminho entre acesso e oportunidade.',
                'Uso responsável de automação e inteligência artificial.',
                'Sem promessas de resultado que não possam ser sustentadas.'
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
            <h2 className="mt-4 text-3xl font-black leading-tight text-slate-900 sm:text-4xl dark:text-white">Quatro frentes conectadas por uma mesma lógica comercial</h2>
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
          <span className="text-sm font-bold uppercase tracking-[0.24em] text-[#fd3661]">Liderança</span>
          <h2 className="mt-4 text-3xl font-black sm:text-4xl">Philipe Coutinho, fundador da Cout Solutions</h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-300">
            Profissional formado em Marketing, com mais de 17 anos de atuação em marketing digital e experiência na construção de estratégias, páginas, campanhas, automações e projetos digitais. Sua formação multidisciplinar também inclui graduação em Direito em andamento, ampliando a leitura sobre negócios, tecnologia e riscos.
          </p>
          <Link to="/autor/philipe-coutinho" className="mt-8 inline-flex items-center gap-2 font-black text-[#fd3661]">
            Conhecer o perfil profissional <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-16 text-center dark:bg-slate-950">
        <h2 className="text-3xl font-black text-slate-900 dark:text-white">Precisa estruturar uma presença digital com função comercial?</h2>
        <Link to="/#contact" className="mt-7 inline-flex h-14 items-center gap-2 rounded-xl bg-[#fd3661] px-8 text-lg font-black text-white">
          Solicitar diagnóstico <ArrowRight className="h-5 w-5" />
        </Link>
      </section>
    </div>
  );
}
