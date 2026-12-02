import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Breadcrumb, ToolShell } from './ToolShell';
import {
  calculateFunnel,
  emptyFunnelInputs,
  validateFunnelInputs,
  type FunnelField,
  type FunnelInputs,
  type FunnelResult,
  type FunnelValues,
} from './funnel';
import { funnelFaqs } from './catalog';
import { attribution, trackTool } from './tracking';
import LeadForm from './LeadForm';
import FunnelHelp, { fieldHelp } from './FunnelHelp';

const money = (value: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 2 }).format(value);
const integer = (value: number) => new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 }).format(value);
const decimal = (value: number, digits = 2) =>
  new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: digits }).format(value);
const percent = (value: number) => `${value > 0 && value < .001
  ? new Intl.NumberFormat('pt-BR', { maximumSignificantDigits: 3 }).format(value)
  : decimal(value, value < 1 ? 3 : 2)}%`;

const fields: Array<{
  key: FunnelField;
  label: string;
  suffix?: string;
  placeholder: string;
  required?: boolean;
}> = [
  { key: 'revenueGoal', label: 'Meta de receita', suffix: 'R$', placeholder: '100.000,00', required: true },
  { key: 'ticket', label: 'Ticket médio por venda', suffix: 'R$', placeholder: '5.000,00', required: true },
  { key: 'visitorToLead', label: 'Visitante → lead', suffix: '%', placeholder: '5', required: true },
  { key: 'leadToOpportunity', label: 'Lead → oportunidade', suffix: '%', placeholder: '20', required: true },
  { key: 'opportunityToProposal', label: 'Oportunidade → proposta', suffix: '%', placeholder: '40', required: true },
  { key: 'proposalToSale', label: 'Proposta → venda', suffix: '%', placeholder: '25', required: true },
  { key: 'cpl', label: 'CPL atual (opcional)', suffix: 'R$', placeholder: '50,00' },
];

