import CommercialProofStrip from '../components/CommercialProofStrip';
import '../styles/marketing-niteroi-hollywood.css'
import '../styles/marketing-niteroi-final-polish.css'
import '../styles/marketing-niteroi-context-explain.css'
import '../styles/marketing-niteroi-diagnostic-fullwidth.css'
import '../styles/marketing-niteroi-mobile-spacing.css'
import '../styles/marketing-niteroi-faq-readability.css'
import '../styles/marketing-niteroi-origin-number-circles.css'
import '../styles/marketing-niteroi-desktop-alignment.css'
import '../styles/marketing-niteroi-governance-light.css'
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import MarketingBrandPortal from '../components/MarketingBrandPortal';
import { initializeMarketingSectionMotion } from '../lib/marketingSectionMotion';
import {
  ArrowRight,
  ChevronDown,
  Cpu,
  Globe2,
  Network,
  Search,
  ShieldCheck,
  Target,
  TrendingUp,
  Workflow,
} from 'lucide-react';
import { applySeoMeta, createJsonLdScript, restoreDefaultSeoMeta, useSeoEffect } from '../lib/seoMeta';
import { agencySeo } from '../data/marketingNiteroiSeoContent.js';

const canonicalUrl = 'https://www.coutsolutions.com.br/agencia-de-marketing-em-niteroi';
const metaTitle = agencySeo.title;
const metaDescription = agencySeo.description;

const areaServed = agencySeo.areaServed;
const serviceTypes = agencySeo.serviceTypes;

const criteria = [
  ['01', 'Diagnóstico do negócio', 'Objetivo, oferta, público, capacidade de atendimento e histórico de aquisição precisam ser compreendidos antes da execução.'],
  ['02', 'Prioridade de canais', 'SEO, site, mídia, CRM ou automação devem entrar na sequência certa, de acordo com o gargalo identificado.'],
  ['03', 'Mensuração e propriedade', 'Contas, dados e ativos precisam permanecer acessíveis à empresa, com indicadores ligados à jornada comercial.'],
  ['04', 'Governança e revisão', 'A estratégia deve ser revisada com base em dados, contexto e aprendizado, sem alterar várias variáveis ao mesmo tempo.'],
];

const services = [
  {
    index: '01',
    icon: Target,
    title: 'Estratégia, posicionamento e growth',
    description: 'Diagnóstico do negócio, público, oferta e concorrência, com um plano de canais e prioridades de execução.',
    className: 'mn-bento-wide',
  },
  {
    index: '02',
    icon: Globe2,
    title: 'Sites e landing pages comerciais',
    description: 'Sites e landing pages responsivas com conteúdo comercial claro, formulários, integração e rastreamento, conforme o escopo.',
    className: 'mn-bento-tall',
  },
  {
    index: '03',
    icon: Search,
    title: 'SEO, AEO e presença orgânica',
    description: 'Auditoria técnica, otimização de páginas, SEO local, Search Console e acompanhamento das buscas que geram procura real.',
    className: '',
  },
  {
    index: '04',
    icon: TrendingUp,
    title: 'Tráfego pago e performance',
    description: 'Planejamento e gestão de campanhas Google Ads e Meta Ads, conectadas a páginas de destino e conversões mensuráveis.',
    className: '',
  },
  {
    index: '05',
    icon: Cpu,
    title: 'CRM, automação e inteligência aplicada',
    description: 'Configuração de eventos, UTMs e integrações com CRM, além de automações para organizar e acompanhar os contatos.',
    className: 'mn-bento-wide',
  },
];

const reasons = [
  'Fundada em Niterói em 2015',
  'Diagnóstico antes de recomendar canais ou entregas',
  'Marketing, tecnologia, dados e automação conectados',
  'SEO, site e mídia ligados à jornada comercial',
  'Mensuração de origem, eventos e contatos confirmados',
  'Ativos e contas mantidos sob controle da empresa',
];

const faqs = agencySeo.faqs;

function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <div className="mn-section-label" aria-hidden="true">
      <span>{index}</span>
      <i />
      <strong>{children}</strong>
    </div>
  );
}

