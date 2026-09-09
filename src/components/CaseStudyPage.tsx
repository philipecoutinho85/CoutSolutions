import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FileCheck2, LockKeyhole, ShieldCheck, Workflow } from 'lucide-react';
import { applySeoMeta, createJsonLdScript, restoreDefaultSeoMeta } from '../lib/seoMeta';

type RelatedLink = { label: string; path: string };

export type CaseStudyPageProps = {
  slug: string;
  title: string;
  metaDescription: string;
  eyebrow: string;
  summary: string;
  sector: string;
  confidentialityNote: string;
  challenge: string[];
  strategy: string[];
  flow: string[];
  deliverables: string[];
  evidence: string[];
  limitations: string[];
  relatedLinks: RelatedLink[];
  keywords: string[];
  datePublished: string;
  dateModified: string;
  heroImage?: string;
  heroImageAlt?: string;
  heroImageCaption?: string;
};

export default function CaseStudyPage({
  slug,
  title,
  metaDescription,
  eyebrow,
  summary,
  sector,
  confidentialityNote,
  challenge,
  strategy,
  flow,
  deliverables,
  evidence,
  limitations,
  relatedLinks,
  keywords,
  datePublished,
  dateModified,
  heroImage,
  heroImageAlt,
  heroImageCaption
}: CaseStudyPageProps) {
  const routePath = `/cases/${slug}`;
  const canonicalUrl = `https://www.coutsolutions.com.br${routePath}`;
  const absoluteHeroImage = heroImage ? `https://www.coutsolutions.com.br${heroImage}` : undefined;

  useEffect(() => {
    const cleanupSeo = applySeoMeta({ title: `${title} | Cout Solutions`, description: metaDescription, canonicalUrl, ogImage: absoluteHeroImage ?? '' });
    const staticRouteSchema = document.querySelector<HTMLScriptElement>('#seo-static-route-schema');
    const staticSchemaMatchesRoute = staticRouteSchema?.dataset.route === routePath;
    if (staticRouteSchema && !staticSchemaMatchesRoute) staticRouteSchema.remove();

    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          '@id': `${canonicalUrl}#case-study`,
          headline: title,
          description: metaDescription,
          url: canonicalUrl,
          inLanguage: 'pt-BR',
          datePublished,
          dateModified,
          isAccessibleForFree: true,
          keywords,
          ...(absoluteHeroImage ? { image: absoluteHeroImage } : {}),
          author: { '@id': 'https://www.coutsolutions.com.br/#philipe-coutinho' },
          publisher: { '@id': 'https://www.coutsolutions.com.br/#organization' },
          about: keywords.map((name) => ({ '@type': 'Thing', name })),
          mainEntityOfPage: { '@id': `${canonicalUrl}#webpage` }
        },
        {
          '@type': 'WebPage',
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: title,
          description: metaDescription,
          inLanguage: 'pt-BR',
          isPartOf: { '@id': 'https://www.coutsolutions.com.br/#website' },
          breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` }
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumb`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://www.coutsolutions.com.br/' },
            { '@type': 'ListItem', position: 2, name: 'Cases', item: 'https://www.coutsolutions.com.br/cases' },
            { '@type': 'ListItem', position: 3, name: title, item: canonicalUrl }
          ]
        }
      ]
    };

    const cleanupJsonLd = staticSchemaMatchesRoute ? () => staticRouteSchema?.remove() : createJsonLdScript(`json-ld-case-${slug}`, schema);
    return () => { cleanupJsonLd(); cleanupSeo(); restoreDefaultSeoMeta(); };
  }, [absoluteHeroImage, canonicalUrl, dateModified, datePublished, keywords, metaDescription, routePath, slug, title]);

  return (
    <article className="internal-template case-study-template">
      <header className="border-b border-white/10 px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
          <div>
            <Link to="/cases" className="inline-flex items-center gap-2 text-sm font-semibold text-[#fd3661]">← Voltar para cases</Link>
            <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em]"><span className="text-[#fd3661]">{eyebrow}</span><span className="text-zinc-500">{sector}</span></div>
            <h1 className="mt-6 max-w-5xl text-4xl sm:text-5xl lg:text-7xl">{title}</h1>
            <p className="mt-7 max-w-4xl text-lg leading-relaxed text-zinc-400 sm:text-xl">{summary}</p>
          </div>
          <div className="rounded-[1.7rem] border border-white/10 bg-white/[0.035] p-6">
            <div className="flex items-start gap-3"><LockKeyhole className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#fd3661]" /><div><span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#fd3661]">Transparência do case</span><p className="mt-3 text-sm leading-relaxed text-zinc-400">{confidentialityNote}</p></div></div>
          </div>
        </div>
      </header>

      {heroImage && <figure className="mx-auto max-w-7xl px-6 pt-12 lg:px-10 lg:pt-16"><div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03]"><img src={heroImage} alt={heroImageAlt ?? ''} className="aspect-[3/2] h-auto w-full object-cover" width="720" height="480" decoding="async" fetchPriority="high" /></div>{heroImageCaption && <figcaption className="mx-auto mt-4 max-w-4xl text-center text-sm leading-relaxed text-zinc-500">{heroImageCaption}</figcaption>}</figure>}

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
        <section className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.025] p-8 sm:p-10"><span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fd3661]">01 · O desafio</span><div className="mt-6 space-y-4 text-base leading-relaxed text-zinc-400">{challenge.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></div>
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.055] p-8 sm:p-10"><span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fd3661]">02 · A estratégia</span><div className="mt-6 space-y-4 text-base leading-relaxed text-zinc-300">{strategy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></div>
        </section>

        <section className="mt-20" aria-labelledby="case-flow-title"><div className="flex items-center gap-3"><Workflow className="h-6 w-6 text-[#fd3661]" /><span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fd3661]">03 · Arquitetura</span></div><h2 id="case-flow-title" className="mt-4 text-3xl sm:text-5xl">Arquitetura da solução</h2><p className="mt-5 max-w-3xl leading-relaxed text-zinc-400">{heroImage ? 'A imagem acima é conceitual e aprovada. O fluxo abaixo representa a arquitetura técnica documentada.' : 'O fluxo abaixo é uma representação técnica em HTML. Nenhuma interface de cliente foi publicada sem autorização.'}</p><ol className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{flow.map((step, index) => <li key={step} className="rounded-2xl border border-white/10 bg-white/[0.025] p-6"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#fd3661] text-sm font-bold text-white">{index + 1}</span><p className="mt-5 font-semibold leading-relaxed text-white">{step}</p></li>)}</ol></section>

        <section className="mt-20 grid gap-8 lg:grid-cols-2">
          <div><div className="flex items-center gap-3"><FileCheck2 className="h-6 w-6 text-[#fd3661]" /><h2 className="text-3xl sm:text-4xl">Entregas verificáveis</h2></div><ul className="mt-7 space-y-4">{deliverables.map((item) => <li key={item} className="flex items-start gap-3"><CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#fd3661]" /><span className="leading-relaxed text-zinc-400">{item}</span></li>)}</ul></div>
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.035] p-8"><div className="flex items-center gap-3"><ShieldCheck className="h-6 w-6 text-[#fd3661]" /><h2 className="text-2xl">Evidências disponíveis</h2></div><ul className="mt-6 space-y-4">{evidence.map((item) => <li key={item} className="flex items-start gap-3"><CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-400" /><span className="leading-relaxed text-zinc-400">{item}</span></li>)}</ul></div>
        </section>

        <section className="mt-20 rounded-[2rem] border border-white/10 bg-white/[0.02] p-8 sm:p-10"><span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fd3661]">Limites</span><h2 className="mt-4 text-3xl">O que não está sendo afirmado</h2><ul className="mt-6 space-y-3">{limitations.map((item) => <li key={item} className="leading-relaxed text-zinc-400">• {item}</li>)}</ul></section>

        <section className="mt-20 border-t border-white/10 pt-12"><h2 className="text-3xl">Conteúdos relacionados</h2><div className="mt-6 grid gap-4 md:grid-cols-2">{relatedLinks.map((link) => <Link key={link.path} to={link.path} className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-5 font-semibold text-white transition-all hover:border-[#fd3661]/50"><span>{link.label}</span><ArrowRight className="h-4 w-4 text-[#fd3661] transition-transform group-hover:translate-x-1" /></Link>)}</div></section>

        <section className="mt-20 rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_90%_10%,rgba(253,54,97,.2),transparent_18rem)] p-8 sm:p-10"><span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fd3661]">Próximo passo</span><h2 className="mt-4 max-w-3xl text-3xl sm:text-4xl">Sua operação precisa organizar experiência, dados e atendimento?</h2><p className="mt-5 max-w-3xl leading-relaxed text-zinc-400">O diagnóstico inicial identifica gargalos, perda de contexto, retrabalho e quais integrações realmente precisam ser priorizadas.</p><Link to="/#contact" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#fd3661] px-6 py-4 font-semibold text-white">Solicitar diagnóstico<ArrowRight className="h-5 w-5" /></Link></section>
      </div>
    </article>
  );
}
