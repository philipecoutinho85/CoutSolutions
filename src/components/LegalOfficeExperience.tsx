import { useEffect, useRef, useState } from 'react';
import '../styles/legal-office-experience.css';

/** Full-bleed cinematic hero backdrop. Content remains in the page's original grid. */
export default function LegalOfficeExperience() {
  const scene = useRef<HTMLDivElement>(null);
  const picture = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [enhanced, setEnhanced] = useState(false);
  const [source, setSource] = useState('');
  useEffect(() => {
    const large = matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setEnhanced(large.matches && !reduce.matches);
    sync(); large.addEventListener('change', sync); reduce.addEventListener('change', sync);
    return () => { large.removeEventListener('change', sync); reduce.removeEventListener('change', sync); };
  }, []);
  useEffect(() => {
    if (!enhanced || !source) return;
    let cancelled = false;
    let cleanup: undefined | (() => void);
    import('../lib/legalOfficeDepth').then(({ initializeLegalOfficeDepth }) => {
      if (!cancelled && scene.current && picture.current && canvas.current) {
        const hero = scene.current.closest('section');
        cleanup = initializeLegalOfficeDepth(scene.current, picture.current, canvas.current, hero || scene.current);
      }
    }).catch(() => {});
    return () => { cancelled = true; cleanup?.(); };
  }, [enhanced, source]);
  return (
    <div ref={scene} className="legal-office">
      <div className="legal-office__entrance">
        <div className="legal-office__stage">
          <picture className="legal-office__picture">
            <source media="(max-width: 1023px)" srcSet="/images/legal-cinema-office-960.webp" />
            <img ref={picture} className="legal-office__image" src="/images/legal-cinema-office-1672.webp"
              width="1672" height="941" onLoad={(event) => setSource(event.currentTarget.currentSrc)}
              alt="" aria-hidden="true" decoding="async" fetchPriority="high" draggable="false" />
          </picture>
          {enhanced && <>
            <img className="legal-office__near" src="/images/legal-cinema-office-1672.webp" width="1672" height="941" alt="" aria-hidden="true" decoding="async" draggable="false" />
            <canvas ref={canvas} className="legal-office__depth" aria-hidden="true" />
          </>}
          <span className="legal-office__glass" aria-hidden="true" />
        </div>
      </div>
      <span className="legal-office__shade" aria-hidden="true" />
    </div>
  );
}
