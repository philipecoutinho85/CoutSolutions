import { initAutomotiveMotion } from './automotiveMotion.js';
import { initEarthGlobe } from './earthGlobe.js';

export function initAstraHome(scope, onContact) {
  if (!scope) return () => {};

  const q = (selector) => scope.querySelector(selector);
  const qa = (selector) => Array.from(scope.querySelectorAll(selector));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(pointer: fine)');
  const mobile = matchMedia('(max-width:760px)');
  const removers = [];
  const observers = [];
  const frames = new Set();
  let destroyed = false;
  let paused = reduced.matches;
  let raf = 0;
  let dirty = true;
  let last = 0;
  let px = 0;
  let py = 0;
  let targetX = 0;
  let targetY = 0;
  let sections = [];
  let heroH = 0;
  let caseTop = 0;
  let caseH = 0;
  let aboutTop = 0;
  let aboutH = 0;
  let vh = innerHeight;
  let maxScroll = 1;

  const hero = q('.hero');
  const scene = q('.portal-scene');
  const caseEl = q('.case');
  const earth = q('.earth-composition');
  const about = q('#sobre');
  const motionButton = q('.motion-button');
  const menu = q('#mobile-menu');
  const menuButton = q('.menu-toggle');
  const header = q('#header');
  const progress = q('.progress');

  if (!hero || !scene || !caseEl || !earth || !about || !motionButton || !menu || !menuButton || !header || !progress) {
    return () => {};
  }

  scope.classList.add('js');

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const on = (target, type, fn, options) => {
    target.addEventListener(type, fn, options);
    removers.push(() => target.removeEventListener(type, fn, options));
  };
  const onMedia = (query, fn) => {
    query.addEventListener('change', fn);
    removers.push(() => query.removeEventListener('change', fn));
  };
  const nextFrame = (fn) => {
    const id = requestAnimationFrame((time) => {
      frames.delete(id);
      fn(time);
    });
    frames.add(id);
    return id;
  };

  // Native horizontal scrolling leaves every original card/link in the HTML.
  // Controls progressively enhance the same track without loading or cloning cases.
  const portfolioTrack = q('#portfolio-track');
  const portfolioControls = q('.real-cases-controls');
  const portfolioPrev = q('.real-cases-prev');
  const portfolioNext = q('.real-cases-next');
  if (portfolioTrack && portfolioControls && portfolioPrev && portfolioNext) {
    function updatePortfolioControls() {
      const end = Math.max(0, portfolioTrack.scrollWidth - portfolioTrack.clientWidth);
      portfolioControls.hidden = end < 2;
      portfolioPrev.setAttribute('aria-disabled', String(portfolioTrack.scrollLeft <= 2));
      portfolioNext.setAttribute('aria-disabled', String(portfolioTrack.scrollLeft >= end - 2));
    }
    function movePortfolio(direction) {
      const cards = portfolioTrack.querySelectorAll('.real-case-card');
      if (cards.length < 2) return;
      const step = cards[1].offsetLeft - cards[0].offsetLeft;
      portfolioTrack.scrollBy({ left: step * direction, behavior: paused || reduced.matches ? 'instant' : 'smooth' });
    }
    on(portfolioPrev, 'click', () => {
      if (portfolioPrev.getAttribute('aria-disabled') !== 'true') movePortfolio(-1);
    });
    on(portfolioNext, 'click', () => {
      if (portfolioNext.getAttribute('aria-disabled') !== 'true') movePortfolio(1);
    });
    on(portfolioTrack, 'scroll', updatePortfolioControls, { passive: true });
    on(window, 'resize', updatePortfolioControls, { passive: true });
    on(portfolioTrack, 'keydown', (event) => {
      if (event.target !== portfolioTrack || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        movePortfolio(event.key === 'ArrowLeft' ? -1 : 1);
      } else if (event.key === 'Home' || event.key === 'End') {
        event.preventDefault();
        portfolioTrack.scrollTo({ left: event.key === 'Home' ? 0 : portfolioTrack.scrollWidth, behavior: 'instant' });
      }
    });
    updatePortfolioControls();
  }

  const portalBackdrop = q('.portal-backdrop');
  const sourceImage = q('.portal-backdrop img');
  const portalPlane = q('.portal-image-plane');
  const portalMap = document.createElement('div');
  portalMap.className = 'portal-map';
  portalMap.setAttribute('aria-hidden', 'true');

  const farPlane = document.createElement('div');
  farPlane.className = 'portal-far';
  if (sourceImage) {
    const farImage = sourceImage.cloneNode();
    farImage.removeAttribute('fetchpriority');
    farPlane.append(farImage);
  }
  portalMap.append(farPlane);

  const svgNS = 'http://www.w3.org/2000/svg';
  const trace = document.createElementNS(svgNS, 'svg');
  trace.setAttribute('class', 'portal-trace');
  trace.setAttribute('viewBox', '0 0 1000 1000');
  trace.setAttribute('preserveAspectRatio', 'none');
  for (const className of ['frame-light', 'light-run']) {
    const line = document.createElementNS(svgNS, 'path');
    line.setAttribute('class', className);
    line.setAttribute('d', 'M595 665 L595 278 L766 246 L766 669');
    line.setAttribute('pathLength', '100');
    trace.append(line);
  }
  portalMap.append(trace);

  // Light follows the photographed doorway and its reflection on the floor.
  const reflectedLight = document.createElementNS(svgNS, 'svg');
  reflectedLight.setAttribute('class', 'portal-reflection');
  reflectedLight.setAttribute('viewBox', '0 0 1000 1000');
  reflectedLight.setAttribute('preserveAspectRatio', 'none');
  for (const [className, path] of [
    ['reflection-left', 'M595 667 L180 1000'],
    ['reflection-right', 'M766 669 L1000 895']
  ]) {
    const line = document.createElementNS(svgNS, 'path');
    line.setAttribute('class', className);
    line.setAttribute('d', path);
    line.setAttribute('pathLength', '100');
    reflectedLight.append(line);
  }
  portalMap.append(reflectedLight);

  const bloom = document.createElement('div');
  bloom.className = 'portal-bloom';
  portalMap.append(bloom);

  const wallLeft = document.createElement('div');
  wallLeft.className = 'portal-wall portal-wall-left';
  wallLeft.innerHTML = '<span>Ideias</span><span>Tecnologia</span><span>Pessoas</span><span>Resultados</span>';
  const wallRight = document.createElement('div');
  wallRight.className = 'portal-wall portal-wall-right';
  wallRight.innerHTML = '<p>Um futuro extraordinário começa com boas escolhas.</p>';
  portalMap.append(wallLeft, wallRight);
  const surfaceLight = document.createElement('div');
  surfaceLight.className = 'portal-surface-light';
  portalMap.append(surfaceLight);
  (portalPlane || portalBackdrop)?.append(portalMap);

  function requestTick() {
    if (!raf && !document.hidden && !destroyed) raf = nextFrame(tick);
  }

  function measure() {
    if (destroyed) return;
    vh = innerHeight;
    heroH = hero.offsetHeight;
    if (portalBackdrop && portalPlane) {
      const width = portalBackdrop.clientWidth;
      const compactRoom = mobile.matches || width / portalBackdrop.clientHeight <= 1.4;
      const planeWidth = compactRoom ? width : Math.max(width, portalBackdrop.clientHeight * 2);
      const left = compactRoom ? 0 : (width - planeWidth) * .72;
      portalBackdrop.style.setProperty('--portal-plane-width', `${planeWidth}px`);
      portalBackdrop.style.setProperty('--portal-plane-left', `${left}px`);
      // Keep the existing right-hand inscription on the visible portion of its wall.
      const inscriptionSpace = compactRoom ? 110 : 180;
      const inscriptionMargin = compactRoom ? 22 : 36;
      const wallLeft = Math.min(planeWidth * .855, width - left - inscriptionSpace);
      portalBackdrop.style.setProperty('--portal-wall-right', `${wallLeft / planeWidth * 100}%`);
      portalBackdrop.style.setProperty('--portal-wall-width', `${Math.max(compactRoom ? 85 : 128, Math.min(planeWidth * .1, width - left - wallLeft - inscriptionMargin))}px`);
    }
    caseTop = caseEl.offsetTop;
    caseH = caseEl.offsetHeight;
    aboutTop = about.offsetTop;
    aboutH = about.offsetHeight;
    maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    sections = qa('main section[id]').map((element) => ({ id: element.id, top: element.offsetTop }));
    dirty = true;
    requestTick();
  }

  function setMotion() {
    if (reduced.matches) paused = true;
    if (paused) { px = 0; py = 0; }
    motionButton.disabled = reduced.matches;
    scope.classList.toggle('no-motion', paused);
    motionButton.setAttribute('aria-pressed', String(paused));
    motionButton.setAttribute('aria-label', reduced.matches
      ? 'Animações desativadas pela preferência do sistema'
      : paused ? 'Ativar animações' : 'Pausar animações');
    const icon = q('.state-icon');
    const text = q('.state-text');
    if (icon) icon.textContent = paused ? '▷' : 'Ⅱ';
    if (text) text.textContent = reduced.matches ? 'Movimento reduzido' : paused ? 'Ativar movimento' : 'Pausar movimento';
    targetX = 0;
    targetY = 0;
    dirty = true;
    requestTick();
    earthMotion.sync();
    automotiveMotion.sync();
  }

  function tick(time) {
    raf = 0;
    if (destroyed) return;
    const delta = last ? Math.min(50, time - last) : 16;
    last = time;
    const k = 1 - Math.pow(.88, delta / 16);
    px += (targetX - px) * k;
    py += (targetY - py) * k;
    const y = scrollY;
    const smoothMoving = Math.abs(targetX - px) + Math.abs(targetY - py) > .008;
    const heroVisible = y < heroH;
    const caseVisible = y + vh > caseTop && y < caseTop + caseH;

    if (dirty || smoothMoving) {
      progress.style.transform = `scaleX(${clamp(y / maxScroll, 0, 1)})`;
      header.classList.toggle('scrolled', y > 35);
      let current = 'inicio';
      for (const section of sections) {
        if (y + vh * .35 >= section.top) current = section.id;
      }
      qa('.desktop-nav a,.chapter-rail a').forEach((anchor) => {
        if (anchor.hash === `#${current}`) anchor.setAttribute('aria-current', 'location');
        else anchor.removeAttribute('aria-current');
      });

      const motion = paused ? 0 : (mobile.matches ? .3 : 1);
      const hx = px * motion;
      const hy = py * motion;

      if (heroVisible || paused) {
        const approach = clamp(y / Math.max(heroH, 1), 0, 1);
        scene.style.setProperty('--portal-scale', (paused ? 1 : 1.025 + approach * .035 * motion).toFixed(4));
        scene.style.setProperty('--portal-light-x', `${(69 + hx * 4).toFixed(2)}%`);
        scene.style.setProperty('--farx', `${(hx * 3).toFixed(2)}px`);
        scene.style.setProperty('--fary', `${(-hy * 1.5).toFixed(2)}px`);
        scene.style.setProperty('--edgex', `${(hx * 1.2).toFixed(2)}px`);
        scene.style.setProperty('--edgey', `${(hy * .7).toFixed(2)}px`);
        scene.style.setProperty('--bgx', `${(-hx * 11).toFixed(2)}px`);
        scene.style.setProperty('--bgy', `${(-hy * 5).toFixed(2)}px`);
        scene.style.setProperty('--airx', `${(-hx * 15).toFixed(2)}px`);
        scene.style.setProperty('--airy', `${(-hy * 9).toFixed(2)}px`);
        scene.style.setProperty('--lx', `${(hx * 22).toFixed(2)}px`);
        scene.style.setProperty('--frontx', `${(-hx * 25).toFixed(2)}px`);
        scene.style.setProperty('--fronty', `${(-hy * 14).toFixed(2)}px`);
        scene.style.setProperty('--framex', `${(-hx * 11).toFixed(2)}px`);
        scene.style.setProperty('--framey', `${(-hy * 7).toFixed(2)}px`);
        scene.style.setProperty('--ry', `${(hx * .8).toFixed(2)}deg`);
      }

      if (caseVisible || paused) {
        const c = clamp((y - caseTop + vh * .4) / (caseH * .75), 0, 1) * motion;
        caseEl.style.setProperty('--carx', `${((c - .3) * -70 * motion).toFixed(2)}px`);
        caseEl.style.setProperty('--cary', `${(-c * 8).toFixed(2)}px`);
        caseEl.style.setProperty('--carscale', (1.04 + c * .045).toFixed(4));
        caseEl.style.setProperty('--sweepx', `${((c - .5) * 170).toFixed(2)}px`);
        caseEl.style.setProperty('--casecopy', `${(-c * 18).toFixed(2)}px`);
      }

      dirty = false;
    }

    if (smoothMoving && !paused && heroVisible) requestTick();
  }

  on(window, 'scroll', () => { dirty = true; requestTick(); }, { passive: true });
  on(window, 'resize', measure, { passive: true });
  on(hero, 'pointermove', (event) => {
    if (!fine.matches || mobile.matches || paused) return;
    const bounds = hero.getBoundingClientRect();
    targetX = clamp(((event.clientX - bounds.left) / bounds.width - .5) * 2, -1, 1);
    targetY = clamp(((event.clientY - bounds.top) / bounds.height - .5) * 2, -1, 1);
    requestTick();
  }, { passive: true });
  on(hero, 'pointerleave', () => {
    targetX = 0;
    targetY = 0;
    requestTick();
  }, { passive: true });
  on(motionButton, 'click', () => {
    paused = !paused;
    targetX = 0;
    targetY = 0;
    setMotion();
  });
  onMedia(reduced, (event) => {
    paused = event.matches;
    setMotion();
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: .08 });
  observers.push(revealObserver);
  qa('.reveal').forEach((element) => revealObserver.observe(element));

  const ambientObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.target.classList.toggle('tab-hidden', !entry.isIntersecting));
  }, { rootMargin: '80px' });
  observers.push(ambientObserver);
  qa('.motion-section').forEach((element) => ambientObserver.observe(element));

  function closeMenu(returnFocus = false) {
    menu.classList.remove('open');
    menu.inert = true;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Abrir menu');
    document.body.style.overflow = '';
    if (returnFocus) menuButton.focus();
  }

  on(menuButton, 'click', () => {
    if (menu.classList.contains('open')) {
      closeMenu(true);
      return;
    }
    menu.classList.add('open');
    menu.inert = false;
    menuButton.setAttribute('aria-expanded', 'true');
    menuButton.setAttribute('aria-label', 'Fechar menu');
    document.body.style.overflow = 'hidden';
    menu.querySelector('a')?.focus();
  });

  menu.querySelectorAll('a').forEach((anchor) => {
    on(anchor, 'click', () => {
      closeMenu();
      if (anchor.dataset.contact != null) return;
      const destination = q(anchor.hash);
      if (destination) {
        destination.setAttribute('tabindex', '-1');
        destination.focus({ preventScroll: true });
      }
    });
  });

  on(document, 'keydown', (event) => {
    if (!menu.classList.contains('open')) return;
    if (event.key === 'Escape') {
      closeMenu(true);
      return;
    }
    if (event.key === 'Tab') {
      const all = [menuButton, ...menu.querySelectorAll('a')];
      const index = all.indexOf(document.activeElement);
      if ((event.shiftKey && index <= 0) || (!event.shiftKey && index === all.length - 1)) {
        event.preventDefault();
        all[event.shiftKey ? all.length - 1 : 0].focus();
      }
    }
  });
  onMedia(mobile, (event) => {
    if (!event.matches) closeMenu();
    targetX = 0; targetY = 0; px = 0; py = 0;
    measure();
  });
  onMedia(fine, () => { targetX = 0; targetY = 0; dirty = true; requestTick(); });

  // Manual slideshow: keep content and links in the initial HTML.
  const deck = q('#solucoes .cs-deck');
  const serviceTabs = qa('#solucoes .cs-deck-tab');
  const servicePanels = qa('#solucoes .cs-deck-slide');
  const serviceCurrent = q('#solucoes .cs-deck-current');
  const servicePrev = q('#solucoes .cs-deck-prev');
  const serviceNext = q('#solucoes .cs-deck-next');
  let activeService = 0;
  function selectService(index, focus = false) {
    if (!deck || !serviceTabs.length || serviceTabs.length !== servicePanels.length) return;
    activeService = (index + serviceTabs.length) % serviceTabs.length;
    deck.dataset.active = String(activeService);
    serviceTabs.forEach((tab, tabIndex) => {
      tab.setAttribute('aria-selected', String(tabIndex === activeService));
      tab.tabIndex = tabIndex === activeService ? 0 : -1;
      servicePanels[tabIndex].hidden = tabIndex !== activeService;
    });
    if (serviceCurrent) serviceCurrent.textContent = String(activeService + 1).padStart(2, '0') + ' / ' + String(serviceTabs.length).padStart(2, '0');
    if (focus) serviceTabs[activeService]?.focus();
    measure();
  }
  serviceTabs.forEach((tab, index) => {
    on(tab, 'click', () => selectService(index));
    on(tab, 'keydown', (event) => {
      let next = index;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = index + 1;
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = index - 1;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = serviceTabs.length - 1;
      else return;
      event.preventDefault();
      selectService(next, true);
    });
  });
  // Delivery icons are genuine, keyboard-operable controls, not decorative hover targets.
  // Reuse the existing indexable descriptions; do not introduce duplicate static copy.
  servicePanels.forEach((panel) => {
    const list = panel.querySelector('.cs-slide-deliverables');
    const descriptions = Array.from(panel.querySelectorAll('.cs-details-list li p'));
    const items = Array.from(list?.children || []);
    if (!list || items.length !== descriptions.length) return;
    const detail = document.createElement('div');
    detail.className = 'cs-delivery-preview';
    detail.id = panel.id + '-delivery-preview';
    detail.setAttribute('role', 'status');
    detail.setAttribute('aria-live', 'polite');
    detail.hidden = true;
    list.after(detail);
    const buttons = items.map((item, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'cs-delivery-button';
      button.setAttribute('aria-pressed', 'false');
      button.setAttribute('aria-controls', detail.id);
      while (item.firstChild) button.append(item.firstChild);
      item.append(button);
      on(button, 'click', () => {
        const open = button.getAttribute('aria-pressed') !== 'true';
        buttons.forEach((b) => b.setAttribute('aria-pressed', 'false'));
        button.setAttribute('aria-pressed', String(open));
        detail.hidden = !open;
        detail.textContent = open ? descriptions[index].textContent.trim() : '';
        measure();
      });
      return button;
    });
    // Restore the original markup for React effect cleanup/reinitialization.
    removers.push(() => {
      buttons.forEach((button) => button.replaceWith(...button.childNodes));
      detail.remove();
    });
  });
  if (servicePrev) on(servicePrev, 'click', () => selectService(activeService - 1));
  if (serviceNext) on(serviceNext, 'click', () => selectService(activeService + 1));
  if (deck && serviceTabs.length === servicePanels.length) selectService(0);

  let opener = null;
  qa('[data-dialog]').forEach((button) => {
    on(button, 'click', () => {
      opener = button;
      const dialog = q(`#${button.dataset.dialog}`);
      if (dialog && typeof dialog.showModal === 'function') {
        dialog.showModal();
        document.body.style.overflow = 'hidden';
      }
    });
  });
  qa('dialog').forEach((dialog) => {
    const closeButton = dialog.querySelector('.dialog-close');
    if (closeButton) on(closeButton, 'click', () => dialog.close());
    on(dialog, 'click', (event) => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
    on(dialog, 'close', () => {
      document.body.style.overflow = '';
      opener?.focus();
    });
    const contactButton = dialog.querySelector('[data-close-contact]');
    if (contactButton) on(contactButton, 'click', () => {
      dialog.close();
      onContact?.();
    });
  });

  qa('[data-contact]').forEach((anchor) => {
    on(anchor, 'click', (event) => {
      event.preventDefault();
      closeMenu();
      onContact?.();
    });
  });

  qa('.magnetic').forEach((element) => {
    on(element, 'pointermove', (event) => {
      if (paused || !fine.matches || mobile.matches) return;
      const bounds = element.getBoundingClientRect();
      element.style.transform = `translate(${(event.clientX - bounds.left - bounds.width / 2) * .06}px,${(event.clientY - bounds.top - bounds.height / 2) * .08}px)`;
    });
    on(element, 'pointerleave', () => { element.style.transform = ''; });
  });

  const automotiveMotion = initAutomotiveMotion(caseEl, () => paused || reduced.matches);
  const earthMotion = initEarthGlobe(earth, () => paused || reduced.matches);

  on(document, 'visibilitychange', () => {
    scope.classList.toggle('tab-hidden', document.hidden);
    if (document.hidden && raf) {
      cancelAnimationFrame(raf);
      frames.delete(raf);
      raf = 0;
    } else {
      last = 0;
      dirty = true;
      requestTick();
    }
    earthMotion.sync();
    automotiveMotion.sync();
  });

  setMotion();
  measure();
  on(window, 'load', measure, { once: true });
  document.fonts?.ready.then(() => { if (!destroyed) measure(); });

  return () => {
    destroyed = true;
    if (raf) cancelAnimationFrame(raf);
    earthMotion.destroy();
    automotiveMotion.destroy();
    frames.forEach((id) => cancelAnimationFrame(id));
    frames.clear();
    observers.forEach((observer) => observer.disconnect());
    removers.splice(0).forEach((remove) => remove());
    portalMap.remove();
    qa('dialog[open]').forEach((dialog) => dialog.close());
    document.body.style.overflow = '';
    scope.classList.remove('js', 'no-motion', 'tab-hidden');
  };
}
