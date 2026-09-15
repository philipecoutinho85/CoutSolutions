/** Tiny demand-rendered depth illusion. The photograph is always the fallback. */
export function initializeLegalOfficeDepth(root: HTMLElement, picture: HTMLImageElement, canvas: HTMLCanvasElement, interaction: HTMLElement = root) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const fallback = (reason: string) => {
    root.dataset.depth = 'layers';
    root.dataset.depthFallback = reason;
    const move = (event: PointerEvent) => {
      if (reduce.matches || !fine.matches || event.pointerType !== 'mouse') return;
      const box = root.getBoundingClientRect();
      const x = ((event.clientX-box.left)/box.width-.5)*9;
      const y = ((event.clientY-box.top)/box.height-.5)*5;
      root.style.setProperty('--legal-fallback-x', `${x}px`);
      root.style.setProperty('--legal-fallback-y', `${y}px`);
      root.style.setProperty('--legal-light-x', `${x*4}px`);
    };
    const reset = () => {
      root.style.setProperty('--legal-fallback-x','0px');
      root.style.setProperty('--legal-fallback-y','0px');
      root.style.setProperty('--legal-light-x','0px');
    };
    interaction.addEventListener('pointermove',move);
    interaction.addEventListener('pointerleave',reset);
    reduce.addEventListener('change',reset);
    return () => {
      interaction.removeEventListener('pointermove',move); interaction.removeEventListener('pointerleave',reset);
      reduce.removeEventListener('change',reset); reset(); delete root.dataset.depth; delete root.dataset.depthFallback;
    };
  };
  if (reduce.matches || !fine.matches || !picture.complete || !picture.naturalWidth) return () => {};
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' });
  if (!gl) return fallback('context-unavailable');
  const shaders: WebGLShader[] = [];
  const compile = (type: number, code: string) => {
    const shader = gl.createShader(type);
    if (!shader) throw new Error('Shader unavailable');
    shaders.push(shader); gl.shaderSource(shader, code); gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error('Shader unavailable');
    return shader;
  };
  const program = gl.createProgram();
  const buffer = gl.createBuffer();
  const texture = gl.createTexture();
  if (!program || !buffer || !texture) {
    gl.deleteProgram(program); gl.deleteBuffer(buffer); gl.deleteTexture(texture);
    return fallback('resources-unavailable');
  }
  try {
    gl.attachShader(program, compile(gl.VERTEX_SHADER, `
      attribute vec2 position; varying vec2 uv;
      void main(){ uv=position*.5+.5; gl_Position=vec4(position,0.,1.); }
    `));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, `
      precision mediump float;
      uniform sampler2D photo; uniform vec2 pointer; uniform vec2 cover;
      varying vec2 uv;
      void main(){
        vec2 base=(uv-.5)*cover/1.04+.5;
        vec2 p=vec2(base.x,1.-base.y);
        // Broad planes of the panoramic office, softly joined and subtly displaced.
        float floorDepth=smoothstep(.66,1.,p.y)*.84;
        float deskDepth=smoothstep(.46,.52,p.y)*(1.-smoothstep(.65,.72,p.y))*smoothstep(.33,.38,p.x)*(1.-smoothstep(.70,.74,p.x))*.43;
        float leftReveal=(1.-smoothstep(.25,.30,p.x))*.78;
        float library=(1.-smoothstep(.32,.38,p.x))*.29;
        float chair=smoothstep(.78,.86,p.x)*smoothstep(.61,.73,p.y)*.96;
        float ceiling=(1.-smoothstep(.13,.26,p.y))*.40;
        float depth=max(max(max(floorDepth,deskDepth),max(leftReveal,library)),max(chair,ceiling));
        vec2 shift=vec2(pointer.x,-pointer.y)*(.0015+depth*.010);
        vec3 color=texture2D(photo,base+shift).rgb;
        // Restrained reflection on foreground glazing follows the viewer.
        float pane=smoothstep(.58,.67,p.x);
        float glint=exp(-pow((p.x+p.y*.06-.79-pointer.x*.025)*35.,2.))*pane;
        color+=vec3(.035,.042,.05)*glint*(.35+abs(pointer.x)*.4);
        gl_FragColor=vec4(color,1.);
      }
    `));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('Program unavailable');
    gl.useProgram(program); gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(position); gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, texture); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, picture);
  } catch {
    shaders.forEach(shader => gl.deleteShader(shader));
    gl.deleteProgram(program); gl.deleteTexture(texture); gl.deleteBuffer(buffer);
    return fallback('shader-unavailable');
  }
  const pointerUniform = gl.getUniformLocation(program, 'pointer');
  const coverUniform = gl.getUniformLocation(program, 'cover');
  let frame = 0, disposed = false, visible = true, lost = false;
  let x = 0, y = 0, targetX = 0, targetY = 0, scrollY = 0;
  const allowed = () => !disposed && !lost && visible && !document.hidden && !reduce.matches && fine.matches;
  const paint = () => {
    frame = 0;
    if (!allowed()) return;
    x += (targetX-x)*.085; y += (targetY+scrollY-y)*.085;
    gl.uniform2f(pointerUniform,x,y); gl.drawArrays(gl.TRIANGLES,0,6);
    root.dataset.depth = 'ready';
    if (Math.abs(targetX-x)+Math.abs(targetY+scrollY-y)>.0005) frame=requestAnimationFrame(paint);
  };
  const request = () => { if (!frame && allowed()) frame=requestAnimationFrame(paint); };
  const resize = () => {
    const width=canvas.clientWidth, height=canvas.clientHeight;
    if (!width || !height) return;
    const dpr=Math.min(devicePixelRatio || 1,1.25);
    canvas.width=Math.round(width*dpr); canvas.height=Math.round(height*dpr);
    gl.viewport(0,0,canvas.width,canvas.height);
    const ratio=width/height, imageRatio=picture.naturalWidth/picture.naturalHeight;
    gl.uniform2f(coverUniform,Math.min(1,ratio/imageRatio),Math.min(1,imageRatio/ratio));
    request();
  };
  const move = (event: PointerEvent) => {
    if (!allowed() || event.pointerType !== 'mouse') return;
    const box=root.getBoundingClientRect();
    targetX=((event.clientX-box.left)/box.width-.5)*1.4;
    targetY=((event.clientY-box.top)/box.height-.5)*.7;
    root.style.setProperty('--legal-light-x',`${targetX*26}px`);
    request();
  };
  const leave = () => { targetX=0; targetY=0; root.style.setProperty('--legal-light-x','0px'); request(); };
  const scroll = () => {
    if (!allowed()) return;
    const box=root.getBoundingClientRect();
    scrollY=Math.max(-.2,Math.min(.2,(.5-(box.top+box.height/2)/innerHeight)*.35));
    request();
  };
  const stop = () => { cancelAnimationFrame(frame); frame=0; };
  const visibility = () => { if (!allowed()) stop(); else request(); };
  const preference = () => {
    if (reduce.matches || !fine.matches) { stop(); delete root.dataset.depth; }
    else { x=0; y=0; targetX=0; targetY=0; request(); }
  };
  const contextLost = (event: Event) => { event.preventDefault(); lost=true; stop(); delete root.dataset.depth; };
  const sizeObserver=new ResizeObserver(resize);
  const viewObserver=new IntersectionObserver(([entry]) => { visible=entry.isIntersecting; visibility(); });
  sizeObserver.observe(canvas); viewObserver.observe(root);
  interaction.addEventListener('pointermove',move); interaction.addEventListener('pointerleave',leave);
  window.addEventListener('scroll',scroll,{passive:true});
  document.addEventListener('visibilitychange',visibility);
  reduce.addEventListener('change',preference); fine.addEventListener('change',preference);
  canvas.addEventListener('webglcontextlost',contextLost);
  resize();
  return () => {
    disposed=true; stop(); delete root.dataset.depth;
    sizeObserver.disconnect(); viewObserver.disconnect();
    interaction.removeEventListener('pointermove',move); interaction.removeEventListener('pointerleave',leave);
    window.removeEventListener('scroll',scroll); document.removeEventListener('visibilitychange',visibility);
    reduce.removeEventListener('change',preference); fine.removeEventListener('change',preference);
    canvas.removeEventListener('webglcontextlost',contextLost);
    shaders.forEach(shader=>gl.deleteShader(shader));
    gl.deleteTexture(texture); gl.deleteBuffer(buffer); gl.deleteProgram(program);
  };
}
