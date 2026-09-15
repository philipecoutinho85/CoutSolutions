import { useEffect, useRef, useState } from 'react';
import '../styles/legal-office-experience.css';

/** Editorial photograph: one entrance, then pointer-driven light and depth. */
export default function LegalOfficeExperience() {
  const scene = useRef<HTMLDivElement>(null);
  const reduced = useRef(false);
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const large = window.matchMedia('(min-width: 1024px)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setDesktop(large.matches);
      reduced.current = reduce.matches;
      if (reduce.matches) {
        scene.current?.style.setProperty('--legal-x', '0px');
        scene.current?.style.setProperty('--legal-y', '0px');
      }
    };
    sync();
    large.addEventListener('change', sync);
    reduce.addEventListener('change', sync);
    return () => { large.removeEventListener('change', sync); reduce.removeEventListener('change', sync); };
  }, []);
  return (
    <div ref={scene} className="relative hidden min-h-[620px] lg:block legal-office"
      onPointerMove={(event) => {
        if (reduced.current || event.pointerType !== 'mouse') return;
        const bounds = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty('--legal-x', `${((event.clientX - bounds.left) / bounds.width - 0.5) * 7}px`);
        event.currentTarget.style.setProperty('--legal-y', `${((event.clientY - bounds.top) / bounds.height - 0.5) * 4}px`);
      }}
      onPointerLeave={(event) => {
        event.currentTarget.style.setProperty('--legal-x', '0px');
        event.currentTarget.style.setProperty('--legal-y', '0px');
      }}>
      {desktop && <div className="legal-office__blend">
        <div className="legal-office__entrance">
          <div className="legal-office__parallax">
            <img className="legal-office__image" src="/images/legal-partner-office-1024.webp"
              srcSet="/images/legal-partner-office-640.webp 640w, /images/legal-partner-office-1024.webp 1024w"
              sizes="(min-width: 1440px) 560px, 44vw" width="1024" height="1536"
              alt="" aria-hidden="true" decoding="async" fetchPriority="high" draggable="false" />
            <span className="legal-office__light" aria-hidden="true" />
          </div>
        </div>
      </div>}
    </div>
  );
}
