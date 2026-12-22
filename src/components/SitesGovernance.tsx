import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles/sites-governance.css';

export default function SitesGovernance() {
  return (
    <section className="mn-system" id="criterios" aria-labelledby="site-study-title">
      <div className="mn-wrap">
        <div className="mn-system-layout">
          <div className="mn-system-copy">
            <span className="mn-kicker">Cout Lab</span>
            <h2 id="site-study-title">Design para um site automotivo</h2>
            <p>Neste estudo conceitual, a luz acompanha as linhas da carroceria. O visitante vê os detalhes do modelo logo na abertura da página, antes de consultar a ficha técnica.</p>
            <div className="site-study-action">
              <Link className="mn-button mn-button-primary" to="/#contact">
                Solicitar orçamento <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <img className="site-study-image" src="/images/case-automotive-original-1536.webp"
            srcSet="/images/case-automotive-original-768.webp 768w, /images/case-automotive-original-1536.webp 1536w"
            sizes="(max-width: 768px) 100vw, 50vw"
            width="1672" height="941" loading="lazy"
            alt="Veículo grafite com a carroceria iluminada em um cenário escuro" />
        </div>
      </div>
    </section>
  );
}
