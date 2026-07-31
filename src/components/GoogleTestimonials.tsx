import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';

const reviews = [
  {
    name: 'Felipe Cabral',
    text: 'Atendimento excelente e serviço de 100% qualidade. Recomendo!!!'
  },
  {
    name: 'Daniel Daltro',
    text: 'Super atenciosos e profissionais. Cumprem bem prazos e as metas.'
  },
  {
    name: 'Luan Alves',
    text: 'Serviço Ágil, Rápido e Eficiente, totalmente recomendável.'
  },
  {
    name: 'Etyenne Porto de Araújo',
    text: 'Excelência e competência, equipe responsável e comprometida. Ótimo atendimento ao cliente. Recomendo!'
  },
  {
    name: 'Fernanda Homem',
    text: 'Excelente agência, com profissionais comprometidos. Recomendo'
  },
  {
    name: 'Gih Viana',
    text: 'Qualidade e agilidade. Super indico'
  }
];

type GoogleTestimonialsProps = {
  showEvidenceLink?: boolean;
};

export default function GoogleTestimonials({ showEvidenceLink = true }: GoogleTestimonialsProps) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [pageCount, setPageCount] = useState(reviews.length);
  const [isPaused, setIsPaused] = useState(false);

  const getCarouselMetrics = useCallback(() => {
    const carousel = carouselRef.current;
    if (!carousel) return null;

    const cards = Array.from(carousel.querySelectorAll('[data-review-card]')) as HTMLElement[];
    if (!cards.length) return null;

    const computedStyle = window.getComputedStyle(carousel);
    const gap = Number.parseFloat(computedStyle.columnGap || computedStyle.gap || '0') || 0;
    const cardWidth = cards[0].getBoundingClientRect().width;
    const visibleCount = Math.max(1, Math.floor((carousel.clientWidth + gap) / (cardWidth + gap)));
    const maxIndex = Math.max(0, cards.length - visibleCount);

    return { carousel, cards, maxIndex };
  }, []);

  const scrollToReview = useCallback((index: number, behavior?: ScrollBehavior) => {
    const metrics = getCarouselMetrics();
    if (!metrics) return;

    const { carousel, cards, maxIndex } = metrics;
    const pageTotal = maxIndex + 1;
    const safeIndex = ((index % pageTotal) + pageTotal) % pageTotal;
    const target = cards[safeIndex];
    const firstCardOffset = cards[0].offsetLeft;

    carousel.scrollTo({
      left: target.offsetLeft - firstCardOffset,
      behavior: behavior ?? (reduceMotion ? 'auto' : 'smooth')
    });
    setCurrentIndex(safeIndex);
  }, [getCarouselMetrics, reduceMotion]);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return undefined;

    const updateCarouselMetrics = () => {
      const metrics = getCarouselMetrics();
      if (!metrics) return;

      const nextPageCount = metrics.maxIndex + 1;
      setPageCount(nextPageCount);
      setCurrentIndex((current) => Math.min(current, metrics.maxIndex));
    };

    updateCarouselMetrics();
    const resizeObserver = new ResizeObserver(updateCarouselMetrics);
    resizeObserver.observe(carousel);

    return () => resizeObserver.disconnect();
  }, [getCarouselMetrics]);

  useEffect(() => {
    if (reduceMotion || isPaused || pageCount <= 1) return undefined;

    const interval = window.setInterval(() => {
      scrollToReview(currentIndex + 1);
    }, 4800);

    return () => window.clearInterval(interval);
  }, [currentIndex, isPaused, pageCount, reduceMotion, scrollToReview]);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return undefined;

    let frameId = 0;
    const updateActiveIndex = () => {
      const metrics = getCarouselMetrics();
      if (!metrics) return;

      const { carousel: element, cards, maxIndex } = metrics;
      const firstCardOffset = cards[0].offsetLeft;
      const targetScroll = element.scrollLeft + firstCardOffset;
      let closestIndex = 0;
      let closestDistance = Number.POSITIVE_INFINITY;

      cards.slice(0, maxIndex + 1).forEach((card, index) => {
        const distance = Math.abs(card.offsetLeft - targetScroll);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      setCurrentIndex(closestIndex);
    };

    const handleScroll = () => {
      window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(updateActiveIndex);
    };

    carousel.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frameId);
      carousel.removeEventListener('scroll', handleScroll);
    };
  }, [getCarouselMetrics]);

  return (
    <section
      className="bg-slate-950 px-6 py-20 text-white lg:px-10 lg:py-28"
      aria-labelledby="google-testimonials-title"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="section-badge section-badge-dark">Avaliações públicas</span>
            <h2 id="google-testimonials-title" className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
              O que clientes registraram sobre o atendimento.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-300">
              Depoimentos reproduzidos conforme avaliações públicas, sem atribuir cargos, empresas ou resultados que não foram autorizados.
            </p>
          </div>

          {showEvidenceLink && (
            <Link
              to="/provas-comerciais"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-white/40 hover:bg-white/10"
            >
              Política de evidências <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        <div
          className="relative mt-14"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          <div
            ref={carouselRef}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {reviews.map((review, index) => (
              <motion.article
                key={review.name}
                data-review-card
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: Math.min(index, 3) * 0.06 }}
                className="flex min-w-[86%] snap-start flex-col rounded-[1.75rem] border border-white/10 bg-white/[0.055] p-6 sm:min-w-[calc(50%-0.5rem)] lg:min-w-[calc(33.333%-0.667rem)] xl:min-w-[calc(25%-0.75rem)]"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex gap-1" aria-label="Avaliação de cinco estrelas">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star key={starIndex} className="h-4 w-4 fill-[#fd3661] text-[#fd3661]" />
                    ))}
                  </div>
                  <Quote className="h-7 w-7 text-white/15" />
                </div>
                <blockquote className="mt-7 flex-1 text-base leading-relaxed text-slate-200">“{review.text}”</blockquote>
                <footer className="mt-7 border-t border-white/10 pt-5 text-sm font-semibold text-white">{review.name}</footer>
              </motion.article>
            ))}
          </div>

          {pageCount > 1 && (
            <div className="mt-4 flex items-center justify-between gap-5">
              <div className="flex gap-2" aria-label="Páginas dos depoimentos">
                {Array.from({ length: pageCount }).map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => scrollToReview(index)}
                    aria-label={`Ir para o grupo ${index + 1} de depoimentos`}
                    aria-current={currentIndex === index ? 'true' : undefined}
                    className={`h-2 rounded-full transition-all ${currentIndex === index ? 'w-8 bg-[#fd3661]' : 'w-2 bg-white/25 hover:bg-white/45'}`}
                  />
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => scrollToReview(currentIndex - 1)}
                  aria-label="Depoimentos anteriores"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 transition-colors hover:bg-white/10"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToReview(currentIndex + 1)}
                  aria-label="Próximos depoimentos"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 transition-colors hover:bg-white/10"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
