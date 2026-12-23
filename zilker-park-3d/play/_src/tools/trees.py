"""Find every tree crown in the lidar grid and write ../../canopy.js for the game.
  python3 lidar.py park park.npz && python3 -I trees.py park.npz SRC_DIR [aerial.jpg check_dir]
Each tree gets a position, height and crown width that were measured (USGS lidar, flown 2017). Where the newer aerial photo clearly shows open
ground instead of a crown, the tree is dropped as gone. Broad shape comes from the measured height, width and distance to water; species are not
recorded in either source, so the shapes are only the common growth forms (wide and low, rounded, tall by the water, small and dense).
Accuracy: crowns that touch cannot always be told apart, so closed woods are a fair count, not a census. Needs numpy, scipy, shapely, pillow."""
import json, os, sys, gzip, numpy as np
from scipy import ndimage as nd
from scipy.spatial import cKDTree
from PIL import Image, ImageDraw
Image.MAX_IMAGE_PIXELS = None
D = np.load(sys.argv[1]); SRC = sys.argv[2]; X0, Z0 = D['o']; C = 2; KX, KZ = 96145.72, 110855.
g = D['gnd']; g = np.where(g > 900, np.nan, g); ix = nd.distance_transform_edt(np.isnan(g), return_indices=True)[1]; g = nd.minimum_filter(g[tuple(ix)], 3)
veg = D['veg']; H, W = veg.shape; gy = (np.arange(H) + .5) / 4 - .5; gx = (np.arange(W) + .5) / 4 - .5
G = nd.map_coordinates(g.astype(np.float32), np.meshgrid(gy, gx, indexing='ij'), order=1, mode='nearest').astype(np.float32); chm = np.clip(veg - G, 0, 38)
# lone points far above their neighbours are wires, birds or poles, not crowns
low = np.kron(nd.percentile_filter(chm[::2, ::2], 60, 5), np.ones((2, 2), np.float32)); chm = np.where(chm > low + 7, low, chm)
full = nd.grey_closing(chm, 5); mask = nd.binary_opening(nd.gaussian_filter((chm > 2.2).astype(np.float32), 1.2) > .30, iterations=2)
S1, S2 = nd.gaussian_filter(full, 2.2), nd.gaussian_filter(full, 3.6); S = np.where(S2 > 9, S2, S1)
# tops: highest within a reach that grows with height, then neighbours joined when the dip between them is shallow and the joint crown is still round
def climb(S):   # every cell walks uphill to its own top; the tops are numbered
    Sp = np.pad(S + np.random.default_rng(1).random(S.shape).astype(np.float32) * 1e-4, 1, constant_values=-9); best = Sp[1:-1, 1:-1].copy(); I = np.arange(S.size, dtype=np.int64).reshape(S.shape); to = I.copy()
    for dj in (-1, 0, 1):
        for di in (-1, 0, 1):
            v = Sp[1 + dj:S.shape[0] + 1 + dj, 1 + di:S.shape[1] + 1 + di]; m = v > best; best = np.where(m, v, best); to = np.where(m, I + dj * S.shape[1] + di, to)
    to = to.ravel()
    while True:
        t2 = to[to]
        if (t2 == to).all(): break
        to = t2
    u, inv = np.unique(np.where(mask.ravel(), to, -1), return_inverse=True); return inv.reshape(S.shape).astype(np.int32), len(u) - 1, u[1:]
