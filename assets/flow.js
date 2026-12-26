/* Blueprint films with a slider, the photo behind the nine areas, the first step of the home value form, and the menu on a listing page.
   Without this file: the finished model is a picture, the lists are plain links, and the form button opens the home value page. */
(function () {
  'use strict';
  var d = document, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, save = !!(navigator.connection && navigator.connection.saveData), box = matchMedia('(max-aspect-ratio: 1/1)');
  function all(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }

  all('[data-bp]').forEach(function (st) {
    var v = st.querySelector('video'), b = st.querySelector('button'), r = st.querySelector('input'), bar = st.querySelector('.bp-bar'), seen = false, raf = 0, want = -1, bad = false;
    if (!v.canPlayType || !v.canPlayType('video/mp4; codecs="avc1.640028"')) { return; }
    st.classList.add('on'); if (!calm) { st.classList.add('run'); r.value = 0; say(); }
    function load() { if (v.src) { return; } var av = v.canPlayType('video/mp4; codecs="av01.0.08M.08"') === 'probably'; v.src = st.dataset.bp + (box.matches ? '-sq' : '-wide') + (av ? '.av1.mp4' : '.mp4'); v.preload = 'auto'; v.load(); }
    v.addEventListener('error', function () { if (/\.av1\.mp4$/.test(v.src)) { v.src = v.src.replace('.av1.mp4', '.mp4'); v.load(); if (!v.dataset.idle) { play(); } } else { bad = true; st.classList.remove('on', 'run', 'roll'); } });
    function state(s) { st.classList.toggle('run', s !== 'end'); st.classList.toggle('roll', s === 'play' || s === 'drag' || s === 'end'); st.classList.toggle('done', s === 'end'); b.textContent = s === 'play' ? 'Pause' : s === 'end' ? 'Play again' : 'Play'; }
    function say() { var k = r.value / 1000; r.setAttribute('aria-valuetext', k < .02 ? 'Drawing' : k > .98 ? 'Building' : 'Drawing to building, ' + Math.round(k * 100) + ' percent'); }
    function tick() { raf = 0; if (v.paused || v.ended) { return; } r.value = v.currentTime / v.duration * 1000; raf = requestAnimationFrame(tick); }
    function play() { load(); delete v.dataset.idle; if (v.ended || r.value > 990) { v.currentTime = 0; r.value = 0; } var p = v.play(); if (p) { p.then(function () { state('play'); if (!raf) { tick(); } }, function () { if (!bad && v.paused) { v.dataset.idle = 1; state(r.value > 10 ? 'drag' : 'start'); } }); } }
    v.addEventListener('ended', function () { r.value = 1000; say(); state('end'); });
    v.addEventListener('pause', function () { if (!v.ended && !v.dataset.drag) { say(); state(v.currentTime > .05 ? 'drag' : 'start'); } });
    b.addEventListener('click', function () { seen = true; if (!v.paused && !v.ended) { v.pause(); } else { play(); } });
    function seek() { if (want < 0 || v.seeking || v.readyState < 1) { return; } var t = want * (v.duration - .04); want = -1; if (Math.abs(v.currentTime - t) > .01) { v.currentTime = t; } }
    ['seeked', 'loadedmetadata'].forEach(function (e) { v.addEventListener(e, seek); });
    r.addEventListener('input', function () { seen = true; load(); v.dataset.drag = 1; v.pause(); var k = r.value / 1000; want = k; say(); state(k > .985 ? 'end' : k < .004 && v.readyState < 2 ? 'start' : 'drag'); if (k > .985) { b.textContent = 'Play again'; } seek(); });
    r.addEventListener('change', function () { delete v.dataset.drag; });
    new IntersectionObserver(function (e) { if (!e[e.length - 1].isIntersecting && !v.paused) { v.pause(); } }).observe(st);
    if (calm) { return; }
    new IntersectionObserver(function (e) { if (e[e.length - 1].isIntersecting && !save) { load(); } }, { rootMargin: '90% 0px' }).observe(st);
    new IntersectionObserver(function (e) { var x = e[e.length - 1]; if (x.isIntersecting && !seen && !save) { seen = true; play(); } }, { threshold: .55 }).observe(st);
  });

  /* nine areas: the photo of the area you point at */
  all('.nine').forEach(function (n) {
    if (!matchMedia('(hover: hover) and (min-width: 62rem)').matches || save) { return; }
    var pics = {}, on = null;
    function show(a) { var k = a.dataset.photo, p = pics[k]; if (!p) { p = pics[k] = d.createElement('picture'); p.className = 'swap'; p.innerHTML = '<source type="image/avif" srcset="assets/hd/' + k + '-1600.avif 1600w, assets/hd/' + k + '-2880.avif 2880w" sizes="100vw"><img alt="" src="assets/hd/' + k + '-1600.webp">'; n.append(p); }
      on = p; var i = p.lastChild; function go() { if (on !== p) { return; } n.append(p); void p.offsetWidth; p.classList.add('on'); Object.keys(pics).forEach(function (q) { if (pics[q] !== p) { setTimeout(function () { if (on === p) { pics[q].classList.remove('on'); } }, 700); } }); }
      if (i.complete && i.naturalWidth) { go(); } else { i.addEventListener('load', go, { once: true }); } }
    all('[data-photo]', n).forEach(function (a) { a.addEventListener('pointerenter', function () { show(a); }); a.addEventListener('focus', function () { show(a); }); });
  });

  /* home value: the address goes with the visitor to the next page, inside this browser only */
  all('[data-worth]').forEach(function (f) {
    var i = f.querySelector('input'), s = f.querySelector('.worth-say');
    f.addEventListener('submit', function (e) { e.preventDefault(); var t = i.value.trim(); if (t.length < 5) { s.textContent = 'Please enter the home address.'; i.focus(); return; } s.textContent = ''; try { sessionStorage.setItem('hvAddress', t.slice(0, 200)); } catch (x) { /* the next page asks again */ } location.href = f.getAttribute('action').replace(/index\.html$/, '') + '?offer=worth#request'; });
  });

  /* listing page: shows where you are */
  all('.jump').forEach(function (n) {
    var L = all('a', n), S = L.map(function (a) { return d.getElementById(a.hash.slice(1)); }), raf = 0, cur = -1;
    function go() { raf = 0; var k = -1, y = innerHeight * .4; S.forEach(function (s, i) { if (s && s.getBoundingClientRect().top < y) { k = i; } }); if (k === cur) { return; } cur = k; L.forEach(function (a, i) { if (i === k) { a.setAttribute('aria-current', 'true'); var w = a.parentNode; if (w.scrollWidth > w.clientWidth) { w.scrollTo({ left: a.offsetLeft - 40, behavior: calm ? 'auto' : 'smooth' }); } } else { a.removeAttribute('aria-current'); } }); }
    addEventListener('scroll', function () { if (!raf) { raf = requestAnimationFrame(go); } }, { passive: true }); go();
  });
})();
