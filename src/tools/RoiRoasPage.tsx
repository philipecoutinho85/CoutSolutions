import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Breadcrumb, ToolShell } from './ToolShell';
import {
  calculateRoiRoas,
  emptyRoiRoasInputs,
  validateRoiRoasInputs,
  type RoiRoasField,
  type RoiRoasInputs,
  type RoiRoasResult,
  type RoiRoasValues,
} from './roi-roas';
import { roiRoasFaqs } from './catalog';
import { attribution, trackTool } from './tracking';
import LeadForm from './LeadForm';

const money = (value: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 2 }).format(value);
const decimal = (value: number, digits = 2) => new Intl.NumberFormat('pt-BR', { maximumFractionDigits: digits }).format(value);
const percent = (value: number) => `${decimal(value, Math.abs(value) < 10 ? 2 : 1)}%`;

const fields: Array<{ key: RoiRoasField; label: string; suffix?: string; placeholder: string; required?: boolean; help: string }> = [
  { key: 'adSpend', label: 'Investimento em anúncios', suffix: 'R$', placeholder: '5.000,00', required: true, help: 'Valor investido diretamente em mídia no período analisado, como Google Ads, Meta Ads ou LinkedIn Ads.' },
  { key: 'revenue', label: 'Receita atribuída aos anúncios', suffix: 'R$', placeholder: '20.000,00', required: true, help: 'Receita atribuída à mesma campanha e ao mesmo período do investimento informado.' },
  { key: 'otherCosts', label: 'Outros custos da campanha', suffix: 'R$', placeholder: '1.000,00', help: 'Criação, agência, ferramentas ou outros custos diretamente relacionados à campanha. Não inclua custos que já estejam na margem.' },
  { key: 'margin', label: 'Margem de contribuição', suffix: '%', placeholder: '40', help: 'Percentual da receita que sobra após custos variáveis, antes dos investimentos de marketing considerados nesta análise.' },
  { key: 'conversions', label: 'Conversões / vendas', placeholder: '25', help: 'Quantidade de vendas ou conversões atribuídas à campanha. É opcional e libera CPA e ticket médio.' },
];

