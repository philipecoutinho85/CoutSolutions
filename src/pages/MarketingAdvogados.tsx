import '../styles/marketing-advogados-ux-flat.css'
import '../styles/marketing-advogados-faq-contrast.css'
import '../styles/marketing-advogados-final-cta.css'
import '../styles/marketing-advogados-compliance.css'
import '../styles/marketing-advogados-diferenca-perceptivel.css'
import '../styles/marketing-advogados-motion.css'
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  BrainCircuit,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Globe2,
  Network,
  Search,
  ShieldCheck,
  Target,
  Workflow,
} from 'lucide-react';
import { motion } from 'motion/react';
import LegalOfficeExperience from '../components/LegalOfficeExperience';
import { initializeLegalPageMotion } from '../lib/legalPageMotion';
import { applySeoMeta, createJsonLdScript, restoreDefaultSeoMeta, useSeoEffect, isSeoSnapshot, routeWebPage } from '../lib/seoMeta';

const pillars = [
  {
    icon: Search,
    title: 'Ser encontrado quando a intenção já existe',
    description:
      'SEO, arquitetura de páginas e conteúdo para aumentar a presença do escritório nas buscas relevantes, sem depender apenas de redes sociais ou indicação.',
  },
  {
    icon: Globe2,
    title: 'Transmitir autoridade antes da primeira conversa',
    description:
      'Site, experiência, mensagem e prova de consistência para que a percepção digital acompanhe o nível técnico que o escritório entrega no trabalho jurídico.',
  },
  {
    icon: Target,
    title: 'Atrair demanda com critério, não com promessa',
    description:
      'Mídia e jornadas desenhadas para gerar descoberta e contato dentro de uma comunicação sóbria, informativa e coerente com as regras da advocacia.',
  },
  {
    icon: BarChart3,
    title: 'Saber o que realmente gera interesse',
    description:
      'Mensuração de origem, comportamento, formulários e canais de contato para reduzir achismo e tomar decisões de marketing com base em evidências.',
  },
  {
    icon: Workflow,
    title: 'Conectar marketing ao atendimento',
    description:
      'Fluxos entre página, formulário, WhatsApp, CRM e rotina interna para diminuir perda de oportunidades e melhorar a experiência de quem procura o escritório.',
  },
  {
    icon: BrainCircuit,
    title: 'Usar tecnologia sem perder o julgamento humano',
    description:
      'Automação e inteligência artificial aplicadas a tarefas, triagem operacional, conteúdo e dados, preservando revisão humana, responsabilidade e contexto.',
  },
];

const differentiators = [
  {
    number: '01',
    title: 'Diagnóstico antes de canal',
    description:
      'A decisão não começa por “Instagram, Google Ads ou site”. Começa entendendo posicionamento, maturidade digital, jornada, gargalos e objetivo de negócio.',
  },
  {
    number: '02',
    title: 'Marketing + tecnologia + dados',
    description:
      'A estratégia não termina na campanha. Página, tracking, CRM, automação e mensuração fazem parte do mesmo sistema de crescimento.',
  },
  {
    number: '03',
    title: 'Experiência compatível com reputação',
    description:
      'O digital precisa transmitir discrição, clareza, autoridade e confiança. O escritório não é tratado como um produto de varejo.',
  },
  {
    number: '04',
    title: 'Limites éticos entram no desenho',
    description:
      'A comunicação é estruturada considerando as regras aplicáveis ao marketing jurídico desde o início, e não apenas como uma revisão depois da campanha pronta.',
  },
];

const systemSteps = [
  ['01', 'Reputação', 'O que o escritório precisa preservar e tornar perceptível.'],
  ['02', 'Descoberta', 'Como ser encontrado por quem já demonstra intenção.'],
  ['03', 'Experiência', 'Como site, conteúdo e linguagem constroem confiança.'],
  ['04', 'Contato', 'Como facilitar o próximo passo sem apelo comercial agressivo.'],
  ['05', 'Dados', 'Como entender origem, interesse e qualidade das interações.'],
  ['06', 'Evolução', 'Como otimizar o sistema sem perder coerência de posicionamento.'],
];

