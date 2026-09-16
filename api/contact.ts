import type { VercelRequest, VercelResponse } from '@vercel/node';
import nodemailer from 'nodemailer';
import { ensureGrowthAttributes } from '../server/growth-brevo';

type ContactPayload = {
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

function getSmtpConfig() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.CONTACT_TO_EMAIL || 'coutsolutions@gmail.com';
  const from = process.env.CONTACT_FROM_EMAIL || user;

  if (!host || !user || !pass || !from) {
    return null;
  }

  return { host, port, user, pass, to, from };
}

function getBrevoConfig() {
  const apiKey = process.env.BREVO_API_KEY;
  const listId = Number(process.env.BREVO_CONTACT_LIST_ID);

  if (!apiKey || !Number.isInteger(listId) || listId <= 0) {
    return null;
  }

  return { apiKey, listId };
}

async function sendBrevoPayload(payload: Record<string, unknown>, apiKey: string) {
  const response = await fetch(BREVO_CONTACTS_ENDPOINT, {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'content-type': 'application/json',
      'api-key': apiKey
    },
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

  const basePayload = {
    email,
    listIds: [brevo.listId],
    updateEnabled: true
  };

  if (growthAttributes && !(await ensureGrowthAttributes(brevo.apiKey))) {
    console.warn('CONTACT_BREVO_ATTRIBUTES_UNAVAILABLE');
    return false;
  }

  let result = await sendBrevoPayload(
    {
      ...basePayload,
      attributes: {
        FIRSTNAME: name,
        ...growthAttributes
      }
    },
    brevo.apiKey
  );

  // Caso o atributo não exista ou esteja incompatível na conta, ainda garante
  // a criação/atualização do contato e a inclusão na lista correta.
  if (!result.ok && !growthAttributes) {
    result = await sendBrevoPayload(basePayload, brevo.apiKey);
  }

  if (!result.ok) {
    console.error('CONTACT_BREVO_ERROR', {
      status: result.status,
      // Do not log contact PII returned by a provider.
      code: result.data?.code
    });
    return false;
  }

  return true;
}

function getClientIp(req: VercelRequest) {
  const forwarded = req.headers['x-forwarded-for'];
  const value = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  return sanitize(value?.split(',')[0] || req.socket?.remoteAddress || '', 80);
}

function setCorsHeaders(req: VercelRequest, res: VercelResponse) {
  const originHeader = req.headers.origin;
  const origin = Array.isArray(originHeader) ? originHeader[0] : originHeader;
  const allowedOrigins = new Set([
    'https://www.coutsolutions.com.br',
    'https://coutsolutions.com.br'
  ]);

  if (origin && allowedOrigins.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }

  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  setCorsHeaders(req, res);

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Método não permitido.' });
  }

  const smtp = getSmtpConfig();
  if (!smtp) {
    return res.status(500).json({
      ok: false,
      error: 'Servidor de e-mail não configurado. Verifique as variáveis SMTP no Vercel.'
    });
  }

  const payload = (req.body || {}) as ContactPayload;

  if (sanitize(payload.website, 120)) {
    return res.status(200).json({ ok: true });
  }

  const startedAt = Number(payload.startedAt || 0);
  if (startedAt > 0 && Date.now() - startedAt < 700) {
    return res.status(400).json({ ok: false, error: 'Envio inválido. Reabra o formulário e tente novamente.' });
  }

  const name = sanitize(payload.name, 120);
  const company = sanitize(payload.company, 180);
  const isGrowth = payload.source === 'Growth Calculator';
  const phone = sanitize(payload.phone, 40);
  const email = sanitize(payload.email, 180).toLowerCase();
  const serviceInterest = sanitize(payload.serviceInterest, 180);
  const message = sanitize(payload.message, 3000);
  const communicationConsent = payload.communicationConsent === true;

  if (!name || !phone || !email || !serviceInterest || !message) {
    return res.status(400).json({ ok: false, error: 'Preencha nome, telefone, e-mail, principal interesse e mensagem.' });
  }

  if (isGrowth && (!company || payload.tool !== 'Calculadora CAC')) {
    return res.status(400).json({ ok: false, error: 'Informe a empresa e uma ferramenta válida.' });
  }

  if (!emailRegex.test(email)) {
    return res.status(400).json({ ok: false, error: 'E-mail inválido.' });
  }

  if (phone.replace(/\D/g, '').length < 8) {
    return res.status(400).json({ ok: false, error: 'Telefone inválido.' });
  }

  if (!communicationConsent) {
    return res.status(400).json({ ok: false, error: 'Consentimento obrigatório não informado.' });
  }

  const metadata = {
    source: sanitize(payload.source, 120) || 'site',
    company,
    tool: isGrowth ? 'Calculadora CAC' : '',
    pagePath: sanitize(payload.pagePath, 500),
    pageTitle: sanitize(payload.pageTitle, 240),
    landingPage: sanitize(payload.landingPage, 500),
    referrer: sanitize(payload.referrer, 500),
    utmSource: sanitize(payload.utmSource, 180),
    utmMedium: sanitize(payload.utmMedium, 180),
    utmCampaign: sanitize(payload.utmCampaign, 240),
    utmContent: sanitize(payload.utmContent, 240),
    utmTerm: sanitize(payload.utmTerm, 240),
    userAgent: sanitize(req.headers['user-agent'], 500),
    clientIp: getClientIp(req),
    receivedAt: new Date().toISOString()
  };

  const transporter = nodemailer.createTransport({
    host: smtp.host,
    port: smtp.port,
    secure: smtp.port === 465,
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
    auth: {
      user: smtp.user,
      pass: smtp.pass
    }
  });

  const safe = {
    name: escapeHtml(name),
    phone: escapeHtml(phone),
    email: escapeHtml(email),
    serviceInterest: escapeHtml(serviceInterest),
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
        <tr><td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Origem / mídia</strong></td><td style="padding: 8px; border: 1px solid #e5e7eb;">${safe.utmSource || 'direto'} / ${safe.utmMedium || 'não informado'}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Campanha</strong></td><td style="padding: 8px; border: 1px solid #e5e7eb;">${safe.utmCampaign || 'Não informada'}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Referência</strong></td><td style="padding: 8px; border: 1px solid #e5e7eb;">${safe.referrer || 'Não informada'}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Consentimento</strong></td><td style="padding: 8px; border: 1px solid #e5e7eb;">Sim</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Recebido em</strong></td><td style="padding: 8px; border: 1px solid #e5e7eb;">${safe.receivedAt}</td></tr>
      </table>
      ${isGrowth ? `<p><strong>Empresa:</strong> ${safe.company}<br><strong>Ferramenta:</strong> ${safe.tool}<br><strong>Origem:</strong> Growth Calculator<br><strong>UTM content / term:</strong> ${safe.utmContent} / ${safe.utmTerm}</p>` : ''}
      <h3 style="margin: 24px 0 8px;">Contexto do projeto</h3>
      <div style="padding: 16px; background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px; max-width: 760px;">${safe.message}</div>
      <p style="margin-top: 24px; color: #6b7280; font-size: 12px;">Fonte técnica: ${safe.source}. IP: ${safe.clientIp || 'não identificado'}.</p>
    </div>
  `;

  const text = [
    'Novo lead recebido pelo site',
    '',
    `Nome: ${name}`,
    `Telefone: ${phone}`,
    `E-mail: ${email}`,
    `Serviço: ${serviceInterest}`,
    ...(isGrowth ? [`Empresa: ${company}`, `Ferramenta: ${metadata.tool}`, `Origem: ${metadata.source}`, `UTM content: ${metadata.utmContent}`, `UTM term: ${metadata.utmTerm}`] : []),
    `Página do envio: ${metadata.pagePath || 'Não identificada'}`,
    `Landing page: ${metadata.landingPage || 'Não identificada'}`,
    `Origem / mídia: ${metadata.utmSource || 'direto'} / ${metadata.utmMedium || 'não informado'}`,
    `Campanha: ${metadata.utmCampaign || 'Não informada'}`,
    `Referência: ${metadata.referrer || 'Não informada'}`,
    'Consentimento: Sim',
    '',
    'Contexto do projeto:',
    message
  ].join('\n');

  try {
    const delivery = await transporter.sendMail({
      from: `Cout Solutions <${smtp.from}>`,
      to: smtp.to,
      replyTo: email,
      subject,
      text,
      html
    });

    if (!Array.isArray(delivery.accepted) || delivery.accepted.length === 0) {
      throw new Error('SMTP_DELIVERY_NOT_ACCEPTED');
    }

    // Email acceptance is the lead-success gate. A CRM outage must not cause duplicate emails on retry.
    let brevoSynced = false;
    try {
      brevoSynced = await syncContactToBrevo(name, email, isGrowth ? {
        COUT_SOURCE: 'Growth Calculator', COUT_TOOL: 'Calculadora CAC', COUT_INTENT: 'Growth/Performance',
        COUT_COMPANY: company, COUT_PHONE: phone, COUT_LANDING_PAGE: metadata.landingPage,
        COUT_REFERRER: metadata.referrer, COUT_UTM_SOURCE: metadata.utmSource,
        COUT_UTM_MEDIUM: metadata.utmMedium, COUT_UTM_CAMPAIGN: metadata.utmCampaign,
        COUT_UTM_CONTENT: metadata.utmContent, COUT_UTM_TERM: metadata.utmTerm,
        COUT_CONTACT_CONSENT_AT: metadata.receivedAt,
      } : undefined);
    } catch { console.warn('CONTACT_BREVO_UNAVAILABLE'); }

    return res.status(200).json({ ok: true, brevoSynced });
  } catch (error) {
    console.error('CONTACT_EMAIL_ERROR', error);
    return res.status(500).json({
      ok: false,
      error: 'Não foi possível enviar a solicitação agora. Tente novamente em alguns minutos.'
    });
  }
}

