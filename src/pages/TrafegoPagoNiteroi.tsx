import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, CheckCircle2, MapPin, Megaphone, MousePointerClick, ShieldCheck, Target, TrendingUp } from 'lucide-react';

const benefits = [
  'Acelerar geração de oportunidades enquanto o SEO amadurece',
  'Validar ofertas, mensagens e páginas de conversão com mais velocidade',
  'Atrair demanda qualificada em Niterói, Rio de Janeiro e região',
  'Medir cliques, leads e comportamento para melhorar decisões comerciais'
];

const process = [
  ['Diagnóstico de oferta', 'Analisamos o serviço, público, diferenciais, ticket, região de atuação e objetivo comercial antes de criar campanhas.'],
  ['Estrutura de campanha', 'Organizamos campanhas no Google Ads e Meta Ads conforme intenção, segmentação, criativos, páginas e conversão esperada.'],
  ['Página e mensagem', 'Ajustamos copy, CTA, página de destino e narrativa para reduzir desperdício de mídia e aumentar clareza para o usuário.'],
  ['Otimização e leitura de dados', 'Acompanhamos eventos, leads, taxa de conversão, custo por oportunidade e sinais de qualidade para melhorar performance.']
];

const faq = [
  {
    question: 'Tráfego pago em Niterói funciona para empresas locais?',
    answer: 'Sim, desde que a campanha esteja conectada a uma oferta clara, boa página de destino, segmentação correta, acompanhamento de eventos e leitura comercial dos leads. Apenas impulsionar posts dificilmente resolve o problema.'
  },
  {
    question: 'Qual a diferença entre tráfego pago e SEO?',
    answer: 'Tráfego pago compra visibilidade imediata por meio de anúncios. SEO constrói presença orgânica no médio prazo. Em muitos casos, a melhor estratégia é usar tráfego pago para acelerar demanda enquanto o SEO fortalece a autoridade do site.'
  },
  {
    question: 'A Cout Solutions faz Google Ads e Meta Ads?',
    answer: 'Sim. A Cout Solutions estrutura campanhas de tráfego pago com foco em estratégia, página de destino, mensuração, eventos e geração de oportunidades comerciais.'
  },
  {
    question: 'Preciso de site para anunciar?',
    answer: 'É altamente recomendado. Campanhas sem site ou landing page profissional tendem a depender demais de mensagens soltas e podem perder confiança, mensuração e conversão. O site é a base para transformar clique em oportunidade.'
  }
];

