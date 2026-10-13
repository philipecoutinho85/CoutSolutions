import { useRef, useState, type CSSProperties } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, ChartNoAxesCombined, Check, Crosshair, Link2, ListFilter, MessageSquare, MousePointer2, SlidersHorizontal, Sparkles, Target } from 'lucide-react';
import { Breadcrumb, ToolShell } from './ToolShell';
import { toolsCatalog, type ToolId } from './catalog';

type Goal = 'all' | 'acquisition' | 'measurement' | 'sales';
const goals: { id: Goal; label: string; short: string; description: string; tools: readonly ToolId[]; icon: typeof Target }[] = [
  { id: 'all', label: 'Todas as ferramentas', short: 'Todas', description: '', tools: [], icon: SlidersHorizontal },
  { id: 'acquisition', label: 'Investir com mais clareza', short: 'Aquisição e retorno', description: 'Entenda custos e retorno do seu investimento.', tools: ['cac', 'roi-roas'], icon: Target },
  { id: 'measurement', label: 'Medir minhas campanhas', short: 'Mensuração', description: 'Organize a origem de cada oportunidade.', tools: ['utm'], icon: Link2 },
  { id: 'sales', label: 'Evoluir minhas vendas', short: 'Vendas', description: 'Planeje o funil e pratique suas conversas.', tools: ['funnel', 'inside-sales'], icon: MessageSquare },
];
const presentation: Record<ToolId, { label: string; question: string; description: string; tags: string[]; icon: typeof Target }> = {
  cac: { label: 'Custo de aquisição', question: 'Quanto custa conquistar um cliente?', description: 'Descubra seu CAC, interprete suas conversões e projete metas de aquisição com os seus números.', tags: ['CAC e CPL', 'Projeção de metas'], icon: Crosshair },
  funnel: { label: 'Planejamento comercial', question: 'O caminho entre o lead e a sua meta.', description: 'Transforme uma meta de receita nos volumes de visitantes, leads, propostas e vendas necessários.', tags: ['Planejamento reverso', 'Taxas de conversão'], icon: ListFilter },
  'roi-roas': { label: 'Retorno do investimento', question: 'Sua mídia está trazendo retorno?', description: 'Compare receita, margem e investimento. Entenda seu ROI, ROAS e o ponto de equilíbrio da mídia.', tags: ['ROI e ROAS', 'Ponto de equilíbrio'], icon: ChartNoAxesCombined },
  utm: { label: 'Mensuração de campanhas', question: 'Cada link com uma origem clara.', description: 'Crie links rastreáveis e padronizados para identificar suas campanhas no Google Analytics 4.', tags: ['Links rastreáveis', 'Presets por canal'], icon: Link2 },
  'inside-sales': { label: 'Treinamento de vendas', question: 'Pratique antes da próxima conversa.', description: 'Treine discovery, qualificação e objeções em cenários adaptativos. Receba feedback para evoluir.', tags: ['Role play', 'Scorecard'], icon: MessageSquare },
};

