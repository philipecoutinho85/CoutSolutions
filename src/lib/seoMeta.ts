import { useEffect, type DependencyList, type EffectCallback } from 'react';

export const DEFAULT_SEO_TITLE = 'Cout Solutions | Marketing Digital, Sites e IA para Crescimento';
export const DEFAULT_SEO_DESCRIPTION = 'Cout Solutions estrutura marketing digital, sites profissionais, SEO, tráfego pago, automação e inteligência artificial para empresas que querem crescer com clareza.';
export const DEFAULT_CANONICAL_URL = 'https://www.coutsolutions.com.br/';
export const DEFAULT_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
export const DEFAULT_OG_IMAGE = 'https://www.coutsolutions.com.br/logo.svg';

export type ManagedElement = {
  element: Element;
  existedBefore: boolean;
  restore: () => void;
};

export function setManagedMetaTag(name: string, content: string, isProperty = false): ManagedElement {
  const attr = isProperty ? 'property' : 'name';
  let tag = document.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
  const existedBefore = Boolean(tag);
  const previousContent = tag?.getAttribute('content') ?? null;

  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, name);
    document.head.appendChild(tag);
  }

  tag.setAttribute('content', content);

  return {
    element: tag,
    existedBefore,
    restore: () => {
      if (existedBefore) {
        if (previousContent === null) {
          tag.removeAttribute('content');
        } else {
          tag.setAttribute('content', previousContent);
        }
      } else {
        tag.remove();
      }
    }
  };
}

export function setManagedLinkTag(rel: string, href: string): ManagedElement {
  let tag = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  const existedBefore = Boolean(tag);
  const previousHref = tag?.getAttribute('href') ?? null;

  if (!tag) {
    tag = document.createElement('link');
    tag.setAttribute('rel', rel);
    document.head.appendChild(tag);
  }

  tag.setAttribute('href', href);

  return {
    element: tag,
    existedBefore,
    restore: () => {
      if (existedBefore) {
        if (previousHref === null) {
          tag.removeAttribute('href');
        } else {
          tag.setAttribute('href', previousHref);
        }
      } else {
        tag.remove();
      }
    }
  };
}

export function restoreManagedElements(elements: ManagedElement[]) {
  elements.forEach((item) => item.restore());
}

export type SeoMetaInput = {
  title: string;
  description: string;
  canonicalUrl: string;
  robots?: string;
  ogImage?: string;
  ogType?: string;
};

// Only used by the synchronous build-time renderer. Runtime SEO remains an effect.
type SeoSnapshot = { meta?: SeoMetaInput; schema?: unknown };
let activeSnapshot: SeoSnapshot | undefined;

export function captureSeoSnapshot(render: () => string) {
  if (activeSnapshot) throw new Error('Nested SEO snapshot');
  const snapshot: SeoSnapshot = {};
  activeSnapshot = snapshot;
  try {
    const html = render();
    if (!snapshot.meta || !snapshot.schema) throw new Error('Route did not provide SEO metadata and schema');
    return { html, meta: snapshot.meta, schema: snapshot.schema };
  } finally {
    activeSnapshot = undefined;
  }
}

export function isSeoSnapshot() {
  return activeSnapshot !== undefined;
}

/** Register a pure SEO-only effect; the build collects the same inputs without a DOM. */
export function useSeoEffect(effect: EffectCallback, dependencies: DependencyList) {
  useEffect(effect, dependencies);
  if (activeSnapshot) effect();
}

export function applySeoMeta({
  title,
  description,
  canonicalUrl,
  robots = DEFAULT_ROBOTS,
  ogImage = DEFAULT_OG_IMAGE,
  ogType = 'website'
}: SeoMetaInput): () => void {
  ogImage = new URL(ogImage, canonicalUrl).href;
  if (activeSnapshot) {
    activeSnapshot.meta = { title, description, canonicalUrl, robots, ogImage, ogType };
    return () => {};
  }
  document.title = title;

  const managedElements = [
    setManagedMetaTag('description', description),
    setManagedMetaTag('robots', robots),
    setManagedMetaTag('og:type', ogType, true),
    setManagedMetaTag('og:title', title, true),
    setManagedMetaTag('og:description', description, true),
    setManagedMetaTag('og:url', canonicalUrl, true),
    setManagedMetaTag('og:site_name', 'Cout Solutions', true),
    setManagedMetaTag('og:locale', 'pt_BR', true),
    setManagedMetaTag('twitter:card', 'summary_large_image'),
    setManagedMetaTag('twitter:title', title),
    setManagedMetaTag('twitter:description', description),
    setManagedLinkTag('canonical', canonicalUrl)
  ];

  if (ogImage) {
    managedElements.push(setManagedMetaTag('og:image', ogImage, true));
    managedElements.push(setManagedMetaTag('twitter:image', ogImage));
  }

  return () => {
    restoreManagedElements(managedElements);
    document.title = DEFAULT_SEO_TITLE;
  };
}

export function routeWebPage(title: string, description: string, canonicalUrl: string) {
  return {
    '@type': 'WebPage',
    '@id': `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: title,
    description,
    inLanguage: 'pt-BR',
    isPartOf: { '@id': 'https://www.coutsolutions.com.br/#website' }
  };
}

export function createJsonLdScript(id: string, data: unknown): () => void {
  if (activeSnapshot) {
    activeSnapshot.schema = data;
    return () => {};
  }
  // The route-level static graph must not coexist with its React replacement.
  if (id !== 'seo-static-route-schema') document.getElementById('seo-static-route-schema')?.remove();
  let scriptTag = document.querySelector<HTMLScriptElement>(`#${id}`);
  const existedBefore = Boolean(scriptTag);
  const previousContent = scriptTag?.textContent ?? null;

  if (!scriptTag) {
    scriptTag = document.createElement('script');
    scriptTag.setAttribute('id', id);
    scriptTag.setAttribute('type', 'application/ld+json');
    document.head.appendChild(scriptTag);
  }

  scriptTag.textContent = JSON.stringify(data);

  return () => {
    if (existedBefore) {
      scriptTag.textContent = previousContent;
    } else {
      scriptTag.remove();
    }
  };
}

export function restoreDefaultSeoMeta() {
  document.title = DEFAULT_SEO_TITLE;

  const ensureMeta = (name: string, content: string, isProperty = false) => {
    const attr = isProperty ? 'property' : 'name';
    let tag = document.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);

    if (!tag) {
      tag = document.createElement('meta');
      tag.setAttribute(attr, name);
      document.head.appendChild(tag);
    }

    tag.setAttribute('content', content);
  };

  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', DEFAULT_CANONICAL_URL);

  ensureMeta('description', DEFAULT_SEO_DESCRIPTION);
  ensureMeta('robots', DEFAULT_ROBOTS);
  ensureMeta('og:title', DEFAULT_SEO_TITLE, true);
  ensureMeta('og:description', DEFAULT_SEO_DESCRIPTION, true);
  ensureMeta('og:url', DEFAULT_CANONICAL_URL, true);
  ensureMeta('og:image', DEFAULT_OG_IMAGE, true);
  ensureMeta('twitter:title', DEFAULT_SEO_TITLE);
  ensureMeta('twitter:description', DEFAULT_SEO_DESCRIPTION);
  ensureMeta('twitter:image', DEFAULT_OG_IMAGE);
}
