import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, BookOpen, Building2, Facebook, FileCheck2, Home, Instagram, Linkedin, Mail, Menu, Settings, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import CookieBanner from './CookieBanner';
import Logo from './Logo';

export default function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    document.documentElement.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);

    if (location.hash) {
      window.setTimeout(() => {
        const element = document.getElementById(location.hash.substring(1));
        if (!element) return;
        const headerOffset = headerRef.current?.offsetHeight || 72;
        const elementPosition = element.getBoundingClientRect().top;
        window.scrollTo({ top: elementPosition + window.scrollY - headerOffset, behavior: 'smooth' });
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location]);

  const desktopLinks = useMemo(() => [
    { name: 'Serviços', path: '/#services' },
    { name: 'Cases', path: '/cases' },
    { name: 'Provas Comerciais', path: '/provas-comerciais' },
    { name: 'Conteúdos', path: '/insights' },
    { name: 'Sobre', path: '/#about' },
    { name: 'Contato', path: '/#contact' }
  ], []);

  const mobileLinks = useMemo(() => [
    { name: 'Início', path: '/', icon: Home },
    { name: 'Serviços', path: '/#services', icon: Settings },
    { name: 'Cases', path: '/cases', icon: FileCheck2 },
    { name: 'Conteúdos', path: '/insights', icon: BookOpen },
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
    if (path === '/') return location.pathname === '/' && !location.hash;
    if (path.includes('#')) return location.pathname === '/' && location.hash === path.substring(1);
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-white text-slate-950">
      <header ref={headerRef} className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/88 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-10">
          <Link to="/" className="flex items-center gap-3" aria-label="Cout Solutions — página inicial">
            <Logo className="h-9 w-9 object-contain" />
            <span className="leading-none">
              <strong className="block text-base font-semibold tracking-[0.12em] text-slate-950">COUT</strong>
              <span className="mt-1 block text-[9px] font-semibold tracking-[0.34em] text-slate-500">SOLUTIONS</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 xl:flex" aria-label="Navegação principal">
            {desktopLinks.map((link) => (
              <Link key={link.path} to={link.path} className={`text-sm font-medium transition-colors hover:text-[#fd3661] ${isActive(link.path) ? 'text-[#fd3661]' : 'text-slate-600'}`}>
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link to="/#contact" className="hidden items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-[#fd3661] hover:shadow-lg hover:shadow-[#fd3661]/20 sm:inline-flex">
              Fale com um especialista <ArrowRight className="h-4 w-4" />
            </Link>
            <button type="button" onClick={() => setIsMobileMenuOpen((current) => !current)} className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-950 xl:hidden" aria-label={isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={isMobileMenuOpen}>
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.22 }} className="fixed inset-x-0 top-[72px] z-40 border-b border-slate-200 bg-white px-5 py-6 shadow-[0_22px_60px_rgba(15,23,42,0.12)] xl:hidden">
            <nav className="mx-auto grid max-w-xl gap-2" aria-label="Menu móvel">
              {desktopLinks.map((link) => (
                <Link key={link.path} to={link.path} className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-semibold text-slate-950 transition-colors hover:bg-slate-50 hover:text-[#fd3661]">
                  {link.name}<ArrowRight className="h-4 w-4" />
                </Link>
              ))}
              <Link to="/#contact" className="mt-3 flex items-center justify-center gap-2 rounded-2xl bg-[#fd3661] px-5 py-4 text-base font-semibold text-white">Fale com um especialista <ArrowRight className="h-5 w-5" /></Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <nav className="fixed bottom-4 left-1/2 z-50 flex h-[68px] w-[calc(100%-24px)] max-w-md -translate-x-1/2 items-center justify-around rounded-[1.4rem] border border-slate-200 bg-white/92 px-1 shadow-[0_22px_60px_rgba(15,23,42,0.16)] backdrop-blur-xl xl:hidden" aria-label="Navegação rápida">
        {mobileLinks.map((link) => {
          const Icon = link.icon;
          const active = isActive(link.path);
          return (
            <Link key={link.path} to={link.path} aria-label={link.name} className="group flex h-full min-w-14 flex-col items-center justify-center gap-1">
              <div className={`flex h-8 w-8 items-center justify-center rounded-xl transition-all ${active ? 'bg-[#fd3661] text-white shadow-md shadow-[#fd3661]/25' : 'text-slate-500 group-hover:bg-slate-100 group-hover:text-slate-950'}`}><Icon className="h-4 w-4" /></div>
              <span className={`text-[10px] font-medium ${active ? 'text-[#fd3661]' : 'text-slate-500'}`}>{link.name}</span>
            </Link>
          );
        })}
      </nav>

      <main className="flex flex-1 flex-col pb-24 pt-[72px] xl:pb-0">
        <Outlet />
      </main>

      <footer className="mt-auto border-t border-slate-200 bg-white pb-12 pt-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-16 grid gap-8 rounded-[2rem] bg-slate-950 p-8 text-white md:grid-cols-[1fr_auto] md:items-center md:p-11">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#fd3661]"><Building2 className="h-4 w-4" /> Marketing e tecnologia</span>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em]">Pronto para transformar sua presença digital?</h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-slate-400">Estratégia, sites, SEO, tráfego, inteligência artificial, aplicativos e integrações conectados ao crescimento da sua empresa.</p>
            </div>
            <Link to="/#contact" className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-[#fd3661] px-7 py-4 text-sm font-semibold text-white transition-all hover:bg-white hover:text-slate-950">Fale com um especialista <ArrowRight className="h-4 w-4" /></Link>
          </div>

          <div className="grid gap-12 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-3"><Logo className="h-10 w-10 object-contain" /><span><strong className="block text-base font-semibold tracking-[0.12em]">COUT</strong><span className="block text-[9px] tracking-[0.3em] text-slate-500">SOLUTIONS</span></span></div>
              <p className="mt-5 text-sm leading-relaxed text-slate-600">Marketing digital, tecnologia e inteligência artificial para empresas que precisam ser encontradas, escolhidas e convertidas.</p>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-950">Institucional</h3>
              <ul className="mt-5 space-y-3 text-sm text-slate-600">
                <li><Link to="/#about" className="hover:text-[#fd3661]">Sobre</Link></li>
                <li><Link to="/cases" className="hover:text-[#fd3661]">Cases</Link></li>
                <li><Link to="/provas-comerciais" className="hover:text-[#fd3661]">Provas comerciais</Link></li>
                <li><Link to="/insights" className="hover:text-[#fd3661]">Conteúdos</Link></li>
                <li><Link to="/#contact" className="hover:text-[#fd3661]">Contato</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-950">Serviços</h3>
              <ul className="mt-5 space-y-3 text-sm text-slate-600">
                {serviceLinks.map((service) => <li key={service.path}><Link to={service.path} className="hover:text-[#fd3661]">{service.name}</Link></li>)}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-950">Canais oficiais</h3>
              <div className="mt-5 flex gap-3">
                <a href="https://www.facebook.com/profile.php?id=61567690607538" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-all hover:border-[#fd3661] hover:bg-[#fd3661] hover:text-white"><Facebook className="h-5 w-5" /></a>
                <a href="https://www.instagram.com/cout_solutions/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-all hover:border-[#fd3661] hover:bg-[#fd3661] hover:text-white"><Instagram className="h-5 w-5" /></a>
                <a href="https://www.linkedin.com/company/cout-solutions/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-all hover:border-[#fd3661] hover:bg-[#fd3661] hover:text-white"><Linkedin className="h-5 w-5" /></a>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-5 border-t border-slate-200 pt-7 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <div><p>© 2026 Cout Solutions. Todos os direitos reservados.</p><p className="mt-1 uppercase tracking-[0.16em] text-slate-400">Marca registrada no INPI</p></div>
            <div className="flex gap-6"><Link to="/privacy" className="hover:text-[#fd3661]">Privacidade</Link><Link to="/terms" className="hover:text-[#fd3661]">Termos</Link><Link to="/cookies" className="hover:text-[#fd3661]">Cookies</Link></div>
          </div>
        </div>
      </footer>
      <CookieBanner />
    </div>
  );
}
