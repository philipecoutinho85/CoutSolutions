import { clearJourneyCookie, issueJourneyCookie } from '../server/journeyIdentity.js';
import type { VercelRequest, VercelResponse } from '@vercel/node';

import { campaignValue, cleanJourney, safeOrigin, sitePath } from '../src/lib/measurement.js';

type ContactPayload = {
  journey?: unknown;
  journeyConsent?: boolean;
  futureJourneyConsent?: boolean;
  name?: string;
  company?: string;
  tool?: string;
  phone?: string;
  email?: string;
  serviceInterest?: string;
  message?: string;
  communicationConsent?: boolean;
  website?: string;
  source?: string;
  pagePath?: string;
  pageTitle?: string;
  landingPage?: string;
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
  startedAt?: number | string;
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const BREVO_CONTACTS_ENDPOINT = 'https://api.brevo.com/v3/contacts';
const GROWTH_TOOLS = new Set([
  'Calculadora de CAC',
  'Calculadora CAC',
  'Calculadora de Funil de Vendas',
  'Calculadora de ROI e ROAS',
  'Gerador de UTM',
  'Inside Sales Simulator',
]);

function sanitize(value: unknown, maxLength = 1000) {
  return String(value ?? '').replace(/[<>]/g, '').trim().slice(0, maxLength);
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

const growthAttributesEndpoint = 'https://api.brevo.com/v3/contacts/attributes';
let schemaReady: Promise<boolean> | undefined;
const names = ['COUT_SOURCE', 'COUT_TOOL', 'COUT_INTENT', 'COUT_COMPANY', 'COUT_PHONE', 'COUT_LANDING_PAGE', 'COUT_REFERRER', 'COUT_UTM_SOURCE', 'COUT_UTM_MEDIUM', 'COUT_UTM_CAMPAIGN', 'COUT_UTM_CONTENT', 'COUT_UTM_TERM', 'COUT_CONTACT_CONSENT_AT'];

// Add only namespaced text attributes; never change existing attribute definitions.
async function ensureGrowthAttributes(apiKey: string) {
  if (!schemaReady) schemaReady = (async () => {
    try {
      const headers = { 'api-key': apiKey, 'content-type': 'application/json', accept: 'application/json' };
      const response = await fetch(growthAttributesEndpoint, { headers, signal: AbortSignal.timeout(4000) });
      if (!response.ok) return false;
      const body = await response.json();
      const attributes = Array.isArray(body.attributes) ? body.attributes : [];
      const results = await Promise.all(names.map(async name => {
        const existing = attributes.find((item: { name: string }) => item.name === name);
        if (existing) return existing.category === 'normal' && existing.type === 'text';
        const created = await fetch(`${growthAttributesEndpoint}/normal/${name}`, { method: 'POST', headers, body: JSON.stringify({ type: 'text' }), signal: AbortSignal.timeout(4000) });
        // A concurrent cold start may already have created this attribute. Recheck on next request.
        return created.ok;
      }));
      return results.every(Boolean);
    } catch { return false; }
  })();
  const ready = await schemaReady;
  if (!ready) schemaReady = undefined;
  return ready;
}


function getSmtpConfig() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.CONTACT_TO_EMAIL || 'coutsolutions@gmail.com';
  const from = process.env.CONTACT_FROM_EMAIL || user;
  if (!host || !user || !pass || !from) return null;
  return { host, port, user, pass, to, from };
}

function getBrevoConfig() {
  const apiKey = process.env.BREVO_API_KEY;
  const listId = Number(process.env.BREVO_CONTACT_LIST_ID);
  if (!apiKey || !Number.isInteger(listId) || listId <= 0) return null;
  return { apiKey, listId };
}

async function sendBrevoPayload(payload: Record<string, unknown>, apiKey: string) {
  const response = await fetch(BREVO_CONTACTS_ENDPOINT, {
    method: 'POST',
    headers: { accept: 'application/json', 'content-type': 'application/json', 'api-key': apiKey },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(4000)
  });
  const data = await response.json().catch(() => ({}));
  return { ok: response.ok, status: response.status, data };
}

async function syncContactToBrevo(name: string, email: string, growthAttributes?: Record<string, string>) {
  const brevo = getBrevoConfig();
  if (!brevo) {
    console.warn('CONTACT_BREVO_SKIPPED', 'BREVO_API_KEY ou BREVO_CONTACT_LIST_ID não configurado.');
    return false;
  }
  const basePayload = { email, listIds: [brevo.listId], updateEnabled: true };
  if (growthAttributes && !(await ensureGrowthAttributes(brevo.apiKey))) {
    console.warn('CONTACT_BREVO_ATTRIBUTES_UNAVAILABLE');
    return false;
  }
  let result = await sendBrevoPayload({ ...basePayload, attributes: { FIRSTNAME: name, ...growthAttributes } }, brevo.apiKey);
  if (!result.ok && !growthAttributes) result = await sendBrevoPayload(basePayload, brevo.apiKey);
  if (!result.ok) {
    console.error('CONTACT_BREVO_ERROR', { status: result.status, code: result.data?.code });
    return false;
  }
  return true;
}

function getTransactionalBrevoConfig() {
  const apiKey = process.env.BREVO_API_KEY;
  const from = process.env.BREVO_SENDER_EMAIL || process.env.CONTACT_FROM_EMAIL || process.env.SMTP_USER;
  const to = process.env.CONTACT_TO_EMAIL || 'coutsolutions@gmail.com';
  if (!apiKey || !from || !to) return null;
  return { apiKey, from, to };
}

async function sendTransactionalBrevoEmail(
  config: NonNullable<ReturnType<typeof getTransactionalBrevoConfig>>,
  email: string,
  subject: string,
  html: string
) {
  const response = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { accept: 'application/json', 'content-type': 'application/json', 'api-key': config.apiKey },
    body: JSON.stringify({
      sender: { name: 'Cout Solutions', email: config.from },
      to: [{ email: config.to }],
      replyTo: { email },
      subject,
      htmlContent: html
    }),
    signal: AbortSignal.timeout(8000)
  });
  if (!response.ok) {
    console.error('CONTACT_BREVO_TRANSACTION_FAILED', { status: response.status });
    return false;
  }
  const result = await response.json().catch(() => ({}));
  return typeof result.messageId === 'string' && result.messageId.length > 0;
}