const faqs = [
  {
    question: 'O que é marketing para advogados?',
    answer:
      'Marketing para advogados é a aplicação planejada de posicionamento, conteúdo, site, SEO, mídia, dados e tecnologia à realidade da advocacia. A estratégia precisa respeitar os limites éticos e regulatórios aplicáveis à publicidade profissional.',
  },
  {
    question: 'Como funciona uma estratégia de marketing para escritório de advocacia?',
    answer:
      'Uma estratégia de marketing para escritório de advocacia conecta posicionamento, site, SEO para advogados, conteúdo, mídia paga, mensuração, CRM e automação. A combinação depende da maturidade do escritório, das áreas de atuação, da jornada de quem procura o serviço e dos limites éticos aplicáveis à publicidade jurídica.',
  },
  {
    question: 'Advogado pode fazer marketing digital?',
    answer:
      'Sim. O Provimento 205/2021 da OAB admite marketing jurídico, desde que a comunicação respeite os preceitos éticos da profissão e as limitações previstas nas normas da advocacia, incluindo objetividade, veracidade, discrição e sobriedade.',
  },
  {
    question: 'Advogados podem anunciar no Google?',
    answer:
      'A publicidade profissional pode utilizar anúncios pagos ou não nos meios admitidos pelas normas da OAB, desde que não configure captação indevida de clientela, mercantilização, promessa de resultado ou outras práticas vedadas. A estratégia deve ser desenhada dentro desses limites.',
  },
  {
    question: 'Um escritório precisa de site mesmo usando Instagram e LinkedIn?',
    answer:
      'Redes sociais ajudam na distribuição e no relacionamento, mas o site é um ativo próprio para organizar áreas de atuação, autoridade, conteúdo, presença no Google, experiência mobile e caminhos de contato. Também permite mensurar melhor a jornada digital.',
  },
  {
    question: 'Qual é a diferença da Cout Solutions para uma agência de marketing jurídico?',
    answer:
      'A Cout Solutions trabalha a operação digital como um sistema: posicionamento, experiência, SEO, mídia, tracking, CRM, automação e dados são conectados ao mesmo objetivo. O foco não é entregar peças isoladas, mas estruturar uma presença digital coerente, mensurável e capaz de evoluir.',
  },
  {
    question: 'A Cout Solutions promete clientes ou resultados?',
    answer:
      'Não. A proposta é construir estratégia, presença, tecnologia e mensuração para melhorar a capacidade do escritório de ser encontrado, percebido e acompanhado digitalmente. Resultados dependem de mercado, posicionamento, execução, concorrência, atendimento e outros fatores que não permitem garantia séria.',
  },
];

