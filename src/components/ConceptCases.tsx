import { ArrowRight, CheckCircle2, Layers3, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const concepts = [
  {
    brand: 'Nexa Studio',
    sector: 'Design e posicionamento',
    initials: 'NS',
    headline: 'Presença editorial para uma marca criativa de alto valor.',
    description: 'Conceito de site institucional com narrativa de marca, portfólio modular, páginas de serviço e jornada de contato sem excesso visual.',
    deliverables: ['Arquitetura de conteúdo', 'Direção de arte minimalista', 'SEO institucional'],
    accent: 'from-slate-950 to-slate-700'
  },
  {
    brand: 'Lumina Saúde',
    sector: 'Clínica integrativa',
    initials: 'LS',
    headline: 'Experiência digital que transmite cuidado, precisão e confiança.',
    description: 'Conceito de ecossistema para clínica com páginas de especialidades, conteúdo educativo, agendamento e automações de relacionamento.',
    deliverables: ['Jornada de agendamento', 'Conteúdo orientado por busca', 'Automação de atendimento'],
    accent: 'from-cyan-700 to-emerald-500'
  },
  {
    brand: 'Orbe Finance',
    sector: 'Consultoria financeira',
    initials: 'OF',
    headline: 'Autoridade digital para decisões financeiras complexas.',
    description: 'Conceito de plataforma institucional com relatórios, captação qualificada, páginas de solução e integração entre conteúdo e CRM.',
    deliverables: ['Funil de qualificação', 'Biblioteca de insights', 'Integração com CRM'],
    accent: 'from-indigo-950 to-blue-700'
  }
];

export default function ConceptCases() {
  return (
    <section id="concept-projects" className="bg-[linear-gradient(180deg,#f8fafc_0%,#ffffff_100%)] px-6 py-20 lg:px-10 lg:py-28" aria-labelledby="concept-projects-title">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="section-badge"><Sparkles className="h-4 w-4" /> Laboratório de soluções</span>
            <h2 id="concept-projects-title" className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.04em] text-slate-950 sm:text-5xl">Projetos conceituais que demonstram capacidade de execução.</h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">As marcas abaixo são fictícias e existem apenas para demonstrar arquitetura, design e aplicação de tecnologia. Elas não são apresentadas como clientes nem usam métricas de desempenho inventadas.</p>
          </div>
          <Link to="/cases#real-cases" className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition-all hover:border-slate-950 hover:shadow-lg">Voltar aos cases reais <ArrowRight className="h-4 w-4" /></Link>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {concepts.map((concept) => (
            <article key={concept.brand} className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.06)] transition-all hover:-translate-y-1 hover:shadow-[0_28px_80px_rgba(15,23,42,0.10)]">
              <div className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${concept.accent} p-6 text-white`}>
                <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.15)_1px,transparent_1px)] [background-size:34px_34px]" />
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border border-white/20" />
                <div className="absolute -bottom-14 left-8 h-44 w-44 rounded-full border border-white/15" />
                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between"><span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] backdrop-blur">Projeto conceitual</span><Layers3 className="h-5 w-5 text-white/70" /></div>
                  <div className="flex items-end justify-between gap-4"><div><p className="text-sm text-white/70">{concept.sector}</p><h3 className="mt-1 text-3xl font-semibold tracking-[-0.04em]">{concept.brand}</h3></div><div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-xl font-semibold backdrop-blur">{concept.initials}</div></div>
                </div>
              </div>
              <div className="p-7">
                <h3 className="text-2xl font-semibold leading-tight tracking-[-0.03em] text-slate-950">{concept.headline}</h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">{concept.description}</p>
                <ul className="mt-6 space-y-3">
                  {concept.deliverables.map((item) => <li key={item} className="flex items-center gap-3 text-sm text-slate-700"><CheckCircle2 className="h-4 w-4 flex-shrink-0 text-[#fd3661]" />{item}</li>)}
                </ul>
                <Link to="/#contact" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-slate-950 transition-colors hover:text-[#fd3661]">Desenvolver uma solução sob medida <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-[1.75rem] border border-[#fd3661]/20 bg-[#fd3661]/5 p-6 text-sm leading-relaxed text-slate-700">
          <strong className="text-slate-950">Transparência editorial:</strong> os projetos conceituais não substituem os cases reais publicados. A página de resultados e evidências explica como a Cout Solutions diferencia demonstrações criativas, entregas verificáveis e depoimentos autorizados.
        </div>
      </div>
    </section>
  );
}
