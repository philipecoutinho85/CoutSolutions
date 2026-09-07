import assert from 'node:assert/strict';
import { readFile, mkdtemp, rm, access } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';
import nodemailer from 'nodemailer';

// Run after npm run build. SMTP is replaced before importing the handler:
// this verification never sends email or calls a CRM.
const html = await readFile('dist/index.html', 'utf8');
assert.equal((html.match(/<h1\b/g) || []).length, 1);
assert.match(html, /Ideias à frente/);
assert.match(html, /Marketing digital em Niterói/);
assert.match(html, /rel="canonical" href="https:\/\/www.coutsolutions.com.br\/"/);
assert.match(html, /id="journey"/);
assert.equal((html.match(/<canvas\b/g) || []).length, 1, 'Homepage must contain one 3D scene');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
assert.equal(ids.length, new Set(ids).size, 'IDs must be unique');
assert.match(html, /id="services"/);
assert.match(html, /id="content"/);
for (const id of ['cout-art-selection', 'cout-brief-result', 'services-title', 'about-title']) assert.ok(html.includes(`id="${id}"`));
for (const match of html.matchAll(/(?:src|href)="(\/assets\/[^"?#]+)"/g)) await access(`dist${match[1]}`);
for (const match of html.matchAll(/aria-controls="([^"]+)"/g)) assert.ok(html.includes(`id="${match[1]}"`), `Missing controlled region: ${match[1]}`);

const schemas = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
const faq = schemas.find(schema => schema['@type'] === 'FAQPage');
assert.equal(faq.mainEntity.length, 5);
for (const item of faq.mainEntity) assert.ok(html.includes(item.name));
for (const route of ['seo-em-niteroi', 'trafego-pago-em-niteroi', 'servicos/seo', 'servicos/criacao-de-sites', 'cases/funil-digital-rastreamento-origem', 'cases/landing-page-integrada-crm']) await access(`dist/${route}/index.html`);

const temp = await mkdtemp(join(process.cwd(), '.contact-verification-'));
const envKeys = ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS', 'CONTACT_FROM_EMAIL'];
const previousEnv = Object.fromEntries(envKeys.map(key => [key, process.env[key]]));
const originalTransport = nodemailer.createTransport;
let sent = [], shouldFail = false;
try {
  for (const key of envKeys) process.env[key] = 'test-only@example.invalid';
  nodemailer.createTransport = () => ({ sendMail: async mail => { if (shouldFail) throw new Error('Simulated SMTP failure'); sent.push(mail); return {}; } });
  await build({ entryPoints: ['api/contact.ts'], outfile: join(temp, 'contact.mjs'), bundle: true, platform: 'node', format: 'esm', packages: 'external', logLevel: 'silent' });
  const { default: handler } = await import(pathToFileURL(join(temp, 'contact.mjs')).href);
  const valid = { name: 'Teste', email: 'test@example.invalid', phone: '21999999999', serviceInterest: 'SEO e posicionamento no Google', message: 'Meu objetivo: Ser encontrado no Google.', communicationConsent: true, startedAt: Date.now() - 5000, utmSource: 'verification' };
  async function request(body, method = 'POST') {
    const result = { code: 0, body: null };
    const res = { setHeader() {}, status(code) { result.code = code; return this; }, json(body) { result.body = body; return this; }, end() { return this; } };
    await handler({ method, body, headers: {} }, res);
    return result;
  }
  assert.equal((await request(valid, 'GET')).code, 405);
  assert.equal((await request({ ...valid, message: '' })).code, 400);
  assert.equal((await request({ ...valid, email: 'invalid' })).code, 400);
  assert.equal((await request({ ...valid, communicationConsent: 'false' })).code, 400);
  assert.equal((await request({ ...valid, startedAt: Date.now() })).code, 400);
  await request({ ...valid, website: 'spam' });
  assert.equal(sent.length, 0);
  const success = await request(valid);
  assert.equal(success.code, 200); assert.equal(success.body.ok, true);
  assert.equal(sent.length, 1); assert.match(sent[0].text, /Ser encontrado no Google/); assert.match(sent[0].text, /verification/);
  shouldFail = true;
  const originalError = console.error;
  let failure;
  try { console.error = () => {}; failure = await request(valid); } finally { console.error = originalError; }
  assert.equal(failure.code, 500); assert.equal(failure.body.ok, false);
  delete process.env.SMTP_HOST;
  assert.equal((await request(valid)).body.ok, false);
  console.log('Verified: static homepage, canonical, visible FAQ schema, six SEO routes, and contact success/validation/failure with mocked SMTP.');
} finally {
  nodemailer.createTransport = originalTransport;
  for (const key of envKeys) previousEnv[key] === undefined ? delete process.env[key] : process.env[key] = previousEnv[key];
  await rm(temp, { recursive: true, force: true });
}
