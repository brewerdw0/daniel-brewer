/* Little House Builder: SVG parts in a small world. Ground line is y = 0, x = 0 is the middle. */
(function () {
'use strict';
var K = window.Kids, $ = K.$, NS = 'http://www.w3.org/2000/svg';
var svg = $('#scene'), stage = svg.parentNode, house = $('#house');
var items = [], history_ = [], sel = 0, nextId = 1, night = false, view = {x: -200, y: -240, w: 400, h: 300}, drag = null, barH = 60;

var COLORS = [['cream', '#f4e6c8'], ['sunset amber', '#ffc070'], ['rust', '#b3431f'], ['rose', '#d9788c'], ['river blue', '#5b8fc7'], ['oak green', '#3f7a55'], ['plum', '#76599a'], ['night grey', '#4b5563']];
var line = ' stroke="#4a3527" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';
function shade(d, o) { return '<path d="' + d + '" fill="#000" opacity="' + (o || 0.12) + '" stroke="none"/>'; }
function r(x, y, w, h, fill, extra) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (extra || '') + '/>'; }
function c(x, y, rr, fill, extra) { return '<circle cx="' + x + '" cy="' + y + '" r="' + rr + '" fill="' + fill + '"' + (extra || '') + '/>'; }
function p(d, fill, extra) { return '<path d="' + d + '" fill="' + fill + '"' + (extra || '') + '/>'; }
function wall(w, h, col) {
  var s = r(-w / 2, -h, w, h, col, ' rx="2"'), y;
  for (y = -h + 11; y < -4; y += 11) s += p('M' + (-w / 2 + 2) + ' ' + y + 'H' + (w / 2 - 2), 'none', ' stroke="#000" opacity=".1"');
  return s + shade('M' + (w / 2 - 10) + ' ' + -h + 'h10v' + h + 'h-10z') + r(-w / 2 - 2, -5, w + 4, 6, '#a39484', ' rx="1.5"');
}
function pane(d, frame) { return '<path class="glass" d="' + d + '" fill="' + (night ? '#ffd36b' : '#a8d3ee') + '" stroke="' + frame + '" stroke-width="3.5"/>'; }
function halo(y, rr) { return '<circle class="lamp" cy="' + y + '" r="' + rr + '" fill="url(#lampg)" stroke="none" opacity="' + (night ? 1 : 0) + '" style="pointer-events:none"/>'; }
function ears(col) { return p('M-13-30-16-44-4-35zM13-30l3-14-12 9z', col); }
function face(y) { return c(-6, y, 2.2, '#241812', ' stroke="none"') + c(6, y, 2.2, '#241812', ' stroke="none"') + p('M-2.500 ' + (y + 5) + 'h5l-2.500 3z', '#8a4a52') + p('M0 ' + (y + 8) + 'q-3 4-6 1M0 ' + (y + 8) + 'q3 4 6 1', 'none'); }

/* kind, size box [w,h] measured up from the anchor, default colour, drawing */
var PARTS = {
  wall: {n: 'wide wall', w: 130, h: 78, col: 0, d: function (col) { return wall(130, 78, col); }},
  tallwall: {n: 'tall wall', w: 86, h: 118, col: 3, d: function (col) { return wall(86, 118, col); }},
  smallwall: {n: 'small wall', w: 72, h: 54, col: 4, d: function (col) { return wall(72, 54, col); }},
  gable: {n: 'pointed roof', w: 150, h: 54, col: 2, d: function (col) { return r(38, -46, 14, 30, '#a9654a') + r(35, -50, 20, 6, '#6d4232') + p('M-75 2 0-54 75 2z', col) + p('M-55-13H55M-37-26H37M-19-39H19', 'none', ' stroke="#000" opacity=".18"') + shade('M0-54 75 2H40z'); }},
  barn: {n: 'barn roof', w: 150, h: 56, col: 7, d: function (col) { return p('M-75 2-58-34 0-55 58-34 75 2z', col) + p('M-58-34H58', 'none', ' opacity=".4"') + c(0, -20, 10, '#f4e6c8') + p('M-10-20h20M0-30v20', 'none') + shade('M0-55 58-34 75 2H48L36-30z'); }},
  round: {n: 'round roof', w: 146, h: 52, col: 5, d: function (col) { return p('M-73 2Q-70-52 0-52T73 2z', col) + p('M-48-30Q0-52 48-30M-64-13Q0-34 64-13', 'none', ' stroke="#000" opacity=".18"') + c(0, -55, 4, '#ffc070'); }},
  door: {n: 'arched door', w: 30, h: 46, col: 5, d: function (col) { return p('M-15 0v-31a15 15 0 0 1 30 0V0z', col) + p('M0-45V0', 'none', ' opacity=".3"') + c(8, -20, 2.6, '#ffd36b') + r(-18, -2, 36, 4, '#a39484'); }},
  bigdoor: {n: 'square door', w: 30, h: 44, col: 2, d: function (col) { return r(-15, -44, 30, 44, col, ' rx="2"') + r(-10, -38, 20, 13, night ? '#ffd36b' : '#a8d3ee', ' class="glass"') + r(-10, -20, 20, 15, '#000', ' opacity=".12" stroke="none"') + c(9, -22, 2.6, '#ffd36b') + r(-18, -2, 36, 4, '#a39484'); }},
  window: {n: 'square window', w: 30, h: 30, col: 0, d: function (col) { return halo(-15, 34) + pane('M-14-28h28v26h-28z', col) + p('M0-28v26M-14-15h28', 'none', ' stroke="' + col + '" stroke-width="2.500"') + r(-18, -3, 36, 5, col); }},
  porthole: {n: 'round window', w: 30, h: 30, col: 1, d: function (col) { return halo(-15, 34) + pane('M-14-15a14 14 0 1 0 28 0a14 14 0 1 0-28 0', col) + p('M0-29v28M-14-15h28', 'none', ' stroke="' + col + '" stroke-width="2.500"'); }},
  arch: {n: 'arched window', w: 28, h: 36, col: 6, d: function (col) { return halo(-17, 36) + pane('M-13-2v-20a13 13 0 0 1 26 0v20z', col) + p('M0-35v33M-13-19h26', 'none', ' stroke="' + col + '" stroke-width="2.500"') + r(-17, -3, 34, 5, col); }},
  oak: {n: 'oak tree', w: 86, h: 96, col: 5, d: function (col) { return p('M-6 0q5-24-2-42l8 12 10-16q-6 24 0 46z', '#7a5233') + p('M-30-36q-20-6-10-26-2-22 22-22 12-16 30-4 26-2 24 22 16 18-4 30-10 14-28 4-18 10-34-4z', col) + c(-16, -68, 9, '#fff', ' opacity=".13" stroke="none"') + c(14, -74, 6, '#fff', ' opacity=".13" stroke="none"') + shade('M36-40q-18 10-30 0 22 0 30-22 8 12 0 22z', 0.15); }},
  cedar: {n: 'pine tree', w: 52, h: 98, col: 5, d: function (col) { return r(-5, -16, 10, 16, '#7a5233') + p('M0-98 18-66H10L25-40H15L30-13H-30L-15-40h-10l15-26h-8z', col) + shade('M0-98 18-66H10L25-40H15L30-13H4z'); }},
  bluebonnet: {n: 'bluebonnets', w: 40, h: 34, col: 4, d: function (col) { return [[-13, 22], [0, 32], [13, 24]].map(function (f) { var s = p('M' + f[0] + ' 0V' + -f[1], 'none', ' stroke="#4d7a3c" stroke-width="2.500"'), i; for (i = 0; i < 4; i++) s += c(f[0] - (i % 2 ? 3.5 : -3.5) * (1 - i / 6), -f[1] + 14 - i * 4.5, 4.4 - i * 0.5, col); return s + c(f[0], -f[1] - 3, 2.4, '#fff'); }).join('') + p('M-18 0q8-12 18 0 10-12 18 0z', '#5f8a4a'); }},
  sunflower: {n: 'sunflower', w: 30, h: 48, col: 1, d: function (col) { var s = p('M0 0V-32', 'none', ' stroke="#4d7a3c" stroke-width="3.500"') + p('M0-10q-14 0-16-10 14-2 16 10zM0-16q13 0 15-10-13-2-15 10z', '#5f8a4a'), i; for (i = 0; i < 10; i++) s += '<ellipse cx="0" cy="-46" rx="4.500" ry="8" fill="' + col + '" transform="rotate(' + i * 36 + ' 0 -36)"/>'; return s + c(0, -36, 8, '#7a4a26'); }},
  dog: {n: 'puppy', w: 40, h: 46, col: 1, d: function (col) { return p('M14-8q14-2 12-18 8 16-8 24z', col) + p('M-15 0q-2-24 15-24T15 0z', col) + p('M-8 0v-8m16 8v-8', 'none') + c(0, -28, 15, col) + p('M-13-38q-14 0-10 20 10-2 12-12zM13-38q14 0 10 20-10-2-12-12z', '#8a5a36') + '<ellipse cx="0" cy="-23" rx="8" ry="7" fill="#fbeed6"/>' + face(-31); }},
  cat: {n: 'kitten', w: 40, h: 46, col: 7, d: function (col) { return p('M12-4q20 2 14-24', 'none', ' stroke="' + col + '" stroke-width="6"') + p('M-13 0q-2-24 13-24T13 0z', col) + p('M-7 0v-7m14 7v-7', 'none') + ears(col) + c(0, -28, 14.5, col) + c(0, -23, 7, '#fff', ' opacity=".75" stroke="none"') + face(-31) + p('M-8-23h-11M-8-20l-10 3M8-23h11M8-20l10 3', 'none', ' stroke-width=".8"'); }},
  turtle: {n: 'turtle', w: 46, h: 28, col: 5, d: function (col) { return p('M-16-5h-6v5h9zM12 0h9v-5h-6z', '#9bc774') + c(21, -13, 8, '#9bc774') + c(23, -15, 1.8, '#241812') + p('M-22-5q2-23 20-23t20 23z', col) + p('M-10-20h16l6 8-6 7h-16l-6-7z', 'none', ' stroke="#d6e8a0"'); }},
  sun: {n: 'sun', w: 56, h: 56, col: 1, d: function (col) { var s = '', i; for (i = 0; i < 10; i++) s += '<path d="M-4-52 0-62 4-52z" fill="' + col + '" transform="rotate(' + i * 36 + ' 0 -28)"/>'; return s + c(0, -28, 20, '#ffd86b') + c(-7, -31, 2.4, '#5a3a1a', ' stroke="none"') + c(7, -31, 2.4, '#5a3a1a', ' stroke="none"') + p('M-8-22q8 8 16 0', 'none'); }},
  moon: {n: 'moon', w: 46, h: 50, col: 0, d: function (col) { return p('M6-50a25 25 0 1 0 17 40A21 21 0 0 1 6-50z', col) + p('M-12-28q4 3 8 0', 'none') + p('M-9-16q4 3 8 0', 'none'); }},
  cloud: {n: 'cloud', w: 74, h: 34, col: 0, d: function () { return p('M-28 0q-16-2-8-16 4-8 14-6 4-16 22-12 14 2 14 14 22-2 22 10-2 12-16 10z', '#fff'); }}
};
var ORDER = ['wall', 'gable', 'door', 'window', 'tallwall', 'barn', 'bigdoor', 'porthole', 'smallwall', 'round', 'arch', 'oak', 'cedar', 'dog', 'cat', 'turtle', 'bluebonnet', 'sunflower', 'sun', 'moon', 'cloud'];
function group(k) { return /wall/.test(k) ? 'wall' : /gable|barn|round/.test(k) ? 'roof' : /door/.test(k) ? 'door' : /window|porthole|arch/.test(k) ? 'window' : /oak|cedar/.test(k) ? 'tree' : /sun$|moon|cloud/.test(k) ? 'sky' : /dog|cat|turtle/.test(k) ? 'pet' : 'flower'; }
var LAYER = {sky: 0, tree: 1, wall: 2, roof: 3, door: 4, window: 5, flower: 6, pet: 7};

/* ---- scene background ---- */
function el(tag, attrs, parent) { var e = document.createElementNS(NS, tag); for (var a in attrs) e.setAttribute(a, attrs[a]); if (parent) parent.appendChild(e); return e; }
svg.innerHTML = '<defs><linearGradient id="dayg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b8fc7"/><stop offset=".62" stop-color="#b9d8ea"/><stop offset="1" stop-color="#ffe3bf"/></linearGradient><linearGradient id="nightg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070b14"/><stop offset=".65" stop-color="#1c2b4c"/><stop offset="1" stop-color="#5a4a6e"/></linearGradient><radialGradient id="lampg"><stop offset="0" stop-color="#ffd36b" stop-opacity=".75"/><stop offset="1" stop-color="#ffd36b" stop-opacity="0"/></radialGradient></defs><g id="bg"></g><g id="things"></g><g id="shade" class="fade" style="pointer-events:none"></g><g id="fx"></g>';
var bg = svg.querySelector('#bg'), things = svg.querySelector('#things'), shadeG = svg.querySelector('#shade'), fx = svg.querySelector('#fx');
function background() {
  var v = view, x0 = v.x, x1 = v.x + v.w, bottom = v.y + v.h, s = '', i, seed = 5;
  function rr() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  function hill(y, amp, col, step, ph) {
    var d = 'M' + x0 + ' ' + bottom + 'V' + y, x;
    for (x = x0; x < x1 + step; x += step) d += 'q' + step / 2 + ' ' + -amp * (0.5 + Math.abs(Math.sin(x / 90 + ph))) + ' ' + step + ' 0';
    return p(d + 'V' + bottom + 'z', col);
  }
  s += r(x0, v.y, v.w, v.h, 'url(#dayg)');
  s += r(x0, v.y, v.w, v.h, 'url(#nightg)', ' class="fade nsky" opacity="' + (night ? 1 : 0) + '"');
  s += '<g class="fade stars" fill="#fdf8ee" opacity="' + (night ? 1 : 0) + '">';
  for (i = 0; i < v.w * v.h / 2600; i++) s += c((x0 + rr() * v.w).toFixed(1), (v.y + rr() * (v.h - 90)).toFixed(1), (0.5 + rr() * 1.1).toFixed(2), '#fdf8ee');
  s += '</g>';
  var land = hill(-28, 34, '#8fae8b', 130, 1) + hill(-12, 22, '#6e9a68', 96, 3);
  for (i = x0 + 20; i < x1; i += 34 + rr() * 60) land += '<ellipse cx="' + i.toFixed(0) + '" cy="' + (-20 - rr() * 10).toFixed(0) + '" rx="' + (7 + rr() * 8).toFixed(0) + '" ry="7" fill="#57825a"/>';
  land += r(x0, -6, v.w, bottom + 6, '#5d8f4c') + p('M' + x0 + ' 26q' + v.w / 4 + ' -16 ' + v.w / 2 + ' 0t' + v.w / 2 + ' 0V' + bottom + 'H' + x0 + 'z', '#4f7f43');
  for (i = 0; i < v.w / 9; i++) { var gx = x0 + rr() * v.w, gy = 2 + rr() * (bottom - 6); land += p('M' + gx.toFixed(0) + ' ' + gy.toFixed(0) + 'l2-6 1 5 3-5-1 7', 'none', ' stroke="#8cbb6a" stroke-width="1.200"'); }
  bg.innerHTML = s + land;
  shadeG.innerHTML = r(x0, -44, v.w, bottom + 44, '#101a3a');
  shadeG.setAttribute('opacity', night ? 0.16 : 0);
}
function fit() {
  var w = stage.clientWidth, h = stage.clientHeight;
  if (!w || !h) return;
  var vw = 340, vh = 300, a = w / h;
  if (a > vw / vh) vw = vh * a; else vh = vw / a;
  /* keep enough ground under the pets that the round buttons do not cover them */
  var under = Math.max(52, vh * 0.17, 34 + 70 * vh / h);
  view = {x: -vw / 2, y: under - vh, w: vw, h: vh};
  barH = 72 * vh / h;
  svg.setAttribute('viewBox', view.x + ' ' + view.y + ' ' + view.w + ' ' + view.h);
  background(); items.forEach(clamp); render();
}
function clamp(it) {
  var P = PARTS[it.k], top = view.y + barH + P.h * it.s;
  it.x = Math.max(view.x + P.w * it.s / 2, Math.min(view.x + view.w - P.w * it.s / 2, it.x));
  it.y = Math.max(Math.min(top, 0), Math.min(view.y + view.h - 6, it.y));
}

/* ---- items ---- */
function markup(it) {
  var P = PARTS[it.k];
  return '<g class="anim"><g' + line + '>' + P.d(COLORS[it.col][1]) + '</g></g><rect class="halo" x="' + (-P.w / 2 - 5) + '" y="' + (-P.h - 7) + '" width="' + (P.w + 10) + '" height="' + (P.h + 12) + '" rx="8"/>';
}
function place(g, it) { g.setAttribute('transform', 'translate(' + it.x.toFixed(1) + ' ' + it.y.toFixed(1) + ') scale(' + it.s.toFixed(3) + ')'); }
function sorted() { return items.slice().sort(function (a, b) { return LAYER[group(a.k)] - LAYER[group(b.k)] || a.y - b.y; }); }
function node(it) { return things.querySelector('[data-id="' + it.id + '"]'); }
function render() {
  var focus = document.activeElement && document.activeElement.getAttribute && document.activeElement.getAttribute('data-id');
  things.textContent = '';
  sorted().forEach(function (it) {
    var g = el('g', {'class': 'item' + (it.id === sel ? ' sel' : ''), 'data-id': it.id, tabindex: 0, role: 'button', 'aria-label': PARTS[it.k].n + '. Arrow keys move it, Delete removes it.'}, things);
    g.innerHTML = markup(it); place(g, it);
  });
  if (focus) { var n = things.querySelector('[data-id="' + focus + '"]'); if (n) n.focus({preventScroll: true}); }
  $('#house-hint').hidden = items.length > 0;
  $('#undo').disabled = !history_.length;
}
function save(state) { history_.push(state || JSON.stringify(items)); if (history_.length > 60) history_.shift(); $('#undo').disabled = false; }
function animate(it, cls) { var n = node(it); if (!n) return; var a = n.firstChild; a.setAttribute('class', 'anim'); void a.getBBox(); a.setAttribute('class', 'anim ' + cls); }

function walls() { return items.filter(function (i) { return group(i.k) === 'wall'; }); }
function wallBox(w) { var P = PARTS[w.k]; return {l: w.x - P.w / 2, r: w.x + P.w / 2, t: w.y - P.h, b: w.y}; }
function inside(it, w, m) { var b = wallBox(w); return it.x > b.l - m && it.x < b.r + m && it.y > b.t - m && it.y - PARTS[it.k].h / 2 < b.b + m; }
function snapRoof(it, w) { it.x = w.x; it.y = w.y - PARTS[w.k].h; it.s = (PARTS[w.k].w + 20) / PARTS[it.k].w; }
function snap(it) {
  var g = group(it.k), P = PARTS[it.k], ws = walls();
  if (g === 'wall') { it.x = Math.round(it.x / 8) * 8; it.y = it.y > -48 ? 4 : Math.round(it.y / 8) * 8;
    ws.forEach(function (o) { if (o === it) return; var a = PARTS[o.k]; var gap = (a.w + P.w) / 2;
      if (Math.abs(Math.abs(it.x - o.x) - gap) < 16 && Math.abs(it.y - o.y) < 20) { it.x = o.x + (it.x > o.x ? gap : -gap); it.y = o.y; }
      if (Math.abs(it.x - o.x) < 30 && Math.abs(it.y - (o.y - a.h)) < 26) { it.x = o.x; it.y = o.y - a.h; } });
  } else if (g === 'roof') {
    var best = null, bd = 70;
    ws.forEach(function (w) { var d = Math.hypot(it.x - w.x, it.y - (w.y - PARTS[w.k].h)); if (d < bd) { bd = d; best = w; } });
    if (best) snapRoof(it, best); else it.s = 1;
  } else if (g === 'door' || g === 'window') {
    var on = ws.filter(function (w) { return inside(it, w, 14); })[0];
    if (on) { var b = wallBox(on);
      it.x = Math.max(b.l + P.w / 2 + 5, Math.min(b.r - P.w / 2 - 5, on.x + Math.round((it.x - on.x) / 8) * 8));
      it.y = g === 'door' ? on.y : Math.max(b.t + P.h + 6, Math.min(b.b - 8, b.b + Math.round((it.y - b.b) / 8) * 8)); }
  } else if (g === 'sky') { it.y = Math.min(it.y, -110); }
  else { it.y = Math.max(-4, Math.min(view.y + view.h - 10, it.y)); }
  clamp(it);
}
function spot(k) {
  var P = PARTS[k], g = group(k), ws = walls(), n = items.filter(function (i) { return group(i.k) === g; }).length;
  var it = {id: nextId++, k: k, x: 0, y: 4, s: 1, col: P.col}, i, w;
  var half = view.w / 2;
  if (g === 'wall') { var xs = [0, -104, 104, -52, 52]; it.x = xs[n % 5]; if (n) { var left = Math.min.apply(0, ws.map(function (o) { return o.x - PARTS[o.k].w / 2; }).concat([0])), right = Math.max.apply(0, ws.map(function (o) { return o.x + PARTS[o.k].w / 2; }).concat([0]));
      if (n % 2 && left - P.w >= -half) it.x = left - P.w / 2; else if (right + P.w <= half) it.x = right + P.w / 2; } }
  else if (g === 'roof') {
    w = ws.filter(function (w) { return !items.some(function (o) { return group(o.k) === 'roof' && Math.abs(o.x - w.x) < 5 && Math.abs(o.y - (w.y - PARTS[w.k].h)) < 5; }); })[0];
    if (w) snapRoof(it, w); else { it.x = (n % 3 - 1) * 90; it.y = -110; }
  } else if (g === 'door' || g === 'window') {
    var free = null;
    ws.some(function (w) {
      var b = wallBox(w), cand = g === 'door' ? [[w.x, w.y]] : [];
      if (g === 'door') cand.push([w.x - 34, w.y], [w.x + 34, w.y]);
      else [b.b - 30, b.b - 68].forEach(function (y) { [0.22, 0.78, 0.5].forEach(function (f) { cand.push([b.l + (b.r - b.l) * f, y]); }); });
      return cand.some(function (q) {
        if (q[0] < b.l + 14 || q[0] > b.r - 14 || q[1] - P.h < b.t + 4) return false;
        if (items.some(function (o) { var O = PARTS[o.k], og = group(o.k); return (og === 'door' || og === 'window') && Math.abs(o.x - q[0]) < (O.w + P.w) / 2 && q[1] > o.y - O.h && q[1] - P.h < o.y; })) return false;
        free = q; return true;
      });
    });
    if (free) { it.x = free[0]; it.y = free[1]; } else { it.x = (n % 5 - 2) * 40; it.y = g === 'door' ? 8 : -90; }
  } else if (g === 'tree') { it.x = (n % 2 ? 1 : -1) * (half - 46 - (n >> 1) * 30); it.y = -2; }
  else if (g === 'pet') { it.x = [52, -56, 100, -100, 14][n % 5]; it.y = 32; }
  else if (g === 'flower') { it.x = [-42, 40, -80, 80, -118, 118, -20, 20][n % 8]; it.y = 16 + (n % 3) * 5; }
  else { n = items.filter(function (o) { return o.k === k; }).length;
    i = k === 'cloud' ? [-0.08, 0.3, -0.38] : k === 'moon' ? [-0.66, 0.2, -0.3] : [0.66, -0.24, 0.3];
    it.x = half * i[n % 3]; it.y = view.y + barH + 4 + P.h + (k === 'cloud' ? 14 : 0) + (n > 2 ? 40 : 0); }
  clamp(it); return it;
}
function add(k) {
  if (items.length >= 70) return;
  save();
  var it = spot(k); items.push(it); sel = it.id; render(); animate(it, 'drop'); K.sfx.pop();
}
function hearts(it, ch) {
  var y = it.y - PARTS[it.k].h * it.s, i;
  for (i = 0; i < 3; i++) {
    var w = el('g', {transform: 'translate(' + (it.x + (i - 1) * 16) + ' ' + (y - i % 2 * 8) + ')'}, fx);
    var a = el('path', {'class': 'float', fill: ch, d: ch === '#e8627e' ? 'M0 5C-10-2-6-10 0-4 6-10 10-2 0 5z' : 'M0 0q8-8 12 0-8 8-12 0z'}, w);
    a.style.animationDelay = i * 0.12 + 's';
    setTimeout(w.remove.bind(w), 1800);
  }
}
function surprise(it) {
  var g = group(it.k);
  K.sfx.note(it.id);
  if (g === 'pet') { animate(it, 'jump'); hearts(it, '#e8627e'); }
  else if (g === 'sky') animate(it, it.k === 'cloud' ? 'wig' : 'spin');
  else if (g === 'tree') { animate(it, 'wig'); hearts(it, '#a6d06a'); }
  else if (g === 'window') { var gl = node(it).querySelector('.glass'); gl.setAttribute('fill', '#fff2a8'); setTimeout(function () { gl.setAttribute('fill', night ? '#ffd36b' : '#a8d3ee'); }, 700); animate(it, 'wig'); }
  else if (g === 'door') { animate(it, 'wig'); hearts(it, '#e8627e'); }
  else animate(it, 'wig');
}
function find(id) { return items.filter(function (i) { return i.id === id; })[0]; }
function select(id) { sel = id; Array.prototype.forEach.call(things.children, function (n) { n.classList.toggle('sel', +n.getAttribute('data-id') === id); }); }
function riders(it) {
  if (group(it.k) !== 'wall') return [];
  var P = PARTS[it.k];
  return items.filter(function (o) {
    var g = group(o.k);
    return ((g === 'door' || g === 'window') && inside(o, it, 2)) || (g === 'roof' && Math.abs(o.x - it.x) < 4 && Math.abs(o.y - (it.y - P.h)) < 4);
  });
}
function world(e) { var m = svg.getScreenCTM().inverse(); return {x: e.clientX * m.a + m.e, y: e.clientY * m.d + m.f}; }
svg.addEventListener('pointerdown', function (e) {
  var n = e.target.closest('.item');
  if (!n) { select(0); return; }
  if (drag) return;
  e.preventDefault();
  var it = find(+n.getAttribute('data-id')), q = world(e);
  select(it.id);
  drag = {it: it, id: e.pointerId, sx: q.x, sy: q.y, ox: it.x, oy: it.y, cx: e.clientX, cy: e.clientY, moved: false, before: JSON.stringify(items), mates: riders(it).map(function (m) { return {it: m, ox: m.x, oy: m.y}; })};
  try { svg.setPointerCapture(e.pointerId); } catch (x) {}
});
svg.addEventListener('pointermove', function (e) {
  if (!drag || e.pointerId !== drag.id) return;
  if (!drag.moved && Math.hypot(e.clientX - drag.cx, e.clientY - drag.cy) < 9) return;
  drag.moved = true;
  var q = world(e), it = drag.it;
  it.x = drag.ox + q.x - drag.sx; it.y = drag.oy + q.y - drag.sy; clamp(it); place(node(it), it);
  drag.mates.forEach(function (m) { m.it.x = m.ox + it.x - drag.ox; m.it.y = m.oy + it.y - drag.oy; place(node(m.it), m.it); });
});
function drop(e) {
  if (!drag || e.pointerId !== drag.id) return;
  var d = drag; drag = null;
  if (!d.moved) { surprise(d.it); return; }
  snap(d.it);
  d.mates.forEach(function (m) { m.it.x = m.ox + d.it.x - d.ox; m.it.y = m.oy + d.it.y - d.oy; });
  save(d.before); render(); animate(d.it, 'wig'); K.sfx.soft();
}
svg.addEventListener('pointerup', drop);
svg.addEventListener('pointercancel', drop);
svg.addEventListener('keydown', function (e) {
  var n = e.target.closest('.item'); if (!n) return;
  var it = find(+n.getAttribute('data-id'));
  var mv = {ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8]}[e.key];
  if (mv) { e.preventDefault(); save(); var mates = riders(it); it.x += mv[0]; it.y += mv[1]; clamp(it); mates.forEach(function (m) { m.x += mv[0]; m.y += mv[1]; }); sel = it.id; render(); }
  else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); save(); items.splice(items.indexOf(it), 1); render(); }
  else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(it.id); surprise(it); }
});
svg.addEventListener('focusin', function (e) { var n = e.target.closest('.item'); if (n) select(+n.getAttribute('data-id')); });

