import { useEffect, useRef } from 'react';
import { drawEarthFallback } from '../../lib/earthFallback.js';
import { initEarthGlobe } from '../../lib/earthGlobe.js';
export default function Globe({ paused, network = false, arrival = false }: { paused: boolean; network?: boolean; arrival?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(paused);
  const globeRef = useRef<ReturnType<typeof initEarthGlobe> | null>(null);
  pausedRef.current = paused;
  useEffect(() => {
    globeRef.current = initEarthGlobe(ref.current, () => pausedRef.current);
    const canvas = ref.current?.querySelector<HTMLCanvasElement>('.earth-globe-canvas');
    const fallback = ref.current && !canvas?.getContext('webgl') ? drawEarthFallback(ref.current) : () => {};
    const visibility = () => globeRef.current?.sync();
    document.addEventListener('visibilitychange', visibility);
    return () => { document.removeEventListener('visibilitychange', visibility); globeRef.current?.destroy(); fallback(); };
  }, []);
  useEffect(() => { globeRef.current?.sync(); }, [paused]);
  return <div ref={ref} className={`cx-globe ${network ? 'cx-network' : ''} ${arrival ? 'cx-arrival-globe' : ''}`} aria-hidden="true">
    <img className="cx-earth-fallback" src="/images/earth-fallback.webp" width="1024" height="1024" alt="" loading={arrival ? 'eager' : 'lazy'} />
    <canvas className="earth-globe-canvas" />
    <svg className="earth-globe-network" viewBox="0 0 1000 1000" />
  </div>;
}
