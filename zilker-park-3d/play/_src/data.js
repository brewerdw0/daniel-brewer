/* World data. Everything here is in meters: x = east, z = south of 30.2668, -97.769; y = up from 130.0 m elevation.
   world.js (built by tools/world.py) stores shapes in half meters, each point as a step from the one before. */
/* global WD */
const GD = WD.grid;
export const X0 = GD.x0, Z0 = GD.z0, WW = (GD.nx - 1) * GD.cell, WH = (GD.nz - 1) * GD.cell, X1 = X0 + WW, Z1 = Z0 + WH;
export const CELL = 2, NX = WW / CELL, NZ = WH / CELL, VX = NX + 1, VZ = NZ + 1, BASE = 130;
export const LAKE_Y = 0.72, POOL_Y = 2.2;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const lerp = (a, b, t) => a + (b - a) * t;
export function rng(seed) { let s = (seed >>> 0) || 1; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const line = a => { const o = []; let x = 0, z = 0; for (let i = 0; i < a.length; i += 2) { x += a[i]; z += a[i + 1]; o.push([x / 2, z / 2]); } return o; };
export const yieldUI = () => new Promise(r => setTimeout(r, 0));
const box = p => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const [x, z] of p) { if (x < a) a = x; if (z < b) b = z; if (x > c) c = x; if (z > d) d = z; } return [a, b, c, d]; };

/* positions of the landmarks named in the map data */
export const LM = { tower: [-210.7, 45.8], theater: [-333.7, 259.1], depot: [-121, 264], louneff: [697, -46], rocks: [92, -114], eliza: [-107, 278], pool: [-190, 326], lawn: [150, -100] };
export const NAMES = WD.names;
export const F = {
  roads: WD.roads.map(r => ({ w: r.w, c: r.c, n: r.n, p: line(r.p) })), paths: WD.paths.map(r => ({ w: r.w, c: r.c, n: r.n, p: line(r.p) })), bridges: WD.bridges.map(r => ({ w: r.w, c: r.c, n: r.n, p: line(r.p) })),
  brooks: WD.brooks.map(r => ({ n: r.n, p: line(r.p) })), bldg: WD.bldg.map(b => ({ h: b.h / 2, n: b.n, p: line(b.p) })), up: { p: line(WD.up.p), y: WD.up.y.map(v => v / 10 - BASE) }, pool: line(WD.pool),
};
for (const k of ["lake", "creek", "ponds", "swim", "mini", "rail", "zilker", "greenbelt", "garden", "lawn", "parks", "wood", "grass", "wet", "rock", "pitch", "sand", "play", "parking", "resid", "commercial", "dams"]) F[k] = WD[k].map(line);
for (const k of ["trees", "bench", "lamp", "fount"]) F[k] = line(WD[k]);
for (const k of ["roads", "paths", "bridges", "brooks", "bldg"]) F[k].forEach(o => { o.b = box(o.p); });
export const MOTOR = 0; /* road class 0 = motorway (MoPac) */

