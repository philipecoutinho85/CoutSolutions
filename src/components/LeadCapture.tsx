import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Loader2, Mail, MessageCircle, ShieldCheck, X } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { trackEvent } from '../lib/analytics';

type LeadFormState = {
  name: string;
  phone: string;
  email: string;
  serviceInterest: string;
  message: string;
  communicationConsent: boolean;
  website: string;
};

type Attribution = {
  landingPage: string;
  referrer: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmContent: string;
  utmTerm: string;
};

const CONTACT_HASH = '#contact';
const ATTRIBUTION_KEY = 'cout_lead_attribution_v1';

const serviceOptions = [
  'Diagnóstico de presença digital',
  'SEO e posicionamento no Google',
  'Criação de site ou landing page',
  'Tráfego pago e geração de demanda',
  'Automação com inteligência artificial',
  'Aplicativo mobile',
  'Soluções em nuvem',
  'Outro projeto digital'
];

function getSuggestedService(pathname: string) {
  if (pathname.includes('criacao-de-sites')) return 'Criação de site ou landing page';
  if (pathname.includes('seo')) return 'SEO e posicionamento no Google';
  if (pathname.includes('trafego-pago')) return 'Tráfego pago e geração de demanda';
  if (pathname.includes('automacao-com-ia')) return 'Automação com inteligência artificial';
  if (pathname.includes('aplicativos-mobile')) return 'Aplicativo mobile';
  if (pathname.includes('solucoes-em-nuvem')) return 'Soluções em nuvem';
  return 'Diagnóstico de presença digital';
}

function readAttribution(): Attribution {
  if (typeof window === 'undefined') {
    return {
      landingPage: '/',
      referrer: '',
      utmSource: '',
      utmMedium: '',
      utmCampaign: '',
      utmContent: '',
      utmTerm: ''
    };
  }

  const params = new URLSearchParams(window.location.search);
  const current: Attribution = {
    landingPage: `${window.location.pathname}${window.location.search}`,
    referrer: document.referrer,
    utmSource: params.get('utm_source') || '',
    utmMedium: params.get('utm_medium') || '',
    utmCampaign: params.get('utm_campaign') || '',
    utmContent: params.get('utm_content') || '',
    utmTerm: params.get('utm_term') || ''
  };

  try {
    const stored = window.sessionStorage.getItem(ATTRIBUTION_KEY);
    const previous = stored ? (JSON.parse(stored) as Attribution) : null;
    const merged: Attribution = {
      landingPage: previous?.landingPage || current.landingPage,
      referrer: previous?.referrer || current.referrer,
      utmSource: current.utmSource || previous?.utmSource || '',
      utmMedium: current.utmMedium || previous?.utmMedium || '',
      utmCampaign: current.utmCampaign || previous?.utmCampaign || '',
      utmContent: current.utmContent || previous?.utmContent || '',
      utmTerm: current.utmTerm || previous?.utmTerm || ''
    };

    window.sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(merged));
    return merged;
  } catch {
    return current;
  }
}

function initialForm(pathname: string): LeadFormState {
  return {
    name: '',
    phone: '',
    email: '',
    serviceInterest: getSuggestedService(pathname),
    message: '',
    communicationConsent: false,
    website: ''
  };
}

