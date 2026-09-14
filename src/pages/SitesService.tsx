import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  ChevronDown,
  Code2,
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

const canonicalUrl = 'https://www.coutsolutions.com.br/servicos/criacao-de-sites';
const metaTitle = 'Criação de Sites Profissionais e Landing Pages | Cout Solutions';
const metaDescription = 'Sites profissionais e landing pages com arquitetura comercial, SEO técnico, experiência mobile, formulários, tracking e mensuração de conversões.';

const criteria = [
  ['01', 'Clareza comercial', 'A página precisa explicar o que a empresa faz, para quem faz, por que merece confiança e qual deve ser o próximo passo.'],
  ['02', 'SEO desde a arquitetura', 'URLs, headings, metadados, conteúdo, canonical, links internos e performance precisam nascer integrados ao projeto.'],
  ['03', 'Conversão mensurável', 'CTAs, formulários e eventos devem permitir acompanhar o caminho entre visita, interação, contato e oportunidade.'],
  ['04', 'Base para evolução', 'O projeto deve permitir novas páginas, campanhas, integrações, automações e melhorias sem reconstruir tudo do zero.'],
];

const services = [
  {
    index: '01',
    icon: Globe2,
    title: 'Sites institucionais profissionais',
    description: 'Sites que organizam posicionamento, serviços, provas e próximos passos para transformar presença digital em um ativo comercial.',
    className: 'mn-bento-wide',
  },
  {
    index: '02',
    icon: LayoutTemplate,
    title: 'Landing pages de conversão',
    description: 'Páginas específicas para campanhas, ofertas, captação de leads, lançamentos e validação de propostas com jornada objetiva.',
    className: 'mn-bento-tall',
  },
  {
    index: '03',
    icon: Search,
    title: 'SEO e arquitetura de busca',
    description: 'Estrutura técnica, intenção de busca, conteúdo, metadados e links internos planejados para aumentar a capacidade de descoberta orgânica.',
    className: '',
  },
  {
    index: '04',
    icon: Smartphone,
    title: 'UX, mobile e performance',
    description: 'Experiência responsiva, navegação clara, hierarquia visual e performance técnica para reduzir fricção em desktop e dispositivos móveis.',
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
  'Site tratado como ativo comercial, não apenas como layout',
  'SEO, copy, UX e mensuração considerados desde a arquitetura',
  'Formulários e eventos conectados à jornada de conversão',
  'Experiência mobile e performance como critérios de entrega',
  'Integrações preparadas para CRM, automações e mídia',
  'Estrutura documentada para permitir evolução contínua',
];

const faqs = [
  {
    question: 'Quanto custa criar um site profissional?',
    answer: 'O investimento depende do número de páginas, complexidade, necessidade de copy, SEO, integrações, design e funcionalidades. O escopo deve ser definido a partir do objetivo do projeto, e não apenas pela quantidade de telas.',
  },
  {
    question: 'Qual a diferença entre site institucional e landing page?',
    answer: 'O site institucional organiza a presença completa da empresa, seus serviços, diferenciais e autoridade. A landing page concentra a jornada em uma oferta, campanha ou conversão específica.',
  },
  {
    question: 'Um site novo já nasce pronto para SEO?',
    answer: 'Ele deve nascer com a base técnica correta: arquitetura, URLs, headings, title, description, canonical, conteúdo rastreável, performance e experiência mobile. Isso não garante posições, mas evita começar com limitações estruturais.',
  },
  {
    question: 'É possível integrar o site com CRM e automações?',
    answer: 'Sim. Formulários, eventos, CRM, plataformas de marketing e automações podem ser integrados conforme o fluxo comercial e a necessidade de mensuração do projeto.',
  },
  {
    question: 'Preciso ter todo o conteúdo pronto antes do desenvolvimento?',
    answer: 'Não necessariamente. A estrutura do projeto pode incluir organização da mensagem, hierarquia de conteúdo, proposta de valor e orientação de copy para cada página.',
  },
  {
    question: 'Como saber se o site está gerando resultado?',
    answer: 'A mensuração pode combinar GA4, eventos, formulários, UTMs, CRM e registros comerciais. O objetivo é separar visualizações e cliques de contatos e oportunidades realmente gerados.',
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

export default function SitesService() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const cleanupSeo = applySeoMeta({
      title: metaTitle,
      description: metaDescription,
      canonicalUrl,
      ogImage: 'https://www.coutsolutions.com.br/logo.svg',
    });

    const cleanupJsonLd = createJsonLdScript('json-ld-sites-service-experience', {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': `${canonicalUrl}#service`,
          name: 'Criação de Sites Profissionais e Landing Pages',
          url: canonicalUrl,
          description: metaDescription,
          serviceType: [
            'Criação de sites profissionais',
            'Sites institucionais',
            'Landing pages comerciais',
            'SEO técnico para sites',
            'UX e experiência mobile',
            'Mensuração e conversão digital',
          ],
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
            { '@type': 'ListItem', position: 2, name: 'Criação de Sites', item: canonicalUrl },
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
          {['inicio', 'contexto', 'diagnostico', 'criterios', 'capacidades', 'sistema', 'metodo', 'faq'].map((id, index) => (
            <a key={id} href={`#${id}`} aria-label={`Capítulo ${index + 1}`}><span>{String(index + 1).padStart(2, '0')}</span></a>
          ))}
        </aside>

        <section className="mn-hero" id="inicio" aria-labelledby="sites-service-hero-title">
          <div className="mn-hero-grid" aria-hidden="true" />
          <div className="mn-hero-glow" aria-hidden="true" />
          <div className="mn-wrap mn-hero-layout">
            <div className="mn-hero-copy">
              <div className="mn-eyebrow"><span /> Sites e landing pages</div>
              <h1 id="sites-service-hero-title">Sites profissionais com <em>estratégia, SEO e conversão</em></h1>
              <p className="mn-hero-lead">A Cout Solutions desenvolve sites e landing pages para empresas que precisam transmitir confiança, organizar sua proposta de valor e transformar visitas em contatos mensuráveis.</p>
              <div className="mn-hero-actions">
                <Link to="/#contact" className="mn-button mn-button-primary">Solicitar diagnóstico do site <ArrowRight size={16} /></Link>
                <a href="#contexto" className="mn-button mn-button-ghost">Entenda a abordagem <span>↓</span></a>
              </div>
              <p className="mn-hero-note">Estratégia, copy, UX, SEO, desenvolvimento, performance e mensuração conectados à mesma jornada.</p>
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
              <div className="mn-signal-caption"><span>WEB / EXPERIENCE</span><strong>Experiência conectada à conversão.</strong></div>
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
                <h2>Um site profissional precisa cumprir uma função de negócio.</h2>
                <div className="mn-context-flow" aria-hidden="true">
                  <span>Busca</span><i />
                  <span>Confiança</span><i />
                  <span>Conversão</span><i />
                  <span>Dados</span>
                </div>
              </div>
              <div className="mn-editorial-panel">
                <p>Um site precisa explicar a empresa com clareza, transmitir confiança, funcionar bem no celular, ser compreendido pelos mecanismos de busca e conduzir o visitante a um próximo passo. Quando design, conteúdo, SEO e mensuração são tratados separadamente, a presença digital perde eficiência.</p>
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
              <p>Quando a empresa depende apenas de redes sociais, possui um site antigo ou lento, não explica bem seus serviços, não aparece para buscas relevantes, recebe visitas sem gerar contatos ou não consegue medir quais páginas e campanhas contribuem para oportunidades.</p>
            </div>
            <div className="mn-diagnostic-track">
              {[
                ['01', 'Descoberta', 'Como a empresa é encontrada.'],
                ['02', 'Credibilidade', 'O que o visitante percebe ao chegar.'],
                ['03', 'Conversão', 'Como interesse vira contato.'],
                ['04', 'Mensuração', 'Como identificar origem e resultado.'],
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
                <span className="mn-kicker">Critérios de projeto</span>
                <h2>O que diferencia um site estratégico de uma entrega apenas visual</h2>
                <p>Um bom projeto conecta posicionamento, experiência, SEO, performance, mensuração e capacidade de evolução. O resultado precisa ser verificável por critérios técnicos e comerciais, não apenas pela aparência da interface.</p>
                <div className="mn-inline-links">
                  <Link to="/cases">Ver cases <ArrowRight size={14} /></Link>
                  <Link to="/provas-comerciais">Resultados e evidências <ArrowRight size={14} /></Link>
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
              <h2>O que pode fazer parte da construção do site</h2>
              <p>O escopo é definido conforme o problema e a maturidade da operação. A combinação entre estratégia, conteúdo, UX, desenvolvimento, SEO, tracking e integrações varia de acordo com o objetivo do projeto.</p>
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
                <span className="mn-kicker">Arquitetura conectada</span>
                <h2>Do posicionamento ao dado: o site como sistema</h2>
                <p>O projeto conecta estratégia, conteúdo, UX, desenvolvimento, SEO, tracking e integrações para reduzir perdas entre descoberta, navegação e contato. A ideia é evitar um site bonito que não mede, uma página rápida que não explica ou uma campanha que leva para uma experiência fraca.</p>
              </div>
              <div className="mn-system-visual" aria-label="Fluxo integrado de construção e evolução do site">
                {['Estratégia', 'Conteúdo', 'UX', 'Código', 'SEO', 'Tracking', 'Evolução'].map((item, index) => (
                  <div className="mn-system-node" key={item}><span>{String(index + 1).padStart(2, '0')}</span><strong>{item}</strong></div>
                ))}
                <div className="mn-system-spine" aria-hidden="true" />
              </div>
            </div>
          </div>
        </section>

        <section className="mn-origin" id="metodo">
          <div className="mn-origin-mark" aria-hidden="true">WEB</div>
          <div className="mn-wrap">
            <SectionLabel index="06" children="Method" />
            <div className="mn-origin-layout">
              <div className="mn-origin-copy">
                <span className="mn-kicker">Método de desenvolvimento</span>
                <h2>Construção orientada a clareza, performance e evolução</h2>
                <p>A entrega começa pela definição do objetivo e da jornada, avança para arquitetura, conteúdo, UX e implementação, e termina com validação técnica, eventos, publicação e documentação. O projeto é tratado como infraestrutura digital que precisa continuar evoluindo depois do go-live.</p>
                <h3>Design e tecnologia com responsabilidade operacional</h3>
                <p>Domínio, acessos, integrações, dados e contas devem permanecer sob controle da empresa. Alterações relevantes precisam ser documentadas e o site deve manter uma base sustentável para novas campanhas, páginas e integrações.</p>
              </div>
              <div className="mn-reasons">
                <div className="mn-reasons-head"><Network size={18} /><span>Princípios da entrega</span></div>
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
                <span className="mn-kicker">Perguntas frequentes</span>
                <h2>Dúvidas sobre criação de sites profissionais</h2>
                <p className="mn-faq-intro">Respostas objetivas sobre escopo, SEO, integrações, conteúdo, investimento e mensuração.</p>
              </div>
              <div className="mn-accordion">
                {faqs.map((faq, index) => {
                  const isOpen = openFaq === index;
                  return (
                    <article className={isOpen ? 'is-open' : ''} key={faq.question}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`sites-service-faq-${index}`}
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                      >
                        <span>{String(index + 1).padStart(2, '0')}</span>
                        <strong>{faq.question}</strong>
                        <ChevronDown size={18} />
                      </button>
                      <div id={`sites-service-faq-${index}`} className="mn-answer" hidden={!isOpen}><p>{faq.answer}</p></div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="mn-final" aria-labelledby="sites-service-final-title">
          <div className="mn-final-light" aria-hidden="true" />
          <div className="mn-wrap mn-final-layout">
            <div>
              <SectionLabel index="08" children="Next chapter" />
              <h2 id="sites-service-final-title">Seu site precisa ser uma vitrine ou uma infraestrutura de crescimento?</h2>
            </div>
            <div className="mn-final-action">
              <Workflow size={22} />
              <p>Estratégia, experiência, SEO, tecnologia, dados e conversão conectados ao mesmo objetivo.</p>
              <Link to="/#contact" className="mn-button mn-button-primary">Conversar sobre o projeto <ArrowRight size={16} /></Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
