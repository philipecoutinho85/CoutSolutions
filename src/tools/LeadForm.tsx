import { useEffect, useRef, useState, type FormEvent } from 'react';
import { attribution, trackTool } from './tracking';
import { getToolMeta, type ToolId } from './catalog';

export default function LeadForm({ tool = 'cac' }: { tool?: ToolId }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');
  const sending = useRef(false);
  const startedAt = useRef(Date.now());
  const firstField = useRef<HTMLInputElement>(null);
  const meta = getToolMeta(tool);

  useEffect(() => { firstField.current?.focus({ preventScroll: true }); }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    trackTool('tool_lead_submit_attempt', tool);
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    if (String(data.get('phone')).replace(/\D/g, '').length < 8) {
      setError('Confira o WhatsApp, incluindo o DDD.');
      setStatus('error');
      return;
    }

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
          company: data.get('company'),
          email: data.get('email'),
          phone: data.get('phone'),
          website: data.get('website'),
          communicationConsent: data.get('consent') === 'on',
          startedAt: startedAt.current,
          source: 'Growth Calculator',
          tool: meta.name,
          serviceInterest: 'Growth/Performance',
          message: tool === 'funnel'
            ? 'Solicitação de análise do funil de vendas pela Calculadora de Funil. Os números da simulação não são enviados; alinhar contexto, etapas e dados necessários no atendimento.'
            : 'Solicitação de diagnóstico completo de aquisição pela Calculadora CAC. Os números do cálculo não são enviados; alinhar contexto e dados necessários no atendimento.',
          pagePath: meta.path,
          pageTitle: meta.name,
          ...attribution(),
        }),
      });

      const result = await response.json();
      if (!response.ok || result.ok !== true) throw new Error('delivery');
      setStatus('success');
      trackTool('generate_lead', tool);
      form.reset();
    } catch {
      setStatus('error');
      setError('Não foi possível confirmar o envio. Seus campos foram mantidos. Tente novamente ou entre em contato pelo e-mail coutsolutions@gmail.com.');
    } finally {
      clearTimeout(timeout);
      sending.current = false;
    }
  }

  if (status === 'success') {
    return <div className="growth-success" role="status"><h3>Solicitação recebida.</h3><p>A Cout entrará em contato para entender o contexto e preparar a análise. Os números da sua simulação continuam apenas nesta página.</p></div>;
  }

  return <form className="growth-lead-form" noValidate onSubmit={submit} data-analytics-ignore="true" data-lead-form="true">
    <div className="growth-fields">
      <label>Nome<input ref={firstField} name="name" autoComplete="name" required maxLength={120} /></label>
      <label>Empresa<input name="company" autoComplete="organization" required maxLength={180} /></label>
      <label>E-mail<input name="email" type="email" autoComplete="email" required maxLength={180} /></label>
      <label>WhatsApp<input name="phone" type="tel" autoComplete="tel" required maxLength={40} placeholder="DDD + número" /></label>
    </div>
    <div className="growth-honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    <label className="growth-check"><input name="consent" type="checkbox" required /><span>Autorizo o contato da Cout Solutions sobre esta solicitação e li a <a href="/privacy" target="_blank" rel="noreferrer">Política de Privacidade</a>. Isso não me inscreve em uma newsletter.</span></label>
    <p className="growth-muted">Enviamos apenas seus contatos e a origem da solicitação. Os valores do cálculo não são enviados.</p>
    {status === 'error' && <p role="alert" className="growth-error">{error}</p>}
    <button className="growth-button" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Enviando solicitação…' : 'Solicitar análise'}</button>
  </form>;
}
