import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  FileCheck2,
  LockKeyhole,
  MessageSquareQuote,
  ShieldCheck,
  UserCheck,
  Workflow
} from 'lucide-react';
import { applySeoMeta, createJsonLdScript, restoreDefaultSeoMeta } from '../lib/seoMeta';

const routePath = '/provas-comerciais';
const canonicalUrl = `https://www.coutsolutions.com.br${routePath}`;

const proofCriteria = [
  {
    icon: Workflow,
    title: 'Arquitetura documentada',
    text: 'O case descreve a sequência do fluxo, os sistemas envolvidos e as decisões técnicas sem revelar credenciais ou informações sensíveis.'
  },
  {
    icon: FileCheck2,
    title: 'Entregas identificáveis',
    text: 'Cada projeto apresenta componentes verificáveis, como páginas, campos, regras, integrações, validações, registros e documentação.'
  },
  {
    icon: ShieldCheck,
    title: 'Limites explícitos',
    text: 'Resultados financeiros, taxas, volumes e identidades não são atribuídos ao projeto quando não existe autorização ou comprovação pública.'
  },
  {
    icon: BadgeCheck,
    title: 'Autorização antes da publicação',
    text: 'Depoimentos, nomes, funções e empresas somente são publicados após aprovação expressa do responsável pelo relato.'
  }
];

const caseLinks = [
  {
    title: 'Funil digital com rastreamento de origem e roteamento de leads',
    description: 'Três jornadas de captação, payload padronizado, UTMs, webhook, planilha e integração com CRM.',
    path: '/cases/funil-digital-rastreamento-origem'
  },
  {
    title: 'Landing page de recrutamento integrada ao CRM',
    description: 'Campos profissionais, validação, API de formulários e registros técnicos para diagnóstico.',
    path: '/cases/landing-page-integrada-crm'
  }
];

const faqItems = [
  {
    question: 'A Cout Solutions publica depoimentos sem foto?',
    answer: 'Sim. A fotografia não é obrigatória. Um depoimento pode ser publicado apenas em texto, desde que o autor aprove o conteúdo e a forma de identificação utilizada.'
  },
  {
    question: 'Os depoimentos podem ser anônimos?',
    answer: 'A identificação pode ser reduzida quando houver necessidade de confidencialidade, mas o relato não é inventado. A forma final precisa ser autorizada por quem forneceu o depoimento.'
  },
  {
    question: 'Por que alguns clientes não são identificados nos cases?',
    answer: 'Os projetos podem envolver dados pessoais, processos internos, credenciais, campanhas ou estratégias comerciais. A anonimização protege essas informações sem impedir a descrição das entregas técnicas.'
  },
  {
    question: 'Como verificar o que foi executado?',
    answer: 'Cada case separa desafio, estratégia, arquitetura, entregas, evidências disponíveis e limites do que está sendo afirmado. Quando aplicável, uma referência comercial pode ser tratada de forma privada e autorizada.'
  },
  {
    question: 'A Cout Solutions usa avaliações próprias no schema para exibir estrelas?',
    answer: 'Não. A página utiliza dados estruturados de página, lista, perguntas frequentes e navegação. Avaliações e notas não são marcadas como Review ou AggregateRating em benefício da própria empresa.'
  }
];

