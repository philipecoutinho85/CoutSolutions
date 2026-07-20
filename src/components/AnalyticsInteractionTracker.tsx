import { useEffect } from 'react';
import { trackEvent } from '../lib/analytics';

function getElementText(element: Element) {
  return (element.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 120);
}

function getLinkUrl(element: Element) {
  if (element instanceof HTMLAnchorElement) return element.href;
  const anchor = element.closest('a');
  return anchor instanceof HTMLAnchorElement ? anchor.href : '';
}

function getClickCategory(element: Element, url: string, text: string) {
  const explicitEvent = element.getAttribute('data-analytics-event');
  if (explicitEvent) return explicitEvent;

  const normalizedText = text.toLowerCase();

  if (url.includes('#contact') || normalizedText.includes('diagnóstico') || normalizedText.includes('fale com') || normalizedText.includes('começar')) {
    return 'lead_cta_click';
  }

  if (url.includes('/servicos/')) {
    return 'service_link_click';
  }

  if (url.includes('/insights')) {
    return 'insight_link_click';
  }

  if (url.includes('instagram.com') || url.includes('facebook.com') || url.includes('linkedin.com')) {
    return 'social_link_click';
  }

  return 'site_click';
}

function getFormType(form: HTMLFormElement) {
  const hasSearchInput = Boolean(form.querySelector('input[placeholder*="Buscar"], input[aria-label*="Buscar"]'));

  if (hasSearchInput) return 'site_search';
  if (form.dataset.leadForm === 'true') return 'lead_form_submit_attempt';
  return 'form_submit';
}

function preserveLeadSourcePage(event: MouseEvent, url: string) {
  if (!url) return;

  try {
    const destination = new URL(url, window.location.href);
    if (destination.hash !== '#contact') return;

    event.preventDefault();
    const currentUrl = `${window.location.pathname}${window.location.search}#contact`;
    window.history.pushState({}, '', currentUrl);
    window.dispatchEvent(new PopStateEvent('popstate'));
  } catch {
    // Keep the original navigation when the URL cannot be parsed.
  }
}

export default function AnalyticsInteractionTracker() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const clickable = target.closest('a, button');
      if (!clickable || clickable.getAttribute('data-analytics-ignore') === 'true') return;
      if (clickable.getAttribute('data-analytics-source') === 'floating_cta') return;

      const text = getElementText(clickable);
      const url = getLinkUrl(clickable);
      preserveLeadSourcePage(event, url);
      const eventName = getClickCategory(clickable, url, text);

      trackEvent(eventName, {
        link_text: text || 'sem texto',
        link_url: url || undefined,
        page_path: window.location.pathname,
        source: clickable.getAttribute('data-analytics-source') || undefined
      });
    };

    const handleSubmit = (event: SubmitEvent) => {
      const target = event.target;
      if (!(target instanceof HTMLFormElement) || target.dataset.analyticsIgnore === 'true') return;

      const eventName = getFormType(target);
      const searchInput = target.querySelector('input[placeholder*="Buscar"], input[aria-label*="Buscar"]');
      const searchTerm = searchInput instanceof HTMLInputElement ? searchInput.value : undefined;

      trackEvent(eventName, {
        form_location: window.location.pathname,
        search_term: searchTerm || undefined
      });
    };

    document.addEventListener('click', handleClick, true);
    document.addEventListener('submit', handleSubmit, true);

    return () => {
      document.removeEventListener('click', handleClick, true);
      document.removeEventListener('submit', handleSubmit, true);
    };
  }, []);

  return null;
}
