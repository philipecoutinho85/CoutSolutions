import { ArrowRight, BarChart3, Bot, BriefcaseBusiness, Layers, MapPin, ShieldCheck, Target, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';

const differentiators = [
  {
    icon: Target,
    title: 'Problema antes da ferramenta',
    text: 'O serviço é definido depois da leitura do negócio e do gargalo prioritário.'
  },
  {
    icon: BarChart3,
    title: 'Mensuração com contexto',
    text: 'Origem, contatos e indicadores são analisados sem prometer o que não pode ser comprovado.'
  },
  {
    icon: Layers,
    title: 'Marketing conectado à tecnologia',
    text: 'Página, busca, mídia, automação e integração organizados como sistema.'
  },
  {
    icon: ShieldCheck,
    title: 'Transparência de escopo',
    text: 'Entregas, limitações, responsabilidades e próximos passos explicados com clareza.'
  }
];

export default function PremiumAbout() {
  return (
    <section id="about" className="border-y border-slate-200 bg-white px-6 py-20 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
          <div>
            <span className="section-badge"><BriefcaseBusiness className="h-4 w-4" /> Direção estratégica identificada</span>
            <h2 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.04em] text-slate-950 sm:text-5xl">
              Você pode estar investindo no problema errado.
            </h2>
            <p className="mt-7 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Sua empresa pode aumentar o tráfego, trocar o site, contratar novas ferramentas e automatizar processos.
            </p>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Mas, se o verdadeiro gargalo estiver em outro ponto da jornada, fazer mais apenas aumenta o custo do problema.
            </p>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
              A Cout Solutions analisa marketing, tecnologia, dados e operação para identificar o que realmente está limitando o crescimento antes de recomendar onde investir.
            </p>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Porque a solução certa começa com o diagnóstico certo.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/autor/philipe-coutinho" className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#fd3661] hover:shadow-xl hover:shadow-[#fd3661]/20">
                Descubra como pensamos <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/sobre-a-cout-solutions" className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition-all hover:border-slate-950 hover:shadow-lg">
                Sobre a Cout Solutions
              </Link>
            </div>
          </div>

          <aside className="relative overflow-hidden rounded-[2.25rem] border border-slate-200 bg-[linear-gradient(150deg,#f8fafc_0%,#ffffff_45%,#fff0f3_100%)] p-7 shadow-[0_30px_80px_rgba(15,23,42,0.08)] sm:p-9">
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#fd3661]/12 blur-3xl" />
            <div className="relative">
              <div className="flex items-start justify-between gap-5">
                <div>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#fd3661]"><MapPin className="h-4 w-4" /> Niterói, RJ · atendimento digital</span>
                  <h3 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-slate-950">Responsabilidade estratégica visível.</h3>
                </div>
                <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl bg-[#fd3661] text-white shadow-lg shadow-[#fd3661]/20"><UserRound className="h-8 w-8" /></div>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3">
                {['Aquisição', 'Mensuração', 'IA'].map((item) => (
                  <div key={item} className="rounded-2xl border border-white bg-white/80 px-3 py-5 text-center text-sm font-semibold text-slate-950 shadow-sm backdrop-blur">{item}</div>
                ))}
              </div>

              <div className="mt-7 rounded-3xl bg-slate-950 p-6 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fd3661]">Critério de trabalho</p>
                <p className="mt-4 text-xl font-semibold leading-snug tracking-[-0.025em]">Não recomendamos execução sem entender objetivo, operação e capacidade de acompanhar o resultado.</p>
                <div className="mt-6 grid grid-cols-2 gap-3 text-sm text-slate-300">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4"><strong className="block text-2xl text-white">17+</strong><span>anos de atuação</span></div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4"><strong className="block text-2xl text-white">2015</strong><span>origem da empresa</span></div>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {differentiators.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="rounded-[1.5rem] border border-slate-200 bg-white p-5 transition-all hover:-translate-y-1 hover:shadow-[0_18px_55px_rgba(15,23,42,0.08)]">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#fd3661]/10 text-[#fd3661]"><Icon className="h-5 w-5" /></div>
                <h3 className="mt-5 text-base font-semibold tracking-[-0.02em] text-slate-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm leading-relaxed text-slate-600">
          <Bot className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#fd3661]" />
          <p><strong className="text-slate-950">Uso responsável de IA:</strong> inteligência artificial apoia análise, produtividade e construção. Diagnóstico, revisão, responsabilidade editorial e decisão estratégica permanecem sob supervisão humana.</p>
        </div>
      </div>
    </section>
  );
}
