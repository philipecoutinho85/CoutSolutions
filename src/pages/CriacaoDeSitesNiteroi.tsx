import React, { useEffect, useState } from 'react';
import { ArrowRight, Target, Globe, Search, TrendingUp, Cpu, CheckCircle2, ChevronDown, ChevronUp, MapPin, ShieldCheck, LayoutTemplate, FileText, Gauge, Building2, MousePointerClick, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

const services = [
  {
    icon: Globe,
    title: 'Sites institucionais profissionais',
    description: 'Desenvolvimento de sites que valorizam a marca, organizam a apresentação da empresa e reforçam sua credibilidade diante de clientes que pesquisam antes de entrar em contato.'
  },
  {
    icon: LayoutTemplate,
    title: 'Landing pages comerciais',
    description: 'Páginas de conversão para campanhas, serviços específicos, captação de leads e ações comerciais com mensagem objetiva e CTA claro.'
  },
  {
    icon: Search,
    title: 'Estrutura preparada para SEO',
    description: 'Sites construídos com title, description, headings, canonical, sitemap, performance, linkagem interna e conteúdo alinhado à intenção de busca.'
  },
  {
    icon: Target,
    title: 'Copy e posicionamento',
    description: 'Organização da mensagem para que o visitante entenda rapidamente o que a empresa faz, para quem faz e por que deve confiar.'
  },
  {
    icon: Gauge,
    title: 'Performance e experiência mobile',
    description: 'Estrutura visual responsiva, navegação clara, carregamento otimizado e experiência pensada para usuários no celular.'
  },
  {
    icon: Cpu,
    title: 'Base para evolução digital',
    description: 'Integração com Analytics, eventos, páginas futuras, automações e campanhas para que o site evolua como ativo comercial.'
  }
];

const faqs = [
  {
    question: 'Quanto custa a criação de sites em Niterói?',
    answer: 'O valor depende do escopo, número de páginas, complexidade, necessidade de copy, SEO, integrações e funcionalidades. O ideal é avaliar se a empresa precisa apenas de um site institucional ou de uma estrutura comercial mais completa para geração de leads.'
  },
  {
    question: 'Vale a pena investir em um site profissional?',
    answer: 'Sim. Um site profissional fortalece credibilidade, melhora a apresentação da empresa, ajuda o cliente a entender os serviços e cria uma base para SEO, campanhas de tráfego pago e captação de oportunidades.'
  },
  {
    question: 'A Cout Solutions cria landing pages em Niterói?',
    answer: 'Sim. A Cout Solutions desenvolve landing pages para campanhas, serviços específicos, lançamentos, captação de leads e validação de ofertas, sempre com foco em clareza, conversão e mensuração.'
  },
  {
    question: 'O site pode ajudar minha empresa a aparecer no Google?',
    answer: 'Sim, desde que seja criado com estrutura técnica, conteúdo relevante, headings corretos, URLs claras, sitemap, canonical, performance e estratégia de conteúdo. O site é a base para o SEO funcionar.'
  },
  {
    question: 'Minha empresa precisa de site se já usa Instagram?',
    answer: 'Sim. Redes sociais ajudam na visibilidade, mas o site é o ativo próprio da empresa. Ele fortalece autoridade, aparece no Google, organiza informações e reduz dependência de plataformas externas.'
  },
  {
    question: 'A Cout Solutions é uma empresa de criação de sites em Niterói?',
    answer: 'Sim. A Cout Solutions nasceu em Niterói e desenvolve sites profissionais para empresas que precisam melhorar presença digital, clareza comercial, SEO, experiência mobile, mensuração e geração de oportunidades qualificadas.'
  },
  {
    question: 'A Cout Solutions atende apenas Niterói?',
    answer: 'Não. A Cout Solutions atende empresas de Niterói, Rio de Janeiro e outras regiões. Esta página é focada na intenção de busca de empresas que procuram criação de sites em Niterói.'
  }
];

const problems = [
  'Site antigo, lento ou com aparência pouco profissional',
  'Empresa depende apenas de Instagram e indicação',
  'Página não explica bem os serviços e não gera confiança',
  'Ausência de SEO, Analytics, eventos e estrutura de conversão',
  'Dificuldade para transformar visitantes em contatos qualificados',
  'Falta de páginas específicas para serviços, cidades e campanhas'
];

const audience = [
  {
    icon: Building2,
    title: 'Empresas que precisam de site profissional',
    description: 'Negócios que querem sair do improviso, apresentar melhor seus serviços e transmitir mais confiança para clientes que pesquisam antes de comprar.'
  },
  {
    icon: Search,
    title: 'Empresas que querem aparecer no Google',
    description: 'Marcas que precisam de páginas com estrutura de SEO, conteúdo claro e organização técnica para disputar buscas comerciais em Niterói.'
  },
  {
    icon: MousePointerClick,
    title: 'Empresas que querem gerar contatos',
    description: 'Projetos que precisam transformar visitantes em leads com CTAs claros, formulários rastreáveis, copy comercial e experiência objetiva.'
  },
  {
    icon: Smartphone,
    title: 'Empresas que recebem acessos pelo celular',
    description: 'Sites pensados para navegação mobile, velocidade, leitura fácil, botões acessíveis e jornada simples até o contato.'
  }
];

const strategicSiteItems = [
  'Página inicial com posicionamento claro e proposta de valor objetiva',
  'Páginas de serviços com títulos, textos e CTAs alinhados à intenção de busca',
  'Estrutura de SEO com headings, metadados, canonical, sitemap e links internos',
  'Copy comercial para explicar o que a empresa faz e por que o cliente deve confiar',
  'Formulário, eventos no GA4 e mensuração para identificar origem dos contatos',
  'Experiência mobile, velocidade e navegação pensada para reduzir abandono'
];

const relatedLinks = [
  {
    icon: Search,
    title: 'SEO em Niterói',
    description: 'Fortaleça sua presença orgânica e crie páginas preparadas para aparecer melhor no Google.',
    path: '/seo-em-niteroi'
  },
  {
    icon: TrendingUp,
    title: 'Tráfego pago em Niterói',
    description: 'Acelere a geração de demanda com campanhas conectadas a landing pages e eventos de conversão.',
    path: '/trafego-pago-em-niteroi'
  },
  {
    icon: Target,
    title: 'Agência de marketing em Niterói',
    description: 'Conheça a atuação completa da Cout Solutions em estratégia, marketing, tecnologia e IA.',
    path: '/agencia-de-marketing-em-niteroi'
  }
];

export default function CriacaoDeSitesNiteroi() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const title = 'Criação de Sites em Niterói | Cout Solutions';
    const description = 'Agência de criação de sites em Niterói especializada em resultado. Sites profissionais, rápidos e com suporte local. Solicite seu orçamento.';
    const canonicalUrl = 'https://www.coutsolutions.com.br/criacao-de-sites-em-niteroi';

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
          name: 'Criação de sites em Niterói',
          url: canonicalUrl,
          description,
          serviceType: 'Criação de sites profissionais, landing pages e estrutura digital',
          provider: {
            '@type': 'ProfessionalService',
            name: 'Cout Solutions',
            url: 'https://www.coutsolutions.com.br/'
          },
          areaServed: ['Niterói', 'Icaraí', 'Centro de Niterói', 'Santa Rosa', 'São Francisco', 'Região Oceânica', 'Rio de Janeiro']
        },
        {
          '@type': 'FAQPage',
          mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer
            }
          }))
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.coutsolutions.com.br/' },
            { '@type': 'ListItem', position: 2, name: 'Criação de Sites em Niterói', item: canonicalUrl }
          ]
        }
      ]
    };

    let scriptTag = document.querySelector('#json-ld-criacao-sites-niteroi');
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.setAttribute('id', 'json-ld-criacao-sites-niteroi');
      scriptTag.setAttribute('type', 'application/ld+json');
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = JSON.stringify(jsonLd);

    return () => {
      canonical?.remove();
      scriptTag?.remove();

      document.title = 'Agência de Marketing Digital em Niterói | Cout Solutions';
      setMetaTag('description', 'Cout Solutions é uma agência de marketing digital em Niterói especializada em estratégia, SEO, tráfego pago, automação e tecnologia para empresas que querem crescer com estrutura.');
      setMetaTag('og:title', 'Agência de Marketing Digital em Niterói | Cout Solutions', true);
      setMetaTag('og:description', 'Cout Solutions é uma agência de marketing digital em Niterói especializada em estratégia, SEO, tráfego pago, automação e tecnologia para empresas que querem crescer com estrutura.', true);
      setMetaTag('og:url', 'https://www.coutsolutions.com.br/', true);
    };
  }, []);

  return (
    <div className="flex flex-col w-full">
      <section className="relative flex min-h-[80vh] flex-col justify-center overflow-hidden bg-slate-50 px-6 py-20 lg:px-20 lg:py-32 dark:bg-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(253,54,97,0.08),transparent_50%)]"></div>
        <div className="relative z-10 mx-auto max-w-[1050px] text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#fd3661]/10 px-4 py-1.5 text-sm font-bold uppercase tracking-wider text-[#fd3661]">
            <MapPin className="h-4 w-4" />
            Criação de sites em Niterói
          </span>
          <h1 className="mb-6 text-4xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            Criação de Sites em Niterói para empresas que precisam de presença digital, SEO e geração de leads
          </h1>
          <p className="mx-auto mb-10 max-w-3xl text-lg font-normal leading-relaxed text-slate-600 sm:text-xl dark:text-slate-400">
            A Cout Solutions é uma empresa de criação de sites em Niterói que desenvolve sites profissionais e landing pages para negócios que querem transmitir mais confiança, aparecer melhor no Google e transformar visitantes em oportunidades comerciais.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/#contact"
              className="group flex h-14 w-full min-w-[250px] items-center justify-center gap-2 rounded-lg bg-[#fd3661] px-8 text-lg font-bold text-white transition-all hover:bg-red-600 hover:shadow-lg hover:shadow-[#fd3661]/25 sm:w-auto"
            >
              <span>Solicitar diagnóstico do site</span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/seo-em-niteroi"
              className="flex h-14 w-full min-w-[250px] items-center justify-center rounded-lg border border-slate-300 px-8 text-lg font-bold text-slate-900 transition-all hover:border-[#fd3661] hover:text-[#fd3661] sm:w-auto dark:border-slate-700 dark:text-white"
            >
              Ver SEO em Niterói
            </Link>
          </div>
          <p className="mt-8 text-sm font-medium text-slate-500 dark:text-slate-400">
            Site institucional, landing page, copy, SEO, performance e mensuração para empresas que querem crescer com estrutura.
          </p>
        </div>
      </section>

      <section className="bg-white px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-900">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#fd3661]">Site como ativo comercial</span>
            <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Um site bonito não basta. Ele precisa gerar confiança, busca e conversão.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              Em Niterói, muitos clientes pesquisam antes de entrar em contato. Eles avaliam o site, comparam a clareza da oferta, observam se a empresa parece confiável e decidem rapidamente se vale iniciar uma conversa. Por isso, a criação de sites precisa unir design, estratégia, SEO, copy e experiência mobile.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              A Cout Solutions constrói sites pensando em presença digital completa: páginas comerciais, conteúdo, rastreamento, CTAs, performance e estrutura para futuras campanhas de tráfego pago e crescimento orgânico.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {problems.map((item) => (
              <div key={item} className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950">
                <CheckCircle2 className="mb-4 h-6 w-6 text-[#fd3661]" />
                <p className="font-semibold leading-relaxed text-slate-800 dark:text-slate-200">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-950/50">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-3xl">
            <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#fd3661]">Para quem é</span>
            <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Criação de site profissional para empresas em Niterói que querem vender melhor sua presença digital
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              Se sua empresa procura uma empresa que cria sites em Niterói, o ponto central não deve ser apenas ter uma página no ar. O site precisa comunicar valor, explicar seus serviços, gerar confiança, aparecer nas buscas e conduzir o visitante até o contato.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {audience.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-[#fd3661]/50 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#fd3661]/10 text-[#fd3661]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-black leading-tight text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#fd3661]">O que entregamos</span>
            <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Criação de sites profissionais com estratégia, SEO e clareza comercial
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              Cada projeto é pensado para apresentar melhor a empresa, reduzir dúvidas do visitante e criar uma base digital preparada para aquisição.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className="group relative flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:border-[#fd3661]/50 hover:shadow-lg hover:shadow-[#fd3661]/5 dark:border-slate-800 dark:bg-slate-900">
                  <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-50 text-slate-900 transition-colors group-hover:bg-[#fd3661] group-hover:text-white dark:bg-slate-800 dark:text-slate-100">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-xl font-bold leading-tight text-slate-900 transition-colors group-hover:text-[#fd3661] dark:text-white">
                      {service.title}
                    </h3>
                    <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
                      {service.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-950/50">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#fd3661]">Site estratégico</span>
            <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              A diferença entre um site comum e um site criado para gerar oportunidades
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              Muitas empresas procuram criação de sites em Niterói pensando apenas no layout. O problema é que um site visualmente bonito pode continuar invisível no Google, confuso para o cliente e incapaz de gerar contatos. Um site estratégico combina clareza, SEO, copy, experiência mobile, mensuração e integração com campanhas.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              É por isso que a Cout Solutions trata a criação de sites como parte de uma arquitetura de crescimento digital, conectando presença, busca, tráfego, dados e conversão.
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h3 className="mb-6 text-2xl font-black text-slate-900 dark:text-white">Um site estratégico precisa ter:</h3>
            <div className="space-y-4">
              {strategicSiteItems.map((item) => (
                <div key={item} className="flex gap-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-950">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#fd3661]" />
                  <p className="text-sm font-medium leading-relaxed text-slate-700 dark:text-slate-300">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-3xl">
            <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#fd3661]">Arquitetura de crescimento</span>
            <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Seu site precisa conversar com SEO, tráfego pago e estratégia comercial
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              Um site profissional é o centro da presença digital. Ele deve receber tráfego, educar o usuário, gerar confiança, medir comportamento e criar caminhos para contato. Por isso, conectamos criação de sites com outras frentes estratégicas.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {relatedLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.path} to={item.path} className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-all hover:-translate-y-1 hover:border-[#fd3661]/60 hover:bg-white hover:shadow-xl dark:border-slate-800 dark:bg-slate-950 dark:hover:bg-slate-900">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#fd3661]/10 text-[#fd3661] transition-colors group-hover:bg-[#fd3661] group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-black leading-tight text-slate-900 transition-colors group-hover:text-[#fd3661] dark:text-white">{item.title}</h3>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.description}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#fd3661]">
                    Saiba mais
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-slate-900 px-6 py-20 text-white lg:px-20 lg:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_100%,rgba(253,54,97,0.15),transparent_50%)]"></div>
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-16 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#fd3661]/10 text-[#fd3661]">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">
              Mais do que entregar páginas: construir uma base digital confiável
            </h2>
            <p className="text-lg leading-relaxed text-slate-300">
              A Cout Solutions não desenvolve sites como peças isoladas. A proposta é criar uma estrutura que represente melhor a empresa, ajude o Google a entender seus serviços e prepare o negócio para captar oportunidades por diferentes canais.
            </p>
          </div>
          <div className="flex flex-col gap-8 rounded-2xl border border-slate-700 bg-slate-800/50 p-8 backdrop-blur-sm">
            <h3 className="text-2xl font-bold">Por que escolher a Cout Solutions</h3>
            <ul className="flex flex-col gap-4">
              {[
                'Atuação no mercado desde 2015, com origem em Niterói',
                'Sites com visão estratégica, não apenas visual',
                'SEO e estrutura semântica desde a criação',
                'Integração com GA4, eventos e mensuração',
                'Copy pensada para clareza e confiança',
                'Base preparada para tráfego pago e automações'
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-lg text-slate-200">
                  <CheckCircle2 className="h-6 w-6 flex-shrink-0 text-[#fd3661]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-900">
        <div className="mx-auto max-w-5xl rounded-3xl bg-slate-50 p-8 text-center shadow-sm dark:bg-slate-950 lg:p-14">
          <FileText className="mx-auto mb-6 h-12 w-12 text-[#fd3661]" />
          <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Quer saber se seu site atual está perdendo oportunidades?
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            Solicite uma avaliação para entender se sua presença digital comunica valor, aparece no Google, transmite confiança e está preparada para gerar leads.
          </p>
          <Link
            to="/#contact"
            className="mx-auto mt-8 inline-flex h-14 min-w-[260px] items-center justify-center gap-2 rounded-lg bg-[#fd3661] px-8 text-lg font-bold text-white transition-all hover:bg-red-600"
          >
            Solicitar avaliação do site
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-950/50">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Perguntas frequentes sobre criação de sites em Niterói
            </h2>
          </div>
          <div className="flex flex-col gap-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="overflow-hidden rounded-xl border border-slate-200 bg-white transition-all dark:border-slate-800 dark:bg-slate-900"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="flex w-full items-center justify-between p-6 text-left focus:outline-none"
                >
                  <span className="pr-4 text-lg font-bold text-slate-900 dark:text-white">
                    {faq.question}
                  </span>
                  {openFaq === index ? (
                    <ChevronUp className="h-5 w-5 flex-shrink-0 text-[#fd3661]" />
                  ) : (
                    <ChevronDown className="h-5 w-5 flex-shrink-0 text-slate-400" />
                  )}
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="border-t border-slate-100 px-6 pb-6 pt-4 text-base leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-400">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}