import {test} from 'node:test';
import assert from 'node:assert/strict';
import {trackTool,attribution} from '../src/tools/tracking.ts';
test('all tool events require consent and exclude PII, query strings and business values',t=>{
  const events=[];let consent='essential';
  globalThis.window={localStorage:{getItem:()=>consent},location:{origin:'https://www.coutsolutions.com.br',pathname:'/ferramentas/calculadora-cac',search:'?email=private@example.test&utm_source=google'},dataLayer:[],gtag:(...args)=>events.push(args)};
  globalThis.document={referrer:'https://www.google.com/search?q=private@example.test',querySelector:()=>({}),title:'Calculadora CAC'};
  let stored=null;globalThis.sessionStorage={getItem:()=>stored,setItem:(key,value)=>stored=value};
  t.after(()=>{delete globalThis.window;delete globalThis.document;delete globalThis.sessionStorage;});
  assert.equal(trackTool('tool_view'),false);assert.equal(events.length,0);
  consent='all';
  const expected=['tool_view','tool_start','tool_calculate','tool_result_view','tool_guide_open','tool_example_fill','tool_goal_simulation','tool_lead_open','tool_lead_submit_attempt','generate_lead'];
  expected.forEach(event=>assert.equal(trackTool(event),true));
  assert.ok(!JSON.stringify(events).includes('private@example.test'));
  const emitted=events.filter(x=>x[0]==='event');assert.deepEqual(emitted.map(x=>x[1]),expected);
  assert.ok(!JSON.stringify(emitted).includes('private@example.test'));assert.ok(!JSON.stringify(emitted).includes('utm_source'));
  for(const event of emitted){assert.equal(event[2].page_location,'https://www.coutsolutions.com.br/ferramentas/calculadora-cac');assert.equal(event[2].page_referrer,'https://www.google.com');}
  for (const [event, tool, path] of [
    ['tool_guide_open','funnel','/ferramentas/calculadora-funil-de-vendas'],
    ['tool_calculate','roi-roas','/ferramentas/calculadora-roi-roas'],
    ['tool_calculate','utm','/ferramentas/gerador-utm'],
  ]) {
    assert.equal(trackTool(event, tool), true);
    const payload = events.at(-1)[2];
    assert.equal(payload.page_path, path);
    assert.deepEqual(Object.keys(payload).sort(), ['tool_id', 'tool_name', 'source', 'page_path', 'page_location', 'page_referrer'].sort());
  }
  const a=attribution();assert.equal(a.utmSource,'google');assert.equal(a.landingPage,'/ferramentas/calculadora-cac');assert.equal(a.referrer,'https://www.google.com');assert.ok(!stored.includes('private@example.test'));
});
