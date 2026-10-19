import { useEffect, useState } from 'react';
import '../styles/sites-niteroi-immersive-hero.css';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  ChevronDown,
  Cpu,
  Gauge,
  Globe2,
  LayoutTemplate,
  Network,
  Search,
  ShieldCheck,
  Smartphone,
  Target,
  Workflow,
} from 'lucide-react';
import { applySeoMeta, createJsonLdScript, restoreDefaultSeoMeta } from '../lib/seoMeta';

const canonicalUrl = 'https://www.coutsolutions.com.br/criacao-de-sites-em-niteroi';
const metaTitle = 'Criação de Sites em Niterói para Empresas | Cout Solutions';
const metaDescription = 'Criação de sites em Niterói com SEO, experiência mobile, copy e mensuração para empresas que querem transformar visitas em contatos qualificados.';

const areaServed = ['Niterói', 'Icaraí', 'Centro de Niterói', 'Santa Rosa', 'São Francisco', 'Região Oceânica', 'Pendotiba', 'Rio de Janeiro', 'Brasil'];
const serviceTypes = ['Criação de sites em Niterói', 'Sites institucionais profissionais', 'Landing pages comerciais', 'Web design em Niterói', 'SEO técnico para sites', 'UX e experiência mobile', 'Mensuração e conversão digital'];

const criteria = [
  ['01', 'Clareza de posicionamento', 'A página precisa explicar rapidamente o que a empresa faz, para quem faz, por que merece confiança e qual deve ser o próximo passo.'],
  ['02', 'SEO desde a arquitetura', 'Title, description, headings, canonical, links internos, conteúdo e estrutura técnica devem ser considerados desde a construção.'],
  ['03', 'Conversão e mensuração', 'CTAs, formulários, GA4, eventos e origem do tráfego precisam permitir medir o caminho entre visita, contato e oportunidade.'],
  ['04', 'Propriedade e evolução', 'Domínio, contas, dados e ativos devem permanecer sob controle da empresa, com base preparada para campanhas, automações e novas páginas.'],
];

const services = [
  {
    index: '01',
    icon: Globe2,
    title: 'Sites institucionais profissionais',
    description: 'Sites que organizam a apresentação da empresa, reforçam credibilidade e reduzem atrito para quem pesquisa antes de entrar em contato.',
    className: 'mn-bento-wide',
  },
  {
    index: '02',
    icon: LayoutTemplate,
    title: 'Landing pages comerciais',
    description: 'Páginas específicas para campanhas, serviços, captação de leads e validação de ofertas, com mensagem objetiva e CTA claro.',
    className: 'mn-bento-tall',
  },
  {
    index: '03',
    icon: Search,
    title: 'SEO e arquitetura de busca',
    description: 'Estrutura técnica, conteúdo, metadados, links internos e páginas comerciais alinhados à intenção de quem procura soluções no Google.',
    className: '',
  },
  {
    index: '04',
    icon: Smartphone,
    title: 'UX, mobile e performance',
    description: 'Experiência responsiva, navegação clara, leitura confortável e performance técnica para reduzir abandono em desktop e celular.',
    className: '',
  },
  {
    index: '05',
    icon: BarChart3,
    title: 'Tracking, formulários e integrações',
    description: 'GA4, eventos, formulários, CRM e automações conectados para identificar origem, interação e contatos efetivamente gerados.',
    className: 'mn-bento-wide',
  },
];

const reasons = [
  'Fundada em Niterói em 2015 e operação 100% digital',
  'Site tratado como ativo comercial, não apenas como layout',
  'SEO, copy, UX e mensuração considerados desde a arquitetura',
  'Formulários e eventos conectados à jornada de conversão',
  'Experiência mobile e performance como critérios de entrega',
  'Base preparada para campanhas, CRM, automações e evolução contínua',
];

