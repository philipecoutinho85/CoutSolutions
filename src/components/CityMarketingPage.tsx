import { useEffect, useState, type ReactNode } from 'react';
import { ArrowRight, Target, Globe, Search, TrendingUp, Cpu, CheckCircle2, ChevronDown, ChevronUp, MapPin, Award, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { applySeoMeta, createJsonLdScript, restoreDefaultSeoMeta } from '../lib/seoMeta';

type Faq = { question: string; answer: string };
type Service = { title: string; description: string; icon: typeof Target };

export type CityMarketingPageProps = {
  cityName: string;
  routePath: string;
  metaTitle: string;
  metaDescription: string;
  badge: string;
  heroTitle: string;
  heroDescription: string;
  heroNote: string;
  heroVisual?: ReactNode;
  contextTitle: string;
  contextText: string;
  decisionSection?: ReactNode;
  servicesIntro: string;
  differentiationTitle: string;
  differentiationText: string;
  authorityTitle: string;
  authorityText: string;
  localTitle: string;
  localText: string;
  areaServed: string[];
  serviceTypes: string[];
  reasons: string[];
  services?: Service[];
  faqs?: Faq[];
};

const defaultServices: Service[] = [
  { icon: Target, title: 'Estratégia de marketing digital', description: 'Planejamento com foco em posicionamento, mensagem, canais, direção estratégica e fortalecimento da presença digital da empresa.' },
  { icon: Globe, title: 'Criação de sites profissionais', description: 'Sites institucionais e páginas comerciais com foco em imagem, clareza, performance, SEO e geração de oportunidades.' },
  { icon: Search, title: 'SEO e presença no Google', description: 'Otimização técnica e conteúdo para que a empresa seja encontrada por pessoas com intenção real de contratação.' },
  { icon: TrendingUp, title: 'Tráfego pago e performance', description: 'Campanhas em mídia paga com página de destino, mensuração e leitura comercial para reduzir desperdício de verba.' },
  { icon: Cpu, title: 'Inteligência artificial e automações', description: 'Fluxos inteligentes para organizar atendimento, qualificação de leads, produção de conteúdo e rotinas operacionais.' }
];

function buildFaqs(cityName: string): Faq[] {
  return [
    { question: `Como a Cout Solutions adapta marketing digital para empresas em ${cityName}?`, answer: `Quando nenhuma lista específica de perguntas é informada, a página usa este FAQ base para explicar que a estratégia considera localização, serviço oferecido, intenção de busca e capacidade de atendimento da empresa em ${cityName}.` },
    { question: `Quais frentes digitais costumam ser avaliadas em ${cityName}?`, answer: `A análise passa por site, SEO local, páginas comerciais, mídia paga, conteúdo, canais de contato, dados e possíveis automações para melhorar a jornada entre pesquisa, confiança e solicitação de orçamento.` },
    { question: `O atendimento fica restrito a negócios localizados em ${cityName}?`, answer: `Não. A Cout Solutions pode atender empresas de outras regiões, mas esta estrutura foi criada para organizar uma comunicação mais próxima de quem procura apoio de marketing relacionado a ${cityName}.` },
    { question: `Quando uma empresa de ${cityName} deve rever site, SEO e campanhas?`, answer: `O momento costuma chegar quando a empresa depende de indicação, recebe contatos pouco qualificados, aparece mal no Google ou não consegue medir quais canais realmente trazem oportunidades comerciais.` },
    { question: `A inteligência artificial pode entrar no projeto digital em ${cityName}?`, answer: `Sim. A IA pode apoiar organização de atendimento, qualificação de leads, rotinas de conteúdo e leitura de dados, sempre conectada ao objetivo comercial e não como recurso isolado.` }
  ];
}

function getBreadcrumbName(cityName: string) {
  return cityName === 'Rio de Janeiro' ? 'Agência de Marketing no Rio de Janeiro' : `Agência de Marketing em ${cityName}`;
}

export default function CityMarketingPage({ cityName, routePath, metaTitle, metaDescription, badge, heroTitle, heroDescription, heroNote, heroVisual, contextTitle, contextText, decisionSection, servicesIntro, differentiationTitle, differentiationText, authorityTitle, authorityText, localTitle, localText, areaServed, serviceTypes, reasons, services = defaultServices, faqs = buildFaqs(cityName) }: CityMarketingPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const canonicalUrl = `https://www.coutsolutions.com.br${routePath}`;
  const breadcrumbName = getBreadcrumbName(cityName);
  const hasHeroVisual = Boolean(heroVisual);
  const usesNiteroiArtwork = routePath === '/agencia-de-marketing-em-niteroi';

  useEffect(() => {
    const cleanupSeo = applySeoMeta({ title: metaTitle, description: metaDescription, canonicalUrl });
    const staticRouteSchema = document.querySelector<HTMLScriptElement>('#seo-static-route-schema');
    const staticSchemaMatchesRoute = staticRouteSchema?.dataset.route === routePath;

    if (staticRouteSchema && !staticSchemaMatchesRoute) {
      staticRouteSchema.remove();
    }

    const cleanupJsonLd = staticSchemaMatchesRoute
      ? () => staticRouteSchema?.remove()
      : createJsonLdScript(`json-ld-marketing-${routePath.replace(/[^a-z0-9]/gi, '-').toLowerCase()}`, {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'ProfessionalService',
              '@id': `${canonicalUrl}#professional-service`,
              name: badge,
              url: canonicalUrl,
              description: metaDescription,
              areaServed,
              foundingDate: '2015',
              serviceType: serviceTypes,
              provider: {
                '@id': 'https://www.coutsolutions.com.br/#organization',
                '@type': 'Organization',
                name: 'Cout Solutions',
                url: 'https://www.coutsolutions.com.br/'
              }
            },
            {
              '@type': 'FAQPage',
              '@id': `${canonicalUrl}#faq`,
              mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } }))
            },
            {
              '@type': 'BreadcrumbList',
              '@id': `${canonicalUrl}#breadcrumb`,
              itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.coutsolutions.com.br/' }, { '@type': 'ListItem', position: 2, name: breadcrumbName, item: canonicalUrl }]
            }
          ]
        });

    return () => {
      cleanupJsonLd();
      cleanupSeo();
      restoreDefaultSeoMeta();
    };
  }, [areaServed, badge, breadcrumbName, canonicalUrl, faqs, metaDescription, metaTitle, routePath, serviceTypes]);

  return (
    <div className="flex flex-col w-full">
      {usesNiteroiArtwork ? (
        <section id="marketing-niteroi-artwork-hero" className="marketing-niteroi-artwork-hero" aria-labelledby="marketing-niteroi-artwork-title">
          <img className="marketing-niteroi-artwork-image" src="/images/marketing-niteroi-orbita-hero.webp?v=20260912-header-final" alt="" aria-hidden="true" fetchPriority="high" />

          <div className="marketing-niteroi-artwork-hotspots" aria-label="Navegação da primeira dobra">
            <Link className="marketing-niteroi-hotspot marketing-niteroi-hotspot-logo" to="/" aria-label="Cout Solutions" />
            <Link className="marketing-niteroi-hotspot marketing-niteroi-hotspot-home" to="/" aria-label="Home" />
            <Link className="marketing-niteroi-hotspot marketing-niteroi-hotspot-services" to="/servicos" aria-label="Serviços" />
            <Link className="marketing-niteroi-hotspot marketing-niteroi-hotspot-about" to="/sobre-a-cout-solutions" aria-label="Sobre" />
            <Link className="marketing-niteroi-hotspot marketing-niteroi-hotspot-content" to="/insights" aria-label="Conteúdo" />
            <Link className="marketing-niteroi-hotspot marketing-niteroi-hotspot-contact" to="/#contact" aria-label="Contato" />
            <Link className="marketing-niteroi-hotspot marketing-niteroi-hotspot-top-cta" to="/#contact" aria-label="Fale com um especialista" />
            <Link className="marketing-niteroi-hotspot marketing-niteroi-hotspot-main-cta" to="/#contact" aria-label="Fale com um especialista" />
            <a className="marketing-niteroi-hotspot marketing-niteroi-hotspot-explore" href="#conteudo-marketing-niteroi" aria-label="Explorar conteúdo" />
          </div>

          <div className="marketing-niteroi-mobile-copy">
            <span className="marketing-niteroi-mobile-badge"><MapPin className="h-4 w-4" />{badge}</span>
            <h1 id="marketing-niteroi-artwork-title" dangerouslySetInnerHTML={{ __html: heroTitle }} />
            <p>{heroDescription}</p>
            <Link to="/#contact" className="marketing-niteroi-mobile-cta">Fale com um Especialista <ArrowRight className="h-5 w-5" /></Link>
            <p className="marketing-niteroi-mobile-note">{heroNote}</p>
          </div>

          <div className="marketing-niteroi-semantic-copy">
            <span>{badge}</span>
            <h1 dangerouslySetInnerHTML={{ __html: heroTitle }} />
            <p>{heroDescription}</p>
            <p>{heroNote}</p>
          </div>
        </section>
      ) : (
        <section className="relative flex flex-col justify-center px-6 py-20 lg:px-20 lg:py-32 min-h-[80vh] overflow-hidden bg-slate-50 dark:bg-slate-950">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(253,54,97,0.08),transparent_50%)]" />
          <div className={`mx-auto w-full relative z-10 animate-in fade-in slide-in-from-bottom-4 duration-700 ${hasHeroVisual ? 'max-w-7xl grid grid-cols-1 items-center gap-12 text-left lg:grid-cols-[1fr_0.9fr]' : 'max-w-[1000px] text-center'}`}>
            <div className={hasHeroVisual ? 'flex flex-col items-start' : ''}>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#fd3661]/10 px-4 py-1.5 text-sm font-bold uppercase tracking-wider text-[#fd3661] mb-6"><MapPin className="h-4 w-4" />{badge}</span>
              <h1 className={`text-4xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white mb-6 ${hasHeroVisual ? 'max-w-4xl' : ''}`} dangerouslySetInnerHTML={{ __html: heroTitle }} />
              <p className={`text-lg font-normal leading-relaxed text-slate-600 sm:text-xl dark:text-slate-400 mb-10 ${hasHeroVisual ? 'max-w-2xl' : 'mx-auto max-w-3xl'}`}>{heroDescription}</p>
              <div className={`flex flex-col sm:flex-row items-center gap-4 ${hasHeroVisual ? 'justify-start' : 'justify-center'}`}><Link to="/#contact" className="group flex h-14 w-full sm:w-auto min-w-[220px] items-center justify-center gap-2 rounded-lg bg-[#fd3661] px-8 text-lg font-bold text-white transition-all hover:bg-red-600 hover:shadow-lg hover:shadow-[#fd3661]/25"><span>Fale com um Especialista</span><ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" /></Link></div>
              <p className={`mt-8 text-sm font-medium text-slate-500 dark:text-slate-400 ${hasHeroVisual ? 'max-w-2xl' : ''}`}>{heroNote}</p>
            </div>
            {heroVisual && <div className="relative w-full">{heroVisual}</div>}
          </div>
        </section>
      )}

      <section id={usesNiteroiArtwork ? 'conteudo-marketing-niteroi' : undefined} className="bg-white px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-900"><div className="mx-auto max-w-4xl text-center"><h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white mb-6">{contextTitle}</h2><p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400">{contextText}</p></div></section>

      {decisionSection}

      <section className="bg-slate-50 px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-950/50"><div className="mx-auto max-w-7xl"><div className="mb-16 text-center max-w-3xl mx-auto"><h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white mb-6">O que a Cout Solutions pode fazer pela sua empresa</h2><p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400">{servicesIntro}</p></div><div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">{services.map((service) => { const Icon = service.icon; return <div key={service.title} className="group relative flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:border-[#fd3661]/50 hover:shadow-lg hover:shadow-[#fd3661]/5 dark:border-slate-800 dark:bg-slate-900"><div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-50 text-slate-900 transition-colors group-hover:bg-[#fd3661] group-hover:text-white dark:bg-slate-800 dark:text-slate-100"><Icon className="h-6 w-6" /></div><h3 className="text-xl font-bold leading-tight text-slate-900 transition-colors group-hover:text-[#fd3661] dark:text-white">{service.title}</h3><p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">{service.description}</p></div>; })}</div></div></section>

      <section className="bg-white px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-900"><div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"><div className="flex flex-col gap-6"><div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#fd3661]/10 text-[#fd3661]"><ShieldCheck className="h-6 w-6" /></div><h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">{differentiationTitle}</h2><p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400">{differentiationText}</p></div><div className="flex flex-col gap-6"><div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#fd3661]/10 text-[#fd3661]"><Award className="h-6 w-6" /></div><h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">{authorityTitle}</h2><p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400">{authorityText}</p></div></div></section>

      <section className="bg-slate-900 px-6 py-20 lg:px-20 lg:py-24 text-white relative overflow-hidden"><div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_100%,rgba(253,54,97,0.15),transparent_50%)]" /><div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10"><div className="flex flex-col gap-6"><h2 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">{localTitle}</h2><p className="text-lg leading-relaxed text-slate-300">{localText}</p></div><div className="flex flex-col gap-8 bg-slate-800/50 p-8 rounded-2xl border border-slate-700 backdrop-blur-sm"><h3 className="text-2xl font-bold">Por que escolher a Cout Solutions</h3><ul className="flex flex-col gap-4">{reasons.map((item) => <li key={item} className="flex items-center gap-3 text-lg text-slate-200"><CheckCircle2 className="h-6 w-6 text-[#fd3661] flex-shrink-0" /><span>{item}</span></li>)}</ul></div></div></section>

      <section className="bg-slate-50 px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-950/50"><div className="mx-auto max-w-3xl"><div className="mb-12 text-center"><h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">Perguntas frequentes sobre agência de marketing em {cityName}</h2></div><div className="flex flex-col gap-4">{faqs.map((faq, index) => <div key={faq.question} className="rounded-xl border border-slate-200 bg-white overflow-hidden transition-all dark:border-slate-800 dark:bg-slate-900"><button onClick={() => setOpenFaq(openFaq === index ? null : index)} className="flex w-full items-center justify-between p-6 text-left focus:outline-none"><span className="text-lg font-bold text-slate-900 dark:text-white pr-4">{faq.question}</span>{openFaq === index ? <ChevronUp className="h-5 w-5 text-[#fd3661] flex-shrink-0" /> : <ChevronDown className="h-5 w-5 text-slate-400 flex-shrink-0" />}</button><AnimatePresence>{openFaq === index && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}><div className="px-6 pb-6 text-base leading-relaxed text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-4">{faq.answer}</div></motion.div>}</AnimatePresence></div>)}</div></div></section>
    </div>
  );
}
