import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { loadAnalytics, initializeAnalytics, trackEvent, trackPageView, resetAnalyticsConsent, updateAnalyticsConsent, GA_MEASUREMENT_ID } from '../src/lib/analytics.ts';

test('GA4 loads only with consent, once; page views and leads still emit after consent', t => {
  const events = [], scripts = [], listeners = new Map(), timers = [];
  let stored = null;
  globalThis.window = {
    localStorage: { getItem: () => stored, removeItem: () => { stored = null; } },
    location: { origin: 'https://www.coutsolutions.com.br', pathname: '/agencia-de-marketing-em-niteroi', href: 'https://www.coutsolutions.com.br/agencia-de-marketing-em-niteroi' },
    dataLayer: [],
    gtag: (...args) => events.push(args),
    addEventListener: (name, fn) => listeners.set(name, fn),
    removeEventListener: name => listeners.delete(name),
    setTimeout: fn => { timers.push(fn); return timers.length; }
  };
  globalThis.document = {
    readyState: 'complete', title: 'Agência de marketing em Niterói',
    querySelector: () => scripts[0] || null,
    createElement: () => ({dataset: {}}),
    head: { appendChild: script => scripts.push(script) }
  };
  t.after(() => { delete globalThis.window; delete globalThis.document; });
  initializeAnalytics();
  timers.forEach(fn => fn());
  listeners.get('scroll')?.();
  loadAnalytics();
  trackPageView(window.location.pathname);
  trackEvent('generate_lead');
  assert.equal(scripts.length, 0);
  assert.equal(events.filter(e => e[0] === 'event').length, 0);
  stored = 'essential';
  loadAnalytics();
  trackEvent('generate_lead');
  assert.equal(scripts.length, 0);
  stored = 'all';
  updateAnalyticsConsent(true);
  trackPageView(window.location.pathname);
  trackEvent('generate_lead', { page_path: window.location.pathname, service_interest: 'SEO' });
  loadAnalytics();
  assert.equal(scripts.length, 1);
  assert.equal(scripts[0].src, 'https://www.googletagmanager.com/gtag/js?id=' + GA_MEASUREMENT_ID);
  assert.equal(events.filter(e => e[0] === 'config' && !e[2].update).length, 1);
  assert.deepEqual(events.filter(e => e[0] === 'event').map(e => e[1]), ['page_view', 'generate_lead']);
  resetAnalyticsConsent();
  trackEvent('generate_lead');
  assert.equal(events.filter(e => e[0] === 'event').length, 2);
});

test('published HTML does not request the inactive GTM container', async () => {
  for (const path of ['dist/index.html', 'dist/agencia-de-marketing-em-niteroi/index.html', 'dist/ferramentas/calculadora-roi-roas/index.html']) {
    const html = await readFile(path, 'utf8');
    assert.ok(!html.includes('gtm.js?id=') && !html.includes('ns.html?id=GTM-PT54NC4'), path);
    assert.match(html, /analytics_storage:\s*['"]denied['"]/);
  }
});
