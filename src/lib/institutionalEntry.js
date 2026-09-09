// Only the existing institutional entry is wired. No presentation assets or
// animation code are fetched by the homepage.
export function initInstitutionalEntry(scope) {
  const entry = scope.querySelector('[data-institutional-entry]');
  if (!entry) return () => {};
  const key = 'cout-institutional-return';
  const remember = () => {
    try {
      sessionStorage.setItem(key, JSON.stringify({ path: location.pathname + location.search + location.hash, y: scrollY, time: Date.now() }));
    } catch { /* Native browser restoration is still available. */ }
  };
  let restoreFrame = 0;
  const restore = () => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(key) || 'null');
      if (!saved || Date.now() - saved.time > 3600000 || location.pathname !== '/') return;
      sessionStorage.removeItem(key);
      restoreFrame = requestAnimationFrame(() => {
        entry.focus({ preventScroll: true });
        window.scrollTo({ top: Number.isFinite(saved.y) ? saved.y : 0, behavior: 'instant' });
      });
    } catch { /* Do not interrupt homepage startup. */ }
  };
  entry.addEventListener('click', remember);
  window.addEventListener('pageshow', restore);
  restore();
  return () => {
    cancelAnimationFrame(restoreFrame);
    entry.removeEventListener('click', remember);
    window.removeEventListener('pageshow', restore);
  };
}
