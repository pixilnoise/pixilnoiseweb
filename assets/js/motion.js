/* v79 — real-time WebGL score, lightweight build.
   Same scene as v75, but:
   - per-frame constants (rotations / orbit positions) are computed once on the CPU
   - the octagon gates use a fold instead of atan/cos
   - the core + 6 shards are skipped by a bounding sphere when the ray is far away
   - normals use 4 samples instead of 6
   - a pixel budget (with automatic step-down on slow devices) caps the render size
   - lower frame rate / resolution once the hero has scrolled away
   - WebGL starts after the page has loaded, so text and images appear first
   No network, audio, video or dependencies. */
(() => {
  'use strict';
  const hero = document.querySelector('.hero');
  if (!hero) return;
  document.body.classList.add('mv-home');
  const stage = document.createElement('div');
  stage.className = 'mv-stage'; stage.setAttribute('aria-hidden', 'true');
  stage.innerHTML = '<div class="mv-art a"></div><canvas class="mv-canvas"></canvas>';
  document.body.prepend(stage);
  const canvas = stage.querySelector('canvas');

  const vertex = `attribute vec2 position;void main(){gl_Position=vec4(position,0.,1.);}`;
  const fragment = `
precision highp float;
uniform vec2 resolution;
uniform vec2 pointer;
uniform float time;
uniform float progress;
uniform float lightMode;
uniform float travel;
uniform float gateTwist;
uniform float coreSize;
uniform float orbitBound;
uniform mat2 slabRot;
uniform mat2 coreRotA;
uniform mat2 coreRotB;
uniform mat3 camRot;
uniform vec3 shardOffset[6];
uniform mat2 shardRot[6];
uniform float shardSize[6];
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float box(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}
float octa(vec3 p,float s){p=abs(p);return (p.x+p.y+p.z-s)*.57735027;}
vec2 scene(vec3 p){
 vec3 q=p;
 q.xy=rot(q.z*.10+gateTwist)*q.xy;
 q.z=mod(q.z+travel,4.)-2.;
 // Octagonal portal: distance to the nearest of the 8 edge normals (same as the atan/cos form).
 vec2 f=abs(q.xy);
 float side=max(max(f.x,f.y),(f.x+f.y)*.70710678);
 float gate=max(abs(side-(3.5+progress*.2))-.14,abs(q.z)-.24);
 float rail=max(abs(side-3.31)-.025,abs(q.z+.245)-.013);
 vec2 result=vec2(gate,1.);
 if(rail<result.x)result=vec2(rail,2.);
 vec3 b=p;
 b.z=mod(b.z+travel,6.)-3.;
 b.xy=slabRot*b.xy;
 float slabs=box(vec3(abs(b.x)-4.35,b.y,b.z),vec3(.26,2.4,.7));
 if(slabs<result.x)result=vec2(slabs,1.);
 // Core + orbiting fragments: only evaluated when the bounding sphere could be closer.
 vec3 c=p-vec3(.35,0.,6.8);
 if(length(c)-orbitBound<result.x){
  c.xz=coreRotA*c.xz;
  c.yz=coreRotB*c.yz;
  float core=octa(c,coreSize);
  if(core<result.x)result=vec2(core,3.);
  for(int i=0;i<6;i++){
   vec3 k=c-shardOffset[i];
   k.xy=shardRot[i]*k.xy;
   float shard=octa(k,shardSize[i]);
   if(shard<result.x)result=vec2(shard,3.);
  }
 }
 return result;
}
vec3 normal(vec3 p){
 const vec2 k=vec2(1.,-1.);const float e=.003;
 return normalize(k.xyy*scene(p+k.xyy*e).x+k.yyx*scene(p+k.yyx*e).x+k.yxy*scene(p+k.yxy*e).x+k.xxx*scene(p+k.xxx*e).x);
}
void main(){
 vec2 uv=(gl_FragCoord.xy*2.-resolution)/resolution.y;
 uv.x-=resolution.x/resolution.y*.30;
 vec3 ro=vec3(pointer.x*.42,sin(time*.13)*.15+pointer.y*.30,-3.+progress*.6);
 vec3 rd=camRot*normalize(vec3(uv,1.75));
 vec3 bg=mix(vec3(.012,.019,.034),vec3(.80,.85,.91),lightMode);
 vec3 col=bg;float d=0.;vec2 hit=vec2(0.);bool found=false;
 for(int i=0;i<72;i++){
  hit=scene(ro+rd*d);
  if(hit.x<.0035){found=true;break;}
  d+=max(hit.x*.8,.002);
  if(d>42.)break;
 }
 if(found){
  vec3 p=ro+rd*d,n=normal(p);
  vec3 key=normalize(vec3(-3.,5.,-4.));
  float diffuse=max(dot(n,key),0.);
  float spec=pow(max(dot(reflect(-key,n),-rd),0.),36.);
  float rim=pow(1.-max(dot(n,-rd),0.),3.);
  vec3 metal=mix(vec3(.14,.19,.26),vec3(.41,.48,.57),lightMode);
  if(hit.y>2.5)metal=mix(vec3(.36,.45,.57),vec3(.55,.63,.73),lightMode);
  col=metal*(.24+diffuse*.9)+spec*.55+vec3(.15,.23,.34)*rim;
  if(hit.y>1.5&&hit.y<2.5)col=mix(vec3(.45,.72,.84),vec3(.10,.32,.45),lightMode)*(.8+.2*sin(time*.7-p.z*.35));
  col=mix(col,bg,1.-exp(-d*.043));
 }
 float vignette=1.-min(length(uv)*.10,.32);
 col=mix(bg,col,vignette);
 gl_FragColor=vec4(col,1.);
}`;

  const UNIFORMS = ['resolution', 'pointer', 'time', 'progress', 'lightMode', 'travel', 'gateTwist',
    'coreSize', 'orbitBound', 'slabRot', 'coreRotA', 'coreRotB', 'camRot', 'shardOffset', 'shardRot', 'shardSize'];
  const SHARD_SIZE = new Float32Array(6).map((_, i) => .36 + Math.sin(i * 4) * .09);
  const shardOffset = new Float32Array(18), shardRot = new Float32Array(24);
  const m2 = (out, o, a) => { const c = Math.cos(a), s = Math.sin(a); out[o] = c; out[o + 1] = -s; out[o + 2] = s; out[o + 3] = c; return out; };
  const slabRot = new Float32Array(4), coreRotA = new Float32Array(4), coreRotB = new Float32Array(4), camRot = new Float32Array(9);

  // Pixel budgets (rendered pixels, not CSS pixels). The canvas is stretched with CSS.
  const small = () => innerWidth < 700;
  const TIERS = [620000, 440000, 310000, 210000];
  let tier = small() ? 2 : 0;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let gl = null, program, uniforms, raf = 0, last = 0, t = 0, x = 0, y = 0, tx = 0, ty = 0,
    scroll = 0, targetScroll = 0, lost = false, deep = false, slowFrames = [];

  function setup() {
    function compile(type, src) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { gl.deleteShader(s); throw Error('MV shader unavailable'); } return s; }
    const vs = compile(gl.VERTEX_SHADER, vertex), fs = compile(gl.FRAGMENT_SHADER, fragment);
    program = gl.createProgram(); gl.attachShader(program, vs); gl.attachShader(program, fs); gl.linkProgram(program); gl.deleteShader(vs); gl.deleteShader(fs);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error('MV program unavailable');
    gl.useProgram(program); const buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const attr = gl.getAttribLocation(program, 'position'); gl.enableVertexAttribArray(attr); gl.vertexAttribPointer(attr, 2, gl.FLOAT, false, 0, 0);
    uniforms = {}; UNIFORMS.forEach(k => uniforms[k] = gl.getUniformLocation(program, k));
    gl.uniform1fv(uniforms.shardSize, SHARD_SIZE);
    stage.classList.remove('mv-fallback');
  }

  function resize() {
    if (!gl) return;
    const w = innerWidth, h = innerHeight;
    // Below the hero the scene sits behind translucent sections: half the pixels are plenty.
    const budget = TIERS[tier] * (deep ? .5 : 1);
    const scale = Math.min(devicePixelRatio || 1, small() ? .7 : .85, Math.sqrt(budget / (w * h)));
    const cw = Math.max(1, Math.round(w * scale)), ch = Math.max(1, Math.round(h * scale));
    if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
    gl.viewport(0, 0, canvas.width, canvas.height); draw();
  }

  function draw() {
    if (lost || !gl) return;
    const still = reduce.matches;
    const T = still ? 4 : t, P = still ? 0 : scroll, px = still ? 0 : x, py = still ? 0 : y;
    // Per-frame constants that used to be recomputed for every pixel and every ray step.
    m2(slabRot, 0, P * .7);
    m2(coreRotA, 0, T * .24 + px * .45 + P);
    m2(coreRotB, 0, T * .17 + py * .4);
    const orbit = 1.65 + P * .8;
    for (let i = 0; i < 6; i++) {
      const a = i * 1.04719755 + T * .20;
      shardOffset[i * 3] = Math.cos(a) * orbit;
      shardOffset[i * 3 + 1] = Math.sin(a) * orbit;
      shardOffset[i * 3 + 2] = Math.sin(a * 2 + T * .2) * .42 * orbit;
      m2(shardRot, i * 4, -a - T * .15);
    }
    // Camera: rd.xy, then rd.xz, then rd.yz rotations of the original shader, folded into one matrix.
    const r1 = Math.sin(T * .11) * .075 + P * .17, r2 = px * .075, r3 = py * .05 - P * .045;
    const rotate = (v) => {
      let c = Math.cos(r1), s = Math.sin(r1); let a = c * v[0] + s * v[1], b = -s * v[0] + c * v[1]; v[0] = a; v[1] = b;
      c = Math.cos(r2); s = Math.sin(r2); a = c * v[0] + s * v[2]; b = -s * v[0] + c * v[2]; v[0] = a; v[2] = b;
      c = Math.cos(r3); s = Math.sin(r3); a = c * v[1] + s * v[2]; b = -s * v[1] + c * v[2]; v[1] = a; v[2] = b;
      return v;
    };
    camRot.set(rotate([1, 0, 0]), 0); camRot.set(rotate([0, 1, 0]), 3); camRot.set(rotate([0, 0, 1]), 6);

    gl.useProgram(program);
    gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
    gl.uniform2f(uniforms.pointer, px, py);
    gl.uniform1f(uniforms.time, T);
    gl.uniform1f(uniforms.progress, P);
    gl.uniform1f(uniforms.lightMode, document.documentElement.dataset.theme === 'light' ? 1 : 0);
    gl.uniform1f(uniforms.travel, (T * 1.15 + P * 9) % 12); // 12 = lcm(4, 6): keeps precision forever
    gl.uniform1f(uniforms.gateTwist, Math.sin(T * .15) * .22 + P * .55);
    gl.uniform1f(uniforms.coreSize, 1.18 - P * .12);
    gl.uniform1f(uniforms.orbitBound, orbit * 1.09 + .5);
    gl.uniformMatrix2fv(uniforms.slabRot, false, slabRot);
    gl.uniformMatrix2fv(uniforms.coreRotA, false, coreRotA);
    gl.uniformMatrix2fv(uniforms.coreRotB, false, coreRotB);
    gl.uniformMatrix3fv(uniforms.camRot, false, camRot);
    gl.uniform3fv(uniforms.shardOffset, shardOffset);
    gl.uniformMatrix2fv(uniforms.shardRot, false, shardRot);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }

  function frame(now) {
    raf = 0; if (document.hidden || lost || reduce.matches) { last = 0; return; }
    const interval = deep ? 50 : 33; // ~30fps in the hero, ~20fps behind the sections
    if (!last || now - last >= interval) {
      const gap = last ? now - last : 0;
      const dt = last ? Math.min(gap / 1000, .1) : 0; last = now; t += dt;
      const ease = 1 - Math.exp(-dt * 4); x += (tx - x) * ease; y += (ty - y) * ease; scroll += (targetScroll - scroll) * ease;
      const nowDeep = scroll > 1.05;
      if (nowDeep !== deep) { deep = nowDeep; slowFrames = []; resize(); } else draw();
      // Automatic quality: if frames keep arriving late, render fewer pixels.
      if (gap) {
        slowFrames.push(gap > interval * 1.45 ? 1 : 0);
        if (slowFrames.length > 24) slowFrames.shift();
        if (slowFrames.length === 24 && slowFrames.reduce((a, b) => a + b) > 14 && tier < TIERS.length - 1) {
          tier++; slowFrames = []; resize();
        }
      }
    }
    raf = requestAnimationFrame(frame);
  }
  function sync() { cancelAnimationFrame(raf); raf = 0; last = 0; slowFrames = []; if (!gl) return; if (!document.hidden && !lost && !reduce.matches) raf = requestAnimationFrame(frame); else if (!lost) draw(); }
  function onScroll() { targetScroll = Math.min(2.8, Math.max(0, window.scrollY / Math.max(innerHeight, 1))); }

  function start() {
    gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: false, powerPreference: 'low-power' });
    if (!gl) { stage.classList.add('mv-fallback'); return; }
    try { setup(); } catch (_) { gl = null; stage.classList.add('mv-fallback'); return; }
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; stage.classList.add('mv-fallback'); sync(); });
    canvas.addEventListener('webglcontextrestored', () => { try { setup(); lost = false; resize(); sync(); } catch (_) { stage.classList.add('mv-fallback'); } });
    new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    onScroll(); scroll = targetScroll; deep = scroll > 1.05; resize(); sync();
    requestAnimationFrame(() => stage.classList.add('mv-ready'));
  }

  window.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; tx = (e.clientX / innerWidth - .5) * 2; ty = (.5 - e.clientY / innerHeight) * 2; }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { tx = ty = 0; });
  window.addEventListener('scroll', onScroll, { passive: true });
  let resizeTimer = 0;
  window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(resize, 120); }, { passive: true });
  document.addEventListener('visibilitychange', sync); reduce.addEventListener('change', sync);
  window.addEventListener('pageshow', () => { onScroll(); sync(); });
  window.addEventListener('pagehide', () => { cancelAnimationFrame(raf); raf = 0; });

  // Let the page (text, logo, artwork) paint first; compile the shader afterwards.
  const kick = () => (window.requestIdleCallback ? requestIdleCallback(start, { timeout: 600 }) : setTimeout(start, 60));
  if (document.readyState === 'complete') kick(); else window.addEventListener('load', kick, { once: true });
})();
