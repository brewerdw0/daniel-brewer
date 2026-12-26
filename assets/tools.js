/* Two small tools: a one-page income summary, and two spaces side by side with a date for the renewal. Arithmetic only, in this browser. Nothing is saved or sent. */
(function () {
  'use strict';
  var d = document, one = function (s, r) { return (r || d).querySelector(s); }, all = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  function money(x) { return (x < 0 ? '\u2212' : '') + '$' + Math.round(Math.abs(x)).toLocaleString('en-US'); }
  function read(i, max) { var t = i.value.replace(/[$,%\s]/g, ''), x = t === '' ? 0 : Number(t), ok = isFinite(x) && x >= 0 && x <= max; if (ok) { i.removeAttribute('aria-invalid'); } else { i.setAttribute('aria-invalid', 'true'); } return ok ? x : 0; }
  function tidy(i) { i.addEventListener('blur', function () { var t = i.value.replace(/[$,%\s]/g, ''), x = Number(t); if (t !== '' && isFinite(x) && x >= 1000) { i.value = x.toLocaleString('en-US'); } }); }
  function put(r, k, t) { var e = one('[data-o="' + k + '"]', r); if (e) { e.textContent = t; } }

  all('[data-tool="invest"]').forEach(function (w) {
    var P = [['noi', 'What is left (NOI)', '#007f6f'], ['tax', 'Property tax', '#d9863a', 1], ['ins', 'Insurance', '#2f62b5'], ['rep', 'Repairs', '#b3431f'], ['man', 'Management', '#8a57a8'], ['hoa', 'HOA and other', '#4f7c22']];
    w.classList.add('on');
    function go() {
      var g = function (k, m) { return read(one('#iv-' + k), m); }, price = g('price', 1e10), gross = g('rent', 1e8) * 12, col = gross * (1 - g('vac', 100) / 100), c = { tax: g('tax', 1e9), ins: g('ins', 1e9), rep: g('rep', 1e9), man: col * g('man', 100) / 100, hoa: g('hoa', 1e9) }; c.noi = col - c.tax - c.ins - c.rep - c.man - c.hoa;
      put(w, 'gross', money(gross)); put(w, 'empty', money(col - gross)); put(w, 'col', money(col)); ['tax', 'ins', 'rep', 'man', 'hoa'].forEach(function (k) { put(w, k + 'o', money(-c[k])); }); put(w, 'noi', money(c.noi)); put(w, 'cap', price > 0 ? (c.noi / price * 100).toFixed(1) + '%' : 'Add a price');
      var sum = P.reduce(function (s, p) { return s + Math.max(0, c[p[0]]); }, 0), L = P.filter(function (p) { return c[p[0]] > 0; }), bar = one('[data-o="bar"]', w), key = one('[data-o="key"]', w); bar.innerHTML = ''; key.innerHTML = '';
      L.forEach(function (p) { var k = c[p[0]] / sum, s = d.createElement('span'), li = d.createElement('li'), pc = Math.round(k * 100) + '%'; s.style.cssText = 'flex:' + k + ' 1 0;background:' + p[2]; if (p[3]) { s.className = 'dk'; } s.title = p[1] + ': ' + money(c[p[0]]) + ', ' + pc; if (k > .1) { s.textContent = pc; } bar.append(s); li.innerHTML = '<i style="background:' + p[2] + '"></i>'; li.append(p[1] + (k > .1 ? '' : ' ' + pc)); key.append(li); });
      put(w, 'none', ''); one('#iv-say').textContent = L.map(function (p) { return p[1] + ' ' + Math.round(c[p[0]] / sum * 100) + ' percent'; }).join(', ');
      one('#iv-share').textContent = c.noi < 0 ? 'The costs are higher than the rent collected' : 'Where the rent collected goes';
    }
    all('input', w).forEach(tidy); w.addEventListener('input', go); go();
  });

  all('[data-tool="tenant"]').forEach(function (w) {
    var C = { a: '#b3431f', b: '#2f6fb3' }; w.classList.add('on');
    function cost(n, yrs) { var g = function (k, m) { return read(one('#t' + n + '-' + k), m); }, sf = g('sf', 1e7), r = g('rent', 1e4), up = g('up', 100) / 100, op = g('op', 1e4), fr = Math.min(g('free', 120), yrs * 12), ti = g('ti', 1e4), o = { rent: 0, op: sf * op * yrs, free: 0, ti: sf * ti, sf: sf }, m; for (m = 0; m < yrs * 12; m++) { var x = sf * r * Math.pow(1 + up, Math.floor(m / 12)) / 12; o.rent += x; if (m < fr) { o.free += x; } } o.total = o.rent - o.free + o.op; o.month = o.total / (yrs * 12); o.per = sf ? o.total / sf / yrs : 0; return o; }
    function go() {
      var y = Number(one('#t-years').value), a = cost('a', y), b = cost('b', y), top = Math.max(a.total, b.total, 1), rows = one('[data-o="rows"]', w), race = one('[data-o="race"]', w); put(w, 'years', y + (y === 1 ? ' year' : ' years')); race.innerHTML = ''; rows.innerHTML = '';
      [['a', a], ['b', b]].forEach(function (q) { var p = d.createElement('p'); p.innerHTML = '<span><i style="background:' + C[q[0]] + '"></i>Space ' + q[0].toUpperCase() + '</span><b>' + money(q[1].total) + '</b><u style="background:' + C[q[0]] + ';width:' + (q[1].total / top * 100) + '%"></u>'; race.append(p); });
      [['Base rent', a.rent, b.rent], ['Less the free rent', -a.free, -b.free], ['Operating costs', a.op, b.op], ['Average for a month', a.month, b.month], ['Average per SF, per year', a.per, b.per, 2], ['Improvement allowance', a.ti, b.ti]].forEach(function (q) { var t = d.createElement('tr'), f = function (x) { return q[3] ? '$' + x.toFixed(2) : money(x); }; t.innerHTML = '<th scope="row">' + q[0] + '</th><td>' + f(q[1]) + '</td><td>' + f(q[2]) + '</td>'; rows.append(t); });
      var df = Math.abs(a.total - b.total); put(w, 'say', !a.sf || !b.sf ? 'Add the size of both spaces.' : df < 1 ? 'The two spaces cost the same over the term.' : 'Space ' + (a.total < b.total ? 'A' : 'B') + ' costs ' + money(df) + ' less over ' + y + (y === 1 ? ' year.' : ' years.'));
    }
    all('input', w).forEach(tidy); w.addEventListener('input', go); go();
  });

  all('[data-tool="when"]').forEach(function (w) {
    var m = one('#wh-m'), y = one('#wh-y'), now = new Date(), N = 'January February March April May June July August September October November December'.split(' '), i, o; w.classList.add('on');
    for (i = 0; i < 12; i++) { o = d.createElement('option'); o.value = o.textContent = now.getFullYear() + i; y.append(o); } m.value = now.getMonth(); y.value = now.getFullYear() + 2;
    function name(k) { return N[(k % 12 + 12) % 12] + ' ' + Math.floor(k / 12); }
    function go() {
      var e = Number(y.value) * 12 + Number(m.value), t = now.getFullYear() * 12 + now.getMonth(), a = e - 12, b = e - 9, line = one('[data-o="line"]', w), s; line.innerHTML = '';
      if (e < t) { put(w, 'say', 'That month has passed. If you are still in the space, ask your attorney what your lease says about staying on.'); return; }
      put(w, 'say', a > t ? 'Start between ' + name(a) + ' and ' + name(b) + '.' : b >= t ? 'Start now. The 9-month mark is ' + name(b) + '.' : 'Start now. The lease ends ' + (e - t === 0 ? 'this month' : 'in ' + (e - t) + (e - t === 1 ? ' month' : ' months')) + ', so there is less time to compare.');
      s = Math.max(e - t, 1); var px = function (k) { return Math.max(0, Math.min(100, (k - t) / s * 100)); }, add = function (h) { line.insertAdjacentHTML('beforeend', h); };
      add('<u style="left:0;width:100%"></u>'); if (b >= t) { add('<u class="go" style="left:' + px(a) + '%;width:' + Math.max(1.5, px(b) - px(a)) + '%"></u><span class="up" style="' + (px(a) > 55 ? 'right:' + (100 - px(b)) + '%' : 'left:' + px(a) + '%') + '">Start to compare</span>'); } add('<span class="dn" style="left:0">Today</span><span class="dn" style="right:0">Lease ends, ' + name(e) + '</span>');
    }
    w.addEventListener('change', go); go();
  });
})();
