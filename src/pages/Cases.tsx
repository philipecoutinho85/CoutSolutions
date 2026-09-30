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
                itemListElement: cases.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.title, url: `https://www.coutsolutions.com.br${item.path}` }))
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

    return () => { cleanupJsonLd(); cleanupSeo(); restoreDefaultSeoMeta(); };
  }, []);

  return (
    <main className="internal-template">
      <section className="border-b border-white/10 px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_.72fr] lg:items-end">
          <div>
            <span className="section-badge section-badge-dark">Evidência de execução</span>
            <h1 className="mt-7 max-w-5xl text-4xl sm:text-5xl lg:text-7xl">Do problema à arquitetura. Da arquitetura à entrega.</h1>
          </div>
          <div>
            <p className="text-lg leading-relaxed text-zinc-400">Os projetos foram anonimizados para preservar informações comerciais. Cada case explica desafio, raciocínio, arquitetura, entregas e limites sem inventar métricas ou resultados.</p>
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm leading-relaxed"><LockKeyhole className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#fd3661]" /><p className="text-zinc-400">Representações visuais conceituais são identificadas explicitamente. O que é real, anonimizado ou conceitual permanece separado.</p></div>
          </div>
        </div>
      </section>

      <section id="real-cases" className="mx-auto max-w-7xl scroll-mt-28 px-6 py-16 lg:px-10 lg:py-24" aria-labelledby="real-cases-title">
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div><span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#fd3661]">Cases reais anonimizados</span><h2 id="real-cases-title" className="mt-4 text-3xl sm:text-5xl">Execução documentada.</h2></div><p className="max-w-xl text-sm leading-relaxed text-zinc-500">A prova não está em uma frase de efeito. Está na forma como o problema foi estruturado e na capacidade de mostrar o que realmente foi entregue.</p></div>

        <div className="grid gap-6 lg:grid-cols-2">
          {cases.map((item, index) => {
            const Icon = item.icon;
            return (
              <Link key={item.path} to={item.path} className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] transition-all hover:-translate-y-1 hover:border-[#fd3661]/45 hover:bg-white/[0.045]">
                {item.image && <div className="aspect-[3/2] overflow-hidden bg-white/[0.03]"><img src={item.image} alt={item.imageAlt} width="720" height="480" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" /></div>}
                <div className="flex h-full flex-col p-8">
                  <div className="flex items-center justify-between"><div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#fd3661]/35 bg-[#fd3661]/10 text-[#fd3661]"><Icon className="h-6 w-6" /></div><span className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">0{index + 1}</span></div>
                  <h3 className="mt-7 text-3xl leading-tight transition-colors group-hover:text-[#fd3661]">{item.title}</h3>
                  <p className="mt-4 flex-1 leading-relaxed text-zinc-400">{item.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">{item.tags.map((tag) => <span key={tag} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-semibold text-zinc-300">{tag}</span>)}</div>
                  <span className="mt-8 inline-flex items-center gap-2 font-semibold text-[#fd3661]">Ver case completo<ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" /></span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-14 rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_90%_10%,rgba(253,54,97,.16),transparent_18rem)] p-8 sm:p-10">
          <div className="flex items-start gap-4"><CheckCircle2 className="mt-1 h-7 w-7 flex-shrink-0 text-[#fd3661]" /><div><span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#fd3661]">Critério editorial</span><h2 className="mt-4 text-3xl">Portfólio com contexto, não apenas vitrine.</h2><p className="mt-4 max-w-3xl leading-relaxed text-zinc-400">Cada página separa claramente o que foi entregue, quais evidências existem e quais resultados não estão sendo afirmados. A intenção é permitir avaliação de raciocínio, execução e integridade.</p><Link to="/cases/funil-digital-rastreamento-origem" className="mt-7 inline-flex items-center gap-2 font-semibold text-[#fd3661]">Abrir case de rastreamento e roteamento <ArrowRight className="h-5 w-5" /></Link></div></div>
        </div>
      </section>

      <ConceptCases />
    </main>
  );
}
