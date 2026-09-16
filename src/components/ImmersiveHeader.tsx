import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function ImmersiveHeader() {
  const { search } = useLocation();
  const homeLink = (hash: string) => ({ pathname: '/', search, hash });
  return (
    <header className="immersive-header">
      <Link to={homeLink('#home')} aria-label="Cout Solutions — página inicial"><BrandLogo iconClassName="h-9 w-9 object-contain" wordmarkClassName="text-xl text-white" /></Link>
      <nav aria-label="Navegação principal" className="immersive-nav">
        <Link to={homeLink('#home')}>Início</Link>
        <Link to={homeLink('#services')}>Soluções</Link>
        <Link to="/ferramentas">Ferramentas</Link>
        <Link to="/cases">Cases</Link>
        <Link to={homeLink('#about')}>Sobre</Link>
        <Link to={homeLink('#content')}>Insights</Link>
      </nav>
      <Link to={homeLink('#contact')} className="immersive-header-cta">Falar com um especialista <ArrowRight size={16} aria-hidden="true" /></Link>
    </header>
  );
}
