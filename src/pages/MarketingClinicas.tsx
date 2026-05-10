import React, { useEffect, useState } from 'react';
import { ArrowRight, Stethoscope, Search, Target, ShieldCheck, CheckCircle2, ChevronDown, ChevronUp, CalendarCheck, BarChart3, Users, Globe, BrainCircuit, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

const services = [
  {
    icon: Search,
    title: 'SEO para clínicas e consultórios',
    description: 'Estrutura de páginas, conteúdo e presença local para sua clínica ser encontrada por pacientes que já pesquisam tratamentos, especialidades e serviços de saúde no Google.'
  },
  {
    icon: Globe,
    title: 'Site profissional para clínica',
    description: 'Criação de páginas institucionais e landing pages com clareza, autoridade, velocidade, experiência mobile e foco em conversão responsável.'
  },
  {
    icon: Target,
    title: 'Tráfego pago para captação de pacientes',
    description: 'Campanhas com segmentação, mensagens adequadas e acompanhamento de indicadores para gerar demanda sem perder cuidado com reputação e conformidade.'
  },
  {
    icon: MessageCircle,
    title: 'Funil de atendimento e agendamento',
    description: 'Organização da jornada entre anúncio, página, WhatsApp, formulário, confirmação e acompanhamento para reduzir perda de oportunidades.'
  },
  {
    icon: BrainCircuit,
    title: 'Automações e inteligência artificial',
    description: 'Aplicação de IA e automações para qualificar contatos, orientar atendimento, registrar demandas e melhorar produtividade da equipe.'
  },
  {
    icon: ShieldCheck,
    title: 'Comunicação com responsabilidade',
    description: 'Estratégia de marketing com linguagem profissional, evitando promessas indevidas e fortalecendo autoridade, confiança e clareza para o paciente.'
  }
];

const clinicSignals = [
  'Páginas por especialidade, procedimento ou serviço',
  'SEO local para buscas com intenção de agendamento',
  'Campanhas pagas conectadas ao WhatsApp e CRM',
  'Comunicação clara, ética e orientada à confiança'
];

const faqs = [
  {
    question: 'O que é marketing para clínicas?',
    answer: 'Marketing para clínicas é a estrutura estratégica usada para posicionar uma clínica no digital, aumentar visibilidade, melhorar autoridade, organizar a jornada do paciente e gerar mais oportunidades de agendamento com responsabilidade.'
  },
  {
    question: 'Marketing para clínicas pode gerar pacientes pelo Google?',
    answer: 'Sim. Pacientes pesquisam sintomas, especialidades, tratamentos, localização e reputação antes de entrar em contato. Um site bem estruturado, SEO local e páginas específicas ajudam a clínica a aparecer para quem já tem intenção de buscar atendimento.'
  },
  {
    question: 'A clínica precisa de site ou só Instagram?',
    answer: 'Redes sociais ajudam no relacionamento, mas o site é a base de autoridade, SEO, conversão e confiança. Para clínicas, o site também permite organizar especialidades, equipe, localização, diferenciais, dúvidas frequentes e canais de agendamento.'
  },
  {
    question: 'A Cout Solutions faz tráfego pago para clínicas?',
    answer: 'Sim. O tráfego pago pode acelerar a geração de demanda, desde que seja conectado a uma página clara, atendimento organizado, mensuração e mensagens responsáveis.'
  },
  {
    question: 'Como evitar marketing genérico para clínicas?',
    answer: 'O primeiro passo é separar especialidades, públicos, serviços, localização, diferenciais e jornada do paciente. A partir disso, a comunicação deixa de ser genérica e passa a responder dúvidas reais de quem procura atendimento.'
  },
  {
    question: 'A página respeita cuidados de comunicação em saúde?',
    answer: 'Sim. A estratégia deve evitar promessas de resultado, sensacionalismo e linguagem inadequada. O foco é clareza, informação, autoridade, reputação e orientação responsável.'
  }
];

export default function MarketingClinicas() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    document.title = 'Marketing para Clínicas | SEO, Sites, Tráfego e IA | Cout Solutions';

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

    const description = 'Marketing para clínicas com estratégia digital, criação de sites, SEO local, tráfego pago, automações e IA para atrair pacientes com mais clareza e responsabilidade.';

    const tags = [
      setMetaTag('description', description),
      setMetaTag('robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'),
      setMetaTag('og:type', 'website', true),
      setMetaTag('og:title', 'Marketing para Clínicas | Cout Solutions', true),
      setMetaTag('og:description', description, true),
      setMetaTag('og:url', 'https://www.coutsolutions.com.br/nichos/marketing-para-clinicas', true),
      setMetaTag('og:site_name', 'Cout Solutions', true),
      setMetaTag('og:locale', 'pt_BR', true),
      setMetaTag('twitter:card', 'summary_large_image'),
      setMetaTag('twitter:title', 'Marketing para Clínicas | Cout Solutions'),
      setMetaTag('twitter:description', description)
    ];

    const canonical = setLinkTag('canonical', 'https://www.coutsolutions.com.br/nichos/marketing-para-clinicas');

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ProfessionalService',
          name: 'Cout Solutions',
          url: 'https://www.coutsolutions.com.br/nichos/marketing-para-clinicas',
          description,
          serviceType: [
            'Marketing para clínicas',
            'SEO para clínicas',
            'Criação de sites para clínicas',
            'Tráfego pago para clínicas',
            'Automação comercial para clínicas'
          ],
          areaServed: ['Brasil', 'Rio de Janeiro', 'Niterói']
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
        }
      ]
    };

    let scriptTag = document.querySelector('#json-ld-marketing-clinicas');
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.setAttribute('id', 'json-ld-marketing-clinicas');
      scriptTag.setAttribute('type', 'application/ld+json');
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = JSON.stringify(jsonLd);

    return () => {
      tags.forEach((tag) => tag?.remove());
      canonical?.remove();
      scriptTag?.remove();
      document.title = 'Cout Solutions | Agência de Marketing, Software e IA';
      setMetaTag('description', 'Agência de marketing, tecnologia e inteligência artificial para empresas que querem crescer com mais estratégia, estrutura e consistência.');
    };
  }, []);

  return (
    <div className="flex w-full flex-col">
      <section className="relative flex min-h-[82vh] flex-col justify-center overflow-hidden bg-slate-50 px-6 py-20 dark:bg-slate-950 lg:px-20 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(253,54,97,0.10),transparent_48%)]" />
        <div className="relative z-10 mx-auto max-w-[1120px] text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#fd3661]/10 px-4 py-1.5 text-sm font-bold uppercase tracking-wider text-[#fd3661]">
            <Stethoscope className="h-4 w-4" />
            Marketing para Clínicas
          </span>
          <h1 className="mb-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
            Marketing para clínicas que precisam atrair pacientes com <span className="text-[#fd3661]">estratégia, confiança e previsibilidade</span>
          </h1>
          <p className="mx-auto mb-10 max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-400 sm:text-xl">
            A Cout Solutions estrutura presença digital para clínicas com site profissional, SEO local, tráfego pago, páginas de conversão, automações e inteligência artificial. O objetivo é transformar busca, reputação e atendimento em oportunidades reais de agendamento.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/#contact" className="group flex h-14 w-full min-w-[250px] items-center justify-center gap-2 rounded-lg bg-[#fd3661] px-8 text-lg font-bold text-white transition-all hover:bg-red-600 hover:shadow-lg hover:shadow-[#fd3661]/25 sm:w-auto">
              Solicitar diagnóstico
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 dark:bg-slate-900 lg:px-20 lg:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="mb-6 text-3xl font-black leading-tight tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Pacientes pesquisam antes de agendar. Sua clínica precisa aparecer com autoridade.
          </h2>
          <p className="mb-6 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            A decisão do paciente começa no digital: ele compara clínicas, busca especialidades, avalia localização, lê informações, observa reputação e decide se confia antes de enviar uma mensagem. Por isso, marketing para clínicas não pode ser apenas postagem em rede social.
          </p>
          <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            É preciso construir uma estrutura que conecte posicionamento, conteúdo, SEO, site, tráfego, atendimento e dados. Essa é a proposta da Cout Solutions: marketing com visão de negócio, tecnologia como base e IA para aumentar eficiência.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20 dark:bg-slate-950/50 lg:px-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#fd3661]">SEO, tráfego e jornada do paciente</span>
            <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Uma clínica cresce melhor quando o marketing conversa com o atendimento.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              Não basta atrair cliques. É necessário transformar intenção de busca em contato qualificado e contato qualificado em agendamento. Para isso, a página, a mensagem, o WhatsApp, o formulário e o acompanhamento precisam funcionar como uma jornada única.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {clinicSignals.map((item, index) => (
              <div key={index} className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <CheckCircle2 className="mb-4 h-6 w-6 text-[#fd3661]" />
                <p className="font-semibold leading-relaxed text-slate-800 dark:text-slate-200">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 dark:bg-slate-900 lg:px-20 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <h2 className="mb-6 text-3xl font-black leading-tight tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Estrutura de marketing digital para clínicas
            </h2>
            <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              Cada clínica tem especialidades, localização, público, maturidade digital e metas diferentes. O trabalho começa com diagnóstico e evolui para uma estrutura integrada de atração, conversão e acompanhamento.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className="group flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:border-[#fd3661]/50 hover:shadow-lg hover:shadow-[#fd3661]/5 dark:border-slate-800 dark:bg-slate-900">
                  <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-50 text-slate-900 transition-colors group-hover:bg-[#fd3661] group-hover:text-white dark:bg-slate-800 dark:text-slate-100">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold leading-tight text-slate-900 transition-colors group-hover:text-[#fd3661] dark:text-white">{service.title}</h3>
                  <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-slate-900 px-6 py-20 text-white lg:px-20 lg:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_100%,rgba(253,54,97,0.16),transparent_50%)]" />
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mb-14 max-w-3xl">
            <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#fd3661]">Método Cout Solutions</span>
            <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl">
              Diagnóstico, posicionamento, página, tráfego e evolução contínua.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-300">
              A clínica precisa de clareza antes de escala. Por isso, estruturamos primeiro a mensagem e a jornada. Depois, conectamos canais, dados e otimizações.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              ['01', 'Diagnóstico', 'Análise de posicionamento, site, canais, especialidades, concorrência e pontos de perda na jornada.'],
              ['02', 'Estrutura', 'Criação ou melhoria de páginas, SEO, mensagens, ofertas institucionais e canais de contato.'],
              ['03', 'Aquisição', 'Tráfego pago, conteúdo, busca orgânica e campanhas orientadas para contatos qualificados.'],
              ['04', 'Otimização', 'Acompanhamento de dados, ajustes de rota, melhorias no funil e automações para ganhar eficiência.']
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

      <section className="bg-white px-6 py-20 dark:bg-slate-900 lg:px-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#fd3661]/10 text-[#fd3661]"><Users className="h-6 w-6" /></div>
            <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 dark:text-white sm:text-4xl">Atração com reputação, não apenas volume de leads</h2>
            <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400">Para clínicas, qualidade da comunicação importa. O objetivo não é gerar qualquer contato, mas construir uma presença que transmita confiança e facilite a decisão responsável do paciente.</p>
          </div>
          <div className="flex flex-col gap-6">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#fd3661]/10 text-[#fd3661]"><CalendarCheck className="h-6 w-6" /></div>
            <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 dark:text-white sm:text-4xl">Do clique ao agendamento</h2>
            <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400">A estratégia considera a jornada completa: página, mensagem, canais de contato, atendimento, confirmação e análise de oportunidades perdidas.</p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20 dark:bg-slate-950/50 lg:px-20 lg:py-24">
        <div className="mx-auto max-w-5xl rounded-3xl bg-slate-900 p-10 text-center text-white shadow-2xl lg:p-16">
          <BarChart3 className="mx-auto mb-6 h-12 w-12 text-[#fd3661]" />
          <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">Quer transformar o marketing da sua clínica em uma estrutura de crescimento?</h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-300">Solicite uma conversa estratégica para avaliar presença digital, site, SEO, campanhas, atendimento e oportunidades de melhoria na jornada do paciente.</p>
          <Link to="/#contact" className="mx-auto mt-8 inline-flex h-14 min-w-[250px] items-center justify-center gap-2 rounded-lg bg-[#fd3661] px-8 text-lg font-bold text-white transition-all hover:bg-red-600">
            Falar com a Cout Solutions
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      <section className="bg-white px-6 py-20 dark:bg-slate-900 lg:px-20 lg:py-24">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 dark:text-white sm:text-4xl">Perguntas frequentes sobre marketing para clínicas</h2>
          </div>
          <div className="flex flex-col gap-4">
            {faqs.map((faq, index) => (
              <div key={index} className="overflow-hidden rounded-xl border border-slate-200 bg-white transition-all dark:border-slate-800 dark:bg-slate-900">
                <button onClick={() => setOpenFaq(openFaq === index ? null : index)} className="flex w-full items-center justify-between p-6 text-left focus:outline-none">
                  <span className="pr-4 text-lg font-bold text-slate-900 dark:text-white">{faq.question}</span>
                  {openFaq === index ? <ChevronUp className="h-5 w-5 shrink-0 text-[#fd3661]" /> : <ChevronDown className="h-5 w-5 shrink-0 text-slate-400" />}
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                      <div className="border-t border-slate-100 px-6 pb-6 pt-4 text-base leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-400">{faq.answer}</div>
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
