/* All textures are generated here at load. No image files, no licenses to track. */
import * as THREE from "three";
import { rng, clamp } from "./data.js";
/* tileable noise: R soft fbm, G finer fbm, B grain, A blotches */
export function noiseTex(aniso) {
  const W = 512, r = rng(5), out = new Uint8Array(W * W * 4);
  const oct = (per, seed) => { const q = rng(seed), g = new Float32Array(per * per); for (let i = 0; i < g.length; i++) g[i] = q(); const o = new Float32Array(W * W), f = per / W; for (let y = 0; y < W; y++) { const Y = y * f, j = Y | 0, v = Y - j, sv = v * v * (3 - 2 * v), j1 = (j + 1) % per; for (let x = 0; x < W; x++) { const X = x * f, i = X | 0, u = X - i, su = u * u * (3 - 2 * u), i1 = (i + 1) % per; const a = g[j * per + i], b = g[j * per + i1], c = g[j1 * per + i], d = g[j1 * per + i1]; o[y * W + x] = (a + (b - a) * su) * (1 - sv) + (c + (d - c) * su) * sv; } } return o; };
  const fbm = (p0, n, s) => { const o = new Float32Array(W * W); let a = 1, t = 0; for (let k = 0; k < n; k++) { const l = oct(p0 << k, s + k); for (let i = 0; i < o.length; i++) o[i] += l[i] * a; t += a; a *= .55; } let lo = 9, hi = -9; for (let i = 0; i < o.length; i++) { o[i] /= t; lo = Math.min(lo, o[i]); hi = Math.max(hi, o[i]); } for (let i = 0; i < o.length; i++) o[i] = (o[i] - lo) / (hi - lo); return o; };
  const a = fbm(4, 6, 10), b = fbm(8, 6, 30), d = fbm(16, 4, 60); for (let i = 0; i < W * W; i++) { out[i * 4] = a[i] * 255; out[i * 4 + 1] = b[i] * 255; out[i * 4 + 2] = clamp(.5 + (r() - .5) * .9, 0, 1) * 255; out[i * 4 + 3] = d[i] * 255; }
  const t = new THREE.DataTexture(out, W, W); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = aniso; t.needsUpdate = true; return t;
}
/* mown turf seen from above: R = brightness, G = blade height, tiles every few meters */
export function grassTex(aniso, S = 1024) {
  const c = document.createElement("canvas"); c.width = c.height = S; const g = c.getContext("2d"), r = rng(17); g.fillStyle = "rgb(46,40,0)"; g.fillRect(0, 0, S, S);
  for (let k = 0; k < 26000; k++) { const x = r() * S, y = r() * S, a = r() * 6.283, l = S * (.010 + r() * .016), t = k / 26000, v = 50 + t * 95 + r() * 70 | 0; g.strokeStyle = `rgb(${v},${60 + t * 180 | 0},0)`; g.lineWidth = S / 1024 * (1.4 + r() * 1.6); for (const ox of [0, x < 40 ? S : x > S - 40 ? -S : 0]) for (const oy of [0, y < 40 ? S : y > S - 40 ? -S : 0]) { g.beginPath(); g.moveTo(x + ox, y + oy); g.quadraticCurveTo(x + ox + Math.cos(a) * l * .6, y + oy + Math.sin(a) * l * .6, x + ox + Math.cos(a + .5) * l, y + oy + Math.sin(a + .5) * l); g.stroke(); if (!ox && !oy) continue; } }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; t.anisotropy = aniso; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t;
}
/* leaf sprays: 2x2 atlas. R = brightness, G = hue shift, A = shape */
export function leafTex(S = 1024) {
  const c = document.createElement("canvas"); c.width = c.height = S; const g = c.getContext("2d"), h = S / 2, r = rng(91);
  const leaf = (x, y, a, l, w, col) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = col; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(l * .25, -w, l * .75, -w * .8, l, 0); g.bezierCurveTo(l * .75, w * .8, l * .25, w, 0, 0); g.fill(); g.restore(); };
  for (let q = 0; q < 4; q++) {
    const ox = (q % 2) * h, oy = (q >> 1) * h, cx = ox + h / 2, cy = oy + h / 2; g.save(); g.beginPath(); g.rect(ox + 4, oy + 4, h - 8, h - 8); g.clip();
    const twigs = 15 + q * 2, long = q === 2; 
    for (let layer = 0; layer < 3; layer++) for (let k = 0; k < twigs; k++) {
      const a0 = (k + r()) / twigs * 6.283, len = h * (.26 + r() * .20); let x = cx + (r() - .5) * h * .18, y = cy + (r() - .5) * h * .18, a = a0; const n = 13;
      g.strokeStyle = "rgb(60,90,0)"; g.lineWidth = S / 560; g.beginPath(); g.moveTo(x, y); const pts = []; for (let i = 0; i < n; i++) { a += (r() - .5) * .35; x += Math.cos(a) * len / n; y += Math.sin(a) * len / n; g.lineTo(x, y); pts.push([x, y, a]); } g.stroke();
      pts.forEach(([px, py, pa], i) => { for (const s of [-1, 1]) { if (r() < .12) continue; const v = 80 + layer * 52 + r() * 70 | 0, hue = 60 + r() * 150 | 0, l = h * (long ? .062 : .041) * (.75 + r() * .5) * (1 - i / n * .3); leaf(px, py, pa + s * (.75 + r() * .5), l, l * (long ? .20 : .34), `rgb(${v},${hue},0)`); } });
    } g.restore();
  }
  const im = g.getImageData(0, 0, S, S), d = im.data; /* bleed color under transparent pixels so mips don't darken */
  for (let i = 0; i < d.length; i += 4) if (d[i + 3] < 250) { const a = d[i + 3] / 255; d[i] = d[i] * a + 150 * (1 - a); d[i + 1] = d[i + 1] * a + 130 * (1 - a); }
  const t = new THREE.DataTexture(new Uint8Array(d.buffer.slice(0)), S, S); t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}

/* Photo-scanned surfaces (Poly Haven, CC0): six 1024 squares stacked in one picture, loaded into one layered texture. If the file does not arrive, flat stand-ins keep every shader working. */
export async function loadSurf(url, size, srgb, flat, N = 6, wrap = THREE.RepeatWrapping) {
  let S = 1, data = new Uint8Array(N * 4); for (let i = 0; i < N; i++) data.set(flat, i * 4);
  try { const img = new Image(); img.src = url; await img.decode(); const c = document.createElement("canvas"); c.width = size; c.height = size * N; const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(img, 0, 0, size, size * N); data = new Uint8Array(g.getImageData(0, 0, size, size * N).data.buffer); S = size; } catch (e) { console.warn("surface textures missing", url); }
  const t = new THREE.DataArrayTexture(data, S, S, N); t.format = THREE.RGBAFormat; t.type = THREE.UnsignedByteType; t.wrapS = t.wrapT = wrap; t.minFilter = S > 1 ? THREE.LinearMipmapLinearFilter : THREE.NearestFilter; t.magFilter = S > 1 ? THREE.LinearFilter : THREE.NearestFilter; t.generateMipmaps = S > 1; t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t;
}
