import { applySeoMeta, createJsonLdScript, restoreDefaultSeoMeta, useSeoEffect } from '../lib/seoMeta';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Tag } from 'lucide-react';
import { editorialArticleList } from '../data/editorialArticles.mjs';
import { leadQualificationArticle } from '../data/leadQualificationArticle.mjs';
import { salesGrowthArticle } from '../data/salesGrowthArticle.mjs';
import { claudeWatermarkArticle } from '../data/claudeWatermarkArticle.mjs';
import { sitePriceNiteroiArticle } from '../data/sitePriceNiteroiArticle.mjs';
import { googleAdsBudgetNiteroiArticle } from '../data/googleAdsBudgetNiteroiArticle.mjs';
import { googleVsMetaNiteroiArticle } from '../data/googleVsMetaNiteroiArticle.mjs';
import { paidTrafficManagementCostNiteroiArticle } from '../data/paidTrafficManagementCostNiteroiArticle.mjs';
import { agenciaVsEquipeNiteroiArticle } from '../data/agenciaVsEquipeNiteroiArticle.mjs';
import { prospectarClientesAdvocaciaArticle } from '../data/prospectarClientesAdvocaciaArticle.mjs';
import { insideSalesArticles } from '../data/insideSalesArticles.mjs';
import { agenciaMarketingCostNiteroiArticle } from '../data/agenciaMarketingCostNiteroiArticle.mjs';
import { applyArticleVisualOverrides } from '../data/articleVisualOverrides.mjs';

type Post = { slug:string; title:string; metaDescription:string; dateLabel:string; category:string; image:string; imageAlt:string; };
const posts = applyArticleVisualOverrides([...insideSalesArticles,agenciaMarketingCostNiteroiArticle,prospectarClientesAdvocaciaArticle,agenciaVsEquipeNiteroiArticle,paidTrafficManagementCostNiteroiArticle,googleVsMetaNiteroiArticle,googleAdsBudgetNiteroiArticle,sitePriceNiteroiArticle,claudeWatermarkArticle,salesGrowthArticle,leadQualificationArticle,...editorialArticleList]) as Post[];
const canonicalUrl = 'https://www.coutsolutions.com.br/insights';
const title = 'Insights sobre Marketing, SEO e Inteligência Artificial | Cout Solutions';
const description = 'Análises da Cout Solutions sobre marketing digital, SEO, tecnologia, inteligência artificial, posicionamento e crescimento empresarial.';

export default function Insights(){
  useSeoEffect(() => {
    const cleanupSeo = applySeoMeta({ title, description, canonicalUrl });
    const cleanupSchema = createJsonLdScript('json-ld-insights-index', {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'CollectionPage', '@id': `${canonicalUrl}#webpage`, url: canonicalUrl, name: title, description, inLanguage: 'pt-BR', isPartOf: { '@id': 'https://www.coutsolutions.com.br/#website' }, breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` } },
        { '@type': 'BreadcrumbList', '@id': `${canonicalUrl}#breadcrumb`, itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Cout Solutions', item: 'https://www.coutsolutions.com.br/' },
          { '@type': 'ListItem', position: 2, name: 'Insights', item: canonicalUrl }
        ] }
      ]
    });
    return () => { cleanupSchema(); cleanupSeo(); restoreDefaultSeoMeta(); };
  }, []);
  return <div className="internal-template mx-auto w-full max-w-7xl px-6 py-20 lg:px-10 lg:py-24"><header className="grid gap-8 border-b border-white/10 pb-12 lg:grid-cols-[1fr_.7fr] lg:items-end"><div><span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#fd3661]">Conteúdo estratégico</span><h1 className="mt-5 max-w-4xl text-4xl sm:text-5xl lg:text-7xl">Insights & Estratégias</h1></div><p className="max-w-xl text-lg leading-relaxed text-zinc-400 lg:justify-self-end">Análises sobre marketing, SEO, inteligência artificial, sites, dados e mensuração para decisões mais claras.</p></header><p className="mt-8 text-zinc-300">Para aplicar a leitura aos seus números, explore as <a href="/ferramentas" className="text-[#fd3661] underline">ferramentas de Growth</a> e a <a href="/ferramentas/calculadora-cac" className="text-[#fd3661] underline">calculadora de CAC</a>.</p><div className="mt-12 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">{posts.map((post,index)=><Link key={post.slug} to={`/insights/${post.slug}`} className="group relative flex h-full flex-col overflow-hidden rounded-[1.8rem] border border-white/10 bg-white/[0.03] transition-all hover:-translate-y-1 hover:border-[#fd3661]/45 hover:bg-white/[0.05]"><div className="aspect-video w-full overflow-hidden bg-white/[0.03]"><img src={post.image} alt={post.imageAlt} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]" loading={index<2?'eager':'lazy'} fetchPriority={index<2?'high':'auto'} decoding="async" referrerPolicy="no-referrer" width="1200" height="675" /></div><div className="flex flex-1 flex-col p-7"><div className="mb-5 flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-500"><span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-zinc-300"><Tag className="h-3 w-3 text-[#fd3661]" />{post.category}</span><span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" />{post.dateLabel}</span></div><h2 className="text-2xl leading-tight transition-colors group-hover:text-[#fd3661]">{post.title}</h2><p className="mt-4 line-clamp-3 text-sm leading-relaxed text-zinc-400">{post.metaDescription}</p><div className="mt-auto flex items-center gap-2 pt-7 text-sm font-semibold text-[#fd3661]">Ler artigo <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></div></div></Link>)}</div></div>}
