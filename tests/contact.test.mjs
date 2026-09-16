import assert from 'node:assert/strict';
import { test } from 'node:test';
import nodemailer from 'nodemailer';
import handler from '../api/contact.ts';

const validLead = () => ({
  name: 'Contato de teste', phone: '21999990000', email: 'lead@example.test',
  serviceInterest: 'Criação de Sites', message: 'Projeto de teste & integração',
  communicationConsent: true, website: '', startedAt: Date.now() - 2000,
  source: 'global-lead-capture', pagePath: '/?utm_source=qa',
  landingPage: 'https://example.test/?utm_source=qa',
  referrer: 'https://referrer.example.test/', utmSource: 'qa',
  utmMedium: 'integration', utmCampaign: 'migration-portal',
});

async function request(body, method = 'POST') {
  const result = { status: 0, headers: {}, body: null };
  const res = {
    setHeader(name, value) { result.headers[name] = value; },
    status(code) { result.status = code; return this; },
    json(value) { result.body = value; return this; },
    end() { return this; },
  };
  await handler({ method, body, headers: { origin: 'https://www.coutsolutions.com.br' }, socket: {} }, res);
  return result;
}

function smtpFixture(t, sendMail = async () => ({ accepted: ['inbox@example.test'] })) {
  const config = {
    SMTP_HOST: 'smtp.example.test', SMTP_PORT: '587', SMTP_USER: 'sender@example.test',
    SMTP_PASS: 'test-only', CONTACT_TO_EMAIL: 'inbox@example.test', CONTACT_FROM_EMAIL: 'sender@example.test',
  };
  const previous = Object.fromEntries(Object.keys(config).map(key => [key, process.env[key]]));
  Object.assign(process.env, config);
  t.after(() => {
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[key]; else process.env[key] = value;
    }
    t.mock.restoreAll();
  });
  return t.mock.method(nodemailer, 'createTransport', () => ({ sendMail }));
}

test('successful SMTP delivery keeps the lead, recipient, reply-to and campaign attribution', async t => {
  const sent = [];
  const transport = smtpFixture(t, async message => { sent.push(message); return { accepted: ['inbox@example.test'] }; });
  const result = await request(validLead());
  assert.equal(result.status, 200);
  assert.deepEqual(result.body, { ok: true, brevoSynced: false });
  assert.equal(sent.length, 1);
  assert.equal(sent[0].to, 'inbox@example.test');
  assert.equal(sent[0].replyTo, 'lead@example.test');
  assert.equal(sent[0].from, 'Cout Solutions <sender@example.test>');
  for (const value of ['Contato de teste', '21999990000', 'migration-portal', 'qa / integration', 'https://referrer.example.test/']) {
    assert.ok(sent[0].text.includes(value), value);
  }
  assert.ok(sent[0].html.includes('Projeto de teste &amp; integração'));
  assert.equal(transport.mock.calls[0].arguments[0].secure, false);
  assert.equal(result.headers['Access-Control-Allow-Origin'], 'https://www.coutsolutions.com.br');
});

test('only reports success after SMTP resolves', async t => {
  let finish;
  smtpFixture(t, () => new Promise(resolve => { finish = resolve; }));
  let settled = false;
  const pending = request(validLead()).then(result => { settled = true; return result; });
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(settled, false);
  finish({ accepted: ['inbox@example.test'] });
  assert.equal((await pending).status, 200);
});

test('SMTP failure returns an error instead of a successful lead', async t => {
  smtpFixture(t, async () => { throw new Error('Simulated SMTP outage'); });
  t.mock.method(console, 'error', () => {});
  const result = await request(validLead());
  assert.equal(result.status, 500);
  assert.equal(result.body.ok, false);
  assert.match(result.body.error, /Não foi possível enviar/);
});

test('SMTP response without an accepted recipient is not reported as success', async t => {
  smtpFixture(t, async () => ({ accepted: [], rejected: ['inbox@example.test'] }));
  t.mock.method(console, 'error', () => {});
  const result = await request(validLead());
  assert.equal(result.status, 500);
  assert.equal(result.body.ok, false);
});

test('required fields, invalid contacts and consent never reach SMTP', async t => {
  const transport = smtpFixture(t);
  const invalid = [
    ...['name', 'phone', 'email', 'serviceInterest', 'message'].map(key => ({ [key]: '' })),
    { email: 'not-an-email' }, { phone: '123' },
    { communicationConsent: false }, { communicationConsent: 'false' }, { communicationConsent: 'true' },
  ];
  for (const change of invalid) {
    const result = await request({ ...validLead(), ...change });
    assert.equal(result.status, 400, JSON.stringify(change));
    assert.equal(result.body.ok, false);
  }
  assert.equal(transport.mock.callCount(), 0);
});

test('honeypot and too-fast submissions do not send email', async t => {
  const transport = smtpFixture(t);
  assert.equal((await request({ ...validLead(), website: 'bot' })).status, 200);
  assert.equal((await request({ ...validLead(), startedAt: Date.now() })).status, 400);
  assert.equal(transport.mock.callCount(), 0);
});

test('missing SMTP configuration fails visibly and sends nothing', async t => {
  const transport = smtpFixture(t);
  delete process.env.SMTP_PASS;
  const result = await request(validLead());
  assert.equal(result.status, 500);
  assert.equal(result.body.ok, false);
  assert.equal(transport.mock.callCount(), 0);
});

test('OPTIONS and unsupported methods send nothing; port 465 enables TLS', async t => {
  const transport = smtpFixture(t);
  assert.equal((await request({}, 'OPTIONS')).status, 204);
  assert.equal((await request({}, 'GET')).status, 405);
  assert.equal(transport.mock.callCount(), 0);
  process.env.SMTP_PORT = '465';
  assert.equal((await request(validLead())).status, 200);
  assert.equal(transport.mock.calls[0].arguments[0].secure, true);
});