const faqs = [
  {
    question: 'O que está incluído na criação de um site profissional?',
    answer: 'O escopo é definido conforme o objetivo de cada empresa. O projeto pode contemplar planejamento da estrutura, design responsivo, organização de conteúdo, fundamentos técnicos de SEO, formulários, mensuração e integrações. As funcionalidades são definidas após a análise das necessidades do negócio.',
  },
  {
    question: 'Vale a pena investir em um site profissional?',
    answer: 'Sim. Um site profissional fortalece credibilidade, melhora a apresentação da empresa, ajuda o cliente a entender os serviços e cria uma base para SEO, campanhas de tráfego pago e captação de oportunidades.',
  },
  {
    question: 'A Cout Solutions cria landing pages em Niterói?',
    answer: 'Sim. A Cout Solutions desenvolve landing pages para campanhas, serviços específicos, lançamentos, captação de leads e validação de ofertas, sempre com foco em clareza, conversão e mensuração.',
  },
  {
    question: 'O site pode ajudar minha empresa a aparecer no Google?',
    answer: 'Um site com boa estrutura técnica e conteúdo relevante pode melhorar as condições para ser encontrado nas buscas. No entanto, o posicionamento depende também da concorrência, da qualidade do conteúdo e da autoridade do domínio. Nenhuma posição é garantida.',
  },
  {
    question: 'Minha empresa precisa de site se já usa Instagram?',
    answer: 'Sim. Redes sociais ajudam na visibilidade, mas o site é o ativo próprio da empresa. Ele fortalece autoridade, aparece no Google, organiza informações e reduz dependência de plataformas externas.',
  },
  {
    question: 'A Cout Solutions é uma empresa de criação de sites em Niterói?',
    answer: 'Sim. A Cout Solutions nasceu em Niterói e desenvolve sites profissionais para empresas que precisam melhorar presença digital, clareza comercial, SEO, experiência mobile, mensuração e geração de oportunidades qualificadas.',
  },
  {
    question: 'A Cout Solutions atende apenas Niterói?',
    answer: 'Não. A Cout Solutions atende empresas de Niterói, Rio de Janeiro e outras regiões. Esta página é focada na intenção de busca de empresas que procuram criação de sites em Niterói.',
  },
];

function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <div className="mn-section-label" aria-hidden="true">
      <span>{index}</span>
      <i />
      <strong>{children}</strong>
    </div>
  );
}

