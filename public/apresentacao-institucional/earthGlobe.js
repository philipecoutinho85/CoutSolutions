import { CONNECTIONS, LOCATIONS, locationVector, projectGlobe, routePoint, viewToGlobeMatrix } from './earthGeometry.js';

const VERTEX = `
attribute vec2 position;
varying vec2 screen;
void main() { screen = position; gl_Position = vec4(position, 0.0, 1.0); }
`;

// Ray/sphere intersection gives a perfectly smooth silhouette without a heavy
// 3D dependency. Satellite textures supply the actual geography and detail.
export const EARTH_FRAGMENT = `
precision highp float;
varying vec2 screen;
uniform sampler2D dayMap;
uniform sampler2D nightMap;
uniform sampler2D cloudMap;
uniform mat3 viewToGlobe;
uniform float cloudDrift;
uniform float pixelWidth;
const float PI = 3.14159265359;
vec2 uvFor(vec3 p) {
  return vec2(atan(p.x, p.z) / (2.0 * PI) + .5, .5 - asin(clamp(p.y, -1.0, 1.0)) / PI);
}
float cloudAt(vec2 uv) {
  return texture2D(cloudMap, vec2(fract(uv.x + cloudDrift), uv.y)).a;
}
void main() {
  vec2 p = vec2(screen.x, screen.y - .06) / .78;
  float r = length(p);
  vec3 light = normalize(vec3(-.62, .48, .65));
  if (r > 1.0) {
    float halo = exp(-(r - 1.0) * 48.0) * .48;
    float daylight = .3 + .7 * max(0.0, dot(normalize(vec3(p, .15)), light));
    float alpha = halo * daylight * (1.0 - smoothstep(1.01, 1.13, r));
    gl_FragColor = vec4(vec3(.19, .48, .94), alpha);
    return;
  }
  vec3 n = vec3(p, sqrt(max(0.0, 1.0 - dot(p, p))));
  vec3 local = viewToGlobe * n;
  vec2 uv = uvFor(local);
  vec3 surface = pow(texture2D(dayMap, uv).rgb, vec3(2.2));
  float sun = dot(n, light);
  float day = smoothstep(-.12, .23, sun);
  vec3 color = surface * (.075 + max(sun, 0.0) * 1.6);
  // Clouds have their own altitude, rotation and small, offset ground shadow.
  vec2 cp = p / 1.012;
  vec3 cn = vec3(cp, sqrt(max(0.0, 1.0 - dot(cp, cp))));
  vec2 cuv = uvFor(viewToGlobe * cn);
  float clouds = cloudAt(cuv);
  float shadow = cloudAt(cuv + vec2(.002, .001));
  color *= 1.0 - shadow * .24 * day;
  vec3 night = texture2D(nightMap, uv).rgb;
  // Black ocean stays black; the city light texture appears across the terminator.
  color += pow(night, vec3(1.4)) * vec3(1.15, .79, .40) * (1.0 - day) * 1.15;
  float ocean = smoothstep(.015, .10, surface.b - max(surface.r, surface.g));
  vec3 halfLight = normalize(light + vec3(0.0, 0.0, 1.0));
  color += vec3(.7, .85, 1.0) * pow(max(dot(n, halfLight), 0.0), 72.0) * ocean * .25 * (1.0 - clouds);
  vec3 cloudColor = vec3(.87, .93, 1.0) * (.12 + max(dot(cn, light), 0.0) * 1.35);
  color = mix(color, cloudColor, clouds * .9);
  color += vec3(.13, .39, .8) * pow(1.0 - n.z, 3.5) * (.13 + day * .6);
  color = pow(color / (vec3(1.0) + color * .22), vec3(1.0 / 2.2));
  float alpha = 1.0 - smoothstep(1.0 - pixelWidth, 1.0, r);
  gl_FragColor = vec4(color, alpha);
}
`;

const SOURCES = ['/images/earth-day-2k.webp', '/images/earth-night-2k.webp', '/images/earth-clouds-2k.webp'];
const SVG_NS = 'http://www.w3.org/2000/svg';
const NOOP = { sync() {}, destroy() {} };

