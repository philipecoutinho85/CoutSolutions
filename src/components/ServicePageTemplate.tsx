import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, HelpCircle } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { applySeoMeta, createJsonLdScript, restoreDefaultSeoMeta, useSeoEffect, routeWebPage } from '../lib/seoMeta';

type Feature = { icon: LucideIcon; title: string; description: string };
type RelatedLink = { label: string; path: string };
type FaqItem = { question: string; answer: string };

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

export default function ServicePageTemplate({ eyebrow, icon: Icon, title, description, canonicalUrl, metaTitle, metaDescription, ctaLabel, features, included, audience, problems, faq, relatedLinks }: Props) {
  useSeoEffect(() => {
    const cleanupSeo = applySeoMeta({ title: metaTitle, description: metaDescription, canonicalUrl });
    const schemaId = `schema-${canonicalUrl.replace(/[^a-z0-9]/gi, '-').toLowerCase()}`;
    const cleanupJsonLd = createJsonLdScript(schemaId, {
      '@context': 'https://schema.org',
      '@graph': [
        routeWebPage(metaTitle, metaDescription, canonicalUrl),
        {
          '@type': 'Service',
          '@id': `${canonicalUrl}#service`,
          name: title,
          description: metaDescription,
          url: canonicalUrl,
          provider: {
            '@id': 'https://www.coutsolutions.com.br/#organization',
            '@type': 'Organization',
            name: 'Cout Solutions',
            url: 'https://www.coutsolutions.com.br/'
          },
          areaServed: ['Niterói', 'São Gonçalo', 'Maricá', 'Rio de Janeiro', 'Brasil'],
          serviceType: title
        },
        {
          '@type': 'FAQPage',
          '@id': `${canonicalUrl}#faq`,
          mainEntity: faq.map((item) => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } }))
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumb`,
          itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.coutsolutions.com.br/' }, { '@type': 'ListItem', position: 2, name: title, item: canonicalUrl }]
        }
      ]
    });

    return () => {
      cleanupJsonLd();
      cleanupSeo();
      restoreDefaultSeoMeta();
    };
  }, [canonicalUrl, faq, metaDescription, metaTitle, title]);

  return (
    <div className="internal-template service-template flex w-full flex-col">
      <section className="relative overflow-hidden px-6 py-24 lg:px-20 lg:py-32">
        <div className="relative z-10 mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <span className="section-badge section-badge-dark"><Icon className="h-4 w-4" />{eyebrow}</span>
            <h1 className="mt-8 max-w-5xl text-4xl leading-none sm:text-5xl lg:text-7xl">{title}</h1>
            <p className="mt-7 max-w-3xl text-lg leading-relaxed text-zinc-400 sm:text-xl">{description}</p>
            <a href="/#contact" className="mt-9 inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-[#fd3661] px-8 text-base font-semibold text-white transition-all">{ctaLabel}<ArrowRight className="h-5 w-5" /></a>
          </div>

          <aside className="rounded-[2rem] border border-white/10 bg-white/[0.035] p-7 backdrop-blur-sm sm:p-9" aria-label="Visão geral do serviço">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#fd3661]">Estrutura da entrega</p>
            <div className="mt-7 space-y-5">
              {features.slice(0, 3).map((feature, index) => {
                const FeatureIcon = feature.icon;
                return (
                  <div key={feature.title} className="grid grid-cols-[42px_1fr] gap-4 border-t border-white/10 pt-5 first:border-0 first:pt-0">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#fd3661]/35 bg-[#fd3661]/10 text-[#fd3661]"><FeatureIcon className="h-5 w-5" /></div>
                    <div><span className="text-[10px] uppercase tracking-[0.16em] text-zinc-500">0{index + 1}</span><h2 className="mt-1 text-lg">{feature.title}</h2></div>
                  </div>
                );
              })}
            </div>
          </aside>
        </div>
      </section>

      <section className="px-6 py-20 lg:px-20 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-3xl"><span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#fd3661]">Como atuamos</span><h2 className="mt-4 text-3xl sm:text-5xl">Estratégia, execução e mensuração no mesmo sistema.</h2></div>
          <div className="grid gap-5 md:grid-cols-3">{features.map((feature) => { const FeatureIcon = feature.icon; return <article key={feature.title} className="rounded-[1.7rem] border border-white/10 bg-white/[0.035] p-7 sm:p-8"><FeatureIcon className="h-8 w-8 text-[#fd3661]" /><h3 className="mt-7 text-2xl">{feature.title}</h3><p className="mt-4 leading-relaxed text-zinc-400">{feature.description}</p></article>; })}</div>
        </div>
      </section>

      <section className="px-6 py-20 lg:px-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.72fr_1.28fr]">
          <div><span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#fd3661]">Escopo</span><h2 className="mt-4 text-3xl sm:text-5xl">O que está incluído.</h2><p className="mt-5 max-w-md leading-relaxed text-zinc-400">Cada frente é organizada para reduzir dispersão, deixar responsabilidades claras e conectar a entrega ao objetivo do projeto.</p></div>
          <div className="grid gap-3 sm:grid-cols-2">{included.map((item) => <div key={item} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-5"><CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#fd3661]" /><p className="font-medium leading-relaxed text-zinc-300">{item}</p></div>)}</div>
        </div>
      </section>

      <section className="px-6 py-20 lg:px-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-2">
          {[['Para quem é', audience], ['Problemas que resolvemos', problems]].map(([heading, items]) => <div key={heading as string} className="rounded-[2rem] border border-white/10 bg-white/[0.035] p-8 sm:p-10"><span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#fd3661]">{heading as string}</span><div className="mt-8 space-y-5">{(items as string[]).map((item) => <div key={item} className="flex items-start gap-4"><CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-[#fd3661]" /><p className="leading-relaxed text-zinc-300">{item}</p></div>)}</div></div>)}
        </div>
      </section>

      <section className="px-6 py-16 lg:px-20">
        <div className="mx-auto max-w-7xl"><span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#fd3661]">Próximos caminhos</span><h2 className="mt-4 text-3xl sm:text-4xl">Serviços relacionados</h2><div className="mt-8 grid gap-4 md:grid-cols-3">{relatedLinks.map((link) => <Link key={link.path} to={link.path} className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-5 font-semibold text-white transition-all hover:border-[#fd3661]/50">{link.label}<ArrowRight className="h-4 w-4 text-[#fd3661] transition-transform group-hover:translate-x-1" /></Link>)}</div></div>
      </section>

      <section className="px-6 py-20 lg:px-20 lg:py-24">
        <div className="mx-auto max-w-5xl"><span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#fd3661]">FAQ</span><h2 className="mt-4 text-3xl sm:text-5xl">Perguntas frequentes</h2><div className="mt-10 space-y-4">{faq.map((item) => <details key={item.question} className="group rounded-2xl border border-white/10 bg-white/[0.025] p-6"><summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-semibold text-white"><span className="flex items-start gap-3"><HelpCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#fd3661]" />{item.question}</span><ArrowRight className="mt-1 h-4 w-4 flex-shrink-0 text-[#fd3661] transition-transform group-open:rotate-90" /></summary><p className="mt-4 leading-relaxed text-zinc-400">{item.answer}</p></details>)}</div></div>
      </section>
    </div>
  );
}
