import '../styles/editorial-article-light.css'
import '../styles/editorial-article-contrast.css'
import '../styles/google-ads-niteroi-premium.css'
import '../styles/editorial-mobile-ebook.css'
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  ListTree,
  RefreshCw,
  Timer
} from 'lucide-react';
import { applySeoMeta, createJsonLdScript, restoreDefaultSeoMeta, useSeoEffect } from '../lib/seoMeta';

type InlineLink = {
  label: string;
  path: string;
  external?: boolean;
};

type RichParagraph =
  | string
  | {
      text: string;
      links?: InlineLink[];
    };

type ArticleSection = {
  title: string;
  paragraphs: RichParagraph[];
  bullets?: string[];
  image?: string;
  imageAlt?: string;
};

type Reference = {
  label: string;
  url: string;
};

type RelatedLink = {
  label: string;
  path: string;
};

type FAQ = {
  question: string;
  answer: string;
};

export type EditorialArticle = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  dateLabel: string;
  datePublished: string;
  dateModified: string;
  image: string;
  imageMobile?: string;
  imageAlt: string;
  introduction: string;
  directAnswer: string;
  editorialPerspective: string;
  sections: ArticleSection[];
  references: Reference[];
  relatedLinks: RelatedLink[];
  faqs: FAQ[];
  keywords: string[];
};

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

function paragraphText(paragraph: RichParagraph) {
  return typeof paragraph === 'string' ? paragraph : paragraph.text;
}

function renderLinkedText(paragraph: RichParagraph): ReactNode {
  if (typeof paragraph === 'string' || !paragraph.links?.length) {
    return paragraphText(paragraph);
  }

  const nodes: ReactNode[] = [];
  let cursor = 0;

  paragraph.links.forEach((link, index) => {
    const position = paragraph.text.indexOf(link.label, cursor);
    if (position < 0) return;

    if (position > cursor) {
      nodes.push(paragraph.text.slice(cursor, position));
    }

    const className =
      'font-semibold text-[#fd3661] underline decoration-[#fd3661]/30 underline-offset-4 transition-colors hover:decoration-[#fd3661]';

    nodes.push(
      link.external ? (
        <a
          key={`${link.path}-${index}`}
          href={link.path}
          target="_blank"
          rel="noopener noreferrer external"
          className={className}
        >
          {link.label}
        </a>
      ) : (
        <Link key={`${link.path}-${index}`} to={link.path} className={className}>
          {link.label}
        </Link>
      )
    );

    cursor = position + link.label.length;
  });

  if (cursor < paragraph.text.length) {
    nodes.push(paragraph.text.slice(cursor));
  }

  return nodes.length ? nodes : paragraph.text;
}

