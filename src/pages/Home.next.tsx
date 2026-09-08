import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from '../components/Logo';
import { applySeoMeta, createJsonLdScript } from '../lib/seoMeta';
import '../styles/experience-home.css';

const chapters = [
  ['inicio', 'Início'], ['solucoes', 'Soluções'], ['cases', 'Cases'],
  ['sobre', 'Sobre'], ['insights', 'Insights'], ['contato', 'Contato']
] as const;

const services = [
  { name: 'Estratégia', kicker: 'Direção de negócio', title: 'Clareza para decidir. Direção para executar.', text: 'Entendemos o negócio, definimos prioridades e desenhamos o caminho entre a primeira visita e a oportunidade comercial.', cta: 'Conversar sobre estratégia', href: '#contact', items: [['Diagnóstico','Contexto, desafios e oportunidades.'],['Jornada','O caminho entre interesse e decisão.'],['Plano de ação','Prioridades que orientam a execução.']] },
  { name: 'Experiências Web', kicker: 'Presença e experiência', title: 'Sua presença digital. Uma experiência à altura.', text: 'Sites e landing pages que tornam sua oferta clara. Design, conteúdo e navegação para gerar confiança e facilitar o próximo passo.', cta: 'Conhecer experiências web', href: '/servicos/criacao-de-sites', items: [['Sites','Uma presença que traduz o seu negócio.'],['Landing pages','Uma proposta e um próximo passo claros.'],['SEO','Estrutura e conteúdo para ser encontrado.']] },
  { name: 'Tecnologia e Automação', kicker: 'Operação conectada', title: 'Menos etapas soltas. Uma operação conectada.', text: 'Integramos páginas, dados e atendimento. Fluxos que organizam a operação e dão continuidade às oportunidades.', cta: 'Conhecer tecnologia e automação', href: '/servicos/automacao-com-ia', items: [['CRM','Informações e oportunidades organizadas.'],['Integrações','Sistemas que compartilham o que importa.'],['IA aplicada','Tecnologia aplicada aos fluxos do negócio.']] },
  { name: 'Performance', kicker: 'Aquisição e mensuração', title: 'Atração com intenção. Evolução com dados.', text: 'Conectamos busca, mídia e mensuração à jornada comercial. Clareza sobre a origem dos contatos para orientar cada evolução.', cta: 'Conhecer performance', href: '/servicos/trafego-pago', items: [['Tráfego pago','Mídia alinhada à jornada comercial.'],['SEO','Presença nas buscas relevantes.'],['Mensuração','Visibilidade sobre a origem das oportunidades.']] }
] as const;

const insights = [
  ['01 · Mensuração','Seu site gera visitas. Mas gera oportunidades?','Como medir se um site realmente gera oportunidades comerciais.','/insights/como-medir-site-gera-oportunidades'],
  ['02 · Experiência Web','Um site inteiro. Ou uma página certa?','Site institucional ou landing page: qual estrutura faz sentido?','/insights/site-institucional-ou-landing-page'],
  ['03 · Leads e conversão','Nem todo contato é uma oportunidade.','Um método para identificar oportunidades reais de venda.','/insights/como-qualificar-leads']
] as const;

