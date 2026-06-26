const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Telegram-Webhook-Secret',
  'Access-Control-Max-Age': '86400',
};

const SENDERS = new Set(['lead', 'bot', 'human', 'system']);
const CRM_STAGES = [
  { stage: 'novo_lead', title: 'Novo Lead' },
  { stage: 'qualificacao', title: 'Qualificacao' },
  { stage: 'atendimento', title: 'Atendimento' },
  { stage: 'proposta', title: 'Proposta' },
  { stage: 'follow_up', title: 'Follow-up' },
  { stage: 'ganho', title: 'Ganho' },
  { stage: 'perdido', title: 'Perdido' },
];
const CRM_STAGE_VALUES = new Set(CRM_STAGES.map((item) => item.stage));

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

      if (path === '/api/sales/telegram/webhook') {
        return requireMethod(request, 'POST') || handleTelegramWebhook(request, env);
      }

      const assumeMatch = path.match(/^\/api\/sales\/conversations\/([^/]+)\/assume$/);
      if (assumeMatch) {
        const methodError = requireMethod(request, 'POST');
        if (methodError) return methodError;
        const authError = requireAdmin(request, env);
        if (authError) return authError;
        return handleAssume(request, env, assumeMatch[1]);
      }

      const finishMatch = path.match(/^\/api\/sales\/conversations\/([^/]+)\/finish$/);
      if (finishMatch) {
        const methodError = requireMethod(request, 'POST');
        if (methodError) return methodError;
        const authError = requireAdmin(request, env);
        if (authError) return authError;
        return handleFinish(request, env, finishMatch[1]);
      }

      const stageMatch = path.match(/^\/api\/sales\/crm\/cards\/([^/]+)\/stage$/);
      if (stageMatch) {
        if (request.method !== 'PATCH' && request.method !== 'POST') {
          return jsonResponse({ ok: false, error: 'Metodo nao permitido. Use PATCH ou POST.' }, 405);
        }
        const authError = requireAdmin(request, env);
        if (authError) return authError;
        return handleMoveCrmCardStage(request, env, stageMatch[1]);
      }

      if (path === '/api/sales/crm/cards') {
        const methodError = requireMethod(request, 'GET');
        if (methodError) return methodError;
        const authError = requireAdmin(request, env);
        if (authError) return authError;
        return handleListCrmCards(env);
      }

      if (path === '/api/sales/crm/kanban') {
        const methodError = requireMethod(request, 'GET');
        if (methodError) return methodError;
        const authError = requireAdmin(request, env);
        if (authError) return authError;
        return handleKanban(env);
      }

      const conversationMatch = path.match(/^\/api\/sales\/conversations(?:\/([^/]+))?$/);
      if (conversationMatch) {
        const methodError = requireMethod(request, 'GET');
        if (methodError) return methodError;
        const authError = requireAdmin(request, env);
        if (authError) return authError;
        return conversationMatch[1]
          ? handleGetConversation(env, conversationMatch[1])
          : handleListConversations(env);
      }

      return jsonResponse({ ok: false, error: 'Rota nao encontrada.' }, 404);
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
  if (!visitorId) return errorResponse('visitorId e obrigatorio');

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
          ).bind(messageId, conversationId, initialMessage, safeJsonStringify({ source: 'initialMessage' })),
        ]
      : []),
  ]);

  const telegram = await sendTelegramAlert(
    env,
    formatStartAlert({ conversationId, source, initialMessage, lead }),
    conversationId,
  );

  return jsonResponse({
    ok: true,
    conversationId,
    leadId,
    status: 'bot_active',
    telegram,
  });
}

async function handleMessage(request, env) {
  const dbError = requireDatabase(env);
  if (dbError) return dbError;

  const payload = await readJson(request);

  const conversationId = sanitizeText(payload.conversationId, 160);
  if (!conversationId) return errorResponse('conversationId e obrigatorio');

  const sender = sanitizeText(payload.sender, 40);
  if (!sender) return errorResponse('sender e obrigatorio');
  if (!SENDERS.has(sender)) return errorResponse('sender invalido');

  const message = sanitizeText(payload.message, 2000);
  if (!message) return errorResponse('message e obrigatorio');

  const existing = await getConversation(env.D1_DATABASE, conversationId);
  if (!existing) return errorResponse('Conversa nao encontrada', 404);
  if (existing.status === 'finished') {
    return jsonResponse({ ok: false, status: 'finished', error: 'Atendimento ja encerrado' }, 409);
  }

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

  const telegram = sender === 'lead'
    ? await sendTelegramAlert(env, formatMessageAlert({ conversationId, message }), conversationId)
    : { attempted: false, sent: false };

  return jsonResponse({
    ok: true,
    messageId,
    conversationId,
    telegram,
  });
}

