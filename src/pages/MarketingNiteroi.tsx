import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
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
import { applySeoMeta, createJsonLdScript, restoreDefaultSeoMeta } from '../lib/seoMeta';

const canonicalUrl = 'https://www.coutsolutions.com.br/agencia-de-marketing-em-niteroi';
const metaTitle = 'Agência de Marketing Digital em Niterói | Cout Solutions';
const metaDescription = 'Marketing digital em Niterói com estratégia, SEO, sites, tráfego pago, CRM, automação e mensuração. Cout Solutions, fundada em Niterói em 2015.';

const areaServed = ['Niterói', 'Icaraí', 'Centro de Niterói', 'Santa Rosa', 'São Francisco', 'Região Oceânica', 'Pendotiba', 'Rio de Janeiro', 'Brasil'];
const serviceTypes = ['Agência de marketing digital em Niterói', 'Marketing digital em Niterói', 'Estratégia de marketing digital', 'Growth marketing', 'SEO local em Niterói', 'Criação de sites em Niterói', 'Gestão de tráfego pago', 'CRM, automação e mensuração digital'];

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
    description: 'Diagnóstico de objetivo, oferta, público, diferenciais, jornada e canais para definir prioridades coerentes com o momento da empresa.',
    className: 'mn-bento-wide',
  },
  {
    index: '02',
    icon: Globe2,
    title: 'Sites e landing pages comerciais',
    description: 'Páginas que organizam mensagem, prova, experiência mobile, formulários, tracking e próximos passos para reduzir atrito entre interesse e contato.',
    className: 'mn-bento-tall',
  },
  {
    index: '03',
    icon: Search,
    title: 'SEO, AEO e presença orgânica',
    description: 'Arquitetura técnica, páginas comerciais, conteúdo e links internos orientados por intenção, respostas claras e autoridade temática.',
    className: '',
  },
  {
    index: '04',
    icon: TrendingUp,
    title: 'Tráfego pago e performance',
    description: 'Campanhas alinhadas à oferta e à página de destino, com rastreamento para diferenciar clique, tentativa de contato e oportunidade confirmada.',
    className: '',
  },
  {
    index: '05',
    icon: Cpu,
    title: 'CRM, automação e inteligência aplicada',
    description: 'Integrações e automações para registrar origem, organizar contatos, reduzir tarefas repetitivas e dar continuidade ao processo comercial.',
    className: 'mn-bento-wide',
  },
];

const reasons = [
  'Fundada em Niterói em 2015 e operação 100% digital',
  'Diagnóstico antes de recomendar canais ou entregas',
  'Marketing, tecnologia, dados e automação conectados',
  'SEO, site e mídia ligados à jornada comercial',
  'Mensuração de origem, eventos e contatos confirmados',
  'Ativos e contas mantidos sob controle da empresa',
];