export default function CriacaoDeSitesNiteroiPriority() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const cleanupSeo = applySeoMeta({
      title: metaTitle,
      description: metaDescription,
      canonicalUrl,
      ogImage: 'https://www.coutsolutions.com.br/logo.svg',
    });

    const cleanupJsonLd = createJsonLdScript('json-ld-criacao-sites-niteroi-experience', {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': `${canonicalUrl}#service`,
          name: 'Criação de Sites em Niterói',
          url: canonicalUrl,
          description: metaDescription,
          serviceType: serviceTypes,
          areaServed,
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
            { '@type': 'ListItem', position: 2, name: 'Criação de Sites em Niterói', item: canonicalUrl },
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
    <div className="marketing-niteroi-route sites-niteroi-route">
      <div className="mn-hollywood">
        <aside className="mn-chapter-rail" aria-label="Navegação por capítulos">
          {['inicio', 'contexto', 'diagnostico', 'criterios', 'capacidades', 'sistema', 'origem', 'faq'].map((id, index) => (
            <a key={id} href={`#${id}`} aria-label={`Capítulo ${index + 1}`}><span>{String(index + 1).padStart(2, '0')}</span></a>
          ))}
        </aside>

        <section className="mn-hero" id="inicio" aria-labelledby="sites-niteroi-hero-title">
          <div className="sites-hero-artwork" aria-hidden="true">
            <img
              src="/images/sites-niteroi-commercial-hero.png"
              width={1536}
              height={1024}
              alt=""
              fetchPriority="high"
              decoding="async"
              draggable={false}
            />
          </div>
          <div className="mn-hero-grid" aria-hidden="true" />
          <div className="mn-hero-glow" aria-hidden="true" />
          <div className="mn-wrap mn-hero-layout">
            <div className="mn-hero-copy">
              <div className="mn-eyebrow"><span /> Criação de Sites em Niterói</div>
              <h1 id="sites-niteroi-hero-title">Sites em Niterói com <em>estratégia, SEO e conversão</em></h1>
              <p className="mn-hero-lead">A Cout Solutions desenvolve sites profissionais e landing pages para empresas de Niterói que desejam apresentar seus serviços com clareza, oferecer uma experiência moderna no celular e facilitar o contato com potenciais clientes. Cada projeto considera estrutura para SEO, desempenho, formulários e mensuração, conforme as necessidades do negócio.</p>
              <div className="mn-hero-actions">
                <Link to="/#contact" className="mn-button mn-button-primary">Solicitar diagnóstico do site <ArrowRight size={16} /></Link>
                <a href="#contexto" className="mn-button mn-button-ghost">Entenda a abordagem <span>↓</span></a>
              </div>
              <p className="mn-hero-note">Site institucional, landing page, copy, SEO, performance e mensuração integrados à mesma jornada comercial.</p>
            </div>

            <div className="mn-signal-stage" aria-hidden="true">
              <div className="mn-signal-hud mn-hud-top"><span>CS / DIGITAL EXPERIENCE</span><b>ONLINE</b></div>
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
              <div className="mn-signal-caption"><span>NITERÓI / WEB</span><strong>Experiência conectada à conversão.</strong></div>
            </div>
          </div>
          <div className="mn-hero-footer"><span>Scroll to explore</span><i /><span>01 — 08</span></div>
        </section>

        <section className="mn-context" id="contexto">
          <div className="mn-context-number" aria-hidden="true">01</div>
          <div className="mn-wrap">
            <SectionLabel index="01" children="Context" />
            <div className="mn-context-layout">
              <div>
                <h2>O que um site profissional precisa entregar para uma empresa?</h2>
                <div className="mn-context-flow" aria-hidden="true">
                  <span>Busca</span><i />
                  <span>Confiança</span><i />
                  <span>Conversão</span><i />
                  <span>Dados</span>
                </div>
              </div>
              <div className="mn-editorial-panel">
                <p>Um site profissional precisa explicar a proposta da empresa, transmitir confiança, funcionar bem no celular, ser compreendido pelo Google e conduzir o visitante a um próximo passo claro. Quando copy, SEO, experiência, formulário e mensuração são tratados separadamente, o site pode existir sem cumprir uma função comercial real.</p>
                <div className="mn-panel-meta"><span>Clareza</span><span>Experiência</span><span>Mensuração</span></div>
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
                <h2>Quando faz sentido criar ou refazer um site?</h2>
              </div>
              <p>Faz sentido quando a empresa depende apenas de redes sociais, possui um site antigo ou lento, não explica bem seus serviços, não aparece para buscas relevantes, recebe visitas sem gerar contatos ou não consegue medir quais páginas e campanhas contribuem para oportunidades comerciais.</p>
            </div>
            <h3 className="mn-kicker">Etapas do desenvolvimento conforme o escopo do projeto</h3>
            <div className="mn-diagnostic-track">
              {[
                ['01', 'Diagnóstico', 'Identificamos os objetivos, o público e as necessidades do site.'],
                ['02', 'Planejamento', 'Definimos a estrutura, as páginas e a jornada do usuário.'],
                ['03', 'Desenvolvimento', 'Criamos a experiência responsiva, as funcionalidades e a base técnica de SEO.'],
                ['04', 'Publicação', 'Testamos navegação, contatos e mensuração conforme o projeto.'],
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
                <h2>Como escolher uma empresa de criação de sites em Niterói</h2>
                <p>Compare mais do que estética e número de páginas. Avalie se o projeto conecta posicionamento, experiência mobile, SEO, velocidade, mensuração, propriedade dos ativos e capacidade de evolução depois da publicação.</p>
                <div className="mn-inline-links">
                  <Link to="/servicos/criacao-de-sites">Conheça o serviço de criação de sites <ArrowRight size={14} /></Link>
                  <Link to="/seo-em-niteroi">Veja a estratégia de SEO em Niterói <ArrowRight size={14} /></Link>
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
              <h2>O que a Cout Solutions pode estruturar no seu site</h2>
              <p>O projeto é definido a partir da necessidade real da empresa. Em alguns casos, uma landing page resolve o problema. Em outros, é necessário organizar posicionamento, páginas de serviços, SEO, tracking, formulários e integrações para transformar o site em uma infraestrutura de crescimento.</p>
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
          </div>
        </section>

        <section className="mn-system" id="sistema">
          <div className="mn-wrap">
            <SectionLabel index="05" children="System" />
            <div className="mn-system-layout">
              <div className="mn-system-copy">
                <span className="mn-kicker">Infraestrutura digital</span>
                <h2>Um site conectado ao crescimento, não apenas à apresentação</h2>
                <p>A Cout Solutions conecta posicionamento, experiência, SEO, performance, tracking e integrações para que o site funcione como parte da operação comercial. A página precisa ser encontrada, compreendida, rápida, mensurável e capaz de encaminhar o visitante para uma ação coerente.</p>
              </div>
              <div className="mn-system-visual" aria-label="Fluxo integrado de um site orientado a crescimento">
                {['Posicionamento', 'UX / UI', 'SEO', 'Performance', 'Tracking', 'CRM', 'Automação'].map((item, index) => (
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
                <h2>Criação de sites em Niterói com visão de negócio</h2>
                <p>A Cout Solutions nasceu em Niterói em 2015 e atua de forma 100% digital. O desenvolvimento combina marketing, tecnologia, SEO, páginas comerciais, mensuração e automação para que o site tenha uma função clara dentro da jornada de aquisição e conversão.</p>
                <h3>Niterói como origem, operação digital sem fronteiras</h3>
                <p>A página atende à intenção de empresas que procuram criação de sites em Niterói, enquanto a operação pode atender projetos em outras regiões. O contexto local é trabalhado com precisão, sem repetir palavras-chave artificialmente ou criar páginas sem utilidade real para o usuário.</p>
                <p className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
                  <Link to="/insights/site-institucional-ou-landing-page" className="font-semibold text-[#fd3661] underline decoration-[#fd3661]/30 underline-offset-4 transition-colors hover:decoration-[#fd3661]">Site institucional ou landing page: saiba qual escolher</Link>
                </p>
              </div>
              <div className="mn-reasons">
                <div className="mn-reasons-head"><Network size={18} /><span>Critérios objetivos do projeto</span></div>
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
                <span className="mn-kicker">Esclarecimentos comerciais</span>
                <h2>Perguntas frequentes sobre criação de sites em Niterói</h2>
                <p className="mn-faq-intro">Respostas objetivas sobre escopo do projeto, SEO, landing pages, presença digital e área de atendimento.</p>
              </div>
              <div className="mn-accordion">
                {faqs.map((faq, index) => {
                  const isOpen = openFaq === index;
                  return (
                    <article className={isOpen ? 'is-open' : ''} key={faq.question}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`sites-niteroi-faq-answer-${index}`}
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                      >
                        <span>{String(index + 1).padStart(2, '0')}</span>
                        <strong>{faq.question}</strong>
                        <ChevronDown size={18} />
                      </button>
                      <div id={`sites-niteroi-faq-answer-${index}`} className="mn-answer" hidden={!isOpen}><p>{faq.answer}</p></div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="mn-final" aria-labelledby="sites-niteroi-final-title">
          <div className="mn-final-light" aria-hidden="true" />
          <div className="mn-wrap mn-final-layout">
            <div>
              <SectionLabel index="08" children="Next chapter" />
              <h2 id="sites-niteroi-final-title">Seu site precisa apenas existir ou precisa trabalhar pelo crescimento da empresa?</h2>
            </div>
            <div className="mn-final-action">
              <Workflow size={22} />
              <p>Estratégia, experiência, SEO, conversão e mensuração conectados à mesma estrutura digital.</p>
              <Link to="/#contact" className="mn-button mn-button-primary">Solicitar diagnóstico do site <ArrowRight size={16} /></Link>
              <a href="#capacidades" className="mn-button mn-button-ghost">Conheça nossas soluções <ArrowRight size={16} /></a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
