import { viewToGlobeMatrix, LOCATIONS, CONNECTIONS, locationVector, projectGlobe, routePoint } from './earthGeometry.js';
// CPU fallback for browsers without WebGL. Draw one textured, lit sphere;
// retain navigation and geographic context without an ongoing GPU/CPU loop.
export function drawEarthFallback(root) {
  let disposed = false;
  const canvas = document.createElement('canvas');
  canvas.className = 'cx-earth-cpu'; canvas.width = canvas.height = 800;
  const context = canvas.getContext('2d');
  if (!context) return () => {};
  const observer = new IntersectionObserver(async entries => {
    if (!entries[0].isIntersecting) return;
    observer.disconnect();
    try {
      const images = await Promise.all(['/images/earth-day-2k.webp', '/images/earth-night-2k.webp', '/images/earth-clouds-2k.webp'].map(source => new Promise((resolve, reject) => { const image = new Image(); image.onload = () => resolve(image); image.onerror = reject; image.src = source; })));
      if (disposed) return;
      const maps = images.map(image => { const c = document.createElement('canvas'); c.width = 2048; c.height = 1024; const ctx = c.getContext('2d'); ctx.drawImage(image, 0, 0); return ctx.getImageData(0, 0, 2048, 1024).data; });
      const n = 800; const frame = context.createImageData(n,n); const data = frame.data;
      const m = viewToGlobeMatrix(.88);
      for (let y=0;y<n;y++) for(let x=0;x<n;x++) {
        const px=(x/n*2-1)/.78, py=(1-y/n*2-.06)/.78, r=px*px+py*py;
        const out=(y*n+x)*4;
        if(r>1){const a=Math.exp(-(Math.sqrt(r)-1)*48)*.55;if(a<.004)continue;data[out]=60;data[out+1]=131;data[out+2]=225;data[out+3]=a*255;continue;}
        const z=Math.sqrt(1-r);
        const gx=m[0]*px+m[3]*py+m[6]*z, gy=m[1]*px+m[4]*py+m[7]*z, gz=m[2]*px+m[5]*py+m[8]*z;
        const u=(Math.atan2(gx,gz)/(2*Math.PI)+.5)*2048, v=(.5-Math.asin(Math.max(-1,Math.min(1,gy)))/Math.PI)*1024;
        const idx=(Math.min(1023,Math.floor(v))*2048+Math.max(0,Math.min(2047,Math.floor(u))))*4;
        const sun=Math.max(0,px*-.62+py*.48+z*.65);
        const night=1-Math.min(1,Math.max(0,(sun-.04)*3.3));
        const rim=Math.pow(1-z,3.5);
        const clouds=maps[2][idx+3]/255;
        for(let c=0;c<3;c++)data[out+c]=Math.min(255,(maps[0][idx+c]*(.12+sun*.8)+maps[1][idx+c]*night*[1.05,.74,.4][c])*(1-clouds*.65)+[208,223,245][c]*clouds*(.17+sun*.73)+[35,87,173][c]*rim*.75);
        data[out+3]=Math.min(255,(1-Math.sqrt(r))*80000);
      }
      context.putImageData(frame,0,0);root.append(canvas);root.classList.add('cx-cpu-ready');
      const network=root.querySelector('.earth-globe-network');
      const ns='http://www.w3.org/2000/svg';
      if(network){
        const vectors=LOCATIONS.map(locationVector);
        for(const [a,b] of CONNECTIONS){
          let joined=false;
          const path=Array.from({length:65},(_,i)=>projectGlobe(routePoint(vectors[a],vectors[b],i/64),.88)).map(p=>{if(!p.visible){joined=false;return '';}const cmd=joined?'L':'M';joined=true;return `${cmd}${p.x.toFixed(2)} ${p.y.toFixed(2)}`;}).join(' ');
          const element=document.createElementNS(ns,'path');element.setAttribute('class','globe-route');element.setAttribute('d',path);network.append(element);
        }
        vectors.forEach((v,i)=>{const p=projectGlobe(v,.88);if(!p.visible)return;const group=document.createElementNS(ns,'g');group.setAttribute('class',i===0?'globe-marker globe-origin':'globe-marker');group.setAttribute('transform',`translate(${p.x} ${p.y})`);for(const [radius,style]of [[12,'globe-marker-halo'],[4,'globe-marker-core']]){const circle=document.createElementNS(ns,'circle');circle.setAttribute('r',String(radius));circle.setAttribute('class',style);group.append(circle);}network.append(group);});
      }
    } catch { /* Retain the existing image when texture decoding is unavailable. */ }
  },{rootMargin:'100px'});
  observer.observe(root);
  return () => { disposed=true;observer.disconnect();canvas.remove();root.classList.remove('cx-cpu-ready');root.querySelector('.earth-globe-network')?.replaceChildren(); };
}