export function pip(P, x, z) { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if ((a[1] > z) !== (b[1] > z) && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; }

/* ---------- raster helpers: canvases covering the whole world. W = width in pixels; height follows ---------- */
export const rowsOf = W => Math.round(W * WH / WW);
export function raster(W, draw) {
  const H = rowsOf(W), c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d", { willReadFrequently: true });
  g.fillStyle = "#000"; g.fillRect(0, 0, W, H); const k = W / WW;
  const trace = (P, close) => { g.beginPath(); P.forEach((p, i) => i ? g.lineTo((p[0] - X0) * k, (p[1] - Z0) * k) : g.moveTo((p[0] - X0) * k, (p[1] - Z0) * k)); if (close) g.closePath(); };
  const api = { g, k, W, H, col(v) { g.fillStyle = g.strokeStyle = typeof v === "number" ? `rgb(${v},${v},${v})` : v; }, fill(P) { trace(P, true); g.fill(); }, line(P, w, cap) { trace(P); g.lineCap = cap || "round"; g.lineJoin = "round"; g.lineWidth = w * k; g.stroke(); }, dot(x, z, r) { g.beginPath(); g.arc((x - X0) * k, (z - Z0) * k, r * k, 0, 7); g.fill(); } };
  draw(api);
  const d = g.getImageData(0, 0, W, H).data, o = new Uint8Array(W * H); for (let i = 0; i < o.length; i++) o[i] = d[i * 4];
  c.width = c.height = 0; return o;
}
/* signed distance (meters, positive inside) from an antialiased coverage raster */
function edt1(f, off, st, n, d, v, z) {
  let any = false; for (let q = 0; q < n; q++) { d[q] = f[off + q * st]; if (d[q] < 1e9) any = true; } if (!any) return;
  v[0] = 0; z[0] = -1e20; z[1] = 1e20;
  for (let q = 1, k = 0; q < n; q++) { let s; do { const r = v[k]; s = (d[q] - d[r] + q * q - r * r) / (q - r) / 2; } while (s <= z[k] && --k > -1); k++; v[k] = q; z[k] = s; z[k + 1] = 1e20; }
  for (let q = 0, k = 0; q < n; q++) { while (z[k + 1] < q) k++; const r = v[k]; f[off + q * st] = d[r] + (q - r) * (q - r); }
}
export function sdf(cov, W, maxM) {
  const Hh = rowsOf(W), n = W * Hh, a = new Float32Array(n), b = new Float32Array(n), px = WW / W;
  for (let i = 0; i < n; i++) { const c = cov[i] / 255; if (c >= 1) { a[i] = 0; b[i] = 1e10; } else if (c <= 0) { a[i] = 1e10; b[i] = 0; } else { const d = 0.5 - c; a[i] = d > 0 ? d * d : 0; b[i] = d < 0 ? d * d : 0; } }
  const M = Math.max(W, Hh), d = new Float64Array(M), v = new Uint16Array(M), z = new Float64Array(M + 1);
  for (const f of [a, b]) { for (let x = 0; x < W; x++) edt1(f, x, W, Hh, d, v, z); for (let y = 0; y < Hh; y++) edt1(f, y * W, 1, W, d, v, z); }
  for (let i = 0; i < n; i++) a[i] = clamp((Math.sqrt(b[i]) - Math.sqrt(a[i])) * px, -maxM, maxM);
  return a;
}
export function sampler(A, W) { const H = rowsOf(W), kx = W / WW, kz = H / WH; return (x, z) => { const fx = clamp((x - X0) * kx - 0.5, 0, W - 1.001), fz = clamp((z - Z0) * kz - 0.5, 0, H - 1.001), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, o = j * W + i; return (A[o] * (1 - u) + A[o + 1] * u) * (1 - v) + (A[o + W] * (1 - u) + A[o + W + 1] * u) * v; }; }

/* ---------- processed world ---------- */
export const world = {};
/* 1D smooth noise */
const n1 = (x, s) => { const i = Math.floor(x), u = x - i, h = k => { const v = Math.sin((k + s) * 127.1) * 43758.5453; return v - Math.floor(v); }; return lerp(h(i), h(i + 1), u * u * (3 - 2 * u)); };
const n2 = (x, z, s) => { const i = Math.floor(x), j = Math.floor(z), u = x - i, v = z - j, h = (a, b) => { let q = Math.imul(a, 374761393) + Math.imul(b, 668265263) + s; q = Math.imul(q ^ (q >>> 13), 1274126177); return ((q ^ (q >>> 16)) >>> 0) / 4294967296; }, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return lerp(lerp(h(i, j), h(i + 1, j), a), lerp(h(i, j + 1), h(i + 1, j + 1), a), b); };
world.noise = n2;

function readDem() {
  const nx = GD.nx, nz = GD.nz, A = WD.al, B = A.length >> 1, at = new Int32Array(128), s = WD.dem, Q = new Int32Array(nx * nz); for (let i = 0; i < A.length; i++) at[A.charCodeAt(i)] = i; let c = 0;
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { let r; if (s.charCodeAt(c) === 126) { r = at[s.charCodeAt(c + 1)] * 6400 + at[s.charCodeAt(c + 2)] * 80 + at[s.charCodeAt(c + 3)] - 100000; c += 4; } else r = at[s.charCodeAt(c++)] - B; const o = j * nx + i; const p = j ? (i ? Q[o - nx] + Q[o - 1] - Q[o - nx - 1] : Q[o - nx]) : (i ? Q[o - 1] : 0); Q[o] = p + r; }
  /* stored in 10 cm steps; a light blur removes the terracing that low sun would show */
  let H = new Float32Array(nx * nz); for (let i = 0; i < H.length; i++) H[i] = Q[i] / 10 + GD.base - BASE;
  for (let pass = 0; pass < 2; pass++) { const o = new Float32Array(nx * nz), t = new Float32Array(nx * nz); for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const q = j * nx + i; t[q] = (H[q - (i ? 1 : 0)] + 2 * H[q] + H[q + (i < nx - 1 ? 1 : 0)]) / 4; } for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const q = j * nx + i; o[q] = (t[q - (j ? nx : 0)] + 2 * t[q] + t[q + (j < nz - 1 ? nx : 0)]) / 4; } H = o; }
  /* to the 2 m working grid */
  const O = new Float32Array(VX * VZ), k = GD.cell / CELL; for (let j = 0; j < VZ; j++) { const J = Math.min(nz - 2, j / k | 0), v = j / k - J; for (let i = 0; i < VX; i++) { const I = Math.min(nx - 2, i / k | 0), u = i / k - I, q = J * nx + I; O[j * VX + i] = (H[q] * (1 - u) + H[q + 1] * u) * (1 - v) + (H[q + nx] * (1 - u) + H[q + nx + 1] * u) * v; } }
  WD.dem = null; return O;
}
const walkAlong = (P, step, fn) => { let s = 0; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let t = 0; t < L; t += step) fn(a[0] + (b[0] - a[0]) * t / L, a[1] + (b[1] - a[1]) * t / L, s + t, (b[0] - a[0]) / L, (b[1] - a[1]) / L); s += L; } const e = P[P.length - 1]; fn(e[0], e[1], s, 0, 0); return s; };
export { walkAlong };
const cells = (x, z, R, fn) => { const i0 = Math.max(0, Math.ceil((x - R - X0) / CELL)), i1 = Math.min(NX, Math.floor((x + R - X0) / CELL)), j0 = Math.max(0, Math.ceil((z - R - Z0) / CELL)), j1 = Math.min(NZ, Math.floor((z + R - Z0) / CELL)); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const d = Math.hypot(X0 + i * CELL - x, Z0 + j * CELL - z); if (d <= R) fn(j * VX + i, d); } };

