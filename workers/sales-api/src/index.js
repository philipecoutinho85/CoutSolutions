const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Access-Control-Max-Age': '86400',
};

const SENDERS = new Set(['lead', 'bot', 'human', 'system']);

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, '') || '/';

    try {
      if (path === '/api/sales/conversations/start') {
        return requireMethod(request, 'POST') || handleStart(request, env);
      }

      if (path === '/api/sales/conversations/message') {
        return requireMethod(request, 'POST') || handleMessage(request, env);
      }

      if (path.startsWith('/api/sales/conversations') || path.startsWith('/api/sales/crm')) {
        const authError = requireAdmin(request, env);
        if (authError) return authError;
        return jsonResponse({ ok: false, error: 'Endpoint planejado, ainda não implementado.' }, 501);
      }

      return jsonResponse({ ok: false, error: 'Rota não encontrada.' }, 404);
    } catch (error) {
      console.error('sales-api error', error);
      return jsonResponse({ ok: false, error: 'Erro interno no Worker.' }, 500);
    }
  },
};

async function handleStart(request, env) {
  const dbError = requireDatabase(env);
  if (dbError) return dbError;

  const payload = await readJson(request);

  const visitorId = sanitizeText(payload.visitorId, 120);
  if (!visitorId) return errorResponse('visitorId é obrigatório');

  const source = sanitizeText(payload.source, 80) || 'site';
  const pageUrl = sanitizeText(payload.pageUrl, 500);
  const initialMessage = sanitizeText(payload.initialMessage, 2000);
  const leadPayload = isObject(payload.lead) ? payload.lead : {};

  const lead = {
    name: sanitizeText(leadPayload.name, 120),
    whatsapp: sanitizeText(leadPayload.whatsapp, 40),
    email: sanitizeText(leadPayload.email, 160),
    interest: sanitizeText(leadPayload.interest, 160),
  };

  const conversationId = createId('sales_conv');
  const messageId = initialMessage ? createId('sales_msg') : null;
  const hasLead = Boolean(lead.name || lead.whatsapp || lead.email || lead.interest);
  const leadId = hasLead ? createId('sales_lead') : null;

  await env.D1_DATABASE.batch([
    env.D1_DATABASE.prepare(
      `INSERT INTO sales_conversations (id, visitor_id, source, page_url, status, created_at, updated_at)
       VALUES (?, ?, ?, ?, 'bot_active', datetime('now'), datetime('now'))`,
    ).bind(conversationId, visitorId, source, pageUrl),
    ...(hasLead
      ? [
          env.D1_DATABASE.prepare(
            `INSERT INTO sales_leads (id, conversation_id, name, whatsapp, email, interest, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))`,
          ).bind(leadId, conversationId, lead.name, lead.whatsapp, lead.email, lead.interest),
        ]
      : []),
    ...(initialMessage
      ? [
          env.D1_DATABASE.prepare(
            `INSERT INTO sales_messages (id, conversation_id, sender, message, metadata, created_at)
             VALUES (?, ?, 'lead', ?, ?, datetime('now'))`,
          ).bind(messageId, conversationId, initialMessage, JSON.stringify({ source: 'initialMessage' })),
        ]
      : []),
  ]);

  return jsonResponse({
    ok: true,
    conversationId,
    leadId,
    status: 'bot_active',
    notification: { attempted: false, sent: false },
  });
}

async function handleMessage(request, env) {
  const dbError = requireDatabase(env);
  if (dbError) return dbError;

  const payload = await readJson(request);

  const conversationId = sanitizeText(payload.conversationId, 160);
  if (!conversationId) return errorResponse('conversationId é obrigatório');

  const sender = sanitizeText(payload.sender, 40);
  if (!sender) return errorResponse('sender é obrigatório');
  if (!SENDERS.has(sender)) return errorResponse('sender inválido');

  const message = sanitizeText(payload.message, 2000);
  if (!message) return errorResponse('message é obrigatório');

  const existing = await env.D1_DATABASE.prepare(
    'SELECT id FROM sales_conversations WHERE id = ? LIMIT 1',
  ).bind(conversationId).first();

  if (!existing) return errorResponse('Conversa não encontrada', 404);

  const messageId = createId('sales_msg');
  const metadata = safeJsonStringify(isObject(payload.metadata) ? payload.metadata : {});

  await env.D1_DATABASE.batch([
    env.D1_DATABASE.prepare(
      `INSERT INTO sales_messages (id, conversation_id, sender, message, metadata, created_at)
       VALUES (?, ?, ?, ?, ?, datetime('now'))`,
    ).bind(messageId, conversationId, sender, message, metadata),
    env.D1_DATABASE.prepare(
      `UPDATE sales_conversations SET updated_at = datetime('now') WHERE id = ?`,
    ).bind(conversationId),
  ]);

  return jsonResponse({
    ok: true,
    messageId,
    conversationId,
    notification: { attempted: false, sent: false },
  });
}

function requireMethod(request, method) {
  if (request.method === method) return null;
  return jsonResponse({ ok: false, error: `Método não permitido. Use ${method}.` }, 405);
}

function requireDatabase(env) {
  if (env?.D1_DATABASE) return null;
  return jsonResponse({ ok: false, error: 'D1_DATABASE não configurado.' }, 500);
}

function requireAdmin(request, env) {
  const expectedToken = env?.SALES_ADMIN_TOKEN;
  if (!expectedToken) {
    return jsonResponse({ ok: false, error: 'SALES_ADMIN_TOKEN não configurado.' }, 501);
  }

  const authHeader = request.headers.get('Authorization') || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';

  if (token !== expectedToken) {
    return jsonResponse({ ok: false, error: 'Não autorizado.' }, 401);
  }

  return null;
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: {
      ...CORS_HEADERS,
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
}

function errorResponse(message, status = 400) {
  return jsonResponse({ ok: false, error: message }, status);
}

async function readJson(request) {
  try {
    return await request.json();
  } catch {
    return {};
  }
}

function sanitizeText(value, maxLength = 500) {
  if (value === undefined || value === null) return null;
  const text = String(value).replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!text) return null;
  return text.slice(0, maxLength);
}

function createId(prefix) {
  const randomId = crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}_${Math.random().toString(36).slice(2)}`;
  return `${prefix}_${randomId}`;
}

function isObject(value) {
  return Boolean(value && typeof value === 'object' && !Array.isArray(value));
}

function safeJsonStringify(value) {
  try {
    return JSON.stringify(value ?? {});
  } catch {
    return '{}';
  }
}
