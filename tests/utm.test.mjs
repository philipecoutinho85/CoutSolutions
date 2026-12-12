import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildUtmUrl, normalizeUtmValue, utmChecklist, validateUtmInputs } from '../src/tools/utm.ts';

test('normalizes UTM values consistently', () => {
  assert.equal(normalizeUtmValue('Black Friday 2026'), 'black_friday_2026');
  assert.equal(normalizeUtmValue('Mídia Paga'), 'midia_paga');
  assert.equal(normalizeUtmValue('  META__ADS  '), 'meta_ads');
});

test('builds UTM URL preserving existing params and hash', () => {
  const url = buildUtmUrl({
    destination: 'https://example.com/oferta?ref=abc#precos',
    source: 'Meta',
    medium: 'Paid Social',
    campaign: 'Black Friday 2026',
    term: '',
    content: 'Vídeo A',
  }, true);
  assert.ok(url);
  const parsed = new URL(url);
  assert.equal(parsed.searchParams.get('ref'), 'abc');
  assert.equal(parsed.searchParams.get('utm_source'), 'meta');
  assert.equal(parsed.searchParams.get('utm_medium'), 'paid_social');
  assert.equal(parsed.searchParams.get('utm_campaign'), 'black_friday_2026');
  assert.equal(parsed.searchParams.get('utm_content'), 'video_a');
  assert.equal(parsed.hash, '#precos');
});

test('validates URL and required UTM fields', () => {
  const invalid = validateUtmInputs({ destination: 'example.com', source: '', medium: '', campaign: '', term: '', content: '' });
  assert.equal(invalid.valid, false);
  for (const key of ['destination', 'source', 'medium', 'campaign']) assert.ok(invalid.errors[key]);

  const valid = validateUtmInputs({ destination: 'https://example.com', source: 'google', medium: 'cpc', campaign: 'search_brand', term: '', content: '' });
  assert.equal(valid.valid, true);
});

test('UTM checklist reflects naming consistency', () => {
  const good = utmChecklist({ destination: 'https://example.com', source: 'google', medium: 'cpc', campaign: 'search_brand', term: '', content: '' });
  assert.deepEqual(good, { requiredFilled: true, normalized: true, descriptiveCampaign: true });
});

test('Cout campaign destinations resolve to a known canonical page', () => {
  const fields={source:'Google', medium:'cpc', campaign:'Sites Niterói',term:'',content:''};
  const url=buildUtmUrl({...fields,destination:'http://coutsolutions.com.br/criacao-de-sites-em-niteroi/'});
  assert.equal(new URL(url).origin,'https://www.coutsolutions.com.br');
  assert.equal(new URL(url).pathname,'/criacao-de-sites-em-niteroi');
  for (const destination of ['https://www.coutsolutions.com.br/rota-inexistente','https://user:pass@example.test/'])
    assert.equal(buildUtmUrl({...fields,destination}),null);
});
