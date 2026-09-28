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

const money = (value: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 2 }).format(value);
const integer = (value: number) => new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 }).format(value);
const decimal = (value: number, digits = 2) =>
  new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: digits }).format(value);
const percent = (value: number) => `${decimal(value, value < 1 ? 3 : 2)}%`;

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
  const resultRef = useRef<HTMLElement>(null);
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
    setDirty(Boolean(snapshot));
  };

  const run = (event: FormEvent) => {
    event.preventDefault();
    if (!started.current) started.current = trackTool('tool_start', 'funnel');
    const checked = validateFunnelInputs(input);
    setErrors(checked.errors);
    if (!checked.valid) {
      const first = Object.keys(checked.errors)[0] as FunnelField | undefined;
      if (first) document.getElementById(`funnel-${first}`)?.focus();
      return;
    }
    const result = calculateFunnel(checked.values);
    setSnapshot({ values: checked.values, result });
    setDirty(false);
    setLeadOpen(false);
    trackTool('tool_calculate', 'funnel');
    window.setTimeout(() => {
      resultRef.current?.focus({ preventScroll: true });
      if (window.innerWidth < 820) resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      trackTool('tool_result_view', 'funnel');
    }, 0);
  };

  const result = snapshot?.result ?? null;

  const inputField = (field: typeof fields[number]) => {
    const error = errors[field.key];
    return (
      <label key={field.key} className={error ? 'has-error' : ''} htmlFor={`funnel-${field.key}`}>
        <span>{field.label}{field.required && <span className="growth-required"> *</span>}</span>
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
            aria-describedby={error ? `funnel-${field.key}-error` : undefined}
            onChange={event => update(field.key, event.target.value)}
          />
          {field.suffix === '%' && <span className="funnel-affix funnel-affix-right" aria-hidden="true">%</span>}
        </span>
        {error && <span id={`funnel-${field.key}-error`} className="growth-field-error">{error}</span>}
      </label>
    );
  };

  return (
    <ToolShell isFunnel>
      <Breadcrumb isFunnel />
      <header className="growth-intro funnel-intro">
        <p className="growth-eyebrow">COUT GROWTH LAB <span>02 / VENDAS</span></p>
        <h1>Calculadora de Funil de Vendas<span>Descubra quantos leads precisa para bater sua meta.</span></h1>
        <p>Defina a meta de receita, o ticket médio e as taxas reais do seu processo. A ferramenta calcula, de trás para frente, o volume necessário de vendas, propostas, oportunidades, leads e visitantes.</p>
      </header>

      <div className="growth-workspace funnel-workspace">
        <section className="growth-card growth-inputs" aria-labelledby="funnel-input-title">
          <div className="growth-section-label">
            <span>01</span>
            <h2 id="funnel-input-title">Monte seu cenário</h2>
            <span className="growth-chip">Grátis</span>
          </div>
          <p>Use taxas do mesmo período e da mesma jornada. A calculadora não aplica benchmarks genéricos.</p>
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
            <details className="growth-options">
              <summary>Adicionar custo por lead <span>Opcional</span></summary>
              <p>Se informar seu CPL, o simulador também estima quanto custaria gerar o volume de leads calculado, mantendo o custo atual.</p>
              <div className="growth-fields">{fields.slice(6).map(inputField)}</div>
            </details>
            <button type="submit" className="growth-button growth-calculate">
              Calcular meu funil <span aria-hidden="true">↗</span>
            </button>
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
                <li>Visitantes</li><li>Leads</li><li>Oportunidades</li><li>Vendas</li>
              </ol>
            </div>
          ) : (
            <>
              {dirty && <p role="status" className="growth-notice">Você alterou os dados. Recalcule para atualizar o cenário.</p>}
              <div className="funnel-summary">
                <div>
                  <span>Meta de receita</span>
                  <strong>{money(snapshot!.values.revenueGoal)}</strong>
                </div>
                <div>
                  <span>Vendas necessárias</span>
                  <strong>{integer(result.sales)}</strong>
                </div>
                <div>
                  <span>Conversão visitante → venda</span>
                  <strong>{percent(result.overallConversion)}</strong>
                </div>
              </div>

              <div className="funnel-stages" aria-label="Volumes necessários por etapa do funil de vendas">
                <FunnelStage className="funnel-stage-1" label="Visitantes" value={result.visitors} detail={`→ lead ${percent(snapshot!.values.visitorToLead)}`} />
                <FunnelStage className="funnel-stage-2" label="Leads" value={result.leads} detail={`→ oportunidade ${percent(snapshot!.values.leadToOpportunity)}`} />
                <FunnelStage className="funnel-stage-3" label="Oportunidades" value={result.opportunities} detail={`→ proposta ${percent(snapshot!.values.opportunityToProposal)}`} />
                <FunnelStage className="funnel-stage-4" label="Propostas" value={result.proposals} detail={`→ venda ${percent(snapshot!.values.proposalToSale)}`} />
                <FunnelStage className="funnel-stage-5" label="Vendas" value={result.sales} detail={money(result.projectedRevenue)} />
              </div>

              <div className="growth-metrics funnel-metrics">
                <Metric label="Leads por venda" value={decimal(result.leadsPerSale, 1)} />
                <Metric label="Receita mínima projetada" value={money(result.projectedRevenue)} />
                <Metric label="CPL informado" value={snapshot!.values.cpl === null ? null : money(snapshot!.values.cpl)} />
                <Metric label="Investimento estimado em leads" value={result.estimatedSpend === null ? null : money(result.estimatedSpend)} />
              </div>

              <div className="growth-reading funnel-reading">
                <h3>Onde uma melhora de 1 ponto percentual teria mais impacto?</h3>
                <p>Este teste altera uma etapa por vez e mantém todo o restante igual. É uma análise matemática de sensibilidade, não um diagnóstico de causa.</p>
                <div className="funnel-impact-grid">
                  {result.impacts.map(impact => (
                    <div className={impact.key === result.bestImpact?.key ? 'funnel-impact is-best' : 'funnel-impact'} key={impact.key}>
                      <span>{impact.label}</span>
                      <strong>{percent(impact.currentRate)} → {percent(impact.improvedRate)}</strong>
                      <small>{impact.reduction > 0 ? `${integer(impact.reduction)} visitantes a menos para a mesma meta` : 'Sem redução adicional neste cenário'}</small>
                    </div>
                  ))}
                </div>
                {result.bestImpact && result.bestImpact.reduction > 0 && (
                  <p className="funnel-best-reading">Maior impacto matemático neste cenário: <strong>{result.bestImpact.label}</strong>. Antes de priorizar essa etapa, confirme se o problema real é volume, qualidade, processo ou capacidade comercial.</p>
                )}
              </div>
            </>
          )}
        </section>
      </div>

      {result && (
        <section className="growth-lead growth-card" aria-labelledby="funnel-lead-title">
          <p className="growth-eyebrow">03 / PRÓXIMO PASSO</p>
          <h2 id="funnel-lead-title">Seu funil fecha a conta. Agora precisa fechar vendas.</h2>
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

function FunnelStage({ className, label, value, detail }: { className: string; label: string; value: number; detail: string }) {
  return (
    <div className={`funnel-stage ${className}`}>
      <div><span>{label}</span><strong>{integer(value)}</strong></div>
      <small>{detail}</small>
    </div>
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
