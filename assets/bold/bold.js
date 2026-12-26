/* Flight, terrain list, listing strip. Without this file the page is a normal scrolling page. */
(function () {
  'use strict';
  var d = document, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, save = navigator.connection && navigator.connection.saveData;
  function q(s) { return d.querySelector(s); }
  function all(s) { return Array.prototype.slice.call(d.querySelectorAll(s)); }
  function clamp(v) { return Math.max(0, Math.min(1, v)); }
  function span(p, a, b) { return clamp((p - a) / (b - a)); }
  function hump(p, a, b, c, e) { return Math.min(span(p, a, b), 1 - span(p, c, e)); }

  var fl = q('.flight');
  if (fl && !calm) {
    fl.classList.add('fly');
    var L = { bridge: q('.lay-bridge'), fog: q('.lay-fog'), sky: q('.lay-sky'), veil: q('.lay-veil'), look: q('.lay-look') };
    var vb = L.bridge.querySelector('video'), vs = L.sky.querySelector('video'), T = [q('.say-1'), q('.say-2'), q('.say-3')], items = all('.huge-list li');
    var tall = innerHeight > innerWidth, looks = all('.lay-look img'), cur = 0, raf = 0, shown = -1;
    /* The whole film is fetched first, so it can follow the scroll in both directions. */
    var fetchFilm = function (v) {
      if (save || v.dataset.on) { return; } v.dataset.on = 1;
      fetch(tall ? v.dataset.tall : v.dataset.src).then(function (r) { return r.blob(); }).then(function (b) {
        v.src = URL.createObjectURL(b); v.load();
        v.addEventListener('loadeddata', function () { v.classList.add('on'); ask(); }, { once: true });
        v.addEventListener('seeked', ask);
      }).catch(function () {});
    };
    var seek = function (v, k) { if (v.readyState > 1 && !v.seeking) { var t = k * (v.duration - 0.06); if (Math.abs(v.currentTime - t) > 0.02) { v.currentTime = t; } } };
    var set = function (el, o, tf) { el.style.opacity = o.toFixed(3); el.style.visibility = o < 0.004 ? 'hidden' : 'visible'; if (tf) { el.style.transform = tf; } };
    var goal = function () { return clamp(-fl.getBoundingClientRect().top / (fl.offsetHeight - innerHeight)); };
    var draw = function () {
      raf = 0; var g = goal(); cur += (g - cur) * 0.16; if (Math.abs(g - cur) < 0.0004) { cur = g; }
      var p = cur, a = span(p, 0, 0.36);
      seek(vb, a); seek(vs, span(p, 0.5, 1));
      set(L.bridge, p < 0.42 ? 1 : 0, 'scale(' + (1 + a * a * 0.9).toFixed(4) + ')');
      set(L.fog, hump(p, 0.27, 0.36, 0.5, 0.58), 'scale(' + (1.45 - span(p, 0.27, 0.58) * 0.42).toFixed(4) + ')');
      set(L.sky, span(p, 0.49, 0.57), 'scale(' + (1.22 - span(p, 0.49, 0.7) * 0.22).toFixed(4) + ')');
      set(L.veil, hump(p, 0.22, 0.29, 0.3, 0.36) * 0.8 + hump(p, 0.47, 0.53, 0.53, 0.6) * 0.45);
      set(T[0], 1 - span(p, 0.08, 0.2), 'translateY(' + (-span(p, 0, 0.2) * 22).toFixed(2) + 'vh)');
      set(T[1], hump(p, 0.345, 0.39, 0.46, 0.51), 'translateY(' + (8 - span(p, 0.31, 0.52) * 16).toFixed(2) + 'vh)');
      set(T[2], span(p, 0.56, 0.62));
      T[2].style.pointerEvents = p > 0.58 ? 'auto' : 'none'; T[0].style.pointerEvents = p < 0.14 ? 'auto' : 'none';
      items.forEach(function (li, i) { var k = span(p, 0.58 + i * 0.045, 0.66 + i * 0.045); li.style.opacity = k.toFixed(3); li.style.transform = 'translateX(' + ((1 - k) * 9).toFixed(2) + 'vw)'; });
      if (p > 0.12) { fetchFilm(vs); }
      if (p > 0.45 && !looks[0].src && !save && !tall) { looks.forEach(function (i) { i.decoding = 'async'; i.src = i.dataset.src; }); }
      L.look.style.visibility = p > 0.6 ? 'visible' : 'hidden';
      if (cur !== g) { ask(); }
    };
    var ask = function () { if (!raf) { raf = requestAnimationFrame(draw); } };
    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);
    if (d.readyState === 'complete') { fetchFilm(vb); } else { addEventListener('load', function () { fetchFilm(vb); }); }
    /* Each service brings up its own photo */
    items.forEach(function (li, i) { var a = li.firstElementChild; function on(v) { return function () { looks[i].classList.toggle('on', v); }; } ['pointerenter', 'focus'].forEach(function (e) { a.addEventListener(e, on(true)); }); ['pointerleave', 'blur'].forEach(function (e) { a.addEventListener(e, on(false)); }); });
    /* Keyboard: a link that gets focus brings its part of the flight into view. */
    T[2].addEventListener('focusin', function () { if (cur < 0.9) { scrollTo(0, fl.offsetTop + (fl.offsetHeight - innerHeight) * 0.97); } });
    cur = goal(); draw();
  }

  /* Services link goes to the end of the flight, where the list is */
  function toServices() { if (fl && !calm && location.hash === '#services') { scrollTo({ top: fl.offsetTop + (fl.offsetHeight - innerHeight) * 0.97, behavior: 'instant' }); } }
  addEventListener('hashchange', toServices); addEventListener('load', toServices);
  all('a[href$="index.html#services"]').forEach(function (a) { a.addEventListener('click', function () { if (fl && location.hash === '#services') { toServices(); } }); });

  /* Runs fn(0..1) while a tall section scrolls through the window */
  function follow(sec, fn) {
    var raf = 0, near = false;
    function go() { raf = 0; fn(clamp(-sec.getBoundingClientRect().top / (sec.offsetHeight - innerHeight))); }
    function ask() { if (!raf && near) { raf = requestAnimationFrame(go); } }
    new IntersectionObserver(function (e) { near = e[e.length - 1].isIntersecting; ask(); }, { rootMargin: '60% 0px' }).observe(sec);
    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); sec.addEventListener('relief', ask, true); go();
  }
  function smooth(t) { return t * t * (3 - 2 * t); }
  function jump(sec, k, how) { scrollTo({ top: sec.getBoundingClientRect().top + scrollY + (sec.offsetHeight - innerHeight) * k, behavior: how || 'smooth' }); }

  /* The flight over the nine areas: scrolling moves the camera and the sun. */
  var tour = q('.tour');
  if (tour && !calm && d.createElement('canvas').getContext('webgl2')) {
    tour.classList.add('on');
    var land = q('.tour .relief'), head = q('.tour-head'), stops = all('.tour-stops li'), pins = all('.tour .mark'), nav = q('.tour-nav'), jumps = all('.tour-nav button'), N = stops.length, was = -1;
    var path = [land.dataset.view].concat(stops.map(function (l) { return l.dataset.view; })).map(function (v) { return v.split(',').map(Number); });
    nav.hidden = false;
    follow(tour, function (p) {
      var x = p * N, i = Math.min(N - 1, Math.floor(x)), t = smooth(span(x - i, 0.2, 0.86)), a = path[i], b = path[i + 1], here = Math.round(x);
      var v = a.map(function (n, k) { return n + (b[k] - n) * t; }), far = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (i) { v[2] += Math.sin(t * Math.PI) * far * 0.35; v[3] += Math.sin(t * Math.PI) * far * 0.3; }
      if (land.relief) { land.relief.set(v, p); }
      head.style.opacity = (1 - span(x, 0.25, 0.55)).toFixed(3); head.style.visibility = x > 0.56 ? 'hidden' : 'visible';
      stops.forEach(function (l, k) { var o = x - (k + 1), z = 1 - span(Math.abs(o), 0.26, 0.44); if (k === N - 1 && o > 0) { z = 1; } l.style.opacity = z.toFixed(3); l.style.visibility = z < 0.01 ? 'hidden' : 'visible'; l.style.transform = 'translateY(' + (-o * 16).toFixed(2) + 'vh)'; });
      if (here !== was) { was = here; pins.forEach(function (m, k) { m.classList.toggle('here', k === here - 1); }); jumps.forEach(function (m, k) { m.setAttribute('aria-current', k === here - 1 ? 'true' : 'false'); }); }
    });
    jumps.forEach(function (b, k) { b.addEventListener('click', function () { jump(tour, (k + 1) / N); }); });
  }

  /* Listing sheets: the photo opens as it arrives and settles back as the next one covers it. */
  var sheets = all('.stack .panel');
  if (sheets.length && !calm) {
    var stack = q('.stack'); stack.classList.add('on');
    follow(stack, function () {
      var H = innerHeight;
      sheets.forEach(function (s, i) {
        var e = smooth(1 - clamp(s.getBoundingClientRect().top / H)), n = sheets[i + 1], c = n && innerWidth > 990 ? 1 - clamp(n.getBoundingClientRect().top / H) : 0;
        s.style.setProperty('--in', (1 - e).toFixed(3)); s.style.setProperty('--gone', c.toFixed(3));
      });
    });
  }

  /* Walk through the house: each room opens like a doorway. */
  var walk = q('.walk');
  if (walk && !calm) {
    walk.classList.add('on');
    var rooms = all('.walk-room'), R = rooms.length;
    follow(walk, function (p) {
      var x = p * (R - 1);
      rooms.forEach(function (r, i) {
        var im = r.firstElementChild, e = i ? smooth(span(x, i - 0.62, i - 0.06)) : 1, out = clamp(x - i), hid = e < 0.002 || out > 0.96;
        if (x > i - 2.2 && !im.src) { im.decoding = 'async'; im.src = im.dataset.src; }
        r.style.visibility = hid ? 'hidden' : 'visible'; if (hid) { return; }
        r.style.clipPath = e > 0.998 ? 'none' : 'inset(' + (26 * (1 - e)).toFixed(2) + '% ' + (42 * (1 - e)).toFixed(2) + '% ' + (16 * (1 - e)).toFixed(2) + '%)';
        im.style.transform = 'scale(' + (1.12 - e * 0.12 + out * out * 0.7).toFixed(4) + ')'; im.style.objectPosition = (32 + clamp((x - i + 0.6) / 1.2) * 36).toFixed(1) + '% 50%';
        r.lastElementChild.style.opacity = (i ? span(e, 0.7, 1) : 1) * (1 - span(out, 0.28, 0.45));
      });
    });
  }

  /* A photo that is also a link grows into the next page's main photo. */
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'), im = a && a.querySelector('img'); if (!im || a.origin !== location.origin) { return; }
    all('.hero-media, .split > img').forEach(function (h) { h.style.viewTransitionName = 'none'; }); all('a img').forEach(function (h) { h.style.viewTransitionName = ''; }); im.style.viewTransitionName = 'hero';
  });

  all('[data-turn]').forEach(function (b) { b.addEventListener('click', function () { var r = q('.tract .relief'); if (r.relief) { r.relief.turn(+b.dataset.turn); } }); });
  all('[data-zoom]').forEach(function (b) { var near = false; b.addEventListener('click', function () { var r = q('.tract .relief'); if (r.relief) { near = !near; r.relief.go(near ? b.dataset.zoom.split(',').map(Number).concat([0.42, +r.dataset.view.split(',')[4]]) : null); r.relief.hold(false); b.textContent = near ? 'Farther' : 'Closer'; } }); });
  all('[data-strip]').forEach(function (b) { b.addEventListener('click', function () { var s = q('.strip'); s.scrollBy({ left: +b.dataset.strip * innerWidth * 0.7, behavior: calm ? 'auto' : 'smooth' }); }); });
})();
