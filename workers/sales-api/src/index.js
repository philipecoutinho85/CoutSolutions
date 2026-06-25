const ROUTES = [
  ['POST', /^\/api\/sales\/conversations\/start$/],
  ['POST', /^\/api\/sales\/conversations\/message$/],
  ['POST', /^\/api\/sales\/conversations\/([^/]+)\/assume$/],
  ['POST', /^\/api\/sales\/conversations\/([^/]+)\/finish$/],
  ['GET', /^\/api\/sales\/conversations$/],
  ['GET', /^\/api\/sales\/conversations\/([^/]+)$/],
  ['GET', /^\/api\/sales\/crm\/cards$/],
  ['GET', /^\/api\/sales\/crm\/kanban$/],
  ['PATCH', /^\/api\/sales\/crm\/cards\/([^/]+)\/stage$/],
  ['POST', /^\/api\/sales\/crm\/cards\/([^/]+)\/stage$/],
  ['POST', /^\/api\/sales\/telegram\/alert$/],
];

const PUBLIC_SENDERS = ['lead', 'bot', 'human', 'system'];
const CRM_STAGES = [
  { stage: 'novo_lead', title: 'Novo Lead' },
  { stage: 'qualificacao', title: 'Qualifica\u00e7\u00e3o' },
  { stage: 'atendimento', title: 'Atendimento' },
  { stage: 'proposta', title: 'Proposta' },
  { stage: 'follow_up', title: 'Follow-up' },
  { stage: 'ganho', title: 'Ganho' },
  { stage: 'perdido', title: 'Perdido' },
];
const CRM_STAGE_VALUES = CRM_STAGES.map((item) => item.stage);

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
    'access-control-allow-methods': 'GET, POST, PATCH, OPTIONS',
    'access-control-allow-headers': 'Authorization, Content-Type',
  };
}

function isKnownRoute(method, pathname) {
  return ROUTES.some(([routeMethod, pattern]) => routeMethod === method && pattern.test(pathname));
}

function requiresAdmin(method, pathname) {
  if (method === 'GET' && pathname.startsWith('/api/sales/conversations')) return true;
  if (method === 'GET' && pathname === '/api/sales/crm/cards') return true;
  if (method === 'GET' && pathname === '/api/sales/crm/kanban') return true;
  if (/^\/api\/sales\/crm\/cards\/[^/]+\/stage$/.test(pathname)) return true;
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

function normalizeStage(stage) {
  const normalized = sanitizeText(stage, 40) || 'novo_lead';
  return CRM_STAGE_VALUES.includes(normalized) ? normalized : null;
}

function cardFromRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    conversationId: row.conversation_id,
    leadId: row.lead_id,
    leadName: row.lead_name || null,
    leadWhatsapp: row.lead_whatsapp || null,
    leadEmail: row.lead_email || null,
    interest: row.interest || null,
    title: row.title,
    summary: row.summary,
    temperature: row.temperature,
    stage: row.stage || 'novo_lead',
    status: row.status,
    nextAction: row.next_action,
    owner: row.owner,
    lostReason: row.lost_reason || null,
    wonAt: row.won_at || null,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    stageUpdatedAt: row.stage_updated_at || null,
  };
}

async function getCrmCard(db, cardId) {
  return db.prepare(`
    SELECT
      card.*,
      lead.name AS lead_name,
      lead.whatsapp AS lead_whatsapp,
      lead.email AS lead_email,
      lead.service_interest AS interest
    FROM sales_crm_cards card
    LEFT JOIN sales_leads lead ON lead.id = card.lead_id
    WHERE card.id = ?
  `).bind(cardId).first();
}

async function getCrmCardByConversation(db, conversationId) {
  return db.prepare(`
    SELECT
      card.*,
      lead.name AS lead_name,
      lead.whatsapp AS lead_whatsapp,
      lead.email AS lead_email,
      lead.service_interest AS interest
    FROM sales_crm_cards card
    LEFT JOIN sales_leads lead ON lead.id = card.lead_id
    WHERE card.conversation_id = ?
    ORDER BY card.created_at ASC
    LIMIT 1
  `).bind(conversationId).first();
}

