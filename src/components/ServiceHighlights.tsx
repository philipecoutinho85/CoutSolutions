import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Globe, Megaphone, Search } from 'lucide-react';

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
    title: 'Criação de Sites',
    description: 'Sites profissionais e landing pages com SEO, copy, UX e estrutura para gerar confiança e oportunidades.',
    path: '/servicos/criacao-de-sites',
    cta: 'Ver criação de sites'
  },
  {
    icon: Bot,
    title: 'Automação com IA',
    description: 'Fluxos, assistentes e automações para reduzir trabalho manual e organizar atendimento, marketing e vendas.',
    path: '/servicos/automacao-com-ia',
    cta: 'Ver automação com IA'
  }
];

export default function ServiceHighlights() {
  return (
    <section className="bg-slate-50 px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-950/50">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          <span className="text-sm font-bold uppercase tracking-[0.25em] text-brand-accessible dark:text-brand-accessible">
            Serviços estratégicos
          </span>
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
              <Link
                key={service.path}
                to={service.path}
                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#fd3661]/50 hover:shadow-xl hover:shadow-[#fd3661]/10 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#fd3661]/10 text-[#fd3661] transition-colors group-hover:bg-[#fd3661] group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-black text-slate-900 transition-colors group-hover:text-brand-accessible dark:text-white dark:group-hover:text-brand-accessible">
                  {service.title}
                </h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {service.description}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-slate-900 transition-colors group-hover:text-brand-accessible dark:text-slate-200 dark:group-hover:text-brand-accessible">
                  {service.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
