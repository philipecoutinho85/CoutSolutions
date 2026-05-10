import { useEffect } from 'react';
import { ArrowRight, CheckCircle2, Search, MapPin, BarChart3 } from 'lucide-react';

const SeoService = () => {
  useEffect(() => {
    const title = 'SEO em Niterói | Posicionamento Orgânico no Google — Cout Solutions';
    const description = 'Serviço de SEO local e técnico em Niterói para empresas que querem aparecer no Google com estratégia, conteúdo, performance e otimização contínua.';
    const canonicalUrl = 'https://www.coutsolutions.com.br/servicos/seo';

    document.title = title;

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
      setMetaTag('description', description),
      setMetaTag('robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'),
      setMetaTag('og:type', 'website', true),
      setMetaTag('og:title', title, true),
      setMetaTag('og:description', description, true),
      setMetaTag('og:url', canonicalUrl, true),
      setMetaTag('og:site_name', 'Cout Solutions', true),
      setMetaTag('og:locale', 'pt_BR', true),
      setMetaTag('twitter:card', 'summary_large_image'),
      setMetaTag('twitter:title', title),
      setMetaTag('twitter:description', description)
    ];

    const canonical = setLinkTag('canonical', canonicalUrl);

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: 'SEO em Niterói',
          description,
          url: canonicalUrl,
          provider: {
            '@type': 'ProfessionalService',
            name: 'Cout Solutions',
            url: 'https://www.coutsolutions.com.br'
          },
          areaServed: ['Niterói', 'São Gonçalo', 'Maricá', 'Rio de Janeiro'],
          serviceType: ['SEO local', 'SEO técnico', 'Otimização para Google', 'Estratégia de conteúdo']
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: 'https://www.coutsolutions.com.br/'
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'SEO em Niterói',
              item: canonicalUrl
            }
          ]
        }
      ]
    };

    let scriptTag = document.querySelector('#json-ld-seo-service');
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.setAttribute('id', 'json-ld-seo-service');
      scriptTag.setAttribute('type', 'application/ld+json');
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = JSON.stringify(jsonLd);

    return () => {
      tags.forEach(tag => tag?.remove());
      canonical?.remove();
      scriptTag?.remove();
    };
  }, []);

  return (
    <main className="min-h-screen bg-white text-slate-950 dark:bg-slate-950 dark:text-white">
      <section className="px-6 py-24 md:py-32 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="mb-5 inline-flex items-center rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-white/80">
            SEO local e técnico em Niterói
          </p>
          <h1 className="max-w-4xl text-4xl font-bold tracking-tight md:text-6xl">
            SEO em Niterói para empresas que querem aparecer no Google
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/75 md:text-xl">
            A Cout Solutions estrutura páginas, conteúdo, arquitetura técnica e sinais locais para transformar seu site em um canal real de aquisição orgânica.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a href="/#contact" className="inline-flex items-center justify-center rounded-full bg-[#fd3661] px-7 py-4 font-semibold text-white transition hover:opacity-90">
              Solicitar diagnóstico SEO
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
            <a href="/agencia-de-marketing-em-niteroi" className="inline-flex items-center justify-center rounded-full border border-white/25 px-7 py-4 font-semibold text-white transition hover:bg-white/10">
              Ver atuação em Niterói
            </a>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 bg-white dark:bg-slate-900">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
          <article className="rounded-3xl border border-slate-200 p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <Search className="mb-5 h-10 w-10 text-[#fd3661]" />
            <h2 className="text-2xl font-bold">Auditoria técnica</h2>
            <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">
              Revisamos indexação, canonical, sitemap, robots, headings, performance, estrutura de URLs e problemas que impedem o Google de entender o site.
            </p>
          </article>
          <article className="rounded-3xl border border-slate-200 p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <MapPin className="mb-5 h-10 w-10 text-[#fd3661]" />
            <h2 className="text-2xl font-bold">SEO local</h2>
            <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">
              Criamos páginas e conteúdos para buscas regionais em Niterói, São Gonçalo, Maricá e Rio de Janeiro, sem duplicação artificial.
            </p>
          </article>
          <article className="rounded-3xl border border-slate-200 p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <BarChart3 className="mb-5 h-10 w-10 text-[#fd3661]" />
            <h2 className="text-2xl font-bold">Conteúdo com intenção</h2>
            <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">
              Organizamos clusters de conteúdo para conectar artigos, serviços, páginas locais e CTAs de diagnóstico ou orçamento.
            </p>
          </article>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20 dark:bg-slate-950/50">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold md:text-5xl">O que está incluído no trabalho de SEO</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-400">
              O objetivo é fazer sua empresa ser encontrada por quem já está buscando uma solução. Para isso, SEO precisa unir técnica, conteúdo e conversão.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {[
              'Pesquisa de palavras-chave por serviço, cidade e intenção de busca',
              'Correção de titles, descriptions, H1, H2 e links internos',
              'Arquitetura de páginas comerciais e páginas locais',
              'Otimização de sitemap, robots, canonical e dados estruturados',
              'Planejamento de blog com clusters de conteúdo',
              'Monitoramento por Google Search Console e evolução de consultas'
            ].map((item) => (
              <div key={item} className="flex items-start rounded-2xl bg-white p-5 shadow-sm dark:bg-slate-900">
                <CheckCircle2 className="mr-4 mt-1 h-6 w-6 flex-shrink-0 text-[#fd3661]" />
                <p className="font-medium leading-7 text-slate-700 dark:text-slate-300">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 bg-white dark:bg-slate-900">
        <div className="mx-auto max-w-4xl rounded-[2rem] bg-slate-950 p-10 text-white md:p-14">
          <h2 className="text-3xl font-bold md:text-4xl">Quer saber se seu site está pronto para ranquear?</h2>
          <p className="mt-5 text-lg leading-8 text-white/75">
            Solicite um diagnóstico e veja quais correções técnicas, páginas e conteúdos podem melhorar sua presença orgânica.
          </p>
          <a href="/#contact" className="mt-8 inline-flex items-center rounded-full bg-[#fd3661] px-7 py-4 font-semibold text-white transition hover:opacity-90">
            Falar com a Cout Solutions
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
        </div>
      </section>
    </main>
  );
};

export default SeoService;
