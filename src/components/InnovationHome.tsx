import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, Sparkles, Search, Layers3, Workflow } from 'lucide-react';
import InnovationSculpture from './InnovationSculpture';
import InnovationStory from './InnovationStory';
import ClientHistoryMarquee from './ClientHistoryMarquee';
import HomeFaq from './HomeFaq';
import { trackEvent } from '../lib/analytics';
import '../innovation.css';

const solutions = [
  { name: 'Inteligência', title: 'Mais inteligência. Mais possibilidades.', text: 'Automação e IA para conectar informações, simplificar processos e abrir espaço para o que sua equipe faz de melhor.', path: '/servicos/automacao-com-ia', action: 'Explorar IA e automação', icon: Workflow, tags: 'AUTOMAÇÃO / IA / INTEGRAÇÕES' },
  { name: 'Experiência', title: 'Sua marca, impossível de ignorar.', text: 'Sites, produtos e interfaces que expressam o valor do seu negócio e tornam cada próximo passo mais natural.', path: '/servicos/criacao-de-sites', action: 'Explorar experiências digitais', icon: Layers3, tags: 'SITES / DESIGN / PRODUTOS DIGITAIS' },
  { name: 'Crescimento', title: 'Atenção que encontra direção.', text: 'SEO, mídia e mensuração conectados para atrair as pessoas certas e entender o que faz a sua operação avançar.', path: '/servicos/seo', action: 'Explorar estratégias de crescimento', icon: Search, tags: 'SEO / AQUISIÇÃO / DADOS' }
];
const goals = [
  { name: 'Ser encontrado no Google', service: 'SEO e posicionamento no Google', title: 'Começamos pela sua presença nas buscas.', text: 'Vamos entender seu mercado, as buscas dos seus clientes e a estrutura do seu site para definir prioridades de SEO.' },
  { name: 'Transformar minha presença digital', service: 'Criação de site ou landing page', title: 'Uma experiência à altura da sua marca.', text: 'Vamos conectar posicionamento, conteúdo e navegação para desenhar uma presença que gere confiança e facilite o contato.' },
  { name: 'Automatizar minha operação', service: 'Automação com inteligência artificial', title: 'Tempo para o que faz seu negócio avançar.', text: 'Vamos mapear tarefas repetitivas, ferramentas e pontos de decisão para identificar onde integrar automação e IA.' },
  { name: 'Gerar mais oportunidades', service: 'Tráfego pago e geração de demanda', title: 'Da descoberta à conversa comercial.', text: 'Vamos olhar para oferta, aquisição, páginas e atendimento para encontrar os gargalos da sua jornada comercial.' }
];

