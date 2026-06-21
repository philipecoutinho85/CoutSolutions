import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

type SeoOverride = {
  title: string;
  description: string;
  canonical: string;
};

const seoOverrides: Record<string, SeoOverride> = {};

function upsertMeta(name: string, content: string, isProperty = false) {
  const attr = isProperty ? 'property' : 'name';
  let tag = document.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);

  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, name);
    document.head.appendChild(tag);
  }

  tag.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let tag = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');

  if (!tag) {
    tag = document.createElement('link');
    tag.setAttribute('rel', 'canonical');
    document.head.appendChild(tag);
  }

  tag.setAttribute('href', href);
}

export default function SeoRouteOverrides() {
  const location = useLocation();

  useEffect(() => {
    const currentPath = location.pathname.replace(/\/$/, '') || '/';
    const seo = seoOverrides[currentPath];

    if (!seo) return;

    const applyOverride = () => {
      document.title = seo.title;

      upsertMeta('description', seo.description);
      upsertMeta('robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');

      upsertMeta('og:type', 'website', true);
      upsertMeta('og:title', seo.title, true);
      upsertMeta('og:description', seo.description, true);
      upsertMeta('og:url', seo.canonical, true);
      upsertMeta('og:site_name', 'Cout Solutions', true);
      upsertMeta('og:locale', 'pt_BR', true);

      upsertMeta('twitter:card', 'summary_large_image');
      upsertMeta('twitter:title', seo.title);
      upsertMeta('twitter:description', seo.description);

      upsertCanonical(seo.canonical);
    };

    applyOverride();
    const timeout = window.setTimeout(applyOverride, 0);

    return () => window.clearTimeout(timeout);
  }, [location.pathname]);

  return null;
}