async function handleAssume(request, env, conversationId) {
  const dbError = requireDatabase(env);
  if (dbError) return dbError;

  const payload = await readJson(request);
  const actor = sanitizeText(payload.actor, 120) || 'admin';
  const result = await assumeConversation(env.D1_DATABASE, conversationId, actor);
  if (!result.ok) return errorResponse(result.error, result.status || 400);

  return jsonResponse({ ok: true, conversationId, status: 'human_active' });
}

async function handleFinish(request, env, conversationId) {
  const dbError = requireDatabase(env);
  if (dbError) return dbError;

  const payload = await readJson(request);
  const actor = sanitizeText(payload.actor, 120) || 'admin';
  const result = await finishConversation(env.D1_DATABASE, conversationId, payload, actor);
  if (!result.ok) return errorResponse(result.error, result.status || 400);

  return jsonResponse({
    ok: true,
    conversationId,
    status: 'finished',
    card: result.card,
    reusedExistingCard: result.reusedExistingCard,
  });
}

async function handleListConversations(env) {
  const dbError = requireDatabase(env);
  if (dbError) return dbError;

  const result = await env.D1_DATABASE.prepare(
    `SELECT c.*, l.name AS lead_name, l.whatsapp AS lead_whatsapp, l.email AS lead_email, l.interest
     FROM sales_conversations c
     LEFT JOIN sales_leads l ON l.conversation_id = c.id
     ORDER BY c.updated_at DESC
     LIMIT 100`,
  ).all();

  return jsonResponse({ ok: true, conversations: result.results || [] });
}

async function handleGetConversation(env, conversationId) {
  const dbError = requireDatabase(env);
  if (dbError) return dbError;

  const conversation = await getConversation(env.D1_DATABASE, conversationId);
  if (!conversation) return errorResponse('Conversa nao encontrada', 404);

  const lead = await getLeadByConversation(env.D1_DATABASE, conversationId);
  const messages = await env.D1_DATABASE.prepare(
    `SELECT id, sender, message, metadata, created_at
     FROM sales_messages
     WHERE conversation_id = ?
     ORDER BY created_at ASC`,
  ).bind(conversationId).all();
  const auditLogs = await env.D1_DATABASE.prepare(
    `SELECT id, action, actor, metadata, created_at
     FROM sales_audit_logs
     WHERE conversation_id = ?
     ORDER BY created_at ASC`,
  ).bind(conversationId).all();

  return jsonResponse({
    ok: true,
    conversation,
    lead,
    messages: messages.results || [],
    auditLogs: auditLogs.results || [],
  });
}

async function handleListCrmCards(env) {
  const dbError = requireDatabase(env);
  if (dbError) return dbError;

  const result = await env.D1_DATABASE.prepare(
    `SELECT *
     FROM sales_crm_cards
     ORDER BY COALESCE(stage_updated_at, updated_at, created_at) DESC`,
  ).all();

  return jsonResponse({
    ok: true,
    cards: (result.results || []).map(cardFromRow),
  });
}

async function handleKanban(env) {
  const dbError = requireDatabase(env);
  if (dbError) return dbError;

  const result = await env.D1_DATABASE.prepare(
    `SELECT *
     FROM sales_crm_cards
     ORDER BY COALESCE(stage_updated_at, updated_at, created_at) DESC`,
  ).all();

  const cards = (result.results || []).map(cardFromRow);
  const columns = CRM_STAGES.map(({ stage, title }) => ({
    stage,
    title,
    cards: cards.filter((card) => card.stage === stage),
  }));

  return jsonResponse({ ok: true, columns });
}

