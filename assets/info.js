/* Market figures one at a time (read from the tables on the page), and the search on the questions page. */
(function () {
  'use strict';
  var d = document, all = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  all('[data-mk]').forEach(function (w) {
    var tabs = all('table.data').map(function (t) { return { head: all('thead th', t).map(function (x) { return x.textContent; }), rows: all('tbody tr', t).map(function (r) { return { name: r.cells[0].textContent, cells: all('td', r).map(function (c) { var g = c.querySelector('.chg').textContent; return { v: c.firstChild.textContent, n: Number(c.firstChild.textContent.replace(/[$,]/g, '')), g: g, d: g === 'flat' ? 0 : Number(g.replace('%', '')) }; }) }; }) }; });
    if (tabs.length < 2) { return; } w.classList.add('on');
    var put = function (k, t) { w.querySelector('[data-o="' + k + '"]').textContent = t; }, box = w.querySelector('[data-o="rows"]'), WHY = { 'Median price': 'Half of the homes sold for more and half for less. A median moves when the mix of homes that sold changes, so it is not the change in value of one house.', 'Median rent': 'Half of the leases closed for more and half for less.', 'Months of inventory': 'The number of months it would take to sell all active listings at the current pace of sales.' };
    function words(c, m) { if (c.d === 0) { return 'The same as one year earlier'; } var a = Math.abs(c.d), months = m === 'Months of inventory'; return (c.d > 0 ? 'Up ' : 'Down ') + (months ? a.toFixed(1) + (a === 1 ? ' month' : ' months') : a.toFixed(1) + '%') + ' from one year earlier'; }
    function show(b) {
      var T = tabs[b.dataset.t], i = Number(b.dataset.col), m = T.head[i], metro = T.rows[0].cells[i - 1], R = T.rows.slice(1), top = Math.max.apply(null, R.map(function (r) { return r.cells[i - 1].n; })), far = Math.max.apply(null, R.map(function (r) { return Math.abs(r.cells[i - 1].d); })) || 1;
      all('button', w).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      put('name', m + ', metro area'); put('num', metro.v); put('chg', words(metro, m)); put('why', b.dataset.t === '1' && m === 'Months of inventory' ? 'The number of months it would take to lease all active listings at the current pace.' : WHY[m] || '');
      if (box.children.length !== R.length) { box.innerHTML = R.map(function () { return '<div class="mk-row"><span class="n"></span><span class="v"><i></i><b></b></span><span class="c"><i></i><b></b></span></div>'; }).join(''); void box.offsetWidth; }
      R.forEach(function (r, k) { var c = r.cells[i - 1], e = box.children[k], v = e.querySelector('.v'), g = e.querySelector('.c'), gi = g.firstChild, gb = g.lastChild, s = Math.abs(c.d) / far * 27; e.querySelector('.n').textContent = r.name; v.firstChild.style.width = 'calc((100% - 6rem) * ' + c.n / top + ')'; v.lastChild.textContent = c.v; gi.className = c.d < 0 ? 'down' : 'up'; gi.style.width = (c.d ? Math.max(s, 1) : 0) + '%'; gb.textContent = c.g === 'flat' ? 'No change' : c.g.replace('-', '\u2212'); gb.style.left = c.d < 0 ? '' : 'calc(50% + ' + s + '% + .6rem)'; gb.style.right = c.d < 0 ? 'calc(50% + ' + s + '% + .5rem)' : ''; });
      put('cap', m === 'Months of inventory' ? 'The change is in months.' : 'Bars start at zero. The change is in percent.');
    }
    all('button', w).forEach(function (b) { b.addEventListener('click', function () { show(b); }); }); show(w.querySelector('[aria-pressed="true"]'));
  });
  all('[data-qa]').forEach(function (w) {
    var i = w.querySelector('input'), D = all('details', w), say = w.querySelector('.qa-say'), none = w.querySelector('.qa-none'), was = null; w.classList.add('on');
    function clean(n) { all('mark', n).forEach(function (m) { m.replaceWith(m.textContent); }); n.normalize(); }
    function paint(n, q) { var t = d.createTreeWalker(n, NodeFilter.SHOW_TEXT), L = [], x; while ((x = t.nextNode())) { L.push(x); } L.forEach(function (x) { var s = x.nodeValue, low = s.toLowerCase(), k = low.indexOf(q), at = 0, f; if (k < 0) { return; } f = d.createDocumentFragment(); while (k > -1) { f.append(s.slice(at, k)); var m = d.createElement('mark'); m.textContent = s.slice(k, k + q.length); f.append(m); at = k + q.length; k = low.indexOf(q, at); } f.append(s.slice(at)); x.replaceWith(f); }); }
    i.addEventListener('input', function () {
      var q = i.value.trim().toLowerCase(), n = 0; if (!was) { was = D.map(function (x) { return x.open; }); }
      D.forEach(function (x, k) { clean(x); var hit = !q || x.textContent.toLowerCase().indexOf(q) > -1; x.hidden = !hit; if (q && hit) { n++; x.open = q.length > 1; if (q.length > 1) { paint(x, q); } } else if (!q) { x.open = was[k]; } });
      all('.qg', w).forEach(function (g) { g.hidden = !g.querySelector('details:not([hidden])'); }); none.hidden = !q || n > 0; say.textContent = !q ? '' : n === 1 ? '1 answer' : n + ' answers'; if (!q) { was = null; }
    });
    function hash() { var e = location.hash.length > 1 && d.getElementById(decodeURIComponent(location.hash.slice(1))); if (e && e.tagName === 'DETAILS') { e.open = true; e.scrollIntoView(); } } addEventListener('hashchange', hash); hash();
  });
})();
