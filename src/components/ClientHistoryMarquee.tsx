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
        className="client-history-viewport relative mt-9 h-[83px] w-full overflow-hidden"
        role="img"
        aria-label={`Marcas atendidas ao longo da trajetória: ${brandNames.join(', ')}`}
      >
        <div
          className="client-history-strip h-[83px] w-full"
          style={{ backgroundImage: `url(${stripSrc})` }}
          aria-hidden="true"
        />
      </div>

      <style>{`
        .client-history-viewport {
          -webkit-mask-image: linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%);
          mask-image: linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%);
        }

        .client-history-strip {
          background-repeat: repeat-x;
          background-position: 0 center;
          background-size: 1440px 83px;
          animation: client-history-marquee 34s linear infinite;
          will-change: background-position;
        }

        .client-history-viewport:hover .client-history-strip {
          animation-play-state: paused;
        }

        @keyframes client-history-marquee {
          from { background-position: 0 center; }
          to { background-position: -1440px center; }
        }

        @media (max-width: 640px) {
          .client-history-viewport {
            -webkit-mask-image: linear-gradient(to right, transparent 0%, black 3%, black 97%, transparent 100%);
            mask-image: linear-gradient(to right, transparent 0%, black 3%, black 97%, transparent 100%);
          }

          .client-history-strip {
            animation-duration: 28s;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .client-history-strip {
            animation: none;
            background-position: 0 center;
          }
        }
      `}</style>
    </section>
  );
}
