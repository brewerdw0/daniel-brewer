/* Header state, films that play only while visible, the "read the land" photo, and the area index.
   The page works without this file: photos show, links work, all six land checks are listed. */
(function () {
  'use strict';
  var d = document, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var save = navigator.connection && navigator.connection.saveData;

  var head = d.querySelector('.site-header');
  if (head && d.body.classList.contains('over')) {
    var set = function () { head.classList.toggle('solid', scrollY > 40); };
    addEventListener('scroll', set, { passive: true }); set();
  }
  /* The header steps aside while you read down, and comes back when you scroll up. */
  if (head) {
    var last = scrollY;
    addEventListener('scroll', function () {
      var y = scrollY;
      if (Math.abs(y - last) < 8) { return; }
      head.classList.toggle('away', y > last && y > 500);
      last = y;
    }, { passive: true });
  }
  var menu = d.getElementById('menu');
  if (menu) { menu.addEventListener('click', function (e) { if (e.target.closest('a') && menu.hidePopover) { menu.hidePopover(); } }); }

  /* Films */
  Array.prototype.forEach.call(d.querySelectorAll('video[data-loop]'), function (v) {
    var btn = v.parentNode.parentNode.querySelector('.motion-btn') || v.parentNode.querySelector('.motion-btn');
    var held = calm || save, seen = false;
    function src() {
      if (v.dataset.src && !v.getAttribute('src')) {
        v.src = (v.dataset.tall && innerHeight > innerWidth) ? v.dataset.tall : v.dataset.src;
      }
    }
    function label() { if (btn) { btn.setAttribute('aria-label', held ? 'Play film' : 'Pause film'); btn.classList.toggle('held', !!held); } }
    function go() {
      if (held || !seen) { v.pause(); return; }
      src(); var p = v.play(); if (p) { p.catch(function () { held = true; label(); }); }
    }
    v.addEventListener('playing', function () { v.classList.add('on'); });
    if (btn) { btn.hidden = false; label(); btn.addEventListener('click', function () { held = !held; label(); go(); }); }
    new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; go(); }, { threshold: 0.15 }).observe(v);
  });

  /* Read the land */
  var stage = d.querySelector('.land-stage');
  if (stage) {
    var map = stage.querySelector('.land-map'), card = d.querySelector('.land-card');
    var pins = Array.prototype.slice.call(map.querySelectorAll('.pin'));
    var items = Array.prototype.slice.call(card.querySelectorAll('[data-check]')), at = -1;
    var intro = card.querySelector('[data-intro]'), live = card.querySelector('[data-live]');
    var nav = card.querySelector('.land-nav'), back = nav.querySelector('[data-back]'), next = nav.querySelector('[data-next]');
    var place = function () {
      var W = stage.clientWidth, H = stage.clientHeight, w = Math.max(W, H * 16 / 9), h = w * 9 / 16;
      var wide = matchMedia('(min-width: 62rem)').matches, z = at < 0 ? 1 : 1.4;
      var p = at < 0 ? { x: wide ? 0.5 : 0.6, y: 0.6 } : { x: parseFloat(pins[at].style.left) / 100, y: parseFloat(pins[at].style.top) / 100 };
      var fx = at < 0 ? 0.5 : (wide ? 0.36 : 0.5), fy = 0.5;
      var clamp = function (v, lo) { return Math.min(0, Math.max(lo, v)); };
      map.style.width = w + 'px'; map.style.height = h + 'px';
      map.style.setProperty('--z', z);
      map.style.setProperty('--x', clamp(W * fx - p.x * w * z, W - w * z) + 'px');
      map.style.setProperty('--y', clamp(H * fy - p.y * h * z, H - h * z) + 'px');
    };
    var show = function (i) {
      at = i;
      intro.hidden = i > -1;
      items.forEach(function (el, k) { el.hidden = k !== i; });
      pins.forEach(function (el, k) { el.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
      back.hidden = i < 0;
      next.textContent = i < 0 ? 'Start with the boundary' : (i === pins.length - 1 ? 'See the whole photo' : 'Next check');
      place();
    };
    pins.forEach(function (el, k) { el.addEventListener('click', function () { show(k === at ? -1 : k); }); });
    next.addEventListener('click', function () { show(at === pins.length - 1 ? -1 : at + 1); });
    back.addEventListener('click', function () { show(-1); next.focus(); });
    card.setAttribute('aria-live', 'polite'); nav.hidden = false;
    addEventListener('resize', place); show(-1);
  }

  /* Large listing photos open the photo viewer */
  var gal = d.querySelectorAll('[data-gallery] a');
  Array.prototype.forEach.call(d.querySelectorAll('[data-open]'), function (a) {
    a.addEventListener('click', function (e) { var t = gal[+a.dataset.open]; if (t) { e.preventDefault(); t.click(); } });
  });

  /* Area index: the photo follows the name */
  var view = d.querySelector('.area-view');
  if (view) {
    var links = Array.prototype.slice.call(d.querySelectorAll('.area-list a')), shots = view.querySelectorAll('img');
    links.forEach(function (a, i) {
      var on = function () {
        links.forEach(function (b, k) { b.classList.toggle('now', k === i); shots[k].classList.toggle('now', k === i); });
      };
      a.addEventListener('pointerenter', on); a.addEventListener('focus', on);
    });
  }
})();
