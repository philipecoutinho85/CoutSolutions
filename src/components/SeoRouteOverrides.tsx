import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

type SeoOverride = {
  title: string;
  description: string;
  canonical: string;
};

const seoOverrides: Record<string, SeoOverride> = {
  '/agencia-de-marketing-em-niteroi': {
    title: 'Agência de Marketing em Niterói | Estratégia, SEO e Sites',
    description:
      'Agência de marketing em Niterói para empresas que querem crescer com estratégia digital, SEO, sites profissionais, tráfego pago, automação e IA.',
    canonical: 'https://www.coutsolutions.com.br/agencia-de-marketing-em-niteroi'
  },
  '/criacao-de-sites-em-niteroi': {
    title: 'Criação de Sites em Niterói | Site Profissional que Gera Leads',
    description:
      'Criação de sites em Niterói para empresas que querem um site profissional, rápido, estratégico e preparado para SEO, tráfego pago e geração de leads.',
    canonical: 'https://www.coutsolutions.com.br/criacao-de-sites-em-niteroi'
  },
  '/seo-em-niteroi': {
    title: 'SEO em Niterói | Apareça no Google e Gere Leads Qualificados',
    description:
      'SEO em Niterói para empresas que querem aparecer no Google, corrigir problemas técnicos, fortalecer presença digital e gerar oportunidades qualificadas.',
    canonical: 'https://www.coutsolutions.com.br/seo-em-niteroi'
  },
  '/trafego-pago-em-niteroi': {
    title: 'Tráfego Pago em Niterói | Google Ads, Meta Ads e Leads',
    description:
      'Tráfego pago em Niterói para empresas que querem campanhas estratégicas no Google Ads e Meta Ads, com página, mensuração e foco em leads qualificados.',
    canonical: 'https://www.coutsolutions.com.br/trafego-pago-em-niteroi'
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
