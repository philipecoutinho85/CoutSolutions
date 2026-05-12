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

function getClickCategory(url: string, text: string) {
  const normalizedText = text.toLowerCase();

  if (url.includes('#contact') || normalizedText.includes('fale') || normalizedText.includes('diagnóstico') || normalizedText.includes('começar')) {
    return 'cta_click';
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
  const hasMessageField = Boolean(form.querySelector('textarea[name="message"]'));

  if (hasSearchInput) return 'site_search';
  if (hasMessageField) return 'generate_lead';
  return 'form_submit';
}

export default function AnalyticsInteractionTracker() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const clickable = target.closest('a, button');
      if (!clickable) return;

      const text = getElementText(clickable);
      const url = getLinkUrl(clickable);
      const eventName = getClickCategory(url, text);

      trackEvent(eventName, {
        link_text: text || 'sem texto',
        link_url: url || undefined,
        page_path: window.location.pathname
      });
    };

    const handleSubmit = (event: SubmitEvent) => {
      const target = event.target;
      if (!(target instanceof HTMLFormElement)) return;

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
