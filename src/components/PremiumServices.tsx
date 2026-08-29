import { ArrowRight, Megaphone, Network, Search, Users } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';

const growthServices = [
  {
    icon: Network,
    title: 'Sites e Landing Pages',
    description: 'Páginas profissionais com copy, experiência mobile, SEO e estrutura de conversão para comunicar valor e transformar visita em contato.',
    path: '/servicos/criacao-de-sites',
    label: 'Clareza e conversão'
  },
  {
    icon: Search,
    title: 'SEO',
    description: 'Otimização técnica, conteúdo e arquitetura de páginas para aproximar sua empresa de buscas com intenção comercial real.',
    path: '/servicos/seo',
    label: 'Demanda orgânica'
  },
  {
    icon: Megaphone,
    title: 'Tráfego Pago',
    description: 'Campanhas em Google Ads e Meta Ads conectadas à página, ao rastreamento e ao processo de atendimento — não apenas a cliques.',
    path: '/servicos/trafego-pago',
    label: 'Aquisição mensurável'
  },
  {
    icon: Users,
    title: 'Mensuração e Estruturação de Leads',
    description: 'Eventos, UTMs, formulários, automações e integração com planilha ou CRM para identificar origem e organizar oportunidades.',
    path: '/cases/funil-digital-rastreamento-origem',
    label: 'Do contato ao tratamento'
  }
];

export default function PremiumServices() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="services" className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <span className="section-badge">Estrutura principal de aquisição</span>
          <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.04em] text-slate-950 sm:text-5xl">
            Quatro frentes para transformar atenção em oportunidade.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            A Cout Solutions organiza página, busca, mídia e mensuração como partes de uma única jornada comercial. O serviço recomendado depende do gargalo — não da ferramenta que está em evidência.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {growthServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className="group flex min-h-[320px] flex-col rounded-[1.75rem] border border-slate-200 bg-white p-7 transition-all hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_24px_70px_rgba(15,23,42,0.09)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white transition-colors group-hover:bg-[#fd3661]"><Icon className="h-6 w-6" /></div>
                <span className="mt-7 text-xs font-semibold uppercase tracking-[0.16em] text-[#fd3661]">{service.label}</span>
                <h3 className="mt-3 text-xl font-semibold tracking-[-0.025em] text-slate-950">{service.title}</h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">{service.description}</p>
                <Link to={service.path} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-950 transition-colors hover:text-[#fd3661]">
                  Entender a solução <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