export default function LeadCapture() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState<LeadFormState>(() => initialForm(location.pathname));
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const startedAtRef = useRef(Date.now());
  const openedRef = useRef(false);
  const dialogRef = useRef<HTMLElement>(null);
  const attribution = useMemo(() => readAttribution(), [location.search]);

  useEffect(() => {
    readAttribution();
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (location.hash === CONTACT_HASH) {
      setIsOpen(true);
      startedAtRef.current = Date.now();
      setForm((current) => ({
        ...current,
        serviceInterest: current.serviceInterest || getSuggestedService(location.pathname)
      }));
    }
  }, [location.hash, location.pathname]);

  useEffect(() => {
    if (!isOpen) {
      openedRef.current = false;
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    if (!openedRef.current) {
      trackEvent('lead_capture_open', {
        page_path: location.pathname,
        service_interest: form.serviceInterest,
        source: location.hash === CONTACT_HASH ? 'site_cta' : 'floating_cta'
      });
      openedRef.current = true;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeModal();
    };

    window.addEventListener('keydown', handleEscape);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [form.serviceInterest, isOpen, location.hash, location.pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const focusableElements = (): HTMLElement[] => Array.from(dialog.querySelectorAll(
      'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]'
    )).filter((element): element is HTMLElement => element instanceof HTMLElement && element.offsetParent !== null);
    focusableElements()[0]?.focus();
    const trapFocus = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      const elements = focusableElements();
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (!first) return;
      if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', trapFocus);
    return () => {
      document.removeEventListener('keydown', trapFocus);
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [isOpen]);

  function openModal(source: string) {
    setStatus('idle');
    setErrorMessage('');
    startedAtRef.current = Date.now();
    setForm((current) => ({ ...current, serviceInterest: getSuggestedService(location.pathname) }));
    trackEvent('lead_cta_click', { page_path: location.pathname, source });
    navigate({ pathname: location.pathname, search: location.search, hash: 'contact' });
    setIsOpen(true);
  }

  useEffect(() => {
    const handleContactLink = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!(anchor instanceof HTMLAnchorElement) || anchor.target === '_blank' || anchor.hasAttribute('download')) return;
      const destination = new URL(anchor.href);
      if (destination.origin !== window.location.origin || destination.pathname !== '/' || destination.hash !== CONTACT_HASH || location.pathname === '/') return;
      event.preventDefault();
      openModal('site_cta');
    };
    document.addEventListener('click', handleContactLink, true);
    return () => document.removeEventListener('click', handleContactLink, true);
  }, [location.pathname, location.search]);

  function closeModal() {
    setIsOpen(false);
    if (location.hash === CONTACT_HASH) {
      navigate({ pathname: location.pathname, search: location.search }, { replace: true });
    }
  }

  function updateField<K extends keyof LeadFormState>(field: K, value: LeadFormState[K]) {
    setForm((current) => ({ ...current, [field]: value }));
  }


  const fallbackEmailHref = useMemo(() => {
    const subject = `Diagnóstico Cout Solutions: ${form.serviceInterest}`;
    const body = [
      `Nome: ${form.name}`,
      `WhatsApp ou telefone: ${form.phone}`,
      `E-mail: ${form.email}`,
      `Interesse: ${form.serviceInterest}`,
      `Contexto: ${form.message.slice(0, 1800)}`,
      `Página: ${location.pathname}`
    ].join('\n');
    return `mailto:coutsolutions@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [form, location.pathname]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'submitting') return;

    setStatus('submitting');
    setErrorMessage('');

    trackEvent('lead_form_submit_attempt', {
      page_path: location.pathname,
      service_interest: form.serviceInterest
    });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          source: 'global-lead-capture',
          pagePath: `${location.pathname}${location.search}`,
          pageTitle: document.title,
          landingPage: attribution.landingPage,
          referrer: attribution.referrer,
          utmSource: attribution.utmSource,
          utmMedium: attribution.utmMedium,
          utmCampaign: attribution.utmCampaign,
          utmContent: attribution.utmContent,
          utmTerm: attribution.utmTerm,
          startedAt: startedAtRef.current
        })
      });

      const result = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!response.ok || !result?.ok) {
        throw new Error(result?.error || 'Não foi possível enviar seus dados agora.');
      }

      setStatus('success');
      trackEvent('generate_lead', {
        page_path: location.pathname,
        service_interest: form.serviceInterest,
        lead_source: attribution.utmSource || 'direct'
      });
    } catch (error) {
      setStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Não foi possível enviar seus dados agora.');
      trackEvent('lead_form_error', {
        page_path: location.pathname,
        service_interest: form.serviceInterest
      });
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => openModal('floating_cta')}
        className="fixed bottom-24 right-4 z-[60] inline-flex h-12 items-center gap-2 rounded-full bg-[#fd3661] px-5 text-sm font-black text-white shadow-2xl shadow-[#fd3661]/30 transition-transform hover:scale-[1.03] active:scale-95 xl:bottom-6 xl:right-6"
        aria-label="Solicitar diagnóstico digital"
        data-analytics-event="lead_cta_click"
        data-analytics-source="floating_cta"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">Solicitar diagnóstico</span>
        <span className="sm:hidden">Diagnóstico</span>
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-slate-950/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          role="presentation"
          onMouseDown={(event) => {
            if (event.currentTarget === event.target) closeModal();
          }}
        >
          <section
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lead-capture-title"
            className="relative max-h-[94vh] w-full overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:max-w-3xl sm:rounded-3xl dark:bg-slate-950"
          >
            <button
              type="button"
              onClick={closeModal}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              aria-label="Fechar formulário"
            >
              <X className="h-5 w-5" />
            </button>

            {status === 'success' ? (
              <div className="flex min-h-[480px] flex-col items-center justify-center px-6 py-16 text-center sm:px-12">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <h2 id="lead-capture-title" className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Solicitação recebida</h2>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">
                  Seus dados foram enviados para a equipe da Cout Solutions. A confirmação nesta tela significa que o formulário foi processado com sucesso.
                </p>
                <button type="button" onClick={closeModal} className="mt-8 inline-flex h-12 items-center justify-center rounded-xl bg-[#fd3661] px-7 font-bold text-white hover:bg-red-600">
                  Fechar
                </button>
              </div>
            ) : (
              <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
                <div className="bg-slate-950 px-6 py-10 text-white sm:px-10 sm:py-12">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#fd3661]/15 px-3 py-1.5 text-xs font-black uppercase tracking-[0.18em] text-[#fd3661]">
                    <Mail className="h-4 w-4" /> Diagnóstico inicial
                  </span>
                  <h2 id="lead-capture-title" className="mt-6 text-3xl font-black leading-tight tracking-tight sm:text-4xl">
                    Conte o que sua empresa precisa melhorar
                  </h2>
                  <p className="mt-5 leading-relaxed text-slate-300">
                    Informe o objetivo principal. A Cout Solutions usará esses dados para entender o contexto antes do primeiro contato.
                  </p>
                  <div className="mt-8 space-y-4 text-sm text-slate-300">
                    <div className="flex items-start gap-3"><CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#fd3661]" /><span>Site, SEO, tráfego, automação e IA avaliados conforme a necessidade.</span></div>
                    <div className="flex items-start gap-3"><CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#fd3661]" /><span>Origem da visita registrada para medir quais canais geram oportunidades reais.</span></div>
                    <div className="flex items-start gap-3"><ShieldCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#fd3661]" /><span>Dados usados exclusivamente para atendimento e comunicação sobre a solicitação.</span></div>
                  </div>
                </div>

                <form data-lead-form="true" data-analytics-ignore="true" onSubmit={handleSubmit} className="space-y-5 px-6 py-10 sm:px-10 sm:py-12">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="flex flex-col gap-2 text-sm font-bold text-slate-800 dark:text-slate-200">
                      Nome
                      <input required autoComplete="name" value={form.name} onChange={(event) => updateField('name', event.target.value)} className="h-12 rounded-xl border border-slate-200 bg-white px-4 font-normal outline-none transition focus:border-[#fd3661] focus:ring-4 focus:ring-[#fd3661]/10 dark:border-slate-800 dark:bg-slate-900" placeholder="Seu nome" />
                    </label>
                    <label className="flex flex-col gap-2 text-sm font-bold text-slate-800 dark:text-slate-200">
                      WhatsApp ou telefone
                      <input required autoComplete="tel" inputMode="tel" value={form.phone} onChange={(event) => updateField('phone', event.target.value)} className="h-12 rounded-xl border border-slate-200 bg-white px-4 font-normal outline-none transition focus:border-[#fd3661] focus:ring-4 focus:ring-[#fd3661]/10 dark:border-slate-800 dark:bg-slate-900" placeholder="(21) 99999-9999" />
                    </label>
                  </div>

                  <label className="flex flex-col gap-2 text-sm font-bold text-slate-800 dark:text-slate-200">
                    E-mail
                    <input required type="email" autoComplete="email" value={form.email} onChange={(event) => updateField('email', event.target.value)} className="h-12 rounded-xl border border-slate-200 bg-white px-4 font-normal outline-none transition focus:border-[#fd3661] focus:ring-4 focus:ring-[#fd3661]/10 dark:border-slate-800 dark:bg-slate-900" placeholder="voce@empresa.com.br" />
                  </label>

                  <label className="flex flex-col gap-2 text-sm font-bold text-slate-800 dark:text-slate-200">
                    Principal interesse
                    <select required value={form.serviceInterest} onChange={(event) => updateField('serviceInterest', event.target.value)} className="h-12 rounded-xl border border-slate-200 bg-white px-4 font-normal outline-none transition focus:border-[#fd3661] focus:ring-4 focus:ring-[#fd3661]/10 dark:border-slate-800 dark:bg-slate-900">
                      {serviceOptions.map((service) => <option key={service} value={service}>{service}</option>)}
                    </select>
                  </label>

                  <label className="flex flex-col gap-2 text-sm font-bold text-slate-800 dark:text-slate-200">
                    Contexto do projeto
                    <textarea required aria-required="true" rows={4} value={form.message} onChange={(event) => updateField('message', event.target.value)} className="rounded-xl border border-slate-200 bg-white px-4 py-3 font-normal outline-none transition focus:border-[#fd3661] focus:ring-4 focus:ring-[#fd3661]/10 dark:border-slate-800 dark:bg-slate-900" placeholder="Ex.: quero aumentar os contatos vindos do Google e melhorar o site no celular." />
                  </label>

                  <label className="hidden" aria-hidden="true">
                    Website
                    <input tabIndex={-1} autoComplete="off" value={form.website} onChange={(event) => updateField('website', event.target.value)} />
                  </label>

                  <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    <input required type="checkbox" checked={form.communicationConsent} onChange={(event) => updateField('communicationConsent', event.target.checked)} className="mt-1 h-4 w-4 rounded border-slate-300 accent-[#fd3661]" />
                    <span>Autorizo o contato da Cout Solutions sobre esta solicitação e confirmo que li a <a href="/privacy" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">política de privacidade (abre em nova aba)</a>.</span>
                  </label>

                  {status === 'error' && (
                    <div className="space-y-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-950 dark:bg-red-950/40 dark:text-red-300">
                      <p role="alert" className="font-semibold">{errorMessage}</p>
                      <p>O formulário não confirmou o recebimento. Seus dados continuam preenchidos nesta tela.</p>
                      <a href={fallbackEmailHref} className="inline-flex font-bold underline underline-offset-4">
                        Abrir meu e-mail para enviar a solicitação
                      </a>
                    </div>
                  )}

                  <button disabled={status === 'submitting'} type="submit" className="group flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#fd3661] px-6 text-base font-black text-white transition-all hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-70">
                    {status === 'submitting' ? <><Loader2 className="h-5 w-5 animate-spin" /> Enviando...</> : <>Solicitar análise inicial <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" /></>}
                  </button>
                </form>
              </div>
            )}
          </section>
        </div>
      )}
    </>
  );
}
