import { useEffect, useRef } from 'react';
import '../styles/marketing-brand-portal.css';

export default function MarketingBrandPortal() {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const hero = scene?.closest('section');
    if (!scene || !hero) return;
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine) and (min-width: 1001px)');
    let frame = 0;
    let x = 0;
    let y = 0;
    const paint = () => {
      scene.style.setProperty('--portal-x', x.toFixed(2) + 'px');
      scene.style.setProperty('--portal-y', y.toFixed(2) + 'px');
      frame = 0;
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(paint);
    };
    const reset = () => {
      x = 0;
      y = 0;
      schedule();
    };
    const move = (event: PointerEvent) => {
      if (!motion.matches || event.pointerType !== 'mouse') return;
      const bounds = hero.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      x = Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1)) * 7;
      y = Math.max(-1, Math.min(1, (event.clientY - bounds.top) / bounds.height * 2 - 1)) * 5;
      schedule();
    };
    hero.addEventListener('pointermove', move, { passive: true });
    hero.addEventListener('pointerleave', reset);
    window.addEventListener('blur', reset);
    motion.addEventListener('change', reset);
    return () => {
      window.cancelAnimationFrame(frame);
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', reset);
      window.removeEventListener('blur', reset);
      motion.removeEventListener('change', reset);
    };
  }, []);

  return (
    <div className="mn-brand-portal" aria-hidden="true">
      <div className="mn-brand-portal-scene" ref={sceneRef}>
        <picture className="mn-brand-portal-picture">
          <source
            media="(max-width: 1000px)"
            srcSet="/images/marketing-brand-portal-768.webp"
            type="image/webp"
          />
          <img
            className="mn-brand-portal-image"
            src="/images/marketing-brand-portal-1536.webp"
            width={1536}
            height={1024}
            alt=""
            fetchPriority="high"
            loading="eager"
            decoding="async"
            draggable={false}
          />
        </picture>
        <div className="mn-brand-portal-aura" />
        <svg className="mn-brand-portal-light" viewBox="0 0 1536 1024" fill="none" focusable="false">
          <defs>
            <linearGradient id="mn-brand-portal-edge" x1="580" y1="880" x2="1450" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#fd3661" stopOpacity=".15" />
              <stop offset=".48" stopColor="#ff7795" />
              <stop offset=".65" stopColor="#fff1f5" />
              <stop offset="1" stopColor="#fd3661" stopOpacity=".2" />
            </linearGradient>
          </defs>
          <path className="mn-brand-portal-trace mn-brand-portal-trace-front" d="M582 882V112L1144 0" pathLength="100" />
          <path className="mn-brand-portal-trace mn-brand-portal-trace-inner" d="M722 783L715 258L1209 289L1205 747L1446 917" pathLength="100" />
          <path className="mn-brand-portal-trace mn-brand-portal-trace-floor" d="M621 1024L882 682Q887 672 868 669L815 663" pathLength="100" />
        </svg>
        <div className="mn-brand-portal-reflection" />
      </div>
    </div>
  );
}
