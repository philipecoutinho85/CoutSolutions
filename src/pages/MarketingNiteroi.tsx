import React, { useEffect, useState } from 'react';
import { ArrowRight, Target, Globe, Search, TrendingUp, Cpu, CheckCircle2, ChevronDown, ChevronUp, MapPin, Award, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

const services = [
  {
    icon: Target,
    title: 'Estratégia de marketing digital',
    description: 'Planejamento com foco em posicionamento, mensagem, canais, direção estratégica e fortalecimento da presença digital da empresa.'
  },
  {
    icon: Globe,
    title: 'Criação de sites profissionais',
    description: 'Desenvolvimento de sites institucionais e páginas comerciais com foco em imagem, clareza, performance e geração de oportunidades.'
  },
  {
    icon: Search,
    title: 'SEO e presença no Google',
    description: 'Otimização para mecanismos de busca, SEO local e fortalecimento da visibilidade da empresa para ser encontrada com mais facilidade por quem já procura pelo que ela oferece.'
  },
  {
    icon: TrendingUp,
    title: 'Inteligência Artificial',
    description: 'IA não é tendência aqui. É método de trabalho. Automações, assistentes e ferramentas inteligentes que reduzem custo operacional.'
  },
  {
    icon: Cpu,
    title: 'Estrutura digital e automações',
    description: 'Organização de processos, fluxos e soluções digitais que ajudam a empresa a operar melhor e crescer com mais eficiência.'
  }
];

const faqs = [
  {
    question: 'O que faz uma agência de marketing em Niterói?',
    answer: 'Uma agência de marketing em Niterói ajuda empresas a melhorar presença digital, posicionamento, comunicação, geração de demanda e performance comercial com estratégias adequadas ao contexto local.'
  },
  {
    question: 'Vale a pena contratar uma agência de marketing digital em Niterói?',
    answer: 'Sim. Para empresas que querem crescer com mais consistência, melhorar presença no Google, fortalecer a marca e estruturar melhor sua comunicação, contar com uma agência local pode trazer mais direção e mais eficiência.'
  },
  {
    question: 'Quais serviços a Cout Solutions oferece?',
    answer: 'A Cout Solutions atua com estratégia de marketing digital, criação de sites, SEO, tráfego pago, estrutura digital, tecnologia e inteligência artificial aplicada ao crescimento das empresas.'
  },
  {
    question: 'A Cout Solutions atende apenas Niterói?',
    answer: 'Não. A empresa pode atender outras regiões, mas esta página foi criada com foco no atendimento de empresas em Niterói e na relevância local dessa busca.'
  },
  {
    question: 'A Cout Solutions também desenvolve sites, software e soluções com IA?',
    answer: 'Sim. Além da atuação como agência de marketing, a Cout Solutions também desenvolve sites, estrutura digital, software e soluções com inteligência artificial como diferenciais estratégicos para projetos que exigem mais profundidade.'
  }
];

export default function MarketingNiteroi() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    document.title = "Agência de Marketing em Niterói | Cout Solutions";
    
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
      setMetaTag('description', 'Agência de marketing em Niterói com foco em estratégia, sites, SEO, tráfego pago e estrutura digital para empresas que querem crescer.'),
      setMetaTag('robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'),
      setMetaTag('og:type', 'website', true),
      setMetaTag('og:title', 'Agência de Marketing em Niterói | Cout Solutions', true),
      setMetaTag('og:description', 'Agência de marketing em Niterói com foco em estratégia, sites, SEO, tráfego pago e estrutura digital para empresas que querem crescer.', true),
      setMetaTag('og:url', 'https://www.coutsolutions.com.br/agencia-de-marketing-em-niteroi', true),
      setMetaTag('og:site_name', 'Cout Solutions', true),
      setMetaTag('twitter:card', 'summary_large_image'),
      setMetaTag('twitter:title', 'Agência de Marketing em Niterói | Cout Solutions'),
      setMetaTag('twitter:description', 'Agência de marketing em Niterói com foco em estratégia, sites, SEO, tráfego pago e estrutura digital para empresas que querem crescer.')
    ];

    const canonical = setLinkTag('canonical', 'https://www.coutsolutions.com.br/agencia-de-marketing-em-niteroi');

    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "name": "Cout Solutions",
      "url": "https://www.coutsolutions.com.br/agencia-de-marketing-em-niteroi",
      "description": "Agência de marketing em Niterói com foco em estratégia, sites, SEO, tráfego pago e estrutura digital para empresas que querem crescer.",
      "areaServed": "Niterói",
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
        "Criação de sites em Niterói"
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
        <div className="mx-auto max-w-[1000px] text-center relative z-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#fd3661]/10 px-4 py-1.5 text-sm font-bold uppercase tracking-wider text-[#fd3661] mb-6">
            <MapPin className="h-4 w-4" />
            Atendimento Estratégico
          </span>
          <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white mb-6">
            Agência de Marketing em Niterói para empresas que querem crescer com <span className="text-[#fd3661]">estratégia</span>
          </h1>
          <p className="mx-auto max-w-3xl text-lg font-normal leading-relaxed text-slate-600 sm:text-xl dark:text-slate-400 mb-10">
            Se sua empresa precisa de mais visibilidade, mais clareza comercial e uma presença digital que realmente sustente crescimento, a Cout Solutions pode ajudar. Atuamos com estratégia, marketing digital, websites, SEO e inteligência aplicada para empresas de Niterói que querem evoluir com consistência.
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
            Por que contar com uma agência de marketing em Niterói
          </h2>
          <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            Empresas de Niterói competem por atenção em um ambiente cada vez mais disputado. Ter presença digital hoje é o mínimo. O que realmente diferencia uma empresa é a capacidade de comunicar com clareza, aparecer nos canais certos, fortalecer sua autoridade e transformar visibilidade em oportunidade comercial. Contar com uma agência de marketing em Niterói permite construir estratégias mais conectadas ao contexto local, ao comportamento do público da região e à realidade do mercado em que sua empresa atua.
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
              Cada negócio tem um momento, uma necessidade e um nível de maturidade digital. Por isso, nosso trabalho não começa com fórmula pronta. Começa com leitura estratégica. A partir daí, estruturamos ações que fortalecem a presença da sua empresa, aumentam sua capacidade de atrair oportunidades e criam uma base mais consistente para crescer.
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
              Mais do que uma agência de marketing
            </h2>
            <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              A Cout Solutions não se limita à comunicação. Nossa atuação combina estratégia, marketing, tecnologia e inteligência artificial para dar mais estrutura à presença digital das empresas. Isso significa que, além de atrair atenção, ajudamos a construir uma base mais profissional, mais eficiente e mais preparada para sustentar crescimento. Para empresas que querem mais do que posts, campanhas ou presença visual, essa diferença importa.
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
              A Cout Solutions atua no mercado desde 2010. Essa trajetória nos dá repertório, visão prática e maturidade para conduzir projetos com mais clareza, mais critério e mais consistência. Ao longo dos anos, aprendemos que crescer no digital exige muito mais do que execução. Exige direção, leitura de cenário, capacidade de adaptação e compromisso com uma estrutura que faça sentido para o momento de cada empresa.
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
              Atendemos empresas de Niterói que querem melhorar sua presença digital, fortalecer seu posicionamento e crescer com mais consistência. Nosso trabalho é construir estrutura, e não apenas entregar peças soltas. Isso faz diferença para negócios que precisam vender mais, ganhar relevância, reforçar autoridade ou organizar melhor sua operação digital. Em uma cidade com perfis empresariais diversos, estratégia bem aplicada deixa de ser diferencial e passa a ser necessidade.
            </p>
          </div>
          <div className="flex flex-col gap-8 bg-slate-800/50 p-8 rounded-2xl border border-slate-700 backdrop-blur-sm">
            <h3 className="text-2xl font-bold">Por que escolher a Cout Solutions</h3>
            <ul className="flex flex-col gap-4">
              {[
                'Atuação no mercado desde 2010',
                'Estratégia antes da execução',
                'Marketing com visão de negócio',
                'Capacidade de integrar tecnologia e IA',
                'Estrutura digital mais sólida',
                'Atendimento profissional e personalizado'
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

      {/* 8. CTA FINAL */}
      <section className="bg-white px-6 py-24 lg:px-20 lg:py-32 dark:bg-slate-900 text-center">
        <div className="mx-auto max-w-4xl flex flex-col items-center gap-8">
          <h2 className="text-4xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            Pronto para transformar sua presença digital?
          </h2>
          <p className="text-xl leading-relaxed text-slate-600 dark:text-slate-400 max-w-2xl">
            Nossa equipe de especialistas está pronta para ajudar sua empresa a alcançar novos patamares com tecnologia e IA.
          </p>
          <Link
            to="/#contact"
            className="group mt-4 flex h-14 w-full sm:w-auto min-w-[240px] items-center justify-center gap-2 rounded-lg bg-[#fd3661] px-8 text-lg font-bold text-white transition-all hover:bg-red-600 hover:shadow-xl hover:shadow-[#fd3661]/25 hover:-translate-y-1"
          >
            <span>Fale com um Especialista</span>
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
  );
}
