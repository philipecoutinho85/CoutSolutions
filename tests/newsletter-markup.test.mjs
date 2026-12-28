import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFile} from 'node:fs/promises';
import {newsletterMarkup} from '../public/newsletter-capture-markup.js';
test('shared newsletter markup preserves fields and escapes contextual values',()=>{
 const html=newsletterMarkup('A "title" <script>', '/insights/a?x="<');
 for(const field of ['name','email','consent','articleTitle','sourcePath'])assert.ok(html.includes(`name="${field}"`));
 assert.ok(html.includes('data-newsletter-form'));
 assert.ok(html.includes('Li e autorizo, nos termos da LGPD'));
 assert.ok(html.includes('A &quot;title&quot; &lt;script&gt;'));
 assert.ok(!html.includes('<script>'));
 assert.ok(!html.includes('disabled'));
});
test('runtime keeps the existing submit endpoint and consent-gated analytics',async()=>{
 const script=await readFile('public/newsletter-capture.js','utf8');
 assert.ok(script.includes("fetch('/api/newsletter/subscribe'"));
 assert.ok(script.includes("formData.get('consent') === 'on'"));
 assert.ok(script.includes("getItem('cout_cookie_consent_v2') === 'all'"));
 assert.ok(script.includes('newsletterMarkup(title, window.location.pathname)'));
});
