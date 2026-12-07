import { Link } from 'react-router-dom';
import '../styles/sites-governance.css';

export default function SitesGovernance() {
  return (
    <section className="site-study" id="criterios" aria-labelledby="site-study-title">
      <div className="mn-wrap site-study-layout">
        <figure className="site-study-plate">
          <img src="/images/case-automotive-original.png" width="1672" height="941"
            loading="lazy" alt="Carro grafite em um cenário escuro" />
          <figcaption>Cout Lab <span>Estudo conceitual automotivo</span></figcaption>
        </figure>
        <div className="site-study-copy">
          <h2 id="site-study-title">O que mostrar primeiro no seu site?</h2>
          <p>Neste estudo, escolhemos mostrar o carro antes da ficha técnica. Quem chega vê o desenho do veículo. A comparação entre versões vem depois.</p>
          <p>Para uma empresa de serviços, a escolha pode ser outra. Um escritório de arquitetura pode abrir com uma obra concluída. Uma assistência técnica pode começar pelos aparelhos que conserta e pelo bairro onde atende.</p>
          <p>Ao planejar seu site, começamos por uma pergunta: o que seu cliente precisa ver antes de pedir um orçamento?</p>
          <nav aria-label="Serviços relacionados ao projeto">
            <Link to="/servicos/criacao-de-sites">Criação de sites</Link>
            <Link to="/seo-em-niteroi">SEO em Niterói</Link>
          </nav>
        </div>
      </div>
    </section>
  );
}
