// This document owns all listeners, styles and animation frames. Nothing is
// imported into the homepage; the globe module is requested only at scene 8.
const scenes = [...document.querySelectorAll('.scene')];
const rail = [...document.querySelectorAll('.rail a')];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const mobile = matchMedia('(max-width: 760px)');
const fine = matchMedia('(pointer: fine)');
const progress = document.querySelector('#progress');
const next = document.querySelector('#next');
const previous = document.querySelector('#previous');
const motionButton = document.querySelector('#motion-toggle');
const count = document.querySelector('#scene-count');
let current = 0, busyUntil = 0, wheelTotal = 0, lastWheel = 0;
let userPaused = false, frame = 0, lastFrame = 0, globe = null, globeLoading = false;
let suspended = false, language = 'pt';
const canvas = document.querySelector('#particles');
const ctx = canvas.getContext('2d');
let particles = [];
const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
const stopped = () => reduced.matches || userPaused || document.hidden || suspended;

function setLanguage(lang) {
  language = lang === 'en' ? 'en' : 'pt';
  document.body.dataset.lang = language;
  document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
  document.querySelectorAll('.pt,.en').forEach(el => {
    el.hidden = !el.classList.contains(language);
  });
  document.querySelectorAll('[data-language]').forEach(button => {
    const active = button.dataset.language === language;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  previous.setAttribute('aria-label', language === 'pt' ? 'Ambiente anterior' : 'Previous scene');
  next.setAttribute('aria-label', language === 'pt' ? 'Próximo ambiente' : 'Next scene');
  document.querySelector('.rail').setAttribute('aria-label', language === 'pt' ? 'Ambientes' : 'Scenes');
  scenes.forEach((scene, i) => scene.setAttribute('aria-label', `${language === 'pt' ? 'Ambiente' : 'Scene'} ${i + 1} / 8`));
  syncMotion();
}

async function ensureGlobe() {
  if (globe || globeLoading || stopped() || current !== 7) return;
  globeLoading = true;
  try {
    const { initEarthGlobe } = await import('./earthGlobe.js');
    globe = initEarthGlobe(document.querySelector('.world'), () => stopped() || current !== 7);
    globe.sync();
  } catch (error) {
    // The supplied satellite image remains fully visible without WebGL.
    console.warn('Institutional globe: image fallback active.', error);
  } finally { globeLoading = false; }
}

function go(index, { focus = false, historyUpdate = true } = {}) {
  const destination = clamp(index, 0, scenes.length - 1);
  const changed = destination !== current;
  if (changed && scenes[current].contains(document.activeElement)) focus = true;
  current = destination;
  scenes.forEach((scene, i) => {
    scene.classList.toggle('current', i === current);
    scene.classList.toggle('before', i < current);
    scene.inert = i !== current;
    scene.setAttribute('aria-hidden', String(i !== current));
    if (i !== current) { scene.style.removeProperty('--pitch'); scene.style.removeProperty('--yaw'); }
  });
  rail.forEach((link, i) => {
    link.classList.toggle('active', i === current);
    if (i === current) link.setAttribute('aria-current', 'step');
    else link.removeAttribute('aria-current');
  });
  count.textContent = `${String(current + 1).padStart(2, '0')} / 08`;
  progress.style.transform = `scaleX(${(current + 1) / scenes.length})`;
  previous.disabled = current === 0;
  next.disabled = current === scenes.length - 1;
  if (changed) scenes[current].scrollTop = 0;
  if (focus) scenes[current].focus({ preventScroll: true });
  if (historyUpdate) history.replaceState(null, '', `#s${current + 1}`);
  busyUntil = performance.now() + (reduced.matches ? 150 : 1100);
  wheelTotal = 0;
  globe?.sync();
  ensureGlobe();
}

function returnToSite(event) {
  event?.preventDefault();
  let entry = null;
  try { entry = JSON.parse(sessionStorage.getItem('cout-institutional-return') || 'null'); } catch { /* Storage may be disabled. */ }
  const sameOriginEntry = entry?.path?.startsWith('/') && !entry.path.startsWith('//')
    && Date.now() - entry.time < 3600000 && location.protocol !== 'file:';
  let referrer = null;
  try { referrer = new URL(document.referrer); } catch { /* Direct entry */ }
  if (sameOriginEntry && referrer?.origin === location.origin && referrer.pathname === '/' && history.length > 1) {
    history.back();
  } else {
    location.assign(location.protocol === 'file:' ? 'https://www.coutsolutions.com.br/#sobre' : '/#sobre');
  }
}

function syncMotion() {
  const off = stopped();
  document.documentElement.classList.toggle('no-motion', reduced.matches || userPaused);
  document.documentElement.classList.toggle('tab-hidden', document.hidden || suspended);
  motionButton.disabled = reduced.matches;
  motionButton.setAttribute('aria-pressed', String(reduced.matches || userPaused));
  const pt = reduced.matches ? 'Movimento reduzido' : userPaused ? 'Ativar movimento' : 'Pausar movimento';
  const en = reduced.matches ? 'Reduced motion' : userPaused ? 'Enable motion' : 'Pause motion';
  motionButton.querySelector('.pt').textContent = pt;
  motionButton.querySelector('.en').textContent = en;
  if (off) {
    cancelAnimationFrame(frame); frame = 0;
    scenes.forEach(scene => { scene.style.removeProperty('--pitch'); scene.style.removeProperty('--yaw'); });
    ctx?.clearRect(0, 0, innerWidth, innerHeight);
  } else if (!frame && ctx) { lastFrame = 0; frame = requestAnimationFrame(draw); }
  globe?.sync();
  ensureGlobe();
}

function resize() {
  if (!ctx) return;
  const dpr = Math.min(devicePixelRatio || 1, mobile.matches ? 1.25 : 1.5);
  canvas.width = Math.round(innerWidth * dpr); canvas.height = Math.round(innerHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  particles = Array.from({ length: mobile.matches ? 12 : 34 }, () => ({
    x: Math.random() * innerWidth, y: Math.random() * innerHeight,
    radius: Math.random() + .2, speed: Math.random() * .09 + .04
  }));
}
function draw(time) {
  frame = 0;
  if (stopped() || !ctx) return;
  if (time - lastFrame >= 32) {
    const delta = lastFrame ? Math.min(time - lastFrame, 70) / 33 : 1;
    lastFrame = time;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.fillStyle = '#d5c0ce';
    particles.forEach(p => {
      p.y -= p.speed * delta;
      if (p.y < 0) p.y = innerHeight;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2); ctx.fill();
    });
  }
  frame = requestAnimationFrame(draw);
}

document.querySelectorAll('[data-language]').forEach(el => el.addEventListener('click', () => setLanguage(el.dataset.language)));
document.querySelectorAll('[data-go]').forEach(el => el.addEventListener('click', () => go(Number(el.dataset.go), { focus: true })));
document.querySelectorAll('a[href^="#s"]').forEach(link => link.addEventListener('click', event => {
  const index = scenes.findIndex(scene => `#${scene.id}` === link.hash);
  if (index >= 0) { event.preventDefault(); go(index, { focus: true }); }
}));
previous.addEventListener('click', () => go(current - 1, { focus: true }));
next.addEventListener('click', () => go(current + 1, { focus: true }));
document.querySelector('.return-site').addEventListener('click', returnToSite);
motionButton.addEventListener('click', () => { userPaused = !userPaused; syncMotion(); });

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') { returnToSite(event); return; }
  if (event.altKey || event.ctrlKey || event.metaKey || event.target.closest('input,textarea,select,[contenteditable]')) return;
  const index = { ArrowRight: current + 1, ArrowLeft: current - 1, PageDown: current + 1, PageUp: current - 1, Home: 0, End: 7 }[event.key];
  if (index !== undefined) { event.preventDefault(); go(index, { focus: true }); }
});
addEventListener('hashchange', () => {
  const found = scenes.findIndex(scene => `#${scene.id}` === location.hash);
  if (found >= 0) go(found, { focus: true, historyUpdate: false });
});

