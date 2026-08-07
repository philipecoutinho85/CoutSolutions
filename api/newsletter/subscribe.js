const BREVO_CONTACTS_ENDPOINT = 'https://api.brevo.com/v3/contacts';

function parseBody(req) {
  if (req.body && typeof req.body === 'object') return Promise.resolve(req.body);
  if (typeof req.body === 'string') {
    try {
      return Promise.resolve(JSON.parse(req.body));
    } catch {
      return Promise.resolve({});
    }
  }

  return new Promise((resolve) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        resolve({});
      }
    });
    req.on('error', () => resolve({}));
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function cleanText(value, maxLength = 120) {
  return String(value || '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLength);
}

async function sendToBrevo(payload, apiKey) {
  const response = await fetch(BREVO_CONTACTS_ENDPOINT, {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'content-type': 'application/json',
      'api-key': apiKey
    },
    body: JSON.stringify(payload)
  });

  const data = await response.json().catch(() => ({}));
  return { ok: response.ok, status: response.status, data };
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, message: 'Método não permitido.' });
  }

  const apiKey = process.env.BREVO_API_KEY;
  const listId = Number(process.env.BREVO_LIST_ID);

  if (!apiKey || !Number.isInteger(listId) || listId <= 0) {
    return res.status(500).json({
      ok: false,
      message: 'Integração temporariamente indisponível.'
    });
  }

  const body = await parseBody(req);
  const name = cleanText(body.name);
  const email = cleanText(body.email, 180).toLowerCase();
  const company = cleanText(body.company);
  const sourcePath = cleanText(body.sourcePath || req.headers.referer || '', 240);
  const articleTitle = cleanText(body.articleTitle, 180);
  const consent = Boolean(body.consent);

  if (!isValidEmail(email)) {
    return res.status(400).json({ ok: false, message: 'Informe um e-mail válido.' });
  }

  if (!consent) {
    return res.status(400).json({ ok: false, message: 'Confirme o consentimento para receber comunicações.' });
  }

  const basePayload = {
    email,
    listIds: [listId],
    updateEnabled: true
  };

  const attributes = {};
  if (name) attributes.FIRSTNAME = name;
  if (company) attributes.COMPANY = company;
  if (sourcePath) attributes.ORIGEM_CAPTACAO = sourcePath;
  if (articleTitle) attributes.ARTIGO_ORIGEM = articleTitle;

  const payloadWithAttributes = Object.keys(attributes).length
    ? { ...basePayload, attributes }
    : basePayload;

  let result = await sendToBrevo(payloadWithAttributes, apiKey);

  if (!result.ok && Object.keys(attributes).length) {
    result = await sendToBrevo(basePayload, apiKey);
  }

  if (!result.ok) {
    return res.status(502).json({
      ok: false,
      message: 'Não foi possível concluir o cadastro agora.'
    });
  }

  return res.status(200).json({
    ok: true,
    message: 'Cadastro realizado com sucesso.'
  });
}
