/* The things people bring to the park, with real surfaces. Every surface comes from one stacked picture, items.webp (24 squares made in Google Flow, Dec 2026). */
import * as THREE from "three";
import { Bag } from "./life.js";
const PI = Math.PI, W1 = [1, 1, 1], STEEL = [.3, .31, .32], DARK = [.03, .03, .035], BLACK = [.02, .02, .022];
/* the order of the squares in items.webp */
export const LAYER = { shell: 0, filling: 1, bun: 2, sausage: 3, melon: 4, rind: 5, blanket: 6 /* to 9 */, towel: 10 /* and 11 */, wood: 12, cooler: 13, lid: 14, kite: 15 /* to 18 */, plate: 19, disc: 20, hull: 21, bone: 22, soil: 23 };
export const LAYERS = 24;
/* how a surface takes color: TINT times the owner's color, REDYE keeps the white print and dyes the rest, PICK4 and PICK2 choose one of the next squares per owner. Add .1 to .9 for shine */
const TINT = 0, REDYE = 1, PICK4 = 2, PICK2 = 3, L = LAYER;
const hash = i => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); };
/* a sheet of cloth lying on the ground: soft folds, edges that drop into the grass */
function sheet(w, d, nx, nz, top, fold, sd) {
  const g = new THREE.PlaneGeometry(w, d, nx, nz).rotateX(-PI / 2), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { let x = p.getX(i), z = p.getZ(i); const ex = 1 - Math.abs(x) / (w / 2), ez = 1 - Math.abs(z) / (d / 2), e = Math.min(ex * w, ez * d) / .10, k = Math.max(0, Math.min(1, e));
    const f = Math.sin(x * 5.1 + z * 2.3 + sd) * Math.sin(z * 4.3 - x * 1.7 + sd * 2) + .5 * Math.sin(x * 11 - z * 7 + sd); p.setY(i, top * Math.sqrt(k) + f * fold * k - .012);
    p.setX(i, x + .018 * Math.sin(z * 9 + sd) * (1 - Math.min(1, ex * 4))); p.setZ(i, z + .018 * Math.sin(x * 8 + sd) * (1 - Math.min(1, ez * 4))); }
  g.computeVertexNormals(); return g;
}
/* a box with soft molded edges */
function soft(w, h, d, r) {
  const g = new THREE.BoxGeometry(2, 2, 2, 6, 6, 6), p = g.attributes.position, n = g.attributes.normal, S = [w / 2, h / 2, d / 2], v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { const q = [p.getX(i), p.getY(i), p.getZ(i)].map((u, k) => { const a = Math.abs(u), rr = r / S[k], m = a < .1 ? 0 : a < .5 ? 1 - rr : a < .9 ? 1 - rr * .32 : 1; return Math.sign(u) * m * S[k]; }), c = q.map((u, k) => Math.max(-S[k] + r, Math.min(S[k] - r, u))); v.set(q[0] - c[0], q[1] - c[1], q[2] - c[2]).normalize(); n.setXYZ(i, v.x, v.y, v.z); p.setXYZ(i, c[0] + v.x * r, c[1] + v.y * r, c[2] + v.z * r); }
  return g;
}
const slat = (b, x, y, z, w, h, d, k, rx = 0) => b.tx(L.wood, (X, Y, Z, NX) => [Math.abs(NX) > .7 ? (Z - z) * 2 + k * .37 : (X - x) / 1.7 + .5 + k * .43, k * .19 + (Y - y + Z - z) * 1.3], TINT).box(x, y, z, w, h, d, W1, 0, rx).tx();
const tube = (P, r, n, s) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map(p => new THREE.Vector3(...p))), n, r, s);
/* a sheet between two edges, given as rows of points */
function skin(rows) { const v = [], ix = [], n = rows[0].length; rows.forEach(r => r.forEach(p => v.push(...p))); for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < n - 1; j++) { const a = i * n + j; ix.push(a, a + n, a + 1, a + 1, a + n, a + n + 1); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3)); g.setIndex(ix); g.computeVertexNormals(); return g; }
function taco(gold) {
  const b = new Bag(), R = .31, C = gold ? [1.25, .80, .16] : W1, sh = gold ? .7 : 0, B = -.07, tall = z => Math.sqrt(Math.max(0, R * R - z * z)), open = s => .018 + .105 * Math.pow(s, .62);
  /* the shell: one tortilla folded along the bottom. Outside, inside and a toasted lip */
  const wall = (t, off) => { const rows = []; for (let j = 0; j <= 18; j++) { const z = -Math.cos(j / 18 * PI) * R, row = []; for (let k = -5; k <= 5; k++) { const s = Math.abs(k) / 5, q = Math.max(0, open(s) - off), wob = .007 * Math.sin(z * 23 + k) * s; row.push([Math.sign(k) * q + wob, B + s * tall(z) * (1 + .02 * Math.sin(z * 31)) + off * (1 - s), z]); } rows.push(row); } return skin(rows); };
  const uv = (x, y, z) => [z * 1.45 + .5, (y + Math.abs(x)) * 1.45 + (x < 0 ? .5 : 0)];
  b.tx(L.shell, uv, TINT + sh).add(wall(0, 0), C).add(wall(0, .012), C);
  for (const s of [-1, 1]) { const P = []; for (let j = 1; j < 24; j++) { const z = -Math.cos(j / 24 * PI) * R; P.push([s * (open(1) - .006) + .007 * Math.sin(z * 23 + s * 9), B + tall(z) * (1 + .02 * Math.sin(z * 31)), z]); } b.add(tube(P, .0085, 24, 4), gold ? C : [.86, .74, .56]); }
  /* the filling: a heaped ridge, then loose pieces that break the edge */
  const rows = []; for (let j = 0; j <= 34; j++) { const z = -Math.cos((.05 + .90 * j / 34) * PI) * R * .97, row = []; for (let k = -5; k <= 5; k++) { const u = k / 5, s = .80, n = hash(j * 13 + k * 7) - .5, x = u * (open(s) - .008); row.push([x + n * .012, B + tall(z) * s + (1 - u * u) * .045 + n * .035, z + (hash(j * 5 + k) - .5) * .012]); } rows.push(row); }
  b.tx(L.filling, (x, y, z) => [z * 1.05 + .5, x * 1.05 + y * .35 + .4], TINT + (gold ? .6 : .2)).add(skin(rows), gold ? C : [1.15, 1.15, 1.15]);
  const top = (i, up) => { const z = -Math.cos((.12 + .76 * hash(i)) * PI) * R * .93; return [(hash(i + 50) - .5) * .13, B + tall(z) * .84 + up + hash(i + 90) * .03, z]; };
  b.tx(); for (let i = 0; i < 16; i++) { const [x, y, z] = top(i, .035), a = hash(i + 7) * 6.3, l = .05 + hash(i + 3) * .035; b.add(tube([[x - Math.cos(a) * l, y - .012, z - Math.sin(a) * l], [x, y + .022, z], [x + Math.cos(a) * l * .8, y - .004, z + Math.sin(a) * l * .8]], .0062, 4, 3), gold ? C : i % 3 ? [.16 + hash(i) * .10, .36, .05] : [.42, .50, .16]); }
  b.tx(-1, null, gold ? .7 : .55); for (let i = 0; i < 9; i++) { const [x, y, z] = top(i + 200, .030); b.add(new THREE.BoxGeometry(.038, .032, .036).rotateX(hash(i) * 3).rotateY(hash(i + 1) * 3).translate(x, y, z), gold ? C : [.58, .055, .030]); }
  b.tx(-1, null, .15); for (let i = 0; i < 14; i++) { const [x, y, z] = top(i + 300, .042), a = hash(i + 31) * 6.3, l = .038; b.bar([x - Math.cos(a) * l, y, z - Math.sin(a) * l], [x + Math.cos(a) * l, y + .008, z + Math.sin(a) * l], .0055, gold ? C : [.82, .48, .06], 0, 5); }
  return b.tx();
}
function kite(tilt, s, tail) {
  const b = new Bag(), T = 2.1, M = .5, B = -2.2, H = 1.45, rows = []; for (let i = 0; i <= 14; i++) { const y = T + (B - T) * i / 14, w = Math.max(.001, y > M ? H * (T - y) / (T - M) : H * (y - B) / (M - B)), row = []; for (let j = -5; j <= 5; j++) { const x = j / 5 * w; row.push([x, y, -.20 * (x / H) * (x / H) - .05 * Math.cos(j / 5 * PI) * (w / H)]); } rows.push(row); }
  const fit = g => g.scale(s, s, s).rotateX(tilt); b.tx(L.kite, null, PICK4 + .1).map((x, y) => [x / (2 * H) + .5, (T - y) / (T - B)]); b.add(fit(skin(rows)), W1);
  b.tx(-1, null, .3).add(fit(new THREE.CylinderGeometry(.018, .018, T - B, 5).translate(0, (T + B) / 2, -.09)), BLACK).add(fit(tube([[-H, M, -.24], [0, M, -.085], [H, M, -.24]], .018, 12, 5)), BLACK).tx();
  const C = [[.72, .10, .08], [.78, .62, .10], [.06, .34, .40]]; const e = new THREE.Vector3(0, B * s, 0).applyAxisAngle(new THREE.Vector3(1, 0, 0), tilt), P = []; for (let k = 0; k <= tail; k++) P.push([Math.sin(k * 1.3) * .25 * s, e.y - (.05 + k * .62) * s, e.z]); b.add(tube(P, .012 * s, tail * 4, 4), [.75, .72, .66]);
  for (let k = 1; k <= tail; k++) { const [x, y, z] = P[k]; for (const q of [-1, 1]) b.add(skin([[[x, y - .02, z], [x, y + .02, z]], [[x + q * .15 * s, y - .10 * s, z + .05], [x + q * .15 * s, y + .11 * s, z - .04]], [[x + q * .29 * s, y - .13 * s, z - .03], [x + q * .27 * s, y + .14 * s, z + .05]]]), C[k % 3]); }
  return b;
}
export const ITEMS = {
  taco: () => taco(false),
  goldtaco() { const b = taco(true); for (let i = 0; i < b.p.length; i++) b.p[i] *= 1.7; return b; },
  hotdog() {
    const b = new Bag(), bow = z => .10 * z * z; const bun = (x, z) => [z * 1.35 + .5, x];
    b.tx(L.bun, (x, y, z) => bun(Math.atan2(y + .02, Math.abs(x) - .06) / PI + .5, z), TINT + .15); for (const s of [-1, 1]) { const g = new THREE.SphereGeometry(1, 16, 12).rotateX(PI / 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), e = Math.sign(z) * Math.pow(Math.abs(z), .82); p.setXYZ(i, s * .070 + x * .074, y * .085 + bow(e * .3) - .01, e * .30); } g.computeVertexNormals(); b.add(g, W1); }
    b.ell(0, -.045, 0, .085, .045, .27, [.95, .90, .82], 0, 16, 8);
    const pts = []; for (let i = 0; i <= 18; i++) { const t = i / 18 * 2 - 1, r = .057 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(t), 7)), .5) + .002; pts.push([.062 + bow(t * .36), t * .36, r, r]); } b.tx(L.sausage, (x, y, z) => [z * 1.3 + .5, Math.atan2(x, y - .06) / PI * .5 + .5], TINT + .6).path(0, pts, 18, W1);
    const wave = (a, f, h, o) => { const P = []; for (let i = 0; i <= 44; i++) { const z = -.29 + i / 44 * .58; P.push([Math.sin(i * f + o) * a, .062 + bow(z) + Math.sqrt(Math.max(0, .058 * .058 - Math.pow(Math.sin(i * f + o) * a, 2))) + h, z]); } return P; };
    b.tx(-1, null, .8).add(tube(wave(.030, .86, .006, 0), .0095, 80, 5), [.86, .53, .03]).add(tube(wave(.024, .86, .003, 2.6), .0075, 70, 4), [.50, .022, .014]); return b.tx();
  },
  melon() { /* a wedge: wide at the rind, narrow at the heart, cut side up */
    const b = new Bag(), R = .33, T = r => .030 + .055 * r / R; for (const s of [-1, 1]) { const rows = []; for (let i = 0; i <= 8; i++) { const r = R * i / 8, row = []; for (let j = 0; j <= 24; j++) { const a = PI + j / 24 * PI; row.push([s * T(r), Math.sin(a) * r + .14, Math.cos(a) * r]); } rows.push(row); } const g = skin(rows); b.tx(L.melon, (x, y, z) => [z / R * .487 + .5, .5 - (y - .14) / R * .487], TINT + .45).add(g, W1); }
    const rim = [], cut = []; for (let j = 0; j <= 28; j++) { const a = PI + j / 28 * PI, row = []; for (let k = -3; k <= 3; k++) { const u = k / 3, r = R + .012 * (1 - u * u); row.push([u * T(R), Math.sin(a) * r + .14, Math.cos(a) * r]); } rim.push(row); } b.tx(L.rind, (x, y, z) => [Math.atan2(z, .14 - y) * .62 + .5, x * 1.6 + .5], TINT + .5).add(skin(rim), W1);
    for (let j = 0; j <= 16; j++) { const z = (j / 8 - 1) * R; cut.push([[-T(Math.abs(z)), .14, z], [0, .143, z], [T(Math.abs(z)), .14, z]]); } b.tx(L.melon, (x, y, z) => [z / R * .487 + .5, .5 + x * .9], TINT + .45).add(skin(cut), W1); return b.tx(); },
  blanket() { const b = new Bag(), W = 2.1, D = 1.7; b.tx(L.blanket, (x, y, z) => [x / W + .5, z / D * .81 + .5], PICK4).add(sheet(W, D, 22, 18, .062, .010, 1), W1);
    for (const [x, z, a] of [[-.6, .4, .4], [.55, -.42, 2.2]]) { const P = [[0, .010], [.118, .010], [.140, .018], [.168, .026], [.172, .022], [.140, .008], [.118, 0], [0, 0]].map(q => new THREE.Vector2(...q)); b.tx(L.plate, (X, Y, Z) => { const u = X - x, v = Z - z, c = Math.cos(a), s = Math.sin(a); return [(u * c - v * s) / .172 * .485 + .5, (u * s + v * c) / .172 * .485 + .5]; }, TINT + .45).add(new THREE.LatheGeometry(P, 24).translate(x, .068, z), W1); } return b.tx(); },
  towel() { return new Bag().tx(L.towel, (x, y, z) => [x / .82 * .9 + .5, z / 1.9 * 1.9 + .5], PICK2).add(sheet(.82, 1.9, 10, 20, .045, .007, 4), W1).tx(); },
  cooler() { const b = new Bag(), W = .60, H = .33, D = .38; const face = (x, y, z, nx, ny, nz) => Math.abs(nx) > Math.abs(nz) ? [z / D * .92 + .5, .5 - (y - .195) / H * .55 + .16] : [x / W * .97 + .5, .5 - (y - .195) / H * .97];
    b.tx(L.cooler, face, TINT + .3).add(soft(W, H, D, .028).translate(0, .195, 0), null); b.tx(L.lid, (x, y, z, nx, ny) => ny > .5 ? [x / .64 * .98 + .5, z / .42 * .98 + .5] : [x * .5 + .5, y + .3], TINT + .3).add(soft(.64, .075, .42, .022).translate(0, .392, 0), [.92, .91, .88]);
    b.tx(-1, null, .25); for (const x of [-.24, .24]) for (const z of [-.13, .13]) b.box(x, .018, z, .07, .036, .07, BLACK); for (const s of [-1, 1]) b.add(tube([[s * .30, .30, -.12], [s * .345, .245, -.09], [s * .352, .235, 0], [s * .345, .245, .09], [s * .30, .30, .12]], .012, 10, 5), [.62, .58, .48]); return b.tx(); },
  disc() { const P = [[0, .018], [.080, .018], [.108, .016], [.126, .008], [.135, -.004], [.134, -.013], [.127, -.014], [.124, -.004], [.108, .009], [0, .011]].map(q => new THREE.Vector2(...q)); return new Bag().tx(L.disc, (x, y, z) => [x / .135 * .485 + .5, z / .135 * .485 + .5], REDYE + .5).add(new THREE.LatheGeometry(P, 40), null).tx(); },
  kite: () => kite(-.45, 1, 7), parkkite: () => kite(0, .80, 9),
  ball() { const b = new Bag(); b.tx(L.hull, (x, y, z) => [Math.atan2(z, x) / PI + .5, y * 2], TINT + .5).ell(0, .2, 0, .2, .2, .2, [.92, .16, .07], 0, 32, 22); for (const a of [0, PI / 3, 2 * PI / 3]) b.tx(-1, null, .3).add(new THREE.TorusGeometry(.2, .006, 6, 48).rotateY(a).translate(0, .2, 0), [.70, .66, .55]); return b.tx(); },
  bone() { const b = new Bag().tx(L.bone, (x, y, z) => [z * 1.6 + .5, x * 1.6 + y + .5], TINT + .15); const P = []; for (let i = 0; i <= 12; i++) { const t = i / 12 * 2 - 1; P.push([0, t * .20, .036 + .022 * t * t * t * t, .034 + .016 * t * t * t * t]); } b.path(0, P, 14, W1); for (const z of [-1, 1]) for (const x of [-1, 1]) b.ell(x * .044, 0, z * .222, .058, .050, .060, W1, 0, 16, 12); return b.tx(); },
  mound() { const b = new Bag(), lump = (x, y, z, a, h, c, sd) => { const g = new THREE.SphereGeometry(1, 34, 18), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const X = p.getX(i), Y = p.getY(i), Z = p.getZ(i), n = 1 + .09 * Math.sin(X * 7 + sd) * Math.cos(Z * 8 + sd) + .06 * Math.sin(X * 17 + Z * 13 + sd) + .04 * Math.sin(Z * 29 - X * 23); p.setXYZ(i, X * a * n, Y * h * n, Z * c * n); } g.computeVertexNormals(); b.tx(L.soil, (X, Y, Z) => [X * .75 + .5, Z * .75 + Y * .5 + .5], TINT).add(g.translate(x, y, z), [.95, .85, .78]); }; lump(0, 0, 0, .85, .30, .75, 1); lump(.45, .02, .35, .42, .20, .4, 5); lump(-.55, 0, -.35, .30, .14, .3, 9);
    b.tx(L.bone, (x, y, z) => [y * 1.4, x * 1.4 + z], TINT + .15).bar([-.12, .18, 0], [.12, .72, .05], .045, W1, 0, 12).ell(.075, .76, .05, .068, .060, .062, W1, 0, 14, 10).ell(.17, .71, .05, .068, .060, .062, W1, 0, 14, 10); return b.tx(); },
  kayak() { const b = new Bag(), g = new THREE.SphereGeometry(1, 26, 16), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const z = p.getZ(i), y = p.getY(i); p.setXYZ(i, p.getX(i) * .37, y > 0 ? y * .17 + Math.pow(Math.abs(z), 4) * .10 : y * .16, z * 1.62); } g.computeVertexNormals(); b.tx(L.hull, (x, y, z) => [z * .6 + .5, x * .9 + y * .7 + .5], TINT + .45).add(g.translate(0, .10, 0), null).tx(-1, null, .2).ell(0, .235, -.06, .225, .05, .46, BLACK, 0, 22, 8).add(new THREE.TorusGeometry(.225, .016, 6, 36).rotateX(PI / 2).scale(1, 1, 2.04).translate(0, .268, -.06), DARK);
    b.box(0, .37, -.44, .34, .30, .04, DARK, 0, -.2).add(new THREE.CylinderGeometry(.10, .10, .018, 20).translate(0, .262, .82), BLACK).add(new THREE.TorusGeometry(.018, .006, 5, 12).translate(0, .235, 1.50), STEEL); const top = (x, z) => [x, .108 + .17 * Math.sqrt(Math.max(0, 1 - (x / .37) ** 2 - (z / 1.62) ** 2)) + Math.pow(Math.abs(z / 1.62), 4) * .10, z]; for (const s of [-1, 1]) for (const [z0, z1] of [[.56, .72], [-.68, -.98]]) b.add(tube([top(s * .19, z0), top(0, (z0 + z1) / 2), top(-s * .15, z1)], .006, 8, 4), BLACK); return b.tx(); },
  sup() { const b = new Bag(), g = new THREE.SphereGeometry(1, 28, 10), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const z = p.getZ(i); p.setXYZ(i, p.getX(i) * .40, p.getY(i) * .055 + Math.max(0, z - .6) * .25, z * 1.6); } g.computeVertexNormals(); b.tx(L.hull, (x, y, z) => [z * .6 + .5, x * .9 + .5], TINT + .5).add(g.translate(0, .05, 0), null).tx(-1, null, .1); for (let i = 0; i < 10; i++) b.box(0, .106, -.53 + i * .105, .50, .010, .085, i % 5 === 2 ? [.40, .40, .38] : [.15, .16, .17]); return b.tx(); },
  bench() { const b = new Bag(); for (let i = 0; i < 4; i++) slat(b, 0, .455 + (i === 3 ? -.012 : i === 0 ? .006 : 0), -.155 + i * .112, 1.66, .036, .098, i); for (let i = 0; i < 3; i++) slat(b, 0, .60 + i * .125, -.236 - i * .030, 1.66, .100, .032, i + 5, -.22);
    b.tx(-1, null, .5); for (const s of [-.66, .66]) { b.add(tube([[s, -.1, .17], [s, .30, .18], [s, .425, .15], [s, .430, -.10], [s, .50, -.225], [s, .92, -.330]], .021, 26, 7), [.055, .058, .062]).bar([s, -.1, -.24], [s, .432, -.12], .021, [.055, .058, .062], 0, 7).add(tube([[s, .43, .15], [s, .62, .17], [s, .655, .10], [s, .66, -.255]], .017, 18, 6), [.055, .058, .062]); } return b.tx(); },
  table() { const b = new Bag(); for (let i = 0; i < 5; i++) slat(b, 0, .755, -.312 + i * .156, 1.92, .040, .144, i); for (const s of [-1, 1]) for (let i = 0; i < 2; i++) slat(b, 0, .445, s * (.59 + i * .148), 1.92, .038, .136, i + 7 + s); b.tx(-1, null, .45); const K = [.10, .105, .11]; for (const x of [-.66, .66]) { b.bar([x, .73, -.36], [x, .73, .36], .024, K, 0, 6).bar([x, .418, -.78], [x, .418, .78], .024, K, 0, 6); for (const s of [-1, 1]) b.bar([x, .73, s * .24], [x, -.06, s * .66], .026, K, 0, 6); } b.bar([-.66, .42, 0], [.66, .42, 0], .018, K, 0, 6); return b.tx(); },
};