export async function buildWorld() {
  const H = readDem(); await yieldUI();
  const SW = NX, poolP = F.pool, U = F.up; /* water rasters: one pixel per 2 m */
  /* the creek above the pool is mapped as a centerline; its width swells and narrows along the way */
  const upW = s => 12 + 6 * n1(s / 70, 3) + 3 * n1(s / 23, 9); world.upW = upW; const st = []; walkAlong(U.p, 3, (x, z, s, dx, dz) => { const i = Math.min(U.y.length - 1, s / 12 | 0), i1 = Math.min(U.y.length - 1, i + 1); st.push([x, z, s, dx, dz, lerp(U.y[i], U.y[i1], clamp(s / 12 - i, 0, 1))]); }); world.up = st;
  const any = raster(SW, r => { r.col(255); F.lake.forEach(r.fill); F.creek.forEach(r.fill); r.fill(poolP); F.ponds.forEach(r.fill); for (let i = 4; i < st.length; i++) r.line([st[i - 1], st[i]], upW(st[i][2])); });
  world.SW = SW; world.wsdf = sdf(any, SW, 60); await yieldUI(); const wd = world.waterD = sampler(world.wsdf, SW); /* >0 = in water, meters from shore */
  /* water level and bed depth of whichever water is nearest */
  const lev = new Float32Array(VX * VZ).fill(LAKE_Y), nd = new Float32Array(VX * VZ).fill(99), kind = new Uint8Array(VX * VZ), stn = new Float32Array(VX * VZ);
  for (let i = 0; i < st.length; i++) { const q = st[i]; cells(q[0], q[1], 44, (o, d) => { if (d < nd[o]) { nd[o] = d; lev[o] = q[5]; kind[o] = 1; stn[o] = q[2]; } }); }
  { const b = box(poolP); for (let z = b[1] - 16; z <= b[3] + 16; z += CELL) for (let x = b[0] - 14; x <= b[2] + 9; x += CELL) { const i = Math.round((x - X0) / CELL), j = Math.round((z - Z0) / CELL); let m = pip(poolP, x, z) ? 0 : 99; if (m) for (let k = 0, l = poolP.length - 1; k < poolP.length; l = k++) { const a = poolP[l], c = poolP[k], dx = c[0] - a[0], dz = c[1] - a[1], t = clamp(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1), 0, 1); m = Math.min(m, Math.hypot(a[0] + dx * t - x, a[1] + dz * t - z)); } if (m < 13 && x < b[2] + 2) { lev[j * VX + i] = POOL_Y; kind[j * VX + i] = 2; } } }
  F.ponds.forEach(p => { const b = box(p); let y = 1e9; for (const [x, z] of p) y = Math.min(y, H[Math.round((z - Z0) / CELL) * VX + Math.round((x - X0) / CELL)] || 9); y -= .15; p.y = y; for (let z = b[1] - 9; z <= b[3] + 9; z += CELL) for (let x = b[0] - 9; x <= b[2] + 9; x += CELL) { const o = Math.round((z - Z0) / CELL) * VX + Math.round((x - X0) / CELL); if (kind[o] !== 2) { lev[o] = y; kind[o] = 3; } } });
  world.level = (x, z) => lev[clamp(Math.round((z - Z0) / CELL), 0, NZ) * VX + clamp(Math.round((x - X0) / CELL), 0, NX)]; world.kindAt = (x, z) => kind[clamp(Math.round((z - Z0) / CELL), 0, NZ) * VX + clamp(Math.round((x - X0) / CELL), 0, NX)];
  await yieldUI();
  /* carve the bed below water level and shape the bank above it, so the shoreline follows the mapped outline */
  const bank = new Uint8Array(VX * VZ), shore = new Uint8Array(VX * VZ);
  for (let j = 0; j < VZ; j++) for (let i = 0; i < VX; i++) {
    const o = j * VX + i, x = X0 + i * CELL, z = Z0 + j * CELL, d = wd(x, z), k = kind[o]; shore[o] = clamp(Math.round((d + 32) * 4), 0, 255);
    if (k === 1 && nd[o] < 44) { /* limestone country: the slopes above the creek break into ledges */
      const h = H[o] + (n2(x / 9, z / 9, 5) - .5) * .5, up = h - lev[o], step = 1.15, w = ss(1.2, 3, up) * ss(44, 30, nd[o]) * ss(.12, .3, Math.abs(H[Math.min(H.length - 1, o + 3)] - H[Math.max(0, o - 3)]) / 12 + Math.abs(H[Math.min(H.length - 1, o + 3 * VX)] - H[Math.max(0, o - 3 * VX)]) / 12), q = h / step + (n2(x / 31, z / 31, 8) - .5) * 1.4, f = q - Math.floor(q); H[o] = lerp(H[o], (Math.floor(q) + ss(.62, .98, f) - (n2(x / 31, z / 31, 8) - .5) * 1.4) * step, w * .85);
      bank[o] = 255 * Math.max(ss(-15, -1.5, d) * (.55 + .45 * n2(x / 7, z / 7, 2)), w * .5);
    } else if (d > -9) bank[o] = 255 * ss(k === 2 ? -3 : -5, -.5, d) * (k === 2 ? .7 : .62);
    if (d < -26) continue; const wl = lev[o];
    if (d > 0) {
      let dep; if (k === 2) dep = Math.min(1.2 + d * .12, 2.6); else if (k === 1) { const s = stn[o], hole = ss(.52, .8, n1(s / 60, 21)); dep = Math.min(.06 + d * .16, lerp(.30 + .16 * n2(x / 5, z / 5, 4), 1.5, hole)); } else if (k === 3) dep = Math.min(.1 + d * .2, .8); else dep = Math.min(.12 + d * .34, 3.6);
      H[o] = k === 1 ? wl - dep : Math.min(H[o], wl - dep);
    } else { const e = -d, R = k === 1 ? 26 : 14, t = ss(k === 1 ? 2 : 0, R, e), low = wl + (k === 2 ? Math.min(.35 + e * .1, .8) : k === 1 ? Math.min(.06 + e * .13, 1.3) : Math.min(e * .22, 1.4)); H[o] = Math.max(lerp(Math.min(H[o], low + .45), H[o], t), lerp(low, H[o], ss(8, R, e) * (H[o] > wl + .3 ? 1 : 0))); }
  }
  await yieldUI();
  /* trails: cut a level tread into the slope */
  { const sum = new Float32Array(VX * VZ), wt = new Float32Array(VX * VZ), rd = (x, z) => H[clamp(Math.round((z - Z0) / CELL), 0, NZ) * VX + clamp(Math.round((x - X0) / CELL), 0, NX)];
    const grade = (p, w) => { const q = []; walkAlong(p.p, 2, (x, z) => q.push([x, z, rd(x, z)])); for (let i = 0; i < q.length; i++) { if (wd(q[i][0], q[i][1]) > -.5) continue; let a = 0, n = 0; for (let k = Math.max(0, i - 6); k <= Math.min(q.length - 1, i + 6); k++) { if (wd(q[k][0], q[k][1]) > -.5) continue; a += q[k][2]; n++; } const y = a / n; cells(q[i][0], q[i][1], w + 2.4, (o, d) => { const k = 1 - ss(w * .5, w + 2.4, d); sum[o] += y * k; wt[o] = wt[o] + k; }); } };
    F.paths.forEach(p => grade(p, p.w)); F.roads.forEach(p => { if (p.c !== MOTOR) grade(p, p.w * .62); });
    for (let j = 0; j < VZ; j++) for (let i = 0; i < VX; i++) { const o = j * VX + i; if (wt[o] > 0 && shore[o] < 126) { const k = Math.min(1, wt[o]); H[o] = Math.max(lerp(H[o], sum[o] / wt[o], k), lev[o] + .12); } } }
  world.H = H; world.bank = bank; world.shore = shore; world.lev = lev;
  world.h = (x, z) => { const fx = clamp((x - X0) / CELL, 0, NX - 1e-3), fz = clamp((z - Z0) / CELL, 0, NZ - 1e-3), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, o = j * VX + i, a = H[o], b2 = H[o + 1], c = H[o + VX], d = H[o + VX + 1]; return u + v < 1 ? a + (b2 - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b2 - d) * (1 - v); };
  world.normal = (x, z) => { const e = 2, dx = world.h(x + e, z) - world.h(x - e, z), dz = world.h(x, z + e) - world.h(x, z - e), l = Math.hypot(dx, 2 * e, dz); return [-dx / l, 2 * e / l, -dz / l]; };
  world.depth = (x, z) => wd(x, z) > 0 ? world.level(x, z) - world.h(x, z) : 0;
  await yieldUI();

  /* ---- ground cover masks: R path, G road and paving, B mown lawn, A woodland floor ---- */
  const W = 3096, MH = rowsOf(W), mask = new Uint8Array(W * MH * 4), put = async (c, draw) => { const a = raster(W, draw); for (let i = 0, k = c; i < a.length; i++, k += 4) mask[k] = a[i]; await yieldUI(); };
  await put(0, r => { r.col(150); F.paths.forEach(p => r.line(p.p, p.w + 1.7)); r.col(255); F.paths.forEach(p => r.line(p.p, p.w + .2)); r.col(230); F.play.forEach(r.fill); F.sand.forEach(r.fill); r.col(200); F.mini.forEach(p => r.line(p, 2.6)); F.bldg.forEach(b => { if (inZ(b)) r.line([...b.p, b.p[0]], 1.6); }); });
  await put(1, r => { r.col(255); F.parking.forEach(r.fill); F.roads.forEach(p => r.line(p.p, p.w)); });
  await put(2, r => { r.col(70); F.zilker.forEach(r.fill); r.col(170); F.garden.forEach(r.fill); r.col(215); F.grass.forEach(r.fill); r.col(255); F.lawn.forEach(r.fill); F.pitch.forEach(r.fill); r.col(200); r.fill(POOL_LAWN); r.col(0); F.greenbelt.forEach(r.fill); });
  await put(3, r => { r.col(60); F.resid.forEach(r.fill); r.col(180); F.greenbelt.forEach(r.fill); r.col(255); F.wood.forEach(r.fill); r.col(110); F.garden.forEach(r.fill); r.col(0); F.lawn.forEach(r.fill); F.pitch.forEach(r.fill); });
  world.mask = mask; world.MW = W; world.MH = MH; world.maskAt = (x, z, c) => { const i = clamp((x - X0) / WW * W | 0, 0, W - 1), j = clamp((z - Z0) / WH * MH | 0, 0, MH - 1); return mask[(j * W + i) * 4 + c]; };

  F.bldg.forEach(b2 => { let x = 0, z = 0; b2.p.forEach(p => { x += p[0]; z += p[1]; }); b2.c = [x / b2.p.length, z / b2.p.length]; b2.r = Math.max(b2.b[2] - b2.b[0], b2.b[3] - b2.b[1]) * .72; });
  decks(); buildWalk(); await yieldUI();
  return world;
}
const inZ = b => b.b[0] > -700 && b.b[0] < 760 && b.b[1] > -420 && b.b[1] < 460;
export const POOL_LAWN = [[-322, 294], [-268, 286], [-184, 284], [-40, 262], [-36, 288], [-120, 296], [-316, 336]];

