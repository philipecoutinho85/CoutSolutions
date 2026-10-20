import { useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles/sites-governance.css';

const principles = [
  {
    name: 'Clareza',
    field: 'Posicionamento',
    title: 'Clareza de posicionamento',
    description: 'A página precisa explicar rapidamente o que a empresa faz, para quem faz, por que merece confiança e qual deve ser o próximo passo.',
    question: 'Em poucos segundos, fica claro por que escolher a sua empresa?',
  },
  {
    name: 'Busca',
    field: 'Arquitetura & SEO',
    title: 'SEO desde a arquitetura',
    description: 'Title, description, headings, canonical, links internos, conteúdo e estrutura técnica devem ser considerados desde a construção.',
    question: 'O projeto considera como as pessoas procuram o seu serviço?',
  },
  {
    name: 'Conversão',
    field: 'Mensuração',
    title: 'Conversão e mensuração',
    description: 'CTAs, formulários, GA4, eventos e origem do tráfego precisam permitir medir o caminho entre visita, contato e oportunidade.',
    question: 'É possível acompanhar o caminho entre a visita e o contato?',
  },
  {
    name: 'Autonomia',
    field: 'Propriedade & evolução',
    title: 'Propriedade e evolução',
    description: 'Domínio, contas, dados e ativos devem permanecer sob controle da empresa, com base preparada para campanhas, automações e novas páginas.',
    question: 'O domínio, as contas e os dados continuam sob o seu controle?',
  },
];

export default function SitesGovernance() {
  const [open, setOpen] = useState<number | null>(0);
  const [selected, setSelected] = useState(0);

  function select(index: number) {
    setSelected(index);
    setOpen(current => current === index ? null : index);
  }

  return (
    <section className="mn-criteria sites-governance" id="criterios" aria-labelledby="sites-governance-title">
      <div className="mn-wrap">
        <div className="sg-topline">
          <div className="mn-section-label" aria-hidden="true"><span>03</span><i /><strong>Governance</strong></div>
          <span className="sg-edition">Design com intenção</span>
        </div>

        <div className="sg-intro">
          <p className="sg-manifesto">Criatividade.<em>Com critério.</em></p>
          <div className="sg-context">
            <h2 id="sites-governance-title">Como escolher uma empresa de criação de sites em Niterói</h2>
            <p>Compare mais do que estética e número de páginas. Avalie se o projeto conecta posicionamento, experiência mobile, SEO, velocidade, mensuração, propriedade dos ativos e capacidade de evolução depois da publicação.</p>
          </div>
        </div>

        <div className="sg-workbench">
          <div className="sg-signature" aria-hidden="true">
            <span className="sg-figure-note">Quatro princípios. Uma visão.</span>
            <svg className="sg-emblem" viewBox="0 0 440 380" fill="none" focusable="false">
              <circle cx="220" cy="190" r="166" className="sg-guide" />
              <path d="M28 190H64M376 190H412M220 0V28M220 352V380" className="sg-guide" />
              {[0, 1, 2, 3].map(index => (
                <g key={index} transform={`rotate(${index * 90 - 12} 220 190)`}>
                  <path
                    className={`sg-stroke${selected === index ? ' is-selected' : ''}`}
                    d="M220 190C112 193 77 111 134 68C211 11 319 132 220 190Z"
                    pathLength={1}
                  />
                  <circle cx="134" cy="68" r={selected === index ? 5 : 2.5} className={`sg-node${selected === index ? ' is-selected' : ''}`} />
                </g>
              ))}
              <circle cx="220" cy="190" r="49" fill="#f6f4f0" />
              <text x="220" y="184" textAnchor="middle" dominantBaseline="middle" className="sg-figure-number">{String(selected + 1).padStart(2, '0')}</text>
              <text x="220" y="216" textAnchor="middle" className="sg-figure-label">PRINCÍPIO</text>
            </svg>
            <div className="sg-figure-caption">
              <span>{String(selected + 1).padStart(2, '0')} / 04</span>
              <strong key={selected}>{principles[selected].title}</strong>
            </div>
            <p className="sg-art-note">A forma desperta interesse.<br />As decisões constroem confiança.</p>
          </div>

          <div className="sg-principles">
            <p className="sg-instruction">Explore os critérios de um bom projeto <span aria-hidden="true">↙</span></p>
            {principles.map((principle, index) => (
              <article className={`sg-principle${open === index ? ' is-open' : ''}`} key={principle.name}>
                <h3>
                  <button
                    type="button"
                    id={`sites-governance-trigger-${index}`}
                    aria-expanded={open === index}
                    aria-controls={`sites-governance-panel-${index}`}
                    onClick={() => select(index)}
                  >
                    <span className="sg-index">{String(index + 1).padStart(2, '0')}</span>
                    <span className="sg-principle-name">{principle.name}<small>{principle.field}</small></span>
                    <span className="sg-expand"><Plus size={18} strokeWidth={1.25} aria-hidden="true" /></span>
                  </button>
                </h3>
                <div
                  className="sg-detail"
                  id={`sites-governance-panel-${index}`}
                  role="region"
                  aria-labelledby={`sites-governance-trigger-${index}`}
                  hidden={open !== index}
                >
                  <p>{principle.description}</p>
                  <div className="sg-question"><span>Pergunta-chave</span><p>{principle.question}</p></div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="sg-footer">
          <p>Escolha pela experiência.<br /><strong>Decida pelos fundamentos.</strong></p>
          <div className="sg-links">
            <Link to="/servicos/criacao-de-sites">Conheça o serviço de criação de sites <ArrowUpRight size={18} aria-hidden="true" /></Link>
            <Link to="/seo-em-niteroi">Veja a estratégia de SEO em Niterói <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
