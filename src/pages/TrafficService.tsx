import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Check,
  ChevronDown,
  CircleDollarSign,
  Crosshair,
  Gauge,
  Layers3,
  Megaphone,
  MousePointerClick,
  Pause,
  Play,
  Radar,
  ScanSearch,
  Sparkles,
  UsersRound,
  Workflow,
} from 'lucide-react';
import { applySeoMeta, createJsonLdScript, restoreDefaultSeoMeta, useSeoEffect, isSeoSnapshot, routeWebPage } from '../lib/seoMeta';
import '../styles/traffic-service-premium.css';

const canonicalUrl = 'https://www.coutsolutions.com.br/servicos/trafego-pago';
const metaTitle = 'Tráfego Pago para Empresas | Google Ads e Meta Ads — Cout Solutions';
const metaDescription = 'Gestão de tráfego pago para empresas que precisam gerar leads, vendas e oportunidades com campanhas estruturadas em Google Ads e Meta Ads.';

const chapters = ['inicio', 'diagnostico', 'sistema', 'mensuracao', 'metodo', 'autoridade', 'faq', 'contato'];

const architecture = [
  ['01', 'Intenção', 'Entender a demanda e a decisão que precisa acontecer.'],
  ['02', 'Campanha', 'Conectar público, oferta, mensagem, criativo e verba.'],
  ['03', 'Experiência', 'Conduzir o clique por uma página coerente e objetiva.'],
  ['04', 'Oportunidade', 'Validar origem, qualidade do contato e avanço comercial.'],
];

const capabilities = [
  {
    index: '01',
    icon: ScanSearch,
    title: 'Estratégia de mídia',
    description: 'Objetivo, canais, intenção, público, orçamento e critérios de decisão definidos antes da campanha entrar no ar.',
  },
  {
    index: '02',
    icon: Megaphone,
    title: 'Criativos e mensagem',
    description: 'Anúncios construídos para gerar entendimento e interesse real, não apenas aumentar volume de cliques.',
  },
  {
    index: '03',
    icon: MousePointerClick,
    title: 'Landing pages',
    description: 'Páginas alinhadas à promessa do anúncio, com hierarquia clara, velocidade, prova e próximo passo objetivo.',
  },
  {
    index: '04',
    icon: BarChart3,
    title: 'Tracking e leitura comercial',
    description: 'Eventos, origem e qualidade dos leads conectados para diferenciar interação, contato e oportunidade.',
  },
];

const operatingLoop = [
  ['01', 'Diagnosticar', 'Oferta, dados, histórico, processo comercial e capacidade de atendimento.'],
  ['02', 'Estruturar', 'Conta, campanhas, públicos, criativos, páginas e eventos de conversão.'],
  ['03', 'Ativar', 'Distribuição de verba com controle, hipóteses claras e sinais de aprendizagem.'],
  ['04', 'Interpretar', 'Leitura conjunta de mídia, comportamento, qualidade dos leads e vendas.'],
  ['05', 'Otimizar', 'Ajustes de verba, segmentação, mensagem, página e processo conforme evidências.'],
];

const reasons = [
  'Operação digital desde 2015',
  'Campanha tratada como parte de um sistema comercial',
  'Google Ads, Meta Ads, páginas e mensuração na mesma estratégia',
  'Critérios de decisão documentados antes de ampliar investimento',
  'Leitura de qualidade além do volume de leads',
  'Estrutura preparada para CRM, automações e evolução contínua',
];

const faqs = [
  {
    question: 'Tráfego pago gera resultado rápido?',
    answer: 'Pode produzir sinais mais rápidos do que canais orgânicos, mas velocidade não substitui estrutura. Oferta, página, criativos, segmentação, verba, mensuração e atendimento influenciam diretamente o resultado.',
  },
  {
    question: 'A Cout Solutions trabalha com Google Ads e Meta Ads?',
    answer: 'Sim. A estratégia pode combinar Google Ads e Meta Ads conforme a intenção do público, o ciclo de compra, a oferta e o objetivo comercial da empresa.',
  },
  {
    question: 'Preciso de uma landing page para anunciar?',
    answer: 'Na maioria dos projetos, uma página dedicada aumenta a coerência entre anúncio e oferta, reduz dispersão e facilita a mensuração. A decisão depende da qualidade da estrutura atual e do objetivo da campanha.',
  },
  {
    question: 'Como saber se a campanha está funcionando?',
    answer: 'Além de custo por clique e custo por lead, é preciso acompanhar taxa de conversão, origem, qualidade dos contatos, avanço no funil e impacto comercial. Métricas de mídia isoladas não contam a história completa.',
  },
  {
    question: 'É possível começar com uma verba menor?',
    answer: 'Sim, desde que a expectativa seja proporcional e exista volume suficiente para aprender. O orçamento deve considerar mercado, região, objetivo, concorrência, ciclo de venda e capacidade de atendimento.',
  },
  {
    question: 'A Cout Solutions também cuida da mensuração?',
    answer: 'Sim. Eventos de conversão, origem, formulários, páginas e leitura do funil fazem parte da estrutura necessária para tomar decisões com mais segurança.',
  },
];

