import { BarChart3, CheckSquare, Search, Target } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

const steps = [
  {
    icon: Search,
    title: 'Diagnóstico do negócio',
    description: 'Avaliamos oferta, site, busca, tráfego, dados e atendimento para identificar o gargalo prioritário — antes de sugerir uma ferramenta.'
  },
  {
    icon: Target,
    title: 'Plano de ação',
    description: 'Organizamos prioridades, escopo, indicadores e sequência de implementação para que a decisão seja compreensível e economicamente justificável.'
  },
  {
    icon: CheckSquare,
    title: 'Implementação',
    description: 'Construímos páginas, campanhas, rastreamento e integrações conforme o plano aprovado, com validação técnica em cada etapa.'
  },
  {
    icon: BarChart3,
    title: 'Mensuração e evolução',
    description: 'Acompanhamos origem, contatos, qualidade percebida e próximos gargalos para orientar ajustes sem confundir atividade com resultado.'
  }
];

export default function HorizontalMethod() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="method" className="overflow-hidden border-y border-slate-200 bg-[linear-gradient(180deg,#f8fafc_0%,#ffffff_100%)] px-6 py-20 lg:px-10 lg:py-28" aria-labelledby="horizontal-method-title">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-badge mx-auto">Método de trabalho</span>
          <h2 id="horizontal-method-title" className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.04em] text-slate-950 sm:text-5xl">
            Um processo claro do diagnóstico à mensuração.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            O objetivo não é entregar mais tarefas. É reduzir incerteza, definir o que precisa ser feito e criar condições para avaliar se a estrutura digital está gerando oportunidades tratáveis.
          </p>
        </div>

        <div className="relative mt-14">
          <motion.div
            aria-hidden="true"
            className="absolute left-[10%] right-[10%] top-8 hidden h-px origin-left bg-[linear-gradient(90deg,rgba(253,54,97,0.15),#fd3661,rgba(253,54,97,0.15))] xl:block"
            initial={reduceMotion ? false : { scaleX: 0, opacity: 0 }}
            whileInView={reduceMotion ? undefined : { scaleX: 1, opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />

          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-2 md:overflow-visible md:pb-0 xl:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.article
                  key={step.title}
                  initial={reduceMotion ? false : { opacity: 0, x: 28, y: 8 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: index * 0.1, ease: 'easeOut' }}
                  whileHover={reduceMotion ? undefined : { y: -7 }}
                  className="group relative min-w-[84%] snap-center rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-[0_18px_55px_rgba(15,23,42,0.055)] transition-colors hover:border-[#fd3661]/35 sm:min-w-[48%] md:min-w-0"
                >
                  <div className="relative z-10 flex items-center justify-between gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#fd3661] text-white shadow-lg shadow-[#fd3661]/20 transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-7 w-7" />
                    </div>
                    <span className="text-sm font-semibold tracking-[0.12em] text-slate-300">0{index + 1}</span>
                  </div>
                  <h3 className="mt-7 text-xl font-semibold leading-tight tracking-[-0.025em] text-slate-950">{step.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600">{step.description}</p>
                  <div className="mt-7 h-1 w-12 rounded-full bg-slate-100 transition-all duration-300 group-hover:w-20 group-hover:bg-[#fd3661]" />
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
