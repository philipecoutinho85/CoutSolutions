import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { resolve, extname, join } from 'node:path';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const origin = 'https://www.coutsolutions.com.br';
const out = process.env.QA_OUTPUT || 'qa-evidence';
const baseDist = process.env.BASELINE_DIST;
const candidateDist = process.env.CANDIDATE_DIST || 'dist';
const protectedPaths = ['/', '/agencia-de-marketing-em-niteroi', '/criacao-de-sites-em-niteroi', '/servicos/criacao-de-sites'];
const priorityPaths = protectedPaths.slice(1, 3);
const faqRoutes = new Map([
  ...['sao-goncalo','marica','no-rio-de-janeiro','petropolis','teresopolis'].map(city => [city.startsWith('no-') ? '/agencia-de-marketing-'+city : '/agencia-de-marketing-em-'+city, 5]),
  ['/nichos/marketing-para-clinicas',6], ['/marketing-para-advogados',7]
]);
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.xml':'application/xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2','.mp4':'video/mp4','.ico':'image/x-icon','.txt':'text/plain'};
async function serve(directory) {
  const root=resolve(directory);
  const server=createServer(async(req,res)=>{
    try {
      let p=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);
      let file=resolve(root,'.'+p); if(file!==root && !file.startsWith(root+'/')) throw Error('invalid path');
      if(!extname(file)) file=join(file,'index.html');
      const body=await readFile(file); res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream'}); res.end(body);
    } catch {res.writeHead(404);res.end('Not found');}
  });
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  return {server,url:'http://127.0.0.1:'+server.address().port};
}
const paths=Array.from((await readFile(join(candidateDist,'sitemap.xml'),'utf8')).matchAll(/<loc>([^<]+)<\/loc>/g),m=>new URL(m[1]).pathname);
if(paths.length!==56 || new Set(paths).size!==56) throw Error('Expected 56 unique sitemap paths; got '+paths.length);
const isParity=p=>p!=='/'&&!priorityPaths.includes(p)&&!p.startsWith('/ferramentas')&&p!=='/insights/quanto-custa-agencia-de-marketing-niteroi';
if(paths.filter(isParity).length!==46) throw Error('Expected 46 parity routes');
const tokenize=s=>s.normalize('NFKC').toLocaleLowerCase('pt-BR').match(/[\p{L}\p{N}]+/gu)||[];
function similarity(source,rendered){
  const a=tokenize(source), b=tokenize(rendered);
  const candidates=new Set(b.slice(0,-4).map((_,i)=>b.slice(i,i+5).join(' ')));
  const total=Math.max(0,a.length-4); if(!total) return 0;
  let found=0; for(let i=0;i<total;i++) if(candidates.has(a.slice(i,i+5).join(' '))) found++;
  return 100*found/total;
}
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']});
await mkdir(out,{recursive:true});
const results=[], failures=[];
const check=(ok,label)=>{if(!ok)failures.push(label)};
function slug(p){return p==='/'?'home':p.slice(1).replaceAll('/','-');}
async function inspect(page, path) {
  return page.evaluate(()=>{
    const graph=[];
    for(const node of document.querySelectorAll('script[type="application/ld+json"]')){
      try{const x=JSON.parse(node.textContent);graph.push(...(Array.isArray(x)?x:x['@graph']||[x]));}
      catch{graph.push({'@type':'INVALID_JSON'});}
    }
    const counts={};for(const n of graph) for(const t of [].concat(n['@type']||[]))counts[t]=(counts[t]||0)+1;
    const root=document.querySelector('#root')||document.body;
    const title=document.title, h1=[...document.querySelectorAll('h1')].map(n=>n.textContent.trim());
    return {title,h1,description:document.querySelector('meta[name=description]')?.content,canonical:[...document.querySelectorAll('link[rel=canonical]')].map(n=>n.href),text:root.textContent,counts,faqs:graph.filter(n=>n['@type']==='FAQPage').flatMap(n=>n.mainEntity||[]),scrollWidth:document.documentElement.scrollWidth};
  });
}
async function contrast(page,path){
  let selectors=path===priorityPaths[0]?['nav.mn-inline-links a']:path===protectedPaths[3]?['.mn-system .mn-system-node strong','.mn-system .mn-section-label','.mn-system .mn-kicker']:[];
  return page.evaluate((selectors)=>{
    const rgb=s=>s.match(/[\d.]+/g)?.map(Number)||[];
    const lum=rgb=>rgb.slice(0,3).map(x=>x/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((a,x,i)=>a+x*[.2126,.7152,.0722][i],0);
    return selectors.flatMap(selector=>[...document.querySelectorAll(selector)].map(el=>{
      let bg;for(let n=el;n;n=n.parentElement){const c=getComputedStyle(n).backgroundColor;const r=rgb(c);if(r.length>=3&&(r.length===3||r[3]===1)){bg=c;break;}}
      const fg=getComputedStyle(el).color; const one=lum(rgb(fg)),two=lum(rgb(bg||'rgb(255,255,255)'));
      return {selector,text:el.textContent.trim(),fg,bg,ratio:(Math.max(one,two)+.05)/(Math.min(one,two)+.05)};
    }));
  },selectors);
}
async function verifyFaq(page, path, data, label){
  const expected=faqRoutes.get(path);
  check(data.faqs.length===expected,label+' schema FAQ count '+data.faqs.length);
  const text=tokenize(data.text).join(' ');
  for(const f of data.faqs)check(text.includes(tokenize(f.acceptedAnswer.text).join(' ')),label+' missing answer '+f.name);
  const buttons=page.locator('button[aria-controls^="faq-answer-"]');
  check(await buttons.count()===expected,label+' FAQ controls count');
  if(await buttons.count()!==expected)return;
  for(let i=0;i<expected;i++){
    const button=buttons.nth(i); const id=await button.getAttribute('aria-controls');const answer=page.locator('#'+id);
    check(await answer.count()===1,label+' answer missing '+id);
    check((await button.getAttribute('aria-expanded'))===(i===0?'true':'false'),label+' initial aria '+i);
    check((await answer.isVisible())===(i===0),label+' initial visibility '+i);
  }
  const second=buttons.nth(1), id=await second.getAttribute('aria-controls'), answer=page.locator('#'+id);
  await second.click();check(await answer.isVisible()&&(await second.getAttribute('aria-expanded'))==='true',label+' mouse opens');
  await second.press('Enter');check(!(await answer.isVisible())&&(await second.getAttribute('aria-expanded'))==='false',label+' keyboard closes');
  await second.press('Space');check(await answer.isVisible()&&(await second.getAttribute('aria-expanded'))==='true',label+' keyboard opens');
}
async function capture(base, width, path, stage){
  const label=stage+' '+width+' '+path;
  const opts={viewport:{width,height:812},deviceScaleFactor:1};
  const rawContext=await browser.newContext({...opts,javaScriptEnabled:false});
  await rawContext.route('**/*',route=>new URL(route.request().url()).origin===base?route.continue():route.fulfill({status:204,body:''}));
  const raw=await rawContext.newPage();
  let ctx;
  try{
    const rawResponse=await raw.goto(base+path,{waitUntil:'domcontentloaded',timeout:45000});
    const initial=await inspect(raw,path);
    ctx=await browser.newContext(opts);
    await ctx.addInitScript(()=>localStorage.setItem('cout_cookie_consent_v2','essential'));
    // No tracking, no writes, no contact submission. Stub unrelated external network resources.
    await ctx.route('**/*',route=>{
      const request=route.request(); const u=new URL(request.url());
      if(u.origin!==base || u.pathname.startsWith('/api/') || !['GET','HEAD'].includes(request.method()))return route.fulfill({status:204,body:''});
      return route.continue();
    });
    const page=await ctx.newPage(), errors=[];
    page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
    const response=await page.goto(base+path,{waitUntil:'domcontentloaded',timeout:45000});
    await page.locator('h1').first().waitFor({state:'attached',timeout:20000});
    // Normal React app replaces the initial static node; tools hydrate their existing DOM.
    if(!path.startsWith('/ferramentas')&&path!=='/insights/quanto-custa-agencia-de-marketing-niteroi'){
      await page.waitForFunction(()=>!document.querySelector('#seo-static-content'),null,{timeout:15000});
    }
    await page.waitForTimeout(900);
    const final=await inspect(page,path);
    const contrastRows=await contrast(page,path);
    const score=similarity(initial.text,final.text);
    const row={stage,width,path,status:response.status(),rawStatus:rawResponse.status(),similarity:score,initial:{...initial,text:undefined,faqs:initial.faqs.length},final:{...final,text:undefined,faqs:final.faqs.length},contrast:contrastRows,errors};
    results.push(row);
    if(stage==='before')return row;
    check(rawResponse.status()===200&&response.status()===200,label+' HTTP');
    for(const [mode,data] of [['static',initial],['React',final]]){
      check(data.h1.length===1&&data.title.trim()&&data.canonical.length===1&&data.canonical[0]===origin+path,label+' '+mode+' metadata');
      for(const type of ['FAQPage','BreadcrumbList','BlogPosting','WebPage','INVALID_JSON'])check((data.counts[type]||0)<= (type==='INVALID_JSON'?0:1),label+' '+mode+' duplicate '+type);
    }
    check(final.scrollWidth<=width+1,label+' horizontal overflow '+final.scrollWidth);
    check(errors.length===0,label+' console errors '+errors.join(' | '));
    if(isParity(path))check(score>=97,label+' similarity '+score);
    if(path.startsWith('/cases')||path==='/ferramentas')for(const field of ['title','description','h1'])check(JSON.stringify(initial[field])===JSON.stringify(final[field]),label+' mismatch '+field);
    if(path==='/cases'){
      const filter=page.getByRole('button',{name:'E-commerce',exact:true});
      await filter.focus();
      await page.keyboard.press('Enter');
      check(await filter.getAttribute('aria-pressed')==='true',label+' accessible ecommerce filter');
      check(await page.locator('#real-cases a[href="/cases/casa-niteroi"]').count()===1,label+' Casa Niteroi card');
      check(await page.locator('#real-cases a[href="/cases/pascual-saude"]').count()===0,label+' filtered institutional card');
      await page.getByRole('button',{name:'Sites',exact:true}).click();
      check(await page.locator('#real-cases a[href="/cases/too-clean"]').count()===1,label+' Too Clean site filter');
      check(await page.locator('#real-cases a[href="/cases/casa-niteroi"]').count()===0,label+' ecommerce excluded by Sites filter');
      await page.getByRole('button',{name:'Todos',exact:true}).click();
      check(await page.locator('#real-cases a[href="/cases/pascual-saude"]').count()===1,label+' reset filter');
    }
    if(path==='/cases/too-clean'){
      check(await page.getByRole('link',{name:'Visitar site do projeto'}).count()===0,label+' no unverified external link');
      check(await page.locator('img[src="/cases/too-clean-logo.webp"]').evaluate(img=>img.complete&&img.naturalWidth>0),label+' authentic logo loads');
    }
    if(path==='/cases/casa-niteroi'){
      check(await page.getByRole('link',{name:'Visitar site do projeto'}).count()===0,label+' no unverified external link');
      check(await page.locator('img[src="/cases/casa-niteroi-logo.webp"]').evaluate(img=>img.complete&&img.naturalWidth>0),label+' authentic logo loads');
    }
    if(faqRoutes.has(path))await verifyFaq(page,path,final,label);
    if(contrastRows.length){check(contrastRows.length===(path===priorityPaths[0]?3:9),label+' contrast target count '+contrastRows.length);for(const c of contrastRows)check(c.ratio>=4.5,label+' contrast '+c.text+' '+c.ratio);}
    if(protectedPaths.includes(path)||path.startsWith('/cases')||faqRoutes.has(path))await page.screenshot({path:join(out,width+'-'+slug(path)+'.png'),animations:'disabled'});
    return row;
  } finally {await rawContext.close();await ctx?.close();}
}
const cand=await serve(candidateDist);
const base=baseDist?await serve(baseDist):null;
try{
 for(const width of [375,1366]){
   for(const path of paths){
     try{
       let before;
       if(base&&!['/cases/pascual-saude','/cases/podology-brasil','/cases/raiz-token','/cases/casa-niteroi','/cases/too-clean'].includes(path))before=await capture(base.url,width,path,'before');
       const after=await capture(cand.url,width,path,'after');
       if(before&&protectedPaths.includes(path))for(const mode of ['initial','final'])for(const field of ['title','h1','canonical','description'])check(JSON.stringify(before[mode][field])===JSON.stringify(after[mode][field]),width+' '+path+' protected '+mode+' '+field);
       if(priorityPaths.includes(path)){const floor=path===priorityPaths[0]?78:91;check(after.similarity>=floor,width+' '+path+' audit floor '+after.similarity);if(before)check(after.similarity>=before.similarity-0.000001,width+' '+path+' similarity regression '+before.similarity+' -> '+after.similarity);}
     }catch(e){failures.push(width+' '+path+' '+e.stack);}
   }
 }
}finally{await browser.close();cand.server.close();base?.server.close();}
await writeFile(join(out,'results.json'),JSON.stringify({results,failures},null,2));
console.log(JSON.stringify({tests:results.filter(r=>r.stage==='after').length,failures,similarities:results.filter(r=>r.stage==='after'&&isParity(r.path)).map(r=>[r.width,r.path,r.similarity])}));
if(failures.length||results.filter(r=>r.stage==='after').length!==112)process.exitCode=1;
