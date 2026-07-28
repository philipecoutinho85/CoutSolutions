import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FileCheck2, LockKeyhole, ShieldCheck, Workflow } from 'lucide-react';
import { applySeoMeta, createJsonLdScript, restoreDefaultSeoMeta } from '../lib/seoMeta';

type RelatedLink = {
  label: string;
  path: string;
};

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
  const absoluteHeroImage = heroImage
    ? `https://www.coutsolutions.com.br${heroImage}`
    : undefined;

  useEffect(() => {
    const cleanupSeo = applySeoMeta({
      title: `${title} | Cout Solutions`,
      description: metaDescription,
      canonicalUrl,
      ogImage: absoluteHeroImage ?? ''
    });

    const staticRouteSchema = document.querySelector<HTMLScriptElement>('#seo-static-route-schema');
    const staticSchemaMatchesRoute = staticRouteSchema?.dataset.route === routePath;

    if (staticRouteSchema && !staticSchemaMatchesRoute) {
      staticRouteSchema.remove();
    }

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

    const cleanupJsonLd = staticSchemaMatchesRoute
      ? () => staticRouteSchema?.remove()
      : createJsonLdScript(`json-ld-case-${slug}`, schema);

    return () => {
      cleanupJsonLd();
      cleanupSeo();
      restoreDefaultSeoMeta();
    };
  }, [absoluteHeroImage, canonicalUrl, dateModified, datePublished, keywords, metaDescription, routePath, slug, title]);

  return (
    <article className="bg-white dark:bg-slate-950">
      <header className="border-b border-slate-200 bg-slate-50 px-6 py-20 dark:border-slate-800 dark:bg-slate-900/50 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-5xl">
          <Link to="/cases" className="inline-flex items-center gap-2 text-sm font-bold text-[#fd3661]">
            Voltar para cases
          </Link>
          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-black uppercase tracking-[0.2em] text-[#fd3661]">
            <span>{eyebrow}</span>
            <span className="text-slate-400 dark:text-slate-500">{sector}</span>
          </div>
          <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            {title}
          </h1>
          <p className="mt-7 max-w-4xl text-xl leading-relaxed text-slate-600 dark:text-slate-400">{summary}</p>

          <div className="mt-8 flex max-w-4xl items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/20 dark:text-amber-100">
            <LockKeyhole className="mt-0.5 h-5 w-5 flex-shrink-0" />
            <p>{confidentialityNote}</p>
          </div>
        </div>
      </header>

      {heroImage && (
        <figure className="mx-auto max-w-6xl px-6 pt-12 lg:px-10 lg:pt-16">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-2xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900">
            <img
              src={heroImage}
              alt={heroImageAlt ?? ''}
              className="aspect-[3/2] h-auto w-full object-cover"
              width="720"
              height="480"
              decoding="async"
              fetchPriority="high"
            />
          </div>
          {heroImageCaption && (
            <figcaption className="mx-auto mt-4 max-w-4xl text-center text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              {heroImageCaption}
            </figcaption>
          )}
        </figure>
      )}

      <div className="mx-auto max-w-5xl px-6 py-16 lg:px-10 lg:py-20">
        <section className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 p-8 dark:border-slate-800">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">O desafio</h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              {challenge.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
          <div className="rounded-3xl bg-slate-900 p-8 text-white">
            <h2 className="text-2xl font-black">A estratégia</h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-300">
              {strategy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </section>

        <section className="mt-16" aria-labelledby="case-flow-title">
          <div className="flex items-center gap-3">
            <Workflow className="h-6 w-6 text-[#fd3661]" />
            <h2 id="case-flow-title" className="text-3xl font-black text-slate-900 dark:text-white">Arquitetura da solução</h2>
          </div>
          <p className="mt-4 max-w-3xl leading-relaxed text-slate-600 dark:text-slate-400">
            {heroImage
              ? 'A imagem acima é conceitual e aprovada. O fluxo abaixo é a representação técnica verificável em HTML/CSS.'
              : 'O fluxo abaixo é uma representação técnica em HTML. Nenhuma fotografia ou interface de cliente foi publicada sem autorização.'}
          </p>
          <ol className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {flow.map((step, index) => (
              <li key={step} className="relative rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#fd3661] text-sm font-black text-white">{index + 1}</span>
                <p className="mt-5 font-bold leading-relaxed text-slate-900 dark:text-white">{step}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16 grid gap-8 lg:grid-cols-2">
          <div>
            <div className="flex items-center gap-3">
              <FileCheck2 className="h-6 w-6 text-[#fd3661]" />
              <h2 className="text-3xl font-black text-slate-900 dark:text-white">Entregas verificáveis</h2>
            </div>
            <ul className="mt-7 space-y-4">
              {deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-600 dark:text-slate-400">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#fd3661]" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-6 w-6 text-[#fd3661]" />
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">Evidências disponíveis</h2>
            </div>
            <ul className="mt-6 space-y-4">
              {evidence.map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-600 dark:text-slate-400">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-500" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-16 rounded-3xl border border-slate-200 p-8 dark:border-slate-800">
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">Limites do que está sendo afirmado</h2>
          <ul className="mt-6 space-y-3 text-slate-600 dark:text-slate-400">
            {limitations.map((item) => <li key={item} className="leading-relaxed">• {item}</li>)}
          </ul>
        </section>

        <section className="mt-16 border-t border-slate-200 pt-12 dark:border-slate-800">
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">Conteúdos relacionados</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {relatedLinks.map((link) => (
              <Link key={link.path} to={link.path} className="group flex items-center justify-between rounded-2xl border border-slate-200 p-5 font-bold text-slate-900 transition-all hover:border-[#fd3661]/50 hover:text-[#fd3661] dark:border-slate-800 dark:text-white">
                <span>{link.label}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-3xl bg-slate-900 p-8 text-white md:p-10">
          <h2 className="text-3xl font-black">Sua operação precisa organizar página, origem e atendimento?</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-slate-300">
            O diagnóstico inicial identifica onde o lead perde contexto, em qual etapa ocorre retrabalho e quais integrações realmente precisam ser priorizadas.
          </p>
          <Link to="/#contact" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#fd3661] px-6 py-4 font-black text-white transition-colors hover:bg-red-600">
            Solicitar diagnóstico
            <ArrowRight className="h-5 w-5" />
          </Link>
        </section>
      </div>
    </article>
  );
}
