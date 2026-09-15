/** One-shot section choreography. Content remains readable without this enhancement. */
export function initializeLegalPageMotion(root: HTMLElement) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const small = window.matchMedia('(max-width: 767px)');
  const animations = new Set<Animation>();
  const targets: HTMLElement[] = [];
  const meta = new Map<Element, { section: number; order: number }>();
  const sections = Array.from(root.children).filter((node): node is HTMLElement => node instanceof HTMLElement && node.tagName === 'SECTION');
  sections.slice(1).forEach((section, sectionIndex) => {
    // Animate independent surfaces and headings, never a sticky container.
    const candidates = Array.from(section.querySelectorAll<HTMLElement>('h2, div.rounded-2xl, div.rounded-3xl, button[aria-expanded]'));
    const selected = candidates.filter(node => !candidates.some(parent => parent !== node && parent.contains(node)));
    selected.forEach((node, order) => {
      node.classList.add('legal-motion-target');
      meta.set(node, { section: sectionIndex, order });
      targets.push(node);
    });
  });
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      const node = entry.target as HTMLElement;
      if (reduced.matches || document.hidden || typeof node.animate !== 'function') continue;
      const { section, order } = meta.get(node)!;
      const isHeading = node.tagName === 'H2';
      const distance = small.matches ? 10 : isHeading ? 18 : 24;
      const x = !small.matches && isHeading ? (section % 2 ? 10 : -10) : 0;
      const animation = node.animate([
        { opacity: .25, transform: `translate3d(${x}px, ${distance}px, 0)` },
        { opacity: 1, transform: 'translate3d(0,0,0)' },
      ], { duration: small.matches ? 480 : 800, delay: small.matches ? 0 : (order % 3) * 65, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
      animations.add(animation);
      animation.onfinish = () => { animations.delete(animation); animation.cancel(); };
      animation.oncancel = () => animations.delete(animation);
    }
  }, { rootMargin: '0px 0px -4% 0px', threshold: 0.08 });
  targets.forEach(node => observer.observe(node));
  const stop = () => { for (const animation of animations) animation.cancel(); animations.clear(); };
  const preference = () => { if (reduced.matches) stop(); };
  const visibility = () => { if (document.hidden) stop(); };
  reduced.addEventListener('change', preference);
  document.addEventListener('visibilitychange', visibility);
  return () => {
    observer.disconnect(); stop();
    reduced.removeEventListener('change', preference);
    document.removeEventListener('visibilitychange', visibility);
    targets.forEach(node => node.classList.remove('legal-motion-target'));
  };
}
