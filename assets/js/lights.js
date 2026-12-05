/* v86 — shared light field ("fuyofuyo" lights) for any page with <body data-lights>.
   Used by HOME and the open-call page. Soft orbs of light drift and bob behind
   the page, with tiny twinkling specks; both glide away from the mouse cursor
   (or finger) and spring back. Lightweight:
   - one 2D <canvas>, no WebGL; every glow is a pre-rendered sprite drawn with drawImage
   - 30fps while the mouse is moving, 20fps idle, 10fps once the first screen is scrolled away;
     frames are scheduled with a timer, so the page is not woken at every screen refresh
   - drawn at half resolution (v87) — soft light does not need detail
   - stops in hidden tabs; with the OS "reduce motion" setting one still frame is shown
   Pages: body[data-lights] (+ .hero on HOME adds the home layout class). */
(() => {
  'use strict';
  if (!document.body.hasAttribute('data-lights')) return;
  document.body.classList.add('lights-on');
  if (document.querySelector('.hero')) document.body.classList.add('home-bg');
  const stage = document.createElement('div');
  stage.className = 'lights-stage'; stage.setAttribute('aria-hidden', 'true');
  stage.innerHTML = '<canvas class="lights-canvas"></canvas>';
  document.body.prepend(stage);
  const canvas = stage.querySelector('canvas');
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const light = () => document.documentElement.dataset.theme === 'light';
  let w = innerWidth, h = innerHeight, scale = 1;

  /* ---------- sprites ---------- */
  const PALETTE = {
    dark: [[168, 207, 255], [214, 232, 255], [126, 176, 236], [190, 170, 255], [140, 228, 255]],
    light: [[255, 255, 255], [78, 122, 182], [112, 154, 210], [118, 108, 196], [60, 146, 188]]
  };
  let sprites = [], coreSprite = null;
  function glowSprite([r, g, b], soft) {
    const s = 128, c = document.createElement('canvas'); c.width = c.height = s;
    const x = c.getContext('2d'), grd = x.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    grd.addColorStop(0, `rgba(${r},${g},${b},1)`);
    grd.addColorStop(soft ? .18 : .28, `rgba(${r},${g},${b},${soft ? .55 : .7})`);
    grd.addColorStop(.55, `rgba(${r},${g},${b},.16)`);
    grd.addColorStop(1, `rgba(${r},${g},${b},0)`);
    x.fillStyle = grd; x.fillRect(0, 0, s, s); return c;
  }
  function buildSprites() {
    const pal = PALETTE[light() ? 'light' : 'dark'];
    sprites = pal.map((col, i) => glowSprite(col, i % 2 === 0));
    coreSprite = glowSprite(light() ? [40, 70, 110] : [255, 255, 255], false);
  }

  /* ---------- particles ---------- */
  const rnd = (a, b) => a + Math.random() * (b - a);
  let orbs = [], specks = [];
  function populate() {
    const area = w * h, small = w < 700;
    const orbCount = Math.round(Math.min(small ? 14 : 26, Math.max(12, area / 52000)));
    const speckCount = Math.round(Math.min(small ? 36 : 64, Math.max(28, area / 21000)));
    orbs = Array.from({ length: orbCount }, () => {
      const z = rnd(.35, 1); // depth: near orbs are bigger, brighter, faster, avoid more
      return {
        x: rnd(0, w), y: rnd(0, h), z,
        r: rnd(24, 48) + z * rnd(28, 88),
        vx: rnd(-6, 6) * z, vy: rnd(-9, -2) * z,                   // slow upward drift
        bob: rnd(6, 20) * z, bf: rnd(.12, .34), bp: rnd(0, 6.28),    // fuyofuyo bobbing
        pf: rnd(.18, .45), pp: rnd(0, 6.28),                         // breathing
        a: rnd(.24, .4) + z * .26, s: Math.floor(rnd(0, 5)), core: Math.random() < .6,
        dx: 0, dy: 0, ux: 0, uy: 0
      };
    });
    specks = Array.from({ length: speckCount }, () => ({
      x: rnd(0, w), y: rnd(0, h), size: rnd(.5, 1.7), a: rnd(.25, .8),
      vx: rnd(-4, 4), vy: rnd(-4, 4), tf: rnd(.4, 1.6), tp: rnd(0, 6.28),
      dx: 0, dy: 0, ux: 0, uy: 0
    }));
  }

  function size() {
    w = innerWidth; h = innerHeight;
    // Soft light needs no detail: draw at half resolution and let CSS stretch it (4x fewer pixels).
    scale = .5;
    canvas.width = Math.round(w * scale); canvas.height = Math.round(h * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
  }

  /* ---------- simulation ---------- */
  let px = -9999, py = -9999, t = 0, scrollY0 = scrollY;
  const wrap = (v, lo, hi) => { const span = hi - lo; return ((v - lo) % span + span) % span + lo; };
  // Spring-damped push away from the cursor, so things glide aside and settle back.
  function avoid(p, x, y, radius, strength, dt) {
    const ddx = x - px, ddy = y - py, d = Math.hypot(ddx, ddy);
    let ax = -18 * p.dx - 7.5 * p.ux, ay = -18 * p.dy - 7.5 * p.uy;
    if (d < radius && d > .01) {
      const f = (1 - d / radius); const k = strength * f * f;
      ax += ddx / d * k; ay += ddy / d * k;
    }
    p.ux += ax * dt; p.uy += ay * dt; p.dx += p.ux * dt; p.dy += p.uy * dt;
  }
  function step(dt) {
    t += dt;
    for (const o of orbs) {
      o.x = wrap(o.x + o.vx * dt, -o.r, w + o.r);
      o.y = wrap(o.y + o.vy * dt, -o.r, h + o.r);
      const cx = o.x + Math.sin(t * o.bf * 6.283 + o.bp) * o.bob;
      const cy = o.y + Math.cos(t * o.bf * 4.7 + o.bp) * o.bob * .8;
      avoid(o, cx + o.dx, cy + o.dy, 170 + o.r * .8, 5200 * o.z, dt);
    }
    for (const s of specks) {
      s.x = wrap(s.x + s.vx * dt, -4, w + 4); s.y = wrap(s.y + s.vy * dt, -4, h + 4);
      avoid(s, s.x + s.dx, s.y + s.dy, 140, 4200, dt);
    }
  }

  /* ---------- drawing ---------- */
  function draw() {
    const isLight = light(), scrollShift = scrollY;
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = isLight ? 'source-over' : 'lighter';
    for (const o of orbs) {
      // gentle parallax: near orbs move more when the page scrolls
      const par = wrap(o.y - scrollShift * .18 * o.z, -o.r, h + o.r) - o.y;
      const x = o.x + Math.sin(t * o.bf * 6.283 + o.bp) * o.bob + o.dx;
      const y = o.y + par + Math.cos(t * o.bf * 4.7 + o.bp) * o.bob * .8 + o.dy;
      const breathe = .78 + .22 * Math.sin(t * o.pf * 6.283 + o.pp);
      const r = o.r * (.92 + .08 * breathe);
      ctx.globalAlpha = Math.min(1, o.a * breathe * (isLight ? 1.15 : 1));
      ctx.drawImage(sprites[o.s], x - r, y - r, r * 2, r * 2);
      if (o.core) {
        ctx.globalAlpha = Math.min(1, o.a * 2.6 * breathe) * (isLight ? .5 : 1);
        const cr = 3 + o.z * 4;
        ctx.drawImage(coreSprite, x - cr, y - cr, cr * 2, cr * 2);
      }
    }
    for (const s of specks) {
      const tw = .45 + .55 * Math.sin(t * s.tf * 6.283 + s.tp);
      if (tw <= .05) continue;
      ctx.globalAlpha = s.a * tw * (isLight ? .7 : 1);
      const r = s.size * 2.8;
      ctx.drawImage(coreSprite, s.x + s.dx - r, s.y + s.dy - r, r * 2, r * 2);
    }
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  }

  /* ---------- loop ---------- */
  let raf = 0, timer = 0, last = 0, lastMove = -1e9;
  function interval(now) {
    if (scrollY > innerHeight * 1.05) return 100;     // behind translucent sections: 10fps
    return now - lastMove < 1500 ? 33 : 50;          // cursor interacting : idle drift
  }
  function schedule(delay) {
    if (raf || timer) return;
    timer = setTimeout(() => { timer = 0; raf = requestAnimationFrame(frame); }, Math.max(0, delay));
  }
  function frame(now) {
    raf = 0;
    if (document.hidden || reduce.matches) { last = 0; return; }
    const dt = last ? Math.min((now - last) / 1000, .12) : 0; last = now;
    step(dt); draw();
    schedule(interval(now) - 12); // the following screen refresh lands on the target interval
  }
  function sync() {
    clearTimeout(timer); timer = 0; cancelAnimationFrame(raf); raf = 0; last = 0;
    if (!document.hidden && !reduce.matches) schedule(0); else draw();
  }

  window.addEventListener('pointermove', e => { px = e.clientX; py = e.clientY; lastMove = performance.now(); }, { passive: true });
  window.addEventListener('pointerdown', e => { px = e.clientX; py = e.clientY; lastMove = performance.now(); }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { px = py = -9999; });
  window.addEventListener('pointerup', e => { if (e.pointerType === 'touch') px = py = -9999; }, { passive: true });
  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const ow = w, oh = h; size();
      const sx = w / ow, sy = h / oh;
      orbs.concat(specks).forEach(p => { p.x *= sx; p.y *= sy; });
      draw();
    }, 120);
  }, { passive: true });
  document.addEventListener('visibilitychange', sync);
  reduce.addEventListener('change', sync);
  window.addEventListener('pageshow', sync);
  window.addEventListener('pagehide', () => { clearTimeout(timer); timer = 0; cancelAnimationFrame(raf); raf = 0; });
  new MutationObserver(() => { buildSprites(); draw(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  size(); buildSprites(); populate(); step(0); draw(); sync();
  requestAnimationFrame(() => stage.classList.add('is-ready'));
})();
