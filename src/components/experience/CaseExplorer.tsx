import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { copy, layerNames, engineNames } from '../../content/experience/copy';
import { useLanguage, setLanguage } from '../../lib/experienceLanguage';
export type Explorer = 'automotive' | 'lead' | 'recruitment' | 'system' | 'intelligence' | 'growth';
export default function CaseExplorer({ kind, onClose, onProject }: { kind: Explorer; onClose: () => void; onProject: () => void }) {
  const lang = useLanguage(); const c = copy[lang];
  const ref = useRef<HTMLDialogElement>(null);
  const closeRef = useRef(onClose); closeRef.current = onClose;
  const [selected, setSelected] = useState(0);
  const [light, setLight] = useState(65);
  const [error, setError] = useState(false);
  useEffect(() => {
    const dialog = ref.current; const previous = document.activeElement as HTMLElement;
    const overflow = document.body.style.overflow;
    dialog?.showModal(); document.body.style.overflow = 'hidden';
    return () => { dialog?.close(); document.body.style.overflow = overflow; previous?.focus({ preventScroll: true }); };
  }, []);
  const automotive = kind === 'automotive';
  const flow = kind === 'lead' || kind === 'recruitment';
  const title = automotive ? c.auto : kind === 'lead' ? c.lead : kind === 'recruitment' ? c.recruitment : kind === 'system' ? c.system : kind === 'growth' ? c.growth : [c.contextTitle];
  const labels = automotive ? c.autoSteps : kind === 'lead' ? c.leadLabels : kind === 'recruitment' ? c.recruitLabels : kind === 'system' ? layerNames : kind === 'growth' ? engineNames : c.signals;
  const details = automotive ? c.autoDetails : kind === 'lead' ? c.leadDetails : kind === 'recruitment' ? c.recruitDetails : kind === 'system' ? c.layers : kind === 'growth' ? c.stageDetails : c.contextRows;
  const description = automotive ? c.autoText : kind === 'lead' ? c.leadText : kind === 'recruitment' ? c.recruitmentText : kind === 'system' ? c.systemText : kind === 'growth' ? c.growthText : c.contextText;
  const note = automotive ? c.autoEvidence : kind === 'lead' ? c.leadNote : kind === 'recruitment' ? c.recruitNote : kind === 'growth' ? c.growthNote : '';
  return <dialog ref={ref} className={`cx-explorer cx-explorer-${kind}`} aria-labelledby="cx-explorer-title" onCancel={e => { e.preventDefault(); closeRef.current(); }} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
    <div className="cx-dialog-shell">
      <header className="cx-dialog-bar">
        <button className="cx-return" onClick={onClose}><ArrowLeft size={18} /><span>{c.back}</span></button>
        <span className="cx-dialog-brand">COUTSOLUTIONS · {automotive ? 'COUT LAB' : kind.toUpperCase()}</span>
        <div className="cx-languages"><button onClick={() => setLanguage('pt')} aria-pressed={lang === 'pt'}>PT</button><span>|</span><button onClick={() => setLanguage('en')} aria-pressed={lang === 'en'}>EN</button></div>
        <button autoFocus className="cx-close" onClick={onClose} aria-label={c.close}><X size={23} /></button>
      </header>
      <div className="cx-dialog-scroll">
        <div className="cx-dialog-intro">
          <p className="cx-eyebrow">{automotive ? c.concept : flow ? c.real : kind === 'growth' ? c.vision : 'THE COUT SYSTEM'}</p>
          <h2 id="cx-explorer-title">{title.map((line, i) => <span key={i}>{line}</span>)}</h2>
          <p>{description}</p>
        </div>
        {automotive && <div className="cx-auto-stage" onPointerMove={event => {
          if (event.pointerType !== 'mouse' || event.currentTarget.closest('.cx-paused') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
          const rect = event.currentTarget.getBoundingClientRect();
          event.currentTarget.style.setProperty('--auto-x', String((event.clientX - rect.left) / rect.width * 2 - 1));
          event.currentTarget.style.setProperty('--auto-y', String((event.clientY - rect.top) / rect.height * 2 - 1));
        }} style={{ '--light': light / 100 } as CSSProperties}>
          <img src="/images/case-automotive-original.png" alt={lang === 'pt' ? 'Estudo de automóvel em ambiente escuro, com iluminação rosa e reflexos metálicos' : 'Concept car in a dark space with pink lighting and metallic reflections'} width="1672" height="941" />
          <div className="cx-auto-light" /><div className="cx-auto-title">DRIVE<br />THE NEXT<br /><em>EXPERIENCE</em></div>
          <label className="cx-light-control">{c.light}<input type="range" min="10" max="100" value={light} onChange={e => setLight(Number(e.target.value))} /></label>
        </div>}
        {flow && <div className={`cx-flow-demo ${error ? 'cx-flow-error' : ''}`}>
          <p className="cx-eyebrow">{c.diagram}</p>
          {kind === 'lead' && <div className="cx-capture-inputs"><span>01 · UTM</span><span>02 · {c.signals[0]}</span><span>03 · {c.signals[2]}</span></div>}
          <div className="cx-flow-line">{labels.map((label, i) => <button key={label} onClick={() => setSelected(i)} aria-pressed={selected === i} className={i <= selected ? 'is-passed' : ''}><span>{String(i + 1).padStart(2, '0')}</span>{label}</button>)}</div>
          <div className="cx-flow-status" aria-live="polite"><span className="cx-status-dot" />{error ? c.error : labels[selected]}</div>
          <div className="cx-flow-controls"><button className="cx-button" onClick={() => { setError(false); setSelected((selected + 1) % labels.length); }}>{c.simulate}<ArrowRight size={16} /></button>{kind === 'recruitment' && <button className="cx-text-button" onClick={() => { setSelected(4); setError(!error); }}>{error ? c.success : c.errorDemo}</button>}</div>
        </div>}
        <div className="cx-detail-grid">
          <div className="cx-detail-menu" role="tablist" aria-label={lang === 'pt' ? 'Etapas' : 'Stages'}>{labels.map((label, i) => <button id={`cx-tab-${i}`} role="tab" aria-selected={selected === i} aria-controls="cx-detail-panel" key={i} onClick={() => setSelected(i)} onKeyDown={e => { if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); const n = (i + (e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : labels.length - 1)) % labels.length; setSelected(n); document.getElementById(`cx-tab-${n}`)?.focus(); } }}><small>{String(i + 1).padStart(2, '0')}</small><span>{label}</span><ArrowRight size={16} /></button>)}</div>
          <div id="cx-detail-panel" role="tabpanel" aria-labelledby={`cx-tab-${selected}`} className="cx-detail-panel"><span className="cx-detail-number">{String(selected + 1).padStart(2, '0')}</span><h3>{labels[selected]}</h3><p>{details[selected]}</p>{error && kind === 'recruitment' && <p className="cx-error-note">{lang === 'pt' ? 'A confirmação não é exibida quando a integração falha. O erro deve ser registrado para diagnóstico e uma nova tentativa informada ao visitante.' : 'Confirmation is not shown when integration fails. The error must be logged for diagnosis and the visitor informed about retrying.'}</p>}</div>
        </div>
        {note && <p className="cx-evidence">{note}</p>}
        {flow && <a className="cx-documentation" href={kind === 'lead' ? '/cases/funil-digital-rastreamento-origem' : '/cases/landing-page-integrada-crm'}>{c.documented}<ArrowRight size={16} /></a>}
        <footer className="cx-dialog-footer"><span>Experience first. Intelligence inside. Growth by design.</span><button className="cx-button cx-primary" onClick={() => { onClose(); onProject(); }}>{c.project}<ArrowRight size={17} /></button></footer>
      </div>
    </div>
  </dialog>;
}
