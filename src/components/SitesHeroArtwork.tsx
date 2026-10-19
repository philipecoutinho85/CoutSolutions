import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { initializeSitesHeroMotion } from '../lib/sitesHeroMotion';

/** The original artwork stays intact; motion is applied to its surrounding layers. */
export default function SitesHeroArtwork() {
  const artworkRef = useRef<HTMLDivElement>(null);
  const motionRef = useRef<ReturnType<typeof initializeSitesHeroMotion> | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!artworkRef.current) return;
    const motion = initializeSitesHeroMotion(artworkRef.current);
    motionRef.current = motion;
    return () => {
      motion.dispose();
      motionRef.current = null;
    };
  }, []);

  useEffect(() => {
    motionRef.current?.setPaused(paused);
  }, [paused]);

  return (
    <>
      <div className="sites-hero-artwork" ref={artworkRef} aria-hidden="true">
        <div className="sites-hero-cinema">
          <div className="sites-hero-float">
            <div className="sites-hero-depth">
              <img
                src="/images/sites-niteroi-commercial-hero.png"
                width={1536}
                height={1024}
                alt=""
                fetchPriority="high"
                decoding="async"
                draggable={false}
              />
              <div className="sites-hero-light"><i /></div>
            </div>
          </div>
        </div>
      </div>
      <button
        type="button"
        className="sites-hero-motion-toggle"
        aria-label={paused ? 'Retomar animação' : 'Pausar animação'}
        title={paused ? 'Retomar animação' : 'Pausar animação'}
        onClick={() => setPaused(value => !value)}
      >
        {paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
      </button>
    </>
  );
}
