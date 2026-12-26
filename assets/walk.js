/* The model you walk around while you read. The page scrolls as usual; the picture follows the words.
   Without this file, on slow data and with reduced motion: sharp still pictures and the same words. */
/* AV1 is lighter to fetch, H.264 is quicker to show where there is no AV1 chip */
window.FILMKIND = window.FILMKIND || (function () { var v = document.createElement('video'), m = navigator.mediaCapabilities, c = navigator.connection || {}, can = !!v.canPlayType && v.canPlayType('video/mp4; codecs="av01.0.08M.08"') === 'probably'; if (!can) { return Promise.resolve('.mp4'); } if (c.saveData || c.downlink > 0 && c.downlink < 4 || !m || !m.decodingInfo) { return Promise.resolve('.av1.mp4'); } return m.decodingInfo({ type: 'file', video: { contentType: 'video/mp4; codecs="av01.0.08M.08"', width: 1920, height: 1080, bitrate: 4e6, framerate: 30 } }).then(function (i) { return i.powerEfficient ? '.av1.mp4' : '.mp4'; }, function () { return '.av1.mp4'; }); })();
(function () {
  'use strict';
  var d = document, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, save = !!(navigator.connection && navigator.connection.saveData), wide = matchMedia('(min-width: 62rem) and (min-aspect-ratio: 5/4)');
  function all(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  all('[data-walk]').forEach(function (w) {
    var stage = w.querySelector('.walk-stage'), pic = w.querySelector('.walk-pic'), v = w.querySelector('video'), tagBox = w.querySelector('.walk-tags'), cards = all('[data-stop]', w), n = cards.length, base = w.dataset.walk, lab = JSON.parse(w.querySelector('script').textContent).lab || JSON.parse(w.querySelector('script').textContent), first = w.querySelector('.walk-still'), S = 26 / 30, stills = { wide: {}, sq: {} }, cur = 0, goal = 0, raf = 0, near = false, shown = -1, last = 0, kind = '', dead = false, file = '', turn = 0, still0 = 0;
    stills.wide[0] = stills.sq[0] = first;
    function still(i) { var k = kind, p = stills[k][i]; if (p || i < 0 || i >= n) { return p; } p = stills[k][i] = d.createElement('picture'); p.className = 'walk-still'; p.innerHTML = '<source type="image/avif" srcset="' + base + '-' + k + '-' + i + '.avif"><img alt="" decoding="async" src="' + base + '-' + k + '-' + i + '.webp">'; pic.insertBefore(p, tagBox); return p; }
    function show(i) { var p = still(i), im = p.lastElementChild; function go() { if (shown !== i) { return; } all('.walk-still', pic).forEach(function (q) { q.classList.toggle('on', q === p); }); w.classList.remove('moving'); tags(i); } shown = i; if (im.complete && im.naturalWidth) { go(); } else { im.addEventListener('load', go, { once: true }); } still(i + 1); if (i) { still(i - 1); } }
    function tags(i) {
      tagBox.innerHTML = ''; var W = pic.clientWidth, H = pic.clientHeight, a = kind === 'wide' ? 16 / 9 : 1, s = Math.max(W / a, H), pw = s * a, op = kind === 'wide' ? [.84, .5] : [.5, .58], ox = (W - pw) * op[0], oy = (H - s) * op[1], placed = [], svg = '', foot = kind === 'wide' ? 50 : 44, top = kind === 'wide' ? 84 : 66;
      lab[kind][i].forEach(function (t) {
        var x = ox + pw * t[1] / 100, y = oy + s * t[2] / 100; if (x < 6 || x > W - 6 || y < 6 || y > H - foot + 14) { return; }
        var dot = d.createElement('i'), el = d.createElement('span'); dot.style.transform = 'translate(' + x + 'px,' + y + 'px)'; el.textContent = t[0]; tagBox.append(dot, el);
        var ew = el.offsetWidth, eh = el.offsetHeight, side = x + 22 + ew < W - 10 ? 1 : -1, ex = side > 0 ? x + 22 : x - 22 - ew, ey = Math.max(top, Math.min(H - foot - eh, y - 26 - eh / 2)), k = 0; ex = Math.max(10, Math.min(W - 10 - ew, ex));
        while (k++ < 12 && placed.some(function (q) { return ex < q[0] + q[2] + 8 && ex + ew + 8 > q[0] && ey < q[1] + q[3] + 6 && ey + eh + 6 > q[1]; })) { ey += y > H / 2 && ey > top + eh ? -(eh + 7) : eh + 7; }
        placed.push([ex, ey, ew, eh]); el.style.transform = 'translate(' + ex + 'px,' + ey + 'px)'; svg += '<line x1="' + x + '" y1="' + y + '" x2="' + (side > 0 ? ex : ex + ew) + '" y2="' + (ey + eh / 2) + '"/>';
      });
      tagBox.insertAdjacentHTML('afterbegin', '<svg>' + svg + '</svg>'); w.classList.add('rest');
    }
    function where() {
      var f = kind === 'wide' ? innerHeight * .5 : (stage.getBoundingClientRect().bottom + innerHeight) / 2 - 20, c = cards.map(function (e) { var r = e.getBoundingClientRect(); return kind === 'wide' ? r.top + r.height / 2 : r.top + Math.min(r.height, 260) / 2; }), i = 0;
      while (i < n - 1 && c[i + 1] <= f) { i++; } if (f <= c[0] || i === n - 1) { return i; }
      return i + Math.min(1, Math.max(0, ((f - c[i]) / (c[i + 1] - c[i]) - .26) / .5));
    }
    function seek() { if (dead || !v.src || v.seeking || v.readyState < 2) { return; } var t = Math.min(v.duration - .001, cur * S + .004); if (Math.abs(v.currentTime - t) > .012) { v.currentTime = t; } }
    function mark(i) { cards.forEach(function (c, k) { c.classList.toggle('here', k === i); }); }
    function frame(now) {
      raf = 0; var dt = Math.min(64, now - (last || now)); last = now; goal = where(); var live = w.classList.contains('live'), at = Math.round(goal);
      if (!live) { cur = at; if (shown !== at) { w.classList.remove('rest'); show(at); mark(at); } return; }
      cur += (goal - cur) * (1 - Math.exp(-dt / 45)); if (Math.abs(goal - cur) < .003) { cur = goal; } mark(at);
      if (cur === goal && Math.abs(goal - at) < .002) { seek(); still0 = still0 || now; if (now - still0 > 600 || (!v.seeking && Math.abs(v.currentTime - cur * S) < .03)) { if (shown !== at || w.classList.contains('moving')) { shown = -1; show(at); } return; } }
      else { still0 = 0; if (!w.classList.contains('moving')) { w.classList.add('moving'); w.classList.remove('rest'); shown = -1; } seek(); }
      if (near) { raf = requestAnimationFrame(frame); }
    }
    function kick() { if (!raf && near) { last = 0; raf = requestAnimationFrame(frame); } }
    function load() {
      if (calm || save || dead || file || !window.fetch || !v.canPlayType || !v.canPlayType('video/mp4; codecs="avc1.640028"')) { return; }
      file = 'wait'; FILMKIND.then(function (end) { if (file === 'wait') { get(end); } });
    }
    // the whole film arrives first, then it can stand on any moment at once; until then the sharp stills do the work
    function get(end) {
      var k = ++turn; file = end; fetch(base + '-' + kind + end).then(function (r) { if (!r.ok) { throw r.status; } return r.blob(); }).then(function (b) {
        if (k !== turn) { return; } v.preload = 'auto'; v.src = URL.createObjectURL(b.type === 'video/mp4' ? b : new Blob([b], { type: 'video/mp4' })); v.load(); var p = v.play(); if (p) { p.then(function () { v.pause(); }, function () {}); }
      }).catch(function () { if (k === turn) { stop(); } });
    }
    function drop() { turn++; file = ''; if (v.src) { URL.revokeObjectURL(v.src); v.removeAttribute('src'); v.load(); } }
    function stop() { dead = true; w.classList.remove('live', 'moving'); shown = -1; kick(); }
    v.addEventListener('loadeddata', function () { v.pause(); cur = goal = where(); v.currentTime = cur * S + .004; v.addEventListener('seeked', function () { w.classList.add('live'); kick(); }, { once: true }); });
    v.addEventListener('seeked', kick);
    v.addEventListener('error', function () { if (!v.getAttribute('src')) { return; } if (file === '.av1.mp4') { drop(); get('.mp4'); } else { stop(); } });
    function fit() { var k = wide.matches ? 'wide' : 'sq'; if (k !== kind) { kind = k; w.classList.remove('live', 'moving', 'rest'); shown = -1; if (file) { drop(); if (near) { load(); } } all('.walk-still', pic).forEach(function (q) { q.classList.toggle('on', q === first); }); } else if (w.classList.contains('rest') && shown > -1) { tags(shown); } kick(); }
    fit(); addEventListener('resize', fit); addEventListener('scroll', kick, { passive: true });
    new IntersectionObserver(function (e) { near = e[e.length - 1].isIntersecting; if (near) { load(); kick(); } }, { rootMargin: '60% 0px' }).observe(w);
  });
})();
