import CommercialProofStrip from '../components/CommercialProofStrip';
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import {
  applySeoMeta,
  createJsonLdScript,
  restoreDefaultSeoMeta,
  useSeoEffect,
} from "../lib/seoMeta";
import "../styles/sites-editorial.css";
import { agencySeo } from "../data/marketingNiteroiSeoContent.js";

const canonicalUrl =
  "https://www.coutsolutions.com.br/criacao-de-sites-em-niteroi";
const metaTitle = "Criação de Sites em Niterói para Empresas | Cout Solutions";
const metaDescription =
  "Criação de sites em Niterói com SEO, experiência mobile, copy e mensuração para empresas que querem transformar visitas em contatos qualificados.";

const areaServed = [
  "Niterói",
  "Icaraí",
  "Centro de Niterói",
  "Santa Rosa",
  "São Francisco",
  "Região Oceânica",
  "Pendotiba",
  "Rio de Janeiro",
  "Brasil",
];
const serviceTypes = [
  "Criação de sites em Niterói",
  "Sites institucionais profissionais",
  "Landing pages comerciais",
  "Web design em Niterói",
  "SEO técnico para sites",
  "UX e experiência mobile",
  "Mensuração e conversão digital",
];

const formats = [
  {
    name: "Site institucional",
    title: "Espaço para apresentar sua empresa.",
    description:
      "Para quem precisa explicar diferentes serviços, apresentar trabalhos e construir presença na busca. Cada página responde às dúvidas de um público e conduz ao contato.",
    items: [
      "Páginas para os serviços da empresa",
      "Estrutura de navegação e conteúdo",
      "Formulários e fundamentos de SEO",
    ],
  },
  {
    name: "Landing page",
    title: "Uma oferta. Um caminho para o contato.",
    description:
      "Para divulgar um serviço específico, receber tráfego de campanhas ou testar uma oferta. A página reúne apresentação, informações para a decisão e formulário de orçamento.",
    items: [
      "Conteúdo dedicado a uma oferta",
      "Formulário de captação de contatos",
      "Mensuração das visitas e dos pedidos",
    ],
  },
];

const faqs = [
  {
    question: "O que está incluído na criação de um site profissional?",
    answer:
      "O escopo é definido conforme o objetivo de cada empresa. O projeto pode contemplar planejamento da estrutura, design responsivo, organização de conteúdo, fundamentos técnicos de SEO, formulários, mensuração e integrações. As funcionalidades são definidas após a análise das necessidades do negócio.",
  },
  {
    question: "Vale a pena investir em um site profissional?",
    answer:
      "Sim. Um site profissional fortalece credibilidade, melhora a apresentação da empresa, ajuda o cliente a entender os serviços e cria uma base para SEO, campanhas de tráfego pago e captação de oportunidades.",
  },
  {
    question: "A Cout Solutions cria landing pages em Niterói?",
    answer:
      "Sim. A Cout Solutions desenvolve landing pages para campanhas, serviços específicos, lançamentos, captação de leads e validação de ofertas, sempre com foco em clareza, conversão e mensuração.",
  },
  {
    question: "O site pode ajudar minha empresa a aparecer no Google?",
    answer:
      "Um site com boa estrutura técnica e conteúdo relevante pode melhorar as condições para ser encontrado nas buscas. No entanto, o posicionamento depende também da concorrência, da qualidade do conteúdo e da autoridade do domínio. Nenhuma posição é garantida.",
  },
  {
    question: "Minha empresa precisa de site se já usa Instagram?",
    answer:
      "Sim. Redes sociais ajudam na visibilidade, mas o site é o ativo próprio da empresa. Ele fortalece autoridade, aparece no Google, organiza informações e reduz dependência de plataformas externas.",
  },
  {
    question: "A Cout Solutions é uma empresa de criação de sites em Niterói?",
    answer:
      "Sim. A Cout Solutions nasceu em Niterói e desenvolve sites profissionais para empresas que precisam melhorar presença digital, clareza comercial, SEO, experiência mobile, mensuração e geração de oportunidades qualificadas.",
  },
  {
    question: "A Cout Solutions atende apenas Niterói?",
    answer:
      "Não. A Cout Solutions atende empresas de Niterói, do Rio de Janeiro e de outras regiões. O atendimento é on-line em todo o Brasil e presencial em Icaraí, somente com agendamento.",
  },
];

