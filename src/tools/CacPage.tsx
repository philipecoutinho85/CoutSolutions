import { useEffect, useRef, useState, type FormEvent } from 'react';
import { calculate, emptyInputs, fields, money, number, parseValue, percent, project, validateInputs, type Field, type Inputs, type Values } from './cac';
import { Breadcrumb, ToolShell } from './ToolShell';
import { faqs } from './catalog';
import { attribution, trackTool } from './tracking';
import LeadForm from './LeadForm';

export default function CacPage() {
  const [input, setInput] = useState<Inputs>({ ...emptyInputs });
  const [period, setPeriod] = useState('Mês');
  const [snapshot, setSnapshot] = useState<{ values: Values; period: string } | null>(null);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [dirty, setDirty] = useState(false);
  const [goal, setGoal] = useState('');
  const [projection, setProjection] = useState<ReturnType<typeof project>>(null);
  const [goalError, setGoalError] = useState('');
  const [leadOpen, setLeadOpen] = useState(false);
  const [resultRevision, setResultRevision] = useState(0);
  const started = useRef(false);
  const viewed = useRef(false);
  const resultRef = useRef<HTMLElement>(null);
  const reportedRevision = useRef(0);
  useEffect(() => {
    attribution();
    const view = () => { if (!viewed.current) viewed.current = trackTool('tool_view'); };
    view(); window.addEventListener('cout-tools-consent', view);
    return () => window.removeEventListener('cout-tools-consent', view);
  }, []);
  useEffect(() => {
    if (!resultRevision || !resultRef.current) return;
    resultRef.current.focus({ preventScroll: true });
    if (window.innerWidth < 800) resultRef.current.scrollIntoView({ behavior: 'auto', block: 'start' });
    const report = () => { if (reportedRevision.current !== resultRevision && trackTool('tool_result_view')) reportedRevision.current = resultRevision; };
    if (!('IntersectionObserver' in window)) { report(); return; }
    const observer = new IntersectionObserver(entries => { if (entries.some(e => e.isIntersecting)) report(); }, { threshold: 0.1 });
    observer.observe(resultRef.current);
    return () => observer.disconnect();
  }, [resultRevision]);
  const start = () => { if (!started.current) started.current = trackTool('tool_start'); };
  const update = (key: Field, value: string) => { start(); setInput(current => ({ ...current, [key]: value })); setDirty(Boolean(snapshot)); setProjection(null); };
  const run = (event: FormEvent) => {
    event.preventDefault(); start();
    const checked = validateInputs(input); setErrors(checked.errors);
    if (!checked.valid) {
      const key = Object.keys(checked.errors)[0];
      const field = document.getElementById('cac-' + key);
      field?.closest('details')?.setAttribute('open', ''); field?.focus(); return;
    }
    setSnapshot({ values: checked.values, period }); setDirty(false); setProjection(null); setGoalError('');
    trackTool('tool_calculate'); setResultRevision(n => n + 1);
  };
  const simulate = (event: FormEvent) => {
    event.preventDefault();
    const value = parseValue(goal, 'count');
    const next = snapshot && value !== null && !dirty ? project(snapshot.values, value) : null;
    setProjection(next); setGoalError(next ? '' : 'Informe uma meta inteira maior que zero e recalcule os dados, com pelo menos um cliente e um funil consistente.');
    if (next) trackTool('tool_goal_simulation');
  };
  const r = snapshot ? calculate(snapshot.values) : null;
  const renderField = ([key, label, kind, required]: typeof fields[number]) => <label key={key} className={errors[key] ? 'has-error' : ''} htmlFor={'cac-' + key}><span>{label}{kind === 'money' && ' (R$)'}{required && <span className="growth-required"> *</span>}</span><input id={'cac-' + key} name={key} type="text" inputMode={kind === 'count' ? 'numeric' : 'decimal'} required={required} autoComplete="off" spellCheck={false} maxLength={24} placeholder={kind === 'money' ? '0,00' : '0'} value={input[key]} aria-invalid={Boolean(errors[key])} aria-describedby={errors[key] ? key + '-error' : undefined} onChange={event => update(key, event.target.value)} />{errors[key] && <span id={key + '-error'} className="growth-field-error">{errors[key]}</span>}</label>;
  return <ToolShell isCac><Breadcrumb isCac /><header className="growth-intro"><p className="growth-eyebrow">COUT GROWTH CALCULATOR <span>01 / AQUISIÇÃO</span></p><h1>Calculadora de CAC<span>Entenda o custo de conquistar clientes.</span></h1><p>Conecte marketing e vendas, leia seu funil e simule a próxima meta. Com seus dados, sem cadastro para calcular.</p></header>
    <div className="growth-workspace"><section className="growth-card growth-inputs" aria-labelledby="input-title"><div className="growth-section-label"><span>01</span><h2 id="input-title">Seus números</h2><span className="growth-chip">Cálculo gratuito</span></div><p>Use custos e novos clientes do mesmo período. Campos com * são obrigatórios.</p>
      <form noValidate onSubmit={run} data-analytics-ignore="true"><label className="growth-period">Período<select value={period} onChange={event => { start(); setPeriod(event.target.value); setDirty(Boolean(snapshot)); setProjection(null); }}><option>Mês</option><option>Trimestre</option><option>Semestre</option><option>Ano</option><option>Período personalizado</option></select></label><div className="growth-fields growth-core">{fields.slice(0, 3).map(renderField)}</div><p className="growth-hint">Marketing inclui mídia, equipe, agência e ferramentas de aquisição. Vendas inclui equipe comercial, ferramentas e comissões. Não duplique custos.</p><details className="growth-options"><summary>Aprofundar diagnóstico <span>Opcional</span></summary><p>Informe etapas da mesma jornada. Se misturar canais ou coortes, a comparação pode não representar a conversão real.</p><div className="growth-fields">{fields.slice(3).map(renderField)}</div><p className="growth-hint">A receita informada prevalece sobre ticket × clientes. A margem deve descontar os custos variáveis, antes de marketing e vendas. Para ROAS, preencha mídia e receita atribuída.</p></details><button type="submit" className="growth-button growth-calculate">Calcular e ver diagnóstico <span aria-hidden="true">↗</span></button><p className="growth-local">Seus números ficam apenas neste navegador.</p><noscript><p>Ative o JavaScript para calcular. A fórmula e o guia abaixo continuam disponíveis.</p></noscript></form>
    </section>
    <section ref={resultRef} tabIndex={-1} className="growth-card growth-result" aria-labelledby="result-title"><div className="growth-section-label"><span>02</span><h2 id="result-title">Diagnóstico de aquisição</h2></div>{!r ? <div className="growth-empty"><span className="growth-eyebrow">CUSTO DE AQUISIÇÃO POR CLIENTE</span><p className="growth-empty-value">R$ —</p><p>Preencha marketing, vendas e novos clientes para ver seu CAC.</p><div className="growth-formula">CAC = (marketing + vendas) ÷ novos clientes</div><ol className="growth-journey"><li>Aquisição</li><li>Conversão</li><li>Comercial</li><li>Receita</li></ol><p className="growth-muted">O custo final é a soma de uma jornada. Os dados adicionais ajudam a enxergar cada etapa.</p></div> : <>
      {dirty && <p role="status" className="growth-notice">Você alterou os dados. Recalcule para atualizar este diagnóstico e simular metas.</p>}
      <div className="growth-cac"><span>CAC estimado · {snapshot!.period}</span><strong data-testid="cac-result">{r.cac === null ? 'Indefinido' : money(r.cac)}</strong><p>{r.cac === null ? 'Sem novos clientes, não é possível dividir o investimento. O CAC não é zero.' : 'Investimento médio informado para conquistar cada novo cliente.'}</p></div>
      <div className="growth-formula">({money(snapshot!.values.marketing!)} + {money(snapshot!.values.sales!)}) ÷ {number(r.customers)} clientes</div>
      <div className="growth-stat-row"><div><span>Investimento total</span><strong>{money(r.total)}</strong></div><div><span>Novos clientes</span><strong>{number(r.customers)}</strong></div></div>
      {r.warnings.map(warning => <p className="growth-notice" key={warning}>{warning}</p>)}
      <div className="growth-metrics">
        <Metric label="CPL de marketing" value={r.cpl === null ? null : money(r.cpl)} formula="Marketing ÷ leads" />
        <Metric label="Visitante → lead" value={r.visitorLead === null ? null : percent(r.visitorLead)} formula="Leads ÷ visitantes × 100" />
        <Metric label="Lead → cliente" value={r.leadCustomer === null ? null : percent(r.leadCustomer)} formula="Clientes ÷ leads × 100" />
        <Metric label="Oportunidade → cliente" value={r.opportunityCustomer === null ? null : percent(r.opportunityCustomer)} formula="Clientes ÷ oportunidades × 100" />
        <Metric label="ROAS" value={r.roas === null ? null : number(r.roas) + '×'} formula="Receita atribuída à mídia ÷ investimento em mídia" />
        <Metric label="ROI estimado de aquisição" value={r.roi === null ? null : percent(r.roi)} formula="[(receita × margem) − marketing − vendas] ÷ (marketing + vendas) × 100" />
      </div><p className="growth-muted">— indica dados insuficientes ou divisor zero. CPL considera todo o marketing informado. ROI não é lucro líquido; não inclui custos fora do escopo indicado. {r.revenueEstimated && 'Receita estimada usando ticket × novos clientes.'}</p>
      <div className="growth-reading"><h3>O que seus dados permitem ler</h3>{r.leadsPerCustomer !== null && r.leadsPerCustomer > 0 && r.coherentFunnel && <p>Com os números informados, aproximadamente <strong>{number(r.leadsPerCustomer)} leads</strong> são necessários para conquistar um cliente.</p>}<p>O CAC isolado não indica se a aquisição é sustentável. Compare-o com a margem gerada pelo cliente, a retenção e o tempo necessário para recuperar o investimento.</p>{r.contribution !== null && <p>A contribuição {r.revenueEstimated ? 'estimada' : 'calculada'} antes da aquisição é de <strong>{money(r.contribution)}</strong>. Após marketing e vendas, o saldo neste recorte é <strong>{money(r.contribution - r.total)}</strong>. Vale investigar custos omitidos e a janela de receita antes de tomar decisões.</p>}<p>Para localizar onde o crescimento está vazando, confronte qualidade do tráfego, experiência do site, qualificação dos leads, oferta e acompanhamento comercial. Estes números descrevem o funil; não provam sozinhos a causa de uma perda.</p></div>
    </>}</section></div>
    {r && <section className="growth-simulation growth-card" aria-labelledby="simulation-title"><div><p className="growth-eyebrow">03 / PLANEJAMENTO</p><h2 id="simulation-title">E se sua meta fosse maior?</h2><p>Mantidas as taxas e o custo médio atuais, estime o volume necessário no mesmo período.</p></div><form onSubmit={simulate} noValidate data-analytics-ignore="true"><label htmlFor="cac-goal">Meta total de novos clientes<input id="cac-goal" inputMode="numeric" type="text" maxLength={16} value={goal} onChange={event => { setGoal(event.target.value); setProjection(null); }} placeholder="Ex.: 50" /></label><button className="growth-button" disabled={dirty || r.cac === null || !r.coherentFunnel}>Simular meta</button></form>{goalError && <p className="growth-error" role="alert">{goalError}</p>}{r.cac === null && <p className="growth-notice">A simulação exige pelo menos um novo cliente no período de referência.</p>}{!r.coherentFunnel && <p className="growth-notice">Revise as etapas do funil antes de projetar uma meta.</p>}{projection && <div className="growth-projection" role="status"><Metric label="Visitantes necessários" value={projection.visitors === null ? null : number(projection.visitors)} /><Metric label="Leads necessários" value={projection.leads === null ? null : number(projection.leads)} /><Metric label="Oportunidades necessárias" value={projection.opportunities === null ? null : number(projection.opportunities)} /><Metric label="Investimento aproximado" value={money(projection.investment)} /><p>Fórmula: volume atual × (meta ÷ clientes atuais). Pessoas são arredondadas para cima. Investimento = CAC × meta total; não é apenas o orçamento adicional. Etapas não informadas ficam sem projeção.</p></div>}<p className="growth-muted growth-projection-disclaimer">Projeção matemática, não garantia de resultado. A escala pode alterar custos, taxas e capacidade de atendimento.</p></section>}
    {r && <section className="growth-lead growth-card" aria-labelledby="lead-title"><p className="growth-eyebrow">04 / PRÓXIMO PASSO</p><h2 id="lead-title">Receba seu diagnóstico completo de aquisição</h2><p>A Cout conecta aquisição, conversão, comercial e receita para investigar o que limita o crescimento do seu negócio. Solicite uma análise contextualizada com a equipe.</p>{leadOpen ? <LeadForm /> : <button className="growth-button" onClick={() => { setLeadOpen(true); trackTool('tool_lead_open'); }}>Quero aprofundar a análise <span aria-hidden="true">↗</span></button>}</section>}
    <Guide />
  </ToolShell>;
}
function Metric({ label, value, formula }: { label: string; value: string | null; formula?: string }) { return <div className="growth-metric"><span>{label}</span><strong>{value ?? '—'}</strong>{formula && <small>{formula}</small>}</div>; }
function Guide() {
  return <section className="growth-guide"><div className="growth-guide-title"><p className="growth-eyebrow">GUIA DE LEITURA</p><h2>O número é o começo.<br />A interpretação vem depois.</h2><nav aria-label="Conteúdo do guia"><a href="#o-que-e-cac">O que é CAC</a><a href="#formula-cac">Fórmula e custos</a><a href="#metricas-aquisicao">CAC, CPL, ROI e ROAS</a><a href="#reduzir-cac">Como reduzir o CAC</a><a href="#perguntas-cac">Perguntas frequentes</a></nav></div><div className="growth-guide-content">
    <article id="o-que-e-cac"><h2>O que é CAC?</h2><p>O custo de aquisição de cliente mostra quanto a empresa investe, em média, para conquistar um novo cliente. Ele conecta o trabalho de marketing ao esforço comercial. Contar apenas o anúncio pode esconder uma parte relevante do custo por cliente.</p><p>O CAC de marketing e vendas deve usar um recorte consistente: o mesmo período, os mesmos canais e clientes novos, sem misturar recompra. Em ciclos longos, compare também grupos de clientes adquiridos pela mesma campanha ou período.</p></article>
    <article id="formula-cac"><h2>Fórmula do CAC: como calcular</h2><div className="growth-formula">CAC = (investimento em marketing + investimento em vendas) ÷ novos clientes</div><p>Exemplo hipotético: R$ 6.000 em marketing, R$ 4.000 em vendas e 20 novos clientes resultam em CAC de R$ 500. O exemplo explica a conta; não é resultado da Cout nem referência de mercado.</p><h3>O que entra no cálculo</h3><p>Considere mídia paga, agência, produção de conteúdo, salários e encargos das equipes de aquisição, ferramentas, prospecção e comissões. Rateie despesas compartilhadas por um critério documentado. Separe retenção e atendimento pós-venda quando o objetivo for medir aquisição.</p><p>Inclua o gasto com anúncios no total de marketing uma única vez. O campo de mídia desta calculadora apenas detalha essa parcela para calcular ROAS; ele não soma novamente ao CAC.</p></article>
    <article id="metricas-aquisicao"><h2>CAC × CPL × ROI × ROAS</h2><div className="growth-table-wrap"><table><caption>Métricas com objetivos diferentes</caption><thead><tr><th>Métrica</th><th>O que responde</th><th>Fórmula usada</th></tr></thead><tbody><tr><th>CAC</th><td>Quanto custa conquistar um cliente?</td><td>(Marketing + vendas) ÷ novos clientes</td></tr><tr><th>CPL</th><td>Quanto marketing custa por lead?</td><td>Marketing ÷ leads</td></tr><tr><th>ROAS</th><td>Quanto de receita foi atribuído à mídia?</td><td>Receita atribuída ÷ gasto com anúncios</td></tr><tr><th>ROI de aquisição</th><td>A contribuição cobre o investimento de aquisição?</td><td>[(Receita × margem) − aquisição] ÷ aquisição × 100</td></tr></tbody></table></div><p>Um CPL menor não assegura um CAC menor: leads que não avançam podem exigir mais esforço comercial. ROAS considera receita, não lucro. Na <a href="https://support.google.com/google-ads/answer/6268637?hl=pt-BR" target="_blank" rel="noreferrer">definição do Google Ads</a>, a relação é entre valor de conversão e gasto com anúncios; aqui usamos especificamente receita atribuída à mídia.</p><p>O ROI apresentado é uma estimativa do recorte de aquisição, com margem antes de marketing e vendas. Não representa o retorno total da empresa. Sem margem ou sem receita, a ferramenta não estima esse indicador.</p></article>
    <article><h2>Como interpretar o CAC sem um benchmark genérico</h2><p>Compare períodos equivalentes e mantenha o critério de custos. Mudanças de mix de produtos, sazonalidade e ciclo de vendas podem explicar variações. A margem e a receita por cliente ajudam a discutir sustentabilidade; a retenção e o prazo de recebimento ajudam a entender recuperação do investimento.</p><p>As taxas visitante → lead, lead → cliente e oportunidade → cliente revelam proporções observadas, não causas. Se os dados vierem de populações diferentes, primeiro corrija a mensuração. Veja nos <a href="/insights">Insights da Cout</a> conteúdos sobre acompanhamento de oportunidades e qualificação.</p></article>
    <article id="reduzir-cac"><h2>Como reduzir o CAC: investigue a jornada</h2><ol><li><strong>Aquisição:</strong> revise intenção de busca, públicos, anúncios e fontes. A gestão de <a href="/servicos/trafego-pago">tráfego pago</a> e a estratégia de <a href="/servicos/seo">SEO</a> precisam ser avaliadas pelos clientes gerados, além das visitas.</li><li><strong>Conversão:</strong> verifique se oferta, velocidade, formulário e experiência mobile ajudam o visitante a avançar. A <a href="/servicos/criacao-de-sites">estrutura do site e das landing pages</a> faz parte dessa análise.</li><li><strong>Comercial:</strong> acompanhe tempo de resposta, critérios de qualificação, motivos de perda e continuidade do atendimento. Mais leads não resolvem uma operação sem capacidade de acompanhamento.</li><li><strong>Receita e mensuração:</strong> conecte origem, cliente e receita no CRM. Valide margem e atribuição antes de ampliar verba. Conheça a abordagem integrada da <a href="/agencia-de-marketing-em-niteroi">Cout Solutions</a>.</li></ol><p>Reduzir gastos pode diminuir o CAC e também limitar crescimento. A decisão pede equilíbrio entre custo, volume, qualidade dos clientes e capacidade de entrega.</p></article>
    <section id="perguntas-cac" className="growth-faq"><h2>Perguntas frequentes sobre CAC</h2>{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section>
  </div></section>;
}