function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <div className="tp-section-label" aria-hidden="true">
      <span>{index}</span>
      <i />
      <strong>{children}</strong>
    </div>
  );
}

export default function TrafficService() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [motionPaused, setMotionPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const heroRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const scene = sceneRef.current;
    if (!hero || !scene) return;

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let inView = true;

    // Size the photograph and its light layers together so they remain aligned
    // at every aspect ratio. Small overscan avoids the previous 16% enlargement.
    const fitScene = () => {
      const width = Math.max(hero.clientWidth, hero.clientHeight * (1672 / 941)) + 48;
      const height = width * (941 / 1672);
      const horizontalFocus = hero.clientWidth <= 760 ? 0.7 : 0.62;
      scene.style.width = `${width}px`;
      scene.style.height = `${height}px`;
      scene.style.left = `${(hero.clientWidth - width) * horizontalFocus}px`;
      scene.style.top = `${(hero.clientHeight - height) / 2}px`;
    };
    const canAnimate = () => !motionPaused && !preference.matches && !document.hidden && inView;
    const syncPlayback = () => {
      hero.dataset.motion = canAnimate() ? 'running' : 'paused';
      if (!canAnimate()) scene.style.transform = '';
    };

    const render = () => {
      frame = 0;
      if (!canAnimate()) return;
      const bounds = hero.getBoundingClientRect();
      if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;
      const scrollDepth = Math.min(7, Math.max(0, -bounds.top * 0.018));
      scene.style.transform = `translate3d(${pointerX}px, ${scrollDepth + pointerY}px, 0)`;
    };
    const schedule = () => {
      if (canAnimate() && !frame) frame = window.requestAnimationFrame(render);
    };
    const move = (event: PointerEvent) => {
      if (!finePointer.matches || !canAnimate()) return;
      const bounds = hero.getBoundingClientRect();
      pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * -10;
      pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * -6;
      schedule();
    };
    const reset = () => { pointerX = 0; pointerY = 0; schedule(); };
    const syncPreference = () => { setReducedMotion(preference.matches); reset(); syncPlayback(); };
    const syncVisibility = () => { syncPlayback(); schedule(); };
    const resize = () => { fitScene(); schedule(); };
    const visibilityObserver = 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; syncVisibility(); })
      : null;
    const resizeObserver = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;

    fitScene();
    syncPlayback();
    visibilityObserver?.observe(hero);
    resizeObserver?.observe(hero);

    hero.addEventListener('pointermove', move, { passive: true });
    hero.addEventListener('pointerleave', reset);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', resize, { passive: true });
    preference.addEventListener('change', syncPreference);
    document.addEventListener('visibilitychange', syncVisibility);
    schedule();
    return () => {
      window.cancelAnimationFrame(frame);
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', reset);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', resize);
      preference.removeEventListener('change', syncPreference);
      document.removeEventListener('visibilitychange', syncVisibility);
      visibilityObserver?.disconnect();
      resizeObserver?.disconnect();
      scene.style.transform = '';
    };
  }, [motionPaused]);

  useSeoEffect(() => {
    const cleanupSeo = applySeoMeta({ title: metaTitle, description: metaDescription, canonicalUrl });
    const cleanupJsonLd = createJsonLdScript('json-ld-traffic-service-premium', {
      '@context': 'https://schema.org',
      '@graph': [
        routeWebPage(metaTitle, metaDescription, canonicalUrl),
        {
          '@type': 'Service',
          '@id': `${canonicalUrl}#service`,
          name: 'Gestão de Tráfego Pago e Performance',
          url: canonicalUrl,
          description: metaDescription,
          serviceType: ['Google Ads', 'Meta Ads', 'Gestão de tráfego pago', 'Mídia de performance', 'Otimização de conversão'],
          areaServed: ['Brasil'],
          provider: {
            '@id': 'https://www.coutsolutions.com.br/#organization',
            '@type': 'Organization',
            name: 'Cout Solutions',
            url: 'https://www.coutsolutions.com.br/',
          },
        },
        {
          '@type': 'FAQPage',
          '@id': `${canonicalUrl}#faq`,
          mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumb`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.coutsolutions.com.br/' },
            { '@type': 'ListItem', position: 2, name: 'Tráfego Pago', item: canonicalUrl },
          ],
        },
      ],
    });

    return () => { cleanupJsonLd(); cleanupSeo(); restoreDefaultSeoMeta(); };
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealNodes = Array.from(document.querySelectorAll<HTMLElement>('.traffic-premium-route [data-reveal]'));
    let observer: IntersectionObserver | null = null;

    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealNodes.forEach((node) => node.classList.add('is-visible'));
    } else {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer?.unobserve(entry.target);
          }
        });
      }, { threshold: 0.01, rootMargin: '0px 0px -24px 0px' });
      revealNodes.forEach((node) => observer?.observe(node));
    }

    return () => {
      observer?.disconnect();
    };
  }, []);

  return (
    <div className="traffic-premium-route">
      <aside className="tp-chapter-rail" aria-label="Navegação por capítulos">
        {chapters.map((id, index) => (
          <a key={id} href={`#${id}`} aria-label={`Ir ao capítulo ${index + 1}`}>
            <span>{String(index + 1).padStart(2, '0')}</span>
          </a>
        ))}
      </aside>

      <section ref={heroRef} className="tp-hero" id="inicio" aria-labelledby="traffic-hero-title" data-motion="paused">
        <div ref={sceneRef} className="tp-hero-scene" aria-hidden="true">
          <div className="tp-hero-artwork">
          <img
            src="/images/traffic-immersive-hq-1672.webp"
            srcSet="/images/traffic-immersive-hq-960.webp 960w, /images/traffic-immersive-hq-1672.webp 1672w"
            sizes="(max-aspect-ratio: 1672/941) 180vh, 102vw"
            width="1672"
            height="941"
            alt=""
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
          <svg className="tp-hero-lights" viewBox="0 0 1672 941" fill="none" focusable="false">
            <defs>
              <radialGradient id="tp-gateway-light"><stop stopColor="#ffadbd" stopOpacity=".8" /><stop offset=".35" stopColor="#fd3661" stopOpacity=".34" /><stop offset="1" stopColor="#fd3661" stopOpacity="0" /></radialGradient>
              <linearGradient id="tp-floor-light" x1="1238" y1="580" x2="1238" y2="941" gradientUnits="userSpaceOnUse"><stop stopColor="#ffd8e1" stopOpacity=".1" /><stop offset=".4" stopColor="#ff6386" stopOpacity=".5" /><stop offset="1" stopColor="#fd3661" stopOpacity="0" /></linearGradient>
            </defs>
            <ellipse className="tp-light-breath" cx="1230" cy="540" rx="190" ry="240" fill="url(#tp-gateway-light)" />
            <path className="tp-light-reflection" d="M1218 574 L1248 574 L1445 941 L1030 941 Z" fill="url(#tp-floor-light)" />
            <g className="tp-light-edges" stroke="#ff6e91" strokeWidth="2">
              <path d="M812 0 V504 M1034 470 V552 M1435 495 V560 M1630 349 V478" />
            </g>
            <g strokeLinecap="round">
              <path className="tp-light-travel tp-light-travel-left" pathLength="100" d="M-100 961 C295 922 730 835 1010 719 C1172 651 1226 622 1173 607 C1122 594 1138 581 1233 568" />
              <path className="tp-light-travel tp-light-travel-right" pathLength="100" d="M1770 795 C1543 720 1370 660 1277 612 C1238 591 1240 580 1233 568" />
            </g>
          </svg>
          </div>
        </div>
        <div className="tp-hero-shade" aria-hidden="true" />
        <div className="tp-wrap tp-hero-content">
          <div className="tp-eyebrow"><span /> Cout Solutions · Mídia de performance</div>
          <h1 id="traffic-hero-title"><span>Tráfego pago.</span><span>Sua marca na</span><em>hora da decisão.</em></h1>
          <div className="tp-hero-bottom">
            <p>Google Ads e Meta Ads conectados a páginas e dados. Para atrair pessoas com intenção e criar oportunidades reais para o seu negócio.</p>
            <div className="tp-hero-actions">
              <a href="/#contact" className="tp-button tp-button-primary">Quero atrair mais clientes <ArrowRight size={17} /></a>
              <a href="#metodo" className="tp-hero-explore">Conheça o método <ArrowRight size={16} /></a>
            </div>
            <div className="tp-hero-pillars" aria-label="Pilares da estratégia">
              <span><Check size={14} /> Estratégia</span>
              <span><Check size={14} /> Criativos</span>
              <span><Check size={14} /> Mensuração</span>
            </div>
          </div>
        </div>
        <div className="tp-hero-footer">
          <a href="#diagnostico">Explore a estratégia <ChevronDown size={14} /></a><i />
        </div>
        {!reducedMotion && (
          <button type="button" className="tp-motion-toggle" onClick={() => setMotionPaused((paused) => !paused)}>
            {motionPaused ? <Play size={13} /> : <Pause size={13} />}
            {motionPaused ? 'Ativar animação' : 'Pausar animação'}
          </button>
        )}
      </section>

      <div className="tp-acquisition-band">
          <div className="tp-wrap tp-signal-system" aria-label="Fluxo da estratégia de performance">
            <div className="tp-signal-live"><i /> Uma estratégia. Toda a jornada.</div>
            <div className="tp-signal-track">
              {['INTENÇÃO', 'CAMPANHA', 'PÁGINA', 'LEAD', 'RECEITA'].map((item, index) => (
                <div key={item} className="tp-signal-node"><span>{String(index + 1).padStart(2, '0')}</span><strong>{item}</strong></div>
              ))}
              <div className="tp-signal-line" aria-hidden="true" />
            </div>
          </div>
      </div>

      <section className="tp-diagnosis tp-light" id="diagnostico">
        <div className="tp-wrap" data-reveal>
          <SectionLabel index="01">DIAGNOSIS</SectionLabel>
          <div className="tp-editorial-intro">
            <div>
              <span className="tp-kicker">Resposta direta</span>
              <h2>Comprar cliques não é o mesmo que construir demanda.</h2>
            </div>
            <p>Campanhas podem gerar movimento sem gerar negócio. A diferença aparece quando intenção, oferta, criativo, página, rastreamento e atendimento funcionam como partes do mesmo sistema — e cada decisão tem um critério claro.</p>
          </div>
          <div className="tp-architecture">
            {architecture.map(([index, title, text]) => (
              <article key={index}>
                <div className="tp-architecture-head"><span>{index}</span><Crosshair size={17} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="tp-system tp-dark" id="sistema">
        <div className="tp-system-aura" aria-hidden="true" />
        <div className="tp-wrap" data-reveal>
          <SectionLabel index="02">SYSTEM</SectionLabel>
          <div className="tp-system-intro">
            <div>
              <span className="tp-kicker">Arquitetura de performance</span>
              <h2>O que a Cout Solutions estrutura na operação de mídia.</h2>
            </div>
            <p>O escopo é definido a partir do objetivo real da empresa. Canal, criativo e verba são escolhas dentro da estratégia — não a estratégia inteira.</p>
          </div>
          <div className="tp-capability-grid">
            {capabilities.map(({ index, icon: Icon, title, description }) => (
              <article key={index}>
                <div className="tp-capability-top"><span>{index}</span><Icon size={21} /></div>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="tp-measurement tp-light" id="mensuracao">
        <div className="tp-wrap" data-reveal>
          <SectionLabel index="03">MEASUREMENT</SectionLabel>
          <div className="tp-measure-layout">
            <div className="tp-measure-copy">
              <span className="tp-kicker">Leitura de negócio</span>
              <h2>O clique inicia a conversa. O resultado acontece depois.</h2>
              <p>A análise precisa atravessar a jornada inteira: anúncio, página, formulário, atendimento, qualificação e venda. Só assim é possível decidir onde manter, corrigir ou ampliar investimento.</p>
              <Link to="/ferramentas/calculadora-cac" className="tp-inline-link">Calcule o seu CAC <ArrowRight size={15} /></Link>
            </div>
            <div className="tp-measure-console" aria-label="Camadas de mensuração">
              {[
                [Radar, 'Aquisição', 'Impressões, alcance, cliques e intenção'],
                [Gauge, 'Eficiência', 'CTR, CPC, conversão, CPL e CPA'],
                [UsersRound, 'Qualidade', 'Contato válido, perfil e avanço comercial'],
                [CircleDollarSign, 'Negócio', 'Cliente, receita, CAC e retorno'],
              ].map(([Icon, label, text], index) => {
                const MetricIcon = Icon as typeof Radar;
                return (
                  <div className="tp-metric-row" key={label as string}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <MetricIcon size={19} />
                    <strong>{label as string}</strong>
                    <p>{text as string}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="tp-method tp-dark" id="metodo">
        <div className="tp-wrap" data-reveal>
          <SectionLabel index="04">OPERATING LOOP</SectionLabel>
          <div className="tp-method-heading">
            <div>
              <span className="tp-kicker">Otimização contínua</span>
              <h2>Performance é um ciclo de decisões, não uma configuração inicial.</h2>
            </div>
            <Workflow size={44} strokeWidth={1.2} aria-hidden="true" />
          </div>
          <div className="tp-loop">
            {operatingLoop.map(([index, title, text]) => (
              <article key={index}>
                <span>{index}</span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="tp-authority tp-dark" id="autoridade">
        <div className="tp-wrap" data-reveal>
          <SectionLabel index="05">GOVERNANCE</SectionLabel>
          <div className="tp-authority-frame">
            <div className="tp-authority-copy">
              <span className="tp-kicker">Operação digital / Brasil</span>
              <h2>Mídia com visão de crescimento e responsabilidade sobre a decisão.</h2>
              <p>Desde 2015, a Cout Solutions conecta marketing, tecnologia e inteligência para construir operações digitais mais claras, mensuráveis e preparadas para evoluir.</p>
              <div className="tp-platforms"><span>GOOGLE ADS</span><span>META ADS</span><span>GA4</span><span>CRM</span></div>
            </div>
            <div className="tp-reasons">
              <div className="tp-reasons-head"><Layers3 size={18} /><span>Critérios da operação</span></div>
              {reasons.map((reason, index) => (
                <div key={reason}><span>{String(index + 1).padStart(2, '0')}</span><p>{reason}</p><Check size={15} /></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="tp-faq tp-dark" id="faq">
        <div className="tp-wrap" data-reveal>
          <SectionLabel index="06">FAQ</SectionLabel>
          <div className="tp-faq-layout">
            <div className="tp-faq-copy">
              <span className="tp-kicker">Esclarecimentos comerciais</span>
              <h2>Perguntas frequentes sobre tráfego pago.</h2>
              <p>Respostas objetivas sobre canais, investimento, página, mensuração e expectativa de resultado.</p>
            </div>
            <div className="tp-faq-list">
              {faqs.map((faq, index) => {
                const isOpen = isSeoSnapshot() || openFaq === index;
                return (
                  <article className={isOpen ? 'is-open' : ''} key={faq.question}>
                    <button type="button" onClick={() => setOpenFaq(isOpen ? null : index)} aria-expanded={isOpen}>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      <strong>{faq.question}</strong>
                      <ChevronDown size={18} />
                    </button>
                    <div className="tp-faq-answer" aria-hidden={!isOpen}><p>{faq.answer}</p></div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="tp-cta tp-dark" id="contato">
        <div className="tp-cta-glow" aria-hidden="true" />
        <div className="tp-wrap" data-reveal>
          <SectionLabel index="07">NEXT CHAPTER</SectionLabel>
          <div className="tp-cta-layout">
            <h2>Sua empresa precisa de mais tráfego ou de uma operação que transforme mídia em oportunidade?</h2>
            <div>
              <Sparkles size={22} aria-hidden="true" />
              <p>Diagnóstico de campanha, página, mensuração e processo comercial em uma única visão.</p>
              <a href="/#contact" className="tp-button tp-button-primary">Solicitar diagnóstico de mídia <ArrowRight size={17} /></a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