async function handleMoveCrmCardStage(request, env, cardId) {
  const dbError = requireDatabase(env);
  if (dbError) return dbError;

  const payload = await readJson(request);
  const stage = normalizeStage(payload.stage);
  if (!stage) return errorResponse(`stage invalido. Use um de: ${Array.from(CRM_STAGE_VALUES).join(', ')}`);

  const card = await env.D1_DATABASE.prepare('SELECT * FROM sales_crm_cards WHERE id = ? LIMIT 1').bind(cardId).first();
  if (!card) return errorResponse('Card nao encontrado', 404);

  const actor = sanitizeText(payload.actor, 120) || 'admin';
  const note = sanitizeText(payload.note, 1000);
  const lostReason = stage === 'perdido' ? sanitizeText(payload.lostReason, 1000) : null;

  await env.D1_DATABASE.batch([
    env.D1_DATABASE.prepare(
      `UPDATE sales_crm_cards
       SET stage = ?,
           stage_updated_at = datetime('now'),
           updated_at = datetime('now'),
           won_at = CASE WHEN ? = 'ganho' THEN COALESCE(won_at, datetime('now')) ELSE NULL END,
           lost_reason = CASE WHEN ? = 'perdido' THEN ? ELSE NULL END
       WHERE id = ?`,
    ).bind(stage, stage, stage, lostReason, cardId),
    auditLogStatement(env.D1_DATABASE, {
      conversationId: card.conversation_id,
      action: 'crm_stage_changed',
      actor,
      metadata: { cardId, previousStage: card.stage || 'novo_lead', newStage: stage, note },
    }),
  ]);

  return jsonResponse({ ok: true, cardId, stage });
}

async function handleTelegramWebhook(request, env) {
  const dbError = requireDatabase(env);
  if (dbError) return dbError;

  const secretError = requireTelegramWebhookSecret(request, env);
  if (secretError) return secretError;

  const payload = await readJson(request);
  const callback = isObject(payload.callback_query) ? payload.callback_query : null;
  const callbackData = sanitizeText(callback?.data, 220);

  if (!callbackData) {
    return jsonResponse({ ok: true });
  }

  const [action, ...idParts] = callbackData.split(':');
  const conversationId = sanitizeText(idParts.join(':'), 180);
  if (!conversationId) {
    await answerCallbackQuery(env, callback.id, 'Acao invalida.');
    return jsonResponse({ ok: true });
  }

  let answerText = 'Acao processada.';

  if (action === 'assume') {
    const result = await assumeConversation(env.D1_DATABASE, conversationId, 'telegram');
    answerText = result.ok ? 'Atendimento assumido.' : result.error || 'Nao foi possivel assumir.';
  } else if (action === 'finish') {
    const result = await finishConversation(env.D1_DATABASE, conversationId, {}, 'telegram');
    answerText = result.ok ? 'Atendimento encerrado.' : result.error || 'Nao foi possivel encerrar.';
  } else if (action === 'details') {
    await writeAuditLog(env.D1_DATABASE, {
      conversationId,
      action: 'telegram_details_requested',
      actor: 'telegram',
      metadata: {
        telegramUserId: callback?.from?.id || null,
        telegramFirstName: callback?.from?.first_name || null,
      },
    });
    answerText = 'Detalhes registrados para consulta no painel.';
  } else {
    answerText = 'Acao desconhecida.';
  }

  await answerCallbackQuery(env, callback.id, answerText);
  return jsonResponse({ ok: true });
}

async function assumeConversation(db, conversationId, actor) {
  const conversation = await getConversation(db, conversationId);
  if (!conversation) return { ok: false, status: 404, error: 'Conversa nao encontrada' };
  if (conversation.status === 'finished') {
    return { ok: false, status: 409, error: 'Atendimento ja encerrado' };
  }

  await db.batch([
    db.prepare(
      `UPDATE sales_conversations
       SET status = 'human_active', updated_at = datetime('now')
       WHERE id = ?`,
    ).bind(conversationId),
    auditLogStatement(db, {
      conversationId,
      action: 'conversation_assumed',
      actor,
      metadata: { previousStatus: conversation.status },
    }),
  ]);

  return { ok: true };
}

