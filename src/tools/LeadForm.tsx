import JourneyConsent from '../components/JourneyConsent';
import { leadAttribution, updateJourneyLink } from '../lib/journey';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { trackTool } from './tracking';
import { getToolMeta, type ToolId } from './catalog';

const toolContext: Record<ToolId, { serviceInterest: string; message: string }> = {
  cac: {
    serviceInterest: 'Growth/Performance',
    message: 'Solicitação de diagnóstico completo de aquisição pela Calculadora CAC. Os números do cálculo não são enviados; alinhar contexto e dados necessários no atendimento.',
  },
  funnel: {
    serviceInterest: 'Growth/Performance',
    message: 'Solicitação de análise do funil de vendas pela Calculadora de Funil. Os números da simulação não são enviados; alinhar contexto, etapas e dados necessários no atendimento.',
  },
  'roi-roas': {
    serviceInterest: 'Growth/Performance',
    message: 'Solicitação de análise de performance pela Calculadora de ROI e ROAS. Os números da simulação não são enviados; alinhar mídia, atribuição, margem, CAC e contexto no atendimento.',
  },
  utm: {
    serviceInterest: 'Analytics/Tracking',
    message: 'Solicitação de revisão de mensuração pelo Gerador de UTM. A URL e os parâmetros gerados não são enviados; alinhar GA4, GTM, UTMs, mídia e conversões no atendimento.',
  },
  'inside-sales': {
    serviceInterest: 'Vendas/Inside Sales',
    message: 'Solicitação de revisão do processo comercial pelo Inside Sales Simulator. As respostas, conversas e scores do treino não são enviados; alinhar qualificação, CRM, cadência, passagem SDR → closer e critérios de avanço no atendimento.',
  },
};

type LeadFormProps = {
  tool?: ToolId;
  accessMode?: boolean;
  onSuccess?: () => void;
};

type AccessFields = {
  name: string;
  email: string;
  phone: string;
};

const onlyDigits = (value: string) => value.replace(/\D/g, '');

