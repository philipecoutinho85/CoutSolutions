import { campaignFields, campaignValue, cleanJourney, cleanTouch, origin, safeOrigin, sitePath, type Journey } from './measurement';

const key = 'cout_journey_v2';
const maxAge = 90 * 86400000;
export const consentKey = 'cout_cookie_consent_v2';
export function productionConsent() {
  try { return window.location.origin === origin && window.localStorage.getItem(consentKey) === 'all'; }
  catch { return false; }
}
let entered = false;
let volatile: Journey | undefined;
const linkedKey = 'cout_journey_linked_until';
export function updateJourneyLink(value: unknown) {
  try {
    if (typeof value === 'number' && value > Date.now()) window.localStorage.setItem(linkedKey,String(value));
    else window.localStorage.removeItem(linkedKey);
  } catch {}
}
export function journeyLinkExpiry() {
  try { const expiry = Number(window.localStorage.getItem(linkedKey)); return productionConsent() && expiry > Date.now() ? expiry : 0; }
  catch { return 0; }
}
export function clearJourney() {
  const linked = (()=>{try{return Boolean(window.localStorage.getItem(linkedKey))}catch{return false}})();
  updateJourneyLink(undefined);
  if (linked && typeof fetch === 'function' && window.location.origin === origin) {
    void fetch('/api/journey',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({revoke:true}),keepalive:true}).catch(()=>{});
  }
  entered = false;
  volatile = undefined;
  try { window.localStorage.removeItem(key); window.sessionStorage?.removeItem('cout_lead_attribution_v1'); } catch { /* Storage can be disabled. */ }
}
function currentJourney() {
  if (!productionConsent()) return;
  const path = sitePath(window.location.pathname);
  if (!path) return;
  let state = volatile;
  try {
    const saved = window.localStorage.getItem(key);
    if (saved) state = cleanJourney(JSON.parse(saved));
  } catch { /* Use this document's state when storage is unavailable. */ }
  const at = Date.now();
  if (state && at - state.first.at >= maxAge) state = undefined;
  const referrer = safeOrigin(document.referrer);
  const external = referrer && referrer !== origin && referrer !== 'https://coutsolutions.com.br';
  const params = new URLSearchParams(window.location.search);
  const fields = Object.fromEntries(campaignFields.map(f => ['utm'+f, campaignValue(params.get('utm_'+f.toLowerCase()))]));
  const touch = cleanTouch({ at, path, referrer: external ? referrer : '', ...(external || !referrer ? fields : {}) })!;
  if (!state) state = { first: touch, last: touch, steps: [] };
  else if (!entered && (external || Object.values(fields).some(Boolean) && !referrer)) state.last = touch;
  entered = true;
  volatile = state;
  return state;
}
export function recordStep(action: string, target = '', area = '', control = '') {
  const state = currentJourney();
  if (!state) return;
  state.steps.push({ at: Date.now(), path: sitePath(window.location.pathname), action, target, area, control });
  state.steps = state.steps.slice(-60);
  try { window.localStorage.setItem(key, JSON.stringify(state)); } catch { /* Keep the current document usable. */ }
}
export function recordBehavior(path: string, ms: number, depth: number, section?: string, sectionMs = 0) {
  const state = currentJourney();
  if (!state) return;
  const pages = state.pages || (state.pages = {});
  const previous = pages[path] || { activeMs: 0, maxScroll: 0, sections: {} };
  const sections = previous.sections || {};
  if (section && /^section_[1-9]\d?$/.test(section)) sections[section] = (sections[section] || 0) + sectionMs;
  pages[path] = { activeMs: previous.activeMs + Math.max(0, ms), maxScroll: Math.max(previous.maxScroll, depth), sections };
  try { window.localStorage.setItem(key, JSON.stringify(state)); } catch {}
}
export function recordConversionView(path: string, ms: number, depth: number) {
  const state = currentJourney();
  if (!state) return;
  state.conversionView = { path, activeMs: ms, maxScroll: depth };
  try { window.localStorage.setItem(key, JSON.stringify(state)); } catch {}
}
export function leadAttribution(share: boolean, future = false) {
  if (share && productionConsent()) window.dispatchEvent(new Event('cout-behavior-flush'));
  const state = share && currentJourney();
  if (!state) return {};
  const { utmSource, utmMedium, utmCampaign, utmContent, utmTerm } = state.last;
  return { landingPage: state.first.path, referrer: state.last.referrer, utmSource, utmMedium, utmCampaign, utmContent, utmTerm,
    journeyConsent: true, futureJourneyConsent: future, journey: state };
}
export function gaCampaign() {
  if (safeOrigin(document.referrer) === origin) return {};
  const params = new URLSearchParams(window.location.search);
  const fields: Record<string,string> = {};
  for (const field of campaignFields) {
    const name = field.toLowerCase();
    const value = campaignValue(params.get('utm_'+name));
    if (value) fields['campaign_'+(name === 'campaign' ? 'name' : name)] = value;
  }
  return fields;
}
export function clickTarget(href: string) {
  if (!href) return '';
  try {
    const url = new URL(href, origin);
    if (url.protocol === 'mailto:') return 'email';
    if (url.protocol === 'tel:') return 'phone';
    if (['wa.me','api.whatsapp.com','web.whatsapp.com'].includes(url.hostname)) return 'whatsapp';
    if (url.origin === origin && url.hash === '#contact') return 'contact';
    return sitePath(href) || (safeOrigin(href) && url.origin !== origin ? 'external' : '');
  } catch { return ''; }
}
