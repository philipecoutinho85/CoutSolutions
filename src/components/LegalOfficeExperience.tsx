import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import '../styles/legal-office-experience.css';

/** Decorative hero only. No media is requested below the existing lg breakpoint. */
export default function LegalOfficeExperience() {
  const scene = useRef<HTMLDivElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const playRequest = useRef(0);
  const [desktop, setDesktop] = useState(false);
  const [visible, setVisible] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [paused, setPaused] = useState(false);
  const [sound, setSound] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const stopSound = () => {
    playRequest.current += 1;
    audio.current?.pause();
    setSound(false);
    setLoading(false);
  };

  useEffect(() => {
    let inView = true;
    const large = window.matchMedia('(min-width: 1024px)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setDesktop(large.matches);
      setReduced(reduce.matches);
      if (!large.matches) stopSound();
    };
    const visibility = () => {
      setVisible(inView && !document.hidden);
      if (document.hidden) stopSound();
    };
    sync();
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      setVisible(inView && !document.hidden);
      if (!entry.isIntersecting) stopSound();
    }, { threshold: 0.1 });
    if (scene.current) observer.observe(scene.current);
    large.addEventListener('change', sync);
    reduce.addEventListener('change', sync);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      playRequest.current += 1;
      audio.current?.pause();
      observer.disconnect();
      large.removeEventListener('change', sync);
      reduce.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);

  async function toggleSound() {
    if (sound || loading) { stopSound(); return; }
    const player = audio.current;
    if (!player) return;
    const request = ++playRequest.current;
    setError(false);
    setLoading(true);
    if (!player.getAttribute('src')) player.src = '/audio/legal-office-footsteps.mp3';
    player.volume = 0.18;
    try {
      await player.play();
      if (request !== playRequest.current) { player.pause(); return; }
      setSound(true);
      setLoading(false);
    } catch {
      if (request !== playRequest.current) return;
      setLoading(false);
      setSound(false);
      setError(true);
    }
  }

  return (
    <div ref={scene} className="relative hidden min-h-[620px] lg:block legal-office"
      data-resting={paused || reduced || !visible}
      onPointerMove={(event) => {
        if (paused || reduced || !visible || event.pointerType !== 'mouse') return;
        const bounds = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty('--legal-x', `${((event.clientX - bounds.left) / bounds.width - 0.5) * 4}px`);
        event.currentTarget.style.setProperty('--legal-y', `${((event.clientY - bounds.top) / bounds.height - 0.5) * 2}px`);
      }}
      onPointerLeave={(event) => {
        event.currentTarget.style.setProperty('--legal-x', '0px');
        event.currentTarget.style.setProperty('--legal-y', '0px');
      }}>
      {desktop && <>
        <div className="legal-office__blend">
          <div className="legal-office__camera">
            <div className="legal-office__parallax">
              <img className="legal-office__image" src="/images/legal-office-1024.webp"
                srcSet="/images/legal-office-640.webp 640w, /images/legal-office-1024.webp 1024w"
                sizes="(min-width: 1440px) 523px, 42vw" width="1024" height="1536"
                alt="" aria-hidden="true" decoding="async" fetchPriority="high" draggable="false" />
              <img className="legal-office__image legal-office__foreground" src="/images/legal-office-1024.webp"
                srcSet="/images/legal-office-640.webp 640w, /images/legal-office-1024.webp 1024w"
                sizes="(min-width: 1440px) 523px, 42vw" width="1024" height="1536"
                alt="" aria-hidden="true" decoding="async" draggable="false" />
              <span className="legal-office__light" aria-hidden="true" />
            </div>
          </div>
        </div>
        <div className="legal-office__controls">
          {!reduced && <button type="button" className="legal-office__control"
            aria-label={paused ? 'Retomar movimento da cena' : 'Pausar movimento da cena'}
            title={paused ? 'Retomar movimento' : 'Pausar movimento'} aria-pressed={paused}
            onClick={() => { setPaused(!paused); if (!paused) stopSound(); }}>
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>}
          <button type="button" className="legal-office__control" aria-pressed={sound}
            aria-label={sound ? 'Desligar som dos passos' : loading ? 'Cancelar carregamento do som' : 'Ativar som dos passos'}
            title={sound ? 'Desligar som dos passos' : 'Ativar som dos passos'} onClick={toggleSound}>
            {sound ? <Volume2 size={17} /> : <VolumeX size={17} />}
          </button>
          <span className="legal-office__status" role="status">{error ? 'Som indisponível. Tente novamente.' : ''}</span>
        </div>
        <audio ref={audio} preload="none" loop onError={() => { stopSound(); setError(true); }} />
      </>}
    </div>
  );
}
