import {
  ArrowRight,
  CalendarDays,
  Cloud,
  Headphones,
  Megaphone,
  MousePointerClick,
  Search,
  Smartphone,
  Sparkles,
  TrendingUp,
  Users
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const ecosystemCards = [
  {
    icon: MousePointerClick,
    title: 'Sites',
    text: 'Experiências que convertem em confiança',
    position: 'left-[20%] top-[4%]'
  },
  {
    icon: Search,
    title: 'SEO',
    text: 'Mais visibilidade orgânica e relevância',
    position: 'right-[1%] top-[12%]'
  },
  {
    icon: Megaphone,
    title: 'Tráfego Pago',
    text: 'Campanhas conectadas a resultados',
    position: 'left-[0%] top-[31%]'
  },
  {
    icon: Users,
    title: 'Leads',
    text: 'Contatos qualificados dentro do funil',
    position: 'right-[-1%] top-[40%]'
  },
  {
    icon: Sparkles,
    title: 'IA e Automação',
    text: 'Automação inteligente para eficiência',
    position: 'left-[8%] bottom-[14%]'
  },
  {
    icon: Smartphone,
    title: 'Apps',
    text: 'Aplicativos e sistemas sob medida',
    position: 'right-[8%] bottom-[12%]'
  },
  {
    icon: Cloud,
    title: 'Nuvem',
    text: 'Infraestrutura segura e escalável',
    position: 'left-[37%] bottom-[1%]'
  }
];

const trustItems = [
  { icon: CalendarDays, title: 'Desde 2015', text: 'História, experiência e consistência' },
  { icon: TrendingUp, title: 'Foco em resultado', text: 'Estratégias orientadas a dados e metas' },
  { icon: Headphones, title: 'Acompanhamento consultivo', text: 'Clareza em cada etapa do projeto' }
];

export default function PremiumHero() {
  const reduceMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const updateViewport = () => setIsDesktop(mediaQuery.matches);

    updateViewport();
    mediaQuery.addEventListener('change', updateViewport);
    return () => mediaQuery.removeEventListener('change', updateViewport);
  }, []);

  const shouldAnimate = isDesktop && !reduceMotion;

  return (
    <section id="home" className="relative overflow-hidden bg-white px-4 pb-12 pt-10 sm:px-6 sm:pt-12 lg:px-10 lg:pb-16 lg:pt-16">
      <div className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(circle_at_75%_35%,rgba(253,54,97,0.10),transparent_30%),radial-gradient(circle_at_16%_20%,rgba(15,23,42,0.035),transparent_28%)] lg:block" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-32 bg-[linear-gradient(176deg,transparent_48%,#f8fafc_49%)] lg:block" />

      <div className="relative mx-auto grid min-w-0 max-w-7xl items-center gap-10 sm:gap-12 lg:grid-cols-[0.86fr_1.14fr] lg:gap-8">
        <motion.div
          initial={shouldAnimate ? { opacity: 0, y: 24 } : false}
          animate={shouldAnimate ? { opacity: 1, y: 0 } : undefined}
          transition={shouldAnimate ? { duration: 0.65, ease: 'easeOut' } : undefined}
          className="relative z-10 w-full min-w-0 max-w-2xl"
        >
          <span className="section-badge max-w-full">Estratégia digital com resultados</span>

          <h1 className="mt-6 max-w-full break-words text-[clamp(1.8rem,8vw,2.15rem)] font-bold leading-[1.12] tracking-[-0.025em] text-slate-950 [overflow-wrap:anywhere] sm:mt-7 sm:text-[clamp(2.15rem,5.4vw,3.1rem)] sm:leading-[1.08] sm:tracking-[-0.035em] lg:text-[clamp(2.55rem,3.75vw,4.05rem)] lg:leading-[1.055] lg:tracking-[-0.045em]">
            Estratégia digital que gera tráfego, leads e crescimento para empresas<span className="text-[#fd3661]">.</span>
          </h1>

          <p className="mt-5 max-w-full break-words text-[0.95rem] leading-6 text-slate-600 [overflow-wrap:anywhere] sm:mt-6 sm:max-w-lg sm:text-base sm:leading-relaxed lg:text-lg">
            Sites profissionais, SEO local, tráfego pago, automação com IA, aplicativos e integrações para empresas que precisam ser encontradas, gerar confiança e receber contatos mais qualificados.
          </p>

          <div className="mt-7 flex w-full sm:mt-8 sm:w-auto">
            <Link
              to="/#contact"
              className="group inline-flex min-h-13 w-full items-center justify-center gap-3 rounded-xl bg-[#fd3661] px-5 py-4 text-center text-base font-semibold text-white shadow-[0_18px_45px_rgba(253,54,97,0.28)] transition-all hover:bg-[#e92751] sm:w-auto sm:px-7 lg:hover:-translate-y-0.5 lg:hover:shadow-[0_22px_55px_rgba(253,54,97,0.34)]"
            >
              Quero um diagnóstico
              <ArrowRight className="h-5 w-5 flex-shrink-0 transition-transform lg:group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>

        <div className="relative mx-auto hidden w-full min-w-0 max-w-[760px] lg:block" aria-hidden="true">
          <div className="relative aspect-[1.18/1] min-h-[360px] overflow-hidden rounded-[2rem] bg-[radial-gradient(circle_at_50%_50%,rgba(253,54,97,0.10),transparent_35%)] sm:min-h-0 sm:rounded-[2.5rem]">
            <div className="absolute left-[9%] top-[16%] h-[58%] w-[82%] rounded-[50%] border border-slate-300/70" />
            <div className="absolute left-[18%] top-[9%] h-[72%] w-[65%] rotate-[13deg] rounded-[50%] border border-slate-200/80" />
            <div className={`absolute left-[12%] top-[13%] h-[66%] w-[76%] -rotate-[9deg] rounded-[50%] border border-dashed border-[#fd3661]/25 ${shouldAnimate ? 'premium-orbit-spin' : ''}`} />

            <div className="absolute left-[45%] top-[11%] h-3 w-3 rounded-full bg-[#fd3661] shadow-[0_0_22px_rgba(253,54,97,0.8)]" />
            <div className="absolute right-[8%] top-[14%] h-14 w-14 rounded-full border border-white/90 bg-[radial-gradient(circle_at_30%_25%,#ffffff_0%,#f8fafc_36%,#dbe1e8_100%)] shadow-[0_18px_35px_rgba(15,23,42,0.12)]" />
            <div className="absolute bottom-[7%] left-[3%] h-10 w-10 rounded-full border border-white bg-[radial-gradient(circle_at_30%_25%,#ffffff_0%,#f8fafc_42%,#dbe1e8_100%)] shadow-[0_14px_28px_rgba(15,23,42,0.12)]" />

            <motion.div
              initial={shouldAnimate ? { opacity: 0, scale: 0.9, y: 12 } : false}
              animate={shouldAnimate ? { opacity: 1, scale: 1, y: [0, -7, 0] } : undefined}
              transition={shouldAnimate ? { opacity: { duration: 0.65 }, scale: { duration: 0.65 }, y: { duration: 6, repeat: Infinity, ease: 'easeInOut' } } : undefined}
              className="absolute left-1/2 top-[51%] h-[45%] w-[54%] -translate-x-1/2 -translate-y-1/2"
            >
              <div className="absolute inset-x-[4%] bottom-[-12%] h-[32%] rounded-[50%] bg-slate-950/12 blur-2xl" />
              <div className="absolute left-[7%] top-[51%] h-[38%] w-[86%] rounded-[1.8rem] border border-white/90 bg-white/38 shadow-[0_28px_50px_rgba(15,23,42,0.12)] backdrop-blur-md" style={{ transform: 'perspective(850px) rotateX(59deg) rotateZ(-8deg)' }} />
              <div className="absolute left-[11%] top-[39%] h-[38%] w-[78%] rounded-[1.7rem] border border-white bg-white/48 shadow-[0_24px_45px_rgba(15,23,42,0.10)] backdrop-blur-md" style={{ transform: 'perspective(850px) rotateX(59deg) rotateZ(-8deg)' }} />
              <div className="absolute left-[15%] top-[27%] h-[38%] w-[70%] rounded-[1.6rem] border border-white bg-white/60 shadow-[0_20px_42px_rgba(253,54,97,0.14)] backdrop-blur-lg" style={{ transform: 'perspective(850px) rotateX(59deg) rotateZ(-8deg)' }} />
              <div className="absolute left-[21%] top-[15%] h-[38%] w-[58%] rounded-[1.45rem] border border-white bg-[linear-gradient(145deg,rgba(255,255,255,0.90),rgba(255,228,235,0.72))] shadow-[0_20px_55px_rgba(253,54,97,0.24)] backdrop-blur-xl" style={{ transform: 'perspective(850px) rotateX(59deg) rotateZ(-8deg)' }}>
                <div className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fd3661]/18 shadow-[0_0_48px_18px_rgba(253,54,97,0.18)]" />
                <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_24px_rgba(255,255,255,0.95)]" />
              </div>
            </motion.div>

            {ecosystemCards.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={shouldAnimate ? { opacity: 0, y: 16, scale: 0.96 } : false}
                  animate={shouldAnimate ? { opacity: 1, y: 0, scale: 1 } : undefined}
                  transition={shouldAnimate ? { duration: 0.5, delay: 0.16 + index * 0.06, ease: 'easeOut' } : undefined}
                  className={`absolute ${item.position} hidden w-[29%] rounded-2xl border border-white/95 bg-white/78 p-4 shadow-[0_20px_48px_rgba(15,23,42,0.11)] backdrop-blur-xl sm:block`}
                >
                  <div className="flex items-center gap-2.5 text-slate-950">
                    <Icon className="h-5 w-5 flex-shrink-0 text-[#fd3661]" />
                    <strong className="text-sm font-semibold">{item.title}</strong>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500">{item.text}</p>
                </motion.div>
              );
            })}

            <div className="absolute inset-x-3 bottom-3 grid grid-cols-2 gap-2 sm:hidden">
              {ecosystemCards.slice(0, 4).map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-2xl border border-white bg-white/86 p-3 shadow-sm backdrop-blur-xl">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-900"><Icon className="h-4 w-4 flex-shrink-0 text-[#fd3661]" />{item.title}</div>
                    <p className="mt-1 text-[10px] leading-relaxed text-slate-500">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-10 grid max-w-7xl grid-cols-1 overflow-hidden border-y border-slate-200/80 bg-white/80 sm:grid-cols-3">
        {trustItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className={`flex min-h-24 items-start gap-3 px-4 py-5 sm:px-6 ${index < trustItems.length - 1 ? 'border-b border-slate-200 sm:border-b-0 sm:border-r' : ''}`}>
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#fd3661]/8 text-[#fd3661]"><Icon className="h-5 w-5" /></div>
              <div><strong className="block text-sm font-semibold text-slate-950 sm:text-base">{item.title}</strong><span className="mt-1 block text-xs leading-relaxed text-slate-500 sm:text-sm">{item.text}</span></div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
