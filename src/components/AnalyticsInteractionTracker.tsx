import { useEffect } from 'react';
import { clickTarget } from '../lib/journey';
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
      if (!clickable || clickable.closest('[data-analytics-ignore="true"]')) return;
      if (clickable.getAttribute('data-analytics-source') === 'floating_cta') return;

      const text = getElementText(clickable);
      const url = getLinkUrl(clickable);
      preserveLeadSourcePage(event, url);
      const eventName = getClickCategory(clickable, url, text);

      const area = clickable.closest('nav,header,footer,main,aside,form,dialog');
      const selector = clickable.tagName.toLowerCase();
      const index = Array.from((area || document.body).querySelectorAll(selector)).indexOf(clickable) + 1;
      trackEvent(eventName, {
        click_control: (selector === 'a' ? 'link_' : 'button_') + index,
        click_target: clickTarget(url) || undefined,
        click_area: area?.tagName.toLowerCase(),
        element_type: clickable.tagName.toLowerCase(),
        page_path: window.location.pathname,
        ui_origin: clickable.getAttribute('data-analytics-source') || undefined
      });
    };

    const handleSubmit = (event: SubmitEvent) => {
      const target = event.target;
      if (!(target instanceof HTMLFormElement) || target.dataset.analyticsIgnore === 'true') return;

      const eventName = getFormType(target);
      trackEvent(eventName, {
        form_location: window.location.pathname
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

