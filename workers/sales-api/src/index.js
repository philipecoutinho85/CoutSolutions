const ROUTES = [
  ['POST', /^\/api\/sales\/conversations\/start$/],
  ['POST', /^\/api\/sales\/conversations\/message$/],
  ['POST', /^\/api\/sales\/conversations\/([^/]+)\/assume$/],
  ['POST', /^\/api\/sales\/conversations\/([^/]+)\/finish$/],
  ['GET', /^\/api\/sales\/conversations$/],
  ['GET', /^\/api\/sales\/conversations\/([^/]+)$/],
  ['GET', /^\/api\/sales\/crm\/cards$/],
  ['POST', /^\/api\/sales\/telegram\/alert$/],
];

const PUBLIC_SENDERS = ['lead', 'bot', 'human', 'system'];

function jsonResponse(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      ...headers,
    },
  });
}

function errorResponse(message, status = 400, headers = {}) {
  return jsonResponse({ ok: false, error: message }, status, headers);
}

async function readJson(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

function sanitizeText(value, maxLength = 500) {
  if (value === undefined || value === null) return null;
  const sanitized = String(value).replace(/[<>]/g, '').trim().slice(0, maxLength);
  return sanitized || null;
}

function createId(prefix) {
  const random = crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}_${Math.random().toString(16).slice(2)}`;
  return `${prefix}_${random.replace(/-/g, '')}`;
}

function isValidSender(sender) {
  return PUBLIC_SENDERS.includes(sender);
}

function corsHeaders(env) {
  return {
    'access-control-allow-origin': env.SALES_ALLOWED_ORIGIN || 'https://www.coutsolutions.com.br',
    'access-control-allow-methods': 'GET, POST, OPTIONS',
    'access-control-allow-headers': 'Authorization, Content-Type',
  };
}

function isKnownRoute(method, pathname) {
  return ROUTES.some(([routeMethod, pattern]) => routeMethod === method && pattern.test(pathname));
}

function requiresAdmin(method, pathname) {
  if (method === 'GET' && pathname.startsWith('/api/sales/conversations')) return true;
  if (method === 'GET' && pathname === '/api/sales/crm/cards') return true;
  if (pathname.endsWith('/assume') || pathname.endsWith('/finish')) return true;
  if (pathname === '/api/sales/telegram/alert') return true;
  return false;
}

function hasAdminAccess(request, env) {
  const expected = env.SALES_ADMIN_TOKEN;
  if (!expected) return false;
  const authorization = request.headers.get('authorization') || '';
  return authorization === `Bearer ${expected}`;
}

function getDatabase(env) {
  return env.D1_DATABASE || null;
}

function safeJsonString(value) {
  if (value === undefined || value === null) return null;
  try {
    return JSON.stringify(value).slice(0, 4000);
  } catch {
    return null;
  }
}

function hasTelegramConfig(env) {
  return Boolean(env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID);
}

async function sendTelegramAlert(env, text) {
  if (!hasTelegramConfig(env)) {
    return { attempted: false, sent: false };
  }

  try {
    const response = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        chat_id: env.TELEGRAM_CHAT_ID,
        text,
        disable_web_page_preview: true,
      }),
    });

    return { attempted: true, sent: response.ok };
  } catch {
    return { attempted: true, sent: false };
  }
}

function formatStartAlert({ conversationId, source, initialMessage, lead }) {
  return [
    'Novo atendimento iniciado',
    '',
    `Origem: ${source || 'site'}`,
    lead?.interest ? `Interesse: ${lead.interest}` : null,
    lead?.name ? `Nome: ${lead.name}` : null,
    lead?.whatsapp ? `WhatsApp: ${lead.whatsapp}` : null,
    lead?.email ? `E-mail: ${lead.email}` : null,
    initialMessage ? `Mensagem: ${initialMessage}` : null,
    `Conversation ID: ${conversationId}`,
  ].filter(Boolean).join('\n');
}

function formatMessageAlert({ conversationId, message }) {
  return [
    'Nova mensagem de lead',
    '',
    `Conversation ID: ${conversationId}`,
    `Mensagem: ${message}`,
  ].join('\n');
}

async function handleStart(request, env, headers) {
  const db = getDatabase(env);
  if (!db) return errorResponse('D1_DATABASE não configurado', 500, headers);

  const payload = await readJson(request);
  if (!payload) return errorResponse('JSON inválido', 400, headers);

  const visitorId = sanitizeText(payload.visitorId, 120);
  if (!visitorId) return errorResponse('visitorId é obrigatório', 400, headers);

  const now = new Date().toISOString();
  const conversationId = createId('sales_conv');
  const source = sanitizeText(payload.source, 80) || 'site';
  const pageUrl = sanitizeText(payload.pageUrl, 500);
  const initialMessage = sanitizeText(payload.initialMessage, 2000);
  const rawLead = payload.lead && typeof payload.lead === 'object' ? payload.lead : null;
  const lead = rawLead ? {
    name: sanitizeText(rawLead.name, 120),
    whatsapp: sanitizeText(rawLead.whatsapp, 40),
    email: sanitizeText(rawLead.email, 160),
    interest: sanitizeText(rawLead.interest, 160),
  } : null;
  const hasLead = Boolean(lead && (lead.name || lead.whatsapp || lead.email || lead.interest));
  const leadId = hasLead ? createId('sales_lead') : null;
  const messageId = initialMessage ? createId('sales_msg') : null;

  await db.prepare(`
    INSERT INTO sales_conversations (id, status, visitor_id, source, page_url, current_intent, created_at, updated_at)
    VALUES (?, 'bot_active', ?, ?, ?, ?, ?, ?)
  `).bind(conversationId, visitorId, source, pageUrl, lead?.interest || null, now, now).run();

  if (hasLead) {
    await db.prepare(`
      INSERT INTO sales_leads (id, conversation_id, name, whatsapp, email, service_interest, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).bind(leadId, conversationId, lead.name, lead.whatsapp, lead.email, lead.interest, now, now).run();
  }

  if (initialMessage) {
    await db.prepare(`
      INSERT INTO sales_messages (id, conversation_id, sender, message, metadata_json, created_at)
      VALUES (?, ?, 'lead', ?, ?, ?)
    `).bind(messageId, conversationId, initialMessage, safeJsonString({ pageUrl, source }), now).run();
  }

  const telegram = hasLead || initialMessage
    ? await sendTelegramAlert(env, formatStartAlert({ conversationId, source, initialMessage, lead }))
    : { attempted: false, sent: false };

  return jsonResponse({
    ok: true,
    conversationId,
    leadId,
    status: 'bot_active',
    telegram,
  }, 200, headers);
}

