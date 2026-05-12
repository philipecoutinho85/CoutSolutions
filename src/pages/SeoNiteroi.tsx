import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, CheckCircle2, MapPin, Search, ShieldCheck, Target, TrendingUp } from 'lucide-react';

const benefits = [
  'Aparecer para buscas locais com intenção comercial em Niterói',
  'Organizar páginas, conteúdos e estrutura técnica para o Google entender seus serviços',
  'Reduzir dependência exclusiva de tráfego pago no médio prazo',
  'Transformar o site em um ativo de aquisição orgânica, não apenas uma vitrine institucional'
];

const process = [
  ['Diagnóstico técnico', 'Analisamos indexação, canonical, sitemap, robots, headings, performance, links internos e barreiras que impedem o Google de rastrear melhor o site.'],
  ['Pesquisa de intenção local', 'Mapeamos termos como SEO em Niterói, agência de marketing em Niterói, criação de sites em Niterói e buscas relacionadas ao seu segmento.'],
  ['Arquitetura de páginas', 'Organizamos páginas comerciais, páginas locais, artigos de apoio e links internos para criar relevância temática.'],
  ['Otimização contínua', 'Acompanhamos Search Console, consultas, impressões, CTR, páginas indexadas e oportunidades de melhoria.']
];

const faq = [
  {
    question: 'SEO em Niterói funciona para empresas locais?',
    answer: 'Sim. SEO local funciona quando a empresa possui páginas específicas, conteúdo útil, estrutura técnica correta, boa experiência mobile, links internos e consistência na presença digital. O objetivo é aparecer para pessoas que já pesquisam soluções na região.'
  },
  {
    question: 'Quanto tempo leva para ranquear no Google?',
    answer: 'Não existe prazo garantido. Em buscas locais menos competitivas, sinais iniciais podem surgir em semanas. Resultados consistentes costumam depender de conteúdo, autoridade, indexação, concorrência e otimizações contínuas.'
  },
  {
    question: 'SEO substitui anúncios pagos?',
    answer: 'Não obrigatoriamente. SEO constrói presença orgânica e autoridade no médio prazo. Tráfego pago acelera aquisição enquanto o SEO amadurece. A melhor estratégia geralmente combina os dois canais.'
  },
  {
    question: 'A Cout Solutions faz SEO técnico e conteúdo?',
    answer: 'Sim. A atuação envolve auditoria técnica, estrutura de páginas, conteúdo estratégico, SEO local, linkagem interna, dados estruturados e acompanhamento pelo Google Search Console.'
  }
];