export default function CriacaoDeSitesNiteroiPriority() {
  const location = useLocation();
  const contactTarget = {
    pathname: location.pathname,
    search: location.search,
    hash: "#contact",
  };
  const [selectedFormat, setSelectedFormat] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSeoEffect(() => {
    const cleanupSeo = applySeoMeta({
      title: metaTitle,
      description: metaDescription,
      canonicalUrl,
      ogImage: "https://www.coutsolutions.com.br/logo.svg",
    });



    const cleanupJsonLd = createJsonLdScript(
      "json-ld-criacao-sites-niteroi-experience",
      {
        "@context": "https://schema.org",
        "@graph": [
          { '@type': 'WebPage', '@id': `${canonicalUrl}#webpage`, url: canonicalUrl, name: metaTitle, description: metaDescription, inLanguage: 'pt-BR', isPartOf: { '@id': 'https://www.coutsolutions.com.br/#website' } },
          {
            "@type": "Service",
            "@id": `${canonicalUrl}#service`,
            name: "Criação de Sites em Niterói",
            url: canonicalUrl,
            description: metaDescription,
            serviceType: serviceTypes,
            areaServed,
            provider: {
              "@id": "https://www.coutsolutions.com.br/#organization",
              "@type": "Organization",
              name: "Cout Solutions",
              url: "https://www.coutsolutions.com.br/",
              address: agencySeo.address,
            },
          },
          {
            "@type": "FAQPage",
            "@id": `${canonicalUrl}#faq`,
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          },
          {
            "@type": "BreadcrumbList",
            "@id": `${canonicalUrl}#breadcrumb`,
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.coutsolutions.com.br/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Criação de Sites em Niterói",
                item: canonicalUrl,
              },
            ],
          },
        ],
      },
    );

    return () => {
      cleanupJsonLd();
      cleanupSeo();
      restoreDefaultSeoMeta();
    };
  }, []);

  return (
    <div className="sites-editorial">
      <section className="se-hero" id="inicio" aria-labelledby="se-title">
        <div className="se-wrap se-hero-layout">
          <div className="se-hero-copy">
            <p className="se-eyebrow">Sites profissionais</p>
            <h1 id="se-title">
              Criação de sites em Niterói com <span>estratégia, SEO e conversão</span>
            </h1>
            <p className="se-lead">
              Sites profissionais e landing pages para apresentar seus serviços,
              facilitar o contato e acompanhar os pedidos de orçamento.
            </p>
            <Link className="se-button se-button-primary" to={contactTarget}>
              Solicitar orçamento <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <img
            className="se-hero-image"
            src="/images/sites-niteroi-commercial-hero-1536.webp"
            srcSet="/images/sites-niteroi-commercial-hero-768.webp 768w, /images/sites-niteroi-commercial-hero-1536.webp 1536w"
            sizes="(max-width: 768px) 100vw, 60vw"
            width="1536"
            height="1024"
            alt="Conceito de site apresentado em computador e celular com a identidade da Cout Solutions"
            fetchPriority="high"
          />
        </div>
      </section>
      <CommercialProofStrip />

      <section
        className="se-section se-dark"
        id="capacidades"
        aria-labelledby="se-formats-title"
      >
        <div className="se-wrap">
          <p className="se-eyebrow">Soluções</p>
          <div className="se-heading-grid">
            <h2 id="se-formats-title">
              O formato certo
              <br />
              para o seu projeto.
            </h2>
            <p>
              Uma página para uma oferta ou um site para apresentar vários
              serviços. A escolha começa pelo que sua empresa precisa comunicar.
            </p>
          </div>
          <div className="se-tabs" role="tablist" aria-label="Formatos de site">
            {formats.map((format, index) => (
              <button
                key={format.name}
                role="tab"
                id={`se-tab-${index}`}
                aria-selected={selectedFormat === index}
                aria-controls={`se-format-${index}`}
                tabIndex={selectedFormat === index ? 0 : -1}
                onClick={() => setSelectedFormat(index)}
                onKeyDown={(event) => {
                  const next = {
                    ArrowRight: (index + 1) % formats.length,
                    ArrowLeft: (index + formats.length - 1) % formats.length,
                    Home: 0,
                    End: formats.length - 1,
                  }[event.key];
                  if (next === undefined) return;
                  event.preventDefault();
                  setSelectedFormat(next);
                  const tab = event.currentTarget as HTMLButtonElement;
                  tab.parentElement
                    ?.querySelectorAll<HTMLButtonElement>("button")
                    [next]?.focus();
                }}
              >
                {format.name}
              </button>
            ))}
          </div>
          {formats.map((format, index) => (
            <div
              key={format.name}
              className="se-format"
              role="tabpanel"
              id={`se-format-${index}`}
              aria-labelledby={`se-tab-${index}`}
              hidden={selectedFormat !== index}
              tabIndex={0}
            >
              <div>
                <h3>{format.title}</h3>
                <p>{format.description}</p>
                <Link to={contactTarget} className="se-textlink">
                  Conversar sobre o projeto{" "}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </div>
              <ul>
                {format.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section
        className="se-section se-light"
        id="diagnostico"
        aria-labelledby="se-process-title"
      >
        <div className="se-wrap">
          <p className="se-eyebrow">Planejamento e desenvolvimento</p>
          <div className="se-heading-grid">
            <h2 id="se-process-title">
              Do primeiro contato
              <br />à publicação.
            </h2>
            <p>
              O investimento e o prazo dependem das páginas, do conteúdo
              disponível e das integrações. A proposta define as entregas e as
              etapas do seu projeto.
            </p>
          </div>
          <div className="se-process">
            {[
              [
                "Diagnóstico",
                "Entendemos seus serviços, seu público e o objetivo do site. Se houver um site atual, avaliamos o que precisa evoluir.",
              ],
              [
                "Estrutura e conteúdo",
                "Organizamos páginas, textos e caminhos de navegação. Definimos o que o visitante precisa encontrar antes de pedir um orçamento.",
              ],
              [
                "Design e desenvolvimento",
                "Criamos a interface e adaptamos a experiência ao celular, com atenção à leitura, ao desempenho e à estrutura de SEO.",
              ],
              [
                "Revisão e publicação",
                "Conferimos navegação, formulários e mensuração. Publicamos após a revisão das entregas previstas no escopo.",
              ],
            ].map(([title, text]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="se-section se-dark"
        id="sistema"
        aria-labelledby="se-system-title"
      >
        <div className="se-wrap se-split">
          <div>
            <p className="se-eyebrow">Infraestrutura digital</p>
            <h2 id="se-system-title">
              Uma experiência
              <br />
              bem conectada.
            </h2>
            <p className="se-body">
              Design, conteúdo e tecnologia participam do mesmo projeto. A
              estrutura ajuda o cliente a encontrar seu serviço e permite
              acompanhar as oportunidades que chegam pelo site.
            </p>
            <Link className="se-textlink" to="/seo-em-niteroi">
              Conheça o trabalho de SEO em Niterói{" "}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <div className="se-deliverables">
            {[
              [
                "SEO desde a estrutura",
                "Títulos, descrições, páginas de serviço e links internos alinhados às buscas do seu público.",
              ],
              [
                "Experiência no celular",
                "Conteúdo legível, navegação simples e formulários que funcionam em diferentes tamanhos de tela.",
              ],
              [
                "Mensuração e integrações",
                "Eventos e origem dos contatos, com conexões ao CRM e às automações conforme o escopo.",
              ],
            ].map(([title, text]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="se-section se-light"
        id="faq"
        aria-labelledby="se-faq-title"
      >
        <div className="se-wrap se-split">
          <div>
            <p className="se-eyebrow">Perguntas frequentes</p>
            <h2 id="se-faq-title">
              Antes de
              <br />
              começar.
            </h2>
            <p className="se-body">
              Escopo, presença no Google e atendimento para empresas de Niterói
              e outras regiões.
            </p>
          </div>
          <div className="se-faq-list">
            {faqs.map((faq, index) => (
              <article key={faq.question}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={openFaq === index}
                    aria-controls={`se-answer-${index}`}
                    id={`se-question-${index}`}
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  >
                    {faq.question}
                    <Plus size={18} aria-hidden="true" />
                  </button>
                </h3>
                <div
                  id={`se-answer-${index}`}
                  role="region"
                  aria-labelledby={`se-question-${index}`}
                  hidden={openFaq !== index}
                >
                  <p>{faq.answer}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="se-section se-dark se-contact"
        id="projeto"
        aria-labelledby="se-contact-title"
      >
        <div className="se-wrap se-heading-grid">
          <div>
            <p className="se-eyebrow">Vamos conversar</p>
            <h2 id="se-contact-title">
              Seu projeto
              <br />
              começa aqui.
            </h2>
          </div>
          <div>
            <p>
              Conte quais serviços quer divulgar e o que espera do novo site. Se
              já tiver um endereço, envie também para a avaliação.
            </p>
            <p>{agencySeo.attendance}</p>
            <Link className="se-button se-button-primary" to={contactTarget}>
              Solicitar orçamento <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link
              className="se-textlink"
              to="/insights/site-institucional-ou-landing-page"
            >
              Site institucional ou landing page{" "}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <Link className="se-textlink" to="/agencia-de-marketing-em-niteroi">
              Agência de marketing digital em Niterói{" "}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <Link className="se-textlink" to="/insights/quanto-custa-criar-site-profissional-niteroi">
              Quanto custa criar um site profissional em Niterói?{" "}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