// Schematic previews, without invented customer results.
function ToolPreview({ id }: { id: ToolId }) {
  if (id === 'cac') return <div className="lab-visual lab-visual-cac" aria-hidden="true">
    <span className="lab-preview-caption">A matemática da aquisição</span>
    <div className="lab-cac-equation"><span>Investimento<small>marketing + vendas</small></span><b>÷</b><span>Novos clientes<small>no mesmo período</small></span><b>=</b><strong>CAC<svg viewBox="0 0 100 20"><path d="M3 13 Q45 0 97 11" /></svg></strong></div>
    <div className="lab-preview-baseline"><span /><span /><span /><span /><span /></div>
  </div>;
  if (id === 'funnel') return <div className="lab-visual lab-visual-funnel" aria-hidden="true">
    <span className="lab-preview-caption">Da meta ao plano</span>
    <div className="lab-funnel-bars">{['Visitantes', 'Leads', 'Propostas', 'Vendas'].map((stage, i) => <div key={stage} style={{ '--step': i } as CSSProperties}><span>{stage}</span><i /></div>)}</div>
    <span className="lab-preview-stamp"><Target size={13} /> Sua meta</span>
  </div>;
  if (id === 'roi-roas') return <div className="lab-visual lab-visual-return" aria-hidden="true">
    <span className="lab-preview-caption">Do investimento ao retorno</span>
    <svg viewBox="0 0 300 105" className="lab-return-chart"><path className="lab-chart-grid" d="M0 22H300M0 53H300M0 84H300" /><path className="lab-chart-base" d="M5 88L65 76L125 67L185 52L245 39L295 29" /><path className="lab-chart-line" pathLength="1" d="M5 87C48 90 39 60 76 65S121 26 160 40S221 6 295 8" /><circle cx="295" cy="8" r="4" /></svg>
    <div className="lab-chart-legend"><span>Investimento</span><span>Receita</span><em>Visual ilustrativo</em></div>
  </div>;
  if (id === 'utm') return <div className="lab-visual lab-visual-utm" aria-hidden="true">
    <span className="lab-preview-caption">Uma campanha. Um link organizado.</span>
    <div className="lab-link-address"><Link2 size={15} /><span>seusite.com.br/campanha</span></div>
    <div className="lab-utm-parts"><span>origem</span><b>+</b><span>mídia</span><b>+</b><span>campanha</span></div>
    <div className="lab-link-ready"><Check size={13} /> Pronto para rastrear</div>
  </div>;
  return <div className="lab-visual lab-visual-sales" aria-hidden="true">
    <span className="lab-preview-caption">Seu próximo treino começa aqui</span>
    <div className="lab-chat-bubble lab-chat-prospect">“Preciso pensar melhor...”</div>
    <div className="lab-chat-bubble lab-chat-answer">O que você gostaria de esclarecer?</div>
    <div className="lab-chat-bottom"><span><i /><i /><i /></span><span>Escuta. Contexto. Próximo passo.</span></div>
  </div>;
}

