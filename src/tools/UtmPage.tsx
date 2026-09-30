import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Breadcrumb, ToolShell } from './ToolShell';
import { buildUtmUrl, emptyUtmInputs, normalizeUtmValue, utmChecklist, utmPresets, validateUtmInputs, type UtmField, type UtmInputs } from './utm';
import { utmFaqs } from './catalog';
import { attribution, trackTool } from './tracking';
import LeadForm from './LeadForm';

const fields: Array<{ key: UtmField; label: string; placeholder: string; required?: boolean; help: string }> = [
  { key: 'destination', label: 'URL de destino', placeholder: 'https://www.seusite.com.br/pagina', required: true, help: 'Página final que receberá o tráfego. Use a URL completa, incluindo https://.' },
  { key: 'source', label: 'utm_source · origem', placeholder: 'google', required: true, help: 'Identifica a origem do tráfego, como google, meta, linkedin, newsletter ou whatsapp.' },
  { key: 'medium', label: 'utm_medium · mídia', placeholder: 'cpc', required: true, help: 'Identifica o tipo de mídia ou canal, como cpc, paid_social, email ou referral.' },
  { key: 'campaign', label: 'utm_campaign · campanha', placeholder: 'black_friday_2026', required: true, help: 'Nome estável da campanha. Evite nomes genéricos e mantenha um padrão de nomenclatura.' },
  { key: 'term', label: 'utm_term · termo', placeholder: 'agencia_marketing', help: 'Parâmetro opcional para palavra-chave, segmentação ou outro identificador de termo.' },
  { key: 'content', label: 'utm_content · conteúdo', placeholder: 'criativo_video_a', help: 'Parâmetro opcional para diferenciar anúncios, criativos, CTAs ou versões de um mesmo link.' },
];

