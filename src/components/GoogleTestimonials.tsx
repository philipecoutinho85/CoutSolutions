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
  const [isPaused, setIsPaused] = useState(false);

  const scrollToReview = useCallback((index: number, behavior?: ScrollBehavior) => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const cards = Array.from(carousel.querySelectorAll<HTMLElement>('[data-review-card]'));
    if (!cards.length) return;

    const safeIndex = (index + cards.length) % cards.length;
    const target = cards[safeIndex];
    carousel.scrollTo({
      left: target.offsetLeft - carousel.offsetLeft,
      behavior: behavior ?? (reduceMotion ? 'auto' : 'smooth')
    });
    setCurrentIndex(safeIndex);
  }, [reduceMotion]);

  useEffect(() => {
    if (reduceMotion || isPaused) return undefined;

    const interval = window.setInterval(() => {
      scrollToReview(currentIndex + 1);
    }, 5200);

    return () => window.clearInterval(interval);
  }, [currentIndex, isPaused, reduceMotion, scrollToReview]);

  const handleScroll = () => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    window.requestAnimationFrame(() => {
      const cards = Array.from(carousel.querySelectorAll<HTMLElement>('[data-review-card]'));
      if (!cards.length) return;

      const closestIndex = cards.reduce((bestIndex, card, index) => {
        const currentDistance = Math.abs(card.offsetLeft - carousel.offsetLeft - carousel.scrollLeft);
        const bestCard = cards[bestIndex];
        const bestDistance = Math.abs(bestCard.offsetLeft - carousel.offsetLeft - carousel.scrollLeft);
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
            <button type="button" onClick={() => scrollToReview(currentIndex - 1)} className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-all hover:border-[#fd3661] hover:text-[#fd3661] hover:shadow-lg" aria-label="Depoimento anterior">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => scrollToReview(currentIndex + 1)} className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-all hover:border-[#fd3661] hover:text-[#fd3661] hover:shadow-lg" aria-label="Próximo depoimento">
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
          className="mx-auto mt-14 flex max-w-5xl snap-x snap-mandatory overflow-x-auto pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
              className="min-w-full snap-center px-1"
              aria-label={`Depoimento ${index + 1} de ${reviews.length}`}
            >
              <div className="rounded-[2rem] border border-slate-200 bg-[linear-gradient(145deg,#ffffff_0%,#f8fafc_100%)] p-7 shadow-[0_24px_70px_rgba(15,23,42,0.075)] sm:p-10 lg:p-12">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1 text-[#fd3661]" aria-hidden="true">{Array.from({ length: 5 }).map((_, starIndex) => <Star key={starIndex} className="h-4 w-4 fill-current" />)}</div>
                  <Quote className="h-9 w-9 text-slate-200" />
                </div>
                <blockquote className="mt-8 min-h-28 max-w-4xl text-xl font-medium leading-relaxed tracking-[-0.02em] text-slate-800 sm:text-2xl">“{review.text}”</blockquote>
                <footer className="mt-9 border-t border-slate-200 pt-6">
                  <strong className="block text-base font-semibold text-slate-950">{review.name}</strong>
                  <span className="mt-1 block text-xs uppercase tracking-[0.14em] text-slate-400">Avaliação publicada no Google</span>
                </footer>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-center gap-2" aria-label="Indicadores do carrossel">
          {reviews.map((review, index) => (
            <button key={review.name} type="button" onClick={() => scrollToReview(index)} className={`h-2 rounded-full transition-all ${currentIndex === index ? 'w-8 bg-[#fd3661]' : 'w-2 bg-slate-200 hover:bg-slate-300'}`} aria-label={`Ir para o depoimento de ${review.name}`} aria-current={currentIndex === index ? 'true' : undefined} />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link to="/provas-comerciais" className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition-all hover:border-slate-950 hover:shadow-lg">Como validamos evidências e depoimentos <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  );
}