export default function ToolsHub() {
  const [goal, setGoal] = useState<Goal>('all');
  const catalogTitle = useRef<HTMLHeadingElement>(null);
  const selectedGoal = goals.find(item => item.id === goal)!;
  const visibleTools = toolsCatalog.filter(tool => goal === 'all' || selectedGoal.tools.includes(tool.id));
  const explore = (next: Goal) => {
    setGoal(next);
    requestAnimationFrame(() => {
      catalogTitle.current?.focus({ preventScroll: true });
      catalogTitle.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
    });
  };

  return <ToolShell>
    <section className="lab-hero" aria-labelledby="lab-title">
      <div className="lab-container">
        <Breadcrumb />
        <div className="lab-hero-grid">
          <header className="lab-hero-copy">
            <p className="lab-eyebrow"><span className="lab-status-dot" /> COUT GROWTH LAB</p>
            <h1 id="lab-title">Menos achismo.<br />Mais <span>direção.</span></h1>
            <p className="lab-hero-description">Ferramentas para entender seu crescimento. Transforme os números de marketing e vendas no seu próximo passo.</p>
            <a className="lab-primary-action" href="#explorar-ferramentas">Explorar ferramentas <ArrowDown size={18} aria-hidden="true" /></a>
            <div className="lab-hero-benefits"><span><Check size={14} />{toolsCatalog.length} ferramentas gratuitas</span><span><Check size={14} />Sem cadastro para começar</span></div>
          </header>
          <aside className="lab-start" aria-labelledby="lab-start-title">
            <div className="lab-start-heading"><span className="lab-start-icon"><MousePointer2 size={20} aria-hidden="true" /></span><span>UM BOM PONTO DE PARTIDA</span><span className="lab-start-number">01 → 05</span></div>
            <h2 id="lab-start-title">O que você quer<br />melhorar hoje?</h2>
            <p>Escolha seu objetivo. Encontre a ferramenta.</p>
            <div className="lab-goal-list">{goals.filter(item => item.id !== 'all').map(item => <button key={item.id} type="button" onClick={() => explore(item.id)} aria-controls="lab-tool-grid"><item.icon size={20} aria-hidden="true" /><span><strong>{item.label}</strong><small>{item.description}</small></span><ArrowUpRight size={19} aria-hidden="true" /></button>)}</div>
            <span className="lab-start-footnote">Clareza para decidir. Liberdade para explorar.</span>
          </aside>
        </div>
        <div className="lab-hero-bottom"><span>MARKETING + VENDAS + INTELIGÊNCIA</span><span>Explore. Simule. Evolua. <ArrowDown size={14} aria-hidden="true" /></span></div>
      </div>
    </section>

    <section className="lab-catalog lab-container" aria-labelledby="explorar-ferramentas">
      <div className="lab-section-heading"><div><p className="lab-eyebrow">DO DADO À DECISÃO</p><h2 id="explorar-ferramentas" ref={catalogTitle} tabIndex={-1}>Uma ferramenta.<br className="lab-mobile-break" /> Um próximo passo.</h2></div><p>Escolha onde começar.<br />Use seus dados. Explore as possibilidades.</p></div>
      <div className="lab-filter-bar"><div className="lab-filters" role="group" aria-label="Filtrar ferramentas por objetivo">{goals.map(item => <button key={item.id} type="button" aria-pressed={goal === item.id} aria-controls="lab-tool-grid" onClick={() => setGoal(item.id)}>{item.short}<span>{item.id === 'all' ? toolsCatalog.length : item.tools.length}</span></button>)}</div><p className="lab-results-count" role="status" aria-live="polite" aria-atomic="true">{visibleTools.length} {visibleTools.length === 1 ? 'ferramenta disponível' : 'ferramentas disponíveis'}</p></div>

      <div className="lab-tool-grid" id="lab-tool-grid" data-filtered={goal !== 'all'}>
        {visibleTools.map((tool, index) => {
          const detail = presentation[tool.id];
          const number = toolsCatalog.findIndex(item => item.id === tool.id) + 1;
          return <article className={'lab-tool lab-tool-' + tool.id} key={tool.id} style={{ '--card-index': index } as CSSProperties}>
            <a className="lab-tool-link" href={tool.path} aria-labelledby={'lab-name-' + tool.id} aria-describedby={'lab-description-' + tool.id}>
              <div className="lab-card-top"><span className="lab-card-category"><detail.icon size={16} aria-hidden="true" />{detail.label}</span><span className="lab-card-number">/{String(number).padStart(2, '0')}</span></div>
              <ToolPreview id={tool.id} />
              <div className="lab-card-copy"><p className="lab-card-question">{detail.question}</p><h3 id={'lab-name-' + tool.id}>{tool.name}</h3><p className="lab-card-description" id={'lab-description-' + tool.id}>{detail.description}</p><ul className="lab-card-tags" aria-label="Recursos">{detail.tags.map(tag => <li key={tag}>{tag}</li>)}</ul></div>
              <div className="lab-card-footer"><span>{tool.cta}</span><span className="lab-card-arrow"><ArrowUpRight size={21} aria-hidden="true" /></span></div>
            </a>
          </article>;
        })}
      </div>
      {goal !== 'all' && <button className="lab-reset" type="button" onClick={() => setGoal('all')}>Ver todas as {toolsCatalog.length} ferramentas <ArrowRight size={17} aria-hidden="true" /></button>}
    </section>

    <section className="lab-perspective lab-container" aria-labelledby="lab-perspective-title">
      <div className="lab-perspective-heading"><span className="lab-perspective-icon"><Sparkles size={24} aria-hidden="true" /></span><p className="lab-eyebrow">CONECTE OS PONTOS</p></div>
      <div className="lab-perspective-grid"><h2 id="lab-perspective-title">Números isolados informam.<br /><span>Contexto transforma.</span></h2><div><p>Um CAC faz mais sentido ao lado do funil. Um ROAS precisa de margem. Uma boa conversa começa com escuta. Explore as ferramentas em conjunto para enxergar a jornada completa.</p><a href="/insights">Aprofunde sua estratégia nos Insights <ArrowUpRight size={18} aria-hidden="true" /></a></div></div>
      <div className="lab-journey" aria-label="Etapas da jornada de crescimento">{['Aquisição', 'Mensuração', 'Conversão', 'Comercial', 'Receita'].map((stage, i) => <span key={stage}><small>{String(i + 1).padStart(2, '0')}</small>{stage}{i < 4 && <ArrowRight size={15} aria-hidden="true" />}</span>)}</div>
      <p className="lab-method-note">Simulações ajudam a planejar. Os resultados dependem dos dados informados e do contexto do seu negócio.</p>
    </section>
  </ToolShell>;
}
