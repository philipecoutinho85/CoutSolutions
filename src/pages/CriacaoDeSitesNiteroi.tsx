import React, { useEffect, useState } from 'react';
import { ArrowRight, Target, Globe, Search, TrendingUp, Cpu, CheckCircle2, ChevronDown, ChevronUp, MapPin, Award, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

const services = [
  {
    icon: Globe,
    title: 'Sites institucionais profissionais',
    description: 'Desenvolvimento de sites que valorizam a marca, organizam a apresentação da empresa e reforçam sua credibilidade.'
  },
  {
    icon: Target,
    title: 'Estrutura comercial e páginas estratégicas',
    description: 'Criação de páginas pensadas para facilitar entendimento, destacar diferenciais e aumentar o potencial de conversão.'
  },
  {
    icon: Search,
    title: 'SEO e presença no Google',
    description: 'Sites construídos com base técnica e estrutura semântica que favorecem melhor presença orgânica e visibilidade no Google.'
  },
  {
    icon: TrendingUp,
    title: 'Performance e experiência',
    description: 'Sites com foco em clareza, navegação, organização da informação e melhor experiência para o usuário.'
  },
  {
    icon: Cpu,
    title: 'Estrutura digital e evolução',
    description: 'Mais do que entregar um site, organizamos uma base digital que pode evoluir junto com a empresa.'
  }
];

const faqs = [
  {
    question: 'Quanto custa a criação de sites em Niterói?',
    answer: 'O valor depende do tipo de projeto, da complexidade da estrutura, das funcionalidades e dos objetivos da empresa. O mais importante é desenvolver um site compatível com a realidade do negócio e com sua estratégia digital.'
  },
  {
    question: 'Vale a pena investir em um site profissional?',
    answer: 'Sim. Um site profissional ajuda a fortalecer credibilidade, melhorar a presença digital da empresa, organizar melhor a comunicação e ampliar oportunidades comerciais.'
  },
  {
    question: 'A Cout Solutions cria apenas sites institucionais?',
    answer: 'Não. A empresa pode desenvolver diferentes tipos de estruturas digitais, de acordo com o perfil e a necessidade de cada projeto.'
  },
  {
    question: 'O site pode ajudar no Google?',
    answer: 'Sim. Um site bem estruturado contribui para SEO, melhora a organização do conteúdo e favorece a presença da empresa nos mecanismos de busca.'
  },
  {
    question: 'A Cout Solutions atende apenas Niterói?',
    answer: 'Não. A empresa pode atender outras regiões, mas esta página foi criada com foco em empresas de Niterói e na relevância local dessa busca.'
  }
];

export default function CriacaoDeSitesNiteroi() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    document.title = "Criação de Sites em Niterói | Cout Solutions";
    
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
      setMetaTag('description', 'Criação de sites em Niterói com foco em estratégia, performance, SEO e estrutura digital para empresas que querem crescer com mais presença online.'),
      setMetaTag('robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'),
      setMetaTag('og:type', 'website', true),
      setMetaTag('og:title', 'Criação de Sites em Niterói | Cout Solutions', true),
      setMetaTag('og:description', 'Criação de sites em Niterói com foco em estratégia, performance, SEO e estrutura digital para empresas que querem crescer com mais presença online.', true),
      setMetaTag('og:url', 'https://www.coutsolutions.com.br/criacao-de-sites-em-niteroi', true),
      setMetaTag('og:site_name', 'Cout Solutions', true),
      setMetaTag('twitter:card', 'summary_large_image'),
      setMetaTag('twitter:title', 'Criação de Sites em Niterói | Cout Solutions'),
      setMetaTag('twitter:description', 'Criação de sites em Niterói com foco em estratégia, performance, SEO e estrutura digital para empresas que querem crescer com mais presença online.')
    ];

    const canonical = setLinkTag('canonical', 'https://www.coutsolutions.com.br/criacao-de-sites-em-niteroi');

    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "name": "Cout Solutions",
      "url": "https://www.coutsolutions.com.br/criacao-de-sites-em-niteroi",
      "description": "Criação de sites em Niterói com foco em estratégia, performance, SEO e estrutura digital para empresas que querem crescer com mais presença online.",
      "areaServed": {
        "@type": "City",
        "name": "Niterói"
      },
      "foundingDate": "2010",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Niterói",
        "addressRegion": "RJ",
        "addressCountry": "BR"
      },
      "serviceType": [
        "Criação de sites em Niterói",
        "Site profissional em Niterói",
        "Desenvolvimento de sites em Niterói",
        "SEO em Niterói",
        "Estrutura digital para empresas em Niterói"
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
        <div className="mx-auto max-w-[1000px] text-center relative z-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#fd3661]/10 px-4 py-1.5 text-sm font-bold uppercase tracking-wider text-[#fd3661] mb-6">
            <MapPin className="h-4 w-4" />
            Atendimento Estratégico
          </span>
          <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white mb-6">
            Criação de Sites em Niterói para empresas que querem crescer com mais <span className="text-[#fd3661]">estrutura digital</span>
          </h1>
          <p className="mx-auto max-w-3xl text-lg font-normal leading-relaxed text-slate-600 sm:text-xl dark:text-slate-400 mb-10">
            Se sua empresa precisa de um site profissional, bem posicionado e preparado para gerar mais credibilidade e oportunidades, a Cout Solutions pode ajudar. Desenvolvemos sites para empresas de Niterói com foco em imagem, clareza, performance e presença digital.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/#contact"
              className="group flex h-14 w-full sm:w-auto min-w-[220px] items-center justify-center gap-2 rounded-lg bg-[#fd3661] px-8 text-lg font-bold text-white transition-all hover:bg-red-600 hover:shadow-lg hover:shadow-[#fd3661]/25"
            >
              <span>Fale com um Especialista</span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <p className="mt-8 text-sm font-medium text-slate-500 dark:text-slate-400">
            Desde 2010, a Cout Solutions desenvolve presença digital, estratégia e estrutura para empresas que querem crescer com mais direção, mais profissionalismo e mais capacidade de evolução.
          </p>
        </div>
      </section>

      {/* 2. BLOCO DE CONTEXTO LOCAL */}
      <section className="bg-white px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-900">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white mb-6">
            Por que investir em criação de sites em Niterói
          </h2>
          <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            Em um mercado cada vez mais digital, o site da empresa deixou de ser apenas um cartão de visitas online. Ele passou a ser uma peça central de credibilidade, posicionamento e geração de oportunidades. Para empresas de Niterói, contar com um site profissional significa apresentar melhor sua proposta, fortalecer a marca, facilitar o contato e sustentar uma presença digital mais consistente.
          </p>
        </div>
      </section>

      {/* 3. BLOCO DE SERVIÇOS */}
      <section className="bg-slate-50 px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-950/50">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white mb-6">
              O que a Cout Solutions pode fazer pela sua empresa
            </h2>
            <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              Cada empresa precisa de uma estrutura digital compatível com seu momento e seus objetivos. Por isso, nosso trabalho não se resume a montar páginas. Desenvolvemos sites que ajudam a comunicar melhor, transmitir mais profissionalismo e preparar a empresa para crescer com mais consistência.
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

      {/* 4. BLOCO DE DIFERENCIAÇÃO & 5. BLOCO DE AUTORIDADE */}
      <section className="bg-white px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="flex flex-col gap-6">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#fd3661]/10 text-[#fd3661]">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Mais do que criar um site
            </h2>
            <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              A Cout Solutions não desenvolve sites como peças isoladas. Nossa proposta combina estratégia, posicionamento, tecnologia e inteligência aplicada para transformar o site em uma base real de presença digital. Isso significa construir algo que represente melhor a empresa, fortaleça sua autoridade e abra espaço para evolução comercial ao longo do tempo.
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
              A Cout Solutions atua no mercado desde 2010. Essa trajetória nos dá repertório, visão prática e maturidade para conduzir projetos com mais clareza, mais critério e mais consistência. Um site profissional não depende apenas de estética. Ele depende de leitura estratégica, organização e entendimento real do que a empresa precisa comunicar.
            </p>
          </div>
        </div>
      </section>

      {/* 6. BLOCO DE ATENDIMENTO LOCAL & POR QUE ESCOLHER */}
      <section className="bg-slate-900 px-6 py-20 lg:px-20 lg:py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_100%,rgba(253,54,97,0.15),transparent_50%)]"></div>
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
          <div className="flex flex-col gap-6">
            <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">
              Atendimento estratégico para empresas de Niterói
            </h2>
            <p className="text-lg leading-relaxed text-slate-300">
              Atendemos empresas de Niterói que precisam melhorar sua presença digital por meio de um site mais profissional, mais claro e mais alinhado com seus objetivos. Isso faz diferença para negócios que precisam transmitir confiança, apresentar melhor seus serviços, fortalecer posicionamento e criar uma estrutura digital mais sólida para crescer.
            </p>
          </div>
          <div className="flex flex-col gap-8 bg-slate-800/50 p-8 rounded-2xl border border-slate-700 backdrop-blur-sm">
            <h3 className="text-2xl font-bold">Por que escolher a Cout Solutions</h3>
            <ul className="flex flex-col gap-4">
              {[
                'Atuação no mercado desde 2010',
                'Sites com visão estratégica',
                'Estrutura digital mais sólida',
                'Integração entre posicionamento, tecnologia e IA',
                'Atendimento profissional e personalizado',
                'Projetos pensados para evolução'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-lg text-slate-200">
                  <CheckCircle2 className="h-6 w-6 text-[#fd3661] flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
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
