/* Photo viewer with a real zoom. Any link inside [data-gallery] opens its full-size photo on the page.
   Arrow keys and swipe move between photos. Pinch, double tap, the wheel, + and - come closer; drag to look around. Escape closes.
   Photos listed in data-deep have the camera's full 6048 px in tiles, and only the tiles in view are loaded. Without JavaScript the links open the photo file. */
(function () {
  'use strict';
  var sets = Array.prototype.slice.call(document.querySelectorAll('[data-gallery]')).map(function (g) { return { deep: (g.getAttribute('data-deep') || '').split(','), links: Array.prototype.slice.call(g.querySelectorAll('a')) }; }).filter(function (g) { return g.links.length; });
  if (!sets.length) { return; }
  var links = sets[0].links, deep = sets[0].deep;
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var at = 0, box, img, view, tiles, count, cap, say, opener, S = 1, X = 0, Y = 0, touch = [], start = null, last = 0, drew = 0, sharp = false;

  function build() {
    box = document.createElement('div');
    box.className = 'lb';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Photo viewer');
    box.innerHTML =
      '<button type="button" class="lb-close" aria-label="Close photos">&times;</button>' +
      '<button type="button" class="lb-prev" aria-label="Previous photo">&#8249;</button>' +
      '<figure class="lb-fig"><div class="lb-view"><img alt="" draggable="false"><div class="lb-tiles" aria-hidden="true"></div></div><figcaption><span class="lb-cap"></span> <span class="lb-count"></span></figcaption></figure>' +
      '<button type="button" class="lb-next" aria-label="Next photo">&#8250;</button>' +
      '<div class="lb-zoom"><button type="button" class="lb-out" aria-label="Zoom out">&minus;</button><span class="lb-say" aria-live="polite"></span><button type="button" class="lb-in" aria-label="Zoom in">+</button></div>';
    document.body.appendChild(box);
    var q = function (s) { return box.querySelector(s); };
    img = q('img'); view = q('.lb-view'); tiles = q('.lb-tiles'); cap = q('.lb-cap'); count = q('.lb-count'); say = q('.lb-say');
    q('.lb-close').addEventListener('click', close);
    q('.lb-prev').addEventListener('click', function () { show(at - 1); });
    q('.lb-next').addEventListener('click', function () { show(at + 1); });
    q('.lb-in').addEventListener('click', function () { zoom(S * 1.8, null, null, true); });
    q('.lb-out').addEventListener('click', function () { zoom(S / 1.8, null, null, true); });
    img.addEventListener('load', function () { place(false); });
    box.addEventListener('wheel', function (e) { e.preventDefault(); zoom(S * Math.exp(-Math.max(-80, Math.min(80, e.deltaY)) * (e.ctrlKey ? .012 : .0045)), e.clientX, e.clientY); }, { passive: false });
    box.addEventListener('pointerdown', down); box.addEventListener('pointermove', move); box.addEventListener('pointerup', up); box.addEventListener('pointercancel', up);
    window.addEventListener('resize', function () { if (box.classList.contains('open')) { zoom(1); } });
  }
  /* the closest zoom: a little past one photo pixel per screen pixel */
  function most() { var w = img.clientWidth || 1; return Math.max(2.5, Math.min(9, (isDeep() ? 6048 : img.naturalWidth || 1600) / (w * (window.devicePixelRatio || 1)) * 1.5)); }
  function isDeep() { return sharp && deep.indexOf(num()) > -1; }
  function num() { var m = /(\d+)\.jpg$/.exec(links[at].href); return m ? m[1] : ''; }
  function place(ease) {
    var w = img.clientWidth, h = img.clientHeight, r = view.parentNode.getBoundingClientRect(), mx = Math.max(0, (w * S - window.innerWidth) / 2), my = Math.max(0, (h * S - window.innerHeight) / 2), oy = window.innerHeight / 2 - (r.top + h / 2);
    if (S <= 1.001) { S = 1; X = Y = 0; } else { X = Math.max(-mx, Math.min(mx, X)); Y = Math.max(oy - my, Math.min(oy + my, Y)); }
    view.style.transition = ease && !calm ? 'transform .45s cubic-bezier(.2,.7,.2,1)' : 'none';
    view.style.transform = 'translate(' + X + 'px,' + Y + 'px) scale(' + S + ')';
    box.classList.toggle('near', S > 1); say.textContent = S > 1 ? Math.round(S * 100) + '%' : 'Zoom';
    box.querySelector('.lb-out').disabled = S <= 1; box.querySelector('.lb-in').disabled = S >= most() - .01;
    clearTimeout(drew); drew = setTimeout(fill, ease ? 460 : 90);
  }
  function zoom(k, px, py, ease) {
    k = Math.max(1, Math.min(most(), k));
    if (px !== null && px !== undefined) { var r = img.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, f = k / S; X += (px - cx) * (1 - f); Y += (py - cy) * (1 - f); } else { X *= k / S; Y *= k / S; }
    S = k; place(ease);
  }
  /* put the full-resolution tiles that are in view over the photo */
  function fill() {
    if (!isDeep() || S * img.clientWidth * (window.devicePixelRatio || 1) < 2700) { return; }
    var r = img.getBoundingClientRect(), n = num(), base = links[at].href.replace(/\/f\/\d+\.jpg$/, '/z/');
    for (var i = 0; i < 16; i++) {
      var c = i % 4, w = i >> 2, x = r.left + r.width * c / 4, y = r.top + r.height * w / 4, id = n + '-' + i;
      if (x > window.innerWidth || y > window.innerHeight || x + r.width / 4 < 0 || y + r.height / 4 < 0 || tiles.querySelector('[data-t="' + id + '"]')) { continue; }
      var t = new Image(); t.alt = ''; t.draggable = false; t.setAttribute('data-t', id); t.style.left = c * 25 + '%'; t.style.top = w * 25 + '%';
      t.onload = function () { this.className = 'on'; }; t.onerror = function () { this.remove(); }; t.src = base + id + '.avif'; tiles.appendChild(t);
    }
  }
  function down(e) {
    if (e.target.closest('button')) { return; }
    touch.push({ id: e.pointerId, x: e.clientX, y: e.clientY }); try { box.setPointerCapture(e.pointerId); } catch (q) { /* the finger already left */ }
    start = { x: e.clientX, y: e.clientY, far: 0, two: touch.length > 1, on: e.target }; if (touch.length === 2) { start.d = gap(); start.s = S; start.m = mid(); }
  }
  function gap() { return Math.hypot(touch[0].x - touch[1].x, touch[0].y - touch[1].y) || 1; }
  function mid() { return { x: (touch[0].x + touch[1].x) / 2, y: (touch[0].y + touch[1].y) / 2 }; }
  function move(e) {
    var p = touch.filter(function (t) { return t.id === e.pointerId; })[0]; if (!p || !start) { return; }
    var dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; start.far += Math.abs(dx) + Math.abs(dy);
    if (touch.length === 2) { var m = mid(); X += m.x - start.m.x; Y += m.y - start.m.y; start.m = m; zoom(start.s * gap() / start.d, m.x, m.y); }
    else if (S > 1) { X += dx; Y += dy; place(false); }
  }
  function up(e) {
    var n = touch.length; touch = touch.filter(function (t) { return t.id !== e.pointerId; }); if (!start || !n) { return; }
    if (n === 2) { start.d = 0; return; }
    var dx = e.clientX - start.x, dy = e.clientY - start.y;
    if (e.type === 'pointerup' && !start.two) {
      if (S === 1 && links.length > 1 && Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { show(at + (dx < 0 ? 1 : -1)); }
      else if (start.far < 8 && start.on && start.on.closest('.lb-view')) { if (e.timeStamp - last < 330) { zoom(S > 1 ? 1 : Math.min(most(), 3), e.clientX, e.clientY, true); last = 0; } else { last = e.timeStamp; } }
      else if (start.far < 8 && start.on === box && S === 1) { close(); }
    }
    start = null;
  }
  function full(a) { return !sharp ? a.href : a.getAttribute('data-full') || a.href.replace(/\/f\/(\d+)\.jpg$/, '/x/$1.avif'); } /* full size where the browser can show it */
  function show(i) {
    at = (i + links.length) % links.length;
    var a = links[at], t = a.querySelector('img') || { alt: a.getAttribute('data-alt') || '' };
    sharp = Array.prototype.some.call(document.images, function (i) { return /\.avif$/.test(i.currentSrc); });
    tiles.textContent = ''; S = 1; place(false);
    img.src = full(a);
    img.alt = cap.textContent = t.alt;
    count.textContent = links.length > 1 ? (at + 1) + ' of ' + links.length : ''; box.classList.toggle('one', links.length < 2);
    var next = links[(at + 1) % links.length];
    if (next && next !== a) { new Image().src = full(next); }
  }
  function open(i, from) {
    if (!box) { build(); }
    opener = from;
    box.classList.add('open');
    show(i);
    document.documentElement.classList.add('lb-lock');
    box.querySelector('.lb-close').focus();
  }
  function close() {
    box.classList.remove('open');
    document.documentElement.classList.remove('lb-lock');
    if (opener) { opener.focus(); }
  }
  sets.forEach(function (g) { g.links.forEach(function (a, i) {
    a.addEventListener('click', function (e) { e.preventDefault(); links = g.links; deep = g.deep; open(i, a); });
  }); });
  document.addEventListener('keydown', function (e) {
    if (!box || !box.classList.contains('open')) { return; }
    var pan = { ArrowRight: [-90, 0], ArrowLeft: [90, 0], ArrowUp: [0, 90], ArrowDown: [0, -90] }[e.key];
    if (e.key === 'Escape') { if (S > 1) { zoom(1, null, null, true); } else { close(); } }
    else if (pan && S > 1) { e.preventDefault(); X += pan[0]; Y += pan[1]; place(true); }
    else if (links.length < 2 && /^Arrow/.test(e.key)) { return; }
    else if (e.key === 'ArrowRight') { show(at + 1); }
    else if (e.key === 'ArrowLeft') { show(at - 1); }
    else if ((e.key === '+' || e.key === '=') && !e.metaKey && !e.ctrlKey) { zoom(S * 1.5, null, null, true); }
    else if (e.key === '-' && !e.metaKey && !e.ctrlKey) { zoom(S / 1.5, null, null, true); }
    else if (e.key === 'Tab') {
      var b = Array.prototype.filter.call(box.querySelectorAll('button'), function (x) { return !x.disabled && x.offsetParent !== null; }), first = b[0], end = b[b.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); end.focus(); }
      else if (!e.shiftKey && document.activeElement === end) { e.preventDefault(); first.focus(); }
    }
  });
  var all = document.querySelector('[data-gallery-open]');
  if (all) { all.addEventListener('click', function (e) { e.preventDefault(); var g = sets[sets.length - 1]; links = g.links; deep = g.deep; open(0, all); }); }
})();
