const GA_MEASUREMENT_ID = import.meta.env?.VITE_GA_MEASUREMENT_ID || 'G-24Z7DQ8Z9Z';
const COOKIE_CONSENT_KEY = 'cout_cookie_consent_v2';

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
  return getCookieConsent() === 'all';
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
  ensureDataLayer();
  window.gtag?.('consent', 'update', {
    ad_storage: granted ? 'granted' : 'denied',
    ad_user_data: granted ? 'granted' : 'denied',
    ad_personalization: granted ? 'granted' : 'denied',
    analytics_storage: granted ? 'granted' : 'denied'
  });
}

export function loadAnalytics() {
  // Never fetch third-party analytics before the visitor grants analytics consent.
  if (typeof window === 'undefined' || isAnalyticsLoaded || !GA_MEASUREMENT_ID || !hasAnalyticsConsent()) return;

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
      ...(window.location.pathname.startsWith('/ferramentas') ? {
        page_location: window.location.origin + window.location.pathname,
        page_referrer: (() => { try { return new URL(document.referrer).origin; } catch { return ''; } })()
      } : {})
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

export function trackPageView(path: string, title?: string) {
  if (typeof window === 'undefined' || !hasAnalyticsConsent()) return;

  configureAnalytics();
  window.gtag?.('event', 'page_view', {
    page_title: title || document.title,
    page_location: window.location.pathname.startsWith('/ferramentas') ? window.location.origin + window.location.pathname : window.location.href,
    page_path: window.location.pathname.startsWith('/ferramentas') ? window.location.pathname : path
  });
}

type AnalyticsEventParams = Record<string, string | number | boolean | undefined>;

export function trackEvent(eventName: string, params: AnalyticsEventParams = {}) {
  if (typeof window === 'undefined' || !hasAnalyticsConsent()) return;

  configureAnalytics();
  window.gtag?.('event', eventName, params);
}

export function resetAnalyticsConsent() {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(COOKIE_CONSENT_KEY);
  updateAnalyticsConsent(false);
}

export { COOKIE_CONSENT_KEY, GA_MEASUREMENT_ID };

