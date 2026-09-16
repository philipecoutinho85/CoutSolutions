const endpoint = 'https://api.brevo.com/v3/contacts/attributes';
let schemaReady: Promise<boolean> | undefined;
const names = ['COUT_SOURCE', 'COUT_TOOL', 'COUT_INTENT', 'COUT_COMPANY', 'COUT_PHONE', 'COUT_LANDING_PAGE', 'COUT_REFERRER', 'COUT_UTM_SOURCE', 'COUT_UTM_MEDIUM', 'COUT_UTM_CAMPAIGN', 'COUT_UTM_CONTENT', 'COUT_UTM_TERM', 'COUT_CONTACT_CONSENT_AT'];

// Add only namespaced text attributes; never change existing attribute definitions.
export async function ensureGrowthAttributes(apiKey: string) {
  if (!schemaReady) schemaReady = (async () => {
    try {
      const headers = { 'api-key': apiKey, 'content-type': 'application/json', accept: 'application/json' };
      const response = await fetch(endpoint, { headers, signal: AbortSignal.timeout(4000) });
      if (!response.ok) return false;
      const body = await response.json();
      const attributes = Array.isArray(body.attributes) ? body.attributes : [];
      const results = await Promise.all(names.map(async name => {
        const existing = attributes.find((item: { name: string }) => item.name === name);
        if (existing) return existing.category === 'normal' && existing.type === 'text';
        const created = await fetch(`${endpoint}/normal/${name}`, { method: 'POST', headers, body: JSON.stringify({ type: 'text' }), signal: AbortSignal.timeout(4000) });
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