const faqs = [
  {
    question: 'O que uma agência de marketing digital em Niterói deve entregar?',
    answer: 'Deve entregar diagnóstico, prioridades, plano de execução, responsáveis, critérios de mensuração e ciclos de revisão. Site, SEO, tráfego pago, CRM ou automação só fazem sentido quando estão ligados a um problema concreto do negócio.',
  },
  {
    question: 'Como escolher a melhor agência de marketing digital em Niterói para minha empresa?',
    answer: 'Não existe uma melhor agência para todos os negócios. Avalie experiência, clareza de diagnóstico, capacidade de integrar marketing e tecnologia, transparência sobre métricas, propriedade dos ativos e aderência ao seu objetivo, orçamento e momento operacional.',
  },
  {
    question: 'Quanto custa contratar marketing digital em Niterói?',
    answer: 'O investimento depende do escopo, dos canais envolvidos, da maturidade da operação, da necessidade de tecnologia e do volume de execução. A Cout Solutions prefere definir o investimento depois de entender o problema e as prioridades, evitando pacotes genéricos sem relação com o objetivo comercial.',
  },
  {
    question: 'Marketing digital e tráfego pago são a mesma coisa?',
    answer: 'Não. Tráfego pago é uma das frentes possíveis. Marketing digital pode envolver posicionamento, site, SEO, conteúdo, mídia, CRM, automação, dados e mensuração. A combinação depende do diagnóstico e da jornada comercial.',
  },
  {
    question: 'A Cout Solutions trabalha apenas com empresas de Niterói?',
    answer: 'Não. A Cout Solutions foi fundada em Niterói e mantém essa origem na sua identidade, mas opera de forma 100% digital e pode atender empresas de outras regiões do Brasil e de mercados conectados.',
  },
  {
    question: 'SEO, tráfego pago e criação de sites precisam ser contratados juntos?',
    answer: 'Não. A prioridade depende do gargalo identificado. Uma empresa pode precisar primeiro corrigir o site, outra pode precisar ampliar demanda e outra pode já receber contatos, mas não conseguir medir origem, qualidade ou evolução comercial.',
  },
  {
    question: 'Quanto tempo leva para perceber resultado em marketing digital?',
    answer: 'Não existe prazo universal ou resultado garantido. Mídia paga pode gerar dados rapidamente, enquanto SEO costuma exigir um período maior de construção e consolidação. O acompanhamento deve considerar ponto de partida, concorrência, volume de dados e capacidade comercial.',
  },
  {
    question: 'Como a Cout Solutions mede se a estratégia está funcionando?',
    answer: 'A mensuração pode combinar Google Search Console, GA4, plataformas de mídia, eventos no site, formulários, UTMs, CRM e registros do processo comercial. O objetivo é separar visibilidade e interação de contatos e oportunidades efetivamente confirmados.',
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

export default function MarketingNiteroi() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => initializeMarketingSectionMotion(), []);

  useEffect(() => {
    const cleanupSeo = applySeoMeta({
      title: metaTitle,
      description: metaDescription,
      canonicalUrl,
      ogImage: 'https://www.coutsolutions.com.br/logo.svg',
    });

    const cleanupJsonLd = createJsonLdScript('json-ld-marketing-niteroi-experience', {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ProfessionalService',
          '@id': `${canonicalUrl}#professional-service`,
          name: 'Agência de Marketing Digital em Niterói',
          url: canonicalUrl,
          description: metaDescription,
          areaServed,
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
            <h1 id="mn-hero-title">Marketing digital em Niterói com <em>estratégia, tecnologia e growth</em></h1>
            <p className="mn-hero-lead">A Cout Solutions é uma empresa digital fundada em Niterói em 2015. Integramos posicionamento, SEO, sites, mídia, dados, CRM e automação para transformar presença digital em uma estrutura mais clara de aquisição, conversão e crescimento.</p>
            <div className="mn-hero-actions">
              <Link to="/#contact" className="mn-button mn-button-primary">Fale com um especialista <ArrowRight size={16} /></Link>
              <a href="#contexto" className="mn-button mn-button-ghost">Entenda a abordagem <span>↓</span></a>
            </div>
            <p className="mn-hero-note">Atendimento 100% digital. O trabalho começa pelo diagnóstico do negócio e pela definição do problema prioritário antes da escolha de canais, ferramentas ou entregas.</p>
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

      <section className="mn-context" id="contexto">
        <div className="mn-context-number" aria-hidden="true">01</div>
        <div className="mn-wrap">
          <SectionLabel index="01" children="Context" />
          <div className="mn-context-layout">
            <div>
              <h2>O que uma agência de marketing digital em Niterói faz?</h2>
              <div className="mn-context-flow" aria-hidden="true">
                <span>Busca</span><i />
                <span>Experiência</span><i />
                <span>Dados</span><i />
                <span>Comercial</span>
              </div>
            </div>
            <div className="mn-editorial-panel">
              <p>Uma agência de marketing digital em Niterói ajuda empresas a organizar posicionamento, presença no Google, site, mídia, dados, CRM e automação para atrair demanda, reduzir fricção na jornada e medir oportunidades comerciais. O ponto central não é usar todos os canais, mas conectar apenas os que fazem sentido para o objetivo e o estágio de cada negócio.</p>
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
              ['01', 'Descoberta', 'Como a empresa é encontrada.'],
              ['02', 'Experiência', 'O que acontece depois do clique.'],
              ['03', 'Conversão', 'Onde interesse vira contato.'],
              ['04', 'Mensuração', 'O que realmente gera oportunidade.'],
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
              <h2>Como escolher uma agência de marketing digital em Niterói</h2>
              <p>A melhor escolha depende do problema que precisa ser resolvido. Procure uma empresa que consiga diagnosticar o negócio, explicar prioridades, integrar marketing e tecnologia, definir critérios de mensuração e manter contas, dados e ativos sob controle do cliente.</p>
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
            <h2>O que a Cout Solutions pode fazer pela sua empresa</h2>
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
              <p>A Cout Solutions nasceu em Niterói em 2015 e atua de forma 100% digital. A experiência acumulada combina marketing, tecnologia, aquisição, páginas comerciais, SEO, mensuração, automação e inteligência aplicada a negócios. A atuação é orientada por diagnóstico, documentação e evolução contínua, sem promessas de posição, volume de leads ou vendas garantidas.</p>
              <h3>Niterói como origem, operação digital sem fronteiras</h3>
              <p>A página responde à intenção de empresas que procuram marketing digital em Niterói, mas a operação da Cout Solutions não depende de presença física local para executar projetos. O contexto de Niterói é tratado com precisão, considerando intenção de busca, área de atendimento e jornada comercial, sem criar conteúdo artificial por bairro ou repetir palavras-chave de forma excessiva.</p>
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
            <Link to="/#contact" className="mn-button mn-button-primary">Conversar com a Cout Solutions <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