/* ---- panel and tools ---- */
ORDER.forEach(function (k) {
  var P = PARTS[k], b = document.createElement('button'), side = Math.max(P.w, P.h) + 10;
  b.type = 'button'; b.dataset.part = k; b.setAttribute('aria-label', 'Add ' + P.n);
  var art = P.d(COLORS[P.col][1]).replace(/<circle class="lamp"[^>]*\/>/, '').replace(/#fff"/g, k === 'cloud' ? '#bcd6ea"' : '#fff"');
  b.innerHTML = '<svg viewBox="' + -side / 2 + ' ' + (-P.h / 2 - side / 2) + ' ' + side + ' ' + side + '" aria-hidden="true"><g' + line + '>' + art + '</g></svg>';
  b.addEventListener('click', function () { add(k); });
  $('#tray').appendChild(b);
});
COLORS.forEach(function (col, i) {
  var b = document.createElement('button');
  b.type = 'button'; b.setAttribute('aria-label', 'Paint ' + col[0]); b.innerHTML = '<i style="background:' + col[1] + '"></i>';
  b.addEventListener('click', function () {
    var it = find(sel);
    if (!it) { var ws = walls(); it = ws[ws.length - 1] || items[items.length - 1]; }
    if (!it) return;
    save(); it.col = i; sel = it.id; render(); animate(it, 'wig'); K.sfx.note(i);
  });
  $('#colors').appendChild(b);
});
function icon(d) { return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#f6f1e7" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; }
var sunI = icon('<circle cx="12" cy="12" r="4.500"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400m10.6 10.6 1.400 1.400m0-13.400-1.400 1.400M6.700 17.3l-1.400 1.400"/>');
var moonI = icon('<path d="M19 14.500A8 8 0 0 1 9.500 5a8 8 0 1 0 9.5 9.500z"/>');
$('#undo').innerHTML = icon('<path d="M8.500 6 4 10.500 8.500 15M4.500 10.500H14a5.500 5.500 0 0 1 0 11h-3"/>'); $('#undo').setAttribute('aria-label', 'Undo');
$('#over').innerHTML = icon('<path d="M20 12a8 8 0 1 1-2.500-5.800M20 3v4.500h-4.500"/>'); $('#over').setAttribute('aria-label', 'Start over');
function setNight(v) {
  night = v; house.classList.toggle('night', v);
  var b = $('#night'); b.innerHTML = v ? sunI : moonI; b.setAttribute('aria-pressed', v); b.setAttribute('aria-label', 'Night time');
  var sky = bg.querySelector('.nsky'); if (sky) { sky.setAttribute('opacity', v ? 1 : 0); bg.querySelector('.stars').setAttribute('opacity', v ? 1 : 0); }
  shadeG.setAttribute('opacity', v ? 0.16 : 0);
  things.querySelectorAll('.glass').forEach(function (g) { g.setAttribute('fill', v ? '#ffd36b' : '#a8d3ee'); });
  things.querySelectorAll('.lamp').forEach(function (g) { g.setAttribute('opacity', v ? 1 : 0); });
}
$('#night').addEventListener('click', function () { setNight(!night); K.sfx.match(); });
$('#undo').addEventListener('click', function () { if (!history_.length) return; items = JSON.parse(history_.pop()); sel = 0; render(); K.sfx.soft(); });
var ask = $('#ask');
function closeAsk() { ask.hidden = true; $('#over').focus({preventScroll: true}); }
$('#over').addEventListener('click', function () { if (!items.length) return; ask.hidden = false; $('#keep').focus(); });
$('#keep').addEventListener('click', closeAsk);
$('#clear').addEventListener('click', function () { save(); items = []; sel = 0; render(); closeAsk(); K.sfx.soft(); });
ask.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeAsk();
  if (e.key === 'Tab') { e.preventDefault(); (document.activeElement === $('#keep') ? $('#clear') : $('#keep')).focus(); }
});
setNight(false);
if (window.ResizeObserver) new ResizeObserver(function () { if (!house.hidden) fit(); }).observe(stage);
else window.addEventListener('resize', function () { if (!house.hidden) fit(); });
/* The picture stays while the page is open, so a child can hop between games. Nothing is saved. */
K.register('house', {open: fit, close: function () { drag = null; ask.hidden = true; fx.textContent = ''; }});
})();
