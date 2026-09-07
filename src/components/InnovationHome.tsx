import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, Check } from 'lucide-react';
import InnovationSculpture from './InnovationSculpture';
import HomeFaq from './HomeFaq';
import { trackEvent } from '../lib/analytics';
import '../innovation.css';

const disciplines = [
  { name: 'Inteligência artificial', title: 'Transformar processos em possibilidades.', path: '/servicos/automacao-com-ia' },
  { name: 'Experiências digitais', title: 'Dar forma ao valor do seu negócio.', path: '/servicos/criacao-de-sites' },
  { name: 'Growth & dados', title: 'Conectar sua empresa à próxima oportunidade.', path: '/servicos/seo' }
];
const services = [
  { number: '01', name: 'Construir', title: 'Da ideia à experiência.', text: 'Sites, landing pages e produtos digitais que tornam sua proposta clara e aproximam o público do seu negócio.', links: [['Sites e landing pages', '/servicos/criacao-de-sites'], ['Aplicativos mobile', '/servicos/aplicativos-mobile']] },
  { number: '02', name: 'Conectar', title: 'Da tarefa ao sistema.', text: 'Automação, inteligência artificial e integrações para conectar ferramentas e organizar a operação.', links: [['Automação e IA', '/servicos/automacao-com-ia'], ['Soluções em nuvem', '/servicos/solucoes-em-nuvem']] },
  { number: '03', name: 'Expandir', title: 'Da presença à oportunidade.', text: 'SEO, aquisição e mensuração para encontrar o público certo e orientar as próximas decisões.', links: [['SEO e busca orgânica', '/servicos/seo'], ['Tráfego pago', '/servicos/trafego-pago']] }
];
const goals = [
  { label: 'Lançar uma ideia', service: 'Criação de site ou landing page', detail: 'Vamos entender o público, a proposta de valor e o que precisa existir na primeira versão.' },
  { label: 'Evoluir um negócio', service: 'Diagnóstico de presença digital', detail: 'Vamos identificar o principal gargalo entre posicionamento, experiência digital e aquisição.' },
  { label: 'Automatizar a operação', service: 'Automação com inteligência artificial', detail: 'Vamos mapear os processos e as ferramentas que precisam trabalhar juntos.' }
];