export default function InnovationHome() {
  const [mode, setMode] = useState(0), [goal, setGoal] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = rootRef.current;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!root || preference.matches || typeof Element.prototype.animate !== 'function') return;
    const animations = new Set<Animation>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (preference.matches) continue;
        const animation = entry.target.animate([{ opacity: .25, transform: 'translateY(20px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 600, easing: 'cubic-bezier(.2,.7,.2,1)' });
        animations.add(animation);
        animation.onfinish = () => animations.delete(animation);
      }
    }, { threshold: .08 });
    root.querySelectorAll('.innovation-hero-copy, .innovation-section-head, .innovation-project, .innovation-about>div, .innovation-local>div, .innovation-reading>a').forEach(el => observer.observe(el));
    const stop = () => { if (preference.matches) { animations.forEach(animation => animation.cancel()); animations.clear(); } };
    preference.addEventListener('change', stop);
    return () => { observer.disconnect(); animations.forEach(animation => animation.cancel()); preference.removeEventListener('change', stop); };
  }, []);
  const selected = goals[goal];
  const select = (value: number) => { setMode(value); trackEvent('hub_solution_select', { solution: solutions[value].name }); };
  return <div className="innovation-home" ref={rootRef}>
    <section id="home" className="innovation-hero innovation-wrap" aria-labelledby="innovation-title">
      <div className="innovation-hero-copy">
        <p className="innovation-eyebrow"><span className="innovation-dot" /> AGÊNCIA DE MARKETING DIGITAL EM NITERÓI</p>
        <h1 id="innovation-title">Ideias à frente.<br /><em>Negócios além.</em></h1>
        <p className="innovation-intro">Conectamos marketing, experiências digitais e automação para transformar desafios de negócio em projetos que avançam.</p>
        <div className="innovation-actions"><a className="innovation-button" href="#journey">Vamos conversar sobre seu projeto <ArrowUpRight size={19} /></a><Link className="innovation-text-link" to="/cases">Conheça nossos projetos <ArrowUpRight size={16} /></Link></div>
        <p className="innovation-origin">Desde 2015 <span>·</span> Operação 100% digital <span>·</span> Conexões sem fronteiras</p>
      </div>
      <InnovationSculpture mode={mode} onSelect={select} />
    </section>

    <div className="innovation-strip"><div className="innovation-wrap"><span>UM HUB. MÚLTIPLAS POSSIBILIDADES.</span><p>ESTRATÉGIA <b>+</b> DESIGN <b>+</b> TECNOLOGIA <b>+</b> PERFORMANCE</p></div></div>

    <ClientHistoryMarquee />
    <InnovationStory />

    <section id="portfolio" className="innovation-section innovation-wrap" aria-labelledby="projects-title">
      <div className="innovation-section-head"><div><p className="innovation-eyebrow">02 / IDEIAS EM OPERAÇÃO</p><h2 id="projects-title">Ideias que saíram do papel.<br /><em>Sistemas que entraram em operação.</em></h2></div><Link className="innovation-text-link" to="/cases">Explorar os cases <ArrowUpRight size={18} /></Link></div>
      <div className="innovation-projects">
        <Link className="innovation-project" to="/cases/funil-digital-rastreamento-origem"><div className="innovation-project-art project-flow" aria-hidden="true"><span className="innovation-project-label">COUT / ACQUISITION SYSTEM</span><div className="innovation-flow"><span>ATRAIR</span><i /><span>CONECTAR</span><i /><span>CONVERTER</span></div><div className="innovation-flow-core"><Workflow size={34} strokeWidth={1} /><span>Origem. Contexto.<br /><strong>Próximo passo.</strong></span></div><span className="innovation-project-caption">ESTRATÉGIA + TECNOLOGIA</span></div><div className="innovation-project-info"><span>CAPTAÇÃO / AUTOMAÇÃO / DADOS</span><h3>Uma jornada. Cada oportunidade conectada. <ArrowUpRight /></h3><p>Três jornadas de captação conectadas por uma estrutura comum de dados, com identificação de origem e encaminhamento para planilha e CRM.</p><dl className="cout-case-facts"><div><dt>Desafio</dt><dd>Preservar o contexto de cada oportunidade.</dd></div><div><dt>Entrega</dt><dd>Rastreamento, padronização e roteamento.</dd></div></dl><small>Case técnico documentado · Cliente anonimizado</small></div></Link>
        <Link className="innovation-project" to="/cases/landing-page-integrada-crm"><div className="innovation-project-art project-interface" aria-hidden="true"><span className="innovation-project-label">COUT / CONNECTED EXPERIENCE</span><div className="innovation-mini-window"><div><i /><i /><i /></div><span>O próximo passo<br /><b>começa aqui.</b></span><div className="innovation-mini-fields"><i /><i /></div><span className="innovation-mini-submit">Uma experiência conectada ↗</span></div><span className="innovation-connected"><span className="innovation-dot" /> FORMULÁRIO → CRM</span></div><div className="innovation-project-info"><span>EXPERIÊNCIA / DESENVOLVIMENTO / INTEGRAÇÃO</span><h3>Da primeira interação ao fluxo de trabalho. <ArrowUpRight /></h3><p>Uma experiência de recrutamento conectada à API do CRM, com campos padronizados e validação para organizar as candidaturas.</p><dl className="cout-case-facts"><div><dt>Desafio</dt><dd>Conectar a captação ao processo interno.</dd></div><div><dt>Entrega</dt><dd>Landing page, formulário e integração.</dd></div></dl><small>Case técnico documentado · Visual ilustrativo</small></div></Link>
      </div>
    </section>

    <section className="cout-partnership innovation-wrap" aria-labelledby="partnership-title"><div><p className="innovation-eyebrow">ESTRUTURA PARA TRABALHAR JUNTOS</p><h2 id="partnership-title">Sua ambição merece<br /><em>clareza na execução.</em></h2></div><div className="cout-partnership-points"><article><span>01</span><h3>Direção antes da implementação</h3><p>Objetivo, prioridades, escopo e responsabilidades definidos a partir do contexto do negócio.</p></article><article><span>02</span><h3>Integração com a sua operação</h3><p>Jornadas, ferramentas e dados considerados em conjunto com os processos da sua equipe.</p></article><article><span>03</span><h3>Visibilidade para evoluir</h3><p>Entregas, acessos e critérios de acompanhamento organizados para orientar os próximos passos.</p></article></div></section>

    <section id="journey" className="innovation-journey" aria-labelledby="journey-title"><div className="innovation-wrap">
      <div className="innovation-section-head"><div><p className="innovation-eyebrow"><Sparkles size={14} /> 03 / SEU PRÓXIMO MOVIMENTO</p><h2 id="journey-title">O que precisa<br /><em>mudar de nível?</em></h2></div><p>O melhor ponto de partida é o seu objetivo.<br />Escolha um caminho para começarmos.</p></div>
      <div className="innovation-journey-grid"><div className="innovation-goals" role="group" aria-label="Objetivo do projeto">{goals.map((item, i) => <button key={item.name} aria-pressed={goal === i} aria-controls="journey-result" onClick={() => { setGoal(i); trackEvent('hub_goal_select', { goal: item.name }); }}><span>0{i + 1}</span>{item.name}<ArrowUpRight size={18} /></button>)}</div>
        <div key={goal} id="journey-result" className="innovation-brief" aria-live="polite"><span className="innovation-eyebrow">UMA DIREÇÃO PARA COMEÇAR</span><h3>{selected.title}</h3><p>{selected.text}</p><Link className="innovation-button" to="/#contact" state={{ leadBrief: { service: selected.service, message: `Meu objetivo: ${selected.name}.\n\nSobre minha empresa: ` } }}>Conversar sobre esse objetivo <ArrowUpRight size={18} /></Link><small>Você revisa o contexto antes de enviar. O primeiro contato é com a nossa equipe.</small></div>
      </div>
    </div></section>

    <section id="about" className="innovation-section innovation-wrap innovation-about" aria-labelledby="about-title"><div><p className="innovation-eyebrow">04 / VISÃO E EXECUÇÃO</p><h2 id="about-title">Olhar à frente.<br /><em>Construir de perto.</em></h2></div><div><p className="innovation-large-copy">Somos a Cout Solutions. Um hub de marketing digital e tecnologia que conecta estratégia, experiências e crescimento.</p><p>Desde 2015, transformamos desafios de negócio em projetos digitais. Com direção estratégica de Philipe Coutinho, reunimos as competências de cada projeto em uma operação integrada — do diagnóstico à evolução.</p><Link className="innovation-text-link" to="/autor/philipe-coutinho">Conheça quem conduz a estratégia <ArrowUpRight size={17} /></Link><div className="innovation-method"><span><b>01</b> Entender</span><span><b>02</b> Construir</span><span><b>03</b> Evoluir</span></div></div></section>

    <section className="innovation-local innovation-wrap" aria-labelledby="local-title"><div><p className="innovation-eyebrow">DE NITERÓI. PARA NOVOS HORIZONTES.</p><h2 id="local-title">Marketing digital em Niterói.<br />Conexões em todo o Brasil.</h2><p>Nossa origem é Niterói. Nossa operação é digital. Integramos criação de sites, SEO, tráfego pago e automação para empresas que querem ser encontradas e escolhidas.</p></div><div className="innovation-local-links"><Link to="/seo-em-niteroi">SEO em Niterói <ArrowUpRight size={18} /></Link><Link to="/trafego-pago-em-niteroi">Tráfego pago em Niterói <ArrowUpRight size={18} /></Link><Link to="/servicos/criacao-de-sites">Sites e experiências digitais <ArrowUpRight size={18} /></Link><Link to="/servicos/automacao-com-ia">Automação com inteligência artificial <ArrowUpRight size={18} /></Link></div></section>

    <section id="content" className="innovation-section innovation-wrap" aria-labelledby="content-title"><div className="innovation-section-head"><div><p className="innovation-eyebrow">05 / CONHECIMENTO EM MOVIMENTO</p><h2 id="content-title">Perspectivas para<br />a próxima decisão.</h2></div><Link className="innovation-text-link" to="/insights">Explorar conteúdos <ArrowUpRight size={17} /></Link></div><div className="innovation-reading"><Link to="/servicos/seo"><span>01 / BUSCA E DESCOBERTA</span><h3>Uma presença que começa antes do clique.</h3><p>Como SEO conecta a sua empresa às buscas dos seus clientes.</p><ArrowRight /></Link><Link to="/servicos/automacao-com-ia"><span>02 / INTELIGÊNCIA APLICADA</span><h3>Onde a automação pode fazer diferença?</h3><p>Processos, integrações e IA orientados ao seu negócio.</p><ArrowRight /></Link><Link to="/provas-comerciais"><span>03 / ESTRATÉGIA NA PRÁTICA</span><h3>Do discurso à implementação.</h3><p>Conheça os projetos e as evidências da nossa atuação.</p><ArrowRight /></Link></div></section>
    <HomeFaq />
  </div>;
}
