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

      <div
        className="client-history-mobile-viewport mt-8 h-[83px] w-full overflow-hidden sm:hidden"
        aria-label={`Marcas atendidas ao longo da trajetória: ${brandNames.join(', ')}`}
      >
        <div className="client-history-mobile-track flex h-[83px] w-max items-center">
          <img
            src={stripSrc}
            width="1440"
            height="83"
            loading="eager"
            decoding="async"
            alt={brandNames.join(', ')}
            className="block h-[83px] w-[1440px] max-w-none shrink-0 object-contain"
          />
          <img
            src={stripSrc}
            width="1440"
            height="83"
            loading="eager"
            decoding="async"
            alt=""
            aria-hidden="true"
            className="block h-[83px] w-[1440px] max-w-none shrink-0 object-contain"
          />
        </div>
      </div>

      <div
        className="client-history-desktop-viewport relative mt-9 hidden h-[83px] w-full overflow-hidden sm:block"
        role="img"
        aria-label={`Marcas atendidas ao longo da trajetória: ${brandNames.join(', ')}`}
      >
        <div
          className="client-history-desktop-strip h-[83px] w-full"
          style={{ backgroundImage: `url(${stripSrc})` }}
          aria-hidden="true"
        />
      </div>

      <style>{`
        .client-history-desktop-viewport {
          -webkit-mask-image: linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%);
          mask-image: linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%);
        }

        .client-history-desktop-strip {
          background-repeat: repeat-x;
          background-position: 0 center;
          background-size: 1440px 83px;
          animation: client-history-background-marquee 34s linear infinite;
          will-change: background-position;
        }

        .client-history-desktop-viewport:hover .client-history-desktop-strip {
          animation-play-state: paused;
        }

        .client-history-mobile-track {
          animation: client-history-mobile-marquee 28s linear infinite;
          will-change: transform;
        }

        @keyframes client-history-background-marquee {
          from { background-position: 0 center; }
          to { background-position: -1440px center; }
        }

        @keyframes client-history-mobile-marquee {
          from { transform: translate3d(0, 0, 0); }
          to { transform: translate3d(-1440px, 0, 0); }
        }

        @media (prefers-reduced-motion: reduce) {
          .client-history-desktop-strip,
          .client-history-mobile-track {
            animation: none;
          }

          .client-history-desktop-strip {
            background-position: 0 center;
          }

          .client-history-mobile-track {
            transform: translate3d(0, 0, 0);
          }

          .client-history-mobile-track img[aria-hidden='true'] {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
