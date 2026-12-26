/* Kids' corner: shell, sound and Hill Country Pairs. Nothing is stored and nothing is sent. */
(function () {
'use strict';
var $ = function (s) { return document.querySelector(s); };
var games = {}, current = 'home';
var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
var K = window.Kids = {
  $: $,
  calm: function () { return mq.matches; },
  dpr: function () { return Math.min(window.devicePixelRatio || 1, 2.5); },
  register: function (name, api) { games[name] = api; }
};

/* sound: off until the toggle is pressed */
var ac = null, on = false;
function tone(f, at, dur, vol, type, to) {
  if (!on || !ac || document.hidden) return;
  var t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain();
  o.type = type || 'sine';
  o.frequency.setValueAtTime(f, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol || 0.08, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + dur + 0.05);
}
var scale = [523, 587, 659, 784, 880, 1047];
K.sfx = {
  pop: function () { tone(300, 0, 0.12, 0.09, 'sine', 620); },
  note: function (i) { tone(scale[i % scale.length], 0, 0.35, 0.07, 'triangle'); },
  soft: function () { tone(260, 0, 0.18, 0.05, 'sine', 220); },
  match: function () { tone(659, 0, 0.3, 0.07, 'triangle'); tone(988, 0.1, 0.45, 0.06, 'triangle'); },
  party: function () { [523, 659, 784, 1047, 784, 1047].forEach(function (f, i) { tone(f, i * 0.11, 0.5, 0.06, 'triangle'); }); }
};
$('#sound').addEventListener('click', function () {
  on = !on;
  this.setAttribute('aria-pressed', on);
  var AC = window.AudioContext || window.webkitAudioContext;
  if (on && !ac && AC) ac = new AC();
  if (ac) { if (on) { ac.resume(); K.sfx.match(); } else ac.suspend(); }
});

/* views */
function show(name) {
  if (name === current) return;
  if (games[current]) games[current].close();
  $('#' + current).hidden = true;
  current = name;
  $('#' + name).hidden = false;
  document.body.dataset.view = name;
  $('#back').hidden = name === 'home';
  if (games[name]) games[name].open();
}
function fullscreen() {
  var el = document.documentElement, f = el.requestFullscreen || el.webkitRequestFullscreen;
  if (!f || document.fullscreenElement || document.webkitFullscreenElement) return;
  try { var p = f.call(el); if (p && p.catch) p.catch(function () {}); } catch (e) {}
}
document.querySelectorAll('.tile').forEach(function (b) {
  b.addEventListener('click', function () { fullscreen(); K.sfx.pop(); show(b.dataset.game); });
});
$('#back').addEventListener('click', function () {
  var from = current;
  show('home');
  $('.tile[data-game="' + from + '"]').focus({preventScroll: true});
});

/* One back swipe returns to the start screen. The guard is only re-armed by a real tap or key press,
   so a second back in a row always leaves. */
function arm(e) {
  if (e.type === 'keydown' && (e.altKey || e.metaKey || e.ctrlKey || e.key === 'BrowserBack')) return;
  if (!(history.state && history.state.kids)) history.pushState({kids: 1}, '');
}
document.addEventListener('click', arm, true);
document.addEventListener('keydown', arm, true);
window.addEventListener('popstate', function () { if (!(history.state && history.state.kids)) show('home'); });

/* hold three seconds to leave */
var leave = $('#leave'), timer = 0;
function start() { if (timer) return; leave.classList.add('holding'); timer = setTimeout(function () { location.replace('../'); }, 3000); }
function stop() { clearTimeout(timer); timer = 0; leave.classList.remove('holding'); }
leave.addEventListener('pointerdown', function (e) { if (e.button === 0) start(); });
['pointerup', 'pointercancel', 'pointerleave', 'blur'].forEach(function (n) { leave.addEventListener(n, stop); });
leave.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (!e.repeat) start(); } });
leave.addEventListener('keyup', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); stop(); } });

