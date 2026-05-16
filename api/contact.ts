import type { VercelRequest, VercelResponse } from '@vercel/node';
import nodemailer from 'nodemailer';

type ContactPayload = {
  name?: string;
  phone?: string;
  email?: string;
  serviceInterest?: string;
  message?: string;
  communicationConsent?: boolean;
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitize(value: unknown) {
  return String(value ?? '').replace(/[<>]/g, '').trim();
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

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', 'https://www.coutsolutions.com.br');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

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
  const name = sanitize(payload.name);
  const phone = sanitize(payload.phone);
  const email = sanitize(payload.email).toLowerCase();
  const serviceInterest = sanitize(payload.serviceInterest);
  const message = sanitize(payload.message);
  const communicationConsent = Boolean(payload.communicationConsent);

  if (!name || !phone || !email || !serviceInterest || !message) {
    return res.status(400).json({ ok: false, error: 'Preencha todos os campos obrigatórios.' });
  }

  if (!emailRegex.test(email)) {
    return res.status(400).json({ ok: false, error: 'E-mail inválido.' });
  }

  if (!communicationConsent) {
    return res.status(400).json({ ok: false, error: 'Consentimento obrigatório não informado.' });
  }

  const transporter = nodemailer.createTransport({
    host: smtp.host,
    port: smtp.port,
    secure: smtp.port === 465,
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
    message: escapeHtml(message).replace(/\n/g, '<br />')
  };

  const subject = `Novo contato do site - ${serviceInterest}`;

  const html = `
    <div style="font-family: Arial, sans-serif; color: #111827; line-height: 1.5;">
      <h2 style="margin: 0 0 16px;">Novo contato recebido pelo site</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 680px;">
        <tr><td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Nome</strong></td><td style="padding: 8px; border: 1px solid #e5e7eb;">${safe.name}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Telefone</strong></td><td style="padding: 8px; border: 1px solid #e5e7eb;">${safe.phone}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>E-mail</strong></td><td style="padding: 8px; border: 1px solid #e5e7eb;">${safe.email}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Serviço</strong></td><td style="padding: 8px; border: 1px solid #e5e7eb;">${safe.serviceInterest}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Consentimento</strong></td><td style="padding: 8px; border: 1px solid #e5e7eb;">Sim, concordou em receber comunicações</td></tr>
      </table>
      <h3 style="margin: 24px 0 8px;">Mensagem</h3>
      <div style="padding: 16px; background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px; max-width: 680px;">${safe.message}</div>
    </div>
  `;

  const text = [
    'Novo contato recebido pelo site',
    '',
    `Nome: ${name}`,
    `Telefone: ${phone}`,
    `E-mail: ${email}`,
    `Serviço: ${serviceInterest}`,
    'Consentimento: Sim, concordou em receber comunicações',
    '',
    'Mensagem:',
    message
  ].join('\n');

  try {
    await transporter.sendMail({
      from: `Cout Solutions <${smtp.from}>`,
      to: smtp.to,
      replyTo: email,
      subject,
      text,
      html
    });

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('CONTACT_EMAIL_ERROR', error);
    return res.status(500).json({
      ok: false,
      error: 'Não foi possível enviar a mensagem agora. Tente novamente em alguns minutos.'
    });
  }
}
