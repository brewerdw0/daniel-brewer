/* One sculpted head, used for the face, the hair and the beard. Hair and beard are the same surface pushed outward, so they always fit.
   Eyes, brows and lips are painted in the shader (people.js, FACE) from the same coordinates, so they stay sharp at any distance. */
import * as THREE from "three";
import { clamp } from "./data.js";
const G = (v, s) => Math.exp(-(v * v) / (2 * s * s)), S = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, mix = (a, b, k) => a + (b - a) * k;
export const CY = 1.698, RY = .140;
/* d: unit direction, front is +z. Returns a point in the model's own head space */
export function headAt(dx, dy, dz) {
  const t = dy, p = t > 0 ? 2.25 : 2.5, h = Math.hypot(dx, dz) || 1e-6, r = Math.pow(Math.max(0, 1 - Math.pow(Math.abs(t), p)), 1 / p), cx = dx / h, cz = dz / h, low = S(-.05, -.92, t), ax = Math.abs;
  let x = cx * r * .101 * mix(1, .74, low), z = cz * r * .116, y = CY + t * RY; if (cz < 0) z *= mix(1, .66, S(-.15, -.9, t)); z += .012 * S(-.3, -.85, t) - .004;
  if (cz > 0) { const f = S(.0, .5, cz), X = ax(x); let b = 0;
    b += .027 * G(x, .0098 + .004 * S(1.70, 1.665, y)) * S(1.738, 1.672, y) * S(1.650, 1.664, y) + .007 * G(X - .0145, .0062) * G(y - 1.6655, .0070);
    b -= .0125 * G(X - .039, .0175) * G(y - 1.704, .0135); b += .0050 * G(X - .034, .026) * G(y - 1.7335, .0095); b += .0058 * G(x, .021) * G(y - 1.6285, .0100) - .0025 * G(x, .018) * G(y - 1.6095, .006);
    b += .0080 * G(x, .021) * G(y - 1.584, .0130) + .0052 * G(X - .055, .019) * G(y - 1.668, .0170); z += b * f; }
  return [x, y, z];
}
/* how far the hair stands off the scalp. 0 = bare skin. k: short, tousled, long, bun */
export function hairAt(dx, dy, dz, k) {
  const [x, y] = headAt(dx, dy, dz), a = Math.atan2(Math.abs(dx), dz), f = clamp(a / Math.PI, 0, 1); /* 0 front, .5 ear, 1 nape */
  const wob = .006 * Math.sin(a * 11 + (dx > 0 ? 1 : 3)) + .004 * Math.sin(a * 23), front = 1.776 - .010 * G(Math.abs(x) - .055, .014) * (k === "short" ? 1 : .3), ear = k === "long" ? 1.63 : k === "bun" ? 1.715 : 1.690, nape = k === "bun" ? 1.612 : 1.600;
  const line = (f < .5 ? mix(front, ear, S(.23, .43, f)) : mix(ear, nape, S(.50, .72, f))) + wob, m = S(-.004, .020, y - line), top = S(1.74, 1.83, y);
  return m * (k === "short" ? .0135 + .008 * top + .005 * top * S(.4, .1, f) : k === "tousled" ? .015 + .012 * top : k === "long" ? .015 + .009 * top : .010 + .005 * top) * (1 + .10 * Math.sin(a * 17 + y * 60) * (k === "bun" ? .3 : 1));
}
/* the beard follows the jaw and leaves the mouth clear */
export function beardAt(dx, dy, dz) {
  const [x, y] = headAt(dx, dy, dz), a = Math.atan2(Math.abs(dx), dz) / Math.PI; if (a > .60) return 0; const X = Math.abs(x), cheek = mix(1.650, 1.700, S(.18, .46, a)), jaw = S(cheek + .006, cheek - .012, y) * S(.60, .50, a), lips = G(x / 1.7, .0165) * G(y - 1.6275, .0085), stache = G(X - .016, .017) * G(y - 1.6455, .0055) * (dz > 0 ? 1 : 0);
  return Math.max(jaw * (1 - clamp(lips * 1.5, 0, 1)), stache) * (.0065 + .0075 * S(1.625, 1.575, y) * S(.35, .1, a));
}
/* grid finer at the front, where the face is. push(dx,dy,dz) gives the outward offset, or leave it out for bare skin. Where push is 0 the triangle is dropped */
export function headGeo(cols, rows, push) {
  const v = [], keep = [], ix = [];
  for (let j = 0; j <= rows; j++) { const u = j / rows * 2 - 1, ty = Math.sin(u * 1.5708 * .985), h = Math.sqrt(Math.max(0, 1 - ty * ty)); for (let i = 0; i <= cols; i++) { const s = i / cols * 2 - 1, a = s * Math.PI * (push ? .75 + .25 * s * s : .40 + .60 * s * s), dx = Math.sin(a) * h, dz = Math.cos(a) * h, p = headAt(dx, ty, dz); let o = 0; if (push) { o = push(dx, ty, dz); const n = new THREE.Vector3(dx / .101, ty / RY, dz / .116).normalize(), q = o > .0004 ? o : -.004; p[0] += n.x * q; p[1] += n.y * q; p[2] += n.z * q; } v.push(...p); keep.push(!push || o > .0004); } }
  const w = cols + 1; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const a = j * w + i, b = a + 1, c = a + w, d = c + 1; if (keep[a] || keep[b] || keep[c]) ix.push(a, b, c); if (keep[b] || keep[c] || keep[d]) ix.push(b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3)); g.setIndex(ix); return g;
}
/* locks of hair lying along the scalp: [direction, length, width, sweep] */
export function lock(dx, dy, dz, len, wid, sweep, seg = 5) {
  const [x, y, z] = headAt(dx, dy, dz), n = new THREE.Vector3(dx / .101, dy / RY, dz / .116).normalize(), t = new THREE.Vector3(Math.sin(sweep), .25, Math.cos(sweep)).addScaledVector(n, -new THREE.Vector3(Math.sin(sweep), .25, Math.cos(sweep)).dot(n)).normalize(), b = new THREE.Vector3().crossVectors(n, t), v = [], ix = [], R = [[0, .35, .006], [.3, 1, .020], [.68, .82, .030], [1, .06, .026]];
  R.forEach(([u, w, up]) => { for (let s = 0; s < seg; s++) { const a = s / seg * 6.2832, p = new THREE.Vector3(x, y, z).addScaledVector(t, (u - .35) * len).addScaledVector(n, up + Math.sin(a) * w * wid * .55).addScaledVector(b, Math.cos(a) * w * wid); v.push(p.x, p.y, p.z); } });
  for (let i = 0; i < R.length - 1; i++) for (let s = 0; s < seg; s++) { const a = i * seg + s, q = i * seg + (s + 1) % seg, c = a + seg, d = q + seg; ix.push(a, q, c, q, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3)); g.setIndex(ix); return g;
}
