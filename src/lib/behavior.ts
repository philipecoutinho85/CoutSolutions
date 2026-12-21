import { hasAnalyticsConsent, trackBehaviorEvent } from './analytics';
import { journeyLinkExpiry, clickTarget } from './journey';
import { sitePath } from './measurement';

const thresholds = [25, 50, 75, 90, 100];
const layoutVersion = '2026-12-21-v2';
function analyticsId(element: Element, fallback: string) {
  const value = element.getAttribute('data-analytics-id');
  return value && /^[a-z][a-z0-9_-]{0,63}$/.test(value) ? value : fallback;
}
const idleLimit = 30000;
export function observeBehavior(pathname: string) {
  const path = sitePath(pathname);
  if (!path) return () => {};
  let pageId = '', startedAt = 0, last = performance.now(), lastAction = last, active = 0, reported = 0;
  let maxDepth = 0, lastDepth = 0, running = false;
  const reached = new Set<number>();
  const clicks: {target:string;element:string;section:string;at:number}[] = [];
  let delivered = false, linkedOnEntry = 0;
  const tracked = new Map<Element, { id: string; visibleSince: number | null; activeMs: number; reportedMs: number; viewed: boolean }>();
  const context = () => ({ page_view_id: pageId, layout_version: layoutVersion });
  const emit = (name: string, params: Record<string, string | number>) => trackBehaviorEvent(path, name, { ...context(), ...params });
  const reset = () => {
    running = false; pageId = ''; delivered = false; linkedOnEntry = 0; clicks.length=0; active = reported = maxDepth = lastDepth = 0; reached.clear(); tracked.clear();
  };
  const update = () => {
    const now = performance.now();
    if (!hasAnalyticsConsent()) { reset(); last = now; return; }
    if (!running) {
      running = true; pageId = crypto.randomUUID(); startedAt = Date.now(); linkedOnEntry = journeyLinkExpiry(); last = now; lastAction = now;
      emit('behavior_page_start', {});
    }
    const eligible = document.visibilityState === 'visible' && document.hasFocus();
    const delta = eligible ? Math.max(0, Math.min(now, lastAction + idleLimit) - last) : 0;
    last = now;
    active += Math.min(delta, 2000);
    if (!eligible) {
      for (const item of tracked.values()) item.visibleSince = null;
      return;
    }
    const doc = document.documentElement;
    const depth = Math.min(100, Math.floor(100 * (window.scrollY + window.innerHeight) / Math.max(doc.scrollHeight, window.innerHeight)));
    maxDepth = Math.max(maxDepth, depth);
    for (const level of thresholds) {
      if (maxDepth >= level && !reached.has(level)) {
        reached.add(level); emit('scroll_depth', { scroll_percent: level });
      }
    }
    const sections = Array.from(document.querySelectorAll('main section, main [data-analytics-section]')).slice(0, 80);
    sections.forEach((section, index) => {
      if ((section as HTMLElement).closest('[data-analytics-ignore="true"]')) return;
      let item = tracked.get(section);
      if (!item) {
        item = { id: analyticsId(section, 'section_' + (index + 1)), visibleSince: null, activeMs: 0, reportedMs: 0, viewed: false };
        tracked.set(section, item);
      }
      const rect = section.getBoundingClientRect();
      const visible = Math.max(0, Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0));
      const enough = rect.height > 0 && visible >= .5 * Math.min(rect.height, window.innerHeight);
      if (!enough) { item.visibleSince = null; return; }
      if (item.visibleSince === null) { item.visibleSince = now; return; }
      item.activeMs += Math.min(delta, 2000);
      if (!item.viewed && now - item.visibleSince >= 1000) {
        item.viewed = true; emit('section_view', { section_id: item.id });
      }
    });
  };
  const flush = () => {
    update();
    if (!running || !hasAnalyticsConsent()) return;
    if (active - reported >= 250 || maxDepth > lastDepth) {
      emit('page_behavior', { active_time_ms: Math.round(active-reported), max_scroll_percent: maxDepth });
      reported = active; lastDepth = maxDepth;
    }
    for (const item of tracked.values()) {
      if (item.viewed && item.activeMs - item.reportedMs >= 250) {
        emit('section_engagement', { section_id: item.id, active_time_ms: Math.round(item.activeMs-item.reportedMs) });
        item.reportedMs = item.activeMs;
      }
    }
  };
  const conversionSnapshot = () => {
    flush();
    if (running && hasAnalyticsConsent()) emit('conversion_view_context', { page_active_ms: Math.round(active), max_scroll_percent: maxDepth });
  };
  const finalize = () => {
    if (!running) return;
    flush();
    if (!running || delivered || !linkedOnEntry || journeyLinkExpiry() !== linkedOnEntry) return;
    delivered = true;
    const sections = Object.fromEntries(Array.from(tracked.values()).filter(item=>item.viewed).map(item=>[item.id,Math.round(item.activeMs)]));
    void fetch('/api/journey',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({
      path,pageId,startedAt,endedAt:Date.now(),activeMs:Math.round(active),maxScroll:maxDepth,sections,clicks
    }),keepalive:true}).catch(()=>{});
  };
  const click = (event: MouseEvent) => {
    if (!running || !hasAnalyticsConsent() || !(event.target instanceof Element)) return;
    const target = event.target.closest('a,button');
    if (!target || target.closest('form, input, textarea, select, [data-analytics-ignore="true"]')) return;
    const section = target.closest('main section, main [data-analytics-section]');
    const sectionId = section ? tracked.get(section)?.id || '' : '';
    const width = Math.max(document.documentElement.scrollWidth, 1);
    const height = Math.max(document.documentElement.scrollHeight, 1);
    const control = Array.from((section || document.body).querySelectorAll('a,button')).indexOf(target) + 1;
    const elementId = analyticsId(target, 'control_' + control);
    if (clicks.length < 60) clicks.push({target:clickTarget(target instanceof HTMLAnchorElement ? target.href : ''),element:elementId,section:sectionId,at:Date.now()});
    emit('behavior_click', { section_id: sectionId || 'outside_section', element_id: elementId, click_destination: clickTarget(target instanceof HTMLAnchorElement ? target.href : '') || 'button',
      x_bucket: Math.max(0, Math.min(9, Math.floor((event.clientX + window.scrollX)/width*10))),
      y_bucket: Math.max(0, Math.min(19, Math.floor((event.clientY + window.scrollY)/height*20))) });
  };
  document.addEventListener('click', click, true);
  const activity = () => { lastAction = performance.now(); };
  const visibility = () => { flush(); last = performance.now(); };
  const inputs = ['pointerdown','keydown','scroll','touchstart'];
  inputs.forEach(name => window.addEventListener(name, activity, { passive:true }));
  document.addEventListener('visibilitychange', visibility);
  window.addEventListener('pagehide', finalize);
  window.addEventListener('cout-behavior-flush', conversionSnapshot);
  window.addEventListener('blur', visibility);
  window.addEventListener('focus', visibility);
  const tick = window.setInterval(update, 1000);
  const report = window.setInterval(flush, 15000);
  return () => {
    finalize(); document.removeEventListener('click', click, true); window.clearInterval(tick); window.clearInterval(report);
    inputs.forEach(name => window.removeEventListener(name, activity));
    document.removeEventListener('visibilitychange', visibility);
    window.removeEventListener('pagehide', finalize);
    window.removeEventListener('cout-behavior-flush', conversionSnapshot);
    window.removeEventListener('blur', visibility);
    window.removeEventListener('focus', visibility);
  };
}