export default function FunnelPage() {
  const [input, setInput] = useState<FunnelInputs>({ ...emptyFunnelInputs });
  const [errors, setErrors] = useState<Partial<Record<FunnelField, string>>>({});
  const [snapshot, setSnapshot] = useState<{ values: FunnelValues; result: FunnelResult } | null>(null);
  const [dirty, setDirty] = useState(false);
  const [leadOpen, setLeadOpen] = useState(false);
  const [example, setExample] = useState(false);
  const [calculation, setCalculation] = useState(0);
  const [activeHelp, setActiveHelp] = useState<FunnelField | null>(null);
  const resultRef = useRef<HTMLElement>(null);
  const cplDetailsRef = useRef<HTMLDetailsElement>(null);
  const started = useRef(false);
  const viewed = useRef(false);

  useEffect(() => {
    attribution();
    const view = () => {
      if (!viewed.current) viewed.current = trackTool('tool_view', 'funnel');
    };
    view();
    window.addEventListener('cout-tools-consent', view);
    return () => window.removeEventListener('cout-tools-consent', view);
  }, []);

  const update = (key: FunnelField, value: string) => {
    if (!started.current) started.current = trackTool('tool_start', 'funnel');
    setInput(current => ({ ...current, [key]: value }));
    setErrors(current => ({ ...current, [key]: undefined }));
    setExample(false);
    setDirty(Boolean(snapshot));
  };

  const run = (event: FormEvent) => {
    event.preventDefault();
    if (!started.current) started.current = trackTool('tool_start', 'funnel');
    const checked = validateFunnelInputs(input);
    setErrors(checked.errors);
    if (!checked.valid) {
      // Reveal the optional input before focus; a collapsed details cannot receive it.
      if (checked.errors.cpl && cplDetailsRef.current) cplDetailsRef.current.open = true;
      setActiveHelp(null);
      const first = Object.keys(checked.errors)[0] as FunnelField | undefined;
      if (first) document.getElementById(`funnel-${first}`)?.focus();
      return;
    }
    const result = calculateFunnel(checked.values);
    setSnapshot({ values: checked.values, result });
    setDirty(false);
    setCalculation(current => current + 1);
    setLeadOpen(false);
    trackTool('tool_calculate', 'funnel');
    window.setTimeout(() => {
      resultRef.current?.focus({ preventScroll: true });
      if (window.innerWidth < 820) resultRef.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      trackTool('tool_result_view', 'funnel');
    }, 0);
  };

  const fillExample = () => {
    if (!started.current) started.current = trackTool('tool_start', 'funnel');
    setInput({ revenueGoal: '100.000', ticket: '5.000', visitorToLead: '5', leadToOpportunity: '20', opportunityToProposal: '40', proposalToSale: '25', cpl: '' });
    setErrors({});
    setExample(true);
    setDirty(Boolean(snapshot));
    trackTool('tool_example_fill', 'funnel');
  };

  const clear = () => {
    setInput({ ...emptyFunnelInputs });
    setErrors({});
    setSnapshot(null);
    setDirty(false);
    setExample(false);
    setLeadOpen(false);
    setActiveHelp(null);
    document.getElementById('funnel-revenueGoal')?.focus();
  };

  const result = snapshot?.result ?? null;

  const inputField = (field: typeof fields[number]) => {
    const error = errors[field.key];
    return (
      <div key={field.key} className={`funnel-field ${error ? 'has-error' : ''}`}>
        <div className="funnel-label-row">
          <label htmlFor={`funnel-${field.key}`}>{field.label}{field.required && <span className="growth-required"> *</span>}</label>
          <details className="funnel-field-help" open={activeHelp === field.key} onKeyDown={event => {
            if (event.key === 'Escape') setActiveHelp(null);
          }}>
            <summary aria-label={`Ajuda: ${field.label}`} onClick={event => {
              event.preventDefault();
              setActiveHelp(current => current === field.key ? null : field.key);
            }}><span aria-hidden="true">?</span></summary>
            <p id={`funnel-${field.key}-help`}>{fieldHelp[field.key]}</p>
          </details>
        </div>
        <span className="funnel-input-wrap">
          {field.suffix === 'R$' && <span className="funnel-affix" aria-hidden="true">R$</span>}
          <input
            id={`funnel-${field.key}`}
            name={field.key}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            spellCheck={false}
            maxLength={24}
            required={field.required}
            placeholder={field.placeholder}
            value={input[field.key]}
            aria-invalid={Boolean(error)}
            aria-describedby={`funnel-${field.key}-help${error ? ` funnel-${field.key}-error` : ''}`}
            onChange={event => update(field.key, event.target.value)}
          />
          {field.suffix === '%' && <span className="funnel-affix funnel-affix-right" aria-hidden="true">%</span>}
        </span>
        {error && <span id={`funnel-${field.key}-error`} className="growth-field-error">{error}</span>}
      </div>
    );
  };

  return (
    <ToolShell isFunnel>
      <Breadcrumb isFunnel />
      <header className="growth-intro funnel-intro">
        <p className="growth-eyebrow">COUT GROWTH LAB <span>02 / VENDAS</span></p>
        <h1>Calculadora de Funil de Vendas<span>Descubra quantos leads precisa para bater sua meta.</span></h1>
        <p>Defina a meta de receita, o ticket médio e as taxas reais do seu processo. Esta calculadora também funciona como um simulador de funil de vendas: calcula, de trás para frente, o volume necessário de vendas, propostas, oportunidades, leads e visitantes.</p>
      </header>

      <div className="growth-workspace funnel-workspace">
        <section className="growth-card growth-inputs" aria-labelledby="funnel-input-title">
          <div className="growth-section-label">
            <span>01</span>
            <h2 id="funnel-input-title">Monte seu cenário</h2>
            <span className="growth-chip">Grátis</span>
          </div>
          <p>Use taxas do mesmo período e da mesma jornada. A calculadora não aplica benchmarks genéricos.</p>
          <div className="funnel-toolbar">
            <FunnelHelp />
            <button type="button" onClick={fillExample}>Preencher exemplo</button>
            <button type="button" onClick={clear}>Limpar dados</button>
          </div>
          <div role="status" className="funnel-example-status">
            {example && <p>Exemplo hipotético para demonstração. Estas taxas não são benchmarks de mercado; substitua pelos seus dados.</p>}
          </div>
          <form noValidate onSubmit={run} data-analytics-ignore="true">
            <div className="funnel-field-group">
              <h3>Meta comercial</h3>
              <div className="growth-fields funnel-fields-two">{fields.slice(0, 2).map(inputField)}</div>
            </div>
            <div className="funnel-field-group">
              <h3>Conversões do funil</h3>
              <div className="growth-fields funnel-fields-two">{fields.slice(2, 6).map(inputField)}</div>
              <p className="growth-hint">Exemplo de leitura: 20% em lead → oportunidade significa que 20 de cada 100 leads avançam para oportunidade. Use seus dados históricos, não os números do placeholder.</p>
            </div>
            <details ref={cplDetailsRef} className="growth-options">
              <summary>Adicionar custo por lead <span>Opcional</span></summary>
              <p>Se informar seu CPL, o simulador também estima quanto custaria gerar o volume de leads calculado, mantendo o custo atual.</p>
              <div className="growth-fields">{fields.slice(6).map(inputField)}</div>
            </details>
            <div className="funnel-calculate-action">
              <button type="submit" className="growth-button growth-calculate">
                Calcular meu funil <span aria-hidden="true">↗</span>
              </button>
            </div>
            <p className="growth-local">Os valores ficam apenas no seu navegador e não são enviados ao Analytics.</p>
          </form>
        </section>

        <section ref={resultRef} tabIndex={-1} className="growth-card growth-result funnel-result" aria-labelledby="funnel-result-title">
          <div className="growth-section-label">
            <span>02</span>
            <h2 id="funnel-result-title">Funil necessário</h2>
          </div>
          {!result ? (
            <div className="growth-empty funnel-empty">
              <span className="growth-eyebrow">PLANEJAMENTO REVERSO</span>
              <p className="growth-empty-value">Meta → vendas → leads</p>
              <p>Preencha a meta e as conversões para transformar receita desejada em volumes de funil.</p>
              <div className="growth-formula">Volume anterior = volume seguinte ÷ taxa de conversão</div>
              <ol className="growth-journey">
                <li>Visitantes</li><li>Leads</li><li>Oportunidades</li><li>Propostas</li><li>Vendas</li><li>Receita</li>
              </ol>
            </div>
          ) : (
            <>
              {dirty && <p role="status" className="growth-notice">Você alterou os dados. Recalcule para atualizar o cenário.</p>}
              <div className="funnel-summary">
                <p>Para atingir <strong>{money(snapshot!.values.revenueGoal)}</strong> de receita, este cenário exige aproximadamente:</p>
                <dl className="funnel-summary-volumes">
                  {[[result.sales, 'vendas'], [result.proposals, 'propostas'], [result.opportunities, 'oportunidades'], [result.leads, 'leads'], [result.visitors, 'visitantes']].map(([value, label]) => (
                    <div key={label}><dt>{label}</dt><dd>{integer(Number(value))}</dd></div>
                  ))}
                </dl>
              </div>

              <ol key={calculation} className="funnel-stages" aria-label="Volumes necessários por etapa do funil de vendas">
                <FunnelStage index={0} label="Visitantes" value={integer(result.visitors)} detail={`→ lead ${percent(snapshot!.values.visitorToLead)}`} />
                <FunnelStage index={1} label="Leads" value={integer(result.leads)} detail={`→ oportunidade ${percent(snapshot!.values.leadToOpportunity)}`} />
                <FunnelStage index={2} label="Oportunidades" value={integer(result.opportunities)} detail={`→ proposta ${percent(snapshot!.values.opportunityToProposal)}`} />
                <FunnelStage index={3} label="Propostas" value={integer(result.proposals)} detail={`→ venda ${percent(snapshot!.values.proposalToSale)}`} />
                <FunnelStage index={4} label="Vendas" value={integer(result.sales)} detail={`Ticket médio de ${money(snapshot!.values.ticket)}`} />
                <FunnelStage index={5} label="Receita" value={money(result.projectedRevenue)} detail="Projeção com as taxas informadas" />
              </ol>

              <details className="growth-options funnel-result-details">
                <summary>Ver custos e indicadores <span>Detalhes do cenário</span></summary>
                <div className="growth-metrics funnel-metrics">
                  <Metric label="Leads por venda" value={decimal(result.leadsPerSale, 1)} />
                  <Metric label="Conversão visitante → venda" value={percent(result.overallConversion)} />
                  <Metric label="CPL informado" value={snapshot!.values.cpl === null ? null : money(snapshot!.values.cpl)} />
                  <Metric label="Investimento estimado em leads" value={result.estimatedSpend === null ? null : money(result.estimatedSpend)} />
                </div>
                {snapshot!.values.cpl === null && <p>Para estimar o investimento, informe o CPL opcional e recalcule.</p>}
              </details>

              <div className="growth-reading funnel-reading">
                <h3>Onde uma melhora de 1 ponto percentual teria mais impacto?</h3>
                <p>Este teste altera uma etapa por vez e mantém todo o restante igual. É uma análise matemática de sensibilidade, não um diagnóstico de causa.</p>
                <div className="funnel-impact-grid">
                  {result.impacts.map(impact => (
                    <div className={impact.reduction > 0 && impact.reduction === result.bestImpact?.reduction ? 'funnel-impact is-best' : 'funnel-impact'} key={impact.key}>
                      {impact.reduction > 0 && impact.reduction === result.bestImpact?.reduction && <span className="funnel-impact-badge"><span aria-hidden="true">↗</span> Maior impacto potencial</span>}
                      <span>{impact.label}</span>
                      <strong>{percent(impact.currentRate)} → {percent(impact.improvedRate)}</strong>
                      <small>{impact.reduction > 0 ? `${integer(impact.reduction)} visitantes a menos para a mesma meta` : 'Sem redução adicional neste cenário'}</small>
                    </div>
                  ))}
                </div>
                {result.bestImpact && result.bestImpact.reduction > 0 && (
                  <p className="funnel-best-reading">Com as taxas informadas, <strong>{result.bestImpact.label}</strong> está entre as etapas de maior sensibilidade matemática e merece investigação. Isso não identifica a causa de perdas nem mede a facilidade de melhorar essa taxa.</p>
                )}
              </div>
            </>
          )}
        </section>
      </div>

      {result && (
        <section className="growth-lead growth-card funnel-lead" aria-labelledby="funnel-lead-title">
          <p className="growth-eyebrow">03 / PRÓXIMO PASSO</p>
          <h2 id="funnel-lead-title">Seu funil fecha a conta.<br />Agora precisa fechar vendas.</h2>
          <p>A Cout Solutions pode revisar aquisição, qualificação, CRM e processo comercial para entender onde a operação está perdendo eficiência. Os números desta simulação não são enviados no formulário.</p>
          {leadOpen
            ? <LeadForm tool="funnel" />
            : <button className="growth-button" onClick={() => { setLeadOpen(true); trackTool('tool_lead_open', 'funnel'); }}>Quero revisar meu funil <span aria-hidden="true">↗</span></button>}
        </section>
      )}

      <FunnelGuide />
    </ToolShell>
  );
}

