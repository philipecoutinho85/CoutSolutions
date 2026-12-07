import { Link } from 'react-router-dom';
import '../styles/sites-governance.css';

export default function SitesGovernance() {
  return (
    <section className="site-study" id="criterios" aria-labelledby="site-study-title">
      <div className="mn-wrap">
        <header className="site-study-heading">
          <h2 id="site-study-title">Seu próximo site.<br /><em>Uma nova impressão.</em></h2>
          <p>Design para apresentar sua empresa com a atenção que ela merece. Do primeiro olhar ao pedido de orçamento.</p>
        </header>
        <figure className="site-study-plate">
          <img src="/images/case-automotive-original.png" width="1672" height="941"
            loading="lazy" alt="Estudo de direção visual automotiva com veículo grafite e iluminação de estúdio" />
          <figcaption><strong>Cout Lab</strong><span>Direção visual · Estudo conceitual automotivo</span></figcaption>
        </figure>
        <div className="site-study-bottom">
          <p>Cada projeto começa pelo seu negócio. Organizamos conteúdo, navegação e pontos de contato para que o visitante entenda sua oferta e encontre o caminho para conversar com você.</p>
          <Link to="/#contact">Vamos criar seu site <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>
  );
}
