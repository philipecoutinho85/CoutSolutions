import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Database,
  Eye,
  FileCheck2,
  FileSearch,
  LockKeyhole,
  MessageSquareQuote,
  ShieldCheck,
  UserCheck,
  Workflow
} from 'lucide-react';
import GoogleTestimonials from '../components/GoogleTestimonials';
import { applySeoMeta, createJsonLdScript, restoreDefaultSeoMeta } from '../lib/seoMeta';

const routePath = '/provas-comerciais';
const canonicalUrl = `https://www.coutsolutions.com.br${routePath}`;

const proofStats = [
  { value: '2', label: 'cases técnicos publicados', detail: 'Com escopo, arquitetura, entregas, evidências e limites.' },
  { value: '3', label: 'jornadas de captação documentadas', detail: 'Origens separadas e roteamento controlado.' },
  { value: '34', label: 'campos no payload estruturado', detail: 'Dados, UTMs, status, consentimento e diagnóstico.' },
  { value: '6', label: 'avaliações públicas reproduzidas', detail: 'Sem atribuir cargos, empresas ou resultados não autorizados.' }
];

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
    title: 'Rastreabilidade da afirmação',
    text: 'Cada afirmação relevante aponta para um case, artefato, avaliação pública ou registro técnico que explica de onde aquela informação veio.'
  }
];

const evidenceDossiers = [
  {
    title: 'Dossiê 01 — rastreamento de origem e roteamento de leads',
    path: '/cases/funil-digital-rastreamento-origem',
    publicEvidence: [
      'Três jornadas de captação com identificação explícita de origem.',
      'Payload final estruturado com 34 campos.',
      'Envio único após a conclusão, sem tratar etapas intermediárias como lead.',
      'Roteamento condicional para planilha e CRM.'
    ],
    reservedEvidence: [
      'Mapa completo dos campos.',
      'Regras de separação por origem.',
      'Código de submissão, endpoints e registros de integração.',
      'Estrutura de status e diagnóstico operacional.'
    ],
    notClaimed: 'Não divulga volume de leads, taxa de conversão, receita ou retorno sobre investimento.'
  },
  {
    title: 'Dossiê 02 — landing page de recrutamento integrada ao CRM',
    path: '/cases/landing-page-integrada-crm',
    publicEvidence: [
      'Mapeamento de campos da página para propriedades oficiais do CRM.',
      'Validação dos campos obrigatórios antes do envio.',
      'Separação entre tentativa, sucesso, rejeição e erro técnico.',
      'Logs de diagnóstico ativados para manutenção.'
    ],
    reservedEvidence: [
      'Identificadores do formulário e do portal.',
      'Código do envio e tratamento de resposta.',
      'Registros técnicos de integração.',
      'Estrutura revisável sem acesso a dados pessoais.'
    ],
    notClaimed: 'Não divulga candidatos, contratações, taxa de conclusão ou custo por inscrição.'
  }
];

const caseLinks = evidenceDossiers.map((item) => ({
  title: item.title.replace(/^Dossiê \d+ — /, ''),
  description: item.publicEvidence.slice(0, 2).join(' '),
  path: item.path
}));

