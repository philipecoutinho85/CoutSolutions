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

function json(body, init = {}) {
  return new Response(JSON.stringify(body), {
    ...init,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      ...(init.headers || {}),
    },
  });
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

async function handleSalesRequest(request, env) {
  const url = new URL(request.url);
  const headers = corsHeaders(env);

  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers });
  }

  if (!isKnownRoute(request.method, url.pathname)) {
    return json({ ok: false, error: 'Route not found.' }, { status: 404, headers });
  }

  if (requiresAdmin(request.method, url.pathname) && !hasAdminAccess(request, env)) {
    return json({ ok: false, error: 'Unauthorized.' }, { status: 401, headers });
  }

  return json({
    ok: false,
    error: 'Sales automation endpoint planned but not implemented yet.',
    route: `${request.method} ${url.pathname}`,
  }, { status: 501, headers });
}

export default {
  fetch(request, env) {
    return handleSalesRequest(request, env);
  },
};
