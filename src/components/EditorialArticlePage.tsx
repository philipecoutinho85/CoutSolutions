import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpenCheck, CheckCircle2, ExternalLink, ListTree, RefreshCw } from 'lucide-react';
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

const contextualInternalLinks = [
  { pattern: /SEO em Niterói/i, path: '/seo-em-niteroi' },
  { pattern: /SEO local/i, path: '/servicos/seo' },
  { pattern: /criação de sites/i, path: '/servicos/criacao-de-sites' },
  { pattern: /landing pages?/i, path: '/insights/site-institucional-ou-landing-page' },
  { pattern: /tráfego pago/i, path: '/servicos/trafego-pago' },
  { pattern: /automação com (?:inteligência artificial|IA)/i, path: '/servicos/automacao-com-ia' },
  { pattern: /aplicativos? mobile/i, path: '/servicos/aplicativos-mobile' },
  { pattern: /soluções? em nuvem/i, path: '/servicos/solucoes-em-nuvem' },
  { pattern: /mensuração/i, path: '/insights/como-medir-site-gera-oportunidades' }
];

function createSectionId(title: string, index: number) {
  const normalized = title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  return `${normalized || 'secao'}-${index + 1}`;
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(new Date(`${date}T00:00:00Z`));
}

function renderParagraphWithInternalLink(text: string, usedPaths: Set<string>) {
  for (const link of contextualInternalLinks) {
    if (usedPaths.has(link.path)) continue;
    const match = text.match(link.pattern);
    if (!match || match.index === undefined) continue;

    usedPaths.add(link.path);
    const start = match.index;
    const end = start + match[0].length;

    return (
      <p>
        {text.slice(0, start)}
        <Link to={link.path} className="font-semibold text-[#fd3661] underline decoration-[#fd3661]/30 underline-offset-4 hover:decoration-[#fd3661]">
          {text.slice(start, end)}
        </Link>
        {text.slice(end)}
      </p>
    );
  }

  return <p>{text}</p>;
}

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
  const sectionIds = sections.map((section, index) => createSectionId(section.title, index));
  const wordCount = [title, introduction, directAnswer, ...sections.flatMap((section) => [section.title, ...section.paragraphs, ...(section.bullets || [])])]
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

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
          articleSection: category,
          wordCount,
          isAccessibleForFree: true,
          keywords,
          about: keywords.map((name) => ({ '@type': 'Thing', name })),
          author: {
            '@type': 'Person',
            '@id': 'https://www.coutsolutions.com.br/#philipe-coutinho',
            name: 'Philipe Coutinho',
            url: 'https://www.coutsolutions.com.br/autor/philipe-coutinho'
          },
          publisher: {
            '@type': 'Organization',
            '@id': 'https://www.coutsolutions.com.br/#organization',
            name: 'Cout Solutions',
            url: 'https://www.coutsolutions.com.br/',
            logo: {
              '@type': 'ImageObject',
              url: 'https://www.coutsolutions.com.br/logo.svg'
            }
          },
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
  }, [canonicalUrl, category, dateModified, datePublished, keywords, metaDescription, references, routePath, slug, title, wordCount]);

  const usedInlineLinks = new Set<string>();

  return (
    <article className="mx-auto max-w-4xl px-6 py-20 lg:px-10 lg:py-24">
      <Link to="/insights" className="inline-flex items-center gap-2 text-sm font-bold text-[#fd3661]">
        Voltar para insights
      </Link>

      <header className="mt-8">
        <div className="flex flex-wrap items-center gap-3 text-xs font-black uppercase tracking-[0.22em] text-[#fd3661]">
          <span>{category}</span>
          <span className="text-slate-400">{dateLabel}</span>
        </div>
        <h1 className="mt-5 text-4xl font-black leading-tight tracking-tight text-slate-900 md:text-5xl">{title}</h1>
        <p className="mt-7 text-xl leading-relaxed text-slate-600">{introduction}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-semibold text-slate-500">
          <span>
            Por <Link to="/autor/philipe-coutinho" className="text-slate-700 underline decoration-slate-300 underline-offset-4 hover:text-[#fd3661]">Philipe Coutinho</Link>, fundador da Cout Solutions.
          </span>
          <span aria-hidden="true">•</span>
          <span className="inline-flex items-center gap-1.5"><RefreshCw className="h-4 w-4 text-[#fd3661]" /> Atualizado em <time dateTime={dateModified}>{formatDate(dateModified)}</time></span>
        </div>
      </header>

      <section className="mt-12 rounded-3xl border border-[#fd3661]/25 bg-[#fd3661]/5 p-8" aria-labelledby="direct-answer-title">
        <div className="flex items-center gap-3 text-[#fd3661]">
          <BookOpenCheck className="h-6 w-6" />
          <h2 id="direct-answer-title" className="text-xl font-black">Resposta direta</h2>
        </div>
        <p className="mt-5 text-lg font-semibold leading-relaxed text-slate-900">{directAnswer}</p>
      </section>

      <nav className="mt-10 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm" aria-label="Índice do artigo">
        <div className="flex items-center gap-3 text-slate-950">
          <ListTree className="h-5 w-5 text-[#fd3661]" />
          <h2 className="text-xl font-black">Neste artigo</h2>
        </div>
        <ol className="mt-5 grid gap-3 sm:grid-cols-2">
          {sections.map((section, index) => (
            <li key={section.title}>
              <a href={`#${sectionIds[index]}`} className="group inline-flex items-start gap-2 text-sm font-semibold leading-relaxed text-slate-700 hover:text-[#fd3661]">
                <span className="mt-0.5 text-[#fd3661]">{String(index + 1).padStart(2, '0')}.</span>
                <span className="underline decoration-slate-200 underline-offset-4 group-hover:decoration-[#fd3661]/50">{section.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="prose prose-slate mt-14 max-w-none prose-headings:scroll-mt-28">
        {sections.map((section, index) => (
          <section key={section.title} aria-labelledby={sectionIds[index]}>
            <h2 id={sectionIds[index]}>{section.title}</h2>
            {section.paragraphs.map((paragraph) => (
              <div key={paragraph}>{renderParagraphWithInternalLink(paragraph, usedInlineLinks)}</div>
            ))}
            {section.bullets && (
              <ul>
                {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            )}
          </section>
        ))}
      </div>

      <section className="mt-14 rounded-3xl border border-slate-200 bg-slate-50 p-8" aria-labelledby="references-title">
        <h2 id="references-title" className="text-2xl font-black text-slate-900">Fontes consultadas</h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          As referências abaixo são fontes oficiais utilizadas para sustentar definições, critérios técnicos e boas práticas. Elas não comprovam resultados particulares da Cout Solutions.
        </p>
        <ul className="mt-6 space-y-4">
          {references.map((reference) => (
            <li key={reference.url}>
              <a href={reference.url} target="_blank" rel="noopener noreferrer external" className="group inline-flex items-start gap-2 font-semibold leading-relaxed text-slate-800 hover:text-[#fd3661]">
                <ExternalLink className="mt-1 h-4 w-4 flex-shrink-0" />
                <span>{reference.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14 border-t border-slate-200 pt-10">
        <h2 className="text-2xl font-black text-slate-900">Próximas leituras</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {relatedLinks.map((link) => (
            <Link key={link.path} to={link.path} className="group flex items-center justify-between rounded-2xl border border-slate-200 p-5 font-bold text-slate-900 transition-all hover:border-[#fd3661]/50 hover:text-[#fd3661]">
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
            <h2 className="text-2xl font-black">Precisa transformar análise em decisão?</h2>
            <p className="mt-3 leading-relaxed text-slate-300">A análise inicial organiza objetivo, presença digital, páginas, mensuração e prioridades antes de recomendar novas campanhas, conteúdo ou automações.</p>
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
