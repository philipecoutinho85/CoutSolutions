import { Link } from 'react-router-dom';
import { commercialCases } from '../data/commercialCases';
import '../styles/commercial-proof-strip.css';

export default function CommercialProofStrip() {
  const projects = ['pascual-saude', 'casa-niteroi', 'podology-brasil', 'too-clean']
    .map(slug => commercialCases.find(project => project.slug === slug)!);
  return (
    <section className="commercial-proof-strip" aria-labelledby="commercial-proof-title">
      <div className="commercial-proof-inner">
        <header><div><p className="commercial-proof-kicker">Projetos reais</p><h2 id="commercial-proof-title">Experiência que você pode conhecer.</h2></div>
          <p>Conheça o escopo dos sites desenvolvidos pela Cout Solutions e as evidências disponíveis de cada projeto.</p></header>
        <div className="commercial-proof-list">
          {projects.map(project => <Link key={project.slug} to={'/cases/' + project.slug} className="commercial-proof-link">
            <img src={project.logo} alt="" width={180} height={96} loading="lazy" decoding="async" />
            <div><span>{project.status}</span><h3>{project.name}</h3><p>{project.intro}</p></div><span aria-hidden="true" className="commercial-proof-arrow">↗</span>
          </Link>)}
        </div>
        <Link to="/cases" className="commercial-proof-all">Ver todos os projetos <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
  );
}
