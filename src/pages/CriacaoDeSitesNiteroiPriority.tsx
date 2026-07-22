import { ArrowRight, BarChart3, Building2, CheckCircle2, MapPin, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import CriacaoDeSitesNiteroi from './CriacaoDeSitesNiteroi';

const proofItems = [
  {
    icon: MapPin,
    title: 'Origem e leitura local',
    description: 'A Cout Solutions atua desde 2015 e nasceu em Niterói, conectando contexto regional, intenção de busca e jornada comercial.'
  },
  {
    icon: Search,
    title: 'SEO desde a arquitetura',
    description: 'Title, description, headings, canonical, conteúdo, links internos e experiência mobile são considerados desde a construção.'
  },
  {
    icon: BarChart3,
    title: 'Mensuração do contato',
    description: 'Formulário, GA4, página de origem e parâmetros de campanha ajudam a identificar quais visitas se transformam em oportunidades.'
  },
  {
    icon: Building2,
    title: 'Site orientado ao negócio',
    description: 'A página é planejada para explicar serviços, demonstrar confiança e encurtar o caminho entre pesquisa e solicitação de diagnóstico.'
  }
];

const strategicLinks = [
  {
    label: 'Conheça o serviço geral de criação de sites',
    path: '/servicos/criacao-de-sites'
  },
  {
    label: 'Veja a estratégia de SEO em Niterói',
    path: '/seo-em-niteroi'
  },
  {
    label: 'Entenda como escolher uma agência em Niterói',
    path: '/insights/como-escolher-agencia-de-marketing-em-niteroi'
  }
];

export default function CriacaoDeSitesNiteroiPriority() {
  return (
    <>
      <CriacaoDeSitesNiteroi />

      <section aria-labelledby="local-site-proof-title" className="bg-white px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#fd3661]/10 px-4 py-1.5 text-xs font-black uppercase tracking-[0.18em] text-[#fd3661]">
              <CheckCircle2 className="h-4 w-4" /> Estrutura local e comercial
            </span>
            <h2 id="local-site-proof-title" className="mt-6 text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Por que empresas de Niterói contratam um site com estratégia, e não apenas um novo layout
            </h2>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              A página local atende empresas que procuram criação de sites em Niterói. Já a página geral apresenta o serviço para empresas de qualquer região. Essa separação evita mensagens genéricas e mantém cada URL alinhada a uma intenção de contratação específica.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {proofItems.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#fd3661]/10 text-[#fd3661]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-black text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.description}</p>
                </article>
              );
            })}
          </div>

          <nav aria-label="Conteúdos relacionados à criação de sites" className="mt-12 grid gap-4 md:grid-cols-3">
            {strategicLinks.map((link) => (
              <Link key={link.path} to={link.path} className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 font-bold text-slate-900 transition-all hover:border-[#fd3661]/50 hover:text-[#fd3661] hover:shadow-lg dark:border-slate-800 dark:bg-slate-950 dark:text-white">
                <span>{link.label}</span>
                <ArrowRight className="h-4 w-4 flex-shrink-0 transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </nav>

          <div className="mt-12 text-center">
            <Link to="/#contact" className="inline-flex h-14 min-w-[260px] items-center justify-center gap-2 rounded-xl bg-[#fd3661] px-8 text-lg font-black text-white transition-all hover:bg-red-600 hover:shadow-lg hover:shadow-[#fd3661]/25">
              Solicitar diagnóstico do site
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
