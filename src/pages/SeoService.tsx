import { useEffect } from 'react';
import { ArrowRight, BarChart3, CheckCircle2, MapPin, Search } from 'lucide-react';

const seoItems = [
  'Pesquisa de palavras-chave por serviço, cidade e intenção de busca',
  'Correção de titles, descriptions, H1, H2 e links internos',
  'Arquitetura de páginas comerciais e páginas locais',
  'Otimização de sitemap, robots, canonical e dados estruturados',
  'Planejamento de conteúdo para blog e páginas de apoio',
  'Monitoramento por Google Search Console e evolução de consultas'
];

export default function SeoService() {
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
      tags.forEach((tag) => tag?.remove());
      canonical?.remove();
      scriptTag?.remove();
    };
  }, []);

  return (
    <div className="flex flex-col w-full">
      <section className="relative flex flex-col justify-center px-6 py-20 lg:px-20 lg:py-32 min-h-[75vh] overflow-hidden bg-slate-50 dark:bg-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(253,54,97,0.08),transparent_50%)]"></div>
        <div className="mx-auto max-w-[1050px] text-center relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#fd3661]/10 px-4 py-1.5 text-sm font-bold uppercase tracking-wider text-[#fd3661] mb-6">
            <Search className="h-4 w-4" />
            SEO local e técnico
          </span>
          <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white mb-6">
            SEO em Niterói para empresas que querem aparecer no Google
          </h1>
          <p className="mx-auto max-w-3xl text-lg font-normal leading-relaxed text-slate-600 sm:text-xl dark:text-slate-400 mb-10">
            A Cout Solutions estrutura páginas, conteúdo, arquitetura técnica e sinais locais para transformar seu site em um canal real de aquisição orgânica.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="/#contact"
              className="group flex h-14 w-full sm:w-auto min-w-[240px] items-center justify-center gap-2 rounded-lg bg-[#fd3661] px-8 text-lg font-bold text-white transition-all hover:bg-red-600 hover:shadow-lg hover:shadow-[#fd3661]/25"
            >
              <span>Solicitar diagnóstico SEO</span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="/agencia-de-marketing-em-niteroi"
              className="group flex h-14 w-full sm:w-auto min-w-[220px] items-center justify-center gap-2 rounded-lg border border-slate-300 px-8 text-lg font-bold text-slate-900 transition-all hover:border-[#fd3661] hover:text-[#fd3661] dark:border-slate-700 dark:text-white"
            >
              Ver atuação em Niterói
            </a>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900">
            <Search className="mb-5 h-10 w-10 text-[#fd3661]" />
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Auditoria técnica</h2>
            <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">
              Revisamos indexação, canonical, sitemap, robots, headings, performance e estrutura de URLs para remover barreiras de rastreamento.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900">
            <MapPin className="mb-5 h-10 w-10 text-[#fd3661]" />
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">SEO local</h2>
            <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">
              Criamos páginas e conteúdos para buscas regionais em Niterói, São Gonçalo, Maricá e Rio de Janeiro com foco em intenção comercial.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900">
            <BarChart3 className="mb-5 h-10 w-10 text-[#fd3661]" />
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Conteúdo estratégico</h2>
            <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">
              Organizamos clusters de conteúdo para conectar artigos, páginas de serviço, páginas locais e CTAs de diagnóstico.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-950/50">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white mb-6">
            O que está incluído no trabalho de SEO
          </h2>
          <p className="max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-400 mb-10">
            SEO precisa unir técnica, conteúdo e conversão. O objetivo é fazer sua empresa ser encontrada por quem já está buscando uma solução.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {seoItems.map((item) => (
              <div key={item} className="flex items-start rounded-xl bg-white p-5 shadow-sm dark:bg-slate-900">
                <CheckCircle2 className="mr-4 mt-1 h-6 w-6 flex-shrink-0 text-[#fd3661]" />
                <p className="font-semibold leading-relaxed text-slate-700 dark:text-slate-300">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-900">
        <div className="mx-auto max-w-5xl rounded-3xl bg-slate-900 p-10 text-center text-white shadow-2xl lg:p-16">
          <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">
            Quer saber se seu site está pronto para ranquear?
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-300">
            Solicite uma análise para identificar problemas técnicos, oportunidades de páginas e conteúdos que podem melhorar sua presença no Google.
          </p>
          <a
            href="/#contact"
            className="mx-auto mt-8 inline-flex h-14 min-w-[240px] items-center justify-center gap-2 rounded-lg bg-[#fd3661] px-8 text-lg font-bold text-white transition-all hover:bg-red-600"
          >
            Falar com a Cout Solutions
            <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </section>
    </div>
  );
}