export default function TrafegoPagoNiteroi() {
  useEffect(() => {
    const title = 'Tráfego Pago em Niterói | Google Ads e Meta Ads | Cout Solutions';
    const description = 'Tráfego pago em Niterói para empresas que querem gerar leads com Google Ads, Meta Ads, landing pages, eventos, estratégia e mensuração profissional.';
    const canonicalUrl = 'https://www.coutsolutions.com.br/trafego-pago-em-niteroi';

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
    schema.id = 'schema-trafego-pago-niteroi';
    schema.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: 'Tráfego pago em Niterói',
          description,
          url: canonicalUrl,
          serviceType: 'Gestão de tráfego pago, Google Ads e Meta Ads',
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
            { '@type': 'ListItem', position: 2, name: 'Tráfego Pago em Niterói', item: canonicalUrl }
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
            <MapPin className="h-4 w-4" /> Tráfego pago em Niterói
          </span>
          <h1 className="mx-auto max-w-5xl text-4xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            Tráfego pago em Niterói para empresas que querem gerar leads com estratégia e mensuração
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-600 sm:text-xl dark:text-slate-400">
            A Cout Solutions estrutura campanhas de Google Ads e Meta Ads com foco em mensagem, página, eventos, dados e conversão. O objetivo é transformar investimento em mídia em oportunidades comerciais reais.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/#contact" className="inline-flex h-14 min-w-[250px] items-center justify-center gap-2 rounded-lg bg-[#fd3661] px-8 text-lg font-bold text-white transition-all hover:bg-red-600">
              Solicitar diagnóstico de mídia <ArrowRight className="h-5 w-5" />
            </Link>
            <Link to="/servicos/trafego-pago" className="inline-flex h-14 min-w-[250px] items-center justify-center rounded-lg border border-slate-300 px-8 text-lg font-bold text-slate-900 transition-all hover:border-[#fd3661] hover:text-[#fd3661] dark:border-slate-700 dark:text-white">
              Ver serviço completo
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 lg:px-20 dark:bg-slate-900">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#fd3661]">Aquisição com controle</span>
            <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Anunciar não é impulsionar. É construir uma máquina de aquisição mensurável.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              Muitas empresas investem em anúncios sem clareza de oferta, sem página adequada, sem eventos e sem leitura comercial. O resultado é tráfego sem previsibilidade. A gestão de tráfego pago precisa conectar campanha, criativo, página, formulário, Analytics e acompanhamento de leads.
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
              Como estruturamos campanhas de tráfego pago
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
            <Target className="mb-5 h-10 w-10 text-[#fd3661]" />
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">Google Ads</h2>
            <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">Campanhas para capturar demanda ativa de pessoas que já pesquisam serviços, soluções e empresas na região.</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 dark:border-slate-800 dark:bg-slate-950/60">
            <MousePointerClick className="mb-5 h-10 w-10 text-[#fd3661]" />
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">Meta Ads</h2>
            <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">Campanhas em Instagram e Facebook para gerar atenção, reconhecimento, tráfego qualificado e oportunidades.</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 dark:border-slate-800 dark:bg-slate-950/60">
            <BarChart3 className="mb-5 h-10 w-10 text-[#fd3661]" />
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">Medição</h2>
            <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">Eventos no GA4, conversões, cliques, formulários e análise de comportamento para saber o que realmente gera oportunidade.</p>
          </div>
        </div>
      </section>

      <section className="bg-slate-900 px-6 py-20 text-white lg:px-20">
        <div className="mx-auto max-w-5xl text-center">
          <ShieldCheck className="mx-auto mb-6 h-12 w-12 text-[#fd3661]" />
          <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">
            Quer descobrir se seus anúncios estão preparados para gerar leads?
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-300">
            Avaliamos oferta, página, eventos, funil e estrutura de campanha para identificar onde a mídia pode estar perdendo eficiência.
          </p>
          <Link to="/#contact" className="mx-auto mt-8 inline-flex h-14 min-w-[260px] items-center justify-center gap-2 rounded-lg bg-[#fd3661] px-8 text-lg font-bold text-white transition-all hover:bg-red-600">
            Quero avaliar minhas campanhas <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      <section className="bg-white px-6 py-20 lg:px-20 dark:bg-slate-900">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white">Perguntas frequentes sobre tráfego pago em Niterói</h2>
          <div className="mt-10 space-y-4">
            {faq.map((item) => (
              <details key={item.question} className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950/60">
                <summary className="cursor-pointer list-none font-bold text-slate-900 dark:text-white">{item.question}</summary>
                <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">{item.answer}</p>
              </details>
            ))}
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            <Link to="/servicos/trafego-pago" className="rounded-2xl border border-slate-200 p-5 font-bold text-slate-900 hover:border-[#fd3661] hover:text-[#fd3661] dark:border-slate-800 dark:text-white">Serviço de tráfego pago</Link>
            <Link to="/agencia-de-marketing-em-niteroi" className="rounded-2xl border border-slate-200 p-5 font-bold text-slate-900 hover:border-[#fd3661] hover:text-[#fd3661] dark:border-slate-800 dark:text-white">Agência em Niterói</Link>
            <Link to="/servicos/criacao-de-sites" className="rounded-2xl border border-slate-200 p-5 font-bold text-slate-900 hover:border-[#fd3661] hover:text-[#fd3661] dark:border-slate-800 dark:text-white">Criação de sites</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
