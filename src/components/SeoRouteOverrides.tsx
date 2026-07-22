import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

type SeoOverride = {
  title: string;
  description: string;
  canonical: string;
};

const seoOverrides: Record<string, SeoOverride> = {
  '/criacao-de-sites-em-niteroi': {
    title: 'Criação de Sites em Niterói para Empresas | Cout Solutions',
    description: 'Criação de sites em Niterói com SEO, experiência mobile, copy e mensuração para empresas que querem transformar visitas em contatos qualificados.',
    canonical: 'https://www.coutsolutions.com.br/criacao-de-sites-em-niteroi'
  },
  '/servicos/criacao-de-sites': {
    title: 'Criação de Sites Profissionais e Landing Pages | Cout Solutions',
    description: 'Sites profissionais e landing pages para empresas, com arquitetura comercial, SEO técnico, experiência mobile, formulários e mensuração de conversões.',
    canonical: 'https://www.coutsolutions.com.br/servicos/criacao-de-sites'
  },
  '/agencia-de-marketing-em-niteroi': {
    title: 'Agência de Marketing Digital em Niterói | Cout Solutions',
    description: 'Agência de marketing digital em Niterói para empresas que precisam de SEO local, sites, tráfego pago, automação e IA para gerar contatos qualificados.',
    canonical: 'https://www.coutsolutions.com.br/agencia-de-marketing-em-niteroi'
  }
};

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
