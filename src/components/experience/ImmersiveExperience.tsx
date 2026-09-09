import { lazy, Suspense, useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { ArrowDown, ArrowRight, ArrowUp, Pause, Play } from 'lucide-react';
import { chapters, copy, layerNames, engineNames } from '../../content/experience/copy';
import { setLanguage, useLanguage } from '../../lib/experienceLanguage';
import Globe from './Globe';
import SpatialScene from './SpatialScene';
import type { Explorer } from './CaseExplorer';
const CaseExplorer = lazy(() => import('./CaseExplorer'));
const numbers = (n: number) => String(n + 1).padStart(2, '0');
const ids = ['inicio', 'why', 'solucoes', 'cases', 'intelligence', 'growth', 'sobre', 'next'];
function Lines({ lines }: { lines: string[] }) { return <>{lines.map((line, i) => <span key={i}>{line}</span>)}</>; }
function Scene({ index, children, className = '' }: { index: number; children: ReactNode; className?: string }) {
  return <section className={`cx-scene cx-scene-${index} ${className}`} id={ids[index]} data-scene={index} aria-label={`${numbers(index)} ${chapters[index]}`}><div className="cx-room"><div className="cx-room-index"><span>{numbers(index)}</span><i />{chapters[index]}</div>{children}</div></section>;
}
export default function ImmersiveExperience({ onProject }: { onProject: () => void }) {
  const lang = useLanguage(); const c = copy[lang];
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [manualPause, setManualPause] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [explorer, setExplorer] = useState<Explorer | null>(null);
  const [layer, setLayer] = useState(0);
  const [stage, setStage] = useState(0);
  const [signal, setSignal] = useState(0);
  const paused = manualPause || reduced || explorer !== null;
  const pausedRef = useRef(paused); pausedRef.current = paused;
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)'); const change = () => setReduced(query.matches); change(); query.addEventListener('change', change); return () => query.removeEventListener('change', change);
  }, []);
  useEffect(() => { document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'; }, [lang]);
  useEffect(() => {
    const scenes: HTMLElement[] = root.current ? Array.from(root.current.querySelectorAll<HTMLElement>('.cx-scene')) : [];
    let frame = 0; let px = 0; let py = 0; let sx = 0; let sy = 0; let selected = -1;
    const update = () => {
      frame = 0;
      const h = window.innerHeight;
      sx += (px - sx) * .085; sy += (py - sy) * .085;
      let current = 0;
      scenes.forEach((scene, index) => {
        const rect = scene.getBoundingClientRect();
        if (rect.top <= h * .45) current = index;
        scene.classList.toggle('cx-visible', rect.top <= h && rect.bottom >= 0);
        if (rect.top > h || rect.bottom < 0) return;
        const progress = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height - h)));
        const state = { x: pausedRef.current ? 0 : sx, y: pausedRef.current ? 0 : sy, progress };
        (scene as HTMLElement & { _cxState?: typeof state })._cxState = state;
        scene.style.setProperty('--cx-progress', String(pausedRef.current ? 0 : progress));
        scene.style.setProperty('--cx-x', String(state.x)); scene.style.setProperty('--cx-y', String(state.y));
      });
      if (selected !== current) { selected = current; setActive(current); }
      if (!pausedRef.current && (Math.abs(px - sx) > .005 || Math.abs(py - sy) > .005)) frame = requestAnimationFrame(update);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const pointer = (e: PointerEvent) => { if (e.pointerType !== 'mouse' || pausedRef.current) return; px = e.clientX / innerWidth * 2 - 1; py = 1 - e.clientY / innerHeight * 2; schedule(); };
    window.addEventListener('scroll', schedule, { passive: true }); window.addEventListener('resize', schedule); window.addEventListener('pointermove', pointer, { passive: true }); window.addEventListener('cout:motion', schedule); update();
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); window.removeEventListener('pointermove', pointer); window.removeEventListener('cout:motion', schedule); };
  }, []);
  useEffect(() => { window.dispatchEvent(new Event('cout:motion')); }, [paused]);
  const navigateTo = useCallback((index: number) => {
    document.getElementById(ids[Math.max(0, Math.min(7, index))])?.scrollIntoView({ behavior: pausedRef.current ? 'instant' : 'smooth', block: 'start' });
  }, []);
  const close = useCallback(() => setExplorer(null), []);
  return <div ref={root} className={`cout-experience ${manualPause || reduced ? 'cx-paused' : explorer ? 'cx-background-paused' : ''} ${reduced ? 'cx-reduced' : ''}`}>
    <a className="cx-skip" href="#cases">{lang === 'pt' ? 'Ir para os cases' : 'Skip to cases'}</a>
    <header className="cx-topbar">
      <button onClick={() => navigateTo(0)} className="cx-wordmark" aria-label="CoutSolutions"><img src="/logo.svg" alt="" width="29" height="29" />Cout<span>Solutions</span><sup>®</sup></button>
      <span className="cx-header-tag">DIGITAL EXPERIENCE & GROWTH SYSTEMS</span>
      <div className="cx-languages" aria-label={lang === 'pt' ? 'Idioma' : 'Language'}><button aria-pressed={lang === 'pt'} onClick={() => setLanguage('pt')}>PT</button><span>|</span><button aria-pressed={lang === 'en'} onClick={() => setLanguage('en')}>EN</button></div>
      <button className="cx-motion-toggle" onClick={() => setManualPause(!manualPause)} disabled={reduced} aria-label={paused ? c.play : c.pause} aria-pressed={paused}>{paused ? <Play size={15} /> : <Pause size={15} />}</button>
    </header>
    <nav className="cx-chapters" aria-label={c.navigation}>{chapters.map((name, i) => <button key={name} aria-label={`${numbers(i)} ${name}`} aria-current={active === i ? 'step' : undefined} onClick={() => navigateTo(i)}><span>{numbers(i)}</span><b>{name}</b><i /></button>)}</nav>
    <div className="cx-bottom-bar"><span>BRAZIL <i /> WORLDWIDE</span><span className="cx-bottom-center">{active === 0 ? c.scroll : chapters[active]}</span><div><span>{numbers(active)} <em>/ 08</em></span><button aria-label={c.previous} onClick={() => navigateTo(active - 1)} disabled={active === 0}><ArrowUp size={16} /></button><button aria-label={c.next} onClick={() => navigateTo(active + 1)} disabled={active === 7}><ArrowDown size={16} /></button></div></div>
    <Scene index={0} className="cx-arrival">
      <div className="cx-earth-room"><Globe paused={paused} arrival /></div>
      <div className="cx-scene-copy cx-arrival-copy"><p className="cx-eyebrow">EXPERIENCE FIRST.</p><h1>Cout<span>Solutions</span><sup>®</sup></h1><p className="cx-positioning">DIGITAL EXPERIENCE &<br />GROWTH SYSTEMS</p><p className="cx-arrival-line">{c.brand}</p><p className="cx-worldwide">{c.worldwide}</p><button className="cx-enter" onClick={() => navigateTo(1)}><span><Play size={15} fill="currentColor" /></span>{c.enter}<i /></button></div>
      <p className="cx-manifesto">Experience first.<br />Intelligence inside.<br />Growth by design.</p>
      <div className="cx-portal-transition" aria-hidden="true"><img src="/images/portal-coutsolutions.webp" alt="" loading="lazy" width="1600" height="900" /></div>
    </Scene>
    <Scene index={1}>
      <div className="cx-spatial-stage cx-fragments"><SpatialScene kind={0} paused={paused} /><div className="cx-fragment-labels">{['WEBSITE', 'CRM', lang === 'pt' ? 'MÍDIA' : 'MEDIA', lang === 'pt' ? 'DADOS' : 'DATA', lang === 'pt' ? 'IA' : 'AI', lang === 'pt' ? 'AUTOMAÇÃO' : 'AUTOMATION'].map((name, i) => <span key={name} style={{ '--i': i } as CSSProperties}>{name}</span>)}</div><svg className="cx-connection-lines" viewBox="0 0 600 600" aria-hidden="true"><path d="M130 160 310 100 475 210 360 390 160 440 130 160 360 390 310 100 160 440 475 210" /></svg></div>
      <div className="cx-scene-copy"><h2><Lines lines={c.why} /></h2><i className="cx-accent" /><p>{c.whyText}</p><p className="cx-footnote">{c.whyFoot}</p></div>
    </Scene>
    <Scene index={2}>
      <div className="cx-spatial-stage cx-system"><div className="cx-system-fallback" aria-hidden="true">{layerNames.map((name, i) => <div key={name} style={{ '--i': i } as CSSProperties}><i /><b /></div>)}</div><SpatialScene kind={1} paused={paused} /><div className="cx-layer-labels">{layerNames.map((name, i) => <button key={name} onClick={() => setLayer(i)} aria-pressed={layer === i}><strong>{name}</strong><span>{c.layers[i]}</span></button>)}</div></div>
      <div className="cx-scene-copy"><p className="cx-eyebrow">THE COUT SYSTEM</p><h2><Lines lines={c.system} /></h2><i className="cx-accent" /><p>{c.systemText}</p><div className="cx-layer-caption" aria-live="polite"><span>{numbers(layer)} · {layerNames[layer]}</span><p>{c.layers[layer]}</p></div><button className="cx-button" onClick={() => setExplorer('system')}>{c.detail}<ArrowRight size={17} /></button></div>
    </Scene>
    <Scene index={3} className="cx-cases">
      <div className="cx-scene-copy"><p className="cx-eyebrow">COUTSOLUTIONS / SELECTED WORK</p><h2><Lines lines={c.cases} /></h2><i className="cx-accent" /><p>{c.casesText}</p><p className="cx-footnote">{c.caseNote}</p></div>
      <div className="cx-gallery">
        <button className="cx-case-door cx-door-auto" onClick={() => setExplorer('automotive')}><img src="/images/case-automotive-original.png" alt="" width="1672" height="941" loading="lazy" /><span className="cx-case-number">01 / COUT LAB</span><h3>AUTOMOTIVE<br /><em>EXPERIENCE</em></h3><span className="cx-case-bottom"><span>{c.concept}</span><ArrowRight size={22} /></span></button>
        <button className="cx-case-door cx-door-lead" onClick={() => setExplorer('lead')}><span className="cx-case-number">02 / {c.real}</span><h3>LEAD<br /><em>INTELLIGENCE</em></h3><div className="cx-lead-architecture" aria-hidden="true"><div><span>UTM</span><span>WEB</span><span>CRM</span></div><svg viewBox="0 0 200 180"><path d="M25 0C25 80 100 25 100 85M100 0V180M175 0C175 80 100 25 100 85" /></svg><strong>34<small>{lang === 'pt' ? 'CAMPOS CONECTADOS' : 'CONNECTED FIELDS'}</small></strong><p>CAPTURE → ROUTE → CRM</p></div><span className="cx-case-bottom"><span>{c.lead[0]}<br />{c.lead[1]}</span><ArrowRight size={22} /></span></button>
        <button className="cx-case-door cx-door-recruitment" onClick={() => setExplorer('recruitment')}><span className="cx-case-number">03 / {c.real}</span><h3>RECRUITMENT<br /><em>EXPERIENCE</em></h3><div className="cx-recruit-interface" aria-hidden="true"><span>CoutSolutions</span><strong>{lang === 'pt' ? 'Talentos constroem o amanhã.' : 'Talent builds tomorrow.'}</strong><i /><i /><i /><b>{lang === 'pt' ? 'Inscrição →' : 'Apply →'}</b><small>FORM → API → CRM</small></div><span className="cx-case-bottom"><span>{lang === 'pt' ? 'Integração e experiência' : 'Integration & experience'}</span><ArrowRight size={22} /></span></button>
      </div>
    </Scene>
    <Scene index={4}>
      <div className="cx-spatial-stage cx-intelligence"><div className="cx-core-fallback" aria-hidden="true"><span /><i /><b /></div><SpatialScene kind={2} paused={paused} /><div className="cx-data-orbit">{c.destinations.map((name, i) => <span key={name} style={{ '--i': i } as CSSProperties}><b>{String(i + 1).padStart(2, '0')}</b>{name}</span>)}</div></div>
      <div className="cx-scene-copy"><h2><Lines lines={c.intelligenceTitle} /></h2><i className="cx-accent" /><p>{c.intelligenceText}</p><p className="cx-statement">{c.intelligenceEnd}</p><div className="cx-signal-pills">{c.signals.map((name, i) => <button key={name} onClick={() => setSignal(i)} aria-pressed={signal === i}>{name}</button>)}</div><p className="cx-context-caption" aria-live="polite">{c.contextRows[signal]}</p><button className="cx-button" onClick={() => setExplorer('intelligence')}>{c.intelligence}<ArrowRight size={17} /></button></div>
    </Scene>
    <Scene index={5}>
      <div className="cx-growth-globe"><Globe paused={paused} network /><p className="cx-right-moment">Right company.<br />Right signal.<br />Right message.<br />Right moment.</p></div>
      <div className="cx-scene-copy"><p className="cx-eyebrow">{c.vision}</p><h2><Lines lines={c.growth} /></h2><i className="cx-accent" /><p>{c.growthText}</p><button className="cx-button" onClick={() => setExplorer('growth')}>{c.engine}<ArrowRight size={17} /></button></div>
      <div className="cx-engine-stages">{engineNames.map((name, i) => <button key={name} onClick={() => setStage(i)} aria-pressed={stage === i}><span>{numbers(i)}</span><div><strong>{name}</strong><small>{c.stages[i]}</small></div></button>)}</div>
      <p className="cx-engine-context" aria-live="polite">{c.stageDetails[stage]}</p>
    </Scene>
    <Scene index={6}>
      <div className="cx-border-globe"><Globe paused={paused} network /></div>
      <div className="cx-scene-copy"><p className="cx-eyebrow">{c.border[0]}</p><h2><Lines lines={c.border.slice(1)} /></h2><i className="cx-accent" /><p>{c.borderText}</p><p className="cx-footnote">BRAZIL · LATAM · WORLDWIDE</p></div>
      <span className="cx-market-caption">{c.markets}</span>
    </Scene>
    <Scene index={7} className="cx-ending">
      <div className="cx-ending-visual"><img src="/images/portal-coutsolutions.webp" alt="" width="1600" height="900" loading="lazy" /></div>
      <div className="cx-scene-copy"><h2>{c.ending.map((line, i) => <span className={i > 1 ? 'cx-pink' : ''} key={line}>{line}</span>)}</h2><p className="cx-value">{c.value}</p><button className="cx-button cx-primary" onClick={onProject}>{c.project}<ArrowRight size={18} /></button><p className="cx-signature">Experience first.<br />Intelligence inside.<br />Growth by design.</p></div>
      <footer className="cx-ending-footer"><span>CoutSolutions<sup>®</sup></span><div><a href="/privacy">{c.legal[0]}</a><a href="/terms">{c.legal[1]}</a><a href="/insights">{c.legal[2]}</a></div></footer>
    </Scene>
    {explorer && <Suspense fallback={<div className="cx-loading" role="status">{lang === 'pt' ? 'Abrindo experiência…' : 'Opening experience…'}<button onClick={close}>{c.close}</button></div>}><CaseExplorer kind={explorer} onClose={close} onProject={onProject} /></Suspense>}
  </div>;
}
