import {test} from 'node:test';
import assert from 'node:assert/strict';
import {issueJourneyCookie,journeyEmail,clearJourneyCookie} from '../server/journeyIdentity.ts';
import handler from '../api/journey.ts';
test('identity cookie is opaque, authenticated, and revoke clears it', async t=>{
  process.env.COUT_JOURNEY_SECRET='01'.repeat(32);
  process.env.BREVO_API_KEY='mock-key';
  t.after(()=>{delete process.env.COUT_JOURNEY_SECRET;delete process.env.BREVO_API_KEY});
  const identity=issueJourneyCookie('qa@example.test');
  assert.ok(identity.header.includes('HttpOnly'));
  assert.ok(!identity.header.includes('qa@example.test'));
  assert.equal(journeyEmail(identity.header),'qa@example.test');
  assert.equal(journeyEmail(identity.header.replace(/=(.)/,'=Z')),undefined);
  assert.match(clearJourneyCookie(),/Max-Age=0/);
  let sent;
  t.mock.method(globalThis,'fetch',async(url,opts)=>{sent=JSON.parse(opts.body);return {ok:true}});
  const request=async (origin,cookie,body)=>{
    const out={}; const res={setHeader:(k,v)=>out[k]=v,status(n){out.status=n;return this},json(v){out.body=v;return this}};
    await handler({method:'POST',headers:{origin,cookie},body},res);return out;
  };
  assert.equal((await request('https://other.test',identity.header,{})).status,403);
  assert.equal((await request('https://www.coutsolutions.com.br','',{})).status,401);
  const result=await request('https://www.coutsolutions.com.br',identity.header,{path:'/criacao-de-sites-em-niteroi',pageId:'12345678-1234-1234-1234-123456789012',activeMs:1300,maxScroll:75,sections:{section_1:1200},clicks:[{target:'mailto:private@example.test',element:'control_1',section:'section_1'}]});
  assert.equal(result.status,200);
  assert.equal(sent.identifiers.email_id,'qa@example.test');
  assert.equal(sent.event_properties.clicks[0].target,'');
  assert.equal((await request('https://www.coutsolutions.com.br',identity.header,{revoke:true})).status,200);
});