// Preserve natural vertical reading inside long scenes. Wheel advances only
// after the reader reaches the boundary; never cancel zoom or horizontal input.
document.addEventListener('wheel', event => {
  if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
  const scene = scenes[current];
  const direction = Math.sign(event.deltaY);
  const bottom = scene.scrollHeight - scene.clientHeight - scene.scrollTop < 3;
  const top = scene.scrollTop < 3;
  if (!(direction > 0 ? bottom : top)) { wheelTotal = 0; return; }
  const time = performance.now();
  if (time < busyUntil) { lastWheel = time; wheelTotal = 0; return; }
  if (time - lastWheel > 220 || Math.sign(wheelTotal) !== direction) wheelTotal = 0;
  lastWheel = time;
  wheelTotal += event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1);
  if (Math.abs(wheelTotal) > 90) go(current + direction);
}, { passive: true });

let touch = null;
document.addEventListener('touchstart', event => {
  if (event.touches.length !== 1 || event.target.closest('a,button,[role="button"]')) return;
  const point = event.touches[0];
  touch = { x: point.clientX, y: point.clientY };
}, { passive: true });
document.addEventListener('touchend', event => {
  if (!touch) return;
  const point = event.changedTouches[0];
  const dx = point.clientX - touch.x, dy = point.clientY - touch.y;
  touch = null;
  // Horizontal swipes change scenes; vertical gestures keep the native reader.
  if (Math.abs(dx) > 85 && Math.abs(dx) > Math.abs(dy) * 1.6) go(current + (dx < 0 ? 1 : -1));
}, { passive: true });

