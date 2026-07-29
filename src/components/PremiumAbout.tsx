import { ArrowRight, Bot, Layers, MapPin, ShieldCheck, Target, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const differentiators = [
  {
    icon: Bot,
    title: 'IA aplicada com critério',
    text: 'Usamos inteligência artificial como ferramenta de análise, produtividade e automação, não como promessa vazia.'
  },
  {
    icon: Target,
    title: 'Diagnóstico antes da execução',
    text: 'Entendemos o negócio, o mercado e os gargalos antes de indicar criação de site, SEO, tráfego pago ou automação.'
  },
  {
    icon: Layers,
    title: 'Marketing conectado à tecnologia',
    text: 'Integramos posicionamento, páginas, conteúdo, Google, mídia paga, dados, aplicativos e fluxos digitais em uma mesma estrutura.'
  },
  {
    icon: ShieldCheck,
    title: 'Clareza e transparência',
    text: 'Você entende o que está sendo feito, por que aquilo importa e como cada etapa contribui para o crescimento digital.'
  }
];

export default function PremiumAbout() {
  return (
    <section id="about" className="border-y border-slate-200 bg-white px-6 py-20 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-14 lg:grid-cols-[1.12fr_0.88fr] lg:items-start">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#fd3661]">Sobre a Cout Solutions</span>
            <h2 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight tracking-[-0.04em] text-slate-950 sm:text-5xl">
              Desde 2015, ajudando pequenas e médias empresas a crescer com marketing digital, tecnologia e inteligência artificial.
            </h2>
            <div className="mt-8 max-w-4xl space-y-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              <p>
                A Cout Solutions nasceu em 2015, em Niterói, com um propósito claro: ajudar pequenas e médias empresas a competirem melhor no digital. Naquele momento, muitas empresas ainda tratavam presença online como algo secundário. Ter um site, aparecer no Google, comunicar valor e transformar visitantes em contatos qualificados parecia distante para negócios que não tinham grandes estruturas de marketing.
              </p>
              <p>
                Com o tempo, o mercado mudou. O marketing deixou de ser apenas divulgação e passou a exigir estratégia, dados, SEO, criação de sites profissionais, tráfego pago, automação e inteligência artificial aplicada aos processos comerciais. A Cout Solutions evoluiu junto com esse movimento para se tornar mais do que uma agência de marketing digital em Niterói: uma estrutura de crescimento digital para empresas que precisam sair do improviso e operar com mais clareza.
              </p>
              <p>
                Hoje, unimos marketing, tecnologia e IA para diagnosticar gargalos, organizar a presença digital e construir caminhos mais inteligentes de aquisição. Antes de recomendar um site, uma campanha ou uma automação, buscamos entender o que realmente está impedindo a empresa de crescer. É dessa leitura estratégica que nasce o Cout Growth Scan, nosso diagnóstico proprietário para identificar onde sua presença digital está travando oportunidades.
              </p>
            </div>
            <Link to="/sobre-a-cout-solutions" className="mt-8 inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#fd3661] hover:shadow-xl hover:shadow-[#fd3661]/20">
              Conhecer nossa trajetória <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <aside className="relative overflow-hidden rounded-[2.25rem] border border-slate-200 bg-[linear-gradient(150deg,#f8fafc_0%,#ffffff_45%,#fff0f3_100%)] p-7 shadow-[0_30px_80px_rgba(15,23,42,0.08)] sm:p-9">
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#fd3661]/12 blur-3xl" />
            <div className="relative">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#fd3661]"><MapPin className="h-4 w-4" /> Niterói, RJ</span>
                  <h3 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-slate-950">Estrutura de crescimento digital.</h3>
                </div>
                <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl bg-[#fd3661] text-white shadow-lg shadow-[#fd3661]/20"><TrendingUp className="h-8 w-8" /></div>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3">
                {['SEO', 'Sites', 'IA'].map((item) => (
                  <div key={item} className="rounded-2xl border border-white bg-white/80 px-3 py-5 text-center text-sm font-semibold text-slate-950 shadow-sm backdrop-blur">{item}</div>
                ))}
              </div>

              <div className="mt-7 rounded-3xl bg-slate-950 p-6 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fd3661]">Nossa leitura</p>
                <p className="mt-4 text-xl font-semibold leading-snug tracking-[-0.025em]">Marketing, tecnologia e IA conectados ao crescimento da sua empresa.</p>
                <div className="mt-6 grid grid-cols-2 gap-3 text-sm text-slate-300">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4"><strong className="block text-2xl text-white">2015</strong><span>ano de origem</span></div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4"><strong className="block text-2xl text-white">Digital</strong><span>atendimento remoto</span></div>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {differentiators.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="rounded-[1.5rem] border border-slate-200 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-[0_18px_55px_rgba(15,23,42,0.08)]">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#fd3661]/10 text-[#fd3661]"><Icon className="h-5 w-5" /></div>
                <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-slate-950">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
