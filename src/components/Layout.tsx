import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Hexagon, Menu, Search, Home, User, Settings, Briefcase, Lightbulb, X, ArrowRight, Sun, Moon, Facebook, Instagram, Linkedin } from 'lucide-react';
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import CookieBanner from './CookieBanner';

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const navigate = useNavigate();
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' || 
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });
  const location = useLocation();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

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

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsMobileSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-white text-slate-900 font-sans transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      {/* Header */}
      <header ref={headerRef} className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-slate-100 bg-white/90 px-6 py-4 backdrop-blur-md lg:px-10 dark:border-slate-800 dark:bg-slate-950/90">
        <Link to="/" className="flex items-center gap-3 text-slate-900 dark:text-white">
          <img src="/logo.svg" alt="CoutSolutions Logo" className="h-8 w-8 object-contain" onError={(e) => {
            // Fallback se a imagem não carregar
            const target = e.target as HTMLImageElement;
            target.style.display = 'none';
            target.nextElementSibling?.classList.remove('hidden');
          }} />
          <div className="hidden items-center justify-center rounded-lg bg-[#fd3661] text-white">
            <Hexagon className="h-5 w-5 fill-current" />
          </div>
          <span className="text-xl font-extrabold leading-tight tracking-tight">Cout Solutions</span>
        </Link>

        <div className="hidden flex-1 justify-end gap-8 xl:flex items-center">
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
                  className={`group flex items-center gap-2 text-sm font-semibold transition-colors hover:text-[#fd3661] ${
                    isActive ? 'text-[#fd3661]' : 'text-slate-600 dark:text-slate-400 dark:hover:text-[#fd3661]'
                  }`}
                >
                  <Icon className="h-4 w-4 transition-transform group-hover:scale-110" />
                  {link.name}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-4">
            <button
              onClick={toggleDarkMode}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-all hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              aria-label="Alternar modo escuro"
            >
              {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <form onSubmit={handleSearch} className="relative hidden xl:block group">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#fd3661]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Buscar no site"
                placeholder="Buscar..."
                className="h-10 w-48 rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none transition-all duration-300 focus:w-64 focus:border-[#fd3661] focus:bg-white focus:ring-4 focus:ring-[#fd3661]/10 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:bg-slate-950"
              />
            </form>
            <Link
              to="/#contact"
              className="flex h-10 items-center justify-center rounded-lg bg-[#fd3661] px-5 text-sm font-bold text-white shadow-lg shadow-[#fd3661]/20 transition-transform hover:scale-105 active:scale-95"
            >
              Começar
            </Link>
          </div>
        </div>

        {/* Mobile Header Elements */}
        <div className="flex items-center gap-4 xl:hidden">
          <button
            onClick={toggleDarkMode}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label="Alternar modo escuro"
          >
            {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <button 
            onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
            aria-label="Buscar" 
            className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {isMobileSearchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Search Bar */}
      <AnimatePresence>
        {isMobileSearchOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="fixed top-[73px] left-0 right-0 z-40 border-b border-slate-100 bg-white px-6 py-4 shadow-lg dark:border-slate-800 dark:bg-slate-950 xl:hidden"
          >
            <form onSubmit={handleSearch} className="relative w-full">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
                aria-label="Buscar no site"
                placeholder="Buscar por serviços, artigos..."
                className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-base outline-none focus:border-[#fd3661] focus:bg-white focus:ring-4 focus:ring-[#fd3661]/10 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:bg-slate-950"
              />
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile/Tablet Bottom Navigation (App-like) */}
      <nav 
        className="fixed bottom-4 left-1/2 z-50 flex h-16 w-[92%] -translate-x-1/2 items-center justify-around rounded-2xl border border-white/20 bg-white/80 px-2 backdrop-blur-xl xl:hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] md:w-[400px] dark:border-slate-800 dark:bg-slate-900/80"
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
              className="group relative flex flex-col items-center justify-center w-16 h-full gap-0.5"
            >
              <div className={`relative flex h-8 w-8 items-center justify-center rounded-xl transition-all duration-300 ${isActive ? 'bg-[#fd3661] text-white shadow-lg shadow-[#fd3661]/30' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/50 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800/50'}`}>
                <Icon className={`h-4 w-4 transition-transform duration-300 ${isActive ? 'scale-110' : 'scale-100 group-hover:scale-110'}`} />
              </div>
              <span className={`text-[10px] font-medium transition-colors duration-300 ${isActive ? 'text-[#fd3661]' : 'text-slate-500 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white'}`}>
                {link.name}
              </span>
              {isActive && (
                <motion.div 
                  layoutId="activeTab"
                  className="absolute bottom-0.5 h-1 w-1 rounded-full bg-[#fd3661]"
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex flex-col pt-[73px] pb-24 xl:pb-0">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-100 bg-white pt-16 pb-12 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {/* Footer CTA */}
          <div className="mb-20 flex flex-col items-center justify-between gap-8 rounded-3xl bg-slate-900 p-8 text-center md:flex-row md:p-12 md:text-left dark:bg-slate-900/50 dark:border dark:border-slate-800">
            <div className="flex flex-col gap-3">
              <h2 className="text-2xl font-black tracking-tight text-white md:text-3xl">
                Pronto para transformar sua presença digital?
              </h2>
              <p className="max-w-xl text-sm text-slate-400 md:text-base">
                Nossa equipe de especialistas em Niterói está pronta para ajudar sua empresa a alcançar novos patamares com tecnologia e IA.
              </p>
            </div>
            <Link
              to="/#contact"
              className="group flex h-14 min-w-[200px] items-center justify-center gap-2 rounded-xl bg-[#fd3661] px-8 text-base font-bold text-white shadow-xl shadow-[#fd3661]/20 transition-all hover:bg-red-600 hover:shadow-[#fd3661]/40 active:scale-95"
            >
              Fale com um Especialista
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
            <div className="col-span-1 lg:col-span-1">
              <div className="mb-6 flex items-center gap-3">
                <img src="/logo.svg" alt="CoutSolutions Logo" className="h-10 w-10 object-contain" onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  target.nextElementSibling?.classList.remove('hidden');
                }} />
                <div className="hidden items-center justify-center rounded-lg bg-[#fd3661] text-white">
                  <Hexagon className="h-5 w-5 fill-current" />
                </div>
                <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">Cout Solutions</span>
              </div>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Transformando ideias em soluções digitais de alto impacto. Expertise em desenvolvimento, estratégia e inovação tecnológica.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8 lg:col-span-3 lg:grid-cols-3 lg:pl-20">
              <div>
                <h3 className="mb-6 text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-white">Empresa</h3>
                <ul className="space-y-4">
                  <li><Link to="/#about" className="text-sm text-slate-600 transition-colors hover:text-[#fd3661] dark:text-slate-400 dark:hover:text-[#fd3661]">Sobre Nós</Link></li>
                  <li><Link to="/#portfolio" className="text-sm text-slate-600 transition-colors hover:text-[#fd3661] dark:text-slate-400 dark:hover:text-[#fd3661]">Portfólio</Link></li>
                  <li><Link to="/insights" className="text-sm text-slate-600 transition-colors hover:text-[#fd3661] dark:text-slate-400 dark:hover:text-[#fd3661]">Insights</Link></li>
                  <li><Link to="/#contact" className="text-sm text-slate-600 transition-colors hover:text-[#fd3661] dark:text-slate-400 dark:hover:text-[#fd3661]">Contato</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="mb-6 text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-white">Serviços</h3>
                <ul className="space-y-4">
                  <li><Link to="/#services" className="text-sm text-slate-600 transition-colors hover:text-[#fd3661] dark:text-slate-400 dark:hover:text-[#fd3661]">Estratégia Digital</Link></li>
                  <li><Link to="/#services" className="text-sm text-slate-600 transition-colors hover:text-[#fd3661] dark:text-slate-400 dark:hover:text-[#fd3661]">Engenharia Digital</Link></li>
                  <li><Link to="/#services" className="text-sm text-slate-600 transition-colors hover:text-[#fd3661] dark:text-slate-400 dark:hover:text-[#fd3661]">Inteligência Artificial</Link></li>
                  <li><Link to="/#services" className="text-sm text-slate-600 transition-colors hover:text-[#fd3661] dark:text-slate-400 dark:hover:text-[#fd3661]">Cloud Consulting</Link></li>
                </ul>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <h3 className="mb-6 text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-white">Social</h3>
                <div className="flex gap-4">
                  <a href="https://www.facebook.com/profile.php?id=61567690607538" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-700 transition-all hover:bg-[#fd3661] hover:text-white dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-[#fd3661] dark:hover:text-white">
                    <Facebook className="h-5 w-5" />
                  </a>
                  <a href="https://www.instagram.com/cout_solutions/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-700 transition-all hover:bg-[#fd3661] hover:text-white dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-[#fd3661] dark:hover:text-white">
                    <Instagram className="h-5 w-5" />
                  </a>
                  <a href="https://www.linkedin.com/company/cout-solutions/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-700 transition-all hover:bg-[#fd3661] hover:text-white dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-[#fd3661] dark:hover:text-white">
                    <Linkedin className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-16 flex flex-col items-center justify-between border-t border-slate-100 pt-8 sm:flex-row dark:border-slate-800">
            <div className="flex flex-col items-center sm:items-start gap-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">© 2026 Cout Solutions. Todos os direitos reservados.</p>
              <p className="text-[10px] font-medium uppercase tracking-widest text-slate-400 dark:text-slate-500">Marca registrada no INPI</p>
            </div>
            <div className="mt-4 flex gap-8 sm:mt-0">
              <Link to="/privacy" className="text-xs text-slate-500 hover:text-[#fd3661] dark:text-slate-400 dark:hover:text-[#fd3661]">Privacidade</Link>
              <Link to="/terms" className="text-xs text-slate-500 hover:text-[#fd3661] dark:text-slate-400 dark:hover:text-[#fd3661]">Termos</Link>
              <Link to="/cookies" className="text-xs text-slate-500 hover:text-[#fd3661] dark:text-slate-400 dark:hover:text-[#fd3661]">Cookies</Link>
            </div>
          </div>
        </div>
      </footer>
      <CookieBanner />
    </div>
  );
}
