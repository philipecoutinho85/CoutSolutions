import { useEffect, useRef, useState, type RefObject } from 'react';

const labels = ['Inteligência artificial', 'Experiências digitais', 'Growth & dados'];

/** A parametric sculpture: no video, remote runtime, or WebGL dependency. */
export default function InnovationSculpture({ mode, onSelect, progressRef, dark = false }: { mode: number; onSelect: (mode: number) => void; progressRef?: RefObject<number>; dark?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef(mode);
  const redrawRef = useRef<() => void>(() => {});
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => { targetRef.current = mode; redrawRef.current(); }, [mode]);
  useEffect(() => { pausedRef.current = paused; redrawRef.current(); }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current, frame = frameRef.current;
    if (!canvas || !frame) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let reduced = media.matches, visible = false, width = 480, height = 560;
    let clock = 0, blend = targetRef.current, mx = 0, my = 0, px = 0, py = 0, raf = 0, last = 0;
    const project = (x: number, y: number, z: number) => {
      const scroll = reduced ? 0 : (progressRef?.current || 0);
      const ry = clock * .10 + px * .28 + .38 + scroll * 1.6, rx = -.58 + py * .22, rz = .4 + scroll * .4;
      const a = x * Math.cos(ry) + z * Math.sin(ry), b = -x * Math.sin(ry) + z * Math.cos(ry);
      const c = y * Math.cos(rx) - b * Math.sin(rx), d = y * Math.sin(rx) + b * Math.cos(rx);
      const scale = Math.min(width * .278, height * .31), perspective = 4.8 / (4.8 + d);
      return { x: width * .52 + (a * Math.cos(rz) - c * Math.sin(rz)) * scale * perspective, y: height * .49 + (a * Math.sin(rz) + c * Math.cos(rz)) * scale * perspective, z: d };
    };
    const point = (u: number, v: number) => {
      const radius = 1 + .19 * Math.cos(3 * u + clock * .12), tube = .36 + .08 * Math.sin(blend * 1.5), q = v + u * (1 + blend * .22);
      return project((radius + tube * Math.cos(q)) * Math.cos(u), (radius + tube * Math.cos(q)) * Math.sin(u), tube * Math.sin(q) + (.27 + blend * .16) * Math.sin(3 * u));
    };
    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = .7; ctx.strokeStyle = dark ? 'rgba(148,163,184,.2)' : 'rgba(30,41,59,.13)';
      ctx.beginPath(); ctx.ellipse(width * .52, height * .49, width * .45, height * .32, -.35, 0, Math.PI * 2); ctx.stroke();
      const rings = [], count = width < 500 ? 42 : 64, samples = width < 500 ? 88 : 120;
      for (let j = 0; j < count; j++) {
        const points = []; let depth = 0;
        for (let i = 0; i <= samples; i++) { const p = point(i / samples * Math.PI * 2, j / count * Math.PI * 2); points.push(p); depth += p.z; }
        rings.push({ points, depth: depth / (samples + 1), j });
      }
      rings.sort((a, b) => b.depth - a.depth);
      for (const ring of rings) {
        // Draw a whole ring per stroke, avoiding thousands of canvas calls per frame.
        ctx.beginPath(); ring.points.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
        const front = Math.max(.1, Math.min(1, (1.3 - ring.depth) / 2.6));
        ctx.lineWidth = .45 + front * .45;
        ctx.strokeStyle = Math.sin(ring.j / count * Math.PI * 2 + blend * .5) > -.15 ? `rgba(245,39,92,${.3 + front * .5})` : dark ? `rgba(203,213,225,${.2 + front * .5})` : `rgba(30,41,59,${.16 + front * .44})`;
        ctx.stroke();
      }
      for (let k = 0; k < 4; k++) {
        const a = clock * .12 + k * 1.57, x = width * .52 + Math.cos(a) * width * .43, y = height * .49 + Math.sin(a) * height * .27;
        const g = ctx.createRadialGradient(x - 1.5, y - 2, .2, x, y, 5);
        g.addColorStop(0, '#fff'); g.addColorStop(.32, '#ff9cb3'); g.addColorStop(.7, '#fd3661'); g.addColorStop(1, '#a61842');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 4.7, 0, Math.PI * 2); ctx.fill();
      }
    }
    const active = () => visible && !document.hidden && !reduced && !pausedRef.current;
    function tick(now: number) {
      raf = 0;
      if (!active()) return;
      if (now - last >= 32) {
        clock += Math.min((now - last) / 1000, .05); last = now;
        blend += (targetRef.current - blend) * .07; px += (mx - px) * .06; py += (my - py) * .06; draw();
      }
      raf = requestAnimationFrame(tick);
    }
    function sync() {
      if (raf) cancelAnimationFrame(raf); raf = 0;
      if (!active()) { blend = targetRef.current; draw(); return; }
      last = performance.now(); raf = requestAnimationFrame(tick);
    }
    function resize() {
      const box = frame!.getBoundingClientRect(); width = Math.max(1, box.width); height = Math.max(1, box.height);
      const dpr = Math.min(devicePixelRatio || 1, 1.75);
      canvas!.width = Math.round(width * dpr); canvas!.height = Math.round(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0); draw();
    }
    const pointer = (event: PointerEvent) => { if (reduced || event.pointerType === 'touch') return; const box = frame.getBoundingClientRect(); mx = ((event.clientX - box.left) / width - .5) * 2; my = ((event.clientY - box.top) / height - .5) * 2; };
    const leave = () => { mx = 0; my = 0; };
    const preference = () => { reduced = media.matches; sync(); };
    const ro = new ResizeObserver(resize), io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    redrawRef.current = sync; ro.observe(frame); io.observe(frame);
    frame.addEventListener('pointermove', pointer); frame.addEventListener('pointerleave', leave);
    document.addEventListener('visibilitychange', sync); media.addEventListener('change', preference); resize();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); frame.removeEventListener('pointermove', pointer); frame.removeEventListener('pointerleave', leave); document.removeEventListener('visibilitychange', sync); media.removeEventListener('change', preference); redrawRef.current = () => {}; };
  }, [dark, progressRef]);

  return <div className={`innovation-sculpture${dark ? ' sculpture-dark' : ''}`} ref={frameRef}>
    <div className="innovation-art-meta"><span className="innovation-dot" /> COUT / LIVING IDEAS <span>01—03</span></div>
    <canvas ref={canvasRef} aria-hidden="true" />
    {labels.map((label, i) => <button key={label} className={`innovation-node node-${i}`} aria-pressed={mode === i} aria-controls={dark ? `cout-chapter-${i}` : undefined} onClick={() => onSelect(i)}><i />{label}<span aria-hidden="true">↗</span></button>)}
    <div className="innovation-art-foot"><span>CRIATIVIDADE EM MOVIMENTO<br /><small>Toque em uma área para explorar.</small></span><button type="button" onClick={() => setPaused(!paused)} aria-pressed={paused}>{paused ? 'Retomar ▷' : 'Pausar Ⅱ'}</button></div>
  </div>;
}