/* no accidental zoom, menus, selection or dragging */
['contextmenu', 'selectstart', 'dragstart', 'gesturestart', 'gesturechange', 'dblclick'].forEach(function (n) {
  document.addEventListener(n, function (e) { e.preventDefault(); }, {passive: false});
});
document.addEventListener('wheel', function (e) { if (e.ctrlKey) e.preventDefault(); }, {passive: false});
document.addEventListener('touchmove', function (e) { if (e.touches.length > 1) e.preventDefault(); }, {passive: false});

document.addEventListener('visibilitychange', function () {
  stop();
  if (ac) { if (document.hidden) ac.suspend(); else if (on) ac.resume(); }
  var g = games[current];
  if (g && g.pause) g.pause(document.hidden);
});

/* ---------- start screen pictures ---------- */
function batPath(x, y, s, c) {
  return '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="' + c + '" d="M0-5 3-11 5-4Q12-8 18-14Q34-18 48-6Q38-7 36 3Q30-3 24 5Q18 0 13 9Q8 4 0 11Q-8 4-13 9Q-18 0-24 5Q-30-3-36 3Q-38-7-48-6Q-34-18-18-14Q-12-8-5-4L-3-11Z"/>';
}
K.batPath = batPath;
function scenery(id, extra, a, b, c) {
  return '<svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + a + '"/><stop offset=".6" stop-color="' + b + '"/><stop offset="1" stop-color="' + c + '"/></linearGradient></defs><rect x="-100" y="0" width="400" height="200" fill="url(#' + id + ')"/>' + extra + '</svg>';
}
var tileArt = {
  bat: scenery('tb', '<circle cx="118" cy="118" r="24" fill="#ffe2b0"/><path fill="#2b1c38" d="M-100 140V122h20v-12h16v20h24v-30h14v34h30V98h6l8-10 8 10h4v40h14v-20q10-14 20 0v14h12V84h12l4-8 6 8v54h10v-30h18v22h26v-16h20v32h24v-24h30v34H-100Z"/><rect x="-100" y="146" width="400" height="28" fill="#c4a290"/><path d="M-97 174v-8q0-14 22-14t22 14v8z" fill="#4a3f6e"/><path d="M-47 174v-8q0-14 22-14t22 14v8z" fill="#4a3f6e"/><path d="M3 174v-8q0-14 22-14t22 14v8z" fill="#4a3f6e"/><path d="M53 174v-8q0-14 22-14t22 14v8z" fill="#4a3f6e"/><path d="M103 174v-8q0-14 22-14t22 14v8z" fill="#4a3f6e"/><path d="M153 174v-8q0-14 22-14t22 14v8z" fill="#4a3f6e"/><path d="M203 174v-8q0-14 22-14t22 14v8z" fill="#4a3f6e"/><path d="M253 174v-8q0-14 22-14t22 14v8z" fill="#4a3f6e"/><rect x="-100" y="145" width="400" height="4" fill="#e3c9b0"/><rect x="-100" y="173" width="400" height="27" fill="#2f2f58"/><path d="M20 180h34m40 6h46m-106 8h28m96-12h30M-40 188h30m250 4h36" stroke="#ffc98a" stroke-width="1.500" opacity=".55" stroke-linecap="round"/>' + batPath(84, 82, 0.9, '#1a1024') + batPath(150, 72, 0.5, '#1a1024') + batPath(40, 74, 0.4, '#1a1024') + '<g fill="#fff3b8"><circle cx="126" cy="78" r="3"/><circle cx="62" cy="96" r="2.500"/><circle cx="156" cy="60" r="2"/></g>', '#2c3566', '#a4527a', '#ffb377'),
  pairs: scenery('tp', '<g transform="translate(100 100) scale(.8) translate(-100 -100)"><g transform="translate(62 104) rotate(-11)"><rect x="-33" y="-46" width="66" height="92" rx="10" fill="#24466b" stroke="#f6f1e7" stroke-width="4"/><circle r="19" fill="#ffc98a"/>' + batPath(0, 1, 0.33, '#24466b') + '</g><g transform="translate(132 100) rotate(9)"><rect x="-35" y="-48" width="70" height="96" rx="10" fill="#fffaf0" stroke="#ffc98a" stroke-width="4"/><g transform="translate(-30 -30) scale(.6)" id="tile-card"></g></g></g>', '#2f5a63', '#3f5a4a', '#20342c'),
  house: scenery('th', '<circle cx="164" cy="76" r="12" fill="#ffe2a0"/><path d="M-100 150q70-34 140-6t130-8 140 6v60h-410z" fill="#5f8a5a"/><path d="M-100 166q100-18 200 0t210-4v40h-410z" fill="#47704a"/><g transform="translate(100 142) scale(.74) translate(-100 -162)"><rect x="58" y="96" width="84" height="66" rx="3" fill="#f2e3c6"/><path d="M48 100 100 58l52 42z" fill="#b3431f"/><rect x="90" y="126" width="22" height="36" rx="11" fill="#3f5a4a"/><g fill="#ffd27a" stroke="#7a5a3a" stroke-width="2.500"><rect x="67" y="112" width="17" height="17"/><rect x="118" y="112" width="17" height="17"/></g><g fill="#2f5940"><circle cx="30" cy="124" r="21"/><circle cx="46" cy="136" r="14"/></g><rect x="27" y="136" width="6" height="30" fill="#6b4a30"/></g>', '#5b8fc7', '#a9cbe3', '#ffe0bd')
};
document.querySelectorAll('[data-art]').forEach(function (el) { el.innerHTML = tileArt[el.dataset.art]; });

/* ---------- Hill Country Pairs ---------- */
var ink = ' stroke="#3a2a22" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
function eye(x, y, r) { r = r || 3; return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#241812" stroke="none"/><circle cx="' + (x + r * 0.35) + '" cy="' + (y - r * 0.35) + '" r="' + r * 0.32 + '" fill="#fff" stroke="none"/>'; }
function ground(c) { return '<ellipse cx="50" cy="86" rx="40" ry="6" fill="' + (c || '#cbbd9c') + '" stroke="none"/>'; }
var art = [
['armadillo', ground() + '<path d="M70 66q18 2 24 16-14-2-27-7z" fill="#a9968a"/><path d="M20 70Q18 36 48 34t32 36q-30 10-60 0z" fill="#b9a596"/><path d="M36 38q-7 18-3 36M48 34q-4 20 0 41M60 37q3 18 4 36" fill="none"/><path d="M26 73v10h9v-8M62 76v8h9v-10" fill="#a9968a"/><path d="M27 54Q14 52 6 72q-1 6 6 5 10-4 22-6 4-10-7-17z" fill="#cdb9a8"/><path d="M22 54q-6-18 3-22 8 6 5 22zM30 55q1-17 11-18 3 9-6 21z" fill="#d9a9a0"/>' + eye(20, 63)],
['bat', '<circle cx="50" cy="48" r="36" fill="#f6c98d" stroke="none"/><path d="M38 46Q24 22 4 36q10 2 9 14 8-6 14 5 6-6 14 6zM62 46q14-24 34-10-10 2-9 14-8-6-14 5-6-6-14 6z" fill="#6b4f7e"/><path d="m38 34-3-18 13 10h4l13-10-3 18q8 8 6 20-3 18-18 18t-18-18q-2-12 6-20z" fill="#7d5f91"/><ellipse cx="50" cy="60" rx="10" ry="9" fill="#a98bbb" stroke="none"/>' + eye(43, 45, 4) + eye(57, 45, 4) + '<path d="M45 55q5 5 10 0" fill="none"/><path d="m47 57 1.500 3 1.500-2.500M50 57.500l1.500 2.500 1.500-3" fill="#fff" stroke-width="1"/>'],
['longhorn', '<path d="M34 40Q14 44 4 20q14 14 32 10zM66 40q20 4 30-20-14 14-32 10z" fill="#f3e2bd"/><path d="M33 44q-16-4-20 8 12 6 23 1zM67 44q16-4 20 8-12 6-23 1z" fill="#a8572f"/><path d="M32 38q4-14 18-14t18 14q2 22-6 36-4 14-12 14t-12-14q-8-14-6-36z" fill="#b8633a"/><path d="M50 27q7 12 0 30-7-18 0-30z" fill="#fbf0d8" stroke="none"/><ellipse cx="50" cy="75" rx="15" ry="12" fill="#f0cfae"/><ellipse cx="44" cy="75" rx="2.500" ry="3.500" fill="#6b3b28" stroke="none"/><ellipse cx="56" cy="75" rx="2.500" ry="3.500" fill="#6b3b28" stroke="none"/>' + eye(40, 49, 3.500) + eye(60, 49, 3.500)],
['bluebonnet', ground('#9fb37c') + '<path d="M50 86V30" fill="none" stroke="#4d6b38" stroke-width="4"/><path d="M50 82Q30 82 18 68q20-4 32 14zM50 82q20 0 32-14-20-4-32 14zM50 84Q34 70 30 56q18 6 20 28z" fill="#6f8f4e"/>' + [[41,66],[59,66],[50,62],[39,55],[61,55],[50,51],[42,44],[58,44],[50,39],[45,31],[55,31],[50,24]].map(function (p, i) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="7" ry="6" fill="' + (i % 3 ? '#4a63c4' : '#5b7ad8') + '"/><circle cx="' + p[0] + '" cy="' + (p[1] + 1) + '" r="2" fill="#fff" stroke="none"/>'; }).join('') + '<path d="M45 20q0-12 5-14 5 2 5 14-5 4-10 0z" fill="#f8f4ff"/>'],
['prickly pear', ground() + '<g fill="#6f9a58"><ellipse cx="50" cy="66" rx="17" ry="21"/><ellipse cx="30" cy="42" rx="13" ry="18" transform="rotate(-28 30 42)"/><ellipse cx="69" cy="40" rx="14" ry="19" transform="rotate(25 69 40)"/></g><g fill="#c23f6e"><ellipse cx="22" cy="24" rx="5" ry="7" transform="rotate(-28 22 24)"/><ellipse cx="70" cy="19" rx="5" ry="7"/><ellipse cx="83" cy="28" rx="5" ry="7" transform="rotate(40 83 28)"/></g><path d="m70 6 3 6 6-2-3 7H64l-3-7 6 2z" fill="#ffd04d"/><path d="m43 58 3 2m10-4-3 3m-9 14 3-2m10 4-2-3M26 36l3 2m4 10-3-2m38-14-2 3m6 9-3-1" fill="none" stroke="#fdf6d8"/>'],
['turtle', ground('#a9c3cf') + '<path d="M22 70 12 82h12l8-9M66 73l8 9h11l-8-13M20 66l-12 2 14-9" fill="#8fbb6a"/><path d="M68 62q4-22 18-20 14 4 8 18-6 12-24 12z" fill="#9bc774"/><path d="M14 68q4-40 32-40t32 40q-32 14-64 0z" fill="#4f7d4a"/><path d="M36 42h20l9 13-9 12H36l-9-12zM36 42l-6-9m26 9 6-9M27 55H16m49 0h11M36 67l-3 8m23-8 3 8" fill="none" stroke="#c6dc8f"/>' + eye(84, 52) + '<path d="M82 62q6 3 10-2" fill="none"/>'],
['cowboy boot', ground() + '<path d="M34 14q11 8 22 0t10 2l-3 42q4 9 18 12 12 3 11 13H54l-3-7q-8 2-12 7H27l5-16q-2-30 0-52z" fill="#a85a32"/><path d="M27 83h12v6H28zM54 83h38l-1 4H55z" fill="#4a2e20"/><path d="M39 25q10 10 20 0M39 36q10 12 20 0m-10-4v30" fill="none" stroke="#ffd58f"/><path d="m49 40 3 6 6 1-4.500 4 1 6-5.500-3-5.500 3 1-6-4.500-4 6-1z" fill="#ffc98a"/><path d="M34 69q12 2 20 12" fill="none" stroke="#ffd58f"/>'],
['guitar', '<g transform="rotate(38 50 50)"><rect x="46" y="4" width="8" height="46" fill="#7a4a2c"/><rect x="43" y="0" width="14" height="13" rx="3" fill="#5a3520"/><path d="M50 40c-14 0-18 9-15 17 1 5-9 9-9 21 0 14 11 20 24 20s24-6 24-20c0-12-10-16-9-21 3-8-1-17-15-17z" fill="#e0933f"/><circle cx="50" cy="63" r="8.500" fill="#4a2a18" stroke="#ffe0a8" stroke-width="3"/><rect x="41" y="81" width="18" height="5" rx="2" fill="#4a2a18"/><path d="M48 12v70M52 12v70" stroke="#fff6e0" stroke-width=".9"/></g>'],
['owl', '<path d="M8 82q40 8 84-2" fill="none" stroke="#7a5233" stroke-width="7"/><path d="M24 40 22 12l17 12q11-6 22 0l17-12-2 28q8 16 0 30-9 14-26 14t-26-14q-8-14 0-30z" fill="#9a6b45"/><ellipse cx="50" cy="66" rx="17" ry="15" fill="#ecd6b0" stroke="none"/><path d="M25 48q-8 18 8 30 4-18-8-30zM75 48q8 18-8 30-4-18 8-30z" fill="#7d5335"/><circle cx="39" cy="42" r="12" fill="#fff4dc"/><circle cx="61" cy="42" r="12" fill="#fff4dc"/>' + eye(40, 43, 6) + eye(60, 43, 6) + '<path d="m45 51 5 9 5-9z" fill="#f0a23c"/><path d="m42 64 3 3 3-3m4 0 3 3 3-3m-11 7 3 3 3-3M40 81v6m5-5v6m10-6v6m5-7v6" fill="none"/>'],
['sunflower', '<path d="M50 56v38" fill="none" stroke="#4d6b38" stroke-width="5"/><path d="M50 82q-20 4-28-12 20-6 28 12zM50 76q20 2 26-14-20-4-26 14z" fill="#6f8f4e"/>' + Array.apply(0, Array(14)).map(function (_, i) { return '<ellipse cx="50" cy="18" rx="7" ry="15" fill="' + (i % 2 ? '#ffc72e' : '#ffda4f') + '" transform="rotate(' + i * 360 / 14 + ' 50 40)"/>'; }).join('') + '<circle cx="50" cy="40" r="17" fill="#7a4a26"/>' + eye(44, 37) + eye(56, 37) + '<path d="M43 45q7 7 14 0" fill="none"/>']
];
function face(i) { return '<svg viewBox="-4 -4 108 108" aria-hidden="true"><g' + ink + '>' + art[i][1] + '</g></svg>'; }
var tc = $('#tile-card'); if (tc) tc.innerHTML = '<g' + ink + '>' + art[0][1] + '</g>';
var backSvg = '<svg viewBox="0 0 60 80" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M6 1 8 6 6 11 4 6z" fill="#5b8fc7" opacity=".45"/></pattern></defs><rect width="60" height="80" fill="#24466b"/><rect width="60" height="80" fill="url(#dots)"/><rect x="5" y="5" width="50" height="70" rx="7" fill="none" stroke="#ffc98a" stroke-width="1.200"/><circle cx="30" cy="40" r="17" fill="#ffc98a"/>' + batPath(30, 41, 0.3, '#24466b') + '</svg>';

var board = $('#board'), done = $('#done'), say = $('#pairs-say');
var size = 3, open = [], found = 0, waits = [], cards = [];
function later(f, ms) { waits.push(setTimeout(f, ms)); }
function clearWaits() { waits.forEach(clearTimeout); waits = []; }
function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.random() * (i + 1) | 0, t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function label(c) { c.el.setAttribute('aria-label', 'Card ' + (c.n + 1) + ', ' + (c.el.classList.contains('up') ? art[c.a][0] + (c.done ? ', found' : '') : 'face down')); }
function deal() {
  clearWaits(); open = []; found = 0; done.hidden = true;
  document.querySelectorAll('.petal').forEach(function (p) { p.remove(); });
  var pick = shuffle(art.map(function (_, i) { return i; })).slice(0, size);
  board.textContent = '';
  cards = shuffle(pick.concat(pick)).map(function (a, n) {
    var el = document.createElement('button'), c = {a: a, n: n, el: el};
    el.type = 'button'; el.className = 'card'; el.style.setProperty('--i', n);
    el.innerHTML = '<span class="flip"><span class="face back">' + backSvg + '</span><span class="face front">' + face(a) + '</span></span>';
    el.addEventListener('click', function () { turn(c); });
    el.addEventListener('animationend', function (e) { if (e.target === el && e.animationName === 'deal') el.style.animation = 'none'; });
    board.appendChild(el); label(c);
    return c;
  });
  fit();
}
function turn(c) {
  if (c.done || open.indexOf(c) > -1) return;
  if (open.length === 2) hideOpen();
  c.el.classList.add('up'); label(c); open.push(c); K.sfx.note(c.a);
  say.textContent = art[c.a][0];
  if (open.length < 2) return;
  var x = open[0], y = open[1];
  if (x.a === y.a) {
    x.done = y.done = true; found++; open = [];
    later(function () {
      [x, y].forEach(function (k) { k.el.style.animation = ''; k.el.classList.add('match'); label(k); });
      K.sfx.match(); say.textContent = 'Two ' + art[x.a][0] + ' cards. They match.';
    }, 420);
    if (found === size) later(win, 1300);
  } else later(hideOpen, 1300);
}
function hideOpen() {
  open.forEach(function (c) { if (!c.done) { c.el.classList.remove('up'); label(c); } });
  open = [];
}
function win() {
  done.hidden = false; say.textContent = 'You found them all!'; K.sfx.party(); $('#again').focus({preventScroll: true});
  if (K.calm()) return;
  var colors = ['#4a63c4', '#ffc98a', '#ffda4f', '#c23f6e', '#f6f1e7'];
  for (var i = 0; i < 36; i++) {
    var p = document.createElement('i');
    p.className = 'petal';
    p.style.cssText = 'left:' + Math.random() * 100 + '%;background:' + colors[i % 5] + ';--dx:' + (Math.random() * 120 - 60) + 'px;animation-duration:' + (2.4 + Math.random() * 2) + 's;animation-delay:' + Math.random() * 1.2 + 's';
    p.addEventListener('animationend', function () { this.remove(); });
    $('#pairs').appendChild(p);
  }
}
function fit() {
  var w = board.parentNode.clientWidth, h = board.parentNode.clientHeight, n = size * 2, best = 0, cols = 3;
  if (!w || !h) return;
  var gap = w < 500 || h < 420 ? 8 : 14, pad = 6;
  for (var c = 2; c <= n; c++) {
    var r = Math.ceil(n / c), cw = Math.min((w - pad - gap * (c - 1)) / c, (h - pad - gap * (r - 1)) / r * 0.75);
    if (n % c) cw *= 0.93;
    if (cw > best) { best = cw; cols = c; }
  }
  best = Math.floor(Math.min(best, 250));
  board.style.cssText = '--cols:' + cols + ';--w:' + best + 'px;--h:' + Math.floor(best / 0.75) + 'px;--gap:' + gap + 'px';
}
document.querySelectorAll('.sizes button').forEach(function (b) {
  b.addEventListener('click', function () {
    size = +b.dataset.n;
    document.querySelectorAll('.sizes button').forEach(function (o) { o.setAttribute('aria-pressed', o === b); });
    K.sfx.pop(); deal();
  });
});
$('#again').addEventListener('click', function () { K.sfx.pop(); deal(); cards[0].el.focus({preventScroll: true}); });
window.addEventListener('resize', function () { if (current === 'pairs') fit(); });
K.register('pairs', {open: deal, close: clearWaits});
})();
