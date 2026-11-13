import assert from 'node:assert/strict';
import {test} from 'node:test';
import nodemailer from 'nodemailer';
import handler from '../api/contact.ts';
const names=['SOURCE','TOOL','INTENT','COMPANY','PHONE','LANDING_PAGE','REFERRER','UTM_SOURCE','UTM_MEDIUM','UTM_CAMPAIGN','UTM_CONTENT','UTM_TERM','CONTACT_CONSENT_AT'].map(x=>'COUT_'+x);
const lead=(tool='Calculadora de CAC')=>({name:'QA Test',company:'QA Company',email:'qa@example.test',phone:'21999990000',source:'Growth Calculator',tool,serviceInterest:tool==='Gerador de UTM'?'Analytics/Tracking':tool==='Inside Sales Simulator'?'Vendas/Inside Sales':'Growth/Performance',message:'Solicitação sem números, URLs, parâmetros ou respostas da ferramenta.',communicationConsent:true,startedAt:Date.now()-2000,landingPage:'/ferramentas/calculadora-cac',referrer:'https://www.google.com',utmSource:'google',utmMedium:'organic'});
async function request(body){const result={};const res={setHeader(){},status(s){result.status=s;return this;},json(body){result.body=body;return this;}};await handler({method:'POST',body,headers:{},socket:{}},res);return result;}
test('growth lead: SMTP, Brevo attributes, validation and provider outages',async t=>{
  const config={SMTP_HOST:'smtp.example.test',SMTP_USER:'sender@example.test',SMTP_PASS:'test',BREVO_API_KEY:'test',BREVO_CONTACT_LIST_ID:'1'};
  const previous=Object.fromEntries(Object.keys(config).map(k=>[k,process.env[k]]));Object.assign(process.env,config);
  t.after(()=>{for(const [k,v]of Object.entries(previous)){if(v===undefined)delete process.env[k];else process.env[k]=v;}});
  let emails=[];let requests=[];let failSmtp=false;let failBrevo=false;
  t.mock.method(console,'warn',()=>{});t.mock.method(console,'error',()=>{});
  t.mock.method(nodemailer,'createTransport',()=>({sendMail:async mail=>{if(failSmtp)throw Error('outage');emails.push(mail);return{accepted:['inbox@example.test']};}}));
  t.mock.method(globalThis,'fetch',async(url,options)=>{requests.push({url,options});if(failBrevo)throw Error('outage');return{ok:true,status:201,json:async()=>String(url).endsWith('/attributes')?{attributes:[]}:{} };});
  const r=await request(lead());assert.equal(r.status,200);assert.deepEqual(r.body,{ok:true,brevoSynced:true});assert.equal(emails.length,1);
  const creates=requests.filter(x=>x.url.includes('/attributes/normal/'));assert.equal(creates.length,names.length);for(const entry of creates)assert.deepEqual(JSON.parse(entry.options.body),{type:'text'});
  const payload=JSON.parse(requests.find(x=>x.url==='https://api.brevo.com/v3/contacts').options.body);
  assert.equal(payload.attributes.COUT_SOURCE,'Growth Calculator');assert.equal(payload.attributes.COUT_COMPANY,'QA Company');assert.equal(payload.attributes.COUT_TOOL,'Calculadora de CAC');assert.equal(payload.attributes.COUT_UTM_SOURCE,'google');assert.equal(payload.attributes.COUT_INTENT,'Growth/Performance');assert.equal(payload.attributes.COUT_PHONE,'21999990000');assert.ok(payload.attributes.COUT_CONTACT_CONSENT_AT);assert.deepEqual(payload.listIds,[1]);
  for(const key of ['cac','marketing','sales','revenue','customers','url','campaign','conversation','score'])assert.equal(key in payload.attributes,false);
  assert.match(emails[0].text,/Empresa: QA Company/);assert.match(emails[0].html,/Ferramenta/);
  for(const tool of ['Calculadora de Funil de Vendas','Calculadora de ROI e ROAS','Gerador de UTM','Inside Sales Simulator']){
    const accepted=await request(lead(tool));assert.equal(accepted.status,200);assert.equal(emails.at(-1).text.includes(`Ferramenta: ${tool}`),true);
  }
  for(const change of [{company:''},{tool:''},{tool:'Ferramenta inventada'},{communicationConsent:false},{email:'invalid'},{phone:'123'}]) assert.equal((await request({...lead(),...change})).status,400);
  failSmtp=true;assert.equal((await request(lead())).status,503);failSmtp=false;
  failBrevo=true;const degraded=await request(lead());assert.equal(degraded.status,200);assert.deepEqual(degraded.body,{ok:true,brevoSynced:false});
});