export default function InnovationHome() {
  const [mode, setMode] = useState(0), [goal, setGoal] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = rootRef.current, preference = matchMedia('(prefers-reduced-motion: reduce)');
    if (!root || preference.matches || !Element.prototype.animate) return;
    const animations = new Set<Animation>();
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      if (preference.matches) return;
      const animation = entry.target.animate([{ transform: 'translateY(18px)', opacity: .3 }, { transform: 'translateY(0)', opacity: 1 }], { duration: 650, easing: 'cubic-bezier(.2,.8,.2,1)' });
      animations.add(animation); animation.onfinish = () => animations.delete(animation);
    }), { threshold: .12 });
    root.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element));
    const stop = () => { if (preference.matches) animations.forEach(animation => animation.cancel()); };
    preference.addEventListener('change', stop);
    return () => { observer.disconnect(); animations.forEach(animation => animation.cancel()); preference.removeEventListener('change', stop); };
  }, []);
  const select = (index: number) => { setMode(index); trackEvent('hub_solution_select', { solution: disciplines[index].name }); };

  return <div className="innovation-home" ref={rootRef}>
    <section id="home" className="cout-hero cout-wrap" aria-labelledby="innovation-title">
      <div className="cout-hero-copy" data-reveal>
        <p className="cout-eyebrow">COUT SOLUTIONS / MARKETING + TECNOLOGIA</p>
        <h1 id="innovation-title">Ideias à frente.<br /><em>Negócios além.</em></h1>
        <p className="cout-lead">Construímos experiências digitais e conectamos tecnologia e crescimento para startups e empresas que querem avançar.</p>
        <Link className="cout-button" to="/#journey">Vamos construir seu próximo passo <ArrowUpRight size={19} /></Link>
        <p className="cout-origin">Desde 2015 · Niterói · Operação 100% digital</p>
      </div>
      <div className="cout-hero-art"><InnovationSculpture mode={mode} onSelect={select} /><div className="cout-art-selection" id="cout-art-selection" aria-live="polite"><span>{disciplines[mode].title}</span><Link to={disciplines[mode].path} aria-label={`Conhecer ${disciplines[mode].name}`}><ArrowUpRight size={21} /></Link></div></div>
    </section>

    <section id="services" className="cout-services" aria-labelledby="services-title"><div className="cout-wrap">
      <div className="cout-section-head" data-reveal><p className="cout-eyebrow">01 / O QUE CONSTRUÍMOS</p><h2 id="services-title">Uma boa ideia precisa<br />de uma boa execução.</h2><p>Da presença digital à operação.<br />Escolha o que seu negócio precisa agora.</p></div>
      <div className="cout-service-grid">{services.map(service => <article key={service.name} data-reveal><div className="cout-service-top"><span>{service.number}</span><span>{service.name}</span></div><h3>{service.title}</h3><p>{service.text}</p><div className="cout-service-links">{service.links.map(([label, path]) => <Link key={path} to={path}>{label}<ArrowUpRight size={17} /></Link>)}</div></article>)}</div>
    </div></section>

    <section id="portfolio" className="cout-work cout-wrap" aria-labelledby="work-title">
      <div className="cout-section-head" data-reveal><p className="cout-eyebrow">02 / PROJETOS EM OPERAÇÃO</p><h2 id="work-title">O valor de uma ideia<br /><em>aparece na prática.</em></h2><Link className="cout-text-link" to="/cases">Conheça os cases <ArrowUpRight size={18} /></Link></div>
      <div className="cout-case-grid">
        <Link className="cout-case" to="/cases/funil-digital-rastreamento-origem" data-reveal><div className="cout-case-visual cout-routing" aria-hidden="true"><span className="cout-visual-label">CAPTAÇÃO / AUTOMAÇÃO / CRM</span><div className="cout-routing-sources"><span>Jornada 01</span><span>Jornada 02</span><span>Jornada 03</span></div><div className="cout-routing-line" /><div className="cout-routing-core">Origem + contexto</div><div className="cout-routing-line" /><div className="cout-routing-targets"><span>Planilha</span><span>CRM</span></div><span className="cout-visual-note">ARQUITETURA DO PROJETO</span></div><div className="cout-case-heading"><h3>Cada oportunidade,<br />com o contexto certo.</h3><ArrowUpRight size={25} /></div><p>Três jornadas de captação, dados padronizados e encaminhamento por origem para planilha e CRM.</p><span className="cout-case-meta">Funil digital · Case anonimizado</span></Link>
        <Link className="cout-case" to="/cases/landing-page-integrada-crm" data-reveal><div className="cout-case-visual cout-integration" aria-hidden="true"><span className="cout-visual-label">EXPERIÊNCIA / DESENVOLVIMENTO / API</span><div className="cout-integration-flow"><span>Interesse</span><ArrowRight size={20} /><span>Candidatura</span><ArrowRight size={20} /><span>CRM</span></div><p>Uma jornada.<br /><strong>Um próximo passo.</strong></p><span className="cout-visual-note">FLUXO DE RECRUTAMENTO</span></div><div className="cout-case-heading"><h3>Da primeira interação<br />ao processo interno.</h3><ArrowUpRight size={25} /></div><p>Landing page de recrutamento conectada à API do CRM, com campos padronizados e validação.</p><span className="cout-case-meta">Experiência integrada · Case anonimizado</span></Link>
      </div>
    </section>

    <section id="about" className="cout-about" aria-labelledby="about-title"><div className="cout-wrap cout-about-grid">
      <div data-reveal><p className="cout-eyebrow">03 / A COUT</p><h2 id="about-title">Pensar como quem cria.<br /><em>Executar como quem<br />cuida do negócio.</em></h2><p className="cout-about-intro">Inovação faz sentido quando resolve um problema e abre espaço para o próximo passo.</p></div>
      <div className="cout-about-body" data-reveal><p>Somos uma agência de marketing digital e tecnologia de Niterói, com atendimento em todo o Brasil. Desde 2015, conectamos estratégia, experiências digitais e automação em projetos orientados ao contexto de cada empresa.</p><p>Para uma startup, o desafio pode ser tirar uma proposta do papel. Para uma empresa em evolução, conectar aquisição, dados e operação. O ponto de partida é entender o que precisa mudar.</p><ul><li><Check size={17} /> Objetivo e escopo definidos com clareza</li><li><Check size={17} /> Integração com os processos da sua equipe</li><li><Check size={17} /> Entregas e acompanhamento organizados</li></ul><Link className="cout-text-link" to="/autor/philipe-coutinho">Conheça Philipe Coutinho, fundador da Cout <ArrowUpRight size={18} /></Link></div>
    </div></section>

    <section id="content" className="cout-local cout-wrap" aria-labelledby="local-title"><div><p className="cout-eyebrow">PRESENÇA LOCAL. VISÃO ABERTA.</p><h2 id="local-title">Marketing digital em Niterói.<br />Conexões em todo o Brasil.</h2></div><div className="cout-local-links"><Link to="/seo-em-niteroi">SEO em Niterói <ArrowUpRight size={17} /></Link><Link to="/trafego-pago-em-niteroi">Tráfego pago em Niterói <ArrowUpRight size={17} /></Link><Link to="/insights">Conteúdo sobre marketing e tecnologia <ArrowUpRight size={17} /></Link></div></section>

    <section id="journey" className="cout-contact" aria-labelledby="journey-title"><div className="cout-wrap cout-contact-grid"><div data-reveal><p className="cout-eyebrow">04 / VAMOS CONSTRUIR</p><h2 id="journey-title">O próximo passo<br /><em>começa com você.</em></h2><p>Conte o momento do seu negócio.<br />Vamos encontrar uma direção juntos.</p></div><div className="cout-brief"><div className="cout-goals" role="group" aria-label="Objetivo do projeto">{goals.map((item, index) => <button key={item.label} onClick={() => { setGoal(index); trackEvent('hub_goal_select', { goal: item.label }); }} aria-pressed={goal === index} aria-controls="cout-brief-result">{item.label}<ArrowUpRight size={17} /></button>)}</div><div id="cout-brief-result" aria-live="polite"><p>{goals[goal].detail}</p></div><Link className="cout-button" to="/#contact" state={{ leadBrief: { service: goals[goal].service, message: `Meu objetivo: ${goals[goal].label}.\n\nSobre minha empresa: ` } }}>Conversar sobre meu projeto <ArrowUpRight size={18} /></Link><small>Você revisa as informações antes de enviar.</small></div></div></section>
    <div className="cout-faq"><HomeFaq /></div>
  </div>;
}