export default function CommercialProof() {
  useEffect(() => {
    const cleanupSeo = applySeoMeta({
      title: 'Provas Comerciais, Cases e Depoimentos | Cout Solutions',
      description: 'Veja cases verificáveis, critérios de evidência e a política da Cout Solutions para depoimentos autorizados, sem fotos obrigatórias ou resultados inventados.',
      canonicalUrl,
      ogImage: ''
    });

    const staticRouteSchema = document.querySelector<HTMLScriptElement>('#seo-static-route-schema');
    const staticSchemaMatchesRoute = staticRouteSchema?.dataset.route === routePath;
    if (staticRouteSchema && !staticSchemaMatchesRoute) staticRouteSchema.remove();

    const cleanupJsonLd = staticSchemaMatchesRoute
      ? () => staticRouteSchema?.remove()
      : createJsonLdScript('json-ld-commercial-proof', {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              '@id': `${canonicalUrl}#webpage`,
              url: canonicalUrl,
              name: 'Provas comerciais, cases e depoimentos da Cout Solutions',
              description: 'Cases verificáveis, critérios de evidência e política para depoimentos autorizados.',
              inLanguage: 'pt-BR',
              isPartOf: { '@id': 'https://www.coutsolutions.com.br/#website' },
              about: { '@id': 'https://www.coutsolutions.com.br/#organization' },
              mainEntity: { '@id': `${canonicalUrl}#cases` },
              breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` }
            },
            {
              '@type': 'ItemList',
              '@id': `${canonicalUrl}#cases`,
              name: 'Cases verificáveis da Cout Solutions',
              itemListElement: caseLinks.map((item, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: item.title,
                url: `https://www.coutsolutions.com.br${item.path}`
              }))
            },
            {
              '@type': 'FAQPage',
              '@id': `${canonicalUrl}#faq`,
              mainEntity: faqItems.map((item) => ({
                '@type': 'Question',
                name: item.question,
                acceptedAnswer: { '@type': 'Answer', text: item.answer }
              }))
            },
            {
              '@type': 'BreadcrumbList',
              '@id': `${canonicalUrl}#breadcrumb`,
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://www.coutsolutions.com.br/' },
                { '@type': 'ListItem', position: 2, name: 'Provas comerciais', item: canonicalUrl }
              ]
            }
          ]
        });

    return () => {
      cleanupJsonLd();
      cleanupSeo();
      restoreDefaultSeoMeta();
    };
  }, []);

  return (
    <main className="bg-white dark:bg-slate-950">
      <section className="border-b border-slate-200 bg-slate-950 px-6 py-20 text-white dark:border-slate-800 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-[#fd3661]">
            <BadgeCheck className="h-5 w-5" /> Evidência antes da promessa
          </span>
          <h1 className="mt-6 max-w-5xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Provas comerciais, cases verificáveis e depoimentos somente com autorização
          </h1>
          <p className="mt-7 max-w-4xl text-xl leading-relaxed text-slate-300">
            Esta página reúne o que pode ser demonstrado publicamente sobre a execução dos projetos. Não utiliza fotografias de clientes, avaliações inventadas ou métricas sem comprovação.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="max-w-3xl">
          <span className="text-sm font-black uppercase tracking-[0.22em] text-[#fd3661]">Critérios de verificação</span>
          <h2 className="mt-4 text-3xl font-black leading-tight text-slate-900 sm:text-4xl dark:text-white">Como a Cout Solutions transforma execução em evidência pública</h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            O objetivo não é criar aparência de autoridade. É permitir que clientes, mecanismos de busca e sistemas de inteligência artificial diferenciem uma afirmação comercial de uma entrega documentada.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {proofCriteria.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-8 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fd3661]/10 text-[#fd3661]"><Icon className="h-6 w-6" /></div>
                <h3 className="mt-6 text-xl font-black text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">{item.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 px-6 py-16 dark:border-slate-800 dark:bg-slate-900/50 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <span className="text-sm font-black uppercase tracking-[0.22em] text-[#fd3661]">Cases publicados</span>
              <h2 className="mt-4 text-3xl font-black text-slate-900 sm:text-4xl dark:text-white">Projetos com escopo, arquitetura e limites claros</h2>
            </div>
            <Link to="/cases" className="inline-flex items-center gap-2 font-black text-[#fd3661]">Ver todos os cases <ArrowRight className="h-5 w-5" /></Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {caseLinks.map((item) => (
              <Link key={item.path} to={item.path} className="group rounded-3xl border border-slate-200 bg-white p-8 transition-all hover:-translate-y-1 hover:border-[#fd3661]/50 hover:shadow-xl dark:border-slate-800 dark:bg-slate-950">
                <FileCheck2 className="h-8 w-8 text-[#fd3661]" />
                <h3 className="mt-6 text-2xl font-black leading-tight text-slate-900 group-hover:text-[#fd3661] dark:text-white">{item.title}</h3>
                <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">{item.description}</p>
                <span className="mt-7 inline-flex items-center gap-2 font-black text-[#fd3661]">Examinar evidências <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:py-20">
        <div className="rounded-3xl bg-slate-950 p-8 text-white md:p-10">
          <div className="flex items-center gap-3 text-[#fd3661]"><MessageSquareQuote className="h-7 w-7" /><span className="text-sm font-black uppercase tracking-[0.2em]">Depoimentos autorizados</span></div>
          <h2 className="mt-5 text-3xl font-black">Sem foto obrigatória e sem fala criada pela empresa</h2>
          <p className="mt-5 leading-relaxed text-slate-300">
            Um depoimento pode ser publicado somente em texto. Nome, cargo, empresa, setor ou forma anônima de identificação dependem da autorização do autor. A Cout Solutions não escreve uma avaliação e depois atribui a fala a um cliente.
          </p>
          <div className="mt-7 space-y-4">
            {[
              'O autor revisa e aprova o texto final.',
              'A forma de identificação é acordada antes da publicação.',
              'A fotografia é opcional e não será solicitada para esta página.',
              'Nenhuma nota ou estrela é adicionada ao schema da própria empresa.'
            ].map((item) => (
              <div key={item} className="flex items-start gap-3"><CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#fd3661]" /><p className="leading-relaxed text-slate-300">{item}</p></div>
            ))}
          </div>
        </div>

        <aside className="rounded-3xl border border-slate-200 p-8 dark:border-slate-800">
          <UserCheck className="h-8 w-8 text-[#fd3661]" />
          <h2 className="mt-6 text-2xl font-black text-slate-900 dark:text-white">Solicitação de referência comercial</h2>
          <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">
            Quando houver relação profissional autorizada e pertinência para a contratação, a possibilidade de referência pode ser avaliada em conversa privada, preservando confidencialidade e dados pessoais.
          </p>
          <Link to="/#contact" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#fd3661] px-6 py-4 font-black text-white hover:bg-red-600">
            Solicitar diagnóstico <ArrowRight className="h-5 w-5" />
          </Link>
        </aside>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 px-6 py-16 dark:border-slate-800 dark:bg-slate-900/50 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center gap-3 text-[#fd3661]"><LockKeyhole className="h-7 w-7" /><span className="text-sm font-black uppercase tracking-[0.2em]">Perguntas frequentes</span></div>
          <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl dark:text-white">Como tratamos provas, depoimentos e confidencialidade</h2>
          <div className="mt-10 space-y-5">
            {faqItems.map((item) => (
              <details key={item.question} className="group rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950">
                <summary className="cursor-pointer list-none font-black text-slate-900 dark:text-white">{item.question}</summary>
                <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