async function writeAuditLog(db, { conversationId, actor, action, details, createdAt }) {
  await db.prepare(`
    INSERT INTO sales_audit_logs (id, conversation_id, actor, action, details_json, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `).bind(
    createId('sales_audit'),
    conversationId || null,
    actor || 'admin',
    action,
    safeJsonString(details),
    createdAt || new Date().toISOString()
  ).run();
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

async function handleFinish(request, env, headers, conversationId) {
  const db = getDatabase(env);
  if (!db) return errorResponse('D1_DATABASE nao configurado', 500, headers);

  const payload = (await readJson(request)) || {};

  const stage = normalizeStage(payload.stage);
  if (!stage) return errorResponse(`stage invalido. Use um de: ${CRM_STAGE_VALUES.join(', ')}`, 400, headers);

  const conversation = await db.prepare('SELECT * FROM sales_conversations WHERE id = ?').bind(conversationId).first();
  if (!conversation) return errorResponse('Conversa nao encontrada', 404, headers);

  const now = new Date().toISOString();
  const actor = sanitizeText(payload.actor, 120) || 'admin';
  const existingCard = await getCrmCardByConversation(db, conversationId);

  await db.prepare(`
    UPDATE sales_conversations
    SET status = 'finished', updated_at = ?, finished_at = COALESCE(finished_at, ?)
    WHERE id = ?
  `).bind(now, now, conversationId).run();

  if (existingCard) {
    await writeAuditLog(db, {
      conversationId,
      actor,
      action: 'conversation_finished',
      details: { cardId: existingCard.id, reusedExistingCard: true },
      createdAt: now,
    });

    return jsonResponse({
      ok: true,
      conversationId,
      card: cardFromRow(existingCard),
      reusedExistingCard: true,
    }, 200, headers);
  }

  const lead = await db.prepare(`
    SELECT * FROM sales_leads
    WHERE conversation_id = ?
    ORDER BY created_at ASC
    LIMIT 1
  `).bind(conversationId).first();

  const cardId = createId('sales_card');
  const summary = sanitizeText(payload.summary, 2000)
    || sanitizeText(conversation.current_intent, 500)
    || 'Atendimento finalizado.';
  const temperature = sanitizeText(payload.temperature, 40) || 'morno';
  const nextAction = sanitizeText(payload.nextAction, 300);
  const owner = sanitizeText(payload.owner, 120);
  const title = lead?.name
    || lead?.service_interest
    || sanitizeText(payload.title, 160)
    || 'Novo lead';

  await db.prepare(`
    INSERT INTO sales_crm_cards (
      id,
      conversation_id,
      lead_id,
      title,
      summary,
      temperature,
      status,
      stage,
      stage_updated_at,
      next_action,
      owner,
      created_at,
      updated_at
    )
    VALUES (?, ?, ?, ?, ?, ?, 'novo', ?, ?, ?, ?, ?, ?)
  `).bind(
    cardId,
    conversationId,
    lead?.id || null,
    title,
    summary,
    temperature,
    stage,
    now,
    nextAction,
    owner,
    now,
    now
  ).run();

  await writeAuditLog(db, {
    conversationId,
    actor,
    action: 'conversation_finished',
    details: { cardId, stage },
    createdAt: now,
  });

  const card = await getCrmCard(db, cardId);

  return jsonResponse({
    ok: true,
    conversationId,
    card: cardFromRow(card),
    reusedExistingCard: false,
  }, 200, headers);
}

async function handleListCrmCards(env, headers) {
  const db = getDatabase(env);
  if (!db) return errorResponse('D1_DATABASE nao configurado', 500, headers);

  const result = await db.prepare(`
    SELECT
      card.*,
      lead.name AS lead_name,
      lead.whatsapp AS lead_whatsapp,
      lead.email AS lead_email,
      lead.service_interest AS interest
    FROM sales_crm_cards card
    LEFT JOIN sales_leads lead ON lead.id = card.lead_id
    ORDER BY card.stage_updated_at DESC, card.updated_at DESC
  `).all();

  return jsonResponse({
    ok: true,
    cards: (result.results || []).map(cardFromRow),
  }, 200, headers);
}

async function handleKanban(env, headers) {
  const db = getDatabase(env);
  if (!db) return errorResponse('D1_DATABASE nao configurado', 500, headers);

  const result = await db.prepare(`
    SELECT
      card.*,
      lead.name AS lead_name,
      lead.whatsapp AS lead_whatsapp,
      lead.email AS lead_email,
      lead.service_interest AS interest
    FROM sales_crm_cards card
    LEFT JOIN sales_leads lead ON lead.id = card.lead_id
    ORDER BY card.stage_updated_at DESC, card.updated_at DESC
  `).all();

  const cards = (result.results || []).map(cardFromRow);
  const columns = CRM_STAGES.map(({ stage, title }) => ({
    stage,
    title,
    cards: cards.filter((card) => card.stage === stage),
  }));

  return jsonResponse({ ok: true, columns }, 200, headers);
}

async function handleMoveCrmCardStage(request, env, headers, cardId) {
  const db = getDatabase(env);
  if (!db) return errorResponse('D1_DATABASE nao configurado', 500, headers);

  const payload = await readJson(request);
  if (!payload) return errorResponse('JSON invalido', 400, headers);

  const stage = normalizeStage(payload.stage);
  if (!stage) return errorResponse(`stage invalido. Use um de: ${CRM_STAGE_VALUES.join(', ')}`, 400, headers);

  const card = await db.prepare('SELECT * FROM sales_crm_cards WHERE id = ?').bind(cardId).first();
  if (!card) return errorResponse('Card nao encontrado', 404, headers);

  const now = new Date().toISOString();
  const actor = sanitizeText(payload.actor, 120) || 'admin';
  const note = sanitizeText(payload.note, 1000);
  const lostReason = stage === 'perdido' ? sanitizeText(payload.lostReason, 1000) : null;

  await db.prepare(`
    UPDATE sales_crm_cards
    SET
      stage = ?,
      stage_updated_at = ?,
      updated_at = ?,
      won_at = CASE WHEN ? = 'ganho' THEN COALESCE(won_at, ?) ELSE won_at END,
      lost_reason = CASE WHEN ? = 'perdido' THEN ? ELSE lost_reason END
    WHERE id = ?
  `).bind(stage, now, now, stage, now, stage, lostReason, cardId).run();

  await writeAuditLog(db, {
    conversationId: card.conversation_id,
    actor,
    action: 'crm_stage_changed',
    details: {
      cardId,
      previousStage: card.stage || 'novo_lead',
      newStage: stage,
      note,
    },
    createdAt: now,
  });

  return jsonResponse({
    ok: true,
    cardId,
    stage,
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

  const finishMatch = url.pathname.match(/^\/api\/sales\/conversations\/([^/]+)\/finish$/);
  if (request.method === 'POST' && finishMatch) {
    return handleFinish(request, env, headers, finishMatch[1]);
  }

  if (request.method === 'GET' && url.pathname === '/api/sales/crm/cards') {
    return handleListCrmCards(env, headers);
  }

  if (request.method === 'GET' && url.pathname === '/api/sales/crm/kanban') {
    return handleKanban(env, headers);
  }

  const stageMatch = url.pathname.match(/^\/api\/sales\/crm\/cards\/([^/]+)\/stage$/);
  if ((request.method === 'PATCH' || request.method === 'POST') && stageMatch) {
    return handleMoveCrmCardStage(request, env, headers, stageMatch[1]);
  }

  return errorResponse('Sales automation endpoint planned but not implemented yet.', 501, headers);
}

export default {
  fetch(request, env) {
    return handleSalesRequest(request, env);
  },
};
