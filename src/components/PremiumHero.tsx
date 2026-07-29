import { ArrowRight, Bot, CalendarDays, Cloud, Headphones, Megaphone, MousePointerClick, Search, Smartphone, Star, TrendingUp, Users } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';
import Logo from './Logo';

const orbitItems = [
  { icon: MousePointerClick, title: 'Sites', text: 'Experiência, SEO e conversão', position: 'left-[2%] top-[13%]' },
  { icon: Search, title: 'SEO', text: 'Visibilidade com intenção', position: 'right-[1%] top-[8%]' },
  { icon: Megaphone, title: 'Tráfego Pago', text: 'Aquisição mensurável', position: 'left-[-2%] bottom-[18%]' },
  { icon: Users, title: 'Leads', text: 'Jornadas e rastreamento', position: 'right-[-3%] bottom-[21%]' },
  { icon: Bot, title: 'IA', text: 'Automação com critério', position: 'left-[35%] top-[-1%]' },
  { icon: Smartphone, title: 'Apps', text: 'Produtos mobile', position: 'left-[25%] bottom-[-1%]' },
  { icon: Cloud, title: 'Nuvem', text: 'Integrações escaláveis', position: 'right-[18%] bottom-[0%]' }
];

const trustItems = [
  { icon: Star, title: '5,0 no Google', text: '12 avaliações reais' },
  { icon: CalendarDays, title: 'Desde 2015', text: 'Experiência digital contínua' },
  { icon: TrendingUp, title: 'Foco em resultado', text: 'Estratégia, execução e melhoria' },
  { icon: Headphones, title: 'Atendimento próximo', text: 'Acompanhamento consultivo' }
];

export default function PremiumHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="home" className="relative overflow-hidden bg-white px-6 pb-10 pt-14 lg:px-10 lg:pb-14 lg:pt-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_77%_22%,rgba(253,54,97,0.10),transparent_29%),radial-gradient(circle_at_20%_35%,rgba(15,23,42,0.035),transparent_28%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.94fr_1.06fr] lg:gap-12">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#fd3661] shadow-sm">
            Marketing digital, tecnologia e inteligência artificial
          </span>

          <h1 className="mt-7 text-[clamp(2.7rem,5.6vw,5.7rem)] font-semibold leading-[0.98] tracking-[-0.055em] text-slate-950">
            Estratégia digital que gera tráfego, <span className="text-[#fd3661]">leads e crescimento</span> para empresas.
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-600 sm:text-xl">
            A Cout Solutions estrutura site profissional, SEO local, tráfego pago, automação e inteligência artificial para empresas que precisam ser encontradas, gerar confiança e receber contatos mais qualificados.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/#contact" className="group inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-slate-950 px-7 py-4 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#fd3661] hover:shadow-xl hover:shadow-[#fd3661]/20">
              Quero um diagnóstico
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to="/provas-comerciais" className="group inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-4 text-base font-semibold text-slate-900 transition-all hover:border-slate-950 hover:shadow-lg">
              Ver provas comerciais
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <p className="mt-6 text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
            Cout Solutions® — marca registrada no INPI
          </p>
        </motion.div>

        <div className="relative mx-auto w-full max-w-[690px]" aria-hidden="true">
          <div className="relative aspect-[1.08/1] overflow-hidden rounded-[2.25rem] border border-white/80 bg-[linear-gradient(145deg,#ffffff_0%,#f8fafc_46%,#fff1f4_100%)] shadow-[0_35px_90px_rgba(15,23,42,0.10)]">
            <div className="absolute inset-[9%] rounded-full border border-slate-200/80" />
            <div className="absolute inset-[18%] rounded-full border border-slate-200/70" />
            <div className="absolute inset-[29%] rounded-full border border-[#fd3661]/20" />
            <div className={`absolute inset-[9%] rounded-full border border-dashed border-[#fd3661]/30 ${reduceMotion ? '' : 'premium-orbit-spin'}`} />
            <div className="absolute inset-x-[16%] bottom-[8%] h-[18%] rounded-[50%] bg-slate-900/10 blur-2xl" />

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.86 }}
              animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.15, ease: 'easeOut' }}
              className={`absolute left-1/2 top-1/2 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[2rem] border border-white bg-white/90 shadow-[0_30px_70px_rgba(253,54,97,0.18)] backdrop-blur-xl sm:h-40 sm:w-40 ${reduceMotion ? '' : 'premium-core-float'}`}
            >
              <div className="absolute inset-3 rounded-[1.55rem] border border-slate-200 bg-white shadow-inner" />
              <div className="absolute inset-5 rounded-[1.3rem] bg-[radial-gradient(circle_at_50%_45%,rgba(253,54,97,0.12),transparent_70%)]" />
              <Logo className="relative h-16 w-16 object-contain sm:h-20 sm:w-20" />
            </motion.div>

            {orbitItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={reduceMotion ? false : { opacity: 0, y: 14, scale: 0.96 }}
                  animate={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.24 + index * 0.06, ease: 'easeOut' }}
                  className={`absolute ${item.position} hidden w-[29%] rounded-2xl border border-white/90 bg-white/75 p-4 shadow-[0_18px_45px_rgba(15,23,42,0.10)] backdrop-blur-xl sm:block`}
                >
                  <div className="flex items-center gap-2 text-slate-950">
                    <Icon className="h-5 w-5 text-[#fd3661]" />
                    <strong className="text-sm font-semibold">{item.title}</strong>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500">{item.text}</p>
                </motion.div>
              );
            })}

            <div className="absolute inset-x-5 bottom-5 grid grid-cols-2 gap-2 sm:hidden">
              {orbitItems.slice(0, 4).map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-2xl border border-white bg-white/85 p-3 shadow-sm backdrop-blur">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-900"><Icon className="h-4 w-4 text-[#fd3661]" />{item.title}</div>
                    <p className="mt-1 text-[10px] leading-relaxed text-slate-500">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-12 grid max-w-7xl grid-cols-2 overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-[0_18px_55px_rgba(15,23,42,0.06)] lg:grid-cols-4">
        {trustItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className={`flex min-h-28 items-start gap-3 p-5 sm:p-6 ${index % 2 === 0 ? 'border-r border-slate-200' : ''} ${index < 2 ? 'border-b border-slate-200 lg:border-b-0' : ''} ${index === 1 ? 'lg:border-r' : ''}`}>
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#fd3661]/10 text-[#fd3661]"><Icon className="h-5 w-5" /></div>
              <div><strong className="block text-sm font-semibold text-slate-950 sm:text-base">{item.title}</strong><span className="mt-1 block text-xs leading-relaxed text-slate-500 sm:text-sm">{item.text}</span></div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
