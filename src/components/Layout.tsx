import { Link, Outlet, useLocation } from 'react-router-dom';
import { Hexagon, Menu, Search, Home, User, Settings, Briefcase, Lightbulb, X } from 'lucide-react';
import { useState, useEffect, useRef, useMemo } from 'react';
import { AnimatePresence, motion } from 'motion/react';

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        const headerOffset = headerRef.current?.offsetHeight || 73;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location]);

  const navLinks = useMemo(() => [
    { name: 'Início', path: '/', icon: Home },
    { name: 'Sobre', path: '/#about', icon: User },
    { name: 'Serviços', path: '/#services', icon: Settings },
    { name: 'Portfólio', path: '/#portfolio', icon: Briefcase },
    { name: 'Insights', path: '/insights', icon: Lightbulb },
  ], []);

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-white text-slate-900 font-sans">
      {/* Header */}
      <header ref={headerRef} className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-slate-100 bg-white/90 px-6 py-4 backdrop-blur-md lg:px-10">
        <Link to="/" className="flex items-center gap-3 text-slate-900">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#e63946] text-white">
            <Hexagon className="h-5 w-5 fill-current" />
          </div>
          <span className="text-xl font-extrabold leading-tight tracking-tight">CoutSolutions</span>
        </Link>

        <div className="hidden flex-1 justify-end gap-8 lg:flex items-center">
          <nav className="flex items-center gap-8">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = link.path.includes('#') 
                ? location.hash === link.path.substring(1) 
                : location.pathname === link.path && !location.hash;

              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`group flex items-center gap-2 text-sm font-semibold transition-colors hover:text-[#e63946] ${
                    isActive ? 'text-[#e63946]' : 'text-slate-600'
                  }`}
                >
                  <Icon className="h-4 w-4 transition-transform group-hover:scale-110" />
                  {link.name}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-4">
            <div className="relative hidden lg:block group">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#e63946]" />
              <input
                type="text"
                aria-label="Buscar no site"
                placeholder="Buscar..."
                className="h-10 w-48 rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none transition-all duration-300 focus:w-64 focus:border-[#e63946] focus:bg-white focus:ring-4 focus:ring-[#e63946]/10"
              />
            </div>
            <Link
              to="/#contact"
              className="flex h-10 items-center justify-center rounded-lg bg-[#e63946] px-5 text-sm font-bold text-white shadow-lg shadow-[#e63946]/20 transition-transform hover:scale-105 active:scale-95"
            >
              Começar
            </Link>
          </div>
        </div>

        {/* Mobile Header Elements */}
        <div className="flex items-center gap-4 lg:hidden">
          <button aria-label="Buscar" className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100">
            <Search className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile Bottom Navigation (App-like) */}
      <nav 
        className="fixed bottom-0 left-0 right-0 z-50 flex h-[calc(4rem+env(safe-area-inset-bottom))] items-start justify-around border-t border-slate-100 bg-white/90 px-2 pt-2 backdrop-blur-lg lg:hidden shadow-[0_-10px_40px_rgba(0,0,0,0.05)]"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        {navLinks.map((link) => {
          const Icon = link.icon;
          const isActive = link.path.includes('#') 
            ? location.hash === link.path.substring(1) 
            : location.pathname === link.path && !location.hash;

          return (
            <Link
              key={link.name}
              to={link.path}
              aria-label={link.name}
              className="group relative flex flex-col items-center justify-center w-16 h-full gap-1"
            >
              <div className={`relative flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 ${isActive ? 'bg-[#e63946]/10 text-[#e63946]' : 'text-slate-600 group-hover:text-slate-900 group-hover:bg-slate-50'}`}>
                <Icon className={`h-6 w-6 transition-transform duration-300 ${isActive ? 'scale-110' : 'scale-100 group-hover:scale-110'}`} />
                {isActive && (
                  <span className="absolute -bottom-1.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#e63946] shadow-[0_0_8px_rgba(255,87,87,0.8)]"></span>
                )}
              </div>
              {/* Tooltip */}
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 rounded bg-slate-900 px-2 py-1 text-xs font-medium text-white opacity-0 transition-all duration-300 group-hover:-translate-y-1 group-hover:opacity-100 pointer-events-none whitespace-nowrap shadow-lg">
                {link.name}
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900"></div>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex flex-col pt-[73px] pb-16 lg:pb-0">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-100 bg-white py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
            <div className="col-span-1 lg:col-span-1">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#e63946] text-white">
                  <Hexagon className="h-5 w-5 fill-current" />
                </div>
                <span className="text-xl font-extrabold tracking-tight text-slate-900">CoutSolutions</span>
              </div>
              <p className="text-sm leading-relaxed text-slate-600">
                Transformando ideias em soluções digitais de alto impacto. Expertise em desenvolvimento, estratégia e inovação tecnológica.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8 lg:col-span-3 lg:grid-cols-3 lg:pl-20">
              <div>
                <h3 className="mb-6 text-xs font-bold uppercase tracking-widest text-slate-900">Empresa</h3>
                <ul className="space-y-4">
                  <li><Link to="/#about" className="text-sm text-slate-600 transition-colors hover:text-[#e63946]">Sobre Nós</Link></li>
                  <li><Link to="/#portfolio" className="text-sm text-slate-600 transition-colors hover:text-[#e63946]">Portfólio</Link></li>
                  <li><Link to="/insights" className="text-sm text-slate-600 transition-colors hover:text-[#e63946]">Insights</Link></li>
                  <li><Link to="/#contact" className="text-sm text-slate-600 transition-colors hover:text-[#e63946]">Contato</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="mb-6 text-xs font-bold uppercase tracking-widest text-slate-900">Serviços</h3>
                <ul className="space-y-4">
                  <li><Link to="/#services" className="text-sm text-slate-600 transition-colors hover:text-[#e63946]">Software sob medida</Link></li>
                  <li><Link to="/#services" className="text-sm text-slate-600 transition-colors hover:text-[#e63946]">Design UI/UX</Link></li>
                  <li><Link to="/#services" className="text-sm text-slate-600 transition-colors hover:text-[#e63946]">IA e Automação</Link></li>
                  <li><Link to="/#services" className="text-sm text-slate-600 transition-colors hover:text-[#e63946]">Cloud Consulting</Link></li>
                </ul>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <h3 className="mb-6 text-xs font-bold uppercase tracking-widest text-slate-900">Social</h3>
                <div className="flex gap-4">
                  <a href="#" aria-label="LinkedIn" className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-700 transition-all hover:bg-[#e63946] hover:text-white">
                    <span className="text-sm font-bold" aria-hidden="true">In</span>
                  </a>
                  <a href="#" aria-label="Twitter" className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-700 transition-all hover:bg-[#e63946] hover:text-white">
                    <span className="text-sm font-bold" aria-hidden="true">Tw</span>
                  </a>
                  <a href="#" aria-label="GitHub" className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-700 transition-all hover:bg-[#e63946] hover:text-white">
                    <span className="text-sm font-bold" aria-hidden="true">Gh</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-16 flex flex-col items-center justify-between border-t border-slate-100 pt-8 sm:flex-row">
            <p className="text-xs text-slate-500">© 2024 CoutSolutions. Todos os direitos reservados.</p>
            <div className="mt-4 flex gap-8 sm:mt-0">
              <a href="#" className="text-xs text-slate-500 hover:text-[#e63946]">Privacidade</a>
              <a href="#" className="text-xs text-slate-500 hover:text-[#e63946]">Termos</a>
              <a href="#" className="text-xs text-slate-500 hover:text-[#e63946]">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
