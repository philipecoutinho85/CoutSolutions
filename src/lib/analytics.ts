import { consentKey, productionConsent, gaCampaign, clearJourney, recordStep, recordBehavior, recordConversionView } from './journey';
import { sitePath, origin, safeOrigin } from './measurement';

const GA_MEASUREMENT_ID = import.meta.env?.VITE_GA_MEASUREMENT_ID || 'G-24Z7DQ8Z9Z';
const COOKIE_CONSENT_KEY = consentKey;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let isAnalyticsLoaded = false;
let hasConfiguredAnalytics = false;
let hasInitializedGtag = false;
let hasScheduledAnalyticsLoad = false;

export function getCookieConsent() {
  if (typeof window === 'undefined') return null;
  try { return window.localStorage.getItem(COOKIE_CONSENT_KEY); } catch { return null; }
}

export function hasAnalyticsConsent() {
  return productionConsent();
}

function ensureDataLayer() {
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtagFallback(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
}

export function setDefaultConsent() {
  if (typeof window === 'undefined') return;
  ensureDataLayer();
  window.gtag?.('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted',
    wait_for_update: 500
  });
}

export function updateAnalyticsConsent(granted: boolean) {
  if (typeof window === 'undefined') return;
  if (!granted) { clearJourney(); previousPage = ''; pageReferrer = ''; }
  ensureDataLayer();
  window.gtag?.('consent', 'update', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: granted ? 'granted' : 'denied'
  });
}

export function loadAnalytics() {
  // Never fetch third-party analytics before the visitor grants analytics consent.
  if (typeof window === 'undefined' || isAnalyticsLoaded || !GA_MEASUREMENT_ID || !sitePath(window.location.pathname) || !hasAnalyticsConsent()) return;

  ensureDataLayer();

  const existingScript = document.querySelector(`script[src*="${GA_MEASUREMENT_ID}"]`);
  if (!existingScript) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    script.dataset.analytics = 'ga4';
    document.head.appendChild(script);
  }

  if (!hasInitializedGtag) {
    window.gtag?.('js', new Date());
    window.gtag?.('config', GA_MEASUREMENT_ID, {
      send_page_view: false,
      anonymize_ip: true,
      page_location: origin + sitePath(window.location.pathname),
      page_referrer: cleanReferrer(),
      page_title: sitePath(window.location.pathname) === '/search' ? 'Busca' : document.title,
      ...gaCampaign()
    });
    hasInitializedGtag = true;
  }

  isAnalyticsLoaded = true;
}

function scheduleAnalyticsLoad() {
  if (typeof window === 'undefined' || hasScheduledAnalyticsLoad) return;

  hasScheduledAnalyticsLoad = true;

  const interactionEvents = ['scroll', 'click', 'touchstart', 'keydown'];
  const loadOnInteraction = () => {
    loadAnalytics();
    interactionEvents.forEach((eventName) => {
      window.removeEventListener(eventName, loadOnInteraction);
    });
  };

  interactionEvents.forEach((eventName) => {
    window.addEventListener(eventName, loadOnInteraction, { once: true, passive: true });
  });

  const scheduleAfterLoad = () => {
    window.setTimeout(loadAnalytics, 1800);
  };

  if (document.readyState === 'complete') {
    scheduleAfterLoad();
  } else {
    window.addEventListener('load', scheduleAfterLoad, { once: true });
  }
}

export function configureAnalytics() {
  if (typeof window === 'undefined' || hasConfiguredAnalytics || !hasAnalyticsConsent()) return;

  loadAnalytics();
  if (!isAnalyticsLoaded) return;
  updateAnalyticsConsent(true);
  hasConfiguredAnalytics = true;
}

export function initializeAnalytics() {
  if (typeof window === 'undefined') return;

  setDefaultConsent();

  if (hasAnalyticsConsent()) {
    updateAnalyticsConsent(true);
  }

  scheduleAnalyticsLoad();
}

let previousPage = '';
let pageReferrer = '';
function cleanReferrer() {
  const ref = safeOrigin(document.referrer);
  return ref === origin ? (sitePath(document.referrer) ? origin + sitePath(document.referrer) : origin) : ref;
}
export function trackPageView(_path: string, title?: string) {
  if (!hasAnalyticsConsent()) return;
  const path = sitePath(window.location.pathname);
  if (!path) { previousPage = ''; return; }
  const page = origin + path;
  if (previousPage === page) return;
  pageReferrer = previousPage || cleanReferrer();
  previousPage = page;
  configureAnalytics();
  const context = { page_location: page, page_path: path, page_referrer: pageReferrer,
    page_title: path === '/search' ? 'Busca' : title || document.title };
  window.gtag?.('config', GA_MEASUREMENT_ID, { ...context, update: true, send_page_view: false });
  window.gtag?.('event', 'page_view', context);
  recordStep('page_view');
}

type AnalyticsEventParams = Record<string, string | number | boolean | undefined>;
export function trackEvent(eventName: string, params: AnalyticsEventParams = {}) {
  if (!hasAnalyticsConsent()) return;
  const path = sitePath(window.location.pathname);
  if (!path) return;
  configureAnalytics();
  window.gtag?.('event', eventName, { ...params, page_path: path, page_location: origin + path,
    page_referrer: previousPage === origin + path ? pageReferrer : cleanReferrer() });
  recordStep(eventName, String(params.click_target || ''), String(params.click_area || ''), String(params.click_control || ''));
}

export function resetAnalyticsConsent() {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(COOKIE_CONSENT_KEY);
  updateAnalyticsConsent(false);
}

export { COOKIE_CONSENT_KEY, GA_MEASUREMENT_ID };


// Behavioral events are scoped to the view being closed, even during SPA navigation.
export function trackBehaviorEvent(pathname: string, name: string, params: AnalyticsEventParams) {
  if (!hasAnalyticsConsent()) return;
  const path = sitePath(pathname);
  if (!path) return;
  configureAnalytics();
  window.gtag?.('event', name, { ...params, page_path: path, page_location: origin + path });
  if (name === 'page_behavior') recordBehavior(path, Number(params.active_time_ms || 0), Number(params.max_scroll_percent || 0));
  if (name === 'conversion_view_context') recordConversionView(path, Number(params.page_active_ms || 0), Number(params.max_scroll_percent || 0));
  if (name === 'section_engagement') recordBehavior(path, 0, 0, String(params.section_id), Number(params.active_time_ms || 0));
}