export default function SeoNiteroi() {
  useEffect(() => {
    const title = 'SEO em Niterói | Consultoria para Aparecer no Google | Cout Solutions';
    const description = 'SEO em Niterói para empresas que querem aparecer no Google, organizar páginas, melhorar conteúdo, fortalecer presença local e gerar oportunidades orgânicas.';
    const canonicalUrl = 'https://www.coutsolutions.com.br/seo-em-niteroi';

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

    const schema = document.createElement('script');
    schema.type = 'application/ld+json';
    schema.id = 'schema-seo-niteroi';
    schema.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: 'SEO em Niterói',
          description,
          url: canonicalUrl,
          serviceType: 'SEO local e técnico',
          provider: {
            '@type': 'ProfessionalService',
            name: 'Cout Solutions',
            url: 'https://www.coutsolutions.com.br/'
          },
          areaServed: ['Niterói', 'Icaraí', 'Centro de Niterói', 'Santa Rosa', 'São Francisco', 'Região Oceânica', 'Rio de Janeiro']
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.coutsolutions.com.br/' },
            { '@type': 'ListItem', position: 2, name: 'SEO em Niterói', item: canonicalUrl }
          ]
        },
        {
          '@type': 'FAQPage',
          mainEntity: faq.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer }
          }))
        }
      ]
    });
    document.head.appendChild(schema);

    return () => {
      tags.forEach((tag) => tag.remove());
      canonical?.remove();
      schema.remove();
    };
  }, []);

  return (
    <div className="flex flex-col w-full">
      <section className="relative overflow-hidden bg-slate-50 px-6 py-24 lg:px-20 lg:py-32 dark:bg-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(253,54,97,0.08),transparent_50%)]" />
        <div className="relative z-10 mx-auto max-w-6xl text-center">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#fd3661]/10 px-4 py-1.5 text-sm font-bold uppercase tracking-wider text-[#fd3661]">
            <MapPin className="h-4 w-4" /> SEO local em Niterói
          </span>
          <h1 className="mx-auto max-w-5xl text-4xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            SEO em Niterói para empresas que querem aparecer no Google e gerar oportunidades orgânicas
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-600 sm:text-xl dark:text-slate-400">
            A Cout Solutions estrutura SEO técnico, conteúdo, páginas locais, dados e arquitetura de links para transformar seu site em um canal real de aquisição para buscas feitas em Niterói e região.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/#contact" className="inline-flex h-14 min-w-[250px] items-center justify-center gap-2 rounded-lg bg-[#fd3661] px-8 text-lg font-bold text-white transition-all hover:bg-red-600">
              Solicitar diagnóstico SEO <ArrowRight className="h-5 w-5" />
            </Link>
            <Link to="/agencia-de-marketing-em-niteroi" className="inline-flex h-14 min-w-[250px] items-center justify-center rounded-lg border border-slate-300 px-8 text-lg font-bold text-slate-900 transition-all hover:border-[#fd3661] hover:text-[#fd3661] dark:border-slate-700 dark:text-white">
              Ver atuação em Niterói
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 lg:px-20 dark:bg-slate-900">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#fd3661]">Intenção local</span>
            <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Estar no Google não basta. Sua empresa precisa aparecer para as buscas certas.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              Empresas de Niterói competem por atenção em um mercado local cada vez mais digital. Quando um cliente pesquisa por uma solução, ele compara sites, autoridade, clareza, reputação e velocidade antes de entrar em contato. O SEO local organiza essa presença para capturar demanda qualificada.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((item) => (
              <div key={item} className="rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950">
                <CheckCircle2 className="mb-4 h-6 w-6 text-[#fd3661]" />
                <p className="font-semibold leading-relaxed text-slate-800 dark:text-slate-200">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20 lg:px-20 dark:bg-slate-950/50">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-3xl">
            <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#fd3661]">Método</span>
            <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Como estruturamos SEO para empresas em Niterói
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {process.map(([title, description], index) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="mb-5 text-3xl font-black text-[#fd3661]">0{index + 1}</div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-400">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 lg:px-20 dark:bg-slate-900">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-3">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 dark:border-slate-800 dark:bg-slate-950/60">
            <Search className="mb-5 h-10 w-10 text-[#fd3661]" />
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">SEO técnico</h2>
            <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">Correção de indexação, canonical, sitemap, headings, performance, links internos e dados estruturados.</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 dark:border-slate-800 dark:bg-slate-950/60">
            <Target className="mb-5 h-10 w-10 text-[#fd3661]" />
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">Conteúdo estratégico</h2>
            <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">Criação de páginas e artigos conectados à intenção de busca, serviços, localização e jornada de decisão.</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 dark:border-slate-800 dark:bg-slate-950/60">
            <BarChart3 className="mb-5 h-10 w-10 text-[#fd3661]" />
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">Mensuração</h2>
            <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">Acompanhamento por Search Console e GA4 para analisar impressões, cliques, consultas, eventos e geração de leads.</p>
          </div>
        </div>
      </section>

      <section className="bg-slate-900 px-6 py-20 text-white lg:px-20">
        <div className="mx-auto max-w-5xl text-center">
          <ShieldCheck className="mx-auto mb-6 h-12 w-12 text-[#fd3661]" />
          <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">
            Quer saber por que sua empresa ainda não aparece no Google?
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-300">
            Um diagnóstico de SEO mostra problemas técnicos, lacunas de conteúdo, páginas ausentes e oportunidades de busca local que podem estar travando sua aquisição orgânica.
          </p>
          <Link to="/#contact" className="mx-auto mt-8 inline-flex h-14 min-w-[260px] items-center justify-center gap-2 rounded-lg bg-[#fd3661] px-8 text-lg font-bold text-white transition-all hover:bg-red-600">
            Quero um diagnóstico <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      <section className="bg-white px-6 py-20 lg:px-20 dark:bg-slate-900">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white">Perguntas frequentes sobre SEO em Niterói</h2>
          <div className="mt-10 space-y-4">
            {faq.map((item) => (
              <details key={item.question} className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950/60">
                <summary className="cursor-pointer list-none font-bold text-slate-900 dark:text-white">{item.question}</summary>
                <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">{item.answer}</p>
              </details>
            ))}
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            <Link to="/servicos/seo" className="rounded-2xl border border-slate-200 p-5 font-bold text-slate-900 hover:border-[#fd3661] hover:text-[#fd3661] dark:border-slate-800 dark:text-white">Serviço de SEO</Link>
            <Link to="/agencia-de-marketing-em-niteroi" className="rounded-2xl border border-slate-200 p-5 font-bold text-slate-900 hover:border-[#fd3661] hover:text-[#fd3661] dark:border-slate-800 dark:text-white">Agência em Niterói</Link>
            <Link to="/criacao-de-sites-em-niteroi" className="rounded-2xl border border-slate-200 p-5 font-bold text-slate-900 hover:border-[#fd3661] hover:text-[#fd3661] dark:border-slate-800 dark:text-white">Criação de sites em Niterói</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
