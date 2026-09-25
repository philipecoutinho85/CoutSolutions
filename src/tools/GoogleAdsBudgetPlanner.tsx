import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Breadcrumb, ToolShell } from './ToolShell';
import { budgetFaqs } from './catalog';
import { trackBudget } from './budgetTracking';
import {
  budgetFields,
  calculateBudget,
  defaultBudgetInputs,
  diagnostics,
  formatNumber,
  money,
  scenarioValues,
  sensitivity,
  validateBudgetInputs,
  type BudgetField,
  type BudgetInputs,
  type BudgetValues,
} from './googleAdsBudget';

const segmentOptions = ['Advocacia', 'Clínicas', 'Imobiliário', 'Serviços B2B', 'Educação', 'E-commerce', 'Serviços locais', 'Outro'];
const fieldHelp: Partial<Record<BudgetField, string>> = {
  cpc: 'Valor médio estimado pago por clique na campanha.',
  conversion: 'Percentual estimado dos visitantes que completam a conversão principal da landing page.',
  qualification: 'Percentual dos contatos que realmente possuem perfil comercial adequado.',
  closing: 'Percentual dos leads qualificados que se tornam clientes.',
  margin: 'Opcional. Margem de contribuição antes da mídia, usada somente para contextualizar receita hipotética.',
};

