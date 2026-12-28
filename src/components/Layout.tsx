import { ArrowRight, BookOpen, Building2, Calculator, Facebook, Home, Instagram, Linkedin, Mail, Settings } from 'lucide-react';
import { useEffect, useMemo, useRef } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import BrandLogo from './BrandLogo';
import { agencySeo } from '../data/marketingNiteroiSeoContent.js';
import CookieBanner from './CookieBanner';
import LegacyArticleEnhancements from './LegacyArticleEnhancements';

export default function Layout() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const hideInternalFooterCta = [
    '/agencia-de-marketing-em-niteroi',
    '/criacao-de-sites-em-niteroi',
    '/servicos/criacao-de-sites',
    '/servicos/trafego-pago'
  ].includes(location.pathname);
  const headerRef = useRef<HTMLElement>(null);
  const previousPathRef = useRef(location.pathname);

  useEffect(() => {
    document.documentElement.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  }, []);

  useEffect(() => {
    const pathChanged = previousPathRef.current !== location.pathname;
    previousPathRef.current = location.pathname;

    if (location.hash) {
      window.setTimeout(() => {
        const element = document.getElementById(location.hash.substring(1));
        if (!element) return;
        const headerOffset = headerRef.current?.offsetHeight || (isHome ? (window.innerWidth <= 760 ? 73 : 90) : 72);
        const elementPosition = element.getBoundingClientRect().top;
        window.scrollTo({ top: elementPosition + window.scrollY - headerOffset, behavior: 'smooth' });
      }, 80);
    } else if (pathChanged) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [isHome, location.hash, location.pathname]);

  const desktopLinks = useMemo(() => [
    { name: 'Home', path: '/#inicio' },
    { name: 'Serviços', path: '/#solucoes' },
    { name: 'Ferramentas', path: '/ferramentas' },
    { name: 'Sobre', path: '/#sobre' },
    { name: 'Conteúdo', path: '/#insights' },
    { name: 'Contato', path: '/#contact' }
  ], []);

  const mobileLinks = useMemo(() => [
    { name: 'Home', path: '/#inicio', icon: Home },
    { name: 'Serviços', path: '/#solucoes', icon: Settings },
    { name: 'Ferramentas', path: '/ferramentas', icon: Calculator },
    { name: 'Sobre', path: '/#sobre', icon: Building2 },
    { name: 'Conteúdo', path: '/#insights', icon: BookOpen },
    { name: 'Contato', path: '/#contact', icon: Mail }
  ], []);

  const serviceLinks = useMemo(() => [
    { name: 'SEO e SEO Local', path: '/servicos/seo' },
    { name: 'Criação de Sites', path: '/servicos/criacao-de-sites' },
    { name: 'Tráfego Pago', path: '/servicos/trafego-pago' },
    { name: 'Automação com IA', path: '/servicos/automacao-com-ia' },
    { name: 'Aplicativos Mobile', path: '/servicos/aplicativos-mobile' },
    { name: 'Soluções em Nuvem', path: '/servicos/solucoes-em-nuvem' }
  ], []);

  const isActive = (path: string) => {
    if (path === '/#inicio') return location.pathname === '/' && (!location.hash || location.hash === '#inicio' || location.hash === '#home');
    if (path.includes('#')) return location.pathname === '/' && location.hash === path.substring(1);
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <div className={`relative flex min-h-screen w-full flex-col overflow-x-hidden ${isHome ? 'bg-white text-slate-950' : 'internal-page-shell'}`}>
      {!isHome && <header ref={headerRef} className="internal-header fixed inset-x-0 top-0 z-50 border-b">
        <div className="relative mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-10">
          <Link to="/#inicio" className="absolute left-1/2 top-1/2 flex min-w-11 -translate-x-1/2 -translate-y-1/2 items-center sm:static sm:top-auto sm:translate-x-0 sm:translate-y-0" aria-label="Cout Solutions — página inicial">
            <BrandLogo iconClassName="h-9 w-9 object-contain" wordmarkClassName="text-xl text-white" />
          </Link>

          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 xl:flex" aria-label="Navegação principal">
            {desktopLinks.map((link) => (
              <Link key={link.path} to={link.path} className={`text-sm font-medium transition-colors hover:text-[#fd3661] ${isActive(link.path) ? 'text-[#fd3661]' : 'text-zinc-300'}`}>
                {link.name}
              </Link>
            ))}
          </nav>

          <Link to="/#contact" className="hidden items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-all hover:border-[#fd3661]/55 hover:bg-[#fd3661] sm:inline-flex">
            Fale com um especialista <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </header>}

      {!isHome && <nav className="internal-mobile-nav fixed bottom-4 left-1/2 z-50 flex h-[68px] w-[calc(100%-24px)] max-w-md -translate-x-1/2 items-center justify-around rounded-[1.4rem] border px-1 backdrop-blur-xl xl:hidden" aria-label="Navegação rápida">
        {mobileLinks.map((link) => {
          const Icon = link.icon;
          const active = isActive(link.path);
          return (
            <Link key={link.path} to={link.path} aria-label={link.name} className="group flex h-full min-w-12 flex-col items-center justify-center gap-1">
              <div className={`flex h-8 w-8 items-center justify-center rounded-xl transition-all ${active ? 'bg-[#fd3661] text-white shadow-md shadow-[#fd3661]/25' : 'text-zinc-400 group-hover:bg-white/10 group-hover:text-white'}`}><Icon className="h-4 w-4" /></div>
              <span className={`text-[10px] font-medium ${active ? 'text-[#fd3661]' : 'text-zinc-400'}`}>{link.name}</span>
            </Link>
          );
        })}
      </nav>}

      <main className={`flex flex-1 flex-col ${isHome ? '' : 'internal-page-main pb-24 pt-[72px] xl:pb-0'}`}>
        <Outlet />
        <LegacyArticleEnhancements />
      </main>

      {!isHome && <footer className="internal-footer mt-auto border-t pb-12 pt-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {!hideInternalFooterCta && <div className="internal-footer-cta mb-16 grid gap-8 rounded-[2rem] p-8 text-white md:grid-cols-[1fr_auto] md:items-center md:p-11">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#fd3661]"><Building2 className="h-4 w-4" /> Marketing e tecnologia</span>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-white">Seu próximo desafio digital precisa de uma visão integrada?</h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-zinc-400">Estratégia, experiência, marketing, tecnologia, dados e automação conectados ao mesmo objetivo de negócio.</p>
            </div>
            <Link to="/#contact" className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-[#fd3661] px-7 py-4 text-sm font-semibold text-[#050505] transition-all hover:bg-white hover:text-slate-950">Conversar com a Cout Solutions <ArrowRight className="h-4 w-4" /></Link>
          </div>}

          <div className="grid gap-12 lg:grid-cols-4">
            <div>
              <BrandLogo iconClassName="h-10 w-10 object-contain" wordmarkClassName="text-xl text-white" />
              <p className="mt-5 text-sm leading-relaxed text-zinc-400">Marketing, tecnologia e inteligência para transformar presença digital em experiência, eficiência e crescimento.</p>
              <address className="mt-4 text-sm not-italic leading-relaxed text-zinc-400">{agencySeo.addressLabel}</address>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{agencySeo.scheduleLabel}</p>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">Institucional</h3>
              <ul className="mt-5 space-y-3 text-sm text-zinc-400">
                <li><Link to="/sobre-a-cout-solutions" className="hover:text-[#fd3661]">Sobre</Link></li>
                <li><Link to="/cases" className="hover:text-[#fd3661]">Cases</Link></li>
                <li><a href="/ferramentas" className="hover:text-[#fd3661]">Ferramentas de Growth</a></li>
                <li><Link to="/insights" className="hover:text-[#fd3661]">Conteúdo</Link></li>
                <li><Link to="/#contact" className="hover:text-[#fd3661]">Contato</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">Serviços</h3>
              <ul className="mt-5 space-y-3 text-sm text-zinc-400">
                {serviceLinks.map((service) => <li key={service.path}><Link to={service.path} className="hover:text-[#fd3661]">{service.name}</Link></li>)}
                <li><Link to="/agencia-de-marketing-em-niteroi" className="hover:text-[#fd3661]">Agência de marketing digital em Niterói</Link></li>
                <li><Link to="/criacao-de-sites-em-niteroi" className="hover:text-[#fd3661]">Criação de sites em Niterói</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">Canais oficiais</h3>
              <div className="mt-5 flex gap-3">
                <a href="https://www.facebook.com/profile.php?id=61567690607538" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-zinc-400 transition-all hover:border-[#fd3661] hover:bg-[#fd3661] hover:text-white"><Facebook className="h-5 w-5" /></a>
                <a href="https://www.instagram.com/cout_solutions/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-zinc-400 transition-all hover:border-[#fd3661] hover:bg-[#fd3661] hover:text-white"><Instagram className="h-5 w-5" /></a>
                <a href="https://www.linkedin.com/company/cout-solutions/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-zinc-400 transition-all hover:border-[#fd3661] hover:bg-[#fd3661] hover:text-white"><Linkedin className="h-5 w-5" /></a>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-5 border-t border-white/10 pt-7 text-xs text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
            <div><p>© 2026 Cout Solutions. Todos os direitos reservados.</p><p className="mt-1 uppercase tracking-[0.16em] text-zinc-400">Marca registrada no INPI</p></div>
            <div className="flex gap-6"><Link to="/privacy" className="hover:text-[#fd3661]">Privacidade</Link><Link to="/terms" className="hover:text-[#fd3661]">Termos</Link><Link to="/cookies" className="hover:text-[#fd3661]">Cookies</Link></div>
          </div>
        </div>
      </footer>}
      <CookieBanner />
    </div>
  );
}
