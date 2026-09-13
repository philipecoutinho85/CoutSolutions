import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import { applySeoMeta, createJsonLdScript, restoreDefaultSeoMeta } from '../lib/seoMeta';

const services = [
  {
    n: '01',
    title: 'Estratégia, posicionamento e growth',
    description: 'Diagnóstico de objetivo, oferta, público, diferenciais, jornada e canais para definir prioridades coerentes com o momento da empresa.',
    link: '/sobre-a-cout-solutions'
  },
  {
    n: '02',
    title: 'Sites e landing pages comerciais',
    description: 'Páginas que organizam mensagem, prova, experiência mobile, formulários, tracking e próximos passos para reduzir atrito entre interesse e contato.',
    link: '/servicos/criacao-de-sites'
  },
  {
    n: '03',
    title: 'SEO, AEO e presença orgânica',
    description: 'Arquitetura técnica, páginas comerciais, conteúdo e links internos orientados por intenção, respostas claras e autoridade temática.',
    link: '/servicos/seo'
  },
  {
    n: '04',
    title: 'Tráfego pago e performance',
    description: 'Campanhas alinhadas à oferta e à página de destino, com rastreamento para diferenciar clique, tentativa de contato e oportunidade confirmada.',
    link: '/servicos/trafego-pago'
  },
  {
    n: '05',
    title: 'CRM, automação e inteligência aplicada',
    description: 'Integrações e automações para registrar origem, organizar contatos, reduzir tarefas repetitivas e dar continuidade ao processo comercial.',
    link: '/servicos/automacao-com-ia'
  }
];

const criteria = [
  ['Diagnóstico do negócio', 'Objetivo, oferta, público, capacidade de atendimento e histórico de aquisição precisam ser compreendidos antes da execução.'],
  ['Prioridade de canais', 'SEO, site, mídia, CRM ou automação devem entrar na sequência certa, de acordo com o gargalo identificado.'],
  ['Mensuração e propriedade', 'Contas, dados e ativos precisam permanecer acessíveis à empresa, com indicadores ligados à jornada comercial.'],
  ['Governança e revisão', 'A estratégia deve ser revisada com base em dados, contexto e aprendizado, sem alterar várias variáveis ao mesmo tempo.']
];

const reasons = [
  'Fundada em Niterói em 2015 e operação 100% digital',
  'Diagnóstico antes de recomendar canais ou entregas',
  'Marketing, tecnologia, dados e automação conectados',
  'SEO, site e mídia ligados à jornada comercial',
  'Mensuração de origem, eventos e contatos confirmados',
  'Ativos e contas mantidos sob controle da empresa'
];

