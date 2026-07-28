import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpenCheck, CheckCircle2, ExternalLink } from 'lucide-react';
import { applySeoMeta, createJsonLdScript, restoreDefaultSeoMeta } from '../lib/seoMeta';

type ArticleSection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

type Reference = {
  label: string;
  url: string;
};

type RelatedLink = {
  label: string;
  path: string;
};

export type EditorialArticlePageProps = {
  slug: string;
  title: string;
  metaDescription: string;
  category: string;
  dateLabel: string;
  datePublished: string;
  dateModified: string;
  introduction: string;
  directAnswer: string;
  sections: ArticleSection[];
  references: Reference[];
  relatedLinks: RelatedLink[];
  keywords: string[];
};

export default function EditorialArticlePage({
  slug,
  title,
  metaDescription,
  category,
  dateLabel,
  datePublished,
  dateModified,
  introduction,
  directAnswer,
  sections,
  references,
  relatedLinks,
  keywords
}: EditorialArticlePageProps) {
  const routePath = `/insights/${slug}`;
  const canonicalUrl = `https://www.coutsolutions.com.br${routePath}`;

  useEffect(() => {
    const cleanupSeo = applySeoMeta({
      title: `${title} | Cout Solutions`,
      description: metaDescription,
      canonicalUrl,
      ogImage: ''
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
          '@id': `${canonicalUrl}#article`,
          headline: title,
          description: metaDescription,
          url: canonicalUrl,
          inLanguage: 'pt-BR',
          datePublished,
          dateModified,
          isAccessibleForFree: true,
          keywords,
          author: { '@id': 'https://www.coutsolutions.com.br/autor/philipe-coutinho#person' },
          publisher: { '@id': 'https://www.coutsolutions.com.br/#organization' },
          citation: references.map((reference) => reference.url),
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
            { '@type': 'ListItem', position: 2, name: 'Insights', item: 'https://www.coutsolutions.com.br/insights' },
            { '@type': 'ListItem', position: 3, name: title, item: canonicalUrl }
          ]
        }
      ]
    };

    const cleanupJsonLd = staticSchemaMatchesRoute
      ? () => staticRouteSchema?.remove()
      : createJsonLdScript(`json-ld-article-${slug}`, schema);

    return () => {
      cleanupJsonLd();
      cleanupSeo();
      restoreDefaultSeoMeta();
    };
  }, [canonicalUrl, dateModified, datePublished, keywords, metaDescription, references, routePath, slug, title]);

  return (
    <article className="mx-auto max-w-4xl px-6 py-20 lg:px-10 lg:py-24">
      <Link to="/insights" className="inline-flex items-center gap-2 text-sm font-bold text-[#fd3661]">
        Voltar para insights
      </Link>

      <header className="mt-8">
        <div className="flex flex-wrap items-center gap-3 text-xs font-black uppercase tracking-[0.22em] text-[#fd3661]">
          <span>{category}</span>
          <span className="text-slate-400 dark:text-slate-500">{dateLabel}</span>
        </div>
        <h1 className="mt-5 text-4xl font-black leading-tight tracking-tight text-slate-900 md:text-5xl dark:text-white">{title}</h1>
        <p className="mt-7 text-xl leading-relaxed text-slate-600 dark:text-slate-400">{introduction}</p>
        <p className="mt-5 text-sm font-semibold text-slate-500 dark:text-slate-400">
          Por <Link to="/autor/philipe-coutinho" className="text-[#fd3661] hover:underline">Philipe Coutinho</Link>, fundador da Cout Solutions.
        </p>
      </header>

      <section className="mt-12 rounded-3xl border border-[#fd3661]/25 bg-[#fd3661]/5 p-8" aria-labelledby="direct-answer-title">
        <div className="flex items-center gap-3 text-[#fd3661]">
          <BookOpenCheck className="h-6 w-6" />
          <h2 id="direct-answer-title" className="text-xl font-black">Resposta direta</h2>
        </div>
        <p className="mt-5 text-lg font-semibold leading-relaxed text-slate-900 dark:text-white">{directAnswer}</p>
      </section>

      <div className="prose prose-slate mt-14 max-w-none dark:prose-invert">
        {sections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.bullets && (
              <ul>
                {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            )}
          </section>
        ))}
      </div>

      <section className="mt-14 rounded-3xl border border-slate-200 bg-slate-50 p-8 dark:border-slate-800 dark:bg-slate-900" aria-labelledby="references-title">
        <h2 id="references-title" className="text-2xl font-black text-slate-900 dark:text-white">Fontes consultadas</h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          As referências abaixo são fontes oficiais utilizadas para sustentar definições de mensuração, busca e eventos. Elas não comprovam resultados particulares da Cout Solutions.
        </p>
        <ul className="mt-6 space-y-4">
          {references.map((reference) => (
            <li key={reference.url}>
              <a href={reference.url} target="_blank" rel="noopener noreferrer" className="group inline-flex items-start gap-2 font-semibold leading-relaxed text-slate-800 hover:text-[#fd3661] dark:text-slate-200">
                <ExternalLink className="mt-1 h-4 w-4 flex-shrink-0" />
                <span>{reference.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14 border-t border-slate-200 pt-10 dark:border-slate-800">
        <h2 className="text-2xl font-black text-slate-900 dark:text-white">Próximas leituras</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {relatedLinks.map((link) => (
            <Link key={link.path} to={link.path} className="group flex items-center justify-between rounded-2xl border border-slate-200 p-5 font-bold text-slate-900 transition-all hover:border-[#fd3661]/50 hover:text-[#fd3661] dark:border-slate-800 dark:text-white">
              <span>{link.label}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-14 rounded-3xl bg-slate-900 p-8 text-white">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-1 h-6 w-6 flex-shrink-0 text-[#fd3661]" />
          <div>
            <h2 className="text-2xl font-black">Precisa transformar mensuração em decisão?</h2>
            <p className="mt-3 leading-relaxed text-slate-300">A análise inicial organiza objetivos, páginas, eventos e origem dos contatos antes de recomendar novas campanhas ou automações.</p>
            <Link to="/#contact" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#fd3661] px-6 py-4 font-black text-white hover:bg-red-600">
              Solicitar diagnóstico
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
