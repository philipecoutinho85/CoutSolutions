import routes from '../../vercel.json' with { type: 'json' };
export function normalizeUtmValue(value: string) {
  return value
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9._~-]+/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_+|_+$/g, '');
}

export const origin = 'https://www.coutsolutions.com.br';
const paths = new Set(['/', '/autor/philipe-coutinho', ...routes.rewrites.map(rule => rule.source),
  '/insights/quanto-investir-google-ads-niteroi', '/insights/google-ads-ou-meta-ads-niteroi', '/insights/quanto-custa-gestao-trafego-pago-niteroi', '/insights/agencia-de-marketing-ou-equipe-interna-niteroi',
]);
const redirects = new Map(routes.redirects.filter(r => !r.source.includes(':')).map(r => [r.source, new URL(r.destination, origin).pathname]));
export function sitePath(input: unknown) {
  if (typeof input !== 'string' || !input) return '';
  try {
    const u = new URL(input, origin);
    if (![origin, 'https://coutsolutions.com.br'].includes(u.origin)) return '';
    let path = u.pathname.replace(/\/index\.html$|\/+$/g, '') || '/';
    path = redirects.get(path) || path;
    return paths.has(path) ? path : '';
  } catch { return ''; }
}

export function safeOrigin(input: unknown) {
  try {
    const u = new URL(String(input));
    return ['http:', 'https:'].includes(u.protocol) ? u.origin : '';
  } catch { return ''; }
}

export const campaignFields = ['Source', 'Medium', 'Campaign', 'Content', 'Term'] as const;
export function campaignValue(raw: unknown) {
  if (typeof raw !== 'string' || raw.length > 100 || /[@:%/?=&]|\d{8,}/.test(raw)) return '';
  return normalizeUtmValue(raw);
}

function validTime(value: unknown) {
  return typeof value === 'number' && Number.isFinite(value) && value > 0 && value <= Date.now() + 300000;
}

export function cleanTouch(value: any) {
  if (!value || !sitePath(value.path) || !validTime(value.at)) return null;
  return {
    path: sitePath(value.path), at: value.at, referrer: safeOrigin(value.referrer),
    utmSource: campaignValue(value.utmSource), utmMedium: campaignValue(value.utmMedium),
    utmCampaign: campaignValue(value.utmCampaign), utmContent: campaignValue(value.utmContent), utmTerm: campaignValue(value.utmTerm)
  };
}
export type Touch = NonNullable<ReturnType<typeof cleanTouch>>;
export type Step = { at: number; path: string; action: string; target: string; area: string; control?: string };
export type Journey = { first: Touch; last: Touch; steps: Step[]; conversionView?: {path:string;activeMs:number;maxScroll:number}; pages?: Record<string, {activeMs:number;maxScroll:number;sections?:Record<string,number>}> };
const actionName = /^[a-z][a-z0-9_]{0,39}$/;
export function cleanJourney(raw: any): Journey | undefined {
  const first = cleanTouch(raw?.first), last = cleanTouch(raw?.last);
  if (!first || !last || !Array.isArray(raw.steps)) return;
  const steps: Step[] = [];
  for (const item of raw.steps.slice(-60)) {
    if (!validTime(item?.at) || !sitePath(item.path) || !actionName.test(item.action)) continue;
    const target = sitePath(item.target) || (['external', 'email', 'phone', 'whatsapp', 'contact'].includes(item.target) ? item.target : '');
    const area = ['nav', 'header', 'main', 'footer', 'form', 'aside', 'dialog'].includes(item.area) ? item.area : '';
    steps.push({ at: item.at, path: sitePath(item.path), action: item.action, target, area, control: /^(link|button)_[1-9]\d{0,3}$/.test(item.control) ? item.control : '' });
  }
  const pages: NonNullable<Journey['pages']> = {};
  if (raw.pages && typeof raw.pages === 'object') {
    for (const [path, value] of Object.entries(raw.pages).slice(0,100)) {
      const entry = value as {activeMs?: number;maxScroll?: number; sections?: Record<string, number>};
      if (sitePath(path) === path && Number.isFinite(entry?.activeMs) && Number.isFinite(entry?.maxScroll)) pages[path] = {
        activeMs: Math.min(90*86400000, Math.max(0, entry.activeMs!)), maxScroll: Math.min(100, Math.max(0, entry.maxScroll!)), sections: Object.fromEntries(Object.entries(entry.sections || {}).filter(([id,value]) => /^section_[1-9]\d?$/.test(id) && typeof value === 'number' && Number.isFinite(value)).slice(0,80).map(([id,value]) => [id,Math.min(90*86400000,Math.max(0,value))]))
      };
    }
  }
  const view = raw.conversionView;
  const conversionView = view && sitePath(view.path) === view.path && Number.isFinite(view.activeMs) && Number.isFinite(view.maxScroll) ?
    {path:view.path,activeMs:Math.min(86400000,Math.max(0,view.activeMs)),maxScroll:Math.min(100,Math.max(0,view.maxScroll))} : undefined;
  return { first, last, steps, pages, ...(conversionView ? {conversionView} : {}) };
}