export default function UtmPage() {
  const [input, setInput] = useState<UtmInputs>({ ...emptyUtmInputs });
  const [errors, setErrors] = useState<Partial<Record<UtmField, string>>>({});
  const [normalize, setNormalize] = useState(true);
  const [generated, setGenerated] = useState('');
  const [dirty, setDirty] = useState(false);
  const [copied, setCopied] = useState(false);
  const [leadOpen, setLeadOpen] = useState(false);
  const started = useRef(false);
  const viewed = useRef(false);
  const resultRef = useRef<HTMLElement>(null);

  useEffect(() => {
    attribution();
    const view = () => { if (!viewed.current) viewed.current = trackTool('tool_view', 'utm'); };
    view();
    window.addEventListener('cout-tools-consent', view);
    return () => window.removeEventListener('cout-tools-consent', view);
  }, []);

  const update = (key: UtmField, value: string) => {
    if (!started.current) started.current = trackTool('tool_start', 'utm');
    setInput(current => ({ ...current, [key]: value }));
    setErrors(current => ({ ...current, [key]: undefined }));
    setDirty(Boolean(generated));
    setCopied(false);
  };

  const applyPreset = (preset: typeof utmPresets[number]) => {
    if (!started.current) started.current = trackTool('tool_start', 'utm');
    setInput(current => ({ ...current, source: preset.source, medium: preset.medium }));
    setErrors(current => ({ ...current, source: undefined, medium: undefined }));
    setDirty(Boolean(generated));
    setCopied(false);
    trackTool('tool_example_fill', 'utm');
  };

  const clear = () => {
    setInput({ ...emptyUtmInputs });
    setErrors({});
    setGenerated('');
    setDirty(false);
    setCopied(false);
    setLeadOpen(false);
    document.getElementById('utm-destination')?.focus();
  };

  const run = (event: FormEvent) => {
    event.preventDefault();
    if (!started.current) started.current = trackTool('tool_start', 'utm');
    const checked = validateUtmInputs(input);
    setErrors(checked.errors);
    if (!checked.valid) {
      const first = Object.keys(checked.errors)[0] as UtmField | undefined;
      if (first) document.getElementById(`utm-${first}`)?.focus();
      return;
    }
    const url = buildUtmUrl(input, normalize);
    if (!url) return;
    setGenerated(url);
    setDirty(false);
    setCopied(false);
    setLeadOpen(false);
    trackTool('tool_calculate', 'utm');
    window.setTimeout(() => {
      resultRef.current?.focus({ preventScroll: true });
      if (window.innerWidth < 820) resultRef.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      trackTool('tool_result_view', 'utm');
    }, 0);
  };

  const copy = async () => {
    if (!generated) return;
    try {
      await navigator.clipboard.writeText(generated);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = generated;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
      setCopied(true);
    }
  };

  const checklist = utmChecklist(input);

  const renderField = (field: typeof fields[number]) => {
    const error = errors[field.key];
    return <div key={field.key} className={`lab-field ${error ? 'has-error' : ''}`}>
      <div className="lab-label-row"><label htmlFor={`utm-${field.key}`}>{field.label}{field.required && <span className="growth-required"> *</span>}</label><span className="lab-help" title={field.help} aria-label={field.help}>?</span></div>
      <input id={`utm-${field.key}`} name={field.key} type="text" autoComplete="off" spellCheck={false} maxLength={500} required={field.required} placeholder={field.placeholder} value={input[field.key]} aria-invalid={Boolean(error)} aria-describedby={error ? `utm-${field.key}-error` : undefined} onChange={event => update(field.key, event.target.value)} />
      {error && <span id={`utm-${field.key}-error`} className="growth-field-error">{error}</span>}
    </div>;
  };

  return <ToolShell toolId="utm">
    <Breadcrumb toolId="utm" />
    <header className="growth-intro lab-intro">
      <p className="growth-eyebrow">COUT GROWTH LAB <span>04 / MENSURAÇÃO</span></p>
      <h1>Gerador de UTM<span>Crie links UTM rastreáveis para GA4, Google Ads, Meta Ads, WhatsApp e campanhas digitais.</span></h1>
      <p>Use este gerador de link UTM para criar URLs rastreáveis e padronizadas para Google Analytics 4, mídia paga, e-mail, WhatsApp e redes sociais. A URL é montada no navegador e não é enviada para a Cout Solutions.</p>
    </header>

    <div className="growth-workspace lab-workspace">
      <section className="growth-card growth-inputs" aria-labelledby="utm-input-title">
        <div className="growth-section-label"><span>01</span><h2 id="utm-input-title">Monte sua URL</h2><span className="growth-chip">Grátis</span></div>
        <p>Use nomes consistentes para que origem, mídia e campanha permaneçam comparáveis no GA4.</p>
        <div className="utm-presets" aria-label="Presets de UTM">{utmPresets.map(preset => <button type="button" key={preset.id} onClick={() => applyPreset(preset)}>{preset.label}</button>)}</div>
        <form noValidate onSubmit={run} data-analytics-ignore="true">
          <div className="growth-fields lab-fields-one">{fields.slice(0, 1).map(renderField)}</div>
          <div className="growth-fields lab-fields-two utm-fields">{fields.slice(1).map(renderField)}</div>
          <label className="utm-normalize"><input type="checkbox" checked={normalize} onChange={event => { if (!started.current) started.current = trackTool('tool_start', 'utm'); setNormalize(event.target.checked); setDirty(Boolean(generated)); setCopied(false); }} /><span><strong>Padronizar UTMs</strong><small>Converte para minúsculas, remove acentos, substitui espaços e mantém uma nomenclatura mais consistente.</small></span></label>
          <div className="lab-action-row"><button type="button" className="lab-secondary-button" onClick={clear}>Limpar</button><button type="submit" className="growth-button">Gerar URL com UTM <span aria-hidden="true">↗</span></button></div>
          <p className="growth-local">A URL e os parâmetros ficam apenas neste navegador.</p>
        </form>
      </section>

      <section ref={resultRef} tabIndex={-1} className="growth-card growth-result lab-result" aria-labelledby="utm-result-title">
        <div className="growth-section-label"><span>02</span><h2 id="utm-result-title">Link rastreado</h2></div>
        {!generated ? <div className="growth-empty lab-empty"><span className="growth-eyebrow">PADRÃO DE CAMPANHA</span><p className="growth-empty-value">source · medium · campaign</p><p>Preencha a URL e os três parâmetros essenciais para gerar seu link.</p><div className="growth-formula">?utm_source=...&utm_medium=...&utm_campaign=...</div><p className="growth-muted">utm_term e utm_content são opcionais e ajudam a detalhar segmentações, criativos ou variações.</p></div> : <>
          {dirty && <p role="status" className="growth-notice">Você alterou os campos. Gere novamente para atualizar a URL.</p>}
          <div className="utm-output"><span>URL final</span><code>{generated}</code><button type="button" className="growth-button" onClick={copy}>{copied ? 'Copiado' : 'Copiar URL'} <span aria-hidden="true">{copied ? '✓' : '↗'}</span></button></div>
          <div className="utm-checklist" aria-label="Checklist de consistência"><h3>Checklist de consistência</h3><div className={checklist.requiredFilled ? 'is-ok' : ''}><span>{checklist.requiredFilled ? '✓' : '—'}</span><p><strong>Parâmetros essenciais</strong><small>Origem, mídia e campanha preenchidos.</small></p></div><div className={normalize || checklist.normalized ? 'is-ok' : ''}><span>{normalize || checklist.normalized ? '✓' : '—'}</span><p><strong>Nomenclatura consistente</strong><small>{normalize ? 'A padronização automática está ativa.' : 'Revise maiúsculas, acentos e espaços para manter consistência.'}</small></p></div><div className={checklist.descriptiveCampaign ? 'is-ok' : ''}><span>{checklist.descriptiveCampaign ? '✓' : '—'}</span><p><strong>Campanha identificável</strong><small>Use um nome que permita reconhecer iniciativa, período ou objetivo depois.</small></p></div></div>
          <div className="growth-reading"><h3>Como o link será lido</h3><p><strong>Origem:</strong> {normalize ? normalizeUtmValue(input.source) : input.source.trim()} · <strong>Mídia:</strong> {normalize ? normalizeUtmValue(input.medium) : input.medium.trim()} · <strong>Campanha:</strong> {normalize ? normalizeUtmValue(input.campaign) : input.campaign.trim()}.</p><p>O gerador preserva parâmetros já existentes na URL e atualiza as UTMs informadas. O Google Analytics só conseguirá atribuir corretamente se o link for usado de forma consistente nos canais.</p></div>
        </>}
      </section>
    </div>

    {generated && <section className="growth-lead growth-card lab-lead" aria-labelledby="utm-lead-title"><p className="growth-eyebrow">03 / PRÓXIMO PASSO</p><h2 id="utm-lead-title">O link está rastreado. Agora a mensuração precisa fechar a jornada.</h2><p>A Cout Solutions pode revisar UTMs, GA4, GTM, mídia e conversões para reduzir pontos cegos entre clique, lead e receita.</p>{leadOpen ? <LeadForm tool="utm" /> : <button className="growth-button" onClick={() => { setLeadOpen(true); trackTool('tool_lead_open', 'utm'); }}>Quero revisar minha mensuração <span aria-hidden="true">↗</span></button>}</section>}

    <section className="growth-guide lab-guide"><div className="growth-guide-title"><p className="growth-eyebrow">GUIA DE UTM</p><h2>Como criar links UTM rastreáveis sem fragmentar a mensuração.</h2><nav aria-label="Conteúdo do guia de UTM"><a href="#o-que-e-utm">O que é UTM</a><a href="#criar-link-utm">Criar link UTM</a><a href="#parametros-utm">Parâmetros UTM</a><a href="#utm-ga4">UTM no GA4</a><a href="#gerador-link-utm">UTM para campanhas</a><a href="#padrao-utm">Padrão de nomenclatura</a><a href="#faq-utm">Perguntas frequentes</a></nav></div><div className="growth-guide-content">
      <article id="o-que-e-utm"><h2>O que é UTM?</h2><p>UTM é um conjunto de parâmetros acrescentados ao final de uma URL para identificar de onde veio uma visita e qual campanha levou o usuário até a página. Esses parâmetros ajudam ferramentas de analytics a organizar aquisição por origem, mídia, campanha, termo e conteúdo.</p><p>O link continua apontando para a mesma página. A diferença está nos parâmetros de rastreamento anexados à URL.</p></article>
      <article id="criar-link-utm"><h2>Como criar um link UTM rastreável?</h2><p>Informe a URL de destino e preencha pelo menos <strong>utm_source</strong>, <strong>utm_medium</strong> e <strong>utm_campaign</strong>. O gerador de link UTM monta a URL final automaticamente para que você possa copiar e usar o endereço em campanhas.</p><p>Se a intenção é criar UTM para Google Ads, Meta Ads, e-mail, WhatsApp ou redes sociais, mantenha uma convenção estável entre campanhas. Isso facilita comparar aquisição no GA4 e evita que a mesma origem apareça com nomes diferentes.</p></article>
      <article id="parametros-utm"><h2>Quais são os parâmetros UTM?</h2><p><strong>utm_source</strong> identifica a origem, como google, meta ou newsletter. <strong>utm_medium</strong> descreve o tipo de mídia, como cpc, paid_social ou email. <strong>utm_campaign</strong> identifica a campanha. <strong>utm_term</strong> e <strong>utm_content</strong> são opcionais e podem detalhar palavra-chave, público, criativo, CTA ou variação.</p><p><strong>utm_id</strong> pode ser usado como identificador de campanha em estruturas que adotam esse parâmetro. Esta versão do gerador não cria um campo específico de utm_id, mas preserva outros parâmetros já existentes na URL de destino.</p><div className="growth-formula">URL + utm_source + utm_medium + utm_campaign + parâmetros opcionais</div></article>
      <article id="utm-ga4"><h2>Como usar UTM no Google Analytics 4?</h2><p>Quando o usuário acessa uma URL com UTMs, o GA4 pode usar esses parâmetros na atribuição e nos relatórios de aquisição. Para a análise ser confiável, a equipe precisa aplicar a mesma convenção ao longo do tempo. Misturar “facebook”, “meta”, “fb” e “Facebook” como origens diferentes fragmenta a leitura.</p><p>UTMs não substituem configuração de eventos, consentimento, pixels, tags ou integração com CRM. Elas identificam o tráfego; a mensuração da conversão precisa continuar até o resultado de negócio.</p></article>
      <article id="gerador-link-utm"><h2>Gerador de link UTM para GA4, Google Ads e Meta Ads</h2><p>Esta ferramenta funciona como um gerador de URL UTM para campanhas de mídia paga e canais próprios. Os presets aceleram o preenchimento de origem e mídia, enquanto o nome da campanha permanece sob controle da sua convenção.</p><p>No Google Ads, avalie a convivência com auto-tagging e os requisitos da sua mensuração antes de aplicar UTMs manuais. No Meta Ads, WhatsApp, e-mail e redes sociais, use parâmetros consistentes para separar corretamente origem, mídia e campanha nos relatórios.</p></article>
      <article id="padrao-utm"><h2>Como criar um padrão de nomenclatura UTM?</h2><p>Escolha um vocabulário pequeno e previsível. Defina previamente como sua empresa nomeia fontes, mídias, campanhas, criativos e períodos. Evite espaços, acentos, variações de maiúsculas e nomes que só fazem sentido para quem criou a campanha.</p><p>Os presets desta ferramenta preenchem apenas origem e mídia. O nome da campanha deve refletir sua própria convenção. Para comparar retorno financeiro depois, use a <a href="/ferramentas/calculadora-roi-roas">Calculadora de ROAS e ROI</a>; para conectar aquisição a clientes, use a <a href="/ferramentas/calculadora-cac">Calculadora de CAC</a>.</p></article>
      <article id="faq-utm"><h2>Perguntas frequentes sobre UTM</h2>{utmFaqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</article>
      <aside className="growth-method"><h3>Privacidade e funcionamento</h3><p>A URL é processada localmente no navegador. A Cout Solutions não recebe a URL gerada, os nomes de campanha ou os parâmetros digitados. Eventos de uso da ferramenta não incluem esses valores.</p><p>Para uma estrutura completa de aquisição e mensuração, conheça a abordagem da Cout para <a href="/trafego-pago-em-niteroi">tráfego pago</a>.</p></aside>
    </div></section>
  </ToolShell>;
}
