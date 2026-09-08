export function initAstraHome(scope, onContact) {
  if (!scope) return () => {};
  const q = (s) => scope.querySelector(s);
  const qa = (s) => Array.from(scope.querySelectorAll(s));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(pointer: fine)');
  const mobile = matchMedia('(max-width:760px)');
  const removers = [];
  const observers = [];
  const frames = new Set();
  let destroyed = false, paused = reduced.matches, raf = 0, last = 0, dirty = true;
  let px = 0, py = 0, tx = 0, ty = 0, vh = innerHeight, maxScroll = 1;
  let heroH = 0, caseTop = 0, caseH = 0, aboutTop = 0, aboutH = 0, sections = [];

  const hero = q('.hero'), scene = q('.portal-scene'), caseEl = q('.case'), earth = q('.earth-composition');
  const header = q('#header'), progress = q('.progress'), motion = q('.motion-button');
  const menu = q('#mobile-menu'), menuButton = q('.menu-toggle'), about = q('#sobre');
  if (!hero || !scene || !caseEl || !earth || !header || !progress || !motion || !menu || !menuButton || !about) return () => {};
  scope.classList.add('js');
  const clamp = (v,a,b) => Math.min(b,Math.max(a,v));
  const on = (target,type,fn,opts) => { target.addEventListener(type,fn,opts); removers.push(() => target.removeEventListener(type,fn,opts)); };
  const onMedia = (mq,fn) => { mq.addEventListener('change',fn); removers.push(() => mq.removeEventListener('change',fn)); };
  const nextFrame = (fn) => { const id=requestAnimationFrame((t)=>{frames.delete(id);fn(t)}); frames.add(id); return id; };

  const map = document.createElement('div'); map.className='portal-map'; map.setAttribute('aria-hidden','true');
  const far = document.createElement('div'); far.className='portal-far';
  const source = q('.portal-backdrop img'); if (source) { const img=source.cloneNode(); img.removeAttribute('fetchpriority'); far.append(img); }
  map.append(far);
  const ns='http://www.w3.org/2000/svg', trace=document.createElementNS(ns,'svg');
  trace.setAttribute('class','portal-trace'); trace.setAttribute('viewBox','0 0 1000 1000'); trace.setAttribute('preserveAspectRatio','none');
  ['frame-light','light-run'].forEach(cls=>{const p=document.createElementNS(ns,'path');p.setAttribute('class',cls);p.setAttribute('d','M595 665 L595 278 L766 246 L766 669');p.setAttribute('pathLength','100');trace.append(p)});
  map.append(trace); const bloom=document.createElement('div'); bloom.className='portal-bloom'; map.append(bloom);
  const left=document.createElement('div'); left.className='portal-wall portal-wall-left'; left.innerHTML='<span>Ideias</span><span>Tecnologia</span><span>Pessoas</span><span>Resultados</span>';
  const right=document.createElement('div'); right.className='portal-wall portal-wall-right'; right.innerHTML='<p>Um futuro extraordinário começa com boas escolhas.</p>';
  map.append(left,right); q('.portal-backdrop')?.append(map);

  function requestTick(){ if(!raf&&!document.hidden&&!destroyed) raf=nextFrame(tick); }
  function measure(){
    if(destroyed)return; vh=innerHeight; heroH=hero.offsetHeight; caseTop=caseEl.offsetTop; caseH=caseEl.offsetHeight;
    aboutTop=about.offsetTop; aboutH=about.offsetHeight; maxScroll=Math.max(1,document.documentElement.scrollHeight-vh);
    sections=qa('main section[id]').map(el=>({id:el.id,top:el.offsetTop})); dirty=true; requestTick();
  }
  function setMotion(){
    if(reduced.matches) paused=true; motion.disabled=reduced.matches; scope.classList.toggle('no-motion',paused);
    motion.setAttribute('aria-pressed',String(paused)); motion.setAttribute('aria-label',reduced.matches?'Animações desativadas pela preferência do sistema':paused?'Ativar animações':'Pausar animações');
    const icon=q('.state-icon'), text=q('.state-text'); if(icon)icon.textContent=paused?'▷':'Ⅱ'; if(text)text.textContent=reduced.matches?'Movimento reduzido':paused?'Ativar movimento':'Pausar movimento';
    tx=ty=0; dirty=true; requestTick(); syncEarth();
  }
  function tick(time){
    raf=0; if(destroyed)return; const delta=last?Math.min(50,time-last):16; last=time; const k=1-Math.pow(.88,delta/16); px+=(tx-px)*k; py+=(ty-py)*k;
    const y=scrollY, smooth=Math.abs(tx-px)+Math.abs(ty-py)>.008, heroVisible=y<heroH, caseVisible=y+vh>caseTop&&y<caseTop+caseH, earthVisible=y+vh>aboutTop&&y<aboutTop+aboutH;
    if(dirty||smooth){
      progress.style.transform=`scaleX(${clamp(y/maxScroll,0,1)})`; header.classList.toggle('scrolled',y>35);
      let current='inicio'; sections.forEach(s=>{if(y+vh*.35>=s.top)current=s.id}); qa('.desktop-nav a,.chapter-rail a').forEach(a=>a.hash===`#${current}`?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
      const m=paused?0:(mobile.matches?.3:1), hx=px*m, hy=py*m;
      if(heroVisible||paused){ scene.style.setProperty('--bgx',`${(-hx*7).toFixed(2)}px`); scene.style.setProperty('--bgy',`${(hy*3).toFixed(2)}px`); scene.style.setProperty('--airx',`${(-hx*15).toFixed(2)}px`); scene.style.setProperty('--airy',`${(-hy*9).toFixed(2)}px`); scene.style.setProperty('--lx',`${(hx*22).toFixed(2)}px`); scene.style.setProperty('--frontx',`${(-hx*25).toFixed(2)}px`); scene.style.setProperty('--fronty',`${(-hy*14).toFixed(2)}px`); scene.style.setProperty('--framex',`${(-hx*11).toFixed(2)}px`); scene.style.setProperty('--framey',`${(-hy*7).toFixed(2)}px`); scene.style.setProperty('--ry',`${(hx*.8).toFixed(2)}deg`); }
      if(caseVisible||paused){ const c=clamp((y-caseTop+vh*.4)/(caseH*.75),0,1)*m; caseEl.style.setProperty('--carx',`${((c-.3)*-70*m).toFixed(2)}px`); caseEl.style.setProperty('--cary',`${(-c*8).toFixed(2)}px`); caseEl.style.setProperty('--carscale',(1.04+c*.045).toFixed(4)); caseEl.style.setProperty('--sweepx',`${((c-.5)*170).toFixed(2)}px`); caseEl.style.setProperty('--casecopy',`${(-c*18).toFixed(2)}px`); }
      if(earthVisible||paused){ const e=clamp((y-aboutTop+vh)/(aboutH+vh),0,1); earth.style.setProperty('--earthy',`${((e-.5)*-16*m).toFixed(2)}px`); }
      dirty=false;
    }
    if(smooth&&!paused&&heroVisible)requestTick();
  }
  on(window,'scroll',()=>{dirty=true;requestTick()},{passive:true}); on(window,'resize',measure,{passive:true});
  on(hero,'pointermove',e=>{if(!fine.matches||mobile.matches||paused)return;tx=(e.clientX/innerWidth-.5)*2;ty=(e.clientY/vh-.5)*2;requestTick()},{passive:true});
  on(hero,'pointerleave',()=>{tx=ty=0;requestTick()},{passive:true}); on(motion,'click',()=>{paused=!paused;setMotion()}); onMedia(reduced,e=>{paused=e.matches;setMotion()});

  const reveal=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');reveal.unobserve(entry.target)}}),{threshold:.08}); observers.push(reveal); qa('.reveal').forEach(el=>reveal.observe(el));
  const ambient=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('tab-hidden',!e.isIntersecting)),{rootMargin:'80px'}); observers.push(ambient); qa('.motion-section').forEach(el=>ambient.observe(el));
  on(document,'visibilitychange',()=>{scope.classList.toggle('tab-hidden',document.hidden);if(document.hidden&&raf){cancelAnimationFrame(raf);raf=0}else{last=0;dirty=true;requestTick()}syncEarth()});

  function closeMenu(focus=false){menu.classList.remove('open');menu.inert=true;menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Abrir menu');document.body.style.overflow='';if(focus)menuButton.focus()}
  on(menuButton,'click',()=>{if(menu.classList.contains('open'))return closeMenu(true);menu.classList.add('open');menu.inert=false;menuButton.setAttribute('aria-expanded','true');menuButton.setAttribute('aria-label','Fechar menu');document.body.style.overflow='hidden';menu.querySelector('a')?.focus()});
  qa('#mobile-menu > a:not([data-contact])').forEach(a=>on(a,'click',()=>closeMenu()));
  on(document,'keydown',e=>{if(!menu.classList.contains('open'))return;if(e.key==='Escape')return closeMenu(true);if(e.key==='Tab'){const all=[menuButton,...menu.querySelectorAll('a')],i=all.indexOf(document.activeElement);if((e.shiftKey&&i<=0)||(!e.shiftKey&&i===all.length-1)){e.preventDefault();all[e.shiftKey?all.length-1:0].focus()}}}); onMedia(mobile,e=>{if(!e.matches)closeMenu()});

  const tabs=qa('.service-tab'), panels=qa('.service-panel');
  function selectTab(index,focus=false){tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===index));tab.tabIndex=i===index?0:-1;panels[i].hidden=i!==index});if(focus)tabs[index]?.focus();measure()}
  tabs.forEach((tab,index)=>{on(tab,'click',()=>selectTab(index));on(tab,'keydown',e=>{let next=index;if(e.key==='ArrowRight')next=(index+1)%tabs.length;else if(e.key==='ArrowLeft')next=(index+tabs.length-1)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;else return;e.preventDefault();selectTab(next,true)})});

  let opener=null; qa('[data-dialog]').forEach(button=>on(button,'click',()=>{opener=button;const dialog=q(`#${button.dataset.dialog}`);if(dialog?.showModal){dialog.showModal();document.body.style.overflow='hidden'}}));
  qa('dialog').forEach(dialog=>{const close=dialog.querySelector('.dialog-close');if(close)on(close,'click',()=>dialog.close());on(dialog,'click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()});on(dialog,'close',()=>{document.body.style.overflow='';opener?.focus()});const contact=dialog.querySelector('[data-close-contact]');if(contact)on(contact,'click',()=>{dialog.close();onContact?.()})});
  qa('[data-contact]').forEach(a=>on(a,'click',e=>{e.preventDefault();closeMenu();onContact?.()}));
  qa('.magnetic').forEach(el=>{on(el,'pointermove',e=>{if(paused||!fine.matches||mobile.matches)return;const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.06}px,${(e.clientY-r.top-r.height/2)*.08}px)`});on(el,'pointerleave',()=>{el.style.transform=''})});

  let earthFrame=0, earthVisible=false, legIndex=0, legStart=0;
  const svg=earth.querySelector('.earth-network'), stream=svg?.querySelector('.net-stream'), head=svg?.querySelector('.net-stream-head'), tail=svg?.querySelector('.net-stream-tail'), streamBloom=svg?.querySelector('.net-stream-bloom'), gradient=svg?.querySelector('#earth-stream-gradient');
  const routes=[];
  if(svg) svg.querySelectorAll('[data-connection]').forEach(group=>{const path=group.querySelector('.net-arc');if(!path)return;const length=path.getTotalLength();routes.push({path,length,key:group.dataset.connection})});
  function earthPoint(route,p){return route.path.getPointAtLength(route.length*clamp(p,0,1))}
  function drawEarth(time){earthFrame=0;if(destroyed||paused||reduced.matches||document.hidden||!earthVisible||!routes.length||!stream||!head||!tail||!streamBloom||!gradient)return;if(!legStart)legStart=time;const route=routes[legIndex%routes.length],duration=Math.max(2200,route.length*12),p=clamp((time-legStart)/duration,0,1),tailP=Math.max(0,p-.18),a=earthPoint(route,tailP),b=earthPoint(route,p),points=[];for(let i=0;i<14;i++){const point=earthPoint(route,tailP+(p-tailP)*i/13);points.push(`${i?'L':'M'}${point.x.toFixed(1)} ${point.y.toFixed(1)}`)}const d=points.join(' ');tail.setAttribute('d',d);streamBloom.setAttribute('d',d);head.setAttribute('transform',`translate(${b.x.toFixed(1)} ${b.y.toFixed(1)})`);gradient.setAttribute('x1',a.x);gradient.setAttribute('y1',a.y);gradient.setAttribute('x2',b.x+.01);gradient.setAttribute('y2',b.y+.01);stream.setAttribute('opacity',String(Math.min(1,.3+p*2)));if(p>=1){legIndex=(legIndex+1)%routes.length;legStart=time+350}earthFrame=nextFrame(drawEarth)}
  function syncEarth(){if(!earthVisible||paused||reduced.matches||document.hidden){if(earthFrame){cancelAnimationFrame(earthFrame);earthFrame=0}return}if(!earthFrame){legStart=0;earthFrame=nextFrame(drawEarth)}}
  const earthObserver=new IntersectionObserver(entries=>{earthVisible=!!entries[0]?.isIntersecting;syncEarth()},{threshold:.12});observers.push(earthObserver);earthObserver.observe(earth);

  setMotion(); measure(); on(window,'load',measure,{once:true}); document.fonts?.ready.then(()=>!destroyed&&measure());
  return ()=>{destroyed=true;if(raf)cancelAnimationFrame(raf);if(earthFrame)cancelAnimationFrame(earthFrame);frames.forEach(id=>cancelAnimationFrame(id));frames.clear();observers.forEach(o=>o.disconnect());removers.splice(0).forEach(fn=>fn());map.remove();qa('dialog[open]').forEach(d=>d.close());document.body.style.overflow='';scope.classList.remove('js','no-motion','tab-hidden')};
}