async function handleMessage(request, env, headers) {
  const db = getDatabase(env);
  if (!db) return errorResponse('D1_DATABASE não configurado', 500, headers);

  const payload = await readJson(request);
  if (!payload) return errorResponse('JSON inválido', 400, headers);

  const conversationId = sanitizeText(payload.conversationId, 160);
  if (!conversationId) return errorResponse('conversationId é obrigatório', 400, headers);

  const sender = sanitizeText(payload.sender, 40);
  if (!sender) return errorResponse('sender é obrigatório', 400, headers);
  if (!isValidSender(sender)) return errorResponse('sender inválido', 400, headers);

  const message = sanitizeText(payload.message, 2000);
  if (!message) return errorResponse('message é obrigatório', 400, headers);

  const conversation = await db.prepare('SELECT id FROM sales_conversations WHERE id = ?').bind(conversationId).first();
  if (!conversation) return errorResponse('Conversa não encontrada', 404, headers);

  const now = new Date().toISOString();
  const messageId = createId('sales_msg');
  const metadata = safeJsonString(payload.metadata);

  await db.prepare(`
    INSERT INTO sales_messages (id, conversation_id, sender, message, metadata_json, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `).bind(messageId, conversationId, sender, message, metadata, now).run();

  await db.prepare('UPDATE sales_conversations SET updated_at = ? WHERE id = ?').bind(now, conversationId).run();

  const telegram = sender === 'lead'
    ? await sendTelegramAlert(env, formatMessageAlert({ conversationId, message }))
    : { attempted: false, sent: false };

  return jsonResponse({
    ok: true,
    messageId,
    conversationId,
    telegram,
  }, 200, headers);
}

async function handleSalesRequest(request, env) {
  const url = new URL(request.url);
  const headers = corsHeaders(env);

  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers });
  }

  if (!isKnownRoute(request.method, url.pathname)) {
    return errorResponse('Route not found.', 404, headers);
  }

  if (requiresAdmin(request.method, url.pathname) && !hasAdminAccess(request, env)) {
    return errorResponse('Unauthorized.', 401, headers);
  }

  if (request.method === 'POST' && url.pathname === '/api/sales/conversations/start') {
    return handleStart(request, env, headers);
  }

  if (request.method === 'POST' && url.pathname === '/api/sales/conversations/message') {
    return handleMessage(request, env, headers);
  }

  return errorResponse('Sales automation endpoint planned but not implemented yet.', 501, headers);
}

export default {
  fetch(request, env) {
    return handleSalesRequest(request, env);
  },
};