function formatBrazilWhatsApp(value: string) {
  const digits = onlyDigits(value).slice(0, 11);
  if (!digits) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 7) return `(${digits.slice(0, 2)})${digits.slice(2)}`;
  return `(${digits.slice(0, 2)})${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function isPlausibleEmail(value: string) {
  const email = value.trim().toLowerCase();
  if (email.length < 6 || email.length > 180 || /\s/.test(email)) return false;
  const parts = email.split('@');
  if (parts.length !== 2 || !parts[0] || !parts[1]) return false;
  const domainParts = parts[1].split('.');
  if (domainParts.length < 2 || domainParts.some(part => !part)) return false;
  const tld = domainParts.at(-1) ?? '';
  return tld.length >= 2 && /^[a-z0-9-]+$/i.test(parts[0].replace(/[._%+-]/g, 'a')) && /^[a-z0-9.-]+$/i.test(parts[1]);
}

export default function LeadForm({ tool = 'cac', accessMode = false, onSuccess }: LeadFormProps) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');
  const [accessFields, setAccessFields] = useState<AccessFields>({ name: '', email: '', phone: '' });
  const [consentChecked, setConsentChecked] = useState(false);
  const sending = useRef(false);
  const startedAt = useRef(Date.now());
  const firstField = useRef<HTMLInputElement>(null);
  const meta = getToolMeta(tool);
  const context = toolContext[tool];
  const compactInsideSales = tool === 'inside-sales';
  const polishedAccess = accessMode && compactInsideSales;

  const nameValid = accessFields.name.trim().length >= 2;
  const emailValid = isPlausibleEmail(accessFields.email);
  const phoneValid = onlyDigits(accessFields.phone).length === 11;

  useEffect(() => { firstField.current?.focus({ preventScroll: true }); }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    trackTool('tool_lead_submit_attempt', tool);
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get('email') ?? '');
    const phoneDigits = onlyDigits(String(data.get('phone') ?? ''));

    if (polishedAccess && !isPlausibleEmail(email)) {
      setError('Digite um e-mail válido, como nome@empresa.com.');
      setStatus('error');
      return;
    }
    if (phoneDigits.length < (polishedAccess ? 11 : 8)) {
      setError(polishedAccess ? 'Digite o WhatsApp completo com DDD, no formato (xx)xxxxx-xxxx.' : 'Confira o WhatsApp, incluindo o DDD.');
      setStatus('error');
      return;
    }
    if (!form.reportValidity()) return;

    sending.current = true;
    setStatus('sending');
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 25000);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          name: data.get('name'),
          company: compactInsideSales ? 'Não informado' : data.get('company'),
          email,
          phone: data.get('phone'),
          website: data.get('website'),
          communicationConsent: data.get('consent') === 'on',
          startedAt: startedAt.current,
          source: 'Growth Calculator',
          tool: meta.name,
          serviceInterest: context.serviceInterest,
          message: context.message,
          pagePath: meta.path,
          pageTitle: meta.name,
          ...leadAttribution(data.has('shareJourney'), data.has('shareFutureJourney')),
        }),
      });

      const result = await response.json();
      if (!response.ok || result.ok !== true) throw new Error('delivery');
      updateJourneyLink(result.journeyLinkedUntil);
      setStatus('success');
      if (typeof result.brevoSynced === 'boolean') trackTool(accessMode ? 'sign_up' : 'generate_lead', tool);
      form.reset();
      onSuccess?.();
    } catch {
      setStatus('error');
      setError('Não foi possível confirmar o envio. Seus campos foram mantidos. Tente novamente ou entre em contato pelo e-mail coutsolutions@gmail.com.');
    } finally {
      clearTimeout(timeout);
      sending.current = false;
    }
  }

  if (status === 'success') {
    return <div className="growth-success" role="status"><h3>{accessMode ? 'Acesso liberado.' : 'Solicitação recebida.'}</h3><p>{accessMode ? 'Seu treinamento está sendo iniciado.' : 'A Cout entrará em contato para entender o contexto e preparar a análise. Os números, URLs, parâmetros e respostas usados nas ferramentas continuam apenas nesta página.'}</p></div>;
  }

  return <form className={`growth-lead-form${polishedAccess ? ' is-access-mode' : ''}`} noValidate onSubmit={submit} data-analytics-ignore="true" data-lead-form="true">
    {polishedAccess ? <div className="growth-fields growth-access-fields">
      <label className={`growth-access-field${accessFields.name ? ' has-value' : ''}${nameValid ? ' is-complete' : ''}`}>
        <span className="growth-access-label">Nome <i className="growth-field-check" aria-hidden="true">✓</i></span>
        <input
          ref={firstField}
          name="name"
          autoComplete="name"
          required
          minLength={2}
          maxLength={120}
          placeholder="Seu nome"
          value={accessFields.name}
          onChange={event => { setAccessFields(current => ({ ...current, name: event.target.value })); setError(''); setStatus('idle'); }}
        />
      </label>
      <label className={`growth-access-field${accessFields.email ? ' has-value' : ''}${emailValid ? ' is-complete' : ''}${accessFields.email && !emailValid ? ' is-invalid' : ''}`}>
        <span className="growth-access-label">E-mail <i className="growth-field-check" aria-hidden="true">✓</i></span>
        <input
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          maxLength={180}
          placeholder="nome@empresa.com"
          value={accessFields.email}
          onChange={event => { setAccessFields(current => ({ ...current, email: event.target.value.trimStart() })); setError(''); setStatus('idle'); }}
        />
        {accessFields.email && !emailValid && <small className="growth-field-hint">Use um e-mail completo e válido.</small>}
      </label>
      <label className={`growth-access-field${accessFields.phone ? ' has-value' : ''}${phoneValid ? ' is-complete' : ''}${accessFields.phone && !phoneValid ? ' is-invalid' : ''}`}>
        <span className="growth-access-label">WhatsApp <i className="growth-field-check" aria-hidden="true">✓</i></span>
        <input
          name="phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          required
          maxLength={15}
          placeholder="(21)99999-9999"
          value={accessFields.phone}
          onChange={event => { setAccessFields(current => ({ ...current, phone: formatBrazilWhatsApp(event.target.value) })); setError(''); setStatus('idle'); }}
        />
        {accessFields.phone && !phoneValid && <small className="growth-field-hint">Digite DDD + 9 dígitos.</small>}
      </label>
    </div> : <div className="growth-fields">
      <label>Nome<input ref={firstField} name="name" autoComplete="name" required maxLength={120} /></label>
      {!compactInsideSales && <label>Empresa<input name="company" autoComplete="organization" required maxLength={180} /></label>}
      <label>E-mail<input name="email" type="email" autoComplete="email" required maxLength={180} /></label>
      <label>WhatsApp<input name="phone" type="tel" autoComplete="tel" required maxLength={40} placeholder="DDD + número" /></label>
    </div>}
    <div className="growth-honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    <JourneyConsent />
    <label className={`growth-check${polishedAccess && consentChecked ? ' is-checked' : ''}`}><input name="consent" type="checkbox" required checked={polishedAccess ? consentChecked : undefined} onChange={polishedAccess ? event => { setConsentChecked(event.target.checked); setError(''); setStatus('idle'); } : undefined} /><span>{accessMode && compactInsideSales ? <>Autorizo a Cout Solutions a usar meus dados para liberar o treinamento e enviar por e-mail ou WhatsApp conteúdos, resultados e comunicações relacionadas a vendas, marketing e soluções da empresa. Li a <a href="/privacy" target="_blank" rel="noreferrer">Política de Privacidade</a>.</> : <>Autorizo o contato da Cout Solutions sobre esta solicitação e li a <a href="/privacy" target="_blank" rel="noreferrer">Política de Privacidade</a>. Isso não me inscreve em uma newsletter.</>}</span></label>
    <p className="growth-muted">Enviamos apenas seus contatos e a origem da solicitação. Os valores, URLs, parâmetros e respostas usados nas ferramentas não são enviados.</p>
    {status === 'error' && <p role="alert" className="growth-error">{error}</p>}
    <button className="growth-button" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Enviando…' : accessMode ? 'Liberar treinamento' : 'Solicitar análise'}</button>
  </form>;
}
