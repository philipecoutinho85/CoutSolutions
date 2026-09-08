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

  const portalBackdrop = q('.portal-backdrop');
  const sourceImage = q('.portal-backdrop img');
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
  portalBackdrop?.append(portalMap);

  function requestTick() {
    if (!raf && !document.hidden && !destroyed) raf = nextFrame(tick);
  }

  function measure() {
    if (destroyed) return;
    vh = innerHeight;
    heroH = hero.offsetHeight;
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
    const earthVisible = y + vh > aboutTop && y < aboutTop + aboutH;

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
        scene.style.setProperty('--farx', `${(-hx * 2).toFixed(2)}px`);
        scene.style.setProperty('--fary', `${(-hy * 1.5).toFixed(2)}px`);
        scene.style.setProperty('--edgex', `${(hx * 1.2).toFixed(2)}px`);
        scene.style.setProperty('--edgey', `${(hy * .7).toFixed(2)}px`);
        scene.style.setProperty('--bgx', `${(-hx * 7).toFixed(2)}px`);
        scene.style.setProperty('--bgy', `${(hy * 3).toFixed(2)}px`);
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

      if (earthVisible || paused) {
        const e = clamp((y - aboutTop + vh) / (aboutH + vh), 0, 1);
        earth.style.setProperty('--earthx', `${((e - .5) * -38 * motion).toFixed(2)}px`);
        earth.style.setProperty('--earthy', `${((e - .5) * -16 * motion).toFixed(2)}px`);
        earth.style.setProperty('--earthrot', `${(-4 + (e - .5) * 5 * motion).toFixed(2)}deg`);
      }
      dirty = false;
    }

    if (smoothMoving && !paused && heroVisible) requestTick();
  }

  on(window, 'scroll', () => { dirty = true; requestTick(); }, { passive: true });
  on(window, 'resize', measure, { passive: true });
  on(hero, 'pointermove', (event) => {
    if (!fine.matches || mobile.matches || paused) return;
    targetX = (event.clientX / innerWidth - .5) * 2;
    targetY = (event.clientY / vh - .5) * 2;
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
  onMedia(mobile, (event) => { if (!event.matches) closeMenu(); });

  const serviceTabs = qa('.service-tab');
  const servicePanels = qa('.service-panel');
  function selectService(index, focus = false) {
    serviceTabs.forEach((tab, tabIndex) => {
      tab.setAttribute('aria-selected', String(tabIndex === index));
      tab.tabIndex = tabIndex === index ? 0 : -1;
      servicePanels[tabIndex].hidden = tabIndex !== index;
    });
    if (focus) serviceTabs[index]?.focus();
    measure();
  }
  serviceTabs.forEach((tab, index) => {
    on(tab, 'click', () => selectService(index));
    on(tab, 'keydown', (event) => {
      let next = index;
      if (event.key === 'ArrowRight') next = (index + 1) % serviceTabs.length;
      else if (event.key === 'ArrowLeft') next = (index + serviceTabs.length - 1) % serviceTabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = serviceTabs.length - 1;
      else return;
      event.preventDefault();
      selectService(next, true);
    });
  });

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

  const earthMotion = (() => {
    const svg = earth.querySelector('.earth-network');
    if (!svg) return { sync() {}, destroy() {} };

    const stream = svg.querySelector('.net-stream');
    const head = svg.querySelector('.net-stream-head');
    const tail = svg.querySelector('.net-stream-tail');
    const streamBloom = svg.querySelector('.net-stream-bloom');
    const gradient = svg.querySelector('#earth-stream-gradient');
    if (!stream || !head || !tail || !streamBloom || !gradient) return { sync() {}, destroy() {} };

    const nodeMap = new Map(Array.from(svg.querySelectorAll('.net-node')).map((node) => [
      node.dataset.continent,
      {
        node,
        halo: node.querySelector('.net-halo'),
        ring: node.querySelector('.net-ring'),
        core: node.querySelector('.net-core'),
        arrival: node.querySelector('.net-arrival'),
        pulseStart: -10
      }
    ]));

    const routeMap = new Map();
    svg.querySelectorAll('[data-connection]').forEach((group) => {
      const path = group.querySelector('.net-arc');
      if (!path) return;
      const length = path.getTotalLength();
      const samples = Array.from({ length: 161 }, (_, index) => {
        const point = path.getPointAtLength(length * index / 160);
        return { x: point.x, y: point.y };
      });
      routeMap.set(group.dataset.connection, { path, length, samples });
    });

    const route = (key, from, to, reverse = false) => ({ curve: routeMap.get(key), from, to, reverse });
    const journey = [
      route('south-america-europe', 'south-america', 'europe'),
      route('europe-north-america', 'europe', 'north-america'),
      route('europe-north-america', 'north-america', 'europe', true),
      route('europe-asia', 'europe', 'asia'),
      route('asia-africa', 'asia', 'africa'),
      route('africa-south-america', 'africa', 'south-america')
    ].filter((leg) => leg.curve);

    let frame = 0;
    let lastTime = 0;
    let clock = 0;
    let elapsed = 0;
    let current = 0;
    let visible = false;
    let arrived = false;
    let started = false;
    let tiltX = 0;
    let tiltY = 0;
    let targetTiltX = 0;
    let targetTiltY = 0;
    const settle = .42;

    const duration = (leg) => Math.max(1.65, leg.curve.length / 165);
    const pointAt = (leg, progressValue) => {
      const at = clamp(leg.reverse ? 1 - progressValue : progressValue, 0, 1) * 160;
      const base = Math.min(159, Math.floor(at));
      const blend = at - base;
      const a = leg.curve.samples[base];
      const b = leg.curve.samples[base + 1];
      return { x: a.x + (b.x - a.x) * blend, y: a.y + (b.y - a.y) * blend };
    };
    const pulse = (name) => {
      const marker = nodeMap.get(name);
      if (marker) marker.pulseStart = clock;
    };
    const canRun = () => visible && !paused && !reduced.matches && !document.hidden && !destroyed && journey.length;

    function sync() {
      if (canRun()) {
        if (!frame) {
          lastTime = 0;
          frame = nextFrame(render);
        }
      } else if (frame) {
        cancelAnimationFrame(frame);
        frames.delete(frame);
        frame = 0;
        lastTime = 0;
      }
    }

    function render(now) {
      frame = 0;
      if (!canRun()) return;
      const dt = lastTime ? Math.min((now - lastTime) / 1000, .04) : 0;
      lastTime = now;
      clock += dt;
      elapsed += dt;
      let leg = journey[current];
      let travel = duration(leg);
      if (!started) {
        started = true;
        pulse(leg.from);
      }
      if (elapsed >= travel + settle) {
        elapsed -= travel + settle;
        current = (current + 1) % journey.length;
        leg = journey[current];
        travel = duration(leg);
        arrived = false;
      }
      const routeProgress = clamp(elapsed / travel, 0, 1);
      if (routeProgress === 1 && !arrived) {
        pulse(leg.to);
        arrived = true;
      }
      const headPoint = pointAt(leg, routeProgress);
      const tailStart = Math.max(0, routeProgress - 64 / leg.curve.length);
      const tailPoint = pointAt(leg, tailStart);
      const points = Array.from({ length: 15 }, (_, index) => pointAt(leg, tailStart + (routeProgress - tailStart) * index / 14));
      const d = points.map((point, index) => `${index ? 'L' : 'M'}${point.x.toFixed(2)} ${point.y.toFixed(2)}`).join(' ');
      tail.setAttribute('d', d);
      streamBloom.setAttribute('d', d);
      head.setAttribute('transform', `translate(${headPoint.x.toFixed(2)} ${headPoint.y.toFixed(2)})`);
      gradient.setAttribute('x1', tailPoint.x);
      gradient.setAttribute('y1', tailPoint.y);
      gradient.setAttribute('x2', headPoint.x + .001);
      gradient.setAttribute('y2', headPoint.y + .001);
      const visibleLight = routeProgress < 1 ? Math.min(1, .35 + elapsed * 3) : Math.max(.3, 1 - (elapsed - travel) / settle * .7);
      stream.setAttribute('opacity', visibleLight.toFixed(3));

      routeMap.forEach((curve) => { curve.path.style.opacity = curve === leg.curve ? '.83' : '.48'; });
      nodeMap.forEach((marker) => {
        const age = clock - marker.pulseStart;
        const active = age >= 0 && age < 1.05;
        const arrival = active ? age / 1.05 : 1;
        const power = active ? Math.sin(Math.PI * arrival) : 0;
        marker.halo.style.opacity = (.17 + power * .28).toFixed(3);
        marker.core.setAttribute('r', (5.2 + power * 1.8).toFixed(2));
        marker.ring.style.opacity = (.6 + power * .3).toFixed(3);
        marker.arrival.setAttribute('r', (10 + arrival * 16).toFixed(2));
        marker.arrival.setAttribute('opacity', active ? (.72 * (1 - arrival)).toFixed(3) : '0');
      });

      const ease = 1 - Math.exp(-dt * 5);
      tiltX += (targetTiltX - tiltX) * ease;
      tiltY += (targetTiltY - tiltY) * ease;
      earth.style.setProperty('--globe-rx', `${tiltX.toFixed(3)}deg`);
      earth.style.setProperty('--globe-ry', `${tiltY.toFixed(3)}deg`);
      frame = nextFrame(render);
    }

    const observer = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? false;
      sync();
    }, { threshold: .12 });
    observers.push(observer);
    observer.observe(earth);

    on(earth, 'pointermove', (event) => {
      if (!fine.matches || mobile.matches || paused) return;
      const bounds = earth.getBoundingClientRect();
      targetTiltY = (event.clientX - bounds.left - bounds.width / 2) / bounds.width * 4;
      targetTiltX = -(event.clientY - bounds.top - bounds.height / 2) / bounds.height * 3;
    }, { passive: true });
    on(earth, 'pointerleave', () => {
      targetTiltX = 0;
      targetTiltY = 0;
    }, { passive: true });

    return {
      sync,
      destroy() {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
      }
    };
  })();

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
  });

  setMotion();
  measure();
  on(window, 'load', measure, { once: true });
  document.fonts?.ready.then(() => { if (!destroyed) measure(); });

  return () => {
    destroyed = true;
    if (raf) cancelAnimationFrame(raf);
    earthMotion.destroy();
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
