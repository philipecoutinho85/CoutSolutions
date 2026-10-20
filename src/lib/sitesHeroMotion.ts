/** One entrance and a light reflection; the artwork stays fixed after entering. */
export function initializeSitesHeroMotion(artwork: HTMLDivElement) {
  const hero = artwork.closest<HTMLElement>('.mn-hero');
  const cinema = artwork.querySelector<HTMLElement>('.sites-hero-cinema');
  const image = artwork.querySelector('img');
  if (!hero || !cinema || !image) {
    return { setPaused: (_paused: boolean) => {}, dispose: () => {} };
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = window.matchMedia('(max-width: 1000px)');
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  const saveData = connection?.saveData === true;
  const rect = hero.getBoundingClientRect();
  let visible = rect.bottom > 0 && rect.top < window.innerHeight;
  let paused = false;
  let disposed = false;
  let ready = image.complete && image.naturalWidth > 0;
  let entered = false;
  let entrance: Animation | null = null;
  const allowed = () => !reduced.matches && !saveData;
  const running = () => !disposed && ready && visible && !document.hidden && !paused && allowed();

  const startEntrance = () => {
    if (entered || !running()) return;
    entered = true;
    if (typeof cinema.animate !== 'function') return;
    entrance = cinema.animate([
      { opacity: .78, transform: `translate3d(${mobile.matches ? 0 : 36}px, ${mobile.matches ? 12 : 22}px, 0) scale(${mobile.matches ? .98 : .95})` },
      { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
    ], { duration: mobile.matches ? 1100 : 1900, easing: 'cubic-bezier(.16,1,.3,1)' });
    entrance.onfinish = () => { entrance = null; };
  };
  const synchronize = () => {
    if (disposed) return;
    artwork.dataset.ready = String(ready);
    artwork.dataset.motion = !allowed() ? 'reduced' : running() ? 'running' : 'paused';
    if (!allowed()) {
      entrance?.cancel();
      entrance = null;
      entered = true;
    }
    if (running()) {
      if (entrance?.playState === 'paused') entrance.play();
      startEntrance();
    } else if (entrance?.playState === 'running') entrance.pause();
  };
  const onLoad = () => { ready = image.naturalWidth > 0; synchronize(); };
  const observer = typeof IntersectionObserver === 'function' ? new IntersectionObserver(entries => {
    visible = entries.some(entry => entry.isIntersecting);
    synchronize();
  }, { threshold: 0 }) : null;

  observer?.observe(hero);
  image.addEventListener('load', onLoad);
  document.addEventListener('visibilitychange', synchronize);
  reduced.addEventListener('change', synchronize);
  synchronize();

  return {
    setPaused(value: boolean) { paused = value; synchronize(); },
    dispose() {
      disposed = true;
      observer?.disconnect();
      entrance?.cancel();
      image.removeEventListener('load', onLoad);
      document.removeEventListener('visibilitychange', synchronize);
      reduced.removeEventListener('change', synchronize);
      delete artwork.dataset.ready;
      delete artwork.dataset.motion;
    },
  };
}
