/* Bat Bridge: canvas. Static scenery is painted once per size, then only composited each frame. */
(function () {
'use strict';
var K = window.Kids, $ = K.$, TAU = Math.PI * 2;
var cv = $('#bat-canvas'), ctx = cv.getContext('2d', {alpha: false});
var W = 0, H = 0, D = 1, U = 1, waterY = 0, deckY = 0;
var layers = {}, sprites = {}, stars = [];
var raf = 0, last = 0, T = 0, night = 0, count = 1, running = false;
var lead, flock = [], moths = [], sparks = [], fish = null, comet = null;
var target = {x: 0, y: 0}, keys = {}, touched = false, hintT = 0, toastTimer = 0;

function rnd(a, b) { return a + Math.random() * (b - a); }
var seed = 1; function sr() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
function canvas(w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, w * D | 0); c.height = Math.max(1, h * D | 0); var g = c.getContext('2d'); g.scale(D, D); c.g = g; c.w = w; c.h = h; return c; }
function mix(a, b, t) { return 'rgb(' + (a[0] + (b[0] - a[0]) * t | 0) + ',' + (a[1] + (b[1] - a[1]) * t | 0) + ',' + (a[2] + (b[2] - a[2]) * t | 0) + ')'; }
function smooth(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }

/* ---- sprites ---- */
function drawBat(g, f, leader) {
  var tip = -26 * f, mid = -13 * f;
  function wing(s) {
    g.beginPath(); g.moveTo(5 * s, -4);
    g.quadraticCurveTo(18 * s, -15 + mid, 30 * s, -10 + mid);
    g.quadraticCurveTo(42 * s, -8 + tip, 49 * s, -1 + tip);
    g.quadraticCurveTo(39 * s, -1 + tip * 0.8, 36 * s, 8 + tip * 0.6);
    g.quadraticCurveTo(29 * s, 2 + mid, 23 * s, 11 + mid * 0.8);
    g.quadraticCurveTo(16 * s, 4 + mid * 0.5, 9 * s, 12);
    g.quadraticCurveTo(7 * s, 7, 3 * s, 8); g.closePath();
  }
  g.lineJoin = 'round';
  var body = leader ? '#3b2a52' : '#1d1530';
  g.fillStyle = leader ? '#4a3566' : '#1d1530';
  g.strokeStyle = leader ? '#ffd9a8' : 'rgba(205,188,255,.82)';
  g.lineWidth = leader ? 1.5 : 1.1;
  [-1, 1].forEach(function (s) { wing(s); g.fill(); g.stroke(); });
  g.fillStyle = body;
  g.beginPath(); g.moveTo(-9, -5); g.lineTo(-10, -20); g.lineTo(-2, -12); g.lineTo(2, -12); g.lineTo(10, -20); g.lineTo(9, -5);
  g.bezierCurveTo(13, 6, 7, 15, 0, 15); g.bezierCurveTo(-7, 15, -13, 6, -9, -5); g.closePath(); g.fill(); g.stroke();
  if (leader) {
    g.fillStyle = '#d79bb0'; g.beginPath(); g.moveTo(-8, -16); g.lineTo(-7, -9); g.lineTo(-3, -11); g.fill(); g.beginPath(); g.moveTo(8, -16); g.lineTo(7, -9); g.lineTo(3, -11); g.fill();
    [-4.4, 4.4].forEach(function (x) {
      g.fillStyle = '#fff'; g.beginPath(); g.arc(x, -3, 3.6, 0, TAU); g.fill();
      g.fillStyle = '#140c1e'; g.beginPath(); g.arc(x, -2.6, 2.3, 0, TAU); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(x + 0.9, -3.6, 0.8, 0, TAU); g.fill();
    });
    g.strokeStyle = '#ffd9a8'; g.lineWidth = 1.2; g.beginPath(); g.arc(0, 2.5, 3.4, 0.5, Math.PI - 0.5); g.stroke();
  }
}
function batFrames(size, leader) {
  var a = [];
  for (var i = 0; i < 12; i++) {
    var c = canvas(size, size * 0.8), g = c.g;
    g.translate(size / 2, size * 0.42); g.scale(size / 106, size / 106);
    drawBat(g, Math.sin(i / 12 * TAU), leader); a.push(c);
  }
  return a;
}
function glow(r, inner, outer) {
  var c = canvas(r * 2, r * 2), g = c.g, gr = g.createRadialGradient(r, r, 0, r, r, r);
  gr.addColorStop(0, inner); gr.addColorStop(0.25, outer); gr.addColorStop(1, 'rgba(255,200,120,0)');
  g.fillStyle = gr; g.fillRect(0, 0, r * 2, r * 2); return c;
}

/* ---- scenery ---- */
function skyline(g, lit, base, hu) {
  var col = '#2a1c3a';
  seed = 77;
  function win(x, y, w, h, density) {
    if (!lit) return;
    var s = Math.max(3.5, 6 * U);
    for (var yy = y + s; yy < y + h - s * 0.5; yy += s * 1.5)
      for (var xx = x + s * 0.7; xx < x + w - s; xx += s * 1.4)
        if (sr() < (density || 0.3)) { lit.fillStyle = sr() < 0.8 ? '#ffd58a' : '#bfe0ff'; lit.fillRect(xx, yy, s * 0.55, s * 0.7); }
  }
  function box(x, w, h) { g.fillRect(x, base - h, w, h + 2); win(x, base - h, w, h); }
  g.fillStyle = '#4a3054';
  for (var x = -10; x < W; ) { var w = (18 + sr() * 30) * U, h = hu * (0.12 + sr() * 0.3); g.fillRect(x, base - h, w, h); x += w + sr() * 8 * U; }
  g.fillStyle = col;
  for (x = 0; x < W; ) { w = (16 + sr() * 26) * U; h = hu * (0.08 + sr() * 0.22); box(x, w, h); x += w + sr() * 14 * U; }
  var span = Math.min(W, hu * 3.2), x0 = (W - span) / 2;
  /* capitol dome */
  var cx = x0 + span * 0.14, u = hu * 0.36;
  g.fillRect(cx - u * 0.75, base - u * 0.32, u * 1.5, u * 0.34); g.fillRect(cx - u * 0.3, base - u * 0.62, u * 0.6, u * 0.32);
  g.beginPath(); g.ellipse(cx, base - u * 0.62, u * 0.24, u * 0.32, 0, Math.PI, 0); g.fill();
  g.fillRect(cx - u * 0.05, base - u * 1.08, u * 0.1, u * 0.18); g.beginPath(); g.arc(cx, base - u * 1.1, u * 0.035, 0, TAU); g.fill();
  win(cx - u * 0.75, base - u * 0.32, u * 1.5, u * 0.32);
  /* clock tower */
  cx = x0 + span * 0.3; u = hu * 0.62;
  box(cx - u * 0.09, u * 0.18, u * 0.8); g.fillRect(cx - u * 0.12, base - u * 0.86, u * 0.24, u * 0.08);
  g.beginPath(); g.moveTo(cx - u * 0.1, base - u * 0.86); g.lineTo(cx, base - u * 1.02); g.lineTo(cx + u * 0.1, base - u * 0.86); g.fill();
  if (lit) { lit.fillStyle = '#ffb45e'; lit.beginPath(); lit.arc(cx, base - u * 0.72, u * 0.045, 0, TAU); lit.fill(); }
  /* pointed crown tower */
  cx = x0 + span * 0.56; u = hu * 0.86; w = u * 0.22;
  box(cx - w / 2, w, u * 0.82);
  g.beginPath(); g.moveTo(cx - w / 2, base - u * 0.82); g.lineTo(cx - w * 0.5, base - u * 0.92); g.lineTo(cx - w * 0.18, base - u * 0.9); g.lineTo(cx, base - u * 1.04); g.lineTo(cx + w * 0.18, base - u * 0.9); g.lineTo(cx + w * 0.5, base - u * 0.92); g.lineTo(cx + w / 2, base - u * 0.82); g.fill();
  if (lit) { lit.strokeStyle = '#bfe0ff'; lit.lineWidth = 1.2; lit.beginPath(); lit.moveTo(cx - w * 0.5, base - u * 0.91); lit.lineTo(cx - w * 0.18, base - u * 0.89); lit.lineTo(cx, base - u * 1.03); lit.lineTo(cx + w * 0.18, base - u * 0.89); lit.lineTo(cx + w * 0.5, base - u * 0.91); lit.stroke(); }
  /* stacked tower */
  cx = x0 + span * 0.72; u = hu * 0.98; w = u * 0.18;
  [[0, 0.3, 1], [-0.16, 0.22, 1], [0.14, 0.2, 1], [-0.08, 0.16, 0.95]].reduce(function (y, s) { var yy = y + s[1] * u; var bx = cx - w / 2 + s[0] * w; g.fillRect(bx, base - yy, w * s[2], s[1] * u + 1); win(bx, base - yy, w * s[2], s[1] * u); return yy; }, 0);
  /* round-topped and slanted towers */
  [[0.44, 0.52, 0.13, 1], [0.84, 0.6, 0.14, 2], [0.93, 0.4, 0.15, 1], [0.64, 0.46, 0.1, 2]].forEach(function (b) {
    var h = hu * b[1], w = hu * b[2], x = x0 + span * b[0] - w / 2;
    box(x, w, h); g.beginPath();
    if (b[3] === 1) g.ellipse(x + w / 2, base - h, w / 2, w * 0.28, 0, Math.PI, 0);
    else { g.moveTo(x, base - h); g.lineTo(x + w, base - h - w * 0.55); g.lineTo(x + w, base - h); }
    g.fill();
  });
}
function hills(g, y, amp, color, s) {
  g.fillStyle = color; g.beginPath(); g.moveTo(0, H);
  for (var x = 0; x <= W + 8; x += 8) g.lineTo(x, y - amp * (0.55 + 0.3 * Math.sin(x / (110 * U) + s) + 0.15 * Math.sin(x / (43 * U) + s * 2.3)));
  g.lineTo(W, H); g.fill();
}
function oak(g, x, y, r) {
  g.fillRect(x - r * 0.09, y - r * 0.5, r * 0.18, r * 0.6);
  [[0, -0.85, 0.55], [-0.55, -0.6, 0.42], [0.55, -0.62, 0.44], [-0.25, -1.05, 0.36], [0.28, -1.02, 0.34], [0.85, -0.4, 0.26], [-0.85, -0.38, 0.24]].forEach(function (c) { g.beginPath(); g.arc(x + c[0] * r, y + c[1] * r, c[2] * r, 0, TAU); g.fill(); });
}
function paint() {
  U = Math.max(0.75, Math.min(W / 420, H / 640, 2.4));
  waterY = H * (H < 500 ? 0.7 : 0.73);
  deckY = waterY + H * 0.035;
  var hu = Math.min(H * 0.36, W * 0.66);
  var city = canvas(W, H), lit = canvas(W, H), g = city.g;
  hills(g, waterY, H * 0.11, '#70466a', 1.7);
  skyline(g, lit.g, waterY - 2, hu);
  hills(g, waterY + 4, H * 0.025, '#241932', 4.2);
  layers.city = city; layers.lit = lit;

  /* reflection of the city, used upside down under the water line */
  var rh = H - waterY, ref = canvas(W, rh); ref.g.save(); ref.g.scale(1, -1);
  ref.g.drawImage(city, 0, -waterY, W, H); ref.g.globalAlpha = 0.9; ref.g.drawImage(lit, 0, -waterY, W, H); ref.g.restore();
  layers.ref = ref;

  var br = canvas(W, H), b = br.g, lamps = canvas(W, H), l = lamps.g;
  var th = Math.max(9, 13 * U), pierB = Math.min(H * 0.985, deckY + Math.max(46, H * 0.12));
  var n = Math.max(3, Math.round(W / (150 * U))), aw = W / n, pw = Math.max(9, aw * 0.12);
  var gr = b.createLinearGradient(0, deckY, 0, pierB); gr.addColorStop(0, '#b99c8e'); gr.addColorStop(1, '#5d4c60');
  b.fillStyle = gr;
  b.beginPath(); b.rect(-4, deckY, W + 8, pierB - deckY);
  for (var i = 0; i < n; i++) {
    var x = i * aw + pw / 2, w = aw - pw;
    b.moveTo(x, pierB); b.lineTo(x + w, pierB); b.lineTo(x + w, deckY + th + (pierB - deckY) * 0.5);
    b.ellipse(x + w / 2, deckY + th + (pierB - deckY) * 0.5, w / 2, (pierB - deckY) * 0.5 - 2, 0, 0, Math.PI, true); b.closePath();
  }
  b.fill('evenodd');
  b.strokeStyle = 'rgba(255,225,190,.5)'; b.lineWidth = Math.max(1.5, 2 * U);
  for (i = 0; i < n; i++) { x = i * aw + pw / 2; w = aw - pw; b.beginPath(); b.ellipse(x + w / 2, deckY + th + (pierB - deckY) * 0.5, w / 2, (pierB - deckY) * 0.5 - 2, 0, Math.PI, 0); b.stroke(); }
  b.fillStyle = '#d7bba4'; b.fillRect(0, deckY - 2, W, th * 0.45);
  b.fillStyle = '#4d3a52'; b.fillRect(0, deckY + th * 0.45 - 2, W, 2);
  b.fillStyle = '#8d7280'; for (x = 4; x < W; x += 11 * U) b.fillRect(x, deckY - 2 - 8 * U, 3 * U, 8 * U);
  b.fillStyle = '#e3c9b0'; b.fillRect(0, deckY - 3 - 9 * U, W, 2.5 * U);
  var lampGlow = glow(22 * U, 'rgba(255,244,205,1)', 'rgba(255,200,110,.45)');
  for (i = 0; i <= n; i++) {
    x = i * aw; var top = deckY - 32 * U;
    b.fillStyle = '#2a1d35'; b.fillRect(x - 1.2 * U, top, 2.4 * U, 30 * U); b.beginPath(); b.arc(x, top, 3.4 * U, 0, TAU); b.fill();
    l.drawImage(lampGlow, x - 22 * U, top - 22 * U, 44 * U, 44 * U);
    l.fillStyle = 'rgba(255,205,130,.28)'; for (var k = 0; k < 6; k++) l.fillRect(x - (7 - k) * U, pierB + k * 6 * U, (14 - 2 * k) * U, 2 * U);
  }
  b.fillStyle = '#150f22';
  var r = Math.min(W * 0.1, H * 0.085) + 10;
  oak(b, r * 0.35, H - 4, r); oak(b, r * 1.5, H + r * 0.3, r * 0.75); oak(b, W - r * 0.3, H - 2, r * 1.1); oak(b, W - r * 1.7, H + r * 0.4, r * 0.7);
  layers.bridge = br; layers.lamps = lamps;

  var cl = canvas(W * 1.0, H * 0.5); seed = 9;
  for (i = 0; i < 7; i++) {
    var cx = sr() * W, cy = H * 0.08 + sr() * H * 0.36, cr = (26 + sr() * 40) * U;
    for (k = 0; k < 9; k++) {
      var px = cx + (k - 4) * cr * 0.45, py = cy + sr() * cr * 0.2, rr = cr * (0.35 + sr() * 0.45) * (1 - Math.abs(k - 4) / 8);
      var cg = cl.g.createRadialGradient(px, py, 0, px, py, rr); cg.addColorStop(0, 'rgba(255,196,170,.3)'); cg.addColorStop(1, 'rgba(255,196,170,0)');
      cl.g.fillStyle = cg;
      [-W, 0, W].forEach(function (o) { cl.g.save(); cl.g.translate(px + o, py); cl.g.scale(1.8, 0.6); cl.g.translate(-px, -py); cl.g.beginPath(); cl.g.arc(px, py, rr, 0, TAU); cl.g.fill(); cl.g.restore(); });
    }
  }
  layers.clouds = cl;

  stars = []; seed = 3;
  var ns = Math.min(260, W * H / 4200 | 0);
  for (i = 0; i < ns; i++) stars.push({x: sr() * W, y: sr() * waterY * 0.85, r: 0.5 + sr() * sr() * 1.6, p: sr() * TAU});

  var bs = Math.max(62, 84 * U);
  sprites.lead = batFrames(bs, true); sprites.leadW = bs;
  sprites.bat = batFrames(bs * 0.52, false); sprites.batW = bs * 0.52;
  sprites.halo = glow(bs * 0.75, 'rgba(255,215,160,.42)', 'rgba(255,190,130,.2)');
  sprites.moth = glow(30 * U, 'rgba(255,255,235,1)', 'rgba(255,222,120,.55)');
  sprites.spark = glow(9 * U, 'rgba(255,255,240,1)', 'rgba(255,210,120,.7)');
  sprites.sun = glow(Math.min(W, H) * 0.2, '#fff3cf', 'rgba(255,190,110,.75)');
}

/* ---- world ---- */
function topSafe() { return 90; }
function spawnMoth(m) {
  var x, y, i = 0;
  do { x = rnd(30, W - 30); y = rnd(topSafe() + 20, waterY - 20); i++; } while (i < 12 && lead && Math.hypot(x - lead.x, y - lead.y) < 140 * U);
  m = m || {}; m.x = x; m.y = y; m.p = rnd(0, TAU); m.born = T; return m;
}
function addBat() {
  if (flock.length >= 70) return;
  var side = Math.random() < 0.5 ? -40 : W + 40, i = flock.length;
  var ang = i * 2.39996, rad = (34 + 17 * Math.sqrt(i)) * U;
  flock.push({x: side, y: rnd(topSafe(), waterY), vx: 0, vy: 0, ox: Math.cos(ang) * rad * 1.25, oy: Math.sin(ang) * rad * 0.8, p: rnd(0, TAU), k: rnd(14, 30), s: rnd(0.75, 1.05)});
}
function burst(x, y, n, v) {
  if (K.calm()) n = Math.ceil(n / 3);
  for (var i = 0; i < n && sparks.length < 160; i++) { var a = rnd(0, TAU), s = rnd(0.3, 1) * v; sparks.push({x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: rnd(0.6, 1.4)}); }
}
function toast(text) {
  var t = $('#bat-toast'); t.textContent = text; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove('show'); }, 3200);
}
function collect(m) {
  count++; addBat(); burst(m.x, m.y, 12, 110 * U); K.sfx.note(count);
  $('#bat-count').textContent = count; $('#bat-word').textContent = count === 1 ? 'bat' : 'bats';
  var msg = count === 10 ? 'Ten bats!' : count === 25 ? 'Twenty-five bats!' : count === 50 ? 'Fifty bats! Hello, night sky' : '';
  if (msg) { toast(msg); K.sfx.party(); for (var i = 0; i < 6; i++) burst(rnd(W * 0.1, W * 0.9), rnd(topSafe() + 30, waterY * 0.7), 18, 160 * U); }
  spawnMoth(m);
}
function update(dt) {
  T += dt;
  var calm = K.calm();
  night += (smooth((count - 1) / 49) - night) * Math.min(1, dt * 0.8);
  var kx = (keys.ArrowRight ? 1 : 0) - (keys.ArrowLeft ? 1 : 0), ky = (keys.ArrowDown ? 1 : 0) - (keys.ArrowUp ? 1 : 0);
  if (kx || ky) { target.x += kx * 330 * U * dt; target.y += ky * 330 * U * dt; touched = true; }
  target.x = Math.max(24, Math.min(W - 24, target.x)); target.y = Math.max(topSafe() - 20, Math.min(H - 60, target.y));
  var tx = target.x, ty = target.y + (calm ? 0 : Math.sin(T * 2.3) * 5);
  lead.vx += ((tx - lead.x) * 38 - lead.vx * 10) * dt; lead.vy += ((ty - lead.y) * 38 - lead.vy * 10) * dt;
  lead.x += lead.vx * dt; lead.y += lead.vy * dt;
  lead.p += dt * (calm ? 4 : 9 + Math.min(8, Math.hypot(lead.vx, lead.vy) / 60));
  var dir = Math.max(-1, Math.min(1, lead.vx / 250));
  flock.forEach(function (b) {
    var wx = lead.x + b.ox - dir * 60 * U + (calm ? 0 : Math.sin(T * 1.7 + b.p) * 12 * U);
    var wy = lead.y + b.oy + (calm ? 0 : Math.cos(T * 2.1 + b.p) * 10 * U);
    b.vx += ((wx - b.x) * b.k - b.vx * 6) * dt; b.vy += ((wy - b.y) * b.k - b.vy * 6) * dt;
    b.x += b.vx * dt; b.y += b.vy * dt; b.p += dt * (calm ? 4 : 11);
  });
  moths.forEach(function (m) {
    m.x += Math.sin(T * 0.9 + m.p) * 14 * U * dt; m.y += Math.cos(T * 1.3 + m.p * 2) * 12 * U * dt;
    var dx = lead.x - m.x, dy = lead.y - m.y, d = Math.hypot(dx, dy);
    if (touched && d < 90 * U && d > 1) { m.x += dx / d * 70 * U * dt; m.y += dy / d * 70 * U * dt; }
    if (d < 40 * U && T - m.born > 0.5) collect(m);
  });
  for (var i = sparks.length - 1; i >= 0; i--) { var s = sparks[i]; s.life -= dt; if (s.life <= 0) { sparks.splice(i, 1); continue; } s.x += s.vx * dt; s.y += s.vy * dt; s.vx *= 1 - dt * 1.6; s.vy = s.vy * (1 - dt * 1.6) + 30 * dt; }
  if (fish) { fish.t += dt; if (fish.t > 1.1) fish = null; }
  if (comet) { comet.t += dt; if (comet.t > 1.2) comet = null; } else if (night > 0.6 && !calm && Math.random() < dt / 9) shoot();
}
function shoot() { comet = {x: rnd(W * 0.2, W * 0.8), y: rnd(90, H * 0.3), d: Math.random() < 0.5 ? -1 : 1, t: 0}; }

