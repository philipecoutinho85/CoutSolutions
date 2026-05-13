import React, { useEffect, useState } from 'react';
import { ArrowRight, Target, Globe, Search, TrendingUp, Cpu, CheckCircle2, ChevronDown, ChevronUp, MapPin, Award, ShieldCheck, Layers, BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

const services = [
  {
    icon: Target,
    title: 'Estratégia de marketing digital',
    description: 'Planejamento para empresas de Niterói que precisam posicionar melhor sua marca, organizar sua comunicação, definir canais e transformar presença digital em oportunidade comercial.'
  },
  {
    icon: Globe,
    title: 'Criação de sites profissionais',
    description: 'Sites institucionais, páginas comerciais e landing pages com foco em clareza, autoridade, SEO, velocidade, experiência do usuário e geração de contatos qualificados.'
  },
  {
    icon: Search,
    title: 'SEO local e presença no Google',
    description: 'Otimização para que sua empresa seja encontrada por pessoas que pesquisam soluções em Niterói, incluindo estrutura de conteúdo, páginas locais, performance técnica e intenção de busca.'
  },
  {
    icon: TrendingUp,
    title: 'Tráfego pago com visão estratégica',
    description: 'Campanhas pagas para acelerar geração de demanda, validar mensagens comerciais e atrair oportunidades enquanto a presença orgânica ganha força no Google.'
  },
  {
    icon: Cpu,
    title: 'Inteligência artificial e automações',
    description: 'Aplicação de IA, fluxos digitais e automações para reduzir tarefas manuais, melhorar atendimento, organizar processos e aumentar eficiência comercial.'
  },
  {
    icon: Layers,
    title: 'Estrutura digital completa',
    description: 'Integração entre site, conteúdo, funil, CRM, páginas de conversão e análise de dados para que o marketing deixe de ser peça solta e vire estrutura de crescimento.'
  }
];

const faqs = [
  {
    question: 'O que faz uma agência de marketing em Niterói?',
    answer: 'Uma agência de marketing em Niterói ajuda empresas locais a melhorar posicionamento, presença digital, comunicação, geração de oportunidades e visibilidade no Google. O trabalho pode envolver estratégia, criação de sites, SEO, tráfego pago, conteúdo, automação e análise de performance.'
  },
  {
    question: 'Vale a pena contratar uma agência de marketing digital em Niterói?',
    answer: 'Sim, principalmente quando a empresa precisa aparecer melhor para clientes da região, organizar sua comunicação e transformar canais digitais em fonte real de oportunidades comerciais. Uma agência local entende melhor o contexto regional e pode criar uma estratégia mais conectada ao público de Niterói.'
  },
  {
    question: 'Quanto custa contratar uma agência de marketing em Niterói?',
    answer: 'O investimento varia conforme o escopo. Uma estratégia simples pode envolver site, SEO básico e presença institucional. Projetos mais completos podem incluir tráfego pago, automações, produção de conteúdo e acompanhamento estratégico. O ideal é avaliar o momento da empresa antes de definir o formato.'
  },
  {
    question: 'SEO local funciona para empresas de Niterói?',
    answer: 'Funciona quando há uma estrutura consistente: página otimizada, conteúdo útil, presença técnica correta, Google Business Profile, autoridade local e clareza sobre os serviços oferecidos. O SEO local ajuda sua empresa a ser encontrada por quem já procura uma solução na região.'
  },
  {
    question: 'Minha empresa precisa de site ou só redes sociais bastam?',
    answer: 'Redes sociais ajudam na visibilidade, mas o site é a base de autoridade, busca orgânica e conversão. Para empresas que querem aparecer no Google e transmitir mais confiança, um site profissional é um ativo central.'
  },
  {
    question: 'A Cout Solutions atende apenas empresas de Niterói?',
    answer: 'Não. A Cout Solutions atende empresas de Niterói, Rio de Janeiro e outras regiões. Esta página foi criada para atender especificamente a intenção de busca de empresas que procuram uma agência de marketing em Niterói.'
  },
  {
    question: 'A Cout Solutions faz criação de sites em Niterói?',
    answer: 'Sim. A Cout Solutions desenvolve sites institucionais, páginas comerciais e landing pages com foco em posicionamento, clareza, SEO, experiência do usuário e geração de contatos.'
  },
  {
    question: 'A Cout Solutions trabalha com tráfego pago?',
    answer: 'Sim. O tráfego pago pode ser usado para acelerar resultados, testar ofertas e gerar demanda. A recomendação, porém, é integrar campanhas pagas com site, conteúdo, dados e estratégia comercial.'
  },
  {
    question: 'Em quanto tempo o SEO começa a gerar resultado?',
    answer: 'SEO é construção. Algumas melhorias técnicas podem ser percebidas em poucas semanas, mas resultados consistentes costumam depender de conteúdo, autoridade, indexação e concorrência. Para buscas locais, um trabalho bem estruturado pode evoluir progressivamente entre 3 e 6 meses.'
  },
  {
    question: 'A Cout Solutions também desenvolve soluções com inteligência artificial?',
    answer: 'Sim. Além de marketing digital, a Cout Solutions trabalha com tecnologia, automações e inteligência artificial aplicada a processos comerciais, atendimento, produtividade e estrutura digital.'
  }
];

const localSignals = [
  'Estratégia para empresas que atuam em Niterói e região metropolitana do Rio',
  'SEO local para buscas com intenção comercial',
  'Criação de sites com estrutura para aparecer no Google',
  'Marketing com visão de negócio, não apenas posts e peças soltas'
];

const localClusterLinks = [
  {
    icon: Search,
    title: 'SEO em Niterói',
    description: 'Estrutura técnica, conteúdo, páginas locais e linkagem interna para sua empresa aparecer melhor nas buscas orgânicas.',
    path: '/seo-em-niteroi',
    cta: 'Ver SEO em Niterói'
  },
  {
    icon: TrendingUp,
    title: 'Tráfego pago em Niterói',
    description: 'Campanhas em Google Ads e Meta Ads com foco em leads, dados, página de destino e mensuração de oportunidades.',
    path: '/trafego-pago-em-niteroi',
    cta: 'Ver tráfego pago em Niterói'
  },
  {
    icon: Globe,
    title: 'Criação de sites em Niterói',
    description: 'Sites profissionais e landing pages com clareza, velocidade, SEO, copy e experiência mobile para gerar confiança.',
    path: '/criacao-de-sites-em-niteroi',
    cta: 'Ver criação de sites em Niterói'
  },
  {
    icon: Cpu,
    title: 'Automação com IA',
    description: 'Automações, assistentes e fluxos inteligentes para organizar atendimento, marketing, vendas e operação comercial.',
    path: '/servicos/automacao-com-ia',
    cta: 'Ver automação com IA'
  }
];

export default function MarketingNiteroi() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    document.title = "Agência de Marketing em Niterói | SEO, Sites e IA | Cout Solutions";
    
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

    const description = 'Agência de marketing em Niterói especializada em estratégia digital, criação de sites, SEO local, tráfego pago, automações e inteligência artificial para empresas.';

    const tags = [
      setMetaTag('description', description),
      setMetaTag('robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'),
      setMetaTag('og:type', 'website', true),
      setMetaTag('og:title', 'Agência de Marketing em Niterói | SEO, Sites e IA | Cout Solutions', true),
      setMetaTag('og:description', description, true),
      setMetaTag('og:url', 'https://www.coutsolutions.com.br/agencia-de-marketing-em-niteroi', true),
      setMetaTag('og:site_name', 'Cout Solutions', true),
      setMetaTag('og:locale', 'pt_BR', true),
      setMetaTag('twitter:card', 'summary_large_image'),
      setMetaTag('twitter:title', 'Agência de Marketing em Niterói | Cout Solutions'),
      setMetaTag('twitter:description', description)
    ];

    const canonical = setLinkTag('canonical', 'https://www.coutsolutions.com.br/agencia-de-marketing-em-niteroi');

    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "ProfessionalService",
          "name": "Cout Solutions",
          "url": "https://www.coutsolutions.com.br/agencia-de-marketing-em-niteroi",
          "description": description,
          "areaServed": ["Niterói", "Icaraí", "Centro de Niterói", "Santa Rosa", "São Francisco", "Região Oceânica", "Rio de Janeiro"],
          "foundingDate": "2010",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Niterói",
            "addressRegion": "RJ",
            "addressCountry": "BR"
          },
          "serviceType": [
            "Agência de marketing em Niterói",
            "Marketing digital em Niterói",
            "SEO local em Niterói",
            "Criação de sites em Niterói",
            "Tráfego pago",
            "Inteligência artificial para empresas"
          ]
        },
        {
          "@type": "FAQPage",
          "mainEntity": faqs.map((faq) => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.answer
            }
          }))
        }
      ]
    };

    let scriptTag = document.querySelector('#json-ld-marketing-niteroi');
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.setAttribute('id', 'json-ld-marketing-niteroi');
      scriptTag.setAttribute('type', 'application/ld+json');
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = JSON.stringify(jsonLd);

    return () => {
      tags.forEach(tag => tag?.remove());
      canonical?.remove();
      scriptTag?.remove();
      
      document.title = "Cout Solutions | Agência de Marketing, Software e IA";
      setMetaTag('description', 'Agência de marketing, tecnologia e inteligência artificial para empresas que querem crescer com mais estratégia, estrutura e consistência.');
    };
  }, []);

  return (
    <div className="flex flex-col w-full">
      {/* 1. HERO */}
      <section className="relative flex flex-col justify-center px-6 py-20 lg:px-20 lg:py-32 min-h-[80vh] overflow-hidden bg-slate-50 dark:bg-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(253,54,97,0.08),transparent_50%)]"></div>
        <div className="mx-auto max-w-[1100px] text-center relative z-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#fd3661]/10 px-4 py-1.5 text-sm font-bold uppercase tracking-wider text-[#fd3661] mb-6">
            <MapPin className="h-4 w-4" />
            Agência de Marketing em Niterói
          </span>
          <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white mb-6">
            Agência de Marketing em Niterói para empresas que querem aparecer no Google e crescer com <span className="text-[#fd3661]">estratégia digital</span>
          </h1>
          <p className="mx-auto max-w-3xl text-lg font-normal leading-relaxed text-slate-600 sm:text-xl dark:text-slate-400 mb-10">
            A Cout Solutions ajuda empresas de Niterói a estruturar presença digital com marketing, criação de sites, SEO local, tráfego pago, automações e inteligência artificial. O foco é simples: tornar sua empresa mais clara, mais encontrável e mais preparada para gerar oportunidades comerciais.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/#contact"
              className="group flex h-14 w-full sm:w-auto min-w-[240px] items-center justify-center gap-2 rounded-lg bg-[#fd3661] px-8 text-lg font-bold text-white transition-all hover:bg-red-600 hover:shadow-lg hover:shadow-[#fd3661]/25"
            >
              <span>Solicitar diagnóstico</span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <p className="mt-8 text-sm font-medium text-slate-500 dark:text-slate-400">
            Estratégia, tecnologia e IA para empresas que precisam de mais presença, autoridade e previsibilidade no digital.
          </p>
        </div>
      </section>

      {/* 2. CONTEXTO LOCAL */}
      <section className="bg-white px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-900">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white mb-6">
            Por que sua empresa precisa de uma estratégia de marketing digital em Niterói
          </h2>
          <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400 mb-6">
            Niterói possui um mercado local competitivo, com empresas de serviços, clínicas, escritórios, comércios, negócios premium e prestadores especializados disputando a atenção do mesmo público. Nesse cenário, depender apenas de indicação ou de postagens ocasionais nas redes sociais limita o crescimento. A empresa que aparece com clareza no Google, comunica valor e oferece uma experiência digital profissional tende a conquistar mais confiança antes mesmo do primeiro contato.
          </p>
          <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            Uma agência de marketing em Niterói precisa entender mais do que design e mídia. É necessário conectar posicionamento, site, SEO, conteúdo, tráfego, dados e processo comercial. A Cout Solutions atua exatamente nessa interseção: marketing com visão de negócio, tecnologia como estrutura e inteligência artificial como vantagem operacional.
          </p>
        </div>
      </section>

      {/* 3. SINAIS LOCAIS */}
      <section className="bg-slate-50 px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-950/50">
        <div className="mx-auto max-w-7xl grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#fd3661]">SEO local e intenção comercial</span>
            <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              O cliente já procura no Google. Sua empresa precisa ser encontrada.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              Quando alguém pesquisa por um serviço em Niterói, a decisão começa antes da conversa com o vendedor. O usuário compara sites, avalia autoridade, observa clareza da mensagem e decide em poucos segundos se confia ou não naquela empresa. Por isso, o marketing digital precisa ser construído para capturar demanda existente e também para educar quem ainda está decidindo.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {localSignals.map((item, index) => (
              <div key={index} className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <CheckCircle2 className="mb-4 h-6 w-6 text-[#fd3661]" />
                <p className="font-semibold leading-relaxed text-slate-800 dark:text-slate-200">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SERVIÇOS */}
      <section className="bg-white px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white mb-6">
              Serviços de marketing digital para empresas em Niterói
            </h2>
            <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              Cada empresa tem um momento, uma maturidade digital e uma necessidade comercial. Por isso, a Cout Solutions não parte de pacotes prontos. O trabalho começa com leitura estratégica e evolui para uma estrutura que combina posicionamento, tecnologia, busca orgânica, tráfego e automação.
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

      {/* 5. CLUSTER LOCAL */}
      <section className="bg-slate-50 px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-950/50">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-3xl">
            <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#fd3661]">Soluções digitais em Niterói</span>
            <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Escolha o ponto certo para fortalecer sua presença digital
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              Uma estratégia de marketing digital em Niterói pode começar por SEO, tráfego pago, site profissional ou automação. O importante é construir uma estrutura conectada, com páginas específicas, mensuração e caminhos claros para geração de leads.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {localClusterLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.path} to={item.path} className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-[#fd3661]/60 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#fd3661]/10 text-[#fd3661] transition-colors group-hover:bg-[#fd3661] group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-black leading-tight text-slate-900 transition-colors group-hover:text-[#fd3661] dark:text-white">{item.title}</h3>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.description}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#fd3661]">
                    {item.cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. MÉTODO */}
      <section className="bg-slate-900 px-6 py-20 lg:px-20 lg:py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_100%,rgba(253,54,97,0.15),transparent_50%)]"></div>
        <div className="mx-auto max-w-7xl relative z-10">
          <div className="mb-14 max-w-3xl">
            <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#fd3661]">Como trabalhamos</span>
            <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl">
              Marketing com método: diagnóstico, estrutura, execução e evolução
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-300">
              O crescimento digital não depende de uma única ação isolada. Ele nasce da combinação entre clareza estratégica, presença profissional, mensuração e consistência. Por isso, a atuação da Cout Solutions é orientada por etapas.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              ['01', 'Diagnóstico', 'Mapeamos posicionamento, presença digital, site, canais, concorrência e oportunidades de crescimento.'],
              ['02', 'Estratégia', 'Definimos prioridades, mensagem, palavras-chave, funil, canais e estrutura necessária para gerar oportunidades.'],
              ['03', 'Execução', 'Criamos páginas, conteúdos, campanhas, automações e melhorias técnicas alinhadas ao objetivo comercial.'],
              ['04', 'Otimização', 'Acompanhamos dados, ajustamos rotas e evoluímos a presença digital com base em performance e aprendizado.']
            ].map(([number, title, description]) => (
              <div key={number} className="rounded-2xl border border-slate-700 bg-slate-800/50 p-6 backdrop-blur-sm">
                <div className="mb-5 text-3xl font-black text-[#fd3661]">{number}</div>
                <h3 className="mb-3 text-xl font-bold">{title}</h3>
                <p className="leading-relaxed text-slate-300">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. DIFERENCIAÇÃO */}
      <section className="bg-white px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="flex flex-col gap-6">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#fd3661]/10 text-[#fd3661]">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Mais do que uma agência de marketing: uma estrutura digital para crescer
            </h2>
            <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              A Cout Solutions não se limita à criação de posts, anúncios ou peças visuais. Nossa atuação combina marketing, tecnologia e inteligência artificial para organizar a presença digital da empresa como um ativo de crescimento. Isso significa pensar em site, SEO, dados, canais, automações, mensagem e experiência do usuário como partes de um mesmo sistema.
            </p>
          </div>
          <div className="flex flex-col gap-6">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#fd3661]/10 text-[#fd3661]">
              <Award className="h-6 w-6" />
            </div>
            <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Experiência de mercado desde 2010
            </h2>
            <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              A trajetória da Cout Solutions reúne repertório em marketing, performance, comunicação, tecnologia e projetos digitais. Essa maturidade permite conduzir empresas com mais clareza, evitando ações soltas e priorizando decisões que fazem sentido para o momento comercial de cada negócio.
            </p>
          </div>
        </div>
      </section>

      {/* 8. CTA */}
      <section className="bg-slate-50 px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-950/50">
        <div className="mx-auto max-w-5xl rounded-3xl bg-slate-900 p-10 text-center text-white shadow-2xl lg:p-16">
          <BarChart3 className="mx-auto mb-6 h-12 w-12 text-[#fd3661]" />
          <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">
            Quer entender como sua empresa pode crescer no digital em Niterói?
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-300">
            Solicite uma conversa estratégica para avaliar presença digital, oportunidades de SEO, qualidade do site, posicionamento e possíveis caminhos para gerar mais visibilidade e contatos qualificados.
          </p>
          <Link
            to="/#contact"
            className="mx-auto mt-8 inline-flex h-14 min-w-[240px] items-center justify-center gap-2 rounded-lg bg-[#fd3661] px-8 text-lg font-bold text-white transition-all hover:bg-red-600"
          >
            Falar com a Cout Solutions
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="bg-white px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-900">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Perguntas frequentes sobre agência de marketing em Niterói
            </h2>
          </div>
          <div className="flex flex-col gap-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="rounded-xl border border-slate-200 bg-white overflow-hidden transition-all dark:border-slate-800 dark:bg-slate-900"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="flex w-full items-center justify-between p-6 text-left focus:outline-none"
                >
                  <span className="text-lg font-bold text-slate-900 dark:text-white pr-4">
                    {faq.question}
                  </span>
                  {openFaq === index ? (
                    <ChevronUp className="h-5 w-5 text-[#fd3661] flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-slate-400 flex-shrink-0" />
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
                      <div className="px-6 pb-6 text-base leading-relaxed text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-4">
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
