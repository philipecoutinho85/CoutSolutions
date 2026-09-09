// Small camera offsets respond to a mouse without moving the car independently
// from its photographed reflection. Touch scrolling remains native.
export function initAutomotiveMotion(section, isPaused) {
  const stage = section?.querySelector('.case-stage');
  if (!stage) return { sync() {}, destroy() {} };
  const pointer = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 761px)');
  let disposed = false;
  let visible = false;
  let frame = 0;
  let last = 0;
  let x = 0;
  let y = 0;
  let targetX = 0;
  let targetY = 0;
  const allowed = () => !disposed && visible && !document.hidden && !isPaused() && pointer.matches;
  const clamp = value => Math.min(1, Math.max(-1, value));
  function paint() {
    stage.style.setProperty('--auto-x', `${(x * -12).toFixed(2)}px`);
    stage.style.setProperty('--auto-y', `${(y * -6).toFixed(2)}px`);
    stage.style.setProperty('--auto-near-x', `${(x * 22).toFixed(2)}px`);
  }
  function stop() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
  }
  function tick(now) {
    frame = 0;
    if (!allowed()) return;
    const dt = last ? Math.min(50, now - last) : 16;
    last = now;
    const ease = 1 - Math.exp(-dt / 110);
    x += (targetX - x) * ease;
    y += (targetY - y) * ease;
    paint();
    if (Math.abs(x - targetX) + Math.abs(y - targetY) > .001) frame = requestAnimationFrame(tick);
    else last = 0;
  }
  function sync() {
    if (disposed) return;
    if (!allowed()) {
      stop();
      targetX = targetY = x = y = 0;
      paint();
    } else if (!frame && Math.abs(x - targetX) + Math.abs(y - targetY) > .001) {
      frame = requestAnimationFrame(tick);
    }
  }
  function move(event) {
    if (!allowed()) return;
    const bounds = stage.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    targetX = clamp((event.clientX - bounds.left) / bounds.width * 2 - 1);
    targetY = clamp((event.clientY - bounds.top) / bounds.height * 2 - 1);
    sync();
  }
  function leave() { targetX = targetY = 0; sync(); }
  const observer = new IntersectionObserver(entries => {
    if (disposed) return;
    visible = entries[0]?.isIntersecting ?? false;
    sync();
  }, { threshold: 0 });
  observer.observe(stage);
  stage.addEventListener('pointermove', move, { passive: true });
  stage.addEventListener('pointerleave', leave, { passive: true });
  pointer.addEventListener('change', sync);
  return {
    sync,
    destroy() {
      disposed = true;
      stop();
      observer.disconnect();
      stage.removeEventListener('pointermove', move);
      stage.removeEventListener('pointerleave', leave);
      pointer.removeEventListener('change', sync);
      ['--auto-x', '--auto-y', '--auto-near-x'].forEach(name => stage.style.removeProperty(name));
    },
  };
}
