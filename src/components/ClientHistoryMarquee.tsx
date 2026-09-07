import { useState } from 'react';
import stripSrc from '../assets/client-history-strip.png';

const brandNames = [
  'Podology Brasil',
  'GBS Organização',
  'Nikiti',
  'Wagner Moraes',
  'Natalie Barbosa',
  'Fernandes Lopes Advocacia & Administração',
  'Casa Niterói',
  'Ellite Group'
];

export default function ClientHistoryMarquee() {
  const [paused, setPaused] = useState(false);
  return (
    <section className="overflow-hidden border-y border-slate-200 bg-white py-14 sm:py-16" aria-labelledby="client-history-title">
      <div className="mx-auto max-w-7xl px-6 text-center lg:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#fd3661]">História e experiência</p>
        <h2 id="client-history-title" className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-slate-950 sm:text-3xl">
          Marcas que fizeram parte da nossa trajetória
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-500 sm:text-base">
          Projetos realizados ao longo da história da Cout Solutions em diferentes segmentos e desafios digitais.
        </p>
      </div>

      <div
        className="client-history-viewport relative mt-8 h-[83px] w-full overflow-hidden sm:mt-9"
        role="img"
        aria-label={`Marcas atendidas ao longo da trajetória: ${brandNames.join(', ')}`}
      >
        <div className="client-history-track flex h-[83px] w-max items-center" style={{ animationPlayState: paused ? 'paused' : undefined }}>
          <img
            src={stripSrc}
            width="1440"
            height="83"
            loading="eager"
            decoding="async"
            alt=""
            aria-hidden="true"
            draggable={false}
            className="block h-[83px] w-[1440px] max-w-none shrink-0 select-none object-contain"
          />
          <img
            src={stripSrc}
            width="1440"
            height="83"
            loading="eager"
            decoding="async"
            alt=""
            aria-hidden="true"
            draggable={false}
            className="block h-[83px] w-[1440px] max-w-none shrink-0 select-none object-contain"
          />
        </div>
      </div>

      <div className="mt-3 flex justify-center"><button type="button" aria-pressed={paused} onClick={() => setPaused(!paused)} className="min-h-11 rounded-full border border-slate-200 px-4 text-xs text-slate-600">{paused ? 'Retomar movimento das marcas' : 'Pausar movimento das marcas'}</button></div>
      <style>{`
        .client-history-viewport {
          -webkit-mask-image: linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%);
          mask-image: linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%);
        }

        .client-history-track {
          animation: client-history-marquee 34s linear infinite;
          will-change: transform;
        }

        .client-history-viewport:hover .client-history-track {
          animation-play-state: paused;
        }

        @keyframes client-history-marquee {
          from { transform: translate3d(0, 0, 0); }
          to { transform: translate3d(-1440px, 0, 0); }
        }

        @media (max-width: 640px) {
          .client-history-viewport {
            -webkit-mask-image: none;
            mask-image: none;
          }

          .client-history-track {
            animation-duration: 28s;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .client-history-track {
            animation: none;
            transform: translate3d(0, 0, 0);
          }

          .client-history-track img:nth-child(2) {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