async function finishConversation(db, conversationId, payload = {}, actor = 'admin') {
  const conversation = await getConversation(db, conversationId);
  if (!conversation) return { ok: false, status: 404, error: 'Conversa nao encontrada' };

  const existingCard = await getCrmCardByConversation(db, conversationId);

  await db.batch([
    db.prepare(
      `UPDATE sales_conversations
       SET status = 'finished',
           finished_at = COALESCE(finished_at, datetime('now')),
           updated_at = datetime('now')
       WHERE id = ?`,
    ).bind(conversationId),
    auditLogStatement(db, {
      conversationId,
      action: 'conversation_finished',
      actor,
      metadata: { reusedExistingCard: Boolean(existingCard) },
    }),
  ]);

  if (existingCard) {
    return { ok: true, card: cardFromRow(existingCard), reusedExistingCard: true };
  }

  const lead = await getLeadByConversation(db, conversationId);
  const messages = await getMessagesByConversation(db, conversationId);
  const cardId = createId('sales_card');
  const summary = sanitizeText(payload.summary, 2000) || buildConversationSummary(lead, messages);
  const temperature = sanitizeText(payload.temperature, 40) || 'morno';
  const nextAction = sanitizeText(payload.nextAction, 300);
  const owner = sanitizeText(payload.owner, 120) || actor;
  const stage = normalizeStage(payload.stage) || 'novo_lead';
  const title = sanitizeText(payload.title, 160) || lead?.name || lead?.interest || 'Novo lead';

  await db.batch([
    db.prepare(
      `INSERT INTO sales_crm_cards (
        id,
        conversation_id,
        lead_id,
        title,
        lead_name,
        lead_whatsapp,
        lead_email,
        interest,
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
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'novo', ?, datetime('now'), ?, ?, datetime('now'), datetime('now'))`,
    ).bind(
      cardId,
      conversationId,
      lead?.id || null,
      title,
      lead?.name || null,
      lead?.whatsapp || null,
      lead?.email || null,
      lead?.interest || null,
      summary,
      temperature,
      stage,
      nextAction,
      owner,
    ),
    auditLogStatement(db, {
      conversationId,
      action: 'crm_card_created',
      actor,
      metadata: { cardId, stage },
    }),
  ]);

  const card = await db.prepare('SELECT * FROM sales_crm_cards WHERE id = ? LIMIT 1').bind(cardId).first();
  return { ok: true, card: cardFromRow(card), reusedExistingCard: false };
}

async function sendTelegramAlert(env, text, conversationId) {
  if (!env?.TELEGRAM_BOT_TOKEN || !env?.TELEGRAM_CHAT_ID) {
    return { attempted: false, sent: false };
  }

  try {
    const body = {
      chat_id: env.TELEGRAM_CHAT_ID,
      text,
      disable_web_page_preview: true,
    };

    if (conversationId) {
      body.reply_markup = {
        inline_keyboard: [
          [{ text: 'Assumir atendimento', callback_data: `assume:${conversationId}` }],
          [{ text: 'Encerrar atendimento', callback_data: `finish:${conversationId}` }],
          [{ text: 'Ver detalhes', callback_data: `details:${conversationId}` }],
        ],
      };
    }

    const response = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    return { attempted: true, sent: response.ok };
  } catch (error) {
    console.error('telegram send failed', error);
    return { attempted: true, sent: false };
  }
}