const faqItems = [
  {
    question: 'É possível comprovar um projeto sem revelar o nome do cliente?',
    answer: 'Sim. O case pode identificar setor, problema, escopo, arquitetura, entregas e artefatos sem divulgar nome, dados pessoais, credenciais ou estratégia confidencial. A anonimização reduz a identificação; ela não autoriza inventar resultados.'
  },
  {
    question: 'O que acontece quando o cliente não autoriza depoimento?',
    answer: 'A prova deve migrar do testemunho para a materialidade: escopo executado, documentação, estrutura técnica, registros, código, validações e limites. Não se cria uma fala fictícia para substituir a ausência de autorização.'
  },
  {
    question: 'Os depoimentos podem ser publicados sem foto?',
    answer: 'Sim. A fotografia não é obrigatória. Um depoimento pode ser publicado apenas em texto, desde que o autor aprove o conteúdo e a forma de identificação utilizada.'
  },
  {
    question: 'Como uma empresa interessada pode validar evidências reservadas?',
    answer: 'Quando houver pertinência, autorização e proteção de confidencialidade, determinados artefatos podem ser avaliados em conversa privada, com ocultação de dados pessoais, credenciais e informações estratégicas.'
  },
  {
    question: 'A Cout Solutions garante resultados a partir desses cases?',
    answer: 'Não. Os cases demonstram capacidade de execução e organização técnica. Resultado comercial depende também de oferta, preço, concorrência, atendimento, orçamento, mercado e decisões do cliente.'
  },
  {
    question: 'A Cout Solutions usa avaliações próprias no schema para exibir estrelas?',
    answer: 'Não. Avaliações e notas não são marcadas como Review ou AggregateRating em benefício da própria empresa.'
  }
];