scenes.forEach(scene => {
  scene.addEventListener('pointermove', event => {
    if (stopped() || mobile.matches || !fine.matches || !scene.classList.contains('current')) return;
    scene.style.setProperty('--yaw', `${(event.clientX / innerWidth - .5) * 4}deg`);
    scene.style.setProperty('--pitch', `${(.5 - event.clientY / innerHeight) * 3}deg`);
  }, { passive: true });
  scene.addEventListener('pointerleave', () => { scene.style.removeProperty('--pitch'); scene.style.removeProperty('--yaw'); });
});

const questions = [...document.querySelectorAll('.card')];
function openQuestion(index) {
  questions.forEach((card, i) => { card.classList.toggle('active', i === index); card.setAttribute('aria-expanded', String(i === index)); });
}
questions.forEach((card, index) => {
  card.tabIndex = 0; card.setAttribute('role', 'button');
  card.querySelector('strong').id = `question-${index}`;
  card.setAttribute('aria-labelledby', `question-${index}`);
  card.querySelectorAll('p').forEach((p, i) => p.id = `answer-${index}-${i}`);
  card.setAttribute('aria-controls', [...card.querySelectorAll('p')].map(p => p.id).join(' '));
  card.addEventListener('click', () => openQuestion(index));
  card.addEventListener('focus', () => openQuestion(index));
  card.addEventListener('pointerenter', () => { if (fine.matches) openQuestion(index); });
  card.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openQuestion(index); }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault(); questions[(index + (event.key === 'ArrowDown' ? 1 : 3)) % 4].focus();
    }
  });
});
openQuestion(0);

const steps = [...document.querySelectorAll('.process-timeline article')];
steps.forEach((step, index) => {
  step.tabIndex = 0; step.setAttribute('role', 'button'); step.style.setProperty('--step', String(index));
  const activate = () => steps.forEach((s, i) => {
    s.classList.toggle('active', index === i); s.setAttribute('aria-pressed', String(index === i));
  });
  step.addEventListener('click', activate); step.addEventListener('focus', activate);
  step.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); activate(); } });
});
steps[0]?.classList.add('active');
document.querySelectorAll('.case').forEach(card => card.tabIndex = 0);

addEventListener('resize', resize, { passive: true });
document.addEventListener('visibilitychange', syncMotion);
reduced.addEventListener('change', syncMotion);
addEventListener('pagehide', () => { suspended = true; syncMotion(); });
addEventListener('pageshow', () => { suspended = false; syncMotion(); });
document.documentElement.classList.add('enhanced');
resize();
setLanguage('pt');
go(Math.max(0, scenes.findIndex(scene => `#${scene.id}` === location.hash)), { historyUpdate: false });