export default function MarketingAdvogados() {
  const page = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (page.current) return initializeLegalPageMotion(page.current);
  }, []);

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSeoEffect(() => {
    const canonicalUrl = 'https://www.coutsolutions.com.br/marketing-para-advogados';
    const title = 'Marketing para Advogados | Estratégia e Growth | Cout Solutions';
    const description =
      'Marketing para advogados e escritórios com estratégia, site, SEO, tráfego, dados e automação, respeitando os limites éticos da publicidade jurídica.';

    const cleanupSeo = applySeoMeta({ title, description, canonicalUrl });
    const cleanupJsonLd = createJsonLdScript('json-ld-marketing-advogados', {
      '@context': 'https://schema.org',
      '@graph': [
        routeWebPage(title, description, canonicalUrl),
        {
          '@type': 'Service',
          '@id': `${canonicalUrl}#service`,
          name: 'Marketing para Advogados',
          url: canonicalUrl,
          description,
          provider: {
            '@type': 'Organization',
            name: 'Cout Solutions',
            url: 'https://www.coutsolutions.com.br/',
          },
          areaServed: 'Brasil',
          serviceType: [
            'Marketing para advogados',
            'Marketing jurídico',
            'SEO para advogados',
            'Criação de sites para advogados',
            'Tráfego pago para advogados',
            'Automação para escritórios de advocacia',
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.coutsolutions.com.br/' },
            { '@type': 'ListItem', position: 2, name: 'Marketing para Advogados', item: canonicalUrl },
          ],
        },
      ],
    });

    return () => {
      cleanupJsonLd();
      cleanupSeo();
      restoreDefaultSeoMeta();
    };
  }, []);

  return (
    <div ref={page} className="w-full bg-[#090b0e] text-white legal-marketing-page">
      <section className="legal-cinema-hero relative min-h-[88vh] overflow-hidden border-b border-white/10 bg-[#090b0e] px-6 py-20 lg:px-20 lg:py-24">
        <LegalOfficeExperience />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_28%,rgba(253,54,97,0.12),transparent_28%),linear-gradient(115deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[length:auto,42px_42px]" />
        <div className="relative z-10 mx-auto grid min-h-[72vh] max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="max-w-3xl"
          >
            <div className="mb-8 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-[#fd3661]">
              <span className="h-px w-10 bg-[#fd3661]" />
              Marketing para advogados
            </div>
            <h1 className="max-w-4xl text-4xl font-black leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl xl:text-7xl">
              Marketing para advogados com estratégia, tecnologia e autoridade digital.
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/66 sm:text-xl">
              A Cout Solutions estrutura marketing jurídico para advogados e escritórios com posicionamento, sites, SEO para advogados, tráfego pago, dados e automação — conectados para construir presença digital com sobriedade e mensuração.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                to="/#contact"
                className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-[#fd3661] px-7 text-base font-bold text-white transition-all hover:-translate-y-0.5 hover:shadow-[0_20px_60px_rgba(253,54,97,.28)]"
              >
                Solicitar diagnóstico estratégico
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="#porque-cout"
                className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/16 px-7 text-base font-semibold text-white/84 transition-colors hover:border-white/34 hover:text-white"
              >
                Por que a Cout
              </a>
            </div>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-white/42">
              Sem fórmula pronta. Sem promessa de resultado. Estratégia construída para o contexto, a reputação e a maturidade digital do escritório.
            </p>
          </motion.div>

          <div className="relative hidden min-h-[620px] lg:block" aria-hidden="true" />
        </div>
      </section>

      <section className="bg-[#0d1014] px-6 py-20 lg:px-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#fd3661]">O conflito silencioso</span>
            <h2 className="mt-5 text-3xl font-black leading-tight tracking-[-0.025em] sm:text-4xl lg:text-5xl">
              Você estudou anos para construir autoridade. Seu digital transmite isso em segundos?
            </h2>
          </div>
          <div className="grid gap-4">
            {[
              'Dependência excessiva de indicação para gerar novas conversas.',
              'Site que informa, mas não diferencia o escritório nem organiza a decisão.',
              'Conteúdo publicado sem uma estratégia clara de posicionamento e descoberta.',
              'Investimento em mídia sem saber quais contatos realmente vieram de cada canal.',
              'Ferramentas, formulários e atendimento funcionando como iniciativas separadas.',
            ].map((item, index) => (
              <div key={item} className="group flex gap-5 rounded-2xl border border-white/8 bg-white/[0.025] p-6 transition-colors hover:border-[#fd3661]/30 hover:bg-white/[0.04]">
                <span className="mt-0.5 text-sm font-black text-[#fd3661]">0{index + 1}</span>
                <p className="text-lg leading-relaxed text-white/72">{item}</p>
              </div>
            ))}
            <p className="mt-4 text-lg leading-relaxed text-white/54">
              Quando a presença digital não acompanha a qualidade técnica, o mercado não consegue perceber a diferença antes da primeira conversa.
            </p>
          </div>
        </div>
      </section>

      <section id="porque-cout" className="relative overflow-hidden bg-[#f4f1eb] px-6 py-20 text-[#101216] lg:px-20 lg:py-28">
        <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-[#fd3661]/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-end">
            <div>
              <span className="text-xs font-black uppercase tracking-[0.28em] text-[#fd3661]">Por que Cout Solutions</span>
              <h2 className="mt-5 text-3xl font-black leading-tight tracking-[-0.03em] sm:text-4xl lg:text-5xl">
                Não vendemos um pacote de marketing. Desenhamos o sistema digital do escritório.
              </h2>
            </div>
            <p className="max-w-2xl text-lg leading-relaxed text-[#101216]/64 lg:justify-self-end">
              Em vez de tratar site, conteúdo, tráfego, dados e tecnologia como entregas isoladas, a Cout conecta essas camadas para que o escritório seja encontrado, percebido, acompanhado e otimizado de forma coerente.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
            {differentiators.map((item) => (
              <div key={item.number} className="rounded-3xl border border-black/8 bg-white/70 p-7 shadow-[0_18px_60px_rgba(15,23,42,.06)] backdrop-blur-sm sm:p-8">
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-4xl font-black tracking-[-0.04em] text-[#fd3661]">{item.number}</span>
                  <ShieldCheck className="h-6 w-6 text-black/35" />
                </div>
                <h3 className="text-2xl font-black tracking-tight">{item.title}</h3>
                <p className="mt-4 leading-relaxed text-black/58">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-3xl bg-[#111418] p-8 text-white sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-12">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#fd3661]">A diferença precisa ser perceptível</span>
              <p className="mt-4 text-2xl font-black leading-tight tracking-[-0.02em] sm:text-3xl">
                O escritório não precisa parecer mais “comercial”. Precisa parecer mais sólido, mais claro e mais confiável.
              </p>
            </div>
            <Link to="/#contact" className="mt-8 inline-flex shrink-0 items-center gap-2 font-bold text-[#fd3661] lg:mt-0">
              Conversar com a Cout <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#090b0e] px-6 py-20 lg:px-20 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#fd3661]">Cout Legal Growth System</span>
            <h2 className="mt-5 text-3xl font-black leading-tight tracking-[-0.03em] sm:text-4xl lg:text-5xl">
              Da reputação à mensuração, uma arquitetura única.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/58">
              A metodologia organiza a operação digital do escritório em uma sequência lógica. Cada camada prepara a próxima.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">
            {systemSteps.map(([number, title, description]) => (
              <div key={number} className="min-h-56 bg-[#0d1014] p-7 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-black text-[#fd3661]">{number}</span>
                  <Network className="h-5 w-5 text-white/22" />
                </div>
                <h3 className="mt-10 text-2xl font-black">{title}</h3>
                <p className="mt-4 leading-relaxed text-white/52">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#11151a] px-6 py-20 lg:px-20 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#fd3661]">Infraestrutura de crescimento</span>
              <h2 className="mt-5 text-3xl font-black leading-tight tracking-[-0.03em] sm:text-4xl lg:text-5xl">
                Marketing jurídico para advogados: SEO, site, mídia, dados e tecnologia em uma só arquitetura.
              </h2>
            </div>
            <p className="text-lg leading-relaxed text-white/56">
              Uma estratégia de marketing para escritórios de advocacia precisa conectar presença no Google, SEO para advogados, site, conteúdo, mídia paga, dados de primeira parte, CRM e automação. O objetivo é criar uma operação própria, mensurável e coerente com a reputação do escritório.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="group rounded-3xl border border-white/8 bg-white/[0.025] p-7 transition-all hover:-translate-y-1 hover:border-[#fd3661]/30 hover:bg-white/[0.04] sm:p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-[#fd3661] transition-colors group-hover:border-[#fd3661]/30">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-7 text-xl font-black leading-tight">{pillar.title}</h3>
                  <p className="mt-4 leading-relaxed text-white/52">{pillar.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#ece8e1] px-6 py-20 text-[#101216] lg:px-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-[.95fr_1.05fr] lg:items-center">
          <div>
            <span className="text-xs font-black uppercase tracking-[0.28em] text-[#fd3661]">Compliance como arquitetura</span>
            <h2 className="mt-5 text-3xl font-black leading-tight tracking-[-0.03em] sm:text-4xl lg:text-5xl">
              Crescer sem descaracterizar a advocacia.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-black/62">
              O Provimento 205/2021 da OAB permite o marketing jurídico dentro dos preceitos éticos da profissão. Por isso, estratégia e criação precisam considerar objetividade, veracidade, discrição, sobriedade e os limites contra captação indevida ou mercantilização.
            </p>
            <a
              href="https://www.oab.org.br/leisnormas/legislacao/provimentos/205-2021"
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-2 text-sm font-black text-[#bd2142] underline decoration-black/20 underline-offset-4"
            >
              Consultar o Provimento 205/2021 da OAB <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="rounded-[2rem] border border-black/8 bg-white/70 p-7 shadow-[0_24px_80px_rgba(15,23,42,.07)] sm:p-9">
            <div className="mb-7 flex items-center gap-3">
              <ShieldCheck className="h-7 w-7 text-[#fd3661]" />
              <span className="font-black">Princípios incorporados ao processo</span>
            </div>
            <div className="grid gap-4">
              {[
                'Mensagem informativa e sustentada por informações verdadeiras.',
                'Sem promessa de resultado ou garantia comercial artificial.',
                'Sem transformar autoridade jurídica em linguagem de varejo.',
                'Revisão do contexto antes de automação, mídia ou escala.',
                'Tecnologia como apoio à operação, não como substituição do julgamento profissional.',
              ].map((item) => (
                <div key={item} className="flex gap-3 border-b border-black/7 pb-4 last:border-0 last:pb-0">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#fd3661]" />
                  <p className="leading-relaxed text-black/64">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0b0e12] px-6 py-20 lg:px-20 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#fd3661]">Seleção estratégica</span>
              <h2 className="mt-5 text-3xl font-black leading-tight tracking-[-0.03em] sm:text-4xl lg:text-5xl">
                A Cout faz mais sentido para quem quer construir patrimônio digital, não buscar um atalho promocional.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-white/56">
                A proposta é especialmente adequada para escritórios e profissionais que já têm competência técnica e querem fazer o digital representar melhor essa qualidade, com estrutura para crescer e medir.
              </p>
            </div>
            <div className="grid gap-4">
              {[
                'Escritórios consolidados cuja presença digital ficou abaixo do padrão da operação.',
                'Advogados com especialização real que precisam ser encontrados em buscas relevantes.',
                'Equipes que já investem em marketing, mas ainda não conectaram dados, atendimento e tecnologia.',
                'Operações que valorizam reputação, consistência e evolução de longo prazo.',
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-white/8 bg-white/[0.025] p-6">
                  <div className="flex gap-4">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#fd3661]" />
                    <p className="text-lg leading-relaxed text-white/72">{item}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f6f3ee] px-6 py-20 text-[#101216] lg:px-20 lg:py-28">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <span className="text-xs font-black uppercase tracking-[0.28em] text-[#fd3661]">Perguntas frequentes</span>
            <h2 className="mt-5 text-3xl font-black tracking-[-0.03em] sm:text-4xl">Marketing para advogados, sem respostas genéricas.</h2>
          </div>
          <div className="mt-12 divide-y divide-black/8 border-y border-black/8">
            {faqs.map((faq, index) => {
              const isOpen = isSeoSnapshot() || openFaq === index;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                  >
                    <span className="text-lg font-black sm:text-xl">{faq.question}</span>
                    {isOpen ? <ChevronUp className="h-5 w-5 shrink-0 text-[#fd3661]" /> : <ChevronDown className="h-5 w-5 shrink-0 text-black/45" />}
                  </button>
                  <p id={`faq-answer-${index}`} hidden={!isOpen} className="max-w-3xl pb-6 leading-relaxed text-black/62">{faq.answer}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#090b0e] px-6 py-24 lg:px-20 lg:py-32">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(253,54,97,.18),transparent_42%)]" />
        <div className="relative mx-auto max-w-5xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#fd3661]">Próximo passo</span>
          <h2 className="mt-6 text-4xl font-black leading-tight tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            Sua reputação já existe. O digital precisa estar à altura dela.
          </h2>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-white/58">
            Comece por um diagnóstico estratégico da presença digital, da jornada de descoberta e dos pontos que hoje limitam a percepção ou a mensuração do escritório.
          </p>
          <Link
            to="/#contact"
            className="group mt-10 inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-[#fd3661] px-8 text-base font-black text-white transition-all hover:-translate-y-0.5 hover:shadow-[0_20px_60px_rgba(253,54,97,.28)]"
          >
            Solicitar diagnóstico estratégico
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
  );
}


