import { ArrowRight, CheckCircle2, Target, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const idealProfiles = [
  'Empresas que dependem da internet para gerar oportunidades comerciais.',
  'Negócios com site, SEO ou mídia, mas sem clareza sobre origem e qualidade dos contatos.',
  'Prestadores de serviço que precisam organizar aquisição, páginas e atendimento.',
  'Operações dispostas a acompanhar dados, prioridades e evolução do projeto.'
];

const nonIdealProfiles = [
  'Quem procura apenas publicação recorrente em redes sociais.',
  'Quem espera promessa de primeira posição ou resultado imediato.',
  'Quem não pretende medir contatos, origem e capacidade de atendimento.',
  'Quem deseja executar ferramentas antes de definir o problema de negócio.'
];

export default function IdealClientFit() {
  return (
    <section className="border-y border-slate-200 bg-slate-50 px-6 py-20 lg:px-10 lg:py-28" aria-labelledby="ideal-client-title">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-badge mx-auto"><Target className="h-4 w-4" /> Encaixe antes da proposta</span>
          <h2 id="ideal-client-title" className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.04em] text-slate-950 sm:text-5xl">
            A Cout Solutions não é indicada para qualquer demanda.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            O melhor trabalho acontece quando existe um problema comercial claro, abertura para mensuração e disposição para organizar a operação antes de escalar investimento.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <article className="rounded-[2rem] border border-emerald-200 bg-white p-7 shadow-[0_18px_55px_rgba(15,23,42,0.05)] sm:p-9">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">Bom encaixe</span>
            <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-slate-950">Para empresas que querem estruturar aquisição.</h3>
            <ul className="mt-7 space-y-4">
              {idealProfiles.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-[2rem] border border-rose-200 bg-white p-7 shadow-[0_18px_55px_rgba(15,23,42,0.05)] sm:p-9">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-rose-700">Provavelmente não é o melhor encaixe</span>
            <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-slate-950">Para demandas baseadas em promessa ou execução isolada.</h3>
            <ul className="mt-7 space-y-4">
              {nonIdealProfiles.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                  <XCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-rose-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="mt-10 flex justify-center">
          <Link to="/#contact" className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-slate-950 px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#fd3661] hover:shadow-xl hover:shadow-[#fd3661]/20">
            Verificar se existe encaixe
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
