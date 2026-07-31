import { ArrowRight, CheckCircle2, LockKeyhole, Route, ShieldCheck, Workflow } from 'lucide-react';
import { Link } from 'react-router-dom';

const cases = [
  {
    icon: Route,
    title: 'Funil digital com rastreamento de origem e roteamento de leads',
    description: 'Jornadas de captação, parâmetros de origem, payload padronizado, automação e distribuição organizada para planilha e CRM.',
    path: '/cases/funil-digital-rastreamento-origem',
    tags: ['Landing pages', 'UTMs', 'Automação', 'CRM']
  },
  {
    icon: Workflow,
    title: 'Landing page de recrutamento integrada ao CRM',
    description: 'Página de captação conectada à API de formulários do CRM, com campos padronizados, validação e registros técnicos de diagnóstico.',
    path: '/cases/landing-page-integrada-crm',
    tags: ['Recrutamento', 'Formulário', 'API', 'Rastreabilidade']
  }
];

export default function CommercialEvidence() {
  return (
    <section id="portfolio" className="bg-[linear-gradient(180deg,#f8fafc_0%,#ffffff_100%)] px-6 py-20 lg:px-10 lg:py-28" aria-labelledby="commercial-evidence-title">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="section-badge"><ShieldCheck className="h-4 w-4" /> Evidência de execução</span>
            <h2 id="commercial-evidence-title" className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.04em] text-slate-950 sm:text-5xl">
              Cases reais antes de projetos conceituais.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              Os cases abaixo são anonimizados para proteger informações comerciais, mas descrevem problemas, arquitetura, entregas e limites de comprovação. Nenhuma métrica ou receita foi inventada para tornar o portfólio mais persuasivo.
            </p>
          </div>
          <Link to="/cases" className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition-all hover:border-slate-950 hover:shadow-lg">
            Ver todos os cases <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {cases.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.path} to={item.path} className="group flex h-full flex-col rounded-[2rem] border border-slate-200 bg-white p-7 shadow-[0_20px_60px_rgba(15,23,42,0.055)] transition-all hover:-translate-y-1 hover:border-[#fd3661]/45 hover:shadow-[0_28px_80px_rgba(15,23,42,0.09)] sm:p-9">
                <div className="flex items-start justify-between gap-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fd3661]/10 text-[#fd3661] transition-colors group-hover:bg-[#fd3661] group-hover:text-white">
                    <Icon className="h-7 w-7" />
                  </div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-500">
                    <LockKeyhole className="h-3.5 w-3.5" /> Case anonimizado
                  </span>
                </div>
                <h3 className="mt-7 text-2xl font-semibold leading-tight tracking-[-0.03em] text-slate-950 transition-colors group-hover:text-[#fd3661]">{item.title}</h3>
                <p className="mt-4 flex-1 leading-relaxed text-slate-600">{item.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {item.tags.map((tag) => <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{tag}</span>)}
                </div>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-950 transition-colors group-hover:text-[#fd3661]">
                  Ver problema, solução e entregas <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 grid gap-4 rounded-[1.75rem] border border-slate-200 bg-white p-6 sm:grid-cols-3 sm:p-8">
          {[
            'Contexto e problema descritos sem expor dados sensíveis.',
            'Entregas técnicas e arquitetura apresentadas com clareza.',
            'Resultados não comprovados são explicitamente excluídos.'
          ].map((item) => (
            <div key={item} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700">
              <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#fd3661]" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link to="/provas-comerciais" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-[#fd3661] hover:decoration-[#fd3661]">
            Entender como validamos evidências e depoimentos <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
