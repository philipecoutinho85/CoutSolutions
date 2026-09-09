import { useEffect, useRef } from 'react';
export default function SpatialScene({ kind, paused }: { kind: number; paused: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const pause = useRef(paused); pause.current = paused;
  useEffect(() => {
    let dispose: (() => void) | undefined; let stopped = false;
    const observer = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      observer.disconnect();
      import('../../lib/spatialRenderer.js').then(({ createSpatialRenderer }) => {
        if (!stopped && ref.current) dispose = createSpatialRenderer(ref.current, kind, () => pause.current);
      }).catch(() => { /* Semantic layer labels remain available without WebGL. */ });
    }, { rootMargin: '250px' });
    if (ref.current) observer.observe(ref.current);
    return () => { stopped = true; observer.disconnect(); dispose?.(); };
  }, [kind]);
  useEffect(() => { window.dispatchEvent(new Event('cout:motion')); }, [paused]);
  return <canvas ref={ref} className="cx-spatial-canvas" aria-hidden="true" />;
}
