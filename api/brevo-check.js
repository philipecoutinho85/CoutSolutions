export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ ok: false, message: 'Method not allowed' });
  }

  const apiKey = process.env.BREVO_API_KEY;
  const listId = Number(process.env.BREVO_LIST_ID);

  const result = {
    env: {
      apiKeyConfigured: Boolean(apiKey),
      listIdConfigured: Number.isInteger(listId) && listId > 0
    },
    brevo: {
      apiKeyValid: false,
      listValid: false,
      accountStatus: null,
      listStatus: null
    }
  };

  if (!apiKey) {
    return res.status(200).json(result);
  }

  const headers = {
    accept: 'application/json',
    'api-key': apiKey
  };

  try {
    const accountResponse = await fetch('https://api.brevo.com/v3/account', { headers });
    result.brevo.accountStatus = accountResponse.status;
    result.brevo.apiKeyValid = accountResponse.ok;
  } catch {
    result.brevo.accountStatus = 'network_error';
  }

  if (result.env.listIdConfigured) {
    try {
      const listResponse = await fetch(`https://api.brevo.com/v3/contacts/lists/${listId}`, { headers });
      result.brevo.listStatus = listResponse.status;
      result.brevo.listValid = listResponse.ok;
    } catch {
      result.brevo.listStatus = 'network_error';
    }
  }

  return res.status(200).json(result);
}