export function initEarthGlobe(earth, isPaused) {
  const canvas = earth?.querySelector('.earth-globe-canvas');
  const network = earth?.querySelector('.earth-globe-network');
  if (!canvas || !network) return NOOP;
  let gl;
  try { gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: false, powerPreference: 'low-power' }); }
  catch { return NOOP; }
  if (!gl) return NOOP;

  let disposed = false;
  let failed = false;
  let ready = false;
  let visible = false;
  let loading = false;
  let frame = 0;
  let last = 0;
  let clock = 0;
  let program;
  let buffer;
  let uniforms;
  const textures = [];
  const shaders = [];
  const images = [];
  const vectors = LOCATIONS.map(locationVector);
  const routes = CONNECTIONS.map(([a, b]) => Array.from({ length: 65 }, (_, i) => routePoint(vectors[a], vectors[b], i / 64)));
  const makeSvg = (name, attributes, parent = network) => {
    const element = document.createElementNS(SVG_NS, name);
    for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, String(value));
    parent.append(element);
    return element;
  };
  const routePaths = routes.map(() => makeSvg('path', { class: 'globe-route' }));
  const markers = vectors.map(() => {
    const g = makeSvg('g', { class: 'globe-marker' });
    makeSvg('circle', { r: 12, class: 'globe-marker-halo' }, g);
    makeSvg('circle', { r: 4, class: 'globe-marker-core' }, g);
    makeSvg('circle', { r: 1.7, fill: '#fff5f8' }, g);
    return g;
  });
  const stream = makeSvg('path', { class: 'globe-stream' });
  const head = makeSvg('circle', { r: 3.4, class: 'globe-stream-head' });

  function stop() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
  }
  function release() {
    textures.splice(0).forEach(texture => gl.deleteTexture(texture));
    shaders.splice(0).forEach(shader => gl.deleteShader(shader));
    if (buffer) gl.deleteBuffer(buffer);
    if (program) gl.deleteProgram(program);
    buffer = program = null;
  }
  function fallback() {
    failed = true;
    ready = false;
    stop();
    earth.classList.remove('globe-ready');
    images.forEach(image => { image.onload = image.onerror = null; });
    release();
  }
  function compile(type, source) {
    const shader = gl.createShader(type);
    if (!shader) throw new Error('Earth shader unavailable');
    shaders.push(shader);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error('Earth shader compilation failed');
    return shader;
  }
  function setup() {
    const highp = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT)?.precision;
    program = gl.createProgram();
    if (!program) throw new Error('Earth program unavailable');
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, highp ? EARTH_FRAGMENT : EARTH_FRAGMENT.replace('precision highp', 'precision mediump')));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('Earth shader link failed');
    gl.useProgram(program);
    buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const attribute = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(attribute);
    gl.vertexAttribPointer(attribute, 2, gl.FLOAT, false, 0, 0);
    uniforms = Object.fromEntries(['dayMap', 'nightMap', 'cloudMap', 'viewToGlobe', 'cloudDrift', 'pixelWidth'].map(name => [name, gl.getUniformLocation(program, name)]));
    gl.uniform1i(uniforms.dayMap, 0);
    gl.uniform1i(uniforms.nightMap, 1);
    gl.uniform1i(uniforms.cloudMap, 2);
    // Do not reveal the canvas before all three complete textures are bound.
    images.forEach((image, index) => {
      const texture = gl.createTexture();
      if (!texture) throw new Error('Earth texture unavailable');
      textures.push(texture);
      gl.activeTexture(gl.TEXTURE0 + index);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.generateMipmap(gl.TEXTURE_2D);
    });
    if (gl.getError() !== gl.NO_ERROR) throw new Error('Earth texture upload failed');
    ready = true;
    resize();
    earth.classList.add('globe-ready');
    sync();
  }
  function load() {
    if (loading || disposed || failed) return;
    loading = true;
    let remaining = SOURCES.length;
    for (const source of SOURCES) {
      const image = new Image();
      images.push(image);
      image.decoding = 'async';
      image.onload = () => {
        if (disposed || failed) return;
        if (image.naturalWidth !== 2048 || image.naturalHeight !== 1024) { fallback(); return; }
        if (--remaining === 0) {
          try { setup(); } catch { fallback(); }
        }
      };
      image.onerror = fallback;
      image.src = source;
    }
  }
  function pathFor(points, angle) {
    let connected = false;
    return points.map(point => {
      const p = projectGlobe(point, angle);
      if (!p.visible) { connected = false; return ''; }
      const command = connected ? 'L' : 'M';
      connected = true;
      return `${command}${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
    }).join(' ');
  }
  function draw() {
    if (!ready || disposed || failed) return;
    const angle = .55 + clock * Math.PI * 2 / 160;
    gl.uniformMatrix3fv(uniforms.viewToGlobe, false, viewToGlobeMatrix(angle));
    gl.uniform1f(uniforms.cloudDrift, clock / 1700);
    gl.uniform1f(uniforms.pixelWidth, 2 / canvas.width);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    routePaths.forEach((path, i) => path.setAttribute('d', pathFor(routes[i], angle)));
    markers.forEach((marker, i) => {
      const p = projectGlobe(vectors[i].map(v => v * 1.008), angle);
      marker.setAttribute('transform', `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)})`);
      marker.setAttribute('opacity', p.visible ? String(Math.min(1, Math.max(0, p.z) * 8)) : '0');
    });
    // A single slow pulse at a time makes the intercontinental journey legible.
    const journey = clock / 3.8;
    const index = Math.floor(journey) % CONNECTIONS.length;
    const t = Math.min(1, (journey % 1) / .86);
    const [from, to] = CONNECTIONS[index].map(i => vectors[i]);
    const points = Array.from({ length: 14 }, (_, i) => routePoint(from, to, Math.max(0, t - .12) + Math.min(.12, t) * i / 13));
    stream.setAttribute('d', pathFor(points, angle));
    const p = projectGlobe(routePoint(from, to, t), angle);
    head.setAttribute('cx', p.x.toFixed(2));
    head.setAttribute('cy', p.y.toFixed(2));
    const opacity = t < 1 && clock > 0 ? '1' : '0';
    stream.setAttribute('opacity', opacity);
    head.setAttribute('opacity', p.visible ? opacity : '0');
  }
  function resize() {
    if (!ready || disposed || failed) return;
    const width = earth.getBoundingClientRect().width;
    if (!width) return;
    const cap = matchMedia('(max-width:760px)').matches ? 1.25 : 1.5;
    const size = Math.min(1200, Math.round(width * Math.min(window.devicePixelRatio || 1, cap)));
    if (canvas.width !== size || canvas.height !== size) {
      canvas.width = canvas.height = size;
      gl.viewport(0, 0, size, size);
    }
    draw();
  }
  function canRun() {
    return ready && visible && !disposed && !failed && !document.hidden && !isPaused();
  }
  function animate(now) {
    frame = 0;
    if (!canRun()) { last = 0; return; }
    // 30 fps is sufficient for the slow orbit; do not spend battery offscreen.
    if (!last || now - last >= 32) {
      clock += last ? Math.min((now - last) / 1000, .08) : 0;
      last = now;
      draw();
    }
    frame = requestAnimationFrame(animate);
  }
  function sync() {
    if (disposed || failed) return;
    if (canRun()) {
      if (!frame) frame = requestAnimationFrame(animate);
    } else stop();
  }
  const observer = new IntersectionObserver(entries => {
    if (disposed) return;
    visible = entries[0]?.isIntersecting ?? false;
    if (visible) load();
    sync();
  }, { rootMargin: '100px', threshold: 0 });
  observer.observe(earth);
  const sizeObserver = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(resize);
  sizeObserver?.observe(earth);
  window.addEventListener('resize', resize, { passive: true });
  // Fall back to the static high-resolution globe after GPU context loss.
  const contextLost = event => { event.preventDefault(); fallback(); };
  canvas.addEventListener('webglcontextlost', contextLost);
  return {
    sync,
    destroy() {
      disposed = true;
      stop();
      observer.disconnect();
      sizeObserver?.disconnect();
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('webglcontextlost', contextLost);
      images.forEach(image => { image.onload = image.onerror = null; });
      release();
      network.replaceChildren();
      earth.classList.remove('globe-ready');
    },
  };
}
