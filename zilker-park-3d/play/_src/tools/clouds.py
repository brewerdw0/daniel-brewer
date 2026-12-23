"""Bakes the cloud panorama used by sky.js. Everything is procedural (our own volumetric march), so there is nothing to license.
   Output: one grayscale WebP, three strips stacked: sunlight, sky light, opacity. u = azimuth from north, v = elevation (0 at the bottom)."""
import numpy as np, sys
from PIL import Image
rs = np.random.default_rng(11)
def worley(n, cells):
    pts = rs.random((cells, cells, cells, 3)); g = (np.arange(n) + .5) / n * cells
    X, Y, Z = np.meshgrid(g, g, g, indexing='ij'); X = X.astype('f4'); Y = Y.astype('f4'); Z = Z.astype('f4')
    ix, iy, iz = X.astype(int), Y.astype(int), Z.astype(int); m = np.full(X.shape, 9., 'f4')
    for a in (-1, 0, 1):
        for b in (-1, 0, 1):
            for c in (-1, 0, 1):
                jx, jy, jz = ix + a, iy + b, iz + c; p = pts[jx % cells, jy % cells, jz % cells]
                d = (jx + p[..., 0] - X) ** 2 + (jy + p[..., 1] - Y) ** 2 + (jz + p[..., 2] - Z) ** 2; np.minimum(m, d, out=m)
    return 1 - np.clip(np.sqrt(m), 0, 1)
def perlinish(shape, beta, lo, hi):
    f = np.meshgrid(*[np.fft.fftfreq(s) * s for s in shape], indexing='ij'); k = np.sqrt(sum(a * a for a in f)); k[(0,) * len(shape)] = 1
    s = np.fft.fftn(rs.standard_normal(shape)) * k ** (-beta) * (k >= lo) * (k <= hi); v = np.real(np.fft.ifftn(s)); return ((v - v.mean()) / v.std()).astype('f4')
N = 96
vol = (worley(N, 4) * .55 + worley(N, 8) * .3 + worley(N, 16) * .15).astype('f4'); vol = (vol - vol.min()) / (vol.max() - vol.min())
det = (worley(N, 6) * .5 + worley(N, 12) * .32 + worley(N, 24) * .18).astype('f4'); det = (det - det.min()) / (det.max() - det.min())
cov = perlinish((512, 512), 1.7, 3, 60); cir = perlinish((1024, 1024), 1.9, 4, 300)
def tri(v, p):
    n = v.shape[0]; p = np.mod(p, 1) * n; i = p.astype(int); f = (p - i).astype('f4'); i %= n; j = (i + 1) % n; x, y, z = f[..., 0], f[..., 1], f[..., 2]
    def g(a, b, c): return v[a[..., 0], b[..., 1], c[..., 2]]
    return ((g(i, i, i) * (1 - x) + g(j, i, i) * x) * (1 - y) + (g(i, j, i) * (1 - x) + g(j, j, i) * x) * y) * (1 - z) + ((g(i, i, j) * (1 - x) + g(j, i, j) * x) * (1 - y) + (g(i, j, j) * (1 - x) + g(j, j, j) * x) * y) * z
def bi(v, a, b):
    n = v.shape[0]; a = np.mod(a, 1) * n; b = np.mod(b, 1) * n; i = a.astype(int); j = b.astype(int); x = a - i; y = b - j; i %= n; j %= n; k = (i + 1) % n; l = (j + 1) % n
    return (v[i, j] * (1 - x) + v[k, j] * x) * (1 - y) + (v[i, l] * (1 - x) + v[k, l] * x) * y
fb = perlinish((128, 128, 128), 1.75, 2, 40); fb = np.clip(fb * .17 + .5, 0, 1)
B, T = 1300., 3300.
def dens(p, fine=True):
    h = (p[..., 1] - B) / (T - B); c = bi(cov, p[..., 0] / 46000 + .13, p[..., 2] / 46000 + .57)
    s = tri(vol, p / np.array([6100, 6100, 6100.])) * .55 + tri(fb, p / np.array([9000, 7000, 9000.])) * .45
    d = (s - .62 + np.clip(c * .11, -.2, .17) - .22 * np.clip(h, 0, 1) ** 1.3) * 3.2 * np.clip(h / .06, 0, 1)
    if fine:
        q = p / 1900.; e = tri(det, q) * .6 + tri(vol, q * 2.7 + .3) * .4; e = 1 - e if False else e
        d = d - (1 - e) * .55 * np.clip(1 - d, 0, 1)
    return np.clip(d, 0, 1) * ((h > 0) & (h < 1))
