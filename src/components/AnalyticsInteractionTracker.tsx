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

    document.addEventListener('click', handleClick, true);
    return () => document.removeEventListener('click', handleClick, true);
  }, []);

  return null;
}