function draw() {
  var n = night, dusk = Math.min(1, n * 2), deep = Math.max(0, n * 2 - 1);
  function tri(a, b, c) { return n < 0.5 ? mix(a, b, dusk) : mix(b, c, deep); }
  var g = ctx.createLinearGradient(0, 0, 0, waterY);
  g.addColorStop(0, tri([52, 60, 112], [28, 32, 76], [7, 11, 22]));
  g.addColorStop(0.45, tri([150, 82, 128], [74, 52, 104], [13, 23, 46]));
  g.addColorStop(0.75, tri([238, 122, 98], [156, 78, 112], [24, 40, 72]));
  g.addColorStop(1, tri([255, 205, 132], [236, 134, 100], [52, 74, 112]));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, waterY + 2);
  var i, s;
  if (n > 0.12) {
    ctx.fillStyle = '#fdf8ee';
    for (i = 0; i < stars.length; i++) { s = stars[i]; ctx.globalAlpha = Math.min(1, (n - 0.12) * 1.6) * (0.65 + 0.35 * Math.sin(T * 1.8 + s.p)); ctx.fillRect(s.x, s.y, s.r * 1.5, s.r * 1.5); }
    ctx.globalAlpha = 1;
  }
  var sr0 = sprites.sun.w / 2;
  if (n < 0.75) { ctx.globalAlpha = 1 - n / 0.75; ctx.drawImage(sprites.sun, W * 0.66 - sr0, waterY - H * 0.17 + n * H * 0.4 - sr0, sr0 * 2, sr0 * 2); ctx.globalAlpha = 1; }
  if (n > 0.3) {
    var mr = Math.max(18, 26 * U), mx = W * 0.8, my = 120 + H * 0.05 + (1 - smooth((n - 0.3) / 0.7)) * H * 0.3;
    ctx.globalAlpha = smooth((n - 0.3) / 0.4);
    ctx.drawImage(sprites.moth, mx - mr * 2.6, my - mr * 2.6, mr * 5.2, mr * 5.2);
    ctx.fillStyle = '#fff4d6'; ctx.beginPath(); ctx.arc(mx, my, mr, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(190,170,140,.35)'; [[-0.3, -0.2, 0.22], [0.32, 0.15, 0.16], [-0.08, 0.42, 0.12]].forEach(function (c) { ctx.beginPath(); ctx.arc(mx + c[0] * mr, my + c[1] * mr, c[2] * mr, 0, TAU); ctx.fill(); });
    ctx.globalAlpha = 1;
  }
  var off = K.calm() ? 0 : (T * 6) % W;
  ctx.globalAlpha = 1 - n * 0.75;
  ctx.drawImage(layers.clouds, off, 0, W, H * 0.5); ctx.drawImage(layers.clouds, off - W, 0, W, H * 0.5);
  ctx.globalAlpha = 1;
  if (comet) {
    var p = comet.t / 1.2, cx = comet.x + comet.d * p * W * 0.25, cy = comet.y + p * H * 0.1;
    var cg = ctx.createLinearGradient(cx, cy, cx - comet.d * 70, cy - 28); cg.addColorStop(0, 'rgba(255,250,230,' + (1 - p) + ')'); cg.addColorStop(1, 'rgba(255,250,230,0)');
    ctx.strokeStyle = cg; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - comet.d * 70, cy - 28); ctx.stroke();
  }
  ctx.drawImage(layers.city, 0, 0, W, H);
  if (n > 0.05) { ctx.globalAlpha = smooth(n * 1.5); ctx.drawImage(layers.lit, 0, 0, W, H); ctx.globalAlpha = 1; }
  /* river */
  g = ctx.createLinearGradient(0, waterY, 0, H);
  g.addColorStop(0, tri([214, 126, 108], [128, 74, 108], [34, 52, 88]));
  g.addColorStop(0.35, tri([110, 92, 142], [62, 64, 112], [18, 32, 60]));
  g.addColorStop(1, tri([44, 62, 108], [28, 40, 76], [7, 13, 26]));
  ctx.fillStyle = g; ctx.fillRect(0, waterY, W, H - waterY);
  var rh = H - waterY, strips = 22, sh = rh / strips;
  ctx.globalAlpha = 0.34 + n * 0.16;
  for (i = 0; i < strips; i++) {
    var dx = K.calm() ? 0 : Math.sin(T * 1.6 + i * 0.9) * (1 + i * 0.35) * U;
    ctx.drawImage(layers.ref, 0, i * sh * D, layers.ref.width, sh * D, dx, waterY + i * sh, W, sh + 0.5);
  }
  ctx.globalAlpha = 0.3; ctx.fillStyle = tri([255, 214, 160], [220, 160, 180], [140, 180, 230]);
  for (i = 0; i < 26; i++) { var yy = waterY + 8 + ((i * 37) % 100) / 100 * (rh - 14), xx = ((i * 173.3 + (K.calm() ? 0 : T * (8 + i % 5 * 4))) % (W + 80)) - 40; ctx.fillRect(xx, yy, (12 + i % 4 * 9) * U, 1.5); }
  ctx.globalAlpha = 1;
  if (fish) {
    var q = fish.t / 1.1, fx = fish.x + (q - 0.5) * 80 * U, fy = fish.y - Math.sin(q * Math.PI) * 60 * U;
    ctx.save(); ctx.translate(fx, fy); ctx.rotate((q - 0.5) * 2.2); ctx.scale(U, U);
    ctx.fillStyle = '#ffc98a'; ctx.beginPath(); ctx.ellipse(0, 0, 14, 7, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(-11, 0); ctx.lineTo(-21, -8); ctx.lineTo(-21, 8); ctx.fill();
    ctx.fillStyle = '#241812'; ctx.beginPath(); ctx.arc(7, -2, 1.8, 0, TAU); ctx.fill(); ctx.restore();
    ctx.strokeStyle = 'rgba(255,240,220,' + (1 - q) * 0.7 + ')'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(fish.x - 40 * U, fish.y, 8 + q * 30 * U, 2 + q * 7 * U, 0, 0, TAU); ctx.stroke();
  }
  ctx.drawImage(layers.bridge, 0, 0, W, H);
  if (n > 0.1) { ctx.globalAlpha = smooth((n - 0.1) / 0.5); ctx.drawImage(layers.lamps, 0, 0, W, H); ctx.globalAlpha = 1; }
  /* moths */
  moths.forEach(function (m) {
    var a = Math.min(1, (T - m.born) * 1.6), r = (30 + Math.sin(T * 3 + m.p) * 4) * U * a;
    ctx.drawImage(sprites.moth, m.x - r, m.y - r, r * 2, r * 2);
    var f = K.calm() ? 1 : 0.55 + 0.45 * Math.abs(Math.sin(T * 9 + m.p));
    ctx.fillStyle = '#fffbe8'; ctx.strokeStyle = '#c98a35'; ctx.lineWidth = 1;
    [-1, 1].forEach(function (d) { ctx.beginPath(); ctx.ellipse(m.x + d * 6.5 * U * f, m.y - 2 * U, 7 * U * f * a, 5 * U * a, d * -0.5, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(m.x + d * 4.5 * U * f, m.y + 4 * U, 4.5 * U * f * a, 3.4 * U * a, d * 0.6, 0, TAU); ctx.fill(); ctx.stroke(); });
    ctx.fillStyle = '#8a5a2a'; ctx.beginPath(); ctx.ellipse(m.x, m.y + U, 2 * U, 7 * U * a, 0, 0, TAU); ctx.fill();
  });
  /* bats */
  var bw = sprites.batW, bh = bw * 0.8;
  for (i = flock.length - 1; i >= 0; i--) { var b = flock[i]; ctx.drawImage(sprites.bat[((b.p / TAU * 12) | 0) % 12], b.x - bw * b.s / 2, b.y - bh * b.s / 2, bw * b.s, bh * b.s); }
  var hw = sprites.halo.w, lw = sprites.leadW;
  ctx.drawImage(sprites.halo, lead.x - hw / 2, lead.y - hw / 2, hw, hw);
  ctx.save(); ctx.translate(lead.x, lead.y); ctx.rotate(Math.max(-0.3, Math.min(0.3, lead.vx / 900)));
  ctx.drawImage(sprites.lead[((lead.p / TAU * 12) | 0) % 12], -lw / 2, -lw * 0.42, lw, lw * 0.8); ctx.restore();
  for (i = 0; i < sparks.length; i++) { s = sparks[i]; var sz = 18 * U * Math.min(1, s.life); ctx.drawImage(sprites.spark, s.x - sz / 2, s.y - sz / 2, sz, sz); }
  if (!touched) {
    ctx.font = '500 ' + Math.round(Math.max(18, 20 * U)) + 'px Jost, sans-serif'; ctx.textAlign = 'center';
    var label = 'Drag to lead the bat', tw = ctx.measureText(label).width + 36, hy = Math.min(lead.y + 74 * U, waterY - 30);
    ctx.fillStyle = 'rgba(11,16,22,.78)'; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(W / 2 - tw / 2, hy - 23, tw, 46, 23); else ctx.rect(W / 2 - tw / 2, hy - 23, tw, 46); ctx.fill();
    ctx.fillStyle = '#f6f1e7'; ctx.textBaseline = 'middle'; ctx.fillText(label, W / 2, hy + 1);
  }
}
function frame(t) {
  raf = requestAnimationFrame(frame);
  var dt = Math.min(0.033, (t - last) / 1000 || 0.016); last = t;
  update(dt); draw();
}
function loop(on) {
  cancelAnimationFrame(raf); raf = 0; keys = {};
  if (on) { last = performance.now(); raf = requestAnimationFrame(frame); }
}
function resize() {
  var w = cv.clientWidth, h = cv.clientHeight, d = K.dpr();
  if (!w || !h || (w === W && h === H && d === D)) return;
  var ow = W, oh = H; W = w; H = h; D = d;
  cv.width = Math.round(w * d); cv.height = Math.round(h * d); ctx.setTransform(cv.width / w, 0, 0, cv.height / h, 0, 0);
  paint();
  if (ow) {
    var sx = W / ow, sy = H / oh;
    [lead, target].concat(flock, moths).forEach(function (o) { o.x *= sx; o.y *= sy; });
    moths.forEach(function (m) { m.y = Math.max(topSafe() + 10, Math.min(waterY - 20, m.y)); });
    if (running) draw();
  }
}
function reset() {
  count = 1; night = 0; T = 0; flock = []; moths = []; sparks = []; touched = false; fish = comet = null;
  lead = {x: W / 2, y: H * 0.42, vx: 0, vy: 0, p: 0};
  target = {x: W / 2, y: H * 0.42};
  for (var i = 0; i < 7; i++) { var m = spawnMoth(); m.born = -1; moths.push(m); }
  $('#bat-count').textContent = '1'; $('#bat-word').textContent = 'bat';
  $('#bat-toast').classList.remove('show');
}

var pid = null;
function point(e) {
  var r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  target.x = x; target.y = y - (e.pointerType === 'touch' ? 56 : 0);
}
cv.addEventListener('pointerdown', function (e) {
  e.preventDefault(); cv.focus({preventScroll: true}); pid = e.pointerId;
  try { cv.setPointerCapture(pid); } catch (x) {}
  var r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  point(e); touched = true;
  if (y > waterY + 20 && !fish) { fish = {x: x, y: y, t: 0}; K.sfx.pop(); }
  else if (night > 0.35 && y < H * 0.3 && !comet) shoot();
  burst(x, y, 6, 60 * U);
});
cv.addEventListener('pointermove', function (e) { if (e.pointerId === pid || e.pointerType === 'mouse') { if (e.pointerType === 'mouse' && e.buttons === 0 && !touched) return; point(e); } });
['pointerup', 'pointercancel'].forEach(function (n) { cv.addEventListener(n, function () { pid = null; }); });
window.addEventListener('keydown', function (e) { if (running && /^Arrow/.test(e.key)) { e.preventDefault(); keys[e.key] = true; } });
window.addEventListener('keyup', function (e) { delete keys[e.key]; });
window.addEventListener('resize', function () { if (running) resize(); });

K.register('bat', {
  open: function () { running = true; W = 0; H = 0; resize(); reset(); draw(); loop(true); },
  close: function () { running = false; loop(false); clearTimeout(toastTimer); layers = {}; sprites = {}; },
  pause: function (p) { loop(!p); }
});
})();