export default function GoogleAdsBudgetPlanner() {
  const [input, setInput] = useState<BudgetInputs>({ ...defaultBudgetInputs });
  const [segment, setSegment] = useState('Serviços B2B');
  const [region, setRegion] = useState('Niterói, RJ');
  const [values, setValues] = useState<BudgetValues | null>(null);
  const [errors, setErrors] = useState<Partial<Record<BudgetField, string>>>({});
  const [compareBudget, setCompareBudget] = useState('5000');
  const started = useRef(false);
  const resultRef = useRef<HTMLElement>(null);

  useEffect(() => {
    trackBudget('google_ads_budget_view');
  }, []);

  const markStart = () => {
    if (!started.current) {
      started.current = true;
      trackBudget('google_ads_budget_started');
    }
  };

  const update = (key: BudgetField, value: string) => {
    markStart();
    setInput(current => ({ ...current, [key]: value }));
  };

  const run = (event: FormEvent) => {
    event.preventDefault();
    markStart();
    const checked = validateBudgetInputs(input);
    setErrors(checked.errors);
    if (!checked.valid) {
      const key = Object.keys(checked.errors)[0];
      document.getElementById(`budget-${key}`)?.focus();
      return;
    }
    setValues(checked.values);
    if (checked.values.budget !== null) setCompareBudget(String(Math.max(checked.values.budget * 1.5, checked.values.budget + 1000)));
    trackBudget('google_ads_budget_completed');
    window.setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  };

  const liveUpdate = (key: BudgetField, value: number) => {
    if (!values) return;
    const next = { ...values, [key]: value };
    setValues(next);
    setInput(current => ({ ...current, [key]: String(value) }));
    trackBudget('google_ads_budget_scenario_changed', { variable: key });
  };

  const result = useMemo(() => values ? calculateBudget(values) : null, [values]);
  const scenarioRows = useMemo(() => values ? ([
    ['Conservador', calculateBudget(scenarioValues(values, 'conservative'))],
    ['Base', calculateBudget(scenarioValues(values, 'base'))],
    ['Eficiente', calculateBudget(scenarioValues(values, 'efficient'))],
  ] as const) : [], [values]);
  const sensitivityRows = useMemo(() => values ? sensitivity(values) : [], [values]);
  const diagnosticRows = useMemo(() => values ? diagnostics(values) : [], [values]);
  const parsedCompare = Number(String(compareBudget).replace(',', '.'));
  const comparison = values && Number.isFinite(parsedCompare) && parsedCompare >= 0
    ? calculateBudget({ ...values, budget: parsedCompare })
    : null;

  const renderField = ([key, label, kind, required]: typeof budgetFields[number]) => (
    <label key={key} className={errors[key] ? 'has-error' : ''} htmlFor={`budget-${key}`}>
      <span>{label}{kind === 'money' ? ' (R$)' : ' (%)'}{required && <span className="growth-required"> *</span>}</span>
      <input
        id={`budget-${key}`}
        name={key}
        type="text"
        inputMode="decimal"
        autoComplete="off"
        spellCheck={false}
        maxLength={24}
        placeholder={kind === 'money' ? '0,00' : '0'}
        value={input[key]}
        aria-invalid={Boolean(errors[key])}
        aria-describedby={errors[key] ? `${key}-error` : fieldHelp[key] ? `${key}-help` : undefined}
        onChange={event => update(key, event.target.value)}
      />
      {fieldHelp[key] && <small id={`${key}-help`} className="budget-field-help">{fieldHelp[key]}</small>}
      {errors[key] && <span id={`${key}-error`} className="growth-field-error">{errors[key]}</span>}
    </label>
  );

  return <ToolShell toolId="google-ads-budget-planner">
    <Breadcrumb toolId="google-ads-budget-planner" />

    <header className="budget-hero">
      <div className="budget-hero-copy">
        <p className="growth-eyebrow">COUT GROWTH TOOLS <span>02 / MÍDIA PAGA</span></p>
        <h1>Quanto investir em Google Ads?<span>Transforme verba em uma hipótese mensurável.</span></h1>
        <p>Simule quantos cliques, leads e clientes diferentes níveis de investimento poderiam produzir considerando CPC, conversão, qualificação e capacidade comercial.</p>
        <a className="growth-button budget-hero-cta" href="#simulador">Começar simulação <span aria-hidden="true">↓</span></a>
        <p className="budget-disclaimer">Sem promessa de resultado. Os cálculos utilizam exclusivamente as premissas fornecidas por você.</p>
      </div>
      <div className="budget-hero-visual" aria-label="Fluxo da simulação: investimento, cliques, leads e clientes">
        <span>INVESTIMENTO</span><i aria-hidden="true">→</i><span>CLIQUES</span><i aria-hidden="true">→</i><span>LEADS</span><i aria-hidden="true">→</i><span>CLIENTES</span>
        <div className="budget-signal"><strong>Growth</strong><strong>Technology</strong><strong>Intelligence</strong></div>
      </div>
    </header>

    <section id="simulador" className="budget-workspace" aria-label="Simulador de orçamento Google Ads">
      <section className="growth-card budget-input-card" aria-labelledby="budget-input-title">
        <div className="growth-section-label"><span>01</span><h2 id="budget-input-title">Premissas do cenário</h2><span className="growth-chip">Gratuito</span></div>
        <p className="budget-card-intro">Use estimativas próprias ou dados históricos. Os valores iniciais são apenas exemplos editáveis, não benchmarks.</p>
        <form onSubmit={run} noValidate data-analytics-ignore="true">
          <div className="budget-context-grid">
            <label>Segmento<select value={segment} onChange={event => { markStart(); setSegment(event.target.value); }}>{segmentOptions.map(option => <option key={option}>{option}</option>)}</select></label>
            <label>Região da campanha<input value={region} onChange={event => { markStart(); setRegion(event.target.value); }} maxLength={120} placeholder="Niterói, Rio de Janeiro, Brasil..." /></label>
          </div>
          <div className="budget-fields">{budgetFields.slice(0, 5).map(renderField)}</div>
          <details className="growth-options budget-options"><summary>Receita e margem <span>Opcional</span></summary><p>Preencha somente se quiser visualizar uma extrapolação matemática de receita e contribuição. Não é previsão de faturamento.</p><div className="budget-fields budget-fields-optional">{budgetFields.slice(5).map(renderField)}</div></details>
          <button type="submit" className="growth-button growth-calculate">Calcular cenário <span aria-hidden="true">↗</span></button>
          <p className="growth-local">Os números permanecem no navegador e não são enviados ao Analytics.</p>
        </form>
      </section>

      <section ref={resultRef} tabIndex={-1} className="growth-card budget-result-card" aria-labelledby="budget-result-title">
        <div className="growth-section-label"><span>02</span><h2 id="budget-result-title">Diagnóstico de mídia</h2></div>
        {!result || !values ? <div className="growth-empty budget-empty"><span className="growth-eyebrow">CENÁRIO DE AQUISIÇÃO</span><p className="growth-empty-value">R$ —</p><p>Preencha as premissas e calcule para visualizar cliques, leads, CAC de mídia e sensibilidade do funil.</p><div className="budget-mini-flow"><span>Orçamento</span><span>Cliques</span><span>Leads</span><span>Clientes</span></div></div> : <>
          <div className="budget-result-context"><span>{segment}</span><span>{region || 'Região não informada'}</span></div>
          <div className="budget-primary-metric"><span>CAC de mídia estimado</span><strong>{money(result.cac)}</strong><p>Verba simulada ÷ clientes estimados. Não inclui equipe, agência, ferramentas ou outros custos de aquisição.</p></div>
          <div className="budget-kpi-grid">
            <Metric label="Investimento" value={money(result.budget)} />
            <Metric label="Cliques estimados" value={formatNumber(result.clicks, 0)} />
            <Metric label="Leads estimados" value={formatNumber(result.leads, 1)} />
            <Metric label="Leads qualificados" value={formatNumber(result.qualified, 1)} />
            <Metric label="Clientes estimados" value={formatNumber(result.customers, 2)} />
            <Metric label="CPL estimado" value={money(result.cpl)} />
            <Metric label="Custo / lead qualificado" value={money(result.cpql)} />
            {result.revenue !== null && <Metric label="Receita hipotética" value={money(result.revenue)} />}
          </div>
          {result.revenue !== null && <p className="growth-notice">Receita hipotética = clientes estimados × ticket informado. É uma extrapolação matemática e não uma previsão de faturamento.</p>}
        </>}
      </section>
    </section>

    {values && result && <>
      <section className="growth-card budget-live" aria-labelledby="budget-live-title">
        <div className="budget-section-heading"><p className="growth-eyebrow">03 / SENSIBILIDADE</p><h2 id="budget-live-title">Mova as variáveis. Veja o cenário reagir.</h2><p>Os controles atualizam a simulação imediatamente. Nenhuma alteração representa recomendação automática.</p></div>
        <div className="budget-slider-grid">
          <Slider label="Orçamento" value={values.budget ?? 0} min={0} max={Math.max(10000, (values.budget ?? 0) * 2)} step={100} display={money(values.budget)} onChange={value => liveUpdate('budget', value)} />
          <Slider label="CPC" value={values.cpc ?? 0} min={0.5} max={100} step={0.5} display={money(values.cpc)} onChange={value => liveUpdate('cpc', value)} />
          <Slider label="Conversão" value={values.conversion ?? 0} min={0} max={30} step={0.5} display={`${formatNumber(values.conversion ?? 0, 1)}%`} onChange={value => liveUpdate('conversion', value)} />
          <Slider label="Qualificação" value={values.qualification ?? 0} min={0} max={100} step={1} display={`${formatNumber(values.qualification ?? 0, 0)}%`} onChange={value => liveUpdate('qualification', value)} />
          <Slider label="Fechamento" value={values.closing ?? 0} min={0} max={100} step={1} display={`${formatNumber(values.closing ?? 0, 0)}%`} onChange={value => liveUpdate('closing', value)} />
        </div>
      </section>

      <section className="budget-funnel" aria-labelledby="budget-funnel-title">
        <div className="budget-section-heading"><p className="growth-eyebrow">04 / FUNIL</p><h2 id="budget-funnel-title">Da verba ao cliente estimado.</h2></div>
        <div className="budget-funnel-track">
          <FunnelStage label="Investimento" value={money(result.budget)} rate="100% da verba" />
          <FunnelStage label="Cliques" value={formatNumber(result.clicks, 0)} rate={`CPC ${money(values.cpc)}`} />
          <FunnelStage label="Leads" value={formatNumber(result.leads, 1)} rate={`${formatNumber(values.conversion ?? 0, 1)}% convertem`} />
          <FunnelStage label="Qualificados" value={formatNumber(result.qualified, 1)} rate={`${formatNumber(values.qualification ?? 0, 1)}% qualificam`} />
          <FunnelStage label="Clientes" value={formatNumber(result.customers, 2)} rate={`${formatNumber(values.closing ?? 0, 1)}% fecham`} />
        </div>
      </section>

      <section className="budget-three-column" aria-label="Cenários e diagnóstico">
        <article className="growth-card budget-scenarios">
          <p className="growth-eyebrow">05 / CENÁRIOS</p><h2>Conservador, base e eficiente.</h2><p className="budget-card-intro">As variações alteram apenas conversão, qualificação e fechamento em ±15%. Não são benchmarks de mercado.</p>
          <div className="budget-scenario-list">{scenarioRows.map(([label, row]) => <div key={label}><span>{label}</span><strong>{formatNumber(row.customers, 2)} clientes</strong><small>CAC de mídia {money(row.cac)}</small></div>)}</div>
        </article>
        <article className="growth-card budget-sensitivity">
          <p className="growth-eyebrow">06 / IMPACTO</p><h2>O que mais muda o resultado?</h2><p className="budget-card-intro">Comparação isolada de cinco mudanças padronizadas.</p>
          <ol>{sensitivityRows.map((item, index) => <li key={item.key}><span>{index + 1}</span><div><strong>{item.label}</strong><small>+{formatNumber(item.delta, 2)} cliente(s) no cenário</small></div></li>)}</ol>
        </article>
        <article className="growth-card budget-diagnostics">
          <p className="growth-eyebrow">07 / LEITURA</p><h2>Diagnóstico matemático.</h2><div>{diagnosticRows.map(item => <section key={item.title} data-tone={item.tone}><h3>{item.title}</h3><p>{item.text}</p></section>)}</div>
        </article>
      </section>

      <section className="growth-card budget-compare" aria-labelledby="budget-compare-title">
        <div><p className="growth-eyebrow">08 / COMPARADOR</p><h2 id="budget-compare-title">Compare duas verbas sem mudar o restante.</h2><p>O Cenário A usa a verba atual. No Cenário B, altere apenas o investimento mensal.</p></div>
        <label htmlFor="compare-budget">Cenário B — orçamento (R$)<input id="compare-budget" inputMode="decimal" value={compareBudget} onChange={event => setCompareBudget(event.target.value)} /></label>
        {comparison && <div className="budget-compare-grid"><Compare label="Investimento" a={money(result.budget)} b={money(comparison.budget)} /><Compare label="Cliques" a={formatNumber(result.clicks, 0)} b={formatNumber(comparison.clicks, 0)} /><Compare label="Leads" a={formatNumber(result.leads, 1)} b={formatNumber(comparison.leads, 1)} /><Compare label="Clientes" a={formatNumber(result.customers, 2)} b={formatNumber(comparison.customers, 2)} /><Compare label="CAC de mídia" a={money(result.cac)} b={money(comparison.cac)} /></div>}
      </section>

      <section className="budget-cta" aria-labelledby="budget-cta-title"><div><p className="growth-eyebrow">PRÓXIMO PASSO</p><h2 id="budget-cta-title">Transforme a simulação em uma estratégia real.</h2><p>A Cout Solutions conecta mídia, landing pages, mensuração e processo comercial para transformar investimento em uma operação de aquisição mensurável.</p></div><div><a className="growth-button" href="/#contact" onClick={() => trackBudget('google_ads_budget_cta_click', { destination: 'contact' })}>Falar com a Cout Solutions <span aria-hidden="true">↗</span></a><a className="budget-secondary-cta" href="/trafego-pago-em-niteroi" onClick={() => trackBudget('google_ads_budget_cta_click', { destination: 'traffic_service' })}>Conhecer Tráfego Pago</a></div></section>
    </>}

    <Guide />
  </ToolShell>;
}

