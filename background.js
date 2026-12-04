/* v79 — shared background (stars + cursor glow), lightweight build.
   Replaces the per-page inline script that moved ~100 <span> stars with
   left/top every frame (a layout pass per frame).
   - stars are drawn on one <canvas> (~30fps), colours read from the .star CSS rule
   - the cursor glow moves with transform only, and stops updating once it settles
   - HOME skips the stars: they sit underneath the opaque 3D stage there
   - everything pauses in hidden tabs and while RANDOM SELECT is open */
(() => {
  'use strict';
  const layer = document.getElementById('stars');
  const glow = document.getElementById('cursorGlow');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const isHome = !!document.querySelector('.hero');
  const paused = () => document.body.classList.contains('random-boss-active');

  let w = innerWidth, h = innerHeight;
  let mx = w / 2, my = h / 2, tx = mx, ty = my;

  /* ---------- stars ---------- */
  let canvas = null, ctx = null, dpr = 1, stars = [];
  function readStarStyle() {
    const probe = document.createElement('span');
    probe.className = 'star';
    probe.style.cssText = 'position:absolute;left:-99px;top:-99px;width:2px;height:2px';
    layer.appendChild(probe);
    const cs = getComputedStyle(probe);
    const fill = cs.backgroundColor || '#fff';
    let shadowColor = 'rgba(255,255,255,.45)', blur = 7;
    const m = /^(rgba?\([^)]*\)|#[0-9a-f]{3,8})\s+-?[\d.]+px\s+-?[\d.]+px\s+([\d.]+)px/i.exec(cs.boxShadow || '');
    if (m) { shadowColor = m[1]; blur = parseFloat(m[2]); }
    probe.remove();
    return { fill, shadowColor, blur };
  }
  function buildSprites() {
    const st = readStarStyle();
    stars.forEach(s => {
      const pad = Math.ceil(st.blur * 1.5) + 2, box = Math.ceil(s.size + pad * 2);
      const c = document.createElement('canvas');
      c.width = c.height = Math.ceil(box * dpr);
      const g = c.getContext('2d');
      g.scale(dpr, dpr);
      g.fillStyle = st.fill; g.shadowColor = st.shadowColor; g.shadowBlur = st.blur * dpr;
      g.beginPath(); g.arc(box / 2, box / 2, s.size / 2, 0, Math.PI * 2); g.fill();
      s.sprite = c; s.box = box;
    });
  }
  function sizeCanvas() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function drawStars() {
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      ctx.globalAlpha = s.o;
      // the old spans were positioned by their top-left corner
      ctx.drawImage(s.sprite, s.x + s.size / 2 - s.box / 2, s.y + s.size / 2 - s.box / 2, s.box, s.box);
    }
    ctx.globalAlpha = 1;
  }
  function stepStars(k) { // k = elapsed time in 60fps frames
    for (const s of stars) {
      const dx = s.x - mx, dy = s.y - my, d = Math.hypot(dx, dy), avoid = 145;
      if (d < avoid && d > 0) { const f = (avoid - d) / avoid * .7 * k; s.x += dx / d * f; s.y += dy / d * f; }
      else { s.x += s.vx * k; s.y += s.vy * k; }
      if (s.x < -10) s.x = w + 10; if (s.x > w + 10) s.x = -10;
      if (s.y < -10) s.y = h + 10; if (s.y > h + 10) s.y = -10;
    }
  }
  if (layer && !isHome) {
    canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';
    layer.appendChild(canvas);
    ctx = canvas.getContext('2d');
    const count = Math.min(105, Math.max(55, Math.floor(w / 15)));
    for (let i = 0; i < count; i++) {
      stars.push({
        size: Math.random() * 2.7 + .6, x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - .5) * .11, vy: (Math.random() - .5) * .11, o: +(Math.random() * .55 + .15).toFixed(2)
      });
    }
    sizeCanvas(); buildSprites(); drawStars();
    new MutationObserver(() => { buildSprites(); drawStars(); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  } else if (layer) {
    layer.style.display = 'none';
  }

  /* ---------- cursor glow ---------- */
  if (glow) { glow.style.left = '0px'; glow.style.top = '0px'; }
  let glowX = NaN, glowY = NaN;
  function placeGlow() {
    if (!glow || (Math.abs(glowX - mx) < .05 && Math.abs(glowY - my) < .05)) return;
    glowX = mx; glowY = my;
    glow.style.transform = `translate3d(${mx}px,${my}px,0) translate(-50%,-50%)`;
  }

  /* ---------- loop ---------- */
  let raf = 0, last = 0, starClock = 0;
  function frame(now) {
    raf = 0;
    if (document.hidden) { last = 0; return; }
    const k = last ? Math.min((now - last) / (1000 / 60), 4) : 1; last = now;
    if (!paused()) {
      const ease = 1 - Math.pow(1 - .18, k);
      mx += (tx - mx) * ease; my += (ty - my) * ease;
      placeGlow();
      if (ctx && !reduce.matches) {
        starClock += k; stepStars(k);
        if (starClock >= 1.9) { starClock = 0; drawStars(); } // ~30fps paint
      }
    }
    const busy = (ctx && !reduce.matches) || Math.abs(tx - mx) > .05 || Math.abs(ty - my) > .05;
    if (busy) raf = requestAnimationFrame(frame); else last = 0;
  }
  const wake = () => { if (!raf && !document.hidden) raf = requestAnimationFrame(frame); };

  addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; wake(); }, { passive: true });
  addEventListener('resize', () => {
    w = innerWidth; h = innerHeight;
    if (ctx) { sizeCanvas(); buildSprites(); drawStars(); }
  }, { passive: true });
  document.addEventListener('visibilitychange', wake);
  reduce.addEventListener('change', () => { if (ctx) drawStars(); wake(); });
  window.addEventListener('pageshow', wake);
  placeGlow(); wake();
})();
