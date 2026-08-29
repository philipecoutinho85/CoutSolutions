import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  Megaphone,
  MousePointerClick,
  Search,
  ShieldCheck,
  Target
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const ecosystemCards = [
  {
    icon: MousePointerClick,
    title: 'Sites',
    text: 'Páginas que comunicam, qualificam e convertem',
    position: 'left-[7%] top-[12%]'
  },
  {
    icon: Search,
    title: 'SEO',
    text: 'Visibilidade para buscas com intenção real',
    position: 'right-[5%] top-[17%]'
  },
  {
    icon: Megaphone,
    title: 'Aquisição',
    text: 'Campanhas conectadas à jornada comercial',
    position: 'left-[2%] bottom-[14%]'
  },
  {
    icon: BarChart3,
    title: 'Mensuração',
    text: 'Origem, contatos e indicadores acompanháveis',
    position: 'right-[1%] bottom-[10%]'
  }
];

const trustItems = [
  { icon: CalendarDays, title: 'Atuação desde 2015', text: 'História real e experiência acumulada' },
  { icon: Target, title: 'Diagnóstico antes da execução', text: 'Prioridade definida antes da ferramenta' },
  { icon: ShieldCheck, title: 'Provas sem métricas inventadas', text: 'Cases, conceitos e limites separados' }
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

      <div className="relative mx-auto grid min-w-0 max-w-7xl items-center gap-10 sm:gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-8">
        <motion.div
          initial={shouldAnimate ? { opacity: 0, y: 24 } : false}
          animate={shouldAnimate ? { opacity: 1, y: 0 } : undefined}
          transition={shouldAnimate ? { duration: 0.65, ease: 'easeOut' } : undefined}
          className="relative z-10 w-full min-w-0 max-w-2xl"
        >
          <span className="section-badge max-w-full">Agência de marketing digital em Niterói</span>

          <h1 className="mt-6 max-w-full break-words text-[clamp(1.8rem,8vw,2.15rem)] font-bold leading-[1.12] tracking-[-0.025em] text-slate-950 [overflow-wrap:anywhere] sm:mt-7 sm:text-[clamp(2.15rem,5.4vw,3.1rem)] sm:leading-[1.08] sm:tracking-[-0.035em] lg:text-[clamp(2.55rem,3.65vw,3.95rem)] lg:leading-[1.055] lg:tracking-[-0.045em]">
            Agência de marketing digital em Niterói para transformar presença em <span className="bg-[linear-gradient(to_bottom,transparent_16%,#fd3661_16%,#fd3661_86%,transparent_86%)]">oportunidades.</span>
          </h1>

          <p className="mt-5 max-w-full break-words text-[0.95rem] leading-6 text-slate-600 [overflow-wrap:anywhere] sm:mt-6 sm:max-w-xl sm:text-base sm:leading-relaxed lg:text-lg">
            A Cout Solutions integra sites, SEO, tráfego e rastreamento para sua empresa ser encontrada, gerar confiança e transformar canais digitais em oportunidades comerciais mensuráveis.
          </p>

          <div className="mt-7 flex w-full flex-col gap-3 sm:mt-8 sm:w-auto sm:flex-row">
            <Link
              to="/#contact"
              className="group inline-flex min-h-13 w-full items-center justify-center gap-3 rounded-xl bg-[#fd3661] px-5 py-4 text-center text-base font-semibold text-white shadow-[0_18px_45px_rgba(253,54,97,0.28)] transition-all hover:bg-[#e92751] sm:w-auto sm:px-7 lg:hover:-translate-y-0.5 lg:hover:shadow-[0_22px_55px_rgba(253,54,97,0.34)]"
            >
              Solicitar diagnóstico inicial
              <ArrowRight className="h-5 w-5 flex-shrink-0 transition-transform lg:group-hover:translate-x-1" />
            </Link>
            <Link
              to="/cases"
              className="inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-4 text-center text-base font-semibold text-slate-950 transition-all hover:border-slate-950 hover:shadow-lg sm:w-auto"
            >
              Ver cases reais
            </Link>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-slate-500 sm:text-sm">
            Retorno em até 24 horas. Sem promessa de resultado instantâneo e sem obrigação de contratação.
          </p>
        </motion.div>

        <div className="relative mx-auto hidden w-full min-w-0 max-w-[720px] lg:block" aria-hidden="true">
          <div className="relative aspect-[1.18/1] min-h-[360px] overflow-hidden rounded-[2.5rem] bg-[radial-gradient(circle_at_50%_50%,rgba(253,54,97,0.11),transparent_35%)]">
            <div className="absolute left-[9%] top-[16%] h-[58%] w-[82%] rounded-[50%] border border-slate-300/70" />
            <div className="absolute left-[18%] top-[9%] h-[72%] w-[65%] rotate-[13deg] rounded-[50%] border border-slate-200/80" />
            <div className={`absolute left-[12%] top-[13%] h-[66%] w-[76%] -rotate-[9deg] rounded-[50%] border border-dashed border-[#fd3661]/25 ${shouldAnimate ? 'premium-orbit-spin' : ''}`} />

            <motion.div
              initial={shouldAnimate ? { opacity: 0, scale: 0.9, y: 12 } : false}
              animate={shouldAnimate ? { opacity: 1, scale: 1, y: [0, -7, 0] } : undefined}
              transition={shouldAnimate ? { opacity: { duration: 0.65 }, scale: { duration: 0.65 }, y: { duration: 6, repeat: Infinity, ease: 'easeInOut' } } : undefined}
              className="absolute left-1/2 top-1/2 h-[48%] w-[56%] -translate-x-1/2 -translate-y-1/2"
            >
              <div className="absolute inset-x-[4%] bottom-[-12%] h-[32%] rounded-[50%] bg-slate-950/12 blur-2xl" />
              <div className="absolute inset-[9%] rounded-[2rem] border border-white bg-white/75 shadow-[0_24px_60px_rgba(15,23,42,0.12)] backdrop-blur-xl" />
              <div className="absolute left-[20%] right-[20%] top-[24%] h-3 rounded-full bg-slate-200" />
              <div className="absolute left-[20%] right-[34%] top-[36%] h-3 rounded-full bg-slate-100" />
              <div className="absolute bottom-[24%] left-[20%] right-[20%] flex items-end gap-3">
                {[38, 62, 48, 78, 92].map((height, index) => (
                  <div key={height} className="flex-1 rounded-t-lg bg-[#fd3661]" style={{ height: `${height}px`, opacity: 0.35 + index * 0.12 }} />
                ))}
              </div>
            </motion.div>

            {ecosystemCards.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={shouldAnimate ? { opacity: 0, y: 16, scale: 0.96 } : false}
                  animate={shouldAnimate ? { opacity: 1, y: 0, scale: 1 } : undefined}
                  transition={shouldAnimate ? { duration: 0.5, delay: 0.16 + index * 0.08, ease: 'easeOut' } : undefined}
                  className={`absolute ${item.position} w-[31%] rounded-2xl border border-white/95 bg-white/82 p-4 shadow-[0_20px_48px_rgba(15,23,42,0.11)] backdrop-blur-xl`}
                >
                  <div className="flex items-center gap-2.5 text-slate-950">
                    <Icon className="h-5 w-5 flex-shrink-0 text-[#fd3661]" />
                    <strong className="text-sm font-semibold">{item.title}</strong>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500">{item.text}</p>
                </motion.div>
              );
            })}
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
