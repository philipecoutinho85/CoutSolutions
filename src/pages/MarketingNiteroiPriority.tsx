import { ArrowRight, Globe, Search, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import MarketingNiteroi from './MarketingNiteroi';

const localServiceLinks = [
  {
    icon: Globe,
    title: 'Criação de sites em Niterói',
    description: 'Sites e landing pages com arquitetura comercial, experiência mobile, SEO técnico e mensuração para transformar visita em contato.',
    path: '/criacao-de-sites-em-niteroi'
  },
  {
    icon: Search,
    title: 'SEO em Niterói',
    description: 'SEO técnico, conteúdo e páginas comerciais orientados pela intenção de quem procura serviços em Niterói e região.',
    path: '/seo-em-niteroi'
  },
  {
    icon: TrendingUp,
    title: 'Tráfego pago em Niterói',
    description: 'Google Ads e Meta Ads conectados à oferta, página de destino e mensuração de contatos confirmados.',
    path: '/trafego-pago-em-niteroi'
  }
];

export default function MarketingNiteroiPriority() {
  return (
    <>
      <MarketingNiteroi />

      <section aria-labelledby="niteroi-service-links-title" className="bg-white px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#fd3661]">Soluções locais relacionadas</span>
            <h2 id="niteroi-service-links-title" className="mt-4 text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Acesse a página específica para a necessidade da sua empresa em Niterói
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              A página de agência apresenta a atuação integrada. As páginas abaixo aprofundam cada frente para quem já identificou uma necessidade específica em site, SEO ou mídia paga.
            </p>
          </div>

          <nav aria-label="Serviços locais da Cout Solutions" className="mt-12 grid gap-6 md:grid-cols-3">
            {localServiceLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.path} to={item.path} className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-all hover:-translate-y-1 hover:border-[#fd3661]/60 hover:bg-white hover:shadow-xl dark:border-slate-800 dark:bg-slate-950 dark:hover:bg-slate-900">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#fd3661]/10 text-[#fd3661] transition-colors group-hover:bg-[#fd3661] group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-black text-slate-900 transition-colors group-hover:text-[#fd3661] dark:text-white">{item.title}</h3>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.description}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#fd3661]">
                    Ver solução
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-12 text-center">
            <Link to="/#contact" className="inline-flex h-14 min-w-[260px] items-center justify-center gap-2 rounded-xl bg-[#fd3661] px-8 text-lg font-black text-white transition-all hover:bg-red-600 hover:shadow-lg hover:shadow-[#fd3661]/25">
              Solicitar diagnóstico de marketing
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