export default function Home() {
  const location = useLocation();
  const rootRef = useRef<HTMLDivElement>(null);
  const caseDialogRef = useRef<HTMLDialogElement>(null);
  const institutionalDialogRef = useRef<HTMLDialogElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [active, setActive] = useState('inicio');
  const [service, setService] = useState(0);
  const [progress, setProgress] = useState(0);
  const contactTo = { pathname: '/', search: location.search, hash: '#contact' };
  const hashTo = (hash: string) => ({ pathname: '/', search: location.search, hash });

  useEffect(() => {
    const cleanupSeo = applySeoMeta({
      title: 'Agência de Marketing Digital em Niterói | Cout Solutions',
      description: 'Agência de marketing digital em Niterói desde 2015. Estratégia, sites, SEO, tráfego pago, automação e mensuração para gerar oportunidades comerciais.',
      canonicalUrl: 'https://www.coutsolutions.com.br/',
      ogImage: 'https://www.coutsolutions.com.br/logo.svg'
    });
    const cleanupJsonLd = createJsonLdScript('json-ld-home-experience', {
      '@context': 'https://schema.org', '@graph': [
        { '@type': 'WebPage', '@id': 'https://www.coutsolutions.com.br/#homepage', url: 'https://www.coutsolutions.com.br/', name: 'Agência de Marketing Digital em Niterói | Cout Solutions', inLanguage: 'pt-BR', isPartOf: { '@id': 'https://www.coutsolutions.com.br/#website' }, about: { '@id': 'https://www.coutsolutions.com.br/#organization' } },
        { '@type': 'ItemList', '@id': 'https://www.coutsolutions.com.br/#home-services', name: 'Soluções da Cout Solutions', itemListElement: services.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, url: item.href.startsWith('/') ? `https://www.coutsolutions.com.br${item.href}` : 'https://www.coutsolutions.com.br/#solucoes' })) }
      ]
    });
    return () => { cleanupJsonLd(); cleanupSeo(); };
  }, []);

  useEffect(() => {
    const aliases: Record<string,string> = { '#home':'inicio', '#services':'solucoes', '#about':'sobre', '#content':'insights' };
    const id = aliases[location.hash];
    if (!id) return;
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }));
    return () => cancelAnimationFrame(frame);
  }, [location.hash]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    document.documentElement.classList.add('cout-home-active');
    document.body.classList.add('cout-home-active');
    const reducedQuery = matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = matchMedia('(pointer: fine) and (min-width: 761px)');
    const scene = root.querySelector<HTMLElement>('.cout-portal');
    const caseVisual = root.querySelector<HTMLElement>('.cout-case-visual');
    const earth = root.querySelector<HTMLElement>('.cout-earth');
    let raf = 0;
    let localPaused = paused || reducedQuery.matches;

    const setReducedState = () => { setReduced(reducedQuery.matches); if (reducedQuery.matches) setPaused(true); };
    const update = () => {
      raf = 0;
      const y = scrollY, vh = innerHeight, max = Math.max(1, document.documentElement.scrollHeight - vh);
      setProgress(Math.min(1, y / max));
      let current = 'inicio';
      for (const [id] of chapters) { const el = document.getElementById(id); if (el && y + vh * .38 >= el.offsetTop) current = id; }
      setActive(current);
      if (!localPaused) {
        if (caseVisual) { const r = caseVisual.getBoundingClientRect(); if (r.bottom > 0 && r.top < vh) caseVisual.style.setProperty('--case-y', `${Math.max(-24, Math.min(24, (vh * .5 - r.top) * .035))}px`); }
        if (earth) { const r = earth.getBoundingClientRect(); if (r.bottom > 0 && r.top < vh) earth.style.setProperty('--earth-y', `${Math.max(-12, Math.min(12, (vh * .55 - r.top) * .018))}px`); }
      }
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };
    const pointer = (event: PointerEvent) => {
      if (!scene || localPaused || !finePointer.matches) return;
      const x = event.clientX / innerWidth - .5, y = event.clientY / innerHeight - .5;
      scene.style.setProperty('--mx', `${x * 16}px`); scene.style.setProperty('--my', `${y * 8}px`);
    };
    const resetPointer = () => { scene?.style.removeProperty('--mx'); scene?.style.removeProperty('--my'); };
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); reveal.unobserve(entry.target); } }), { threshold: .08 });
    root.querySelectorAll('.cout-reveal').forEach(el => reveal.observe(el));
    const onReduced = () => { setReducedState(); localPaused = paused || reducedQuery.matches; if (localPaused) resetPointer(); };
    setReducedState(); update();
    addEventListener('scroll', schedule, { passive: true }); addEventListener('resize', schedule, { passive: true });
    addEventListener('pointermove', pointer, { passive: true }); addEventListener('pointerleave', resetPointer);
    reducedQuery.addEventListener('change', onReduced);
    return () => {
      if (raf) cancelAnimationFrame(raf); reveal.disconnect();
      removeEventListener('scroll', schedule); removeEventListener('resize', schedule); removeEventListener('pointermove', pointer); removeEventListener('pointerleave', resetPointer); reducedQuery.removeEventListener('change', onReduced);
      document.documentElement.classList.remove('cout-home-active'); document.body.classList.remove('cout-home-active'); document.body.style.overflow = '';
    };
  }, [paused]);

  useEffect(() => {
    if (!menuOpen) return;
    const old = document.body.style.overflow; document.body.style.overflow = 'hidden';
    const escape = (e: globalThis.KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false); };
    addEventListener('keydown', escape); return () => { document.body.style.overflow = old; removeEventListener('keydown', escape); };
  }, [menuOpen]);

  const serviceKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % services.length; else if (event.key === 'ArrowLeft') next = (index + services.length - 1) % services.length; else if (event.key === 'Home') next = 0; else if (event.key === 'End') next = services.length - 1; else return;
    event.preventDefault(); setService(next); requestAnimationFrame(() => document.getElementById(`cout-service-${next}`)?.focus());
  };
  const openDialog = (ref: typeof caseDialogRef) => { ref.current?.showModal(); document.body.style.overflow = 'hidden'; };
  const closeDialog = (ref: typeof caseDialogRef) => { ref.current?.close(); document.body.style.overflow = ''; };
  const selected = services[service];

  return <div ref={rootRef} className={`cout-experience${paused ? ' is-paused' : ''}`}>
    <a className="cout-skip" href="#conteudo">Pular para o conteúdo</a><div className="cout-progress" style={{ transform:`scaleX(${progress})` }} aria-hidden="true" />
    <header className="cout-header"><div className="cout-wrap cout-header-row">
      <Link className="cout-brand" to={hashTo('#inicio')} aria-label="Cout Solutions, início"><Logo className="cout-logo"/><span>Cout Solutions</span></Link>
      <nav className="cout-nav" aria-label="Navegação principal">{chapters.slice(0,5).map(([id,label]) => <Link key={id} to={hashTo(`#${id}`)} aria-current={active===id?'location':undefined}>{label}</Link>)}</nav>
      <Link className="cout-pill cout-header-cta" to={contactTo}>Falar com um especialista <span>↗</span></Link>
      <button className="cout-menu" type="button" aria-label={menuOpen?'Fechar menu':'Abrir menu'} aria-expanded={menuOpen} onClick={()=>setMenuOpen(v=>!v)}><i/><i/></button>
    </div></header>
    <nav className={`cout-mobile${menuOpen?' is-open':''}`} aria-label="Menu mobile" aria-hidden={!menuOpen}>{chapters.slice(0,5).map(([id,label],i)=><Link key={id} to={hashTo(`#${id}`)} onClick={()=>setMenuOpen(false)}><small>0{i+1}</small>{label}</Link>)}<Link className="cout-pill" to={contactTo} onClick={()=>setMenuOpen(false)}>Falar com um especialista ↗</Link></nav>
    <nav className="cout-rail" aria-label="Capítulos">{chapters.map(([id,label])=><Link key={id} to={hashTo(`#${id}`)} aria-label={label} aria-current={active===id?'location':undefined}><i/></Link>)}</nav>
    <button className="cout-motion" type="button" disabled={reduced} aria-pressed={paused} onClick={()=>!reduced&&setPaused(v=>!v)}>{reduced?'Movimento reduzido':paused?'Ativar movimento':'Pausar movimento'} <span>{paused||reduced?'▷':'Ⅱ'}</span></button>

    <main id="conteudo">
      <section id="inicio" className="cout-hero"><div className="cout-portal" aria-hidden="true"><img src="/images/portal-coutsolutions.webp" alt="" width="1774" height="887" fetchPriority="high"/><div className="cout-portal-glow"/><svg viewBox="0 0 1000 1000" preserveAspectRatio="none"><path d="M595 665 L595 278 L766 246 L766 669"/><path className="run" d="M595 665 L595 278 L766 246 L766 669" pathLength="100"/></svg><div className="cout-wall left"><span>Ideias</span><span>Tecnologia</span><span>Pessoas</span><span>Resultados</span></div><div className="cout-wall right">Um futuro extraordinário começa com boas escolhas.</div></div><div className="cout-hero-shade"/><div className="cout-wrap cout-hero-copy"><p className="cout-eyebrow">Tecnologia. Estratégia. Resultados.</p><h1>Experiências<br/>digitais com<br/><em>autoridade.</em></h1><p className="cout-lead">Transformamos negócios com estratégia,<br/>tecnologia e criatividade.</p><Link className="cout-pill cout-primary" to={contactTo}>Falar com um especialista <span>→</span></Link></div><Link className="cout-scroll" to={hashTo('#solucoes')}><i/>Role para explorar</Link></section>

      <section id="solucoes" className="cout-section cout-solutions"><div className="cout-wrap"><div className="cout-section-top cout-reveal"><p className="cout-eyebrow">Soluções</p><span>02 / 06</span></div><div className="cout-solution-head cout-reveal"><h2>Da estratégia<br/>à operação digital.</h2><p>Visão de negócio, experiências web, tecnologia e performance. Quatro frentes que trabalham juntas.</p></div><div className="cout-tabs" role="tablist" aria-label="Frentes de atuação">{services.map((item,i)=><button id={`cout-service-${i}`} key={item.name} role="tab" aria-selected={service===i} tabIndex={service===i?0:-1} onClick={()=>setService(i)} onKeyDown={e=>serviceKey(e,i)}><small>0{i+1}</small>{item.name}</button>)}</div><div className="cout-service-panel cout-reveal" role="tabpanel"><div><p className="cout-kicker">{selected.kicker}</p><h3>{selected.title}</h3><p>{selected.text}</p>{selected.href==='#contact'?<Link className="cout-text-link" to={contactTo}>{selected.cta} ↗</Link>:<Link className="cout-text-link" to={selected.href}>{selected.cta} ↗</Link>}</div><ol>{selected.items.map(([name,text],i)=><li key={name}><small>0{i+1}</small><div><strong>{name}</strong><p>{text}</p></div></li>)}</ol></div></div></section>

      <section id="cases" className="cout-case"><div className="cout-case-visual" aria-hidden="true"><img src="/images/case-automotive.webp" alt="" width="1400" height="788" loading="lazy"/></div><div className="cout-case-shade"/><div className="cout-wrap cout-case-copy"><p className="cout-eyebrow">Experiência em movimento</p><h2>Experiências<br/>que falam<br/><em>por nós.</em></h2><p>Uma marca também é o que você sente quando entra em contato com ela.</p><button className="cout-pill" type="button" onClick={()=>openDialog(caseDialogRef)}>Explorar o conceito ↗</button></div><div className="cout-case-base"><span>Case conceitual · Automotive</span><Link to="/cases">Cases documentados ↗</Link></div></section>

      <section id="sobre" className="cout-section cout-about"><div className="cout-wrap cout-about-grid"><div className="cout-reveal"><p className="cout-eyebrow">Sobre a Cout Solutions</p><h2>O digital é<br/>o nosso lugar.<br/><em>O seu negócio,<br/>o ponto de partida.</em></h2><p className="cout-lead">Somos uma empresa 100% digital. Integramos estratégia, criatividade, tecnologia, aquisição e experiência para aproximar marcas de oportunidades reais.</p><p className="cout-byline">Direção estratégica de Philipe Coutinho.</p><button className="cout-institutional" type="button" onClick={()=>openDialog(institutionalDialogRef)}><Logo className="cout-mini-logo"/><span><strong>Apresentação institucional</strong><small>Conheça a Cout Solutions</small></span><b>↗</b></button></div><div className="cout-earth cout-reveal" aria-hidden="true"><img src="/images/earth-coutsolutions.webp" alt="" width="820" height="820" loading="lazy"/><svg viewBox="0 0 1000 1000"><path d="M230 644 Q261 355 517 245"/><path d="M517 245 Q432 165 395 120"/><path d="M517 245 Q661 164 786 275"/><path d="M786 275 Q823 450 603 533"/><path d="M603 533 Q396 647 230 644"/><circle cx="395" cy="120" r="6"/><circle cx="230" cy="644" r="6"/><circle cx="517" cy="245" r="6"/><circle cx="603" cy="533" r="6"/><circle cx="786" cy="275" r="6"/></svg><p>Presença digital.<br/>Conexões reais.</p></div></div></section>

      <section id="insights" className="cout-section cout-insights"><div className="cout-wrap"><div className="cout-section-top cout-reveal"><p className="cout-eyebrow">Insights</p><span>05 / 06</span></div><div className="cout-insight-head cout-reveal"><h2>Boas perguntas.<br/>Melhores decisões.</h2><Link className="cout-text-link" to="/insights">Todos os insights ↗</Link></div><div className="cout-insight-grid">{insights.map(([cat,title,text,href])=><article className="cout-reveal" key={href}><small>{cat}</small><h3><Link to={href}>{title}</Link></h3><p>{text}</p><Link className="cout-text-link" to={href}>Ler o insight ↗</Link></article>)}</div></div></section>

      <section id="contato" className="cout-section cout-contact"><div className="cout-wrap"><div className="cout-section-top cout-reveal"><p className="cout-eyebrow">Vamos conversar</p><span>06 / 06</span></div><div className="cout-contact-grid"><h2 className="cout-reveal">Seu próximo passo<br/><em>começa aqui.</em></h2><div className="cout-reveal"><h3>Qual é o seu desafio?</h3><p>Conte o que precisa evoluir no seu negócio. Vamos conversar sobre como estratégia, tecnologia e experiência podem ajudar.</p><Link className="cout-pill cout-primary" to={contactTo}>Falar com um especialista ↗</Link></div></div><div className="cout-contact-base"><span>Estratégia · Tecnologia · Experiência</span><span>Cout Solutions · Empresa 100% digital</span></div></div></section>
    </main>

    <footer className="cout-footer"><div className="cout-wrap"><div><strong>Cout Solutions · Estratégia, tecnologia e experiência</strong><small>© 2026 Cout Solutions</small></div><nav><a href="https://www.instagram.com/cout_solutions/" target="_blank" rel="noopener noreferrer">Instagram ↗</a><a href="https://www.linkedin.com/company/cout-solutions/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><Link to="/privacy">Privacidade</Link><Link to={hashTo('#inicio')}>Voltar ao início ↑</Link></nav></div></footer>

    <dialog ref={caseDialogRef} className="cout-dialog" aria-labelledby="cout-case-title" onClose={()=>{document.body.style.overflow=''}} onMouseDown={e=>{if(e.target===e.currentTarget)closeDialog(caseDialogRef)}}><button className="cout-dialog-close" type="button" onClick={()=>closeDialog(caseDialogRef)} aria-label="Fechar">×</button><img className="cout-dialog-image" src="/images/case-automotive.webp" alt="Estudo visual de um automóvel conceitual grafite em ambiente escuro" width="1400" height="788"/><div className="cout-dialog-copy"><p className="cout-eyebrow">Estudo conceitual · Automotive</p><h2 id="cout-case-title">A experiência começa antes do primeiro clique.</h2><p>Luz, ritmo e enquadramento traduzem precisão e criam desejo de explorar. Este estudo é conceitual e não representa cliente ou resultado comercial.</p><div className="cout-dialog-actions"><Link className="cout-text-link" to="/cases" onClick={()=>closeDialog(caseDialogRef)}>Ver cases documentados ↗</Link><Link className="cout-pill cout-primary" to={contactTo} onClick={()=>closeDialog(caseDialogRef)}>Conversar sobre uma experiência ↗</Link></div></div></dialog>

    <dialog ref={institutionalDialogRef} className="cout-dialog cout-dialog-institutional" aria-labelledby="cout-inst-title" onClose={()=>{document.body.style.overflow=''}} onMouseDown={e=>{if(e.target===e.currentTarget)closeDialog(institutionalDialogRef)}}><button className="cout-dialog-close" type="button" onClick={()=>closeDialog(institutionalDialogRef)} aria-label="Fechar">×</button><div className="cout-dialog-copy"><Logo className="cout-dialog-logo"/><p className="cout-eyebrow">Conheça a Cout Solutions</p><h2 id="cout-inst-title">Estratégia, tecnologia e experiência. Uma mesma direção.</h2><p>Desde 2015, a Cout Solutions conecta visão de negócio, presença digital e execução para construir experiências que geram clareza, confiança e oportunidades.</p><div className="cout-method"><span>Diagnóstico</span><span>Arquitetura</span><span>Implementação</span><span>Mensuração</span><span>Evolução</span></div><Link className="cout-pill cout-primary" to={contactTo} onClick={()=>closeDialog(institutionalDialogRef)}>Falar com um especialista ↗</Link></div></dialog>
  </div>;
}
