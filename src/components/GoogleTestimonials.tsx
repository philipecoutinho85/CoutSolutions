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

export default function GoogleTestimonials() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [pageCount, setPageCount] = useState(reviews.length);
  const [isPaused, setIsPaused] = useState(false);

  const getCarouselMetrics = useCallback(() => {
    const carousel = carouselRef.current;
    if (!carousel) return null;

    const cards = Array.from(carousel.querySelectorAll<HTMLElement>('[data-review-card]'));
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

  const handleScroll = () => {
    const metrics = getCarouselMetrics();
    if (!metrics) return;

    window.requestAnimationFrame(() => {
      const { carousel, cards, maxIndex } = metrics;
      const firstCardOffset = cards[0].offsetLeft;
      const availableCards = cards.slice(0, maxIndex + 1);
      const closestIndex = availableCards.reduce((bestIndex, card, index) => {
        const currentDistance = Math.abs(card.offsetLeft - firstCardOffset - carousel.scrollLeft);
        const bestCard = availableCards[bestIndex];
        const bestDistance = Math.abs(bestCard.offsetLeft - firstCardOffset - carousel.scrollLeft);
        return currentDistance < bestDistance ? index : bestIndex;
      }, 0);

      setCurrentIndex(closestIndex);
    });
  };

  return (
    <section className="overflow-hidden bg-white px-6 py-20 lg:px-10 lg:py-28" aria-labelledby="reviews-title">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="section-badge">Quem contrata, recomenda</span>
            <h2 id="reviews-title" className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.04em] text-slate-950 sm:text-5xl">Avaliações reais publicadas no Google.</h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">Relatos publicados por clientes e contatos da Cout Solutions, com a grafia original preservada.</p>
          </div>

          <div className="flex items-center gap-3" aria-label="Controles do carrossel">
            <button type="button" onClick={() => scrollToReview(currentIndex - 1)} className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-all hover:border-[#fd3661] hover:text-[#fd3661] hover:shadow-lg" aria-label="Grupo anterior de depoimentos">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => scrollToReview(currentIndex + 1)} className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-all hover:border-[#fd3661] hover:text-[#fd3661] hover:shadow-lg" aria-label="Próximo grupo de depoimentos">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={carouselRef}
          onScroll={handleScroll}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
          className="mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="region"
          aria-roledescription="carrossel"
          aria-label="Depoimentos sobre a Cout Solutions"
        >
          {reviews.map((review, index) => (
            <motion.article
              key={review.name}
              data-review-card
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.24), ease: 'easeOut' }}
              className="min-w-[86%] snap-start sm:min-w-[calc(50%-0.5rem)] lg:min-w-[calc(33.333%-0.667rem)] xl:min-w-[calc(25%-0.75rem)]"
              aria-label={`Depoimento ${index + 1} de ${reviews.length}`}
            >
              <div className="flex min-h-[300px] h-full flex-col rounded-[1.6rem] border border-slate-200 bg-[linear-gradient(145deg,#ffffff_0%,#f8fafc_100%)] p-6 shadow-[0_18px_55px_rgba(15,23,42,0.065)]">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1 text-[#fd3661]" aria-hidden="true">{Array.from({ length: 5 }).map((_, starIndex) => <Star key={starIndex} className="h-3.5 w-3.5 fill-current" />)}</div>
                  <Quote className="h-7 w-7 text-slate-200" />
                </div>
                <blockquote className="mt-6 flex-1 text-base font-medium leading-relaxed tracking-[-0.015em] text-slate-800">“{review.text}”</blockquote>
                <footer className="mt-7 border-t border-slate-200 pt-5">
                  <strong className="block text-sm font-semibold text-slate-950">{review.name}</strong>
                  <span className="mt-1 block text-[10px] uppercase tracking-[0.13em] text-slate-400">Avaliação publicada no Google</span>
                </footer>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-center gap-2" aria-label="Indicadores do carrossel">
          {Array.from({ length: pageCount }).map((_, index) => (
            <button key={index} type="button" onClick={() => scrollToReview(index)} className={`h-2 rounded-full transition-all ${currentIndex === index ? 'w-8 bg-[#fd3661]' : 'w-2 bg-slate-200 hover:bg-slate-300'}`} aria-label={`Ir para o grupo ${index + 1} de depoimentos`} aria-current={currentIndex === index ? 'true' : undefined} />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link to="/provas-comerciais" className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition-all hover:border-slate-950 hover:shadow-lg">Como validamos evidências e depoimentos <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  );
}
