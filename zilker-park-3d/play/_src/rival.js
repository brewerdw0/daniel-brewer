/* A dog round as a short code for a link: the seed, the score, where the dog went and how the points came in.
   Letters, digits and hyphens only, so it survives any address bar. */
export const EVERY = 2, MARK = 10, SAMPLES = 61, MARKS = 12; const X0 = -360, Z0 = -260, Q = .62;
const b36 = (n, k) => Math.max(0, Math.min(36 ** k - 1, Math.round(n))).toString(36).padStart(k, "0");
export function pack(r) { let s = b36(r.seed, 6) + b36(r.score, 5); for (let i = 0; i < SAMPLES; i++) { const p = r.path[Math.min(i, r.path.length - 1)]; s += b36((p[0] - X0) / Q, 2) + b36((p[1] - Z0) / Q, 2); } for (let i = 0; i < MARKS; i++) s += b36((r.marks[i] ?? r.score) / 10, 4); return "dog-" + s; }
export function unpack(h) { const m = /^#?dog-([0-9a-z]+)$/.exec(h || ""), N = 11 + SAMPLES * 4 + MARKS * 4; if (!m || m[1].length !== N) return null; const s = m[1], n = (i, k) => parseInt(s.substr(i, k), 36), path = [], marks = []; for (let i = 0; i < SAMPLES; i++) path.push([n(11 + i * 4, 2) * Q + X0, n(13 + i * 4, 2) * Q + Z0]); for (let i = 0; i < MARKS; i++) marks.push(n(11 + SAMPLES * 4 + i * 4, 4) * 10); return { seed: n(0, 6), score: n(6, 5), path, marks }; }
/* a smooth curve through the samples */
export function where(P, t) { const u = Math.min(P.length - 1.001, Math.max(0, t / EVERY)), i = u | 0, k = u - i, a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; return [0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * k + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * k * k + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * k * k * k)); }
export function pointsAt(r, t) { const u = t / MARK, i = u | 0, a = i ? r.marks[i - 1] : 0, b = r.marks[Math.min(MARKS - 1, i)] ?? r.score; return t >= MARKS * MARK ? r.score : a + (b - a) * (u - i); }