W, Hh = 2048, 512
az = (np.arange(W) + .5) / W * 2 * np.pi; v = 1 - (np.arange(Hh) + .5) / Hh; el = np.radians(90 * v ** 1.6)
sa, se = np.radians(258), np.radians(15); sun = np.array([np.sin(sa) * np.cos(se), np.sin(se), -np.cos(sa) * np.cos(se)])
L = np.zeros((Hh, W), 'f4'); A = np.zeros((Hh, W), 'f4'); O = np.zeros((Hh, W), 'f4')
R = 6.371e6
for r0 in range(0, Hh, 32):
    e = el[r0:r0 + 32, None]; D = np.stack([np.cos(e) * np.sin(az)[None], np.sin(e) * np.ones((1, W)), -np.cos(e) * np.cos(az)[None]], -1)
    s = np.sin(e); hit = lambda h: -R * s + np.sqrt((R * s) ** 2 + 2 * R * h + h * h)
    t0, t1 = hit(B), hit(T); t1 = np.minimum(t1, t0 + 14000); n = 72; tr = np.ones(D.shape[:2], 'f4'); li = np.zeros_like(tr); am = np.zeros_like(tr); dt = (t1 - t0) / n
    jit = rs.random(D.shape[:2])
    for k in range(n):
        t = t0 + (k + jit) * dt; p = D * t[..., None]; alt = np.sqrt((p[..., 0] ** 2 + p[..., 2] ** 2) + (p[..., 1] + R) ** 2) - R; p[..., 1] = alt
        d = dens(p)
        if d.max() <= 0: continue
        od = 0
        for q in (60, 160, 340, 700, 1300): od = od + dens(p + sun * q, False) * q * .8
        a = 1 - np.exp(-d * dt * .016); beer = np.exp(-od * .0075) * .75 + np.exp(-od * .0016) * .25; h = np.clip((alt - B) / (T - B), 0, 1)
        li += tr * a * beer; am += tr * a * (.35 + .65 * h ** .6); tr = tr * (1 - a)
    far = np.exp(-np.maximum(t0 - 9000, 0) / 26000); li = li * far; am = am * far; tr = 1 - (1 - tr) * far
    o = 1 - tr
    # thin high streaks behind the cumulus
    q = 9000 / np.maximum(np.sin(e), .05); cx, cz = D[..., 0] * q, D[..., 2] * q
    wx = bi(cov, cx / 120000 + .3, cz / 120000 + .1) * .05; wy = bi(cov, cx / 90000 + .8, cz / 90000 + .4) * .05; U_ = cx * .94 + cz * .34; V_ = cz * .94 - cx * .34
    st = bi(cir, V_ / 60000 + wx, U_ / 260000 + wy) * .5 + bi(cir, V_ / 21000 + wx * 2 + .4, U_ / 120000 + wy * 2) * .3 + bi(cir, V_ / 8000 + .7 + wx * 4, U_ / 60000 + wy * 4) * .16
    pt = bi(cov, cx / 150000 + .7, cz / 150000 + .2); c = np.clip(st * .62 + pt * .30 - .05, 0, 1) ** 1.35 * .72 * np.clip((np.degrees(e) - 3) / 14, 0, 1)
    L[r0:r0 + 32] = li + tr * c * .95; A[r0:r0 + 32] = am + tr * c * .8; O[r0:r0 + 32] = np.clip(o + tr * c, 0, 1)
    print(r0, flush=True)
out = np.vstack([L, A, O]); im = Image.fromarray((np.clip(out, 0, 1) * 255 + .5).astype('u1')); from PIL import ImageFilter
im = im.filter(ImageFilter.MedianFilter(3)).filter(ImageFilter.GaussianBlur(.6)); im.save(sys.argv[1], quality=72, method=6)
