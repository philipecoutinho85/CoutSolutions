import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, LockKeyhole, Route, Workflow } from 'lucide-react';
import { commercialCases } from '../data/commercialCases';
import ConceptCases from '../components/ConceptCases';
import { applySeoMeta, createJsonLdScript, restoreDefaultSeoMeta, useSeoEffect } from '../lib/seoMeta';

const cases: {title:string; description:string; path:string; icon:typeof Workflow; image?:string; imageAlt?:string; tags:string[]}[] = [
  ...commercialCases.map(p => ({title:p.name, description:p.intro, path:'/cases/'+p.slug, icon:Workflow, image:p.logo || undefined, imageAlt:'Logotipo de '+p.name, tags:[p.sector, p.status]})),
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
  const [filter, setFilter] = useState('Todos');
  const filters = ['Todos', 'Sites', 'E-commerce', 'Portal de crowdfunding', 'Automação e CRM'];
  const visibleCases = cases.filter(item => filter === 'Todos' || (filter === 'Automação e CRM' ? item.tags.some(tag => /CRM|API/.test(tag)) : filter === 'Sites' ? item.tags.some(tag => /site/i.test(tag)) : item.tags.includes(filter)));
  const canonicalUrl = 'https://www.coutsolutions.com.br/cases';

  useSeoEffect(() => {
    const cleanupSeo = applySeoMeta({
      title: 'Cases de Sites, Automação e Integração | Cout Solutions',
      description: 'Conheça projetos reais da Cout Solutions: Pascual Saúde, Podology Brasil, Raiz Token, Casa Niterói, Too Clean e cases de sites, automação e integração, com autoria e escopo documentados.',
      canonicalUrl,
      ogImage: 'https://www.coutsolutions.com.br/logo.svg'
    });

    const cleanupJsonLd = createJsonLdScript('json-ld-cases-index', {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'CollectionPage',
              '@id': `${canonicalUrl}#webpage`,
              url: canonicalUrl,
              name: 'Cases da Cout Solutions',
              description: 'Projetos identificados e cases anonimizados de sites, automação e integração.',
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
            <p className="text-lg leading-relaxed text-zinc-400">Pascual Saúde e Podology Brasil apresentam sites para negócios de saúde em Niterói. A Raiz Token apresenta um portal de crowdfunding e a Casa Niterói, um e-commerce de mobiliário. A Too Clean integra o portfólio de criação de sites para serviços. Wagner Moraes integra o portfólio com site e comunicação visual; Fernandes Lopes, com site e CRM; e Natalie Barbosa Advocacia, com criação de site. Os demais projetos de automação e CRM preservam informações comerciais por meio de anonimização.</p>
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm leading-relaxed"><LockKeyhole className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#fd3661]" /><p className="text-zinc-400">Os projetos identificados usam logotipos com divulgação autorizada. Imagens conceituais dos demais cases são identificadas em suas páginas.</p></div>
          </div>
        </div>
      </section>

      <section id="real-cases" className="mx-auto max-w-7xl scroll-mt-28 px-6 py-16 lg:px-10 lg:py-24" aria-labelledby="real-cases-title">
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div><span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#fd3661]">Projetos reais e execução documentada</span><h2 id="real-cases-title" className="mt-4 text-3xl sm:text-5xl">Execução documentada.</h2></div><p className="max-w-xl text-sm leading-relaxed text-zinc-500">A prova não está em uma frase de efeito. Está na forma como o problema foi estruturado e na capacidade de mostrar o que realmente foi entregue.</p></div>

        <div role="group" aria-label="Filtrar por tipo de projeto" className="mb-6 flex flex-wrap gap-2">
          {filters.map(value => <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)} className={`min-h-11 rounded-full border px-4 py-2 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff8da5] ${filter === value ? 'border-[#ff8da5] bg-[#fd3661]/15 text-white' : 'border-white/20 text-zinc-300 hover:border-[#ff8da5]'}`}>{value}</button>)}
        </div>
        <p aria-live="polite" className="mb-5 text-sm text-zinc-400">{visibleCases.length} {visibleCases.length === 1 ? 'projeto' : 'projetos'}</p>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCases.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.path} to={item.path} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-all hover:border-[#fd3661]/45 hover:bg-white/[0.045] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff8da5]">
                {item.image && <div className="h-36 overflow-hidden bg-white/[0.03]"><img src={item.image} alt={item.imageAlt} width="720" height="480" loading="lazy" decoding="async" className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.02] ${/\-logo\.(png|webp)$/.test(item.image || "") ? "object-contain bg-white p-4" : "object-cover"}`} /></div>}
                <div className="flex flex-1 flex-col p-5">
                  {!item.image && <Icon aria-hidden="true" className="mb-5 h-8 w-8 text-[#ff8da5]" />}
                  <h3 className="text-xl leading-tight transition-colors group-hover:text-[#ff8da5]">{item.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-300">{item.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">{item.tags.map((tag) => <span key={tag} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-semibold text-zinc-300">{tag}</span>)}</div>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#ff8da5]">Ver case completo<ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" /></span>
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