/* bridge decks you can stand on: height by cell, 0 where there is none */
function decks() {
  const D = world.deck = new Float32Array(VX * VZ);
  F.bridges.forEach(b => { const P = b.p, a = P[0], c = P[P.length - 1]; let len = 0; for (let i = 1; i < P.length; i++) len += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); b.len = len; const e = (p, q) => { const l = Math.hypot(p[0] - q[0], p[1] - q[1]) || 1, ux = (p[0] - q[0]) / l, uz = (p[1] - q[1]) / l; let m = -9; for (let k = 0; k <= (b.c === MOTOR ? 14 : 5); k++) m = Math.max(m, world.h(p[0] + ux * k, p[1] + uz * k)); return m; };
    b.ya = e(a, P[1]) + .06; b.yb = e(c, P[P.length - 2]) + .06; if (b.c === MOTOR) return; b.arch = len > 14 ? Math.min(.6, len * .012) : 0; b.y = s => lerp(b.ya, b.yb, s / len) + b.arch * Math.sin(Math.PI * clamp(s / len, 0, 1));
    walkAlong(P, 1, (x, z, s) => cells(x, z, b.w / 2 + 1.1, (o, d) => { if (!D[o] || d < 1.1) D[o] = b.y(s); })); });
  world.deckAt = (x, z) => { const i = clamp(Math.floor((x - X0) / CELL), 0, NX - 1), j = clamp(Math.floor((z - Z0) / CELL), 0, NZ - 1); let m = 0, n = 0; for (let b = 0; b < 2; b++) for (let a = 0; a < 2; a++) { const v = D[(j + b) * VX + i + a]; if (v) { const w = 1.001 - Math.min(1, Math.hypot(X0 + (i + a) * CELL - x, Z0 + (j + b) * CELL - z) / 2.83); m += v * w; n += w; } } return n ? m / n : 0; };
  /* height to stand at. y = where the feet are now, so walking under a bridge stays under it */
  world.gh = (x, z, y) => { const g = world.h(x, z), d = world.deckAt(x, z); return d && (y === undefined ? d > g - .2 : y > d - 1.1) ? Math.max(d, g) : g; };
}

