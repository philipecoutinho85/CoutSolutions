import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { astraHomeMarkup } from '../content/astra-home/index.js';
import { initAstraHome } from '../lib/astraHomeRuntime.js';
import { applySeoMeta, createJsonLdScript } from '../lib/seoMeta';
import '../styles/experience-home.css';

const legacyHashes: Record<string, string> = {
  '#home': 'inicio',
  '#services': 'solucoes',
  '#about': 'sobre',
  '#content': 'insights'
};

// Keep the injected Astra DOM stable across hash-only navigation. React compares
// this object by reference; recreating it on every render can replace the DOM
// nodes that the immersive runtime has already wired with observers/listeners.
const astraHomeHtml = { __html: astraHomeMarkup };

export default function Home() {
  const location = useLocation();
  const navigate = useNavigate();
  const experienceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cleanupSeo = applySeoMeta({
      title: 'Cout Solutions | Marketing, Tecnologia e Experiências Digitais',
      description: 'A Cout Solutions conecta marketing, tecnologia, experiência, dados e automação para transformar complexidade digital em valor, eficiência e crescimento.',
      canonicalUrl: 'https://www.coutsolutions.com.br/',
      ogImage: 'https://www.coutsolutions.com.br/logo.svg'
    });
    const cleanupJsonLd = createJsonLdScript('json-ld-home-experience', {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': 'https://www.coutsolutions.com.br/#homepage',
          url: 'https://www.coutsolutions.com.br/',
          name: 'Cout Solutions | Marketing, Tecnologia e Experiências Digitais',
          description: 'Marketing, tecnologia, experiência, dados e automação conectados para resolver desafios digitais e gerar valor para o negócio.',
          inLanguage: 'pt-BR',
          isPartOf: { '@id': 'https://www.coutsolutions.com.br/#website' },
          about: { '@id': 'https://www.coutsolutions.com.br/#organization' }
        },
        {
          '@type': 'ItemList',
          '@id': 'https://www.coutsolutions.com.br/#home-services',
          name: 'Soluções da Cout Solutions',
          itemListElement: [
            ['Estratégia', '#solucoes'],
            ['Experiências Web', '/servicos/criacao-de-sites'],
            ['Tecnologia e Automação', '/servicos/automacao-com-ia'],
            ['Performance', '/servicos/trafego-pago']
          ].map(([name, path], index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name,
            url: `https://www.coutsolutions.com.br/${path.startsWith('#') ? path : path.replace(/^\//, '')}`
          }))
        }
      ]
    });
    return () => {
      cleanupJsonLd();
      cleanupSeo();
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.add('cout-astra-active');
    document.body.classList.add('cout-astra-active');
    const cleanup = initAstraHome(experienceRef.current, () => {
      navigate({ pathname: '/', search: location.search, hash: 'contact' });
    });
    return () => {
      cleanup();
      document.documentElement.classList.remove('cout-astra-active');
      document.body.classList.remove('cout-astra-active');
    };
  }, [location.search, navigate]);

  useEffect(() => {
    const id = legacyHashes[location.hash];
    if (!id) return;
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }));
    return () => cancelAnimationFrame(frame);
  }, [location.hash]);

  return <div ref={experienceRef} className="cout-astra-experience" dangerouslySetInnerHTML={astraHomeHtml} />;
}