export default function RoiRoasPage() {
  const [input, setInput] = useState<RoiRoasInputs>({ ...emptyRoiRoasInputs });
  const [errors, setErrors] = useState<Partial<Record<RoiRoasField, string>>>({});
  const [snapshot, setSnapshot] = useState<{ values: RoiRoasValues; result: RoiRoasResult } | null>(null);
  const [dirty, setDirty] = useState(false);
  const [example, setExample] = useState(false);
  const [leadOpen, setLeadOpen] = useState(false);
  const started = useRef(false);
  const viewed = useRef(false);
  const resultRef = useRef<HTMLElement>(null);

  useEffect(() => {
    attribution();
    const view = () => { if (!viewed.current) viewed.current = trackTool('tool_view', 'roi-roas'); };
    view();
    window.addEventListener('cout-tools-consent', view);
    return () => window.removeEventListener('cout-tools-consent', view);
  }, []);

  const update = (key: RoiRoasField, value: string) => {
    if (!started.current) started.current = trackTool('tool_start', 'roi-roas');
    setInput(current => ({ ...current, [key]: value }));
    setErrors(current => ({ ...current, [key]: undefined }));
    setDirty(Boolean(snapshot));
    setExample(false);
  };

  const fillExample = () => {
    if (!started.current) started.current = trackTool('tool_start', 'roi-roas');
    setInput({ adSpend: '5.000', revenue: '20.000', otherCosts: '1.000', margin: '40', conversions: '25' });
    setErrors({});
    setDirty(Boolean(snapshot));
    setExample(true);
    trackTool('tool_example_fill', 'roi-roas');
  };

  const clear = () => {
    setInput({ ...emptyRoiRoasInputs });
    setErrors({});
    setSnapshot(null);
    setDirty(false);
    setExample(false);
    setLeadOpen(false);
    document.getElementById('roi-adSpend')?.focus();
  };

  const run = (event: FormEvent) => {
    event.preventDefault();
    if (!started.current) started.current = trackTool('tool_start', 'roi-roas');
    const checked = validateRoiRoasInputs(input);
    setErrors(checked.errors);
    if (!checked.valid) {
      const first = Object.keys(checked.errors)[0] as RoiRoasField | undefined;
      if (first) {
        const field = document.getElementById(`roi-${first}`);
        field?.closest('details')?.setAttribute('open', '');
        field?.focus();
      }
      return;
    }
    const result = calculateRoiRoas(checked.values);
    setSnapshot({ values: checked.values, result });
    setDirty(false);
    setLeadOpen(false);
    trackTool('tool_calculate', 'roi-roas');
    window.setTimeout(() => {
      resultRef.current?.focus({ preventScroll: true });
      if (window.innerWidth < 820) resultRef.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      trackTool('tool_result_view', 'roi-roas');
    }, 0);
  };

  const renderField = (field: typeof fields[number]) => {
    const error = errors[field.key];
    return <div key={field.key} className={`lab-field ${error ? 'has-error' : ''}`}>
      <div className="lab-label-row"><label htmlFor={`roi-${field.key}`}>{field.label}{field.required && <span className="growth-required"> *</span>}</label><span className="lab-help" title={field.help} aria-label={field.help}>?</span></div>
      <span className="lab-input-wrap">
        {field.suffix === 'R$' && <span className="lab-affix" aria-hidden="true">R$</span>}
        <input id={`roi-${field.key}`} name={field.key} type="text" inputMode={field.key === 'conversions' ? 'numeric' : 'decimal'} autoComplete="off" maxLength={24} required={field.required} placeholder={field.placeholder} value={input[field.key]} aria-invalid={Boolean(error)} aria-describedby={error ? `roi-${field.key}-error` : undefined} onChange={event => update(field.key, event.target.value)} />
        {field.suffix === '%' && <span className="lab-affix lab-affix-right" aria-hidden="true">%</span>}
      </span>
      {error && <span id={`roi-${field.key}-error`} className="growth-field-error">{error}</span>}
    </div>;
  };

  const result = snapshot?.result ?? null;
  const roiValue = result ? (result.contributionRoi ?? result.simpleRoi) : null;

  return <ToolShell toolId="roi-roas">
    <Breadcrumb toolId="roi-roas" />
    <header className="growth-intro lab-intro">
      <p className="growth-eyebrow">COUT GROWTH LAB <span>03 / PERFORMANCE</span></p>
      <h1>Calculadora de ROAS e ROI<span>Calcule o retorno da mídia paga e descubra seu ROAS de equilíbrio.</span></h1>
      <p>Use esta calculadora de ROAS e ROI para analisar campanhas de Google Ads, Meta Ads e outros canais de mídia paga. Compare investimento, receita atribuída, margem de contribuição e custos para interpretar o retorno sem confundir faturamento com lucro líquido.</p>
    </header>

    <div className="growth-workspace lab-workspace">
      <section className="growth-card growth-inputs" aria-labelledby="roi-input-title">
        <div className="growth-section-label"><span>01</span><h2 id="roi-input-title">Números da campanha</h2><span className="growth-chip">Grátis</span></div>
        <p>Comece com mídia e receita atribuída. Margem, outros custos e conversões aprofundam a leitura.</p>
        <div className="lab-toolbar"><button type="button" onClick={fillExample}>Preencher exemplo</button><button type="button" onClick={clear}>Limpar dados</button></div>
        {example && <p role="status" className="lab-example">Exemplo hipotético para demonstração. Substitua pelos números reais da sua operação.</p>}
        <form noValidate onSubmit={run} data-analytics-ignore="true">
          <div className="growth-fields lab-fields-two">{fields.slice(0, 2).map(renderField)}</div>
          <details className="growth-options">
            <summary>Aprofundar rentabilidade <span>Opcional</span></summary>
            <p>Com margem de contribuição, a ferramenta estima o resultado depois dos custos variáveis e calcula um ROAS de equilíbrio mais útil para decisão.</p>
            <div className="growth-fields lab-fields-two">{fields.slice(2).map(renderField)}</div>
          </details>
          <div className="lab-action"><button type="submit" className="growth-button">Calcular ROAS e ROI <span aria-hidden="true">↗</span></button></div>
          <p className="growth-local">Os valores ficam apenas no seu navegador e não são enviados ao Analytics.</p>
        </form>
      </section>

      <section ref={resultRef} tabIndex={-1} className="growth-card growth-result lab-result" aria-labelledby="roi-result-title">
        <div className="growth-section-label"><span>02</span><h2 id="roi-result-title">Leitura de retorno</h2></div>
        {!result ? <div className="growth-empty lab-empty"><span className="growth-eyebrow">RETORNO DA CAMPANHA</span><p className="growth-empty-value">ROAS — · ROI —</p><p>Informe investimento e receita para comparar eficiência de mídia e retorno do investimento.</p><div className="growth-formula">ROAS = receita atribuída ÷ investimento em anúncios</div><div className="growth-formula">ROI = (ganho − investimento total) ÷ investimento total × 100</div></div> : <>
          {dirty && <p role="status" className="growth-notice">Você alterou os dados. Recalcule para atualizar o resultado.</p>}
          <div className="lab-hero-metrics"><div><span>ROAS</span><strong>{decimal(result.roas, 2)}×</strong><small>{percent(result.roasPercent)} da mídia em receita atribuída</small></div><div><span>{result.contributionRoi === null ? 'ROI simples' : 'ROI estimado'}</span><strong>{percent(roiValue!)}</strong><small>{result.contributionRoi === null ? 'Antes de considerar margem e custos variáveis' : 'Usando a margem de contribuição informada'}</small></div></div>
          <div className="growth-metrics lab-metrics">
            <Metric label="Investimento total" value={money(result.totalInvestment)} />
            <Metric label="Receita atribuída" value={money(snapshot!.values.revenue)} />
            <Metric label="ROAS de equilíbrio" value={result.breakEvenRoas === null ? null : `${decimal(result.breakEvenRoas, 2)}×`} />
            <Metric label="Resultado após contribuição" value={result.contributionProfit === null ? null : money(result.contributionProfit)} />
            <Metric label="CPA de mídia" value={result.mediaCpa === null ? null : money(result.mediaCpa)} />
            <Metric label="Ticket médio" value={result.ticket === null ? null : money(result.ticket)} />
          </div>
          {result.contributionRoi === null ? <p className="growth-notice">Sem margem de contribuição, o ROI exibido é uma conta simples sobre receita e investimento. Ele não representa lucro líquido. Informe a margem para uma leitura econômica mais útil.</p> : <div className="growth-reading"><h3>O que este cenário indica</h3><p>Com margem de <strong>{decimal(snapshot!.values.margin!, 2)}%</strong>, o ROAS de equilíbrio estimado é <strong>{decimal(result.breakEvenRoas!, 2)}×</strong>. Abaixo desse nível, a contribuição informada não cobre o investimento total deste recorte.</p><p>ROAS mede eficiência da mídia; ROI amplia a análise para o investimento considerado. Nenhum dos dois, isoladamente, explica qualidade do lead, retenção, capacidade comercial ou atribuição.</p></div>}
        </>}
      </section>
    </div>

    {result && <section className="growth-lead growth-card lab-lead" aria-labelledby="roi-lead-title"><p className="growth-eyebrow">03 / PRÓXIMO PASSO</p><h2 id="roi-lead-title">O retorno fecha a conta. Agora precisa sustentar escala.</h2><p>A Cout Solutions pode revisar mídia, mensuração, margem, CAC e funil para entender se a operação está pronta para ampliar investimento sem perder eficiência.</p>{leadOpen ? <LeadForm tool="roi-roas" /> : <button className="growth-button" onClick={() => { setLeadOpen(true); trackTool('tool_lead_open', 'roi-roas'); }}>Quero revisar minha performance <span aria-hidden="true">↗</span></button>}</section>}

    <section className="growth-guide lab-guide"><div className="growth-guide-title"><p className="growth-eyebrow">GUIA DE ROAS E ROI</p><h2>Como calcular ROAS e interpretar o retorno da mídia paga.</h2><nav aria-label="Conteúdo do guia de ROAS e ROI"><a href="#o-que-e-roas">O que é ROAS</a><a href="#roas-equilibrio">ROAS de equilíbrio</a><a href="#o-que-e-roi">O que é ROI</a><a href="#roi-vs-roas">ROAS x ROI</a><a href="#faq-roi-roas">Perguntas frequentes</a></nav></div><div className="growth-guide-content">
      <article id="o-que-e-roas"><h2>O que é ROAS e como calcular?</h2><p>ROAS é o retorno sobre o investimento em anúncios. Ele compara a receita atribuída à mídia com o valor investido diretamente em anúncios. Um ROAS de 4× significa que cada R$ 1 investido em mídia gerou R$ 4 de receita atribuída segundo a regra de mensuração utilizada.</p><div className="growth-formula">ROAS = receita atribuída aos anúncios ÷ investimento em anúncios</div><p>ROAS mede eficiência de mídia, não lucro. Custos do produto, impostos, operação, agência e equipe podem mudar completamente a rentabilidade de uma campanha.</p></article>
      <article id="roas-equilibrio"><h2>Como calcular o ROAS de equilíbrio?</h2><p>O ROAS de equilíbrio estima o nível de receita necessário para que a margem de contribuição cubra o investimento considerado. Ele também é conhecido no mercado como break even ROAS. Nesta ferramenta, outros custos diretos de campanha também entram no ponto de equilíbrio quando são informados.</p><div className="growth-formula">ROAS de equilíbrio = investimento total ÷ (investimento em anúncios × margem de contribuição)</div><p>O resultado é uma referência matemática, não uma recomendação automática de escala. Atribuição, sazonalidade, mix de produto, recorrência e ciclo comercial também precisam entrar na decisão.</p></article>
      <article id="o-que-e-roi"><h2>O que é ROI em marketing?</h2><p>ROI, retorno sobre investimento, compara o ganho econômico com o investimento necessário para obtê-lo. Em marketing, o cálculo precisa deixar claro quais custos foram incluídos e se a receita foi ajustada pela margem de contribuição. Sem essa definição, duas empresas podem chamar contas diferentes de ROI.</p><div className="growth-formula">ROI estimado = [(receita × margem) − investimento total] ÷ investimento total × 100</div></article>
      <article id="roi-vs-roas"><h2>Qual é a diferença entre ROAS e ROI?</h2><p>ROAS responde quanto de receita retornou para cada real de mídia. ROI responde quanto o investimento gerou de retorno depois dos custos definidos no cálculo. Por isso, uma campanha pode apresentar ROAS alto e ainda assim ter rentabilidade insuficiente quando a margem é baixa ou os custos adicionais são relevantes.</p><p>Para conectar retorno ao custo de conquistar clientes, use também a <a href="/ferramentas/calculadora-cac">Calculadora de CAC</a>. Para entender o volume necessário de vendas e leads, use a <a href="/ferramentas/calculadora-funil-de-vendas">Calculadora de Funil de Vendas</a>.</p></article>
      <article id="faq-roi-roas"><h2>Perguntas frequentes sobre ROAS e ROI</h2>{roiRoasFaqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</article>
      <aside className="growth-method"><h3>Critério da ferramenta</h3><p>Os cálculos são determinísticos e acontecem no navegador. A Cout Solutions não envia os valores da simulação ao formulário ou ao Analytics e não aplica benchmark genérico para classificar seu resultado.</p><p>Se o desafio estiver na aquisição, conheça a abordagem da Cout para <a href="/trafego-pago-em-niteroi">tráfego pago</a>.</p></aside>
    </div></section>
  </ToolShell>;
}

function Metric({ label, value }: { label: string; value: string | null }) {
  return <div className="growth-metric"><span>{label}</span><strong>{value ?? '—'}</strong></div>;
}