import '../styles/marketing-section-motion.css';
import { initializeMarketingImmersion } from './marketingImmersion';

/** Enhances existing elements without inserting markup or changing layout. */
export function initializeMarketingSectionMotion() {
  const root = document.querySelector<HTMLElement>('.mn-agency-portal-route');
  if (!root || !('IntersectionObserver' in window)) return () => {};
  const cleanupImmersion = initializeMarketingImmersion(root);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = window.matchMedia('(min-width: 1001px) and (pointer: fine)');
  const animations = new Set<Animation>();
  const seen = new WeakSet<Element>();
  const visible = new Set<HTMLElement>();
  const sections = Array.from(root.querySelectorAll<HTMLElement>(
    ':scope > .mn-diagnostic, :scope > .mn-capabilities, :scope > .mn-system, :scope > .mn-origin, :scope > .mn-final'
  ));
  const revealGroups = [
    '.mn-context .mn-editorial-panel',
    '.mn-diagnostic .mn-track-step',
    '.mn-capabilities .mn-bento-card',
    '.mn-final .mn-final-action',
  ];
  const delays = new Map<HTMLElement, number>();
  revealGroups.forEach((selector) => {
    root.querySelectorAll<HTMLElement>(selector).forEach((element, index) => {
      delays.set(element, Math.min(index, 4) * 70);
    });
  });
  const parallax = [
    { section: root.querySelector<HTMLElement>('.mn-origin'), target: root.querySelector<HTMLElement>('.mn-origin-mark'), distance: 24 },
    { section: root.querySelector<HTMLElement>('.mn-final'), target: root.querySelector<HTMLElement>('.mn-final-light'), distance: -18 },
  ];
  let frame = 0;
  let disposed = false;
  const cancelAnimations = () => {
    animations.forEach((animation) => animation.cancel());
    animations.clear();
  };
  const resetParallax = () => {
    parallax.forEach(({ target }) => target?.style.removeProperty('--mn-scroll-offset'));
  };
  const paint = () => {
    frame = 0;
    if (disposed || reduced.matches || !desktop.matches || document.hidden) return;
    const height = window.innerHeight;
    // Batch geometry reads before style writes.
    const updates = parallax.flatMap(({ section, target, distance }) => {
      if (!section || !target || !visible.has(section)) return [];
      const rect = section.getBoundingClientRect();
      const progress = Math.max(-1, Math.min(1, (height / 2 - rect.top - rect.height / 2) / ((height + rect.height) / 2)));
      return [{ target, offset: progress * distance }];
    });
    updates.forEach(({ target, offset }) => target.style.setProperty('--mn-scroll-offset', offset.toFixed(2) + 'px'));
  };
  const schedule = () => {
    if (disposed || reduced.matches || !desktop.matches || document.hidden || !visible.size) return;
    if (!frame) frame = window.requestAnimationFrame(paint);
  };
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const element = entry.target as HTMLElement;
      revealObserver.unobserve(element);
      if (seen.has(element)) return;
      seen.add(element);
      if (reduced.matches || document.hidden || element.contains(document.activeElement) || typeof element.animate !== 'function') return;
      const animation = element.animate(
        [{ opacity: .72, translate: '0 14px' }, { opacity: 1, translate: '0 0' }],
        { duration: 650, delay: delays.get(element) ?? 0, easing: 'cubic-bezier(.2,.72,.18,1)', fill: 'backwards' }
      );
      animations.add(animation);
      animation.onfinish = () => {
        animations.delete(animation);
        animation.cancel();
      };
    });
  }, { threshold: .12 });
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const section = entry.target as HTMLElement;
      section.classList.toggle('mn-motion-in-view', entry.isIntersecting);
      if (entry.isIntersecting) visible.add(section);
      else visible.delete(section);
    });
    schedule();
  }, { threshold: 0 });
  const syncPreferences = () => {
    root.classList.toggle('mn-motion-enabled', !reduced.matches);
    if (reduced.matches) cancelAnimations();
    resetParallax();
    schedule();
  };
  const syncVisibility = () => {
    root.classList.toggle('mn-motion-paused', document.hidden);
    if (document.hidden) {
      window.cancelAnimationFrame(frame);
      frame = 0;
      cancelAnimations();
    } else schedule();
  };
  // Keyboard focus immediately completes any entrance animation.
  const settleFocus = () => cancelAnimations();
  syncPreferences();
  syncVisibility();
  delays.forEach((_, element) => revealObserver.observe(element));
  sections.forEach((section) => sectionObserver.observe(section));
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  reduced.addEventListener('change', syncPreferences);
  desktop.addEventListener('change', syncPreferences);
  document.addEventListener('visibilitychange', syncVisibility);
  root.addEventListener('focusin', settleFocus);
  return () => {
    disposed = true;
    cleanupImmersion();
    window.cancelAnimationFrame(frame);
    revealObserver.disconnect();
    sectionObserver.disconnect();
    cancelAnimations();
    resetParallax();
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    reduced.removeEventListener('change', syncPreferences);
    desktop.removeEventListener('change', syncPreferences);
    document.removeEventListener('visibilitychange', syncVisibility);
    root.removeEventListener('focusin', settleFocus);
    root.classList.remove('mn-motion-enabled', 'mn-motion-paused');
    sections.forEach((section) => section.classList.remove('mn-motion-in-view'));
  };
}

