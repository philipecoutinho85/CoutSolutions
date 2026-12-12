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
export function clearJourney() {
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
export function leadAttribution(share: boolean) {
  const state = share && currentJourney();
  if (!state) return {};
  const { utmSource, utmMedium, utmCampaign, utmContent, utmTerm } = state.last;
  return { landingPage: state.first.path, referrer: state.last.referrer, utmSource, utmMedium, utmCampaign, utmContent, utmTerm,
    journeyConsent: true, journey: state };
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