L, n, at = climb(S); h = S.ravel()[at]; o = np.argsort(-h, kind='stable'); T = cKDTree(np.stack([at % W, at // W], 1)[o] / 2.); keep = np.ones(n, bool)
for k, near in enumerate(T.query_ball_point(T.data, np.interp(h[o], [2, 6, 10, 15], [1.8, 2.8, 3.8, 5.0]))):   # tops closer than this to a higher one are part of it
    if any(keep[o[q]] and q < k for q in near): keep[o[k]] = False
print(n, 'tops', keep.sum(), 'kept')
def stats(L, n):
    q = np.arange(1, n + 1); A = np.bincount(L.ravel(), minlength=n + 1)[1:] / 4.; j, i = np.nonzero(L); l = L[j, i]; w = np.maximum(full[j, i], .1)
    sw = np.bincount(l, w, n + 1)[1:] + 1e-9; cx = np.bincount(l, w * i, n + 1)[1:] / sw; cz = np.bincount(l, w * j, n + 1)[1:] / sw; pk = nd.maximum(nd.median_filter(full, 3), L, q); return A, cx, cz, pk
A, cx, cz, pk = stats(L, n)
P = {}
for a, b in ((L[:, :-1], L[:, 1:]), (L[:-1], L[1:])):
    sa, sb = (S[:, :-1], S[:, 1:]) if a.shape[0] == H else (S[:-1], S[1:]); m = (a != b) & (a > 0) & (b > 0); lo, hi = np.minimum(a[m], b[m]), np.maximum(a[m], b[m]); s = np.minimum(sa[m], sb[m]); key = lo.astype(np.int64) * (n + 1) + hi; o = np.argsort(key); key, s = key[o], s[o]; u, st = np.unique(key, return_index=True)
    for k, v, c in zip(u, np.maximum.reduceat(s, st), np.diff(np.append(st, len(s)))): e = P.setdefault(int(k), [0, 0]); e[0] = max(e[0], float(v)); e[1] += int(c)
top = nd.maximum(S, L, np.arange(1, n + 1)); par = list(range(n + 1)); ar = {i + 1: [A[i], cx[i], cz[i], top[i], bool(keep[i])] for i in range(n)}
def find(i):
    while par[i] != i: par[i] = par[par[i]]; i = par[i]
    return i
for k, (sad, edge) in sorted(P.items(), key=lambda t: -t[1][0]):
    a, b = find(k // (n + 1)), find(k % (n + 1))
    if a == b: continue
    p, q = ar[a], ar[b]; t = p[0] + q[0]; r = (t / np.pi) ** .5; d = np.hypot(p[1] - q[1], p[2] - q[2]) / 2; big = min(9.5, 2.0 + .55 * max(p[3], q[3])); weak = q if p[4] and (not q[4] or q[3] <= p[3]) else p
    # one spreading tree: a minor top, or almost no dip and a round joint crown; never wider than a tree that tall really gets
    if (not (p[4] and q[4]) and r < big * 1.15) or min(p[0], q[0]) < 8 or (r < big * 1.15 and min(p[0], q[0]) < .30 * max(p[0], q[0]) and sad > .62 * min(p[3], q[3])) or (sad > .84 * min(p[3], q[3]) and d < r * .98 and r < big and edge / 2 > r * .5): par[b] = a; ar[a] = [t, (p[1] * p[0] + q[1] * q[0]) / t, (p[2] * p[0] + q[2] * q[0]) / t, max(p[3], q[3]), p[4] or q[4]]
root = np.array([0] + [find(i) for i in range(1, n + 1)]); u, inv = np.unique(root, return_inverse=True); L = inv[L]; n = len(u) - 1; A, cx, cz, pk = stats(L, n); print(n, 'crowns after joining')
T = np.stack([X0 + (cx + .5) / C, Z0 + (cz + .5) / C, pk, np.sqrt(A / np.pi)], 1); T = T[(A > 7) & (pk > 2.8)]
kt = cKDTree(T[:, :2]); d, q = kt.query(T[:, :2], k=6); nub = ((d[:, 1:] < T[q[:, 1:], 3] + .6 * T[:, 3:4]) & (T[:, 3:4] < .34 * T[q[:, 1:], 3])).any(1); T = T[~nub]   # nubs on the edge of a big crown are part of it
# ---------- the newer photo: gone since 2017? ----------
import re, base64, io
if len(sys.argv) > 3:
    im = Image.open(sys.argv[3]).convert('RGB'); a = np.asarray(im).astype(np.float32); ih, iw = a.shape[:2]; lum = nd.gaussian_filter(a.mean(2), .8); rg = nd.gaussian_filter(a[..., 0] - a[..., 1], .8)
    px = lambda x, z: ((-97.769 + x / KX + 97.8) / .045 * iw, (30.279 - (30.2668 - z / KZ)) / .027 * ih)
    dark = ((lum < 100) & (rg < 8)).astype(np.float32); X, Z = px(T[:, 0], T[:, 1]); share = np.zeros(len(T)); cnt = 0
    for dx in (-.55, 0, .55):
        for dz in (-.55, 0, .55): share += nd.map_coordinates(dark, [Z + dz * T[:, 3] / 1.07, X + dx * T[:, 3] / 1.08], order=0, mode='nearest'); cnt += 1
    share /= cnt; inside = (X > 0) & (Z > 0) & (X < iw) & (Z < ih); print('crown seen in photo: share of trees with any', (share > .1)[inside].mean(), 'mean share', share[inside].mean()); ring = lambda k: np.mean([nd.map_coordinates(lum, [Z + np.sin(a) * k * T[:, 3] / 1.07, X + np.cos(a) * k * T[:, 3] / 1.08], order=1, mode='nearest') for a in np.arange(0, 6.28, .524)], 0)
    raw = a.mean(2); rough = np.sqrt(np.maximum(0, nd.gaussian_filter(raw ** 2, 2.5) - nd.gaussian_filter(raw, 2.5) ** 2)); rough = nd.map_coordinates(rough, [Z, X], order=1, mode='nearest')   # leaves are rough, mown grass is smooth
    core, rim = (ring(.25) + ring(.55)) / 2, ring(1.7); gone = inside & (((share < .06) & (T[:, 3] > 1.8)) | ((T[:, 3] > 2.4) & (rough < 7.5) & (core > 76) & (core > rim - 7) & (rim > 76))); print('gone', gone.sum()); GONE = T[gone]; T = T[~gone]
    # planted since 2017: small dark round spots on open park ground, away from every measured crown, road, car park, building and water
    from shapely.geometry import shape, Point; from shapely.ops import transform, unary_union; from shapely.strtree import STRtree; from shapely import contains_xy
    P_ = lambda x, y, z=None: ((np.asarray(x) + 97.769) * KX, (30.2668 - np.asarray(y)) * KZ); load = lambda t: [(p['properties'], transform(P_, shape(p['geometry']))) for p in json.load(open(f'{SRC}/{t}.geojson'))['features']]
    park = unary_union([p.buffer(0) for q, p in load('land_use') if q['names'] == 'Zilker Metropolitan Park']); no = [p.buffer(6) for q, p in load('segment') if p.geom_type == 'LineString' and q['class'] not in ('footway', 'path', 'cycleway', 'steps', 'track', 'pedestrian')] + [p.buffer(5) for q, p in load('building')] + [p.buffer(4) for q, p in load('water') if 'Polygon' in p.geom_type] + [p.buffer(3) for q, p in load('infrastructure') if q['class'] == 'parking'] + [p.buffer(2) for q, p in load('land_use') if q['class'] in ('pitch', 'playground')]; no += [p for q, p in load('land_use') if q['names'] == 'Great Lawn at Zilker Metropolitan Park']; no = unary_union([p for p in no if p.intersects(park)])
    ground = nd.percentile_filter(lum[::4, ::4], 65, 9); ground = nd.zoom(ground, 4, order=1)[:ih, :iw]; ground = np.pad(ground, ((0, ih - ground.shape[0]), (0, iw - ground.shape[1])), mode='edge'); l2, m2 = nd.label((lum < ground - 26) & (lum < 112)); near = cKDTree(T[:, :2]); NEW = []
    for k, sl in enumerate(nd.find_objects(l2)):
        hh, ww = sl[0].stop - sl[0].start, sl[1].stop - sl[1].start
        if not (2 <= hh <= 9 and 2 <= ww <= 9) or max(hh, ww) > 1.9 * min(hh, ww): continue
        ar_ = (l2[sl] == k + 1).sum()
        if ar_ < 5 or ar_ < .55 * hh * ww: continue
        x = ((sl[1].start + ww / 2) / iw * .045 - .031) * KX; z = (30.2668 - (30.279 - (sl[0].start + hh / 2) / ih * .027)) * KZ
        if not contains_xy(park, x, z) or contains_xy(no, x, z): continue
        d, q = near.query([x, z], k=4)
        if any(d < T[q, 3] + 1.2): continue
        r = min(3., (ar_ * 1.16 / np.pi) ** .5 * .85); NEW.append([x, z, 2.2 + r * 1.5, r])
    NEW = np.array(NEW).reshape(-1, 4); print('planted since', len(NEW)); T = np.concatenate([T, NEW])
print(len(T), 'trees; height', np.percentile(T[:, 2], [5, 25, 50, 75, 95]).round(1), 'crown radius', np.percentile(T[:, 3], [5, 25, 50, 75, 95]).round(1)); np.save('trees.npy', T)
# ---------- pack: rows of 8 m from north to south, each from west to east; half meters, crown radius in quarter meters ----------
park_ = [(-700, -620, 900, 560), (-2300, 280, -300, 1420)]; core_ = np.any([(T[:, 0] > a) & (T[:, 1] > b) & (T[:, 0] < c) & (T[:, 1] < d) for a, b, c, d in park_], 0); T = T[core_ | (T[:, 3] > 3.2)]
T = T[(T[:, 0] > X0) & (T[:, 1] > Z0) & (T[:, 0] < X0 + W / 2) & (T[:, 1] < Z0 + H / 2)]; row = ((T[:, 1] - Z0) // 8).astype(int); o = np.lexsort((T[:, 0], row)); T, row = T[o], row[o]; ch = lambda v: ''.join(chr(c) for c in np.where(np.asarray(v) + 35 >= 92, np.asarray(v) + 36, np.asarray(v) + 35)); cols = ['', [], [], []]; px_, pr = 0, 0
for (x, z, h, r), w in zip(T, row):
    while pr < w: cols[0] += '~'; pr += 1; px_ = 0
    q = int(round((x - X0) * 2)); d = q - px_; px_ = q
    while d >= 80: cols[0] += '}'; d -= 80
    cols[0] += ch([d]); cols[1].append(int((z - Z0) % 8 * 2)); cols[2].append(min(80, int(round(h * 2)))); cols[3].append(min(80, int(round(r * 4))))
js = '/* Generated by _src/tools/trees.py from USGS lidar (2017) and aerial imagery: position, height and crown radius of each tree. */\nWD.canopy=' + json.dumps([cols[0], *map(ch, cols[1:])]) + ';\n'
open(__file__.rsplit('/', 3)[0] + '/canopy.js', 'w').write(js); print(len(T), 'written', len(js), 'gzip', len(gzip.compress(js.encode(), 9)))
if len(sys.argv) > 4:
    for name, x, z, w, h in [('lawn', -20, -330, 560, 420), ('tower', -420, -120, 420, 420), ('pool', -400, 180, 480, 300), ('lower', 40, 120, 480, 300), ('lake', 250, -320, 480, 330), ('bend', -1700, 600, 420, 420)]:
        q = 3; a0, b0 = px(x, z); a1, b1 = px(x + w, z + h); c = im.crop((int(a0), int(b0), int(a1), int(b1))).resize((w * q, h * q), 1); d = ImageDraw.Draw(c)
        for t in T:
            if x < t[0] < x + w and z < t[1] < z + h: u, v, r = (t[0] - x) * q, (t[1] - z) * q, t[3] * q; d.ellipse((u - r, v - r, u + r, v + r), outline=(255, 230, 0))
        for t in GONE:
            if x < t[0] < x + w and z < t[1] < z + h: u, v, r = (t[0] - x) * q, (t[1] - z) * q, t[3] * q; d.ellipse((u - r, v - r, u + r, v + r), outline=(255, 0, 0), width=2)
        for t in NEW:
            if x < t[0] < x + w and z < t[1] < z + h: u, v, r = (t[0] - x) * q, (t[1] - z) * q, t[3] * q; d.ellipse((u - r, v - r, u + r, v + r), outline=(0, 255, 255), width=2)
        c.save(f'{sys.argv[4]}/check-{name}.jpg', quality=88)
