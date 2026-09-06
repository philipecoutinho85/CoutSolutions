import { useEffect } from 'react';
import { faqItems } from '../components/HomeFaq';
import InnovationHome from '../components/InnovationHome';
import { applySeoMeta, createJsonLdScript } from '../lib/seoMeta';

const serviceSchemaItems = [
  ['Sites e landing pages', '/servicos/criacao-de-sites'],
  ['SEO', '/servicos/seo'],
  ['Tráfego pago', '/servicos/trafego-pago'],
  ['Mensuração e estruturação de leads', '/cases/funil-digital-rastreamento-origem']
];

export default function Home() {
  useEffect(() => {
    document.getElementById('json-ld-home-static-faq')?.remove();
    const cleanupSeo = applySeoMeta({
      title: 'Agência de Marketing Digital em Niterói | Cout Solutions',
      description: 'Agência de marketing digital em Niterói desde 2015. Estratégia, sites, SEO, tráfego pago e mensuração para gerar oportunidades comerciais.',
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
          name: 'Agência de Marketing Digital em Niterói | Cout Solutions',
          description: 'Agência de marketing digital em Niterói desde 2015. Estratégia, sites, SEO, tráfego pago e mensuração para gerar oportunidades comerciais.',
          inLanguage: 'pt-BR',
          isPartOf: { '@id': 'https://www.coutsolutions.com.br/#website' },
          about: { '@id': 'https://www.coutsolutions.com.br/#organization' },
          mainEntity: { '@id': 'https://www.coutsolutions.com.br/#home-services' }
        },
        {
          '@type': 'ItemList',
          '@id': 'https://www.coutsolutions.com.br/#home-services',
          name: 'Soluções da Cout Solutions',
          itemListElement: serviceSchemaItems.map(([name, path], index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name,
            url: `https://www.coutsolutions.com.br${path}`
          }))
        },
        {
          '@type': 'FAQPage',
          '@id': 'https://www.coutsolutions.com.br/#faq',
          mainEntity: faqItems.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer }
          }))
        }
      ]
    });

    return () => { cleanupJsonLd(); cleanupSeo(); };
  }, []);
  return <InnovationHome />;
}