function FunnelStage({ index, label, value, detail }: { index: number; label: string; value: string; detail: string }) {
  return (
    <li className={`funnel-stage funnel-stage-${index + 1}`}>
      <span className="funnel-stage-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
      <div className="funnel-stage-content"><span>{label}</span><strong>{value}</strong><small>{detail}</small></div>
    </li>
  );
}

function Metric({ label, value }: { label: string; value: string | null }) {
  return <div className="growth-metric"><span>{label}</span><strong>{value ?? '—'}</strong></div>;
}

function FunnelGuide() {
  return (
    <section className="growth-guide funnel-guide">
      <div className="growth-guide-title">
        <p className="growth-eyebrow">GUIA DE FUNIL DE VENDAS</p>
        <h2>Planeje a meta de trás para frente.</h2>
        <nav aria-label="Conteúdo do guia de funil de vendas">
          <a href="#o-que-e-funil-de-vendas">O que é funil de vendas</a>
          <a href="#etapas-funil-de-vendas">Etapas do funil</a>
          <a href="#simulador-funil-vendas">Simulador de funil</a>
          <a href="#calcular-leads-meta">Como calcular leads</a>
          <a href="#taxas-conversao-funil">Taxas de conversão</a>
          <a href="#perguntas-funil">Perguntas frequentes</a>
        </nav>
      </div>
      <div className="growth-guide-content">
        <article id="o-que-e-funil-de-vendas">
          <h2>O que é funil de vendas?</h2>
          <p>Funil de vendas é uma representação das etapas que uma oportunidade percorre até se tornar cliente. Em uma operação digital, a jornada pode começar em visitantes, avançar para leads, oportunidades qualificadas, propostas e vendas. O modelo ajuda a transformar uma meta final em volumes intermediários que o marketing e o comercial precisam sustentar.</p>
          <p>O desenho exato varia de empresa para empresa. Negócios com vendas consultivas podem incluir MQL, SQL, reunião e proposta; operações mais simples podem trabalhar apenas com lead, oportunidade e venda. O importante é usar etapas que existam de verdade no processo e tenham critérios claros de passagem.</p>
        </article>

        <article id="etapas-funil-de-vendas">
          <h2>Quais são as etapas de um funil de vendas?</h2>
          <p>Nesta calculadora, o funil usa cinco volumes: visitantes, leads, oportunidades, propostas e vendas. Visitantes representam a audiência que chega ao ponto de conversão. Leads são contatos capturados. Oportunidades são leads que atingiram o critério comercial definido. Propostas representam negociações com oferta formal. Vendas são os negócios efetivamente fechados.</p>
          <p>Se sua empresa usa outra nomenclatura, adapte mentalmente cada etapa ao processo real. A ferramenta não exige que marketing e vendas adotem um modelo específico; ela precisa apenas de taxas consecutivas e coerentes.</p>
        </article>

        <article id="simulador-funil-vendas">
          <h2>Simulador de funil de vendas: quantos leads você precisa para bater a meta?</h2>
          <p>Esta calculadora também funciona como um simulador de funil de vendas. Ao informar a meta de receita, o ticket médio e as taxas de conversão entre etapas, você consegue projetar quantas vendas, propostas, oportunidades, leads e visitantes seriam necessários no cenário informado.</p>
          <p>O cálculo é reverso: parte do resultado desejado e volta etapa por etapa até o topo do funil. Isso ajuda a calcular meta de vendas, estimar o volume de leads necessário e comparar quais taxas exercem maior impacto matemático sobre a demanda que marketing e comercial precisam gerar.</p>
        </article>

        <article id="calcular-leads-meta">
          <h2>Como calcular quantos leads são necessários para bater a meta?</h2>
          <p>Comece pela receita desejada e pelo ticket médio. A divisão indica quantas vendas são necessárias. Depois, caminhe para trás no funil dividindo cada volume pela taxa de conversão da etapa anterior.</p>
          <div className="growth-formula">Vendas = meta de receita ÷ ticket médio</div>
          <div className="growth-formula">Propostas = vendas ÷ taxa de proposta → venda</div>
          <div className="growth-formula">Oportunidades = propostas ÷ taxa de oportunidade → proposta</div>
          <div className="growth-formula">Leads = oportunidades ÷ taxa de lead → oportunidade</div>
          <div className="growth-formula">Visitantes = leads ÷ taxa de visitante → lead</div>
          <p>Os volumes de pessoas e negócios são arredondados para cima porque uma fração de lead, proposta ou venda não atende a meta. Por isso, a receita mínima projetada pode ficar ligeiramente acima do objetivo informado.</p>
        </article>

        <article id="taxas-conversao-funil">
          <h2>Como interpretar as taxas de conversão do funil</h2>
          <p>Taxa de conversão é a proporção que avança de uma etapa para a próxima. Se 100 leads geram 20 oportunidades, a conversão lead → oportunidade é 20%. Compare períodos equivalentes e preserve a mesma definição de cada etapa; mudar o critério de “oportunidade” no meio da análise distorce a leitura.</p>
          <p>Não existe uma taxa universal que seja boa para todos os negócios. Ticket, mercado, canal, ciclo de venda, oferta, qualificação e capacidade do time alteram o comportamento do funil. O cenário mais útil é o construído com seus próprios dados e revisado ao longo do tempo.</p>
          <p>Para aprofundar a qualidade entre lead e oportunidade, consulte o guia de <a href="/insights/como-qualificar-leads">qualificação de leads</a>. Para conectar volume a custo de aquisição, use também a <a href="/ferramentas/calculadora-cac">Calculadora de CAC</a>.</p>
        </article>

        <article>
          <h2>Funil de marketing e funil de vendas são a mesma coisa?</h2>
          <p>Os dois conceitos podem representar partes diferentes da mesma jornada. Marketing costuma observar alcance, tráfego, conversão e geração de leads. Vendas acompanha qualificação, oportunidades, propostas e fechamento. Em uma operação integrada, a passagem entre as áreas precisa ser mensurável para que o volume de topo seja conectado à receita.</p>
          <p>Se a empresa precisa aumentar a entrada no funil, a análise pode envolver mídia, SEO, páginas de conversão e oferta. Se o volume já existe, o gargalo pode estar na qualificação, velocidade de atendimento, follow-up, proposta ou fechamento. A matemática localiza a exigência de volume; a investigação operacional explica o motivo.</p>
        </article>

        <article id="perguntas-funil">
          <h2>Perguntas frequentes sobre funil de vendas</h2>
          <details>
            <summary>O que é um simulador de funil de vendas?</summary>
            <p>É uma ferramenta que usa metas e taxas de conversão para projetar os volumes necessários em cada etapa do funil. Nesta página, a simulação parte da receita desejada e calcula de forma reversa vendas, propostas, oportunidades, leads e visitantes.</p>
          </details>
          <details>
            <summary>Como calcular a meta de vendas e quantos leads preciso?</summary>
            <p>Divida a meta de receita pelo ticket médio para obter o número de vendas. Depois, use as taxas de conversão entre proposta, oportunidade, lead e visitante para voltar etapa por etapa e estimar o volume necessário no topo do funil.</p>
          </details>
          {funnelFaqs.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </article>

        <aside className="growth-method">
          <h3>Critério da ferramenta</h3>
          <p>Os cálculos são determinísticos e feitos no navegador. A Cout Solutions não aplica médias de mercado nem promete que os volumes calculados produzirão a meta. Sazonalidade, qualidade dos leads, capacidade comercial, concorrência e mudanças de canal podem alterar as taxas.</p>
          <p>Quer gerar mais demanda para alimentar o funil? Conheça a abordagem da Cout para <a href="/trafego-pago-em-niteroi">tráfego pago em Niterói</a>.</p>
        </aside>
      </div>
    </section>
  );
}
