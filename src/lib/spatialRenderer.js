// Small native WebGL scene renderer. Real ray/surface intersection and camera
// movement without an additional engine, downloaded models or postprocessing.
const vertex = 'attribute vec2 position; varying vec2 uv; void main(){uv=position;gl_Position=vec4(position,0.,1.);}';
const fragment = `
precision highp float;
varying vec2 uv;
uniform vec2 resolution;
uniform vec2 pointer;
uniform float clock;
uniform float progress;
uniform float scene;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float box(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}
vec2 map(vec3 p){
 float d=100.;float material=0.;
 if(scene<.5){
  for(int i=0;i<9;i++){
   float f=float(i);vec3 q=p;
   vec3 center=vec3(sin(f*2.39)*1.7,cos(f*1.79)*1.4,sin(f*1.8)*.8);
   center*=1.-progress*.17;q-=center;
   q.xy=rot(f*.8+clock*.07)*q.xy;q.xz=rot(f+clock*.045)*q.xz;
   float cube=box(q,vec3(.30+mod(f,3.)*.055));
   if(cube<d){d=cube;material=0.;}
  }
 }else if(scene<1.5){
  for(int i=0;i<4;i++){
   float f=float(i);vec3 q=p-vec3(0.,1.35-f*.82,0.);
   float radius=1.5-f*.18;
   float wall=abs(length(q.xz)-radius)-.026;
   float shell=max(wall,abs(q.y)-.33);
   float edge=length(vec2(length(q.xz)-radius,abs(q.y)-.33))-.018;
   if(shell<d){d=shell;material=1.+f*.23;}
   if(edge<d){d=edge;material=3.+f*.23;}
  }
 }else{
  vec3 q=p;q.xy=rot(.2)*q.xy;q.xz=rot(clock*.065)*q.xz;
  d=length(q)-1.12;material=2.;
  float band=length(vec2(length(q.xz)-1.65,q.y))-.019;
  if(band<d){d=band;material=3.;}
  q.yz=rot(1.15)*q.yz;
  band=length(vec2(length(q.xz)-1.53,q.y))-.012;
  if(band<d){d=band;material=3.;}
 }
 float floorD=p.y+2.;
 if(floorD<d){d=floorD;material=4.5;}
 return vec2(d,material);
}
vec3 normal(vec3 p){vec2 e=vec2(.002,0.);return normalize(vec3(map(p+e.xyy).x-map(p-e.xyy).x,map(p+e.yxy).x-map(p-e.yxy).x,map(p+e.yyx).x-map(p-e.yyx).x));}
void main(){
 vec2 p=uv; p.x*=resolution.x/resolution.y;
 vec3 ro=vec3(pointer.x*.18,.45+pointer.y*.15,6.-progress*.65);
 vec3 target=vec3(0.,-.1+progress*.25,0.);
 vec3 f=normalize(target-ro),r=normalize(cross(f,vec3(0.,1.,0.))),u=cross(r,f);
 vec3 rd=normalize(f*1.8+r*p.x+u*p.y);
 float t=0.;vec2 hit=vec2(0.);vec3 pos;
 for(int i=0;i<56;i++){pos=ro+rd*t;hit=map(pos);if(hit.x<.002||t>16.)break;t+=hit.x*.85;}
 vec3 color=vec3(.008,.011,.016);
 if(t<16.){
  vec3 n=normal(pos);float diffuse=max(0.,dot(n,normalize(vec3(-2.,5.,4.))));
  float fresnel=pow(1.-max(0.,dot(n,-rd)),3.);
  float spec=pow(max(0.,dot(reflect(normalize(vec3(2.,-5.,-4.)),n),-rd)),45.);
  vec3 pink=vec3(.99,.055,.21),blue=vec3(.24,.47,.65);
  color=vec3(.014,.018,.025)+vec3(.12,.135,.16)*diffuse+blue*fresnel*.5+vec3(.8)*spec*.45;
  color+=pink*pow(max(0.,dot(n,normalize(vec3(2.,-1.,3.)))),5.)*.13;
  if(hit.y>1. && hit.y<2.)color=mix(color,vec3(.045,.055,.075),.38)+pink*(hit.y-1.)*.13+fresnel*vec3(.22,.28,.34);
  if(hit.y>2.9&&hit.y<4.3)color=mix(blue,pink,clamp((hit.y-3.)*1.5,0.,1.))*1.55;
  if(hit.y>1.9&&hit.y<2.1){
    vec3 q=pos;q.xz=rot(clock*.065)*q.xz;
    float grid=pow(abs(sin(q.y*28.)*sin(atan(q.x,q.z)*22.)),28.);
    color+=pink*grid*.65; color+=pink*fresnel*.8;
  }
  if(hit.y>4.4){
   float ring=exp(-abs(length(pos.xz)-1.85)*38.);
   float grid=pow(max(abs(sin(pos.x*2.)),abs(sin(pos.z*2.))),100.);
   color=vec3(.014,.018,.023)+grid*.021+pink*ring*.55;
   color+=pink*.09*exp(-length(pos.xz)*.65);
  }
  color*=exp(-t*.026);
 }
 float vignette=1.-.27*length(uv);
 gl_FragColor=vec4(pow(max(color*vignette,0.),vec3(.78)),1.);
}`;
export function createSpatialRenderer(canvas, kind, paused) {
  let gl;
  try { gl=canvas.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'}); } catch { return () => {}; }
  if(!gl) return () => {};
  let frame=0, visible=false, stopped=false, last=0, clock=0;
  const shaders=[];
  const compile=(type,source)=>{const s=gl.createShader(type);shaders.push(s);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error('Spatial shader: '+gl.getShaderInfoLog(s));return s;};
  let program, buffer;
  function cleanup(){stopped=true;cancelAnimationFrame(frame);observer?.disconnect();resizeObserver?.disconnect();document.removeEventListener('visibilitychange',sync);window.removeEventListener('cout:motion',sync);canvas.removeEventListener('webglcontextlost',lost);if(buffer)gl.deleteBuffer(buffer);if(program)gl.deleteProgram(program);shaders.forEach(s=>gl.deleteShader(s));}
  let observer,resizeObserver;
  function lost(event){event.preventDefault();canvas.classList.remove('cx-rendered');cleanup();}
  try {
    program=gl.createProgram();gl.attachShader(program,compile(gl.VERTEX_SHADER,vertex));gl.attachShader(program,compile(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Spatial program');
    gl.useProgram(program);buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
    const attr=gl.getAttribLocation(program,'position');gl.enableVertexAttribArray(attr);gl.vertexAttribPointer(attr,2,gl.FLOAT,false,0,0);
    const uniforms=Object.fromEntries(['resolution','pointer','clock','progress','scene'].map(k=>[k,gl.getUniformLocation(program,k)]));
    function draw(now=0){
      if(stopped)return;
      const root=canvas.closest('.cx-scene');
      const state=root?._cxState||{x:0,y:0,progress:0};
      const width=canvas.clientWidth,height=canvas.clientHeight;
      const ratio=Math.min(1,760/Math.max(width,height));
      const w=Math.max(2,Math.round(width*ratio)),h=Math.max(2,Math.round(height*ratio));
      if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h);}
      gl.uniform2f(uniforms.resolution,w,h);gl.uniform2f(uniforms.pointer,state.x,state.y);gl.uniform1f(uniforms.clock,clock);gl.uniform1f(uniforms.progress,paused()?0:state.progress);gl.uniform1f(uniforms.scene,kind);gl.drawArrays(gl.TRIANGLES,0,6);
      canvas.classList.add('cx-rendered');
    }
    function animate(now){frame=0;if(stopped||!visible||document.hidden||paused())return;if(now-last>40){clock+=last?Math.min((now-last)/1000,.1):0;last=now;draw(now);}frame=requestAnimationFrame(animate);}
    function syncInner(){cancelAnimationFrame(frame);frame=0;last=0;if(visible&&!document.hidden&&!stopped){draw();if(!paused())frame=requestAnimationFrame(animate);}}
    sync=syncInner;
    observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();},{rootMargin:'80px'});observer.observe(canvas);
    resizeObserver=new ResizeObserver(()=>{if(visible)draw();});resizeObserver.observe(canvas);
    document.addEventListener('visibilitychange',sync);window.addEventListener('cout:motion',sync);canvas.addEventListener('webglcontextlost',lost);
  }catch(error){console.warn('Spatial rendering unavailable', String(error));cleanup();}
  return cleanup;
  function sync(){}
}