export default function MarketingNiteroi() {
  const { pathname, search } = useLocation();
  const contactTarget = { pathname, search, hash: "#contact" };
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => initializeMarketingSectionMotion(), []);

  useSeoEffect(() => {
    const cleanupSeo = applySeoMeta({
      title: metaTitle,
      description: metaDescription,
      canonicalUrl,
      ogImage: 'https://www.coutsolutions.com.br/logo.svg',
    });

    // Remova o Schema inicial antes de criar o equivalente React: evita duplicidade de FAQPage/ProfessionalService e dados obsoletos após navegação SPA.
    // createJsonLdScript replaces the initial route graph in the browser.

    const cleanupJsonLd = createJsonLdScript('json-ld-marketing-niteroi-experience', {
      '@context': 'https://schema.org',
      '@graph': [
          { '@type': 'WebPage', '@id': `${canonicalUrl}#webpage`, url: canonicalUrl, name: metaTitle, description: metaDescription, inLanguage: 'pt-BR', isPartOf: { '@id': 'https://www.coutsolutions.com.br/#website' } },
        {
          '@type': 'ProfessionalService',
          '@id': `${canonicalUrl}#professional-service`,
          name: 'Cout Solutions',
          url: canonicalUrl,
          description: metaDescription,
          areaServed,
          address: agencySeo.address,
          foundingDate: '2015',
          serviceType: serviceTypes,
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
            { '@type': 'ListItem', position: 2, name: 'Agência de Marketing em Niterói', item: canonicalUrl },
          ],
        },
      ],
    });

    return () => {
      cleanupJsonLd();
      cleanupSeo();
      restoreDefaultSeoMeta();
    };
  }, []);

  return (
    <div className="mn-hollywood mn-agency-portal-route">
      <aside className="mn-chapter-rail" aria-label="Navegação por capítulos">
        {['inicio', 'contexto', 'diagnostico', 'criterios', 'capacidades', 'sistema', 'origem', 'faq'].map((id, index) => (
          <a key={id} href={`#${id}`} aria-label={`Capítulo ${index + 1}`}><span>{String(index + 1).padStart(2, '0')}</span></a>
        ))}
      </aside>

      <section className="mn-hero" id="inicio" aria-labelledby="mn-hero-title">
        <MarketingBrandPortal />
        <div className="mn-hero-grid" aria-hidden="true" />
        <div className="mn-hero-glow" aria-hidden="true" />
        <div className="mn-wrap mn-hero-layout">
          <div className="mn-hero-copy">
            <div className="mn-eyebrow"><span /> Agência de Marketing Digital em Niterói</div>
            <h1 id="mn-hero-title">{agencySeo.headlinePrefix}</h1>
            <p className="mn-hero-lead">{agencySeo.intro}</p>
            <div className="mn-hero-actions">
              <Link to={contactTarget} className="mn-button mn-button-primary">Solicitar diagnóstico <ArrowRight size={16} /></Link>
              <a href="#contexto" className="mn-button mn-button-ghost">Entenda a abordagem <span>↓</span></a>
            </div>
            <p className="mn-hero-note">{agencySeo.attendance}</p>
          </div>

          <div className="mn-signal-stage" aria-hidden="true">
            <div className="mn-signal-hud mn-hud-top"><span>CS / DIGITAL SYSTEM</span><b>ONLINE</b></div>
            <div className="mn-signal-core">
              <div className="mn-ring mn-ring-a" />
              <div className="mn-ring mn-ring-b" />
              <div className="mn-ring mn-ring-c" />
              <div className="mn-signal-axis mn-axis-x" />
              <div className="mn-signal-axis mn-axis-y" />
              <div className="mn-signal-pulse" />
              <div className="mn-signal-node mn-node-a" />
              <div className="mn-signal-node mn-node-b" />
              <div className="mn-signal-node mn-node-c" />
            </div>
            <div className="mn-signal-caption"><span>NITERÓI / 2015</span><strong>Estratégia conectada à execução.</strong></div>
          </div>
        </div>
        <div className="mn-hero-footer"><span>Scroll to explore</span><i /><span>01 — 08</span></div>
      </section>
      <CommercialProofStrip />

      <section className="mn-context" id="contexto">
        <div className="mn-context-number" aria-hidden="true">01</div>
        <div className="mn-wrap">
          <SectionLabel index="01" children="Context" />
          <div className="mn-context-layout">
            <div>
              <h2>O que faz uma agência de marketing em Niterói?</h2>
              <div className="mn-context-flow" aria-hidden="true">
                <span>Busca</span><i />
                <span>Experiência</span><i />
                <span>Dados</span><i />
                <span>Comercial</span>
              </div>
            </div>
            <div className="mn-editorial-panel">
              <p>Uma agência de marketing em Niterói ajuda empresas a atrair clientes e organizar a presença digital. Na Cout Solutions, o serviço pode incluir diagnóstico da oferta, criação de sites e landing pages, SEO local, campanhas Google Ads e Meta Ads, mensuração, CRM e automação. O escopo é escolhido conforme a necessidade comercial, sem obrigar a contratação de todos os canais.</p>
              <div className="mn-panel-meta"><span>Integração</span><span>Clareza</span><span>Mensuração</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="mn-diagnostic" id="diagnostico">
        <div className="mn-wrap">
          <SectionLabel index="02" children="Diagnosis" />
          <div className="mn-split-intro">
            <div>
              <span className="mn-kicker">Resposta direta</span>
              <h2>Quando faz sentido contratar marketing digital em Niterói?</h2>
            </div>
            <p>Faz sentido quando a empresa precisa aumentar visibilidade, melhorar a conversão do site, estruturar aquisição, conectar mídia e SEO à jornada comercial ou entender de onde vêm os contatos. Se o gargalo ainda não está claro, o primeiro passo deve ser diagnóstico e mensuração, não a contratação automática de um pacote de canais.</p>
          </div>
          <div className="mn-diagnostic-track">
            {[
              ['01', 'Diagnóstico', 'Objetivos, público, oferta e gargalos.'],
              ['02', 'Plano', 'Canais prioritários, entregas e responsabilidades.'],
              ['03', 'Execução', 'Site, SEO, mídia ou automação conforme o projeto.'],
              ['04', 'Medição', 'Busca, contatos e oportunidades acompanhados.'],
            ].map(([index, title, text]) => (
              <div className="mn-track-step" key={title}>
                <span>{index}</span><i />
                <strong>{title}</strong><p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mn-criteria" id="criterios">
        <div className="mn-wrap">
          <SectionLabel index="03" children="Governance" />
          <div className="mn-criteria-layout">
            <div className="mn-criteria-copy">
              <span className="mn-kicker">Critério de escolha</span>
              <h2>Como contratar uma agência de marketing em Niterói</h2>
              <p>Antes de contratar, identifique o problema principal: falta de visitas qualificadas, poucos contatos, campanhas pouco eficientes ou dificuldade de acompanhar oportunidades. A Cout Solutions começa pelo diagnóstico, define uma sequência de entregas e esclarece como o trabalho será acompanhado. Contas e dados devem permanecer sob controle da empresa contratante.</p>
              <div className="mn-inline-links">
                <Link to="/sobre-a-cout-solutions">Conheça a Cout Solutions <ArrowRight size={14} /></Link>
                <Link to="/autor/philipe-coutinho">Fundador e direção estratégica <ArrowRight size={14} /></Link>
              </div>
            </div>
            <div className="mn-criteria-matrix">
              {criteria.map(([index, title, text]) => (
                <article key={index}>
                  <div className="mn-criterion-head"><span>{index}</span><ShieldCheck size={17} /></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mn-capabilities" id="capacidades">
        <div className="mn-wrap">
          <SectionLabel index="04" children="Capabilities" />
          <div className="mn-capabilities-head">
            <h2>Serviços de marketing digital para empresas de Niterói</h2>
            <p>Nem toda empresa precisa contratar todos os canais ao mesmo tempo. O trabalho começa identificando onde a jornada perde valor: descoberta, posicionamento, página, geração do contato, atendimento, CRM ou mensuração. A partir desse diagnóstico, definimos prioridades e conectamos as frentes necessárias para o momento do negócio.</p>
          </div>
          <div className="mn-bento-grid">
            {services.map(({ index, icon: Icon, title, description, className }) => (
              <article className={`mn-bento-card ${className}`} key={title}>
                <div className="mn-bento-top"><span>{index}</span><Icon size={19} /></div>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <div className="mn-card-glow" aria-hidden="true" />
              </article>
            ))}
          </div>
          <nav className="mn-inline-links mn-inline-links--light" aria-label="Serviços locais de marketing digital">
            <Link to="/criacao-de-sites-em-niteroi">Criação de sites em Niterói <ArrowRight size={14} /></Link>
            <Link to="/seo-em-niteroi">SEO em Niterói <ArrowRight size={14} /></Link>
            <Link to="/trafego-pago-em-niteroi">Tráfego pago em Niterói <ArrowRight size={14} /></Link>
          </nav>
        </div>
      </section>

      <section className="mn-system" id="sistema">
        <div className="mn-wrap">
          <SectionLabel index="05" children="System" />
          <div className="mn-system-layout">
            <div className="mn-system-copy">
              <span className="mn-kicker">Integração operacional</span>
              <h2>Marketing, tecnologia e growth trabalhando como um sistema</h2>
              <p>A Cout Solutions conecta posicionamento, site, SEO, mídia, dados, CRM e automação para que cada frente cumpra uma função clara. O objetivo é evitar que a campanha leve para uma página fraca, que o SEO gere visitas sem próximo passo ou que contatos cheguem ao comercial sem origem, contexto e critérios de acompanhamento.</p>
            </div>
            <div className="mn-system-visual" aria-label="Fluxo integrado entre marketing, tecnologia e growth">
              {['Posicionamento', 'Site', 'SEO', 'Mídia', 'Dados', 'CRM', 'Automação'].map((item, index) => (
                <div className="mn-system-node" key={item}><span>{String(index + 1).padStart(2, '0')}</span><strong>{item}</strong></div>
              ))}
              <div className="mn-system-spine" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      <section className="mn-origin" id="origem">
        <div className="mn-origin-mark" aria-hidden="true">2015</div>
        <div className="mn-wrap">
          <SectionLabel index="06" children="Origin" />
          <div className="mn-origin-layout">
            <div className="mn-origin-copy">
              <span className="mn-kicker">Niterói / Brasil</span>
              <h2>Cout Solutions: fundada em Niterói em 2015</h2>
              <p>A Cout Solutions nasceu em Niterói em 2015. A experiência acumulada combina marketing, tecnologia, aquisição, páginas comerciais, SEO, mensuração, automação e inteligência aplicada a negócios. A atuação é orientada por diagnóstico, documentação e evolução contínua, sem promessas de posição, volume de leads ou vendas garantidas.</p>
              <h3>Niterói como origem, operação digital sem fronteiras</h3>
              <p>O atendimento é on-line em todo o Brasil e presencial em Icaraí, somente com agendamento. Cada projeto considera o perfil do cliente, a região atendida e o caminho até o contato comercial.</p>
              <p className="mt-5">Conheça recursos próprios de análise publicados pela Cout Solutions: a <Link to="/ferramentas/calculadora-cac" className="font-semibold underline underline-offset-4">Calculadora de CAC</Link> e a <Link to="/ferramentas/calculadora-funil-de-vendas" className="font-semibold underline underline-offset-4">Calculadora de Funil de Vendas</Link>. São ferramentas demonstráveis, não cases de clientes.</p>
              <h3 className="mt-8">Projetos e arquiteturas documentados</h3>
              <p>Conheça exemplos técnicos já publicados, com o escopo executado e seus limites. Os estudos são anonimizados e não apresentam resultados financeiros ou volumes de conversão.</p>
              {agencySeo.caseExamples.map((example) => (
                <div className="mt-5" key={example.path}>
                  <Link to={example.path} className="font-semibold underline underline-offset-4">{example.title}</Link>
                  <p>{example.description}</p>
                </div>
              ))}
            </div>
            <div className="mn-reasons">
              <div className="mn-reasons-head"><Network size={18} /><span>Critérios objetivos de parceria técnica</span></div>
              {reasons.map((reason, index) => (
                <div key={reason} className="mn-reason"><span>{String(index + 1).padStart(2, '0')}</span><p>{reason}</p></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mn-faq" id="faq">
        <div className="mn-wrap">
          <SectionLabel index="07" children="FAQ" />
          <div className="mn-faq-layout">
            <div>
              <span className="mn-kicker">Esclarecimentos operacionais</span>
              <h2>Perguntas frequentes sobre marketing digital em Niterói</h2>
              <p className="mn-faq-intro">Respostas objetivas sobre escopo, escolha de parceiros, investimento, canais e mensuração.</p>
            </div>
            <div className="mn-accordion">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <article className={isOpen ? 'is-open' : ''} key={faq.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`mn-faq-answer-${index}`}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                    >
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      <strong>{faq.question}</strong>
                      <ChevronDown size={18} />
                    </button>
                    <div id={`mn-faq-answer-${index}`} className="mn-answer" hidden={!isOpen}><p>{faq.answer}</p></div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="mn-final" aria-labelledby="mn-final-title">
        <div className="mn-final-light" aria-hidden="true" />
        <div className="mn-wrap mn-final-layout">
          <div>
            <SectionLabel index="08" children="Next chapter" />
            <h2 id="mn-final-title">Pronto para estruturar sua operação digital com método e clareza?</h2>
          </div>
          <div className="mn-final-action">
            <Workflow size={22} />
            <p>Estratégia, experiência, dados e tecnologia conectados ao mesmo objetivo de negócio.</p>
            <Link to={contactTarget} className="mn-button mn-button-primary">Solicitar diagnóstico <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
