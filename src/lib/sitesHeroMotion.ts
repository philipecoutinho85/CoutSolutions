/** Camera movement only: never redraw, filter or replace the source image. */
export function initializeSitesHeroMotion(artwork: HTMLDivElement) {
  const hero = artwork.closest<HTMLElement>('.mn-hero');
  const cinema = artwork.querySelector<HTMLElement>('.sites-hero-cinema');
  const depth = artwork.querySelector<HTMLElement>('.sites-hero-depth');
  const image = artwork.querySelector('img');
  if (!hero || !cinema || !depth || !image) {
    return { setPaused: (_paused: boolean) => {}, dispose: () => {} };
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = window.matchMedia('(min-width: 1001px) and (hover: hover) and (pointer: fine)');
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  const saveData = connection?.saveData === true;
  let paused = false;
  let disposed = false;
  let visible = false;
  let ready = image.complete && image.naturalWidth > 0;
  let entered = false;
  let entrance: Animation | null = null;
  let frame = 0;
  let previousTime = 0;
  let dirty = true;
  let rect = hero.getBoundingClientRect();
  let pointer: { x: number; y: number } | null = null;
  const current = { x: 0, y: 0, scroll: 0 };
  const target = { x: 0, y: 0, scroll: 0 };
  const allowed = () => !reduced.matches && !saveData;
  const running = () => !disposed && ready && visible && !document.hidden && !paused && allowed();
  const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

  const stopFrame = () => {
    window.cancelAnimationFrame(frame);
    frame = 0;
    previousTime = 0;
  };
  const resetDepth = () => {
    pointer = null;
    current.x = current.y = current.scroll = 0;
    target.x = target.y = target.scroll = 0;
    depth.style.removeProperty('transform');
    artwork.style.removeProperty('--sites-light-x');
    artwork.style.removeProperty('--sites-light-y');
  };
  const paint = (time: number) => {
    frame = 0;
    if (!running() || !desktop.matches) return;
    // Geometry is read once per scroll/resize, before any style is written.
    if (dirty) {
      rect = hero.getBoundingClientRect();
      target.scroll = clamp((72 - rect.top) / Math.max(1, rect.height), 0, 1);
      dirty = false;
    }
    target.x = pointer ? clamp((pointer.x - rect.left) / Math.max(1, rect.width) * 2 - 1, -1, 1) : 0;
    target.y = pointer ? clamp((pointer.y - rect.top) / Math.max(1, rect.height) * 2 - 1, -1, 1) : 0;
    const delta = previousTime ? Math.min(time - previousTime, 48) : 16;
    previousTime = time;
    const ease = 1 - Math.exp(-delta / 125);
    current.x += (target.x - current.x) * ease;
    current.y += (target.y - current.y) * ease;
    current.scroll += (target.scroll - current.scroll) * ease;
    depth.style.transform = `perspective(1400px) translate3d(${(current.x * 10).toFixed(2)}px, ${(current.y * 6 + current.scroll * 22).toFixed(2)}px, 0) rotateX(${(-current.y * 1.4).toFixed(3)}deg) rotateY(${(current.x * 2).toFixed(3)}deg)`;
    artwork.style.setProperty('--sites-light-x', `${(current.x * 15).toFixed(2)}px`);
    artwork.style.setProperty('--sites-light-y', `${(current.y * 10).toFixed(2)}px`);
    if (Math.abs(target.x - current.x) + Math.abs(target.y - current.y) + Math.abs(target.scroll - current.scroll) > .002) {
      frame = window.requestAnimationFrame(paint);
    } else previousTime = 0;
  };
  const schedule = () => {
    if (running() && desktop.matches && !frame) frame = window.requestAnimationFrame(paint);
  };
  const startEntrance = () => {
    if (entered || !running()) return;
    entered = true;
    if (typeof cinema.animate !== 'function') return;
    const mobile = !desktop.matches;
    entrance = cinema.animate([
      { opacity: .78, transform: `translate3d(${mobile ? 0 : 36}px, ${mobile ? 12 : 22}px, 0) scale(${mobile ? .98 : .95})` },
      { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
    ], { duration: mobile ? 1100 : 1900, easing: 'cubic-bezier(.16,1,.3,1)' });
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
      resetDepth();
    }
    if (running()) {
      if (entrance?.playState === 'paused') entrance.play();
      startEntrance();
      schedule();
    } else {
      stopFrame();
      if (entrance?.playState === 'running') entrance.pause();
    }
  };
  const onLoad = () => { ready = image.naturalWidth > 0; synchronize(); };
  const onMove = (event: PointerEvent) => {
    if (!running() || !desktop.matches || event.pointerType !== 'mouse') return;
    pointer = { x: event.clientX, y: event.clientY };
    schedule();
  };
  const onLeave = () => { pointer = null; schedule(); };
  const onScroll = () => { dirty = true; pointer = null; schedule(); };
  const onResize = () => { dirty = true; pointer = null; schedule(); };
  const onPreferences = () => {
    stopFrame();
    resetDepth();
    dirty = true;
    synchronize();
  };
  const onVisibility = () => { dirty = true; pointer = null; synchronize(); };
  visible = rect.bottom > 0 && rect.top < window.innerHeight;
  const observer = typeof IntersectionObserver === 'function' ? new IntersectionObserver(entries => {
    visible = entries.some(entry => entry.isIntersecting);
    dirty = true;
    if (!visible) pointer = null;
    synchronize();
  }, { threshold: 0 }) : null;

  observer?.observe(hero);
  image.addEventListener('load', onLoad);
  hero.addEventListener('pointermove', onMove, { passive: true });
  hero.addEventListener('pointerleave', onLeave, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);
  reduced.addEventListener('change', onPreferences);
  desktop.addEventListener('change', onPreferences);
  synchronize();

  return {
    setPaused(value: boolean) { paused = value; synchronize(); },
    dispose() {
      disposed = true;
      stopFrame();
      observer?.disconnect();
      entrance?.cancel();
      image.removeEventListener('load', onLoad);
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      reduced.removeEventListener('change', onPreferences);
      desktop.removeEventListener('change', onPreferences);
      resetDepth();
      delete artwork.dataset.ready;
      delete artwork.dataset.motion;
    },
  };
}