/* Where you can walk: Zilker Park, the greenbelt along the creek and the trails that join them. 2 m cells. bit 1 = ground, bit 2 = bridge deck */
function buildWalk() {
  const zilk = raster(NX, r => { const S = 255; r.col(S); F.zilker.forEach(r.fill); F.greenbelt.forEach(r.fill); F.paths.forEach(p => { if (p.b[0] > 760 || !inPlay(p.b)) return; const t = NAMES[p.n] || ""; if (/Butler Hike|Greenbelt/.test(t) || p.p.filter(q => inPark(q[0], q[1])).length > p.p.length * .5) r.line(p.p, 9); }); F.bridges.forEach(p => { if (p.c < 0 && p.b[0] < 760 && inPlay(p.b)) r.line(p.p, 9); });
    r.col(0); r.fill([[-2400, -900], [1040, -900], [1040, 1500], [780, 1500], [780, 160], [760, -30], [720, -90], [560, -200], [330, -330], [60, -420], [-60, -505], [-395, -560], [-640, -330], [-900, -110], [-1060, 40], [-1100, 260], [-1450, 430], [-1700, 640], [-1850, 900], [-2400, 1080]]); /* north and west of here is across the lake or MoPac */
    F.roads.forEach(p => { if (p.c === MOTOR) r.line(p.p, 20); }); F.bridges.forEach(p => { if (p.c === MOTOR) r.line(p.p, 20); }); F.bldg.forEach(b => { r.fill(b.p); r.line([...b.p, b.p[0]], 2.2); }); F.ponds.forEach(r.fill); });
  const ok = new Uint8Array(NX * NZ); for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const o = j * NX + i; if (zilk[o] < 128) continue; const x = X0 + (i + .5) * CELL, z = Z0 + (j + .5) * CELL; let f = 0; const d = world.waterD(x, z); if (d < -.6 || (world.kindAt(x, z) === 1 && world.depth(x, z) < .62)) f |= 1; if (world.deckAt(x, z)) f |= 2; ok[o] = f; }
  /* steep faces are not climbable */
  for (let j = 1; j < NZ - 1; j++) for (let i = 1; i < NX - 1; i++) { const o = j * NX + i; if (!(ok[o] & 1)) continue; const v = j * VX + i, H = world.H, g = Math.hypot(H[v + 1] - H[v], H[v + VX] - H[v]) / CELL; if (g > 1.15 && !(world.mask && world.maskAt(X0 + (i + .5) * CELL, Z0 + (j + .5) * CELL, 0) > 100)) ok[o] &= 2; }
  /* keep only what can be reached from the lawn */
  const vis = new Uint8Array(NX * NZ), id = (x, z) => ((z - Z0) / CELL | 0) * NX + ((x - X0) / CELL | 0), q = [id(...LM.lawn)]; vis[q[0]] = ok[q[0]] || 1;
  while (q.length) { const o = q.pop(); for (const p of [o + 1, o - 1, o + NX, o - NX]) if (p >= 0 && p < ok.length && ok[p] && !vis[p]) { vis[p] = ok[p]; q.push(p); } }
  world.nearFree = (x, z, lo = -1e9, hi = -2) => { for (let d = 0; d < 60; d += 2) for (let a = 0; a < 6.28; a += .4) { const u = x + Math.cos(a) * d, v = z + Math.sin(a) * d, w = world.waterD(u, v); if (w > lo && w < hi && world.maskAt(u, v, 1) < 60 && world.canWalk(u, v) && world.canWalk(u + 2, v) && world.canWalk(u - 2, v) && world.canWalk(u, v + 2) && !world.trees.some(t => Math.hypot(t.x - u, t.z - v) < t.tr + 1.6) && !world.nearBldg.some(b => Math.hypot(b.c[0] - u, b.c[1] - v) < b.r + 1)) return [u, v]; if (!d) break; } return null; };
  world.walk = vis; world.canWalk = (x, z, y) => { const i = Math.floor((x - X0) / CELL), j = Math.floor((z - Z0) / CELL); if (i < 0 || j < 0 || i >= NX || j >= NZ) return false; const f = vis[j * NX + i]; if (!f) return false; if (y === undefined || f === 1) return true; const d = world.deckAt(x, z); return (f & 2) && y > d - 1.1 ? true : (f & 1) !== 0 && !(d && y < d - 1.1 && d - world.h(x, z) < 2); };
  { const W = NX >> 2, H = NZ >> 2, c = new Uint8Array(W * H); for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) if (vis[j * NX + i]) c[Math.min(H - 1, j >> 2) * W + Math.min(W - 1, i >> 2)] = 255; const f = sampler(sdf(c, W, 400), W); world.nearD = (x, z) => -f(x, z); }
  world.nearBldg = F.bldg.filter(b => world.nearD(b.c[0], b.c[1]) < b.r * .5 + 26);
  world.WALK = { WK: NX, WC: CELL, WX: X0, WZ: Z0, N: NZ };
}
const inPark = (x, z) => F.zilker.some(p => pip(p, x, z)) || F.greenbelt.some(p => pip(p, x, z));
const inPlay = b => b[2] > -2400 && b[0] < 780 && b[3] > -420 && b[1] < 1500;
/* walking distance from one place to everywhere, for the warmer / colder meter. 4 m cells. */
export function distField(x, z) {
  const W = NX >> 1, H = NZ >> 1, D = new Float32Array(W * H).fill(1e9), v = world.walk, open = (i, j) => v[2 * j * NX + 2 * i] | v[2 * j * NX + 2 * i + 1] | v[(2 * j + 1) * NX + 2 * i] | v[(2 * j + 1) * NX + 2 * i + 1], s = (Math.floor((z - Z0) / 4)) * W + Math.floor((x - X0) / 4); D[s] = 0;
  const B = []; const push = (o, d) => { const k = d | 0; (B[k] || (B[k] = [])).push(o); }; push(s, 0);
  for (let k = 0; k < B.length; k++) { const L = B[k]; if (!L) continue; for (let m = 0; m < L.length; m++) { const o = L[m], d = D[o]; if ((d | 0) !== k) continue; const i = o % W, j = o / W | 0; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { if (!a && !b) continue; const I = i + a, J = j + b; if (I < 0 || J < 0 || I >= W || J >= H || !open(I, J)) continue; const p = J * W + I, e = d + (a && b ? 5.66 : 4); if (e < D[p]) { D[p] = e; push(p, e); } } } B[k] = null; }
  return (px, pz) => D[clamp(Math.floor((pz - Z0) / 4), 0, H - 1) * W + clamp(Math.floor((px - X0) / 4), 0, W - 1)];
}
