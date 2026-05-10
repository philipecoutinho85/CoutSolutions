import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, HelpCircle } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

type RelatedLink = {
  label: string;
  path: string;
};

type FaqItem = {
  question: string;
  answer: string;
};

type Props = {
  eyebrow: string;
  icon: LucideIcon;
  title: string;
  description: string;
  canonicalUrl: string;
  metaTitle: string;
  metaDescription: string;
  ctaLabel: string;
  features: Feature[];
  included: string[];
  audience: string[];
  problems: string[];
  faq: FaqItem[];
  relatedLinks: RelatedLink[];
};

export default function ServicePageTemplate({
  eyebrow,
  icon: Icon,
  title,
  description,
  canonicalUrl,
  metaTitle,
  metaDescription,
  ctaLabel,
  features,
  included,
  audience,
  problems,
  faq,
  relatedLinks
}: Props) {
  useEffect(() => {
    document.title = metaTitle;

    const setMetaTag = (name: string, content: string, isProperty = false) => {
      const attr = isProperty ? 'property' : 'name';
      let tag = document.querySelector(`meta[${attr}="${name}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, name);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
      return tag;
    };

    const setLinkTag = (rel: string, href: string) => {
      let tag = document.querySelector(`link[rel="${rel}"]`);
      if (!tag) {
        tag = document.createElement('link');
        tag.setAttribute('rel', rel);
        document.head.appendChild(tag);
      }
      tag.setAttribute('href', href);
      return tag;
    };

    const tags = [
      setMetaTag('description', metaDescription),
      setMetaTag('robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'),
      setMetaTag('og:type', 'website', true),
      setMetaTag('og:title', metaTitle, true),
      setMetaTag('og:description', metaDescription, true),
      setMetaTag('og:url', canonicalUrl, true),
      setMetaTag('og:site_name', 'Cout Solutions', true),
      setMetaTag('og:locale', 'pt_BR', true),
      setMetaTag('twitter:card', 'summary_large_image'),
      setMetaTag('twitter:title', metaTitle),
      setMetaTag('twitter:description', metaDescription)
    ];

    const canonical = setLinkTag('canonical', canonicalUrl);
    const schemaId = `schema-${canonicalUrl.replace(/[^a-z0-9]/gi, '-').toLowerCase()}`;
    let scriptTag = document.querySelector(`#${schemaId}`);

    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.setAttribute('id', schemaId);
      scriptTag.setAttribute('type', 'application/ld+json');
      document.head.appendChild(scriptTag);
    }

    scriptTag.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: title,
          description: metaDescription,
          url: canonicalUrl,
          provider: {
            '@type': 'ProfessionalService',
            name: 'Cout Solutions',
            url: 'https://www.coutsolutions.com.br'
          },
          areaServed: ['Niterói', 'São Gonçalo', 'Maricá', 'Rio de Janeiro', 'Brasil'],
          serviceType: title
        },
        {
          '@type': 'FAQPage',
          mainEntity: faq.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer
            }
          }))
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.coutsolutions.com.br/' },
            { '@type': 'ListItem', position: 2, name: title, item: canonicalUrl }
          ]
        }
      ]
    });

    return () => {
      tags.forEach((tag) => tag?.remove());
      canonical?.remove();
      scriptTag?.remove();
    };
  }, [canonicalUrl, faq, metaDescription, metaTitle, title]);

  return (
    <div className="flex flex-col w-full">
      <section className="relative flex min-h-[75vh] flex-col justify-center overflow-hidden bg-slate-50 px-6 py-20 lg:px-20 lg:py-32 dark:bg-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(253,54,97,0.08),transparent_50%)]"></div>
        <div className="relative z-10 mx-auto max-w-[1050px] text-center">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#fd3661]/10 px-4 py-1.5 text-sm font-bold uppercase tracking-wider text-[#fd3661]">
            <Icon className="h-4 w-4" />
            {eyebrow}
          </span>
          <h1 className="mb-6 text-4xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">{title}</h1>
          <p className="mx-auto mb-10 max-w-3xl text-lg font-normal leading-relaxed text-slate-600 sm:text-xl dark:text-slate-400">{description}</p>
          <a href="/#contact" className="inline-flex h-14 min-w-[240px] items-center justify-center gap-2 rounded-lg bg-[#fd3661] px-8 text-lg font-bold text-white transition-all hover:bg-red-600">
            {ctaLabel}
            <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </section>

      <section className="bg-white px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-900">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-3">
          {features.map((feature) => {
            const FeatureIcon = feature.icon;
            return (
              <div key={feature.title} className="rounded-xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900">
                <FeatureIcon className="mb-5 h-10 w-10 text-[#fd3661]" />
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{feature.title}</h2>
                <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-950/50">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-6 text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">O que está incluído</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {included.map((item) => (
              <div key={item} className="flex items-start rounded-xl bg-white p-5 shadow-sm dark:bg-slate-900">
                <CheckCircle2 className="mr-4 mt-1 h-6 w-6 flex-shrink-0 text-[#fd3661]" />
                <p className="font-semibold leading-relaxed text-slate-700 dark:text-slate-300">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-900">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 dark:border-slate-800 dark:bg-slate-950/60">
            <span className="text-sm font-bold uppercase tracking-[0.24em] text-[#fd3661]">Para quem é</span>
            <div className="mt-8 space-y-4">
              {audience.map((item) => (
                <div key={item} className="flex items-start gap-4">
                  <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-[#fd3661]" />
                  <p className="leading-relaxed text-slate-700 dark:text-slate-300">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900">
            <span className="text-sm font-bold uppercase tracking-[0.24em] text-[#fd3661]">Problemas que resolvemos</span>
            <div className="mt-8 space-y-4">
              {problems.map((item) => (
                <div key={item} className="flex items-start gap-4">
                  <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-[#fd3661]" />
                  <p className="leading-relaxed text-slate-700 dark:text-slate-300">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-16 lg:px-20 dark:bg-slate-950/50">
        <div className="mx-auto max-w-7xl">
          <span className="text-sm font-bold uppercase tracking-[0.24em] text-[#fd3661]">Serviços relacionados</span>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {relatedLinks.map((link) => (
              <Link key={link.path} to={link.path} className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 font-bold text-slate-900 transition-all hover:border-[#fd3661]/50 hover:text-[#fd3661] hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:text-white">
                {link.label}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-900">
        <div className="mx-auto max-w-5xl">
          <span className="text-sm font-bold uppercase tracking-[0.24em] text-[#fd3661]">FAQ</span>
          <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">Perguntas frequentes</h2>
          <div className="mt-10 space-y-4">
            {faq.map((item) => (
              <details key={item.question} className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950/60">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-bold text-slate-900 dark:text-white">
                  <span className="flex items-start gap-3">
                    <HelpCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#fd3661]" />
                    {item.question}
                  </span>
                  <ArrowRight className="mt-1 h-4 w-4 flex-shrink-0 transition-transform group-open:rotate-90" />
                </summary>
                <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
