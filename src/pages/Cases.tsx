import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, LockKeyhole, Route, Workflow } from 'lucide-react';
import ConceptCases from '../components/ConceptCases';
import { applySeoMeta, createJsonLdScript, restoreDefaultSeoMeta } from '../lib/seoMeta';

const cases = [
  {
    title: 'Funil digital com rastreamento de origem e roteamento de leads',
    description: 'Estrutura de captação com jornadas distintas, payload padronizado, parâmetros de origem, automação e envio organizado para planilha e CRM.',
    path: '/cases/funil-digital-rastreamento-origem',
    icon: Route,
    image: '/cases/case-01-funil-digital.webp',
    imageAlt: 'Estação de trabalho genérica com site em tons verde e azul-petróleo',
    tags: ['Landing pages', 'UTMs', 'Automação', 'CRM']
  },
  {
    title: 'Landing page de recrutamento integrada ao CRM',
    description: 'Página de captação profissional conectada à API de formulários do CRM, com campos padronizados, validação e registros de diagnóstico.',
    path: '/cases/landing-page-integrada-crm',
    icon: Workflow,
    tags: ['Recrutamento', 'Formulário', 'API', 'Rastreabilidade']
  }
];

export default function Cases() {
  const routePath = '/cases';
  const canonicalUrl = 'https://www.coutsolutions.com.br/cases';

  useEffect(() => {
    const cleanupSeo = applySeoMeta({
      title: 'Cases de Sites, Automação e Integração | Cout Solutions',
      description: 'Conheça cases anonimizados da Cout Solutions com desafios, arquitetura, entregas verificáveis e limites claros, sem métricas ou resultados inventados.',
      canonicalUrl,
      ogImage: ''
    });

    const staticRouteSchema = document.querySelector<HTMLScriptElement>('#seo-static-route-schema');
    const staticSchemaMatchesRoute = staticRouteSchema?.dataset.route === routePath;
    if (staticRouteSchema && !staticSchemaMatchesRoute) staticRouteSchema.remove();

    const cleanupJsonLd = staticSchemaMatchesRoute
      ? () => staticRouteSchema?.remove()
      : createJsonLdScript('json-ld-cases-index', {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'CollectionPage',
              '@id': `${canonicalUrl}#webpage`,
              url: canonicalUrl,
              name: 'Cases da Cout Solutions',
              description: 'Cases anonimizados sobre sites, automação, rastreamento e integração de leads.',
              inLanguage: 'pt-BR',
              isPartOf: { '@id': 'https://www.coutsolutions.com.br/#website' },
              mainEntity: {
                '@type': 'ItemList',
                itemListElement: cases.map((item, index) => ({
                  '@type': 'ListItem',
                  position: index + 1,
                  name: item.title,
                  url: `https://www.coutsolutions.com.br${item.path}`
                }))
              }
            },
            {
              '@type': 'BreadcrumbList',
              '@id': `${canonicalUrl}#breadcrumb`,
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://www.coutsolutions.com.br/' },
                { '@type': 'ListItem', position: 2, name: 'Cases', item: canonicalUrl }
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
    <main className="bg-white dark:bg-slate-950">
      <section className="border-b border-slate-200 bg-slate-50 px-6 py-20 dark:border-slate-800 dark:bg-slate-900/50 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-6xl text-center">
          <span className="section-badge mx-auto">Evidência de execução</span>
          <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            Cases com contexto, arquitetura e entregas verificáveis
          </h1>
          <p className="mx-auto mt-7 max-w-3xl text-xl leading-relaxed text-slate-600 dark:text-slate-400">
            Os projetos abaixo foram anonimizados para preservar informações comerciais. Nenhuma métrica, fotografia de cliente ou resultado financeiro foi inventado.
          </p>
          <div className="mx-auto mt-8 flex max-w-3xl items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-left text-sm leading-relaxed text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/20 dark:text-amber-100">
            <LockKeyhole className="mt-0.5 h-5 w-5 flex-shrink-0" />
            <p>O CASE-01 utiliza uma representação editorial aprovada e identificada como conceitual. Os demais cases continuam sem fotografia até aprovação expressa.</p>
          </div>
        </div>
      </section>

      <section id="real-cases" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-16 lg:px-10 lg:py-20" aria-labelledby="real-cases-title">
        <h2 id="real-cases-title" className="sr-only">Cases reais anonimizados</h2>
        <div className="grid gap-7 lg:grid-cols-2">
          {cases.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.path} to={item.path} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition-all hover:-translate-y-1 hover:border-[#fd3661]/50 hover:shadow-xl hover:shadow-[#fd3661]/10 dark:border-slate-800 dark:bg-slate-900">
                {item.image && (
                  <div className="aspect-[3/2] overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <img src={item.image} alt={item.imageAlt} width="720" height="480" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
                  </div>
                )}
                <div className="flex h-full flex-col p-8">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fd3661]/10 text-[#fd3661] transition-colors group-hover:bg-[#fd3661] group-hover:text-white">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h2 className="mt-7 text-2xl font-black leading-tight text-slate-900 transition-colors group-hover:text-[#fd3661] dark:text-white">{item.title}</h2>
                  <p className="mt-4 flex-1 leading-relaxed text-slate-600 dark:text-slate-400">{item.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.tags.map((tag) => <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{tag}</span>)}
                  </div>
                  <span className="mt-8 inline-flex items-center gap-2 font-black text-[#fd3661]">
                    Ver case completo
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <section className="mt-16 rounded-3xl bg-slate-900 p-8 text-white md:p-10">
          <div className="flex items-start gap-4">
            <CheckCircle2 className="mt-1 h-7 w-7 flex-shrink-0 text-[#fd3661]" />
            <div>
              <span className="section-badge section-badge-dark">Critério editorial</span>
              <h2 className="mt-5 text-3xl font-black">Critério editorial dos cases</h2>
              <p className="mt-4 max-w-3xl leading-relaxed text-slate-300">Cada página separa claramente o que foi entregue, quais evidências existem e quais resultados não estão sendo afirmados. Essa estrutura evita transformar portfólio em propaganda sem comprovação.</p>
              <Link to="/provas-comerciais" className="mt-7 inline-flex items-center gap-2 font-black text-[#fd3661]">
                Ver resultados, evidências e depoimentos <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>
      </section>

      <ConceptCases />
    </main>
  );
}