function Metric({ label, value }: { label: string; value: string }) {
  return <div className="budget-metric"><span>{label}</span><strong>{value}</strong></div>;
}

function Slider({ label, value, min, max, step, display, onChange }: { label: string; value: number; min: number; max: number; step: number; display: string; onChange: (value: number) => void }) {
  return <label className="budget-slider"><span><strong>{label}</strong><em>{display}</em></span><input type="range" min={min} max={max} step={step} value={Math.min(max, Math.max(min, value))} onChange={event => onChange(Number(event.target.value))} /></label>;
}

function FunnelStage({ label, value, rate }: { label: string; value: string; rate: string }) {
  return <div className="budget-funnel-stage"><span>{label}</span><strong>{value}</strong><small>{rate}</small></div>;
}

function Compare({ label, a, b }: { label: string; a: string; b: string }) {
  return <div className="budget-compare-row"><strong>{label}</strong><span>{a}</span><span>{b}</span></div>;
}

function Guide() {
  return <section className="budget-guide" aria-label="Guia de orçamento Google Ads">
    <div className="budget-guide-title"><p className="growth-eyebrow">GUIA DE DECISÃO</p><h2>Orçamento é uma variável. O sistema de aquisição é o contexto.</h2><p>Use a ferramenta para organizar hipóteses, depois confronte as premissas com dados reais de campanha e do processo comercial.</p></div>
    <div className="budget-guide-content">
      <article><h2>Como calcular um cenário de orçamento para Google Ads</h2><p>O primeiro passo é estimar quantos cliques a verba pode comprar a partir do CPC. Depois, a taxa de conversão da landing page transforma cliques em leads; a qualificação separa contatos de oportunidades com perfil; e a taxa de fechamento conecta o funil à aquisição de clientes.</p><p>Essa cadeia evita responder “quanto investir?” com um número arbitrário. O investimento passa a ser uma hipótese conectada à capacidade de conversão e ao processo comercial.</p></article>
      <article><h2>Por que o CAC de mídia não é o CAC completo</h2><p>O CAC de mídia desta ferramenta considera somente a verba simulada de anúncios. O CAC completo inclui outros custos de aquisição, como equipe, agência, ferramentas, produção e operação comercial. Para avaliar essa visão mais ampla, use a <a href="/ferramentas/calculadora-cac">Calculadora de CAC da Cout Solutions</a>.</p></article>
      <article><h2>Quando aumentar a verba pode não resolver o problema</h2><p>Se a conversão da página, a qualificação ou o fechamento estiverem limitando o funil, comprar mais cliques pode aumentar volume sem melhorar a eficiência. A análise de sensibilidade existe justamente para comparar o efeito matemático de diferentes variáveis antes de escalar.</p><p>Para aprofundar a metodologia, leia <a href="/insights/quanto-investir-google-ads-niteroi">quanto investir em Google Ads em Niterói</a> e conheça a abordagem de <a href="/trafego-pago-em-niteroi">tráfego pago em Niterói</a> da Cout Solutions.</p></article>
      <section className="growth-faq" id="perguntas-google-ads"><h2>Perguntas frequentes</h2>{budgetFaqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section>
    </div>
  </section>;
}
