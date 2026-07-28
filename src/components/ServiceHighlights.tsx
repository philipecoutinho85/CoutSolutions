import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Building2, FileCheck2, Globe, Megaphone, Route, Search, UserRound, Workflow } from 'lucide-react';

const strategicServices = [
  {
    icon: Search,
    title: 'SEO Local',
    description: 'Estrutura técnica, conteúdo e páginas locais para sua empresa aparecer no Google com mais clareza e intenção comercial.',
    path: '/servicos/seo',
    cta: 'Ver serviço de SEO'
  },
  {
    icon: Megaphone,
    title: 'Tráfego Pago',
    description: 'Campanhas em Google Ads e Meta Ads com foco em leads, conversão, leitura de dados e previsibilidade comercial.',
    path: '/servicos/trafego-pago',
    cta: 'Ver tráfego pago'
  },
  {
    icon: Globe,
    title: 'Criação de Sites em Niterói',
    description: 'Sites profissionais e landing pages com SEO, copy, experiência mobile e estrutura para gerar oportunidades locais.',
    path: '/criacao-de-sites-em-niteroi',
    cta: 'Ver criação de sites em Niterói'
  },
  {
    icon: Bot,
    title: 'Automação com IA',
    description: 'Fluxos, assistentes e automações para reduzir trabalho manual e organizar atendimento, marketing e vendas.',
    path: '/servicos/automacao-com-ia',
    cta: 'Ver automação com IA'
  }
];

const caseLinks = [
  {
    icon: Route,
    title: 'Rastreamento de origem e roteamento de leads',
    description: 'Três jornadas de captação, payload padronizado, UTMs, webhook, planilha e CRM.',
    path: '/cases/funil-digital-rastreamento-origem'
  },
  {
    icon: Workflow,
    title: 'Landing page de recrutamento integrada ao CRM',
    description: 'Campos profissionais, API de formulários, validação e logs de diagnóstico.',
    path: '/cases/landing-page-integrada-crm'
  }
];

export default function ServiceHighlights() {
  return (
    <section className="bg-slate-50 px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-950/50">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#fd3661]">Serviços estratégicos</span>
          <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Estrutura digital para empresas que precisam ser encontradas, escolhidas e convertidas
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            A Cout Solutions conecta marketing, SEO, sites, tráfego pago e inteligência artificial para criar uma presença digital com função comercial real.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {strategicServices.map((service) => {
            const Icon = service.icon;
            return (
              <Link key={service.path} to={service.path} className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#fd3661]/50 hover:shadow-xl hover:shadow-[#fd3661]/10 dark:border-slate-800 dark:bg-slate-900">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#fd3661]/10 text-[#fd3661] transition-colors group-hover:bg-[#fd3661] group-hover:text-white"><Icon className="h-6 w-6" /></div>
                <h3 className="text-xl font-black text-slate-900 transition-colors group-hover:text-[#fd3661] dark:text-white">{service.title}</h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{service.description}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-slate-900 transition-colors group-hover:text-[#fd3661] dark:text-slate-200">{service.cta}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <Link to="/sobre-a-cout-solutions" className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-[#fd3661]/50 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fd3661]/10 text-[#fd3661]"><Building2 className="h-5 w-5" /></div>
            <div className="flex-1"><strong className="text-slate-900 dark:text-white">Conheça a Cout Solutions</strong><p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Origem, método, atuação e princípios da empresa.</p></div>
            <ArrowRight className="h-5 w-5 text-[#fd3661] transition-transform group-hover:translate-x-1" />
          </Link>
          <Link to="/autor/philipe-coutinho" className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-[#fd3661]/50 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fd3661]/10 text-[#fd3661]"><UserRound className="h-5 w-5" /></div>
            <div className="flex-1"><strong className="text-slate-900 dark:text-white">Philipe Coutinho</strong><p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Fundador, formação e áreas de conhecimento.</p></div>
            <ArrowRight className="h-5 w-5 text-[#fd3661] transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <section className="mt-16 rounded-3xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900" aria-labelledby="case-highlights-title">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 text-[#fd3661]"><FileCheck2 className="h-6 w-6" /><span className="text-sm font-black uppercase tracking-[0.2em]">Evidência de execução</span></div>
              <h2 id="case-highlights-title" className="mt-4 text-3xl font-black text-slate-900 dark:text-white">Cases com arquitetura, entregas e limites claros</h2>
              <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">Projetos anonimizados, sem métricas inventadas e sem fotografias publicadas antes da aprovação.</p>
            </div>
            <Link to="/cases" className="inline-flex items-center gap-2 font-black text-[#fd3661]">Ver todos os cases <ArrowRight className="h-5 w-5" /></Link>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {caseLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.path} to={item.path} className="group flex items-start gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-all hover:border-[#fd3661]/50 hover:bg-white hover:shadow-lg dark:border-slate-800 dark:bg-slate-950 dark:hover:bg-slate-900">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-[#fd3661]/10 text-[#fd3661]"><Icon className="h-6 w-6" /></div>
                  <div className="flex-1"><h3 className="font-black leading-tight text-slate-900 transition-colors group-hover:text-[#fd3661] dark:text-white">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.description}</p></div>
                  <ArrowRight className="mt-1 h-5 w-5 flex-shrink-0 text-[#fd3661] transition-transform group-hover:translate-x-1" />
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </section>
  );
}
