import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function ImmersiveHero() {
  const location = useLocation();
  const sceneRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const scene = sceneRef.current;
    const hero = scene?.parentElement;
    if (!scene || !hero) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(pointer: fine) and (min-width: 761px)');
    let frame = 0;
    let x = 0;
    let y = 0;
    const reset = () => {
      cancelAnimationFrame(frame);
      scene.style.removeProperty('--portal-x');
      scene.style.removeProperty('--portal-y');
    };
    const move = (event: PointerEvent) => {
      if (paused || reduced.matches || !finePointer.matches) return;
      const bounds = hero.getBoundingClientRect();
      x = ((event.clientX - bounds.left) / bounds.width - .5) * 14;
      y = ((event.clientY - bounds.top) / bounds.height - .5) * 6;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        scene.style.setProperty('--portal-x', `${x}px`);
        scene.style.setProperty('--portal-y', `${y}px`);
      });
    };
    const visibility = new IntersectionObserver(([entry]) => {
      hero.classList.toggle('portal-out-of-view', !entry.isIntersecting);
    });
    visibility.observe(hero);
    const onVisibility = () => hero.classList.toggle('portal-tab-hidden', document.hidden);
    onVisibility();
    hero.addEventListener('pointermove', move, { passive: true });
    hero.addEventListener('pointerleave', reset);
    reduced.addEventListener('change', reset);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      reset();
      visibility.disconnect();
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', reset);
      reduced.removeEventListener('change', reset);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [paused]);

  return (
    <section id="home" aria-labelledby="immersive-hero-title" className={`immersive-hero${paused ? ' portal-paused' : ''}`}>
      <div className="immersive-portal" ref={sceneRef} aria-hidden="true">
        <img src="/images/portal-coutsolutions.webp" alt="" width="1774" height="887" fetchPriority="high" />
        <div className="immersive-portal-far"><img src="/images/portal-coutsolutions.webp" alt="" width="1774" height="887" /></div>
        <div className="immersive-portal-bloom" />
        <svg className="immersive-portal-trace" viewBox="0 0 1000 1000" preserveAspectRatio="none">
          <path d="M595 665 L595 278 L766 246 L766 669" pathLength="100" />
          <path className="immersive-light-run" d="M595 665 L595 278 L766 246 L766 669" pathLength="100" />
        </svg>
        <div className="immersive-wall immersive-wall-left"><span>Ideias</span><span>Tecnologia</span><span>Pessoas</span><span>Resultados</span></div>
        <div className="immersive-wall immersive-wall-right"><p>Um futuro extraordinário começa com boas escolhas.</p></div>
      </div>
      <div className="immersive-shade" aria-hidden="true" />
      <div className="immersive-copy">
        <p className="immersive-eyebrow">Tecnologia. Estratégia. Resultados.</p>
        <h1 id="immersive-hero-title"><span>Experiências</span><span>digitais com</span><span>autoridade.</span></h1>
        <p className="immersive-description">Transformamos negócios com estratégia,<br />tecnologia e criatividade.</p>
        <Link to={{ pathname: '/', search: location.search, hash: '#contact' }} className="immersive-cta">Falar com um especialista <ArrowRight size={20} aria-hidden="true" /></Link>
      </div>
      <div className="immersive-hero-footer">
        <Link to={{ pathname: '/', search: location.search, hash: '#services' }} className="immersive-scroll"><i aria-hidden="true" />Role para explorar</Link>
        <button type="button" className="immersive-motion" aria-pressed={paused} onClick={() => setPaused(!paused)}>
          {paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
          {paused ? 'Retomar animação' : 'Pausar animação'}
        </button>
      </div>
    </section>
  );
}
