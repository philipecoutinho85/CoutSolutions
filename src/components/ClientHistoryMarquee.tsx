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

const stripSrc = '/client-logos/client-history-strip.png';

export default function ClientHistoryMarquee() {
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

      <div className="client-history-viewport relative mt-9 overflow-hidden" aria-label={`Marcas atendidas ao longo da trajetória: ${brandNames.join(', ')}`}>
        <div className="client-history-track flex w-max items-center">
          <img
            src={stripSrc}
            width="1440"
            height="83"
            loading="lazy"
            decoding="async"
            alt={brandNames.join(', ')}
            className="h-[83px] w-[1440px] max-w-none shrink-0 object-contain"
          />
          <img
            src={stripSrc}
            width="1440"
            height="83"
            loading="lazy"
            decoding="async"
            alt=""
            aria-hidden="true"
            className="h-[83px] w-[1440px] max-w-none shrink-0 object-contain"
          />
        </div>
      </div>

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
          to { transform: translate3d(-50%, 0, 0); }
        }

        @media (prefers-reduced-motion: reduce) {
          .client-history-track {
            animation: none;
            transform: translate3d(0, 0, 0);
          }

          .client-history-track img[aria-hidden='true'] {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