export default function CommercialProof() {
  useEffect(() => {
    const cleanupSeo = applySeoMeta({
      title: 'Provas Técnicas, Cases e Avaliações | Cout Solutions',
      description: 'Examine provas técnicas anonimizadas, artefatos documentados, cases com limites claros e avaliações públicas da Cout Solutions, sem resultados inventados.',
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
              name: 'Provas técnicas, cases e avaliações da Cout Solutions',
              description: 'Provas técnicas anonimizadas, artefatos documentados, cases e avaliações públicas.',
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
                { '@type': 'ListItem', position: 2, name: 'Provas técnicas e avaliações', item: canonicalUrl }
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
          <span className="section-badge section-badge-dark">
            <BadgeCheck className="h-4 w-4" /> Prova por materialidade
          </span>
          <h1 className="mt-6 max-w-5xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Provas técnicas que preservam o cliente sem esconder o que foi executado
          </h1>
          <p className="mt-7 max-w-4xl text-xl leading-relaxed text-slate-300">
            Confidencialidade não é ausência de prova. Esta página transforma projetos reais em evidências anonimizadas: escopo, arquitetura, campos, regras, integrações, validações, logs e avaliações públicas.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14 lg:px-10 lg:py-18" aria-labelledby="proof-snapshot-title">
        <div className="max-w-3xl">
          <span className="section-badge">Resumo verificável</span>
          <h2 id="proof-snapshot-title" className="mt-4 text-3xl font-black leading-tight text-slate-900 sm:text-4xl dark:text-white">O que já pode ser demonstrado publicamente</h2>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {proofStats.map((item) => (
            <article key={item.label} className="rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
              <strong className="block text-4xl font-black tracking-[-0.04em] text-[#fd3661]">{item.value}</strong>
              <h3 className="mt-3 text-sm font-black text-slate-900 dark:text-white">{item.label}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{item.detail}</p>
            </article>
          ))}
        </div>
        <p className="mt-4 text-xs leading-relaxed text-slate-500 dark:text-slate-400">Esses números descrevem artefatos e conteúdos documentados. Não representam faturamento, conversão, vendas ou retorno financeiro.</p>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 px-6 py-16 dark:border-slate-800 dark:bg-slate-900/50 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <span className="section-badge"><FileSearch className="h-4 w-4" /> Matriz de evidências</span>
            <h2 className="mt-4 text-3xl font-black leading-tight text-slate-900 sm:text-4xl dark:text-white">O que é público, o que permanece reservado e o que não é afirmado</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-400">A força da prova está em separar fatos demonstráveis, documentação protegida e resultados que não podem ser atribuídos ao projeto.</p>
          </div>

          <div className="mt-10 space-y-7">
            {evidenceDossiers.map((item) => (
              <article key={item.path} className="overflow-hidden rounded-3xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
                <div className="border-b border-slate-200 p-7 dark:border-slate-800 sm:p-8">
                  <h3 className="text-2xl font-black leading-tight text-slate-900 dark:text-white">{item.title}</h3>
                </div>
                <div className="grid gap-0 lg:grid-cols-3">
                  <div className="p-7 sm:p-8">
                    <div className="flex items-center gap-3"><Eye className="h-5 w-5 text-[#fd3661]" /><h4 className="font-black text-slate-900 dark:text-white">Evidência pública</h4></div>
                    <ul className="mt-5 space-y-3">
                      {item.publicEvidence.map((line) => <li key={line} className="flex items-start gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400"><CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#fd3661]" />{line}</li>)}
                    </ul>
                  </div>
                  <div className="border-y border-slate-200 p-7 dark:border-slate-800 lg:border-x lg:border-y-0 sm:p-8">
                    <div className="flex items-center gap-3"><Database className="h-5 w-5 text-[#fd3661]" /><h4 className="font-black text-slate-900 dark:text-white">Evidência reservada</h4></div>
                    <ul className="mt-5 space-y-3">
                      {item.reservedEvidence.map((line) => <li key={line} className="flex items-start gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400"><LockKeyhole className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#fd3661]" />{line}</li>)}
                    </ul>
                  </div>
                  <div className="p-7 sm:p-8">
                    <div className="flex items-center gap-3"><ShieldCheck className="h-5 w-5 text-[#fd3661]" /><h4 className="font-black text-slate-900 dark:text-white">Limite declarado</h4></div>
                    <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.notClaimed}</p>
                    <Link to={item.path} className="mt-7 inline-flex items-center gap-2 text-sm font-black text-[#fd3661]">Abrir case completo <ArrowRight className="h-4 w-4" /></Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="max-w-3xl">
          <span className="section-badge">Critérios de verificação</span>
          <h2 className="mt-4 text-3xl font-black leading-tight text-slate-900 sm:text-4xl dark:text-white">Como a execução se transforma em prova comercial</h2>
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

      <GoogleTestimonials showEvidenceLink={false} />

      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:py-20">
        <div className="rounded-3xl bg-slate-950 p-8 text-white md:p-10">
          <span className="section-badge section-badge-dark"><MessageSquareQuote className="h-4 w-4" /> Confidencialidade preservada</span>
          <h2 className="mt-5 text-3xl font-black">Três formas legítimas de provar sem expor o cliente</h2>
          <div className="mt-7 space-y-5">
            {[
              'Case público anonimizado: setor, problema, escopo, arquitetura e entregas.',
              'Artefato redigido: campos, fluxos, logs ou telas com dados sensíveis ocultados.',
              'Validação privada: documentação reservada apresentada somente quando houver pertinência, autorização e proteção de confidencialidade.'
            ].map((item) => (
              <div key={item} className="flex items-start gap-3"><CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#fd3661]" /><p className="leading-relaxed text-slate-300">{item}</p></div>
            ))}
          </div>
        </div>

        <aside className="rounded-3xl border border-slate-200 p-8 dark:border-slate-800">
          <UserCheck className="h-8 w-8 text-[#fd3661]" />
          <h2 className="mt-6 text-2xl font-black text-slate-900 dark:text-white">Solicitar validação privada</h2>
          <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">
            Em uma negociação qualificada, a Cout Solutions pode avaliar quais elementos adicionais podem ser apresentados sem violar contratos, dados pessoais, credenciais ou informações estratégicas.
          </p>
          <Link to="/#contact" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#fd3661] px-6 py-4 font-black text-white hover:bg-red-600">
            Solicitar diagnóstico <ArrowRight className="h-5 w-5" />
          </Link>
        </aside>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 px-6 py-16 dark:border-slate-800 dark:bg-slate-900/50 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-4xl">
          <span className="section-badge"><LockKeyhole className="h-4 w-4" /> Perguntas frequentes</span>
          <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl dark:text-white">Provas, anonimização e confidencialidade</h2>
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