const faqs = [
  {
    question: 'O que uma agência de marketing digital em Niterói deve entregar?',
    answer: 'Deve entregar diagnóstico, prioridades, plano de execução, responsáveis, critérios de mensuração e ciclos de revisão. Site, SEO, tráfego pago, CRM ou automação só fazem sentido quando estão ligados a um problema concreto do negócio.'
  },
  {
    question: 'Como escolher a melhor agência de marketing digital em Niterói para minha empresa?',
    answer: 'Não existe uma melhor agência para todos os negócios. Avalie experiência, clareza de diagnóstico, capacidade de integrar marketing e tecnologia, transparência sobre métricas, propriedade dos ativos e aderência ao seu objetivo, orçamento e momento operacional.'
  },
  {
    question: 'Quanto custa contratar marketing digital em Niterói?',
    answer: 'O investimento depende do escopo, dos canais envolvidos, da maturidade da operação, da necessidade de tecnologia e do volume de execução. A Cout Solutions prefere definir o investimento depois de entender o problema e as prioridades, evitando pacotes genéricos sem relação com o objetivo comercial.'
  },
  {
    question: 'Marketing digital e tráfego pago são a mesma coisa?',
    answer: 'Não. Tráfego pago é uma das frentes possíveis. Marketing digital pode envolver posicionamento, site, SEO, conteúdo, mídia, CRM, automação, dados e mensuração. A combinação depende do diagnóstico e da jornada comercial.'
  },
  {
    question: 'A Cout Solutions trabalha apenas com empresas de Niterói?',
    answer: 'Não. A Cout Solutions foi fundada em Niterói e mantém essa origem na sua identidade, mas opera de forma 100% digital e pode atender empresas de outras regiões do Brasil e de mercados conectados.'
  },
  {
    question: 'SEO, tráfego pago e criação de sites precisam ser contratados juntos?',
    answer: 'Não. A prioridade depende do gargalo identificado. Uma empresa pode precisar primeiro corrigir o site, outra pode precisar ampliar demanda e outra pode já receber contatos, mas não conseguir medir origem, qualidade ou evolução comercial.'
  },
  {
    question: 'Quanto tempo leva para perceber resultado em marketing digital?',
    answer: 'Não existe prazo universal ou resultado garantido. Mídia paga pode gerar dados rapidamente, enquanto SEO costuma exigir um período maior de construção e consolidação. O acompanhamento deve considerar ponto de partida, concorrência, volume de dados e capacidade comercial.'
  },
  {
    question: 'Como a Cout Solutions mede se a estratégia está funcionando?',
    answer: 'A mensuração pode combinar Google Search Console, GA4, plataformas de mídia, eventos no site, formulários, UTMs, CRM e registros do processo comercial. O objetivo é separar visibilidade e interação de contatos e oportunidades efetivamente confirmados.'
  }
];

