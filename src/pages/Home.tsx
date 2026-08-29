import { useEffect } from 'react';
import { ArrowRight, CheckCircle2, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import ClientHistoryMarquee from '../components/ClientHistoryMarquee';
import CommercialEvidence from '../components/CommercialEvidence';
import GoogleTestimonials from '../components/GoogleTestimonials';
import HomeFaq, { faqItems } from '../components/HomeFaq';
import HorizontalMethod from '../components/HorizontalMethod';
import IdealClientFit from '../components/IdealClientFit';
import InsightsShowcase from '../components/InsightsShowcase';
import PremiumAbout from '../components/PremiumAbout';
import PremiumHero from '../components/PremiumHero';
import PremiumServices from '../components/PremiumServices';
import { applySeoMeta, createJsonLdScript } from '../lib/seoMeta';
import Services from './Services';

const localSeoLinks = [
  {
    label: 'Cases reais e provas comerciais',
    description: 'Projetos documentados para mostrar como estratégia, páginas, mensuração e integrações são aplicadas na prática.',
    path: '/cases'
  },
  {
    label: 'Criação de sites institucionais e landing pages',
    description: 'Estrutura profissional com experiência mobile, conteúdo, SEO, conversão e mensuração.',
    path: '/servicos/criacao-de-sites'
  },
  {
    label: 'SEO em Niterói para empresas prestadoras de serviço',
    description: 'Conteúdo, técnica e páginas locais para aproximar a empresa de buscas com intenção comercial.',
    path: '/seo-em-niteroi'
  },
  {
    label: 'Tráfego pago com página e rastreamento',
    description: 'Campanhas conectadas à jornada de captação, aos eventos e ao processo de atendimento comercial.',
    path: '/trafego-pago-em-niteroi'
  }
];

const serviceSchemaItems = [
  ['Sites e landing pages', '/servicos/criacao-de-sites'],
  ['SEO', '/servicos/seo'],
  ['Tráfego pago', '/servicos/trafego-pago'],
  ['Mensuração e estruturação de leads', '/cases/funil-digital-rastreamento-origem'],
  ['Automação com inteligência artificial', '/servicos/automacao-com-ia'],
  ['Aplicativos sob demanda', '/servicos/aplicativos-mobile'],
  ['Integrações e soluções em nuvem', '/servicos/solucoes-em-nuvem']
];

export default function Home() {
  useEffect(() => {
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

    return () => {
      cleanupJsonLd();
      cleanupSeo();
    };
  }, []);

  return (
    <div className="flex w-full flex-col bg-white text-slate-950">
      <PremiumHero />
      <PremiumServices />
      <IdealClientFit />
      <HorizontalMethod />

      <section className="bg-white px-6 py-20 lg:px-10 lg:py-28" aria-labelledby="local-authority-title">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <span className="section-badge"><Search className="h-4 w-4" /> Presença digital com intenção de busca</span>
            <h2 id="local-authority-title" className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.04em] text-slate-950 sm:text-5xl">
              Ser encontrado é apenas o começo da jornada.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              O visitante precisa entender a oferta, confiar na empresa e encontrar um caminho claro para avançar. Por isso, busca orgânica, mídia, página, formulário, rastreamento e atendimento precisam operar como uma única estrutura comercial.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {localSeoLinks.map((item) => (
              <Link key={item.path} to={item.path} className="group flex min-h-56 flex-col rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6 transition-all hover:-translate-y-1 hover:border-slate-300 hover:bg-white hover:shadow-[0_22px_65px_rgba(15,23,42,0.08)]">
                <CheckCircle2 className="h-6 w-6 text-[#fd3661]" />
                <h3 className="mt-6 text-lg font-semibold leading-snug tracking-[-0.02em] text-slate-950">{item.label}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{item.description}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-950 transition-colors group-hover:text-[#fd3661]">Conhecer página <ArrowRight className="h-4 w-4" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CommercialEvidence />
      <ClientHistoryMarquee />
      <PremiumAbout />
      <GoogleTestimonials />
      <InsightsShowcase />
      <HomeFaq />

      <div className="premium-services-tail hide-legacy-method">
        <Services />
      </div>
    </div>
  );
}
