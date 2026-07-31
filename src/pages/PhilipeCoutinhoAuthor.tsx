import { useEffect } from 'react';
import { ArrowRight, BarChart3, Bot, BriefcaseBusiness, GraduationCap, Search, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import { applySeoMeta, createJsonLdScript, restoreDefaultSeoMeta } from '../lib/seoMeta';

const canonicalUrl = 'https://www.coutsolutions.com.br/autor/philipe-coutinho';

export default function PhilipeCoutinhoAuthor() {
  useEffect(() => {
    const cleanupSeo = applySeoMeta({
      title: 'Philipe Coutinho | Fundador da Cout Solutions',
      description: 'Perfil profissional de Philipe Coutinho, fundador da Cout Solutions, formado em Marketing e atuante em estratégia digital, aquisição, SEO, mensuração, automação e IA.',
      canonicalUrl,
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    });

    const staticRouteSchema = document.querySelector<HTMLScriptElement>('#seo-static-route-schema');
    const staticSchemaMatchesRoute = staticRouteSchema?.dataset.route === '/autor/philipe-coutinho';
    if (staticRouteSchema && !staticSchemaMatchesRoute) staticRouteSchema.remove();

    const cleanupJsonLd = staticSchemaMatchesRoute
      ? () => staticRouteSchema?.remove()
      : createJsonLdScript('json-ld-philipe-coutinho', {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Person',
              '@id': 'https://www.coutsolutions.com.br/#philipe-coutinho',
              name: 'Philipe Coutinho',
              url: canonicalUrl,
              jobTitle: 'Fundador da Cout Solutions',
              description: 'Profissional formado em Marketing, com mais de 17 anos de atuação em marketing digital, estratégia, aquisição, sites, SEO, mensuração, automação e inteligência artificial aplicada a negócios.',
              worksFor: { '@id': 'https://www.coutsolutions.com.br/#organization' },
              founder: { '@id': 'https://www.coutsolutions.com.br/#organization' },
              knowsAbout: [
                'Estratégia digital',
                'SEO',
                'Criação de sites',
                'Aquisição de demanda',
                'Mensuração de marketing',
                'Automação',
                'Inteligência artificial aplicada a negócios'
              ]
            },
            {
              '@type': 'ProfilePage',
              '@id': `${canonicalUrl}#webpage`,
              url: canonicalUrl,
              name: 'Philipe Coutinho | Fundador da Cout Solutions',
              description: 'Perfil profissional de Philipe Coutinho, fundador da Cout Solutions.',
              inLanguage: 'pt-BR',
              mainEntity: { '@id': 'https://www.coutsolutions.com.br/#philipe-coutinho' },
              isPartOf: { '@id': 'https://www.coutsolutions.com.br/#website' },
              breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` }
            },
            {
              '@type': 'BreadcrumbList',
              '@id': `${canonicalUrl}#breadcrumb`,
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://www.coutsolutions.com.br/' },
                { '@type': 'ListItem', position: 2, name: 'Philipe Coutinho', item: canonicalUrl }
              ]
            }
          ]
        });

    return () => {
      cleanupJsonLd();
      cleanupSeo();
      restoreDefaultSeoMeta();
    };
  }, []);

  return (
    <div className="flex w-full flex-col">
      <section className="relative overflow-hidden bg-slate-950 px-6 py-24 text-white lg:px-20 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_25%,rgba(253,54,97,0.24),transparent_34%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:items-center">
          <div className="flex aspect-square max-w-sm items-center justify-center rounded-[2.5rem] border border-white/10 bg-white/5 shadow-2xl">
            <div className="flex h-36 w-36 items-center justify-center rounded-full bg-[#fd3661]/15 text-[#fd3661]">
              <UserRound className="h-20 w-20" />
            </div>
          </div>
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-[#fd3661]">
              <BriefcaseBusiness className="h-4 w-4" /> Fundador da Cout Solutions
            </span>
            <h1 className="mt-7 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">Philipe Coutinho</h1>
            <p className="mt-7 max-w-3xl text-lg leading-relaxed text-slate-300 sm:text-xl">
              Profissional formado em Marketing, com mais de 17 anos de atuação em marketing digital e experiência em estratégia, aquisição, páginas comerciais, mensuração, automação e inteligência artificial aplicada a negócios.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-900">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.24em] text-[#fd3661]">Trajetória profissional</span>
            <h2 className="mt-4 text-3xl font-black leading-tight text-slate-900 sm:text-4xl dark:text-white">Experiência conectando comunicação, tecnologia e resultado comercial</h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              Philipe Coutinho iniciou sua atuação em marketing digital antes da fundação da Cout Solutions, criada em 2015. Sua experiência reúne planejamento, aquisição de demanda, criação de páginas, análise de performance, automação e desenvolvimento de projetos digitais para diferentes objetivos empresariais.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              A abordagem parte do problema de negócio e da jornada do cliente. Ferramentas, canais e tecnologias são definidos depois do diagnóstico, com atenção à clareza da oferta, à mensuração e à capacidade real de execução.
            </p>
          </div>
          <aside className="rounded-3xl border border-slate-200 bg-slate-50 p-8 dark:border-slate-800 dark:bg-slate-950">
            <h3 className="text-2xl font-black text-slate-900 dark:text-white">Formação e atuação</h3>
            <div className="mt-7 space-y-6">
              <div className="flex gap-4">
                <GraduationCap className="mt-1 h-6 w-6 flex-shrink-0 text-[#fd3661]" />
                <div><strong className="text-slate-900 dark:text-white">Formação em Marketing</strong><p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">Base acadêmica em estratégia, mercado, comunicação e comportamento de consumo.</p></div>
              </div>
              <div className="flex gap-4">
                <BriefcaseBusiness className="mt-1 h-6 w-6 flex-shrink-0 text-[#fd3661]" />
                <div><strong className="text-slate-900 dark:text-white">Cout Solutions desde 2015</strong><p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">Fundador e responsável pela direção estratégica dos projetos digitais.</p></div>
              </div>
              <div className="flex gap-4">
                <GraduationCap className="mt-1 h-6 w-6 flex-shrink-0 text-[#fd3661]" />
                <div><strong className="text-slate-900 dark:text-white">Graduação em Direito em andamento</strong><p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">Formação complementar para ampliar a leitura de negócios, tecnologia, relações e riscos.</p></div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-950/50">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <span className="text-sm font-bold uppercase tracking-[0.24em] text-[#fd3661]">Áreas de conhecimento</span>
            <h2 className="mt-4 text-3xl font-black leading-tight text-slate-900 sm:text-4xl dark:text-white">Temas em que concentra sua atuação</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {[
              { icon: Search, title: 'SEO e intenção de busca', text: 'Arquitetura, páginas comerciais e análise de consultas para aproximar empresas de demandas reais.' },
              { icon: BarChart3, title: 'Performance e aquisição', text: 'Leitura de campanhas, origens, eventos e conversões para orientar decisões com dados.' },
              { icon: Bot, title: 'Automação e IA', text: 'Aplicação de automação e inteligência artificial em atendimento, processos e rotinas operacionais.' },
              { icon: BriefcaseBusiness, title: 'Estratégia digital', text: 'Integração entre posicionamento, oferta, site, conteúdo, mídia e processo comercial.' }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rounded-2xl border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#fd3661]/10 text-[#fd3661]"><Icon className="h-6 w-6" /></div>
                  <h3 className="mt-6 text-xl font-black text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 text-center lg:px-20 dark:bg-slate-900">
        <h2 className="text-3xl font-black text-slate-900 dark:text-white">Conheça a empresa e suas soluções</h2>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link to="/sobre-a-cout-solutions" className="inline-flex h-14 items-center gap-2 rounded-xl border border-slate-300 px-8 text-lg font-black text-slate-900 dark:border-slate-700 dark:text-white">
            Sobre a Cout Solutions <ArrowRight className="h-5 w-5" />
          </Link>
          <Link to="/#contact" className="inline-flex h-14 items-center gap-2 rounded-xl bg-[#fd3661] px-8 text-lg font-black text-white">
            Solicitar diagnóstico <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