function getClientIp(req: VercelRequest) {
  const forwarded = req.headers['x-forwarded-for'];
  const value = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  return sanitize(value?.split(',')[0] || req.socket?.remoteAddress || '', 80);
}

function setCorsHeaders(req: VercelRequest, res: VercelResponse) {
  const originHeader = req.headers.origin;
  const origin = Array.isArray(originHeader) ? originHeader[0] : originHeader;
  const allowedOrigins = new Set(['https://www.coutsolutions.com.br', 'https://coutsolutions.com.br']);
  if (origin && allowedOrigins.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  setCorsHeaders(req, res);
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Método não permitido.' });

  const payload = (req.body || {}) as ContactPayload;
  if (sanitize(payload.website, 120)) return res.status(200).json({ ok: true });

  const startedAt = Number(payload.startedAt || 0);
  if (startedAt > 0 && Date.now() - startedAt < 700) return res.status(400).json({ ok: false, error: 'Envio inválido. Reabra o formulário e tente novamente.' });

  const name = sanitize(payload.name, 120);
  const company = sanitize(payload.company, 180);
  const isGrowth = payload.source === 'Growth Calculator';
  const growthTool = sanitize(payload.tool, 180);
  const phone = sanitize(payload.phone, 40);
  const email = sanitize(payload.email, 180).toLowerCase();
  const serviceInterest = sanitize(payload.serviceInterest, 180);
  const message = sanitize(payload.message, 3000);
  const communicationConsent = payload.communicationConsent === true;

  if (!name || !phone || !email || !serviceInterest || !message) return res.status(400).json({ ok: false, error: 'Preencha nome, telefone, e-mail, principal interesse e mensagem.' });
  if (isGrowth && (!company || !GROWTH_TOOLS.has(growthTool))) return res.status(400).json({ ok: false, error: 'Informe a empresa e uma ferramenta válida.' });
  if (!emailRegex.test(email)) return res.status(400).json({ ok: false, error: 'E-mail inválido.' });
  if (phone.replace(/\D/g, '').length < 8) return res.status(400).json({ ok: false, error: 'Telefone inválido.' });
  if (!communicationConsent) return res.status(400).json({ ok: false, error: 'Consentimento obrigatório não informado.' });

  const journey = payload.journeyConsent === true ? cleanJourney(payload.journey) : undefined;
  const timeline = journey ? [
    ['Primeira origem', journey.first], ['Última origem identificada', journey.last]
  ].map(([label, value]) => label + ': ' + JSON.stringify(value)).concat(
    journey.steps.map(step => [new Date(step.at).toISOString(), step.path, step.action, step.area, step.control, step.target].filter(Boolean).join(' · ')),
    Object.entries(journey.pages || {}).map(([path, metric]) => path + ' · tempo ativo observado: ' + Math.round(metric.activeMs/1000) + 's · rolagem máxima: ' + metric.maxScroll + '%'),
    journey.conversionView ? ['Página de conversão até tentativa: ' + journey.conversionView.path + ' · ' + Math.round(journey.conversionView.activeMs/1000) + 's ativos · ' + journey.conversionView.maxScroll + '% de rolagem'] : [],
    ['Tempo decorrido desde primeira origem: ' + Math.max(0, Math.round((Date.now()-journey.first.at)/1000)) + 's']
  ).join('\n') : '';
  const metadata = {
    source: sanitize(payload.source, 120) || 'site',
    company,
    tool: isGrowth ? growthTool : '',
    pagePath: sitePath(payload.pagePath),
    pageTitle: sanitize(payload.pageTitle, 240),
    landingPage: sitePath(payload.landingPage),
    referrer: safeOrigin(payload.referrer),
    utmSource: campaignValue(payload.utmSource),
    utmMedium: campaignValue(payload.utmMedium),
    utmCampaign: campaignValue(payload.utmCampaign),
    utmContent: campaignValue(payload.utmContent),
    utmTerm: campaignValue(payload.utmTerm),
    userAgent: sanitize(req.headers['user-agent'], 500),
    clientIp: getClientIp(req),
    receivedAt: new Date().toISOString()
  };

  const safe = {
    name: escapeHtml(name), phone: escapeHtml(phone), email: escapeHtml(email), serviceInterest: escapeHtml(serviceInterest),
    message: escapeHtml(message).replace(/\n/g, '<br />'),
    ...Object.fromEntries(Object.entries(metadata).map(([key, value]) => [key, escapeHtml(value)]))
  } as Record<string, string>;

  const subject = `Novo lead do site - ${serviceInterest}`;
  const html = `
    <div style="font-family: Arial, sans-serif; color: #111827; line-height: 1.5;">
      <h2 style="margin: 0 0 16px;">Novo lead recebido pelo site</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 760px;">
        <tr><td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Nome</strong></td><td style="padding: 8px; border: 1px solid #e5e7eb;">${safe.name}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Telefone</strong></td><td style="padding: 8px; border: 1px solid #e5e7eb;">${safe.phone}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>E-mail</strong></td><td style="padding: 8px; border: 1px solid #e5e7eb;">${safe.email}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Serviço</strong></td><td style="padding: 8px; border: 1px solid #e5e7eb;">${safe.serviceInterest}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Página do envio</strong></td><td style="padding: 8px; border: 1px solid #e5e7eb;">${safe.pagePath || 'Não identificada'}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Landing page</strong></td><td style="padding: 8px; border: 1px solid #e5e7eb;">${safe.landingPage || 'Não identificada'}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Origem / mídia</strong></td><td style="padding: 8px; border: 1px solid #e5e7eb;">${safe.utmSource || 'não informada'} / ${safe.utmMedium || 'não informado'}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Campanha</strong></td><td style="padding: 8px; border: 1px solid #e5e7eb;">${safe.utmCampaign || 'Não informada'}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Referência</strong></td><td style="padding: 8px; border: 1px solid #e5e7eb;">${safe.referrer || 'Não informada'}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Consentimento</strong></td><td style="padding: 8px; border: 1px solid #e5e7eb;">Sim</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Recebido em</strong></td><td style="padding: 8px; border: 1px solid #e5e7eb;">${safe.receivedAt}</td></tr>
      </table>
      ${isGrowth ? `<p><strong>Empresa:</strong> ${safe.company}<br><strong>Ferramenta:</strong> ${safe.tool}<br><strong>Origem:</strong> Growth Calculator<br><strong>UTM content / term:</strong> ${safe.utmContent} / ${safe.utmTerm}</p>` : ''}
      ${timeline ? `<h3>Jornada autorizada</h3><pre>${escapeHtml(timeline)}</pre>` : ''}
      <h3 style="margin: 24px 0 8px;">Contexto do projeto</h3>
      <div style="padding: 16px; background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px; max-width: 760px;">${safe.message}</div>
      <p style="margin-top: 24px; color: #6b7280; font-size: 12px;">Fonte técnica: ${safe.source}. IP: ${safe.clientIp || 'não identificado'}.</p>
    </div>`;

  const text = ['Novo lead recebido pelo site','',`Nome: ${name}`,`Telefone: ${phone}`,`E-mail: ${email}`,`Serviço: ${serviceInterest}`,
    ...(isGrowth ? [`Empresa: ${company}`, `Ferramenta: ${metadata.tool}`, `Origem: ${metadata.source}`, `UTM content: ${metadata.utmContent}`, `UTM term: ${metadata.utmTerm}`] : []),
    `Página do envio: ${metadata.pagePath || 'Não identificada'}`,`Landing page: ${metadata.landingPage || 'Não identificada'}`,`Origem / mídia: ${metadata.utmSource || 'não informada'} / ${metadata.utmMedium || 'não informado'}`,`Campanha: ${metadata.utmCampaign || 'Não informada'}`,`Referência: ${metadata.referrer || 'Não informada'}`,'Consentimento: Sim',timeline,'','Contexto do projeto:',message].join('\n');

  // A form submission is successful only after a provider accepts the complete lead notification.
  // Brevo is a failover for SMTP outages; a contact-list sync alone is not a delivery confirmation.
  const smtp = getSmtpConfig();
  const brevoTransactionalConfig = getTransactionalBrevoConfig();
  let notificationAccepted = false;

  if (smtp) {
    try {
      const nodemailer = (await import('nodemailer')).default;
      const transporter = nodemailer.createTransport({
        host: smtp.host,
        port: smtp.port,
        secure: smtp.port === 465,
        connectionTimeout: 8000,
        greetingTimeout: 8000,
        socketTimeout: 10000,
        auth: { user: smtp.user, pass: smtp.pass }
      });
      const delivery = await transporter.sendMail({ from: `Cout Solutions <${smtp.from}>`, to: smtp.to, replyTo: email, subject, text, html });
      notificationAccepted = Array.isArray(delivery.accepted) && delivery.accepted.length > 0;
      if (notificationAccepted) console.info('CONTACT_SMTP_ACCEPTED');
      if (!notificationAccepted) console.error('CONTACT_SMTP_NOT_ACCEPTED');
    } catch (error) {
      const code = error instanceof Error && 'code' in error ? String(error.code).slice(0, 70) : 'UNKNOWN';
      console.error('CONTACT_SMTP_FAILED', { code });
    }
  } else {
    console.warn('CONTACT_SMTP_UNCONFIGURED');
  }

  if (!notificationAccepted && brevoTransactionalConfig) {
    try {
      notificationAccepted = await sendTransactionalBrevoEmail(brevoTransactionalConfig, email, subject, html);
      if (notificationAccepted) console.info('CONTACT_BREVO_TRANSACTION_ACCEPTED');
    } catch {
      console.error('CONTACT_BREVO_TRANSACTION_UNAVAILABLE');
    }
  }

  if (!notificationAccepted) {
    console.error('CONTACT_DELIVERY_UNAVAILABLE');
    return res.status(503).json({ ok: false, error: 'O envio não foi confirmado. Utilize a opção de contato por e-mail abaixo ou tente novamente.' });
  }

  let brevoSynced = false;
  try {
    brevoSynced = await syncContactToBrevo(name, email, isGrowth ? {
      COUT_SOURCE: 'Growth Calculator', COUT_TOOL: metadata.tool, COUT_INTENT: serviceInterest,
      COUT_COMPANY: company, COUT_PHONE: phone, COUT_LANDING_PAGE: metadata.landingPage,
      COUT_REFERRER: metadata.referrer, COUT_UTM_SOURCE: metadata.utmSource,
      COUT_UTM_MEDIUM: metadata.utmMedium, COUT_UTM_CAMPAIGN: metadata.utmCampaign,
      COUT_UTM_CONTENT: metadata.utmContent, COUT_UTM_TERM: metadata.utmTerm,
      COUT_CONTACT_CONSENT_AT: metadata.receivedAt,
    } : undefined);
  } catch { console.warn('CONTACT_BREVO_UNAVAILABLE'); }
  if (journey && brevoSynced && process.env.BREVO_API_KEY) {
    // Append a conversion snapshot to the contact timeline; future visits must not replace it.
    try {
      const response = await fetch('https://api.brevo.com/v3/events', {
        method: 'POST', headers: { 'api-key': process.env.BREVO_API_KEY, 'content-type': 'application/json' },
        body: JSON.stringify({ event_name: 'cout_jornada_enviada', event_date: metadata.receivedAt,
          identifiers: { email_id: email }, event_properties: {
            first_touch: journey.first, last_touch: journey.last, steps: journey.steps, page_behavior: journey.pages, conversion_view: journey.conversionView || null, elapsed_to_lead_seconds: Math.max(0, Math.round((Date.now()-journey.first.at)/1000)), conversion_page: metadata.pagePath
          } }), signal: AbortSignal.timeout(4000)
      });
      if (!response.ok) console.warn('CONTACT_JOURNEY_UNSYNCED', response.status);
    } catch { console.warn('CONTACT_JOURNEY_UNSYNCED'); }
  }
  const identity = journey && payload.futureJourneyConsent === true && brevoSynced && req.headers.origin === 'https://www.coutsolutions.com.br' ? issueJourneyCookie(email) : undefined;
  if (req.headers.origin === 'https://www.coutsolutions.com.br') res.setHeader('Set-Cookie',identity?.header || clearJourneyCookie());
  return res.status(200).json({ ok: true, brevoSynced, ...(identity ? {journeyLinkedUntil:identity.expires} : {}) });
}
