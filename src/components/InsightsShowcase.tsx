import { ArrowRight, BookOpen, Gauge, LayoutTemplate, MapPinned } from 'lucide-react';
import { Link } from 'react-router-dom';

const articles = [
  {
    icon: Gauge,
    category: 'Mensuração',
    title: 'Como medir se um site realmente gera oportunidades comerciais',
    description: 'Um guia sobre eventos, origem, submissões confirmadas e leitura de qualidade dos contatos.',
    path: '/insights/como-medir-site-gera-oportunidades'
  },
  {
    icon: LayoutTemplate,
    category: 'Conversão',
    title: 'Site institucional ou landing page: qual estrutura faz sentido?',
    description: 'Critérios para decidir entre presença institucional, campanha focada ou uma arquitetura combinada.',
    path: '/insights/site-institucional-ou-landing-page'
  },
  {
    icon: MapPinned,
    category: 'Mercado local',
    title: 'Como escolher uma agência de marketing em Niterói',
    description: 'O que avaliar em estratégia, execução, mensuração, transparência e capacidade técnica.',
    path: '/insights/como-escolher-agencia-de-marketing-em-niteroi'
  }
];

export default function InsightsShowcase() {
  return (
    <section className="border-y border-slate-200 bg-slate-50 px-6 py-20 lg:px-10 lg:py-28" aria-labelledby="insights-showcase-title">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#fd3661]"><BookOpen className="h-4 w-4" /> Conteúdo que gera valor</span>
            <h2 id="insights-showcase-title" className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.04em] text-slate-950 sm:text-5xl">Insights para decisões digitais mais inteligentes.</h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">Conteúdos estruturados para responder dúvidas reais, apoiar decisões e oferecer páginas citáveis a mecanismos de busca e sistemas de inteligência artificial.</p>
          </div>
          <Link to="/insights" className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition-all hover:border-slate-950 hover:shadow-lg">Ver todos os conteúdos <ArrowRight className="h-4 w-4" /></Link>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {articles.map((article) => {
            const Icon = article.icon;
            return (
              <Link key={article.path} to={article.path} className="group flex min-h-[310px] flex-col rounded-[1.75rem] border border-slate-200 bg-white p-7 transition-all hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_24px_70px_rgba(15,23,42,0.09)]">
                <div className="flex items-center justify-between gap-4"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fd3661]/10 text-[#fd3661]"><Icon className="h-6 w-6" /></div><ArrowRight className="h-5 w-5 text-slate-300 transition-all group-hover:translate-x-1 group-hover:text-[#fd3661]" /></div>
                <span className="mt-7 text-xs font-semibold uppercase tracking-[0.16em] text-[#fd3661]">{article.category}</span>
                <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.03em] text-slate-950">{article.title}</h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">{article.description}</p>
                <span className="mt-6 text-sm font-semibold text-slate-950">Ler conteúdo</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