export default function EditorialArticlePage({ article }: { article: EditorialArticle }) {
  const routePath = `/insights/${article.slug}`;
  const canonicalUrl = `https://www.coutsolutions.com.br${routePath}`;
  const sectionIds = article.sections.map((section, index) => createSectionId(section.title, index));
  const wordCount = [
    article.title,
    article.introduction,
    article.directAnswer,
    article.editorialPerspective,
    ...article.sections.flatMap((section) => [
      section.title,
      ...section.paragraphs.map(paragraphText),
      ...(section.bullets || [])
    ]),
    ...article.faqs.flatMap((faq) => [faq.question, faq.answer])
  ]
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const readingMinutes = Math.max(4, Math.ceil(wordCount / 210));

  useSeoEffect(() => {
    const cleanupSeo = applySeoMeta({
      title: article.metaTitle,
      description: article.metaDescription,
      canonicalUrl,
      ogImage: article.image,
      ogType: 'article'
    });

    const graph: Record<string, unknown>[] = [
      {
        '@type': 'BlogPosting',
        '@id': `${canonicalUrl}#article`,
        headline: article.title,
        description: article.metaDescription,
        url: canonicalUrl,
        image: {
          '@type': 'ImageObject',
          url: new URL(article.image, canonicalUrl).href
        },
        inLanguage: 'pt-BR',
        datePublished: article.datePublished,
        dateModified: article.dateModified,
        articleSection: article.category,
        wordCount,
        timeRequired: `PT${readingMinutes}M`,
        isAccessibleForFree: true,
        keywords: article.keywords,
        about: article.keywords.map((name) => ({ '@type': 'Thing', name })),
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
        citation: article.references.map((reference) => reference.url),
        mainEntityOfPage: { '@id': `${canonicalUrl}#webpage` }
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: article.title,
        description: article.metaDescription,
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
          { '@type': 'ListItem', position: 3, name: article.title, item: canonicalUrl }
        ]
      }
    ];

    if (article.slug === 'quanto-custa-criar-site-profissional-niteroi') {
      const imageUrl = new URL(article.image, canonicalUrl).href;
      graph.push({ '@type': 'ImageObject', '@id': `${canonicalUrl}#article-image`, url: imageUrl, contentUrl: imageUrl, caption: article.imageAlt });
      const page = graph.find(node => node['@type'] === 'WebPage');
      if (page) page.primaryImageOfPage = { '@id': `${canonicalUrl}#article-image` };
    }

    if (article.faqs.length) {
      graph.push({
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        mainEntity: article.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer
          }
        }))
      });
    }

    const schema = {
      '@context': 'https://schema.org',
      '@graph': graph
    };

    const cleanupJsonLd = createJsonLdScript(`json-ld-article-${article.slug}`, schema);

    return () => {
      cleanupJsonLd();
      cleanupSeo();
      restoreDefaultSeoMeta();
    };
  }, [article, canonicalUrl, readingMinutes, routePath, wordCount]);

  return (
    <article className="mx-auto max-w-4xl px-6 py-20 lg:px-10 lg:py-24">
      <nav aria-label="Navegação estrutural" className="text-sm text-slate-500">
        <Link to="/" className="hover:text-[#fd3661]">Início</Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <Link to="/insights" className="hover:text-[#fd3661]">Insights</Link>
      </nav>

      <header className="mt-8">
        <div className="flex flex-wrap items-center gap-3 text-xs font-black uppercase tracking-[0.2em] text-[#fd3661]">
          <span>{article.category}</span>
          <span className="text-slate-400">{article.dateLabel}</span>
        </div>

        <h1 className="mt-5 text-4xl font-black leading-tight tracking-tight text-slate-900 md:text-5xl">
          {article.title}
        </h1>

        <p className="mt-7 text-xl leading-relaxed text-slate-600">{article.introduction}</p>

        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-semibold text-slate-500">
          <span>
            Por{' '}
            <Link
              to="/autor/philipe-coutinho"
              className="text-slate-700 underline decoration-slate-300 underline-offset-4 hover:text-[#fd3661]"
            >
              Philipe Coutinho
            </Link>
          </span>
          <span aria-hidden="true">•</span>
          <span className="inline-flex items-center gap-1.5">
            <RefreshCw className="h-4 w-4 text-[#fd3661]" />
            Atualizado em <time dateTime={article.dateModified}>{formatDate(article.dateModified)}</time>
          </span>
          <span aria-hidden="true">•</span>
          <span className="inline-flex items-center gap-1.5">
            <Timer className="h-4 w-4 text-[#fd3661]" />
            {readingMinutes} min de leitura
          </span>
        </div>

        <figure className="mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-slate-100">
          <picture>
            {article.imageMobile && (
              <source
                media="(max-width: 640px)"
                srcSet={article.imageMobile}
                width="800"
                height="1000"
              />
            )}
            <img
              src={article.image}
              alt={article.imageAlt}
              width="1200"
              height="675"
              className={article.imageMobile ? 'h-auto w-full object-cover' : 'aspect-video h-auto w-full object-cover'}
              fetchPriority="high"
              decoding="async"
              referrerPolicy="no-referrer"
            />
          </picture>
        </figure>
      </header>

      <section
        className="mt-12 rounded-3xl border border-[#fd3661]/25 bg-[#fd3661]/5 p-8"
        aria-labelledby="direct-answer-title"
      >
        <div className="flex items-center gap-3 text-[#fd3661]">
          <BookOpenCheck className="h-6 w-6" />
          <h2 id="direct-answer-title" className="text-xl font-black">Resposta direta</h2>
        </div>
        <p className="mt-5 text-lg font-semibold leading-relaxed text-slate-900">{article.directAnswer}</p>
      </section>

      <section
        className="mt-8 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"
        aria-labelledby="editorial-method-title"
      >
        <div className="flex items-center gap-3 text-slate-950">
          <FileCheck2 className="h-5 w-5 text-[#fd3661]" />
          <h2 id="editorial-method-title" className="text-xl font-black">Critério editorial</h2>
        </div>
        <p className="mt-4 leading-relaxed text-slate-600">{article.editorialPerspective}</p>
        <p className="mt-3 text-sm leading-relaxed text-slate-500">
          O texto foi revisado para clareza, precisão, originalidade e utilidade prática. As referências externas são
          primárias ou institucionais e não funcionam como prova de resultado particular da Cout Solutions.
        </p>
      </section>

      <nav className="mt-10 rounded-3xl border border-slate-200 bg-slate-50 p-7" aria-label="Índice do artigo">
        <div className="flex items-center gap-3 text-slate-950">
          <ListTree className="h-5 w-5 text-[#fd3661]" />
          <h2 className="text-xl font-black">Neste artigo</h2>
        </div>
        <ol className="mt-5 grid gap-3 sm:grid-cols-2">
          {article.sections.map((section, index) => (
            <li key={section.title}>
              <a
                href={`#${sectionIds[index]}`}
                className="group inline-flex items-start gap-2 text-sm font-semibold leading-relaxed text-slate-700 hover:text-[#fd3661]"
              >
                <span className="mt-0.5 text-[#fd3661]">{String(index + 1).padStart(2, '0')}.</span>
                <span className="underline decoration-slate-200 underline-offset-4 group-hover:decoration-[#fd3661]/50">
                  {section.title}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="prose prose-slate mt-14 max-w-none prose-headings:scroll-mt-28">
        {article.sections.map((section, index) => (
          <section key={section.title} aria-labelledby={sectionIds[index]}>
            <h2 id={sectionIds[index]}>{section.title}</h2>
            {section.image && section.imageAlt && (
              <figure className="not-prose my-8 overflow-hidden rounded-3xl border border-slate-200 bg-slate-100">
                <img
                  src={section.image}
                  alt={section.imageAlt}
                  width="1200"
                  height="675"
                  className="aspect-video h-auto w-full object-cover"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
              </figure>
            )}
            {section.paragraphs.map((paragraph, paragraphIndex) => (
              <p key={`${section.title}-${paragraphIndex}`}>{renderLinkedText(paragraph)}</p>
            ))}
            {section.bullets && (
              <ul>
                {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            )}
          </section>
        ))}
      </div>

      {article.faqs.length > 0 && (
        <section className="mt-16" aria-labelledby="faq-title">
          <h2 id="faq-title" className="text-3xl font-black text-slate-900">Perguntas frequentes</h2>
          <div className="mt-7 space-y-4">
            {article.faqs.map((faq) => (
              <details key={faq.question} className="group rounded-2xl border border-slate-200 bg-white p-6">
                <summary className="cursor-pointer list-none font-bold text-slate-900">
                  {faq.question}
                </summary>
                <p className="mt-4 leading-relaxed text-slate-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      <section className="mt-14 rounded-3xl border border-slate-200 bg-slate-50 p-8" aria-labelledby="references-title">
        <h2 id="references-title" className="text-2xl font-black text-slate-900">Fontes consultadas</h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Documentação e referências utilizadas para sustentar definições, critérios técnicos e boas práticas.
        </p>
        <ul className="mt-6 space-y-4">
          {article.references.map((reference) => (
            <li key={reference.url}>
              <a
                href={reference.url}
                target="_blank"
                rel="noopener noreferrer external"
                className="group inline-flex items-start gap-2 font-semibold leading-relaxed text-slate-800 hover:text-[#fd3661]"
              >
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
          {article.relatedLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="group flex items-center justify-between rounded-2xl border border-slate-200 p-5 font-bold text-slate-900 transition-all hover:border-[#fd3661]/50 hover:text-[#fd3661]"
            >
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
            <p className="mt-3 leading-relaxed text-slate-300">
              O diagnóstico inicial organiza objetivo, presença digital, páginas, mensuração e prioridades antes de
              recomendar campanhas, conteúdo ou automações.
            </p>
            <Link
              to="/#contact"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#fd3661] px-6 py-4 font-black text-white hover:bg-red-600"
            >
              Solicitar diagnóstico
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
