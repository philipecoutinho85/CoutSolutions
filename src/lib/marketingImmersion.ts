import '../styles/marketing-immersion.css';

/** Adds lighting and depth without inserting nodes or changing page content. */
export function initializeMarketingImmersion(root: HTMLElement) {
  const sections = Array.from(root.querySelectorAll<HTMLElement>(':scope > section'));
  const links = Array.from(root.querySelectorAll<HTMLAnchorElement>('.mn-chapter-rail a'));
  const previousCurrent = links.map(link => link.getAttribute('aria-current'));
  const media = window.matchMedia('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine) and (min-width: 1001px)');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let disposed = false;
  let dirty = true;
  let active: HTMLElement | null = null;
  let surface: HTMLElement | null = null;
  let pointed: HTMLElement | null = null;
  let pointer: { x: number; y: number } | null = null;
  const resetSurface = () => {
    if (!surface) return;
    surface.classList.remove('mn-immersion-surface');
    ['--mi-x', '--mi-y', '--mi-rx', '--mi-ry'].forEach(key => surface?.style.removeProperty(key));
    surface = null;
  };
  const resetPointed = () => {
    if (!pointed) return;
    pointed.classList.remove('mn-immersion-pointed');
    pointed.style.removeProperty('--mi-x');
    pointed.style.removeProperty('--mi-y');
    pointed = null;
  };
  const resetPointer = () => { pointer = null; resetSurface(); resetPointed(); };
  const paint = () => {
    frame = 0;
    if (disposed || document.hidden) return;
    const height = window.innerHeight;
    // Read all geometry before applying visual state.
    const page = dirty ? root.getBoundingClientRect() : null;
    const rects = dirty ? sections.map(section => ({ section, rect: section.getBoundingClientRect() })) : [];
    const card = pointer && surface ? surface.getBoundingClientRect() : null;
    const chapter = pointer && pointed ? pointed.getBoundingClientRect() : null;
    if (page) {
      root.style.setProperty('--mi-progress', Math.max(0, Math.min(1, -page.top / Math.max(1, page.height - height))).toFixed(4));
      const next = rects.find(({ rect }) => rect.top <= height * .4 && rect.bottom > height * .4)
        ?? rects.find(({ rect }) => rect.bottom > 72 && rect.top < height);
      if (next && next.section !== active) {
        active?.classList.remove('mn-immersion-active');
        active = next.section;
        active.classList.add('mn-immersion-active');
        links.forEach(link => {
          const selected = !!active?.id && link.getAttribute('href') === '#' + active.id;
          link.classList.toggle('mn-immersion-current', selected);
          if (selected) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      }
      dirty = false;
    }
    if (pointer && surface && card?.width && card.height) {
      const x = Math.max(0, Math.min(1, (pointer.x - card.left) / card.width));
      const y = Math.max(0, Math.min(1, (pointer.y - card.top) / card.height));
      surface.style.setProperty('--mi-x', (x * 100).toFixed(2) + '%');
      surface.style.setProperty('--mi-y', (y * 100).toFixed(2) + '%');
      surface.style.setProperty('--mi-rx', ((.5 - y) * 3).toFixed(2) + 'deg');
      surface.style.setProperty('--mi-ry', ((x - .5) * 3).toFixed(2) + 'deg');
    }
    if (pointer && pointed && chapter?.width && chapter.height) {
      pointed.style.setProperty('--mi-x', Math.max(0, Math.min(100, (pointer.x - chapter.left) / chapter.width * 100)).toFixed(2) + '%');
      pointed.style.setProperty('--mi-y', Math.max(0, Math.min(100, (pointer.y - chapter.top) / chapter.height * 100)).toFixed(2) + '%');
    }
  };
  const schedule = () => { if (!disposed && !document.hidden && !frame) frame = window.requestAnimationFrame(paint); };
  const scroll = () => { dirty = true; resetPointer(); schedule(); };
  const move = (event: PointerEvent) => {
    if (!media.matches || event.pointerType !== 'mouse' || !(event.target instanceof Element)) return;
    const nextSurface = event.target.closest<HTMLElement>('.mn-bento-card, .mn-criteria-matrix article');
    if (nextSurface !== surface) {
      resetSurface();
      if (nextSurface && root.contains(nextSurface)) { surface = nextSurface; surface.classList.add('mn-immersion-surface'); }
    }
    const nextSection = event.target.closest<HTMLElement>('section');
    if (nextSection !== pointed) {
      resetPointed();
      if (nextSection && sections.includes(nextSection)) { pointed = nextSection; pointed.classList.add('mn-immersion-pointed'); }
    }
    pointer = { x: event.clientX, y: event.clientY };
    schedule();
  };
  const preferences = () => {
    root.classList.toggle('mn-immersion-interactive', media.matches);
    root.classList.toggle('mn-immersion-lighting', !reduced.matches);
    resetPointer(); dirty = true; schedule();
  };
  const visibility = () => {
    resetPointer();
    if (document.hidden) { window.cancelAnimationFrame(frame); frame = 0; }
    else { dirty = true; schedule(); }
  };
  const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scroll) : null;
  sections.forEach(section => observer?.observe(section));
  root.classList.add('mn-immersion-ready');
  preferences();
  root.addEventListener('pointermove', move, { passive: true });
  root.addEventListener('pointerleave', resetPointer);
  root.addEventListener('focusin', resetPointer);
  window.addEventListener('scroll', scroll, { passive: true });
  window.addEventListener('resize', scroll, { passive: true });
  window.addEventListener('blur', resetPointer);
  media.addEventListener('change', preferences);
  reduced.addEventListener('change', preferences);
  document.addEventListener('visibilitychange', visibility);
  return () => {
    disposed = true;
    window.cancelAnimationFrame(frame);
    observer?.disconnect();
    resetPointer();
    root.removeEventListener('pointermove', move);
    root.removeEventListener('pointerleave', resetPointer);
    root.removeEventListener('focusin', resetPointer);
    window.removeEventListener('scroll', scroll);
    window.removeEventListener('resize', scroll);
    window.removeEventListener('blur', resetPointer);
    media.removeEventListener('change', preferences);
    reduced.removeEventListener('change', preferences);
    document.removeEventListener('visibilitychange', visibility);
    sections.forEach(section => section.classList.remove('mn-immersion-active', 'mn-immersion-pointed'));
    links.forEach((link, index) => {
      link.classList.remove('mn-immersion-current');
      const previous = previousCurrent[index];
      if (previous === null) link.removeAttribute('aria-current');
      else link.setAttribute('aria-current', previous);
    });
    root.classList.remove('mn-immersion-ready', 'mn-immersion-interactive', 'mn-immersion-lighting');
    root.style.removeProperty('--mi-progress');
  };
}