export default function MarketingNiteroi() {
  useEffect(() => {
    const canonicalUrl = 'https://www.coutsolutions.com.br/agencia-de-marketing-em-niteroi';
    const cleanupSeo = applySeoMeta({
      title: 'Agência de Marketing Digital em Niterói | Cout Solutions',
      description: 'Marketing digital em Niterói com estratégia, SEO, sites, tráfego pago, CRM, automação e mensuração. Cout Solutions, fundada em Niterói em 2015.',
      canonicalUrl
    });

    const cleanupJsonLd = createJsonLdScript('json-ld-marketing-niteroi', {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ProfessionalService',
          '@id': `${canonicalUrl}#professional-service`,
          name: 'Agência de Marketing Digital em Niterói',
          url: canonicalUrl,
          description: 'Marketing digital em Niterói com estratégia, SEO, sites, tráfego pago, CRM, automação e mensuração.',
          foundingDate: '2015',
          areaServed: ['Niterói', 'Rio de Janeiro', 'Brasil'],
          serviceType: ['Estratégia de marketing digital', 'Growth marketing', 'SEO local', 'Criação de sites', 'Tráfego pago', 'CRM e automação'],
          provider: {
            '@type': 'Organization',
            '@id': 'https://www.coutsolutions.com.br/#organization',
            name: 'Cout Solutions',
            url: 'https://www.coutsolutions.com.br/'
          }
        },
        {
          '@type': 'FAQPage',
          '@id': `${canonicalUrl}#faq`,
          mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer }
          }))
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumb`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.coutsolutions.com.br/' },
            { '@type': 'ListItem', position: 2, name: 'Agência de Marketing em Niterói', item: canonicalUrl }
          ]
        }
      ]
    });

    return () => {
      cleanupJsonLd();
      cleanupSeo();
      restoreDefaultSeoMeta();
    };
  }, []);

  return (
    <div className="niteroi-page">
      <section className="niteroi-hero" aria-labelledby="niteroi-title">
        <div className="niteroi-wrap niteroi-hero-layout">
          <div className="niteroi-hero-copy">
            <p className="niteroi-eyebrow"><MapPin aria-hidden="true" /> Agência de Marketing Digital em Niterói</p>
            <h1 id="niteroi-title">Marketing digital em Niterói <span>com estratégia, tecnologia e growth.</span></h1>
            <p className="niteroi-hero-lead">A Cout Solutions é uma empresa digital fundada em Niterói em 2015. Integramos posicionamento, SEO, sites, mídia, dados, CRM e automação para transformar presença digital em uma estrutura mais clara de aquisição, conversão e crescimento.</p>
            <div className="niteroi-actions">
              <Link to="/#contact" className="niteroi-action niteroi-action-primary">Fale com um especialista <ArrowRight aria-hidden="true" /></Link>
              <a href="#como-atuamos" className="niteroi-text-link">Entenda a abordagem <ArrowRight aria-hidden="true" /></a>
            </div>
            <p className="niteroi-hero-note">Atendimento 100% digital. O trabalho começa pelo diagnóstico do negócio e pela definição do problema prioritário antes da escolha de canais, ferramentas ou entregas.</p>
          </div>

          <aside className="niteroi-hero-index" aria-label="Informações institucionais">
            <div><span>Origem</span><strong>Niterói · 2015</strong></div>
            <div><span>Operação</span><strong>100% digital</strong></div>
            <div><span>Sistema</span><strong>Marketing + tecnologia + dados</strong></div>
          </aside>
        </div>
        <div className="niteroi-hero-footer niteroi-wrap"><span>Estratégia antes da ferramenta.</span><span>Niterói / Brasil / Worldwide</span></div>
      </section>

      <section id="como-atuamos" className="niteroi-section niteroi-light niteroi-solutions">
        <div className="niteroi-wrap">
          <div className="niteroi-section-top"><span>01</span><span>Como atuamos</span></div>
          <div className="niteroi-two-col">
            <div className="niteroi-section-intro">
              <h2>O que uma agência de marketing digital em Niterói precisa resolver.</h2>
              <p>Não é sobre usar todos os canais. É sobre conectar apenas o que faz sentido para o objetivo, o estágio e a capacidade comercial de cada negócio.</p>
            </div>

            <div className="niteroi-service-list">
              {services.map((service, index) => (
                <details className="niteroi-service" key={service.title} open={index === 0}>
                  <summary>
                    <span>{service.n}</span>
                    <h3>{service.title}</h3>
                    <i aria-hidden="true" />
                  </summary>
                  <div className="niteroi-service-body">
                    <p>{service.description}</p>
                    <Link to={service.link} className="niteroi-dark-link">Conheça esta frente <ArrowRight aria-hidden="true" /></Link>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="niteroi-section niteroi-dark niteroi-diagnosis">
        <div className="niteroi-wrap">
          <div className="niteroi-section-top"><span>02</span><span>Diagnóstico</span></div>
          <div className="niteroi-two-col niteroi-two-col-dark">
            <div className="niteroi-section-intro">
              <h2>Quando faz sentido contratar marketing digital em Niterói?</h2>
            </div>
            <div className="niteroi-copy-stack">
              <p className="niteroi-big-copy">Faz sentido quando a empresa precisa aumentar visibilidade, melhorar a conversão do site, estruturar aquisição, conectar mídia e SEO à jornada comercial ou entender de onde vêm os contatos.</p>
              <p>Se o gargalo ainda não está claro, o primeiro passo deve ser diagnóstico e mensuração, não a contratação automática de um pacote de canais.</p>
              <div className="niteroi-signal-list">
                {['Pouca visibilidade qualificada', 'Site que não transforma interesse em contato', 'Aquisição sem leitura comercial', 'Dados, CRM e canais desconectados'].map((item, index) => (
                  <div key={item}><span>0{index + 1}</span><strong>{item}</strong></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="niteroi-section niteroi-light niteroi-criteria">
        <div className="niteroi-wrap">
          <div className="niteroi-section-top"><span>03</span><span>Critério de escolha</span></div>
          <div className="niteroi-two-col">
            <div className="niteroi-section-intro">
              <h2>Como escolher uma agência de marketing digital em Niterói.</h2>
              <p>A melhor escolha depende do problema que precisa ser resolvido. Procure uma empresa que consiga explicar prioridades, integrar marketing e tecnologia e manter dados e ativos sob controle do cliente.</p>
              <div className="niteroi-inline-links">
                <Link to="/sobre-a-cout-solutions">Conheça a Cout Solutions</Link>
                <Link to="/autor/philipe-coutinho">Fundador e direção estratégica</Link>
              </div>
            </div>
            <div className="niteroi-criteria-list">
              {criteria.map(([title, text], index) => (
                <article key={title}>
                  <span>0{index + 1}</span>
                  <div><h3>{title}</h3><p>{text}</p></div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="niteroi-section niteroi-dark niteroi-system">
        <div className="niteroi-wrap">
          <div className="niteroi-section-top"><span>04</span><span>Sistema</span></div>
          <h2 className="niteroi-system-title">Marketing, tecnologia e growth trabalhando como um sistema.</h2>
          <div className="niteroi-system-grid">
            <div>
              <span className="niteroi-label">Integração</span>
              <p>A Cout Solutions conecta posicionamento, site, SEO, mídia, dados, CRM e automação para que cada frente cumpra uma função clara. O objetivo é evitar que a campanha leve para uma página fraca, que o SEO gere visitas sem próximo passo ou que contatos cheguem ao comercial sem origem, contexto e critérios de acompanhamento.</p>
            </div>
            <div>
              <span className="niteroi-label">Autoridade</span>
              <p>A Cout Solutions nasceu em Niterói em 2015 e atua de forma 100% digital. A experiência acumulada combina marketing, tecnologia, aquisição, páginas comerciais, SEO, mensuração, automação e inteligência aplicada a negócios.</p>
            </div>
          </div>
          <div className="niteroi-facts">
            <div><strong>2015</strong><span>fundação em Niterói</span></div>
            <div><strong>100%</strong><span>operação digital</span></div>
            <div><strong>01 sistema</strong><span>marketing + tecnologia + dados</span></div>
          </div>
        </div>
      </section>

      <section className="niteroi-section niteroi-dark-soft niteroi-local">
        <div className="niteroi-wrap">
          <div className="niteroi-section-top"><span>05</span><span>Origem local · operação sem fronteiras</span></div>
          <div className="niteroi-two-col niteroi-two-col-dark">
            <div className="niteroi-section-intro">
              <h2>Niterói como origem. Digital como território.</h2>
              <p>A página responde à intenção de empresas que procuram marketing digital em Niterói, mas a operação da Cout Solutions não depende de presença física local para executar projetos.</p>
            </div>
            <div className="niteroi-reasons">
              {reasons.map((item) => <div key={item}><CheckCircle2 aria-hidden="true" /><span>{item}</span></div>)}
            </div>
          </div>
        </div>
      </section>

      <section className="niteroi-section niteroi-light niteroi-faq" id="faq">
        <div className="niteroi-wrap">
          <div className="niteroi-section-top"><span>06</span><span>Perguntas frequentes</span></div>
          <div className="niteroi-two-col">
            <div className="niteroi-section-intro">
              <h2>Perguntas frequentes sobre agência de marketing em Niterói.</h2>
              <p>Respostas objetivas para as principais dúvidas de empresas que estão avaliando estratégia, aquisição, tecnologia e mensuração.</p>
            </div>
            <div className="niteroi-faq-list">
              {faqs.map((faq, index) => (
                <details key={faq.question} className="niteroi-faq-item">
                  <summary><span>0{index + 1}</span><strong>{faq.question}</strong><i aria-hidden="true" /></summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="niteroi-final">
        <div className="niteroi-wrap niteroi-final-grid">
          <div>
            <p className="niteroi-eyebrow">Cout Solutions · Niterói</p>
            <h2>Seu próximo desafio digital precisa de uma visão integrada?</h2>
          </div>
          <div className="niteroi-final-action">
            <p>Começamos pelo problema. Depois definimos a estrutura, os canais e a tecnologia necessários para resolver.</p>
            <Link to="/#contact" className="niteroi-action niteroi-action-primary">Conversar com a Cout Solutions <ArrowRight aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