async function answerCallbackQuery(env, callbackQueryId, text) {
  if (!env?.TELEGRAM_BOT_TOKEN || !callbackQueryId) return { attempted: false, sent: false };

  try {
    const response = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/answerCallbackQuery`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        callback_query_id: callbackQueryId,
        text,
      }),
    });

    return { attempted: true, sent: response.ok };
  } catch (error) {
    console.error('telegram callback answer failed', error);
    return { attempted: true, sent: false };
  }
}

function formatStartAlert({ conversationId, source, initialMessage, lead }) {
  return [
    'Novo atendimento iniciado na Cout Solutions.',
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
    'Nova mensagem de lead na Cout Solutions.',
    '',
    `Mensagem: ${message}`,
    `Conversation ID: ${conversationId}`,
  ].join('\n');
}

function buildConversationSummary(lead, messages) {
  const leadParts = [
    lead?.name ? `Lead: ${lead.name}` : 'Lead sem nome',
    lead?.whatsapp ? `WhatsApp: ${lead.whatsapp}` : null,
    lead?.email ? `E-mail: ${lead.email}` : null,
    lead?.interest ? `Interesse: ${lead.interest}` : null,
  ].filter(Boolean);

  const lastMessage = messages.findLast ? messages.findLast((item) => item.sender === 'lead') : [...messages].reverse().find((item) => item.sender === 'lead');
  if (lastMessage?.message) leadParts.push(`Ultima mensagem: ${lastMessage.message}`);

  return leadParts.join(' | ').slice(0, 2000) || 'Atendimento finalizado.';
}

async function getConversation(db, conversationId) {
  return db.prepare('SELECT * FROM sales_conversations WHERE id = ? LIMIT 1').bind(conversationId).first();
}

async function getLeadByConversation(db, conversationId) {
  return db.prepare(
    `SELECT *
     FROM sales_leads
     WHERE conversation_id = ?
     ORDER BY created_at ASC
     LIMIT 1`,
  ).bind(conversationId).first();
}

async function getMessagesByConversation(db, conversationId) {
  const result = await db.prepare(
    `SELECT *
     FROM sales_messages
     WHERE conversation_id = ?
     ORDER BY created_at ASC`,
  ).bind(conversationId).all();
  return result.results || [];
}

async function getCrmCardByConversation(db, conversationId) {
  return db.prepare(
    `SELECT *
     FROM sales_crm_cards
     WHERE conversation_id = ?
     ORDER BY created_at ASC
     LIMIT 1`,
  ).bind(conversationId).first();
}

function auditLogStatement(db, { conversationId, action, actor, metadata }) {
  return db.prepare(
    `INSERT INTO sales_audit_logs (id, conversation_id, action, actor, metadata, created_at)
     VALUES (?, ?, ?, ?, ?, datetime('now'))`,
  ).bind(createId('sales_audit'), conversationId || null, action, actor || 'system', safeJsonStringify(metadata || {}));
}

async function writeAuditLog(db, entry) {
  await auditLogStatement(db, entry).run();
}

function cardFromRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    conversationId: row.conversation_id,
    leadId: row.lead_id,
    title: row.title || row.lead_name || row.interest || 'Novo lead',
    leadName: row.lead_name || null,
    leadWhatsapp: row.lead_whatsapp || null,
    leadEmail: row.lead_email || null,
    interest: row.interest || null,
    summary: row.summary || null,
    temperature: row.temperature || null,
    status: row.status || null,
    stage: row.stage || 'novo_lead',
    nextAction: row.next_action || null,
    owner: row.owner || null,
    lostReason: row.lost_reason || null,
    wonAt: row.won_at || null,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    stageUpdatedAt: row.stage_updated_at || null,
  };
}

function normalizeStage(stage) {
  const normalized = sanitizeText(stage, 40) || null;
  if (!normalized) return null;
  return CRM_STAGE_VALUES.has(normalized) ? normalized : null;
}

function requireMethod(request, method) {
  if (request.method === method) return null;
  return jsonResponse({ ok: false, error: `Metodo nao permitido. Use ${method}.` }, 405);
}

function requireDatabase(env) {
  if (env?.D1_DATABASE) return null;
  return jsonResponse({ ok: false, error: 'D1_DATABASE nao configurado.' }, 500);
}

function requireAdmin(request, env) {
  const expectedToken = env?.SALES_ADMIN_TOKEN;
  if (!expectedToken) {
    return jsonResponse({ ok: false, error: 'SALES_ADMIN_TOKEN nao configurado.' }, 501);
  }

  const authHeader = request.headers.get('Authorization') || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';

  if (token !== expectedToken) {
    return jsonResponse({ ok: false, error: 'Nao autorizado.' }, 401);
  }

  return null;
}

function requireTelegramWebhookSecret(request, env) {
  const expectedSecret = env?.TELEGRAM_WEBHOOK_SECRET;
  if (!expectedSecret) return null;

  const receivedSecret = request.headers.get('X-Telegram-Webhook-Secret') || '';
  if (receivedSecret !== expectedSecret) {
    return jsonResponse({ ok: false, error: 'Nao autorizado.' }, 401);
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
  return `${prefix}_${randomId.replace(/-/g, '')}`;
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
