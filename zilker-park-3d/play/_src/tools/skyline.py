"""Builds ../skyline-data.js: the real buildings of downtown, the Capitol and the campus, as compact solids.
Usage: python3 -I skyline.py DATA_DIR OUT_JS
DATA_DIR holds building.geojson and building_part.geojson (Overture Maps, release 2026-12-16.0, bbox -97.760,30.245,-97.725,30.295)
and lidar.npz / lidarN.npz (highest return per metre and lowest ground return per 10 m, from USGS_LPC_TX_Central_B1_2017 on s3://usgs-lidar-public).
Footprints and positions are the map's. Heights are the map's; roof steps of buildings that stood in 2017 are measured from the lidar.
Podium splits of newer towers and all facade colours are read off photographs by eye, so they are approximate."""
import json, math, sys, zlib, numpy as np, shapely
from shapely.geometry import shape, Polygon, box
from shapely.affinity import affine_transform, rotate, scale, translate
from scipy.ndimage import median_filter
D, OUT = sys.argv[1], sys.argv[2]
KX, KZ = 96145.72, 110855.
loc = lambda g: affine_transform(g, [KX, 0, 0, -KZ, 97.769 * KX, 30.2668 * KZ])
B = json.load(open(D + "/building.geojson"))["features"]; P = json.load(open(D + "/building_part.geojson"))["features"]
parts = {}
for p in P: parts.setdefault(p["properties"]["building_id"], []).append((loc(shape(p["geometry"])), p["properties"]))
# lidar ------------------------------------------------------------------
class Lid:
    def __init__(s, f):
        d = np.load(f); s.t, s.g = d["top"], d["gnd"]; s.b = [float(v) for v in d["b"]]; R = 6378137; s.mx = lambda lo: lo * math.pi / 180 * R; s.my = lambda la: R * np.log(np.tan(math.pi / 4 + la * math.pi / 360))
    def px(s, x, z): return (s.mx(x / KX - 97.769) - s.mx(s.b[0])) * .8636, (s.my(s.b[3]) - s.my(30.2668 - z / KZ)) * .8636
    def grid(s, g):
        """heights on a 1 m local grid over the bounds of g; None when outside"""
        x0, z0, x1, z1 = g.bounds; X, Z = np.meshgrid(np.arange(x0 + .5, x1), np.arange(z0 + .5, z1)); i, j = s.px(X, Z)
        if i.min() < 0 or j.min() < 0 or i.max() >= s.t.shape[1] or j.max() >= s.t.shape[0]: return None
        i, j = i.astype(int), j.astype(int); G = s.g[(j // 10).clip(0, s.g.shape[0] - 1), (i // 10).clip(0, s.g.shape[1] - 1)]; ok = G < 900
        gd = float(np.percentile(G[ok], 25)) if ok.any() else None
        return X, Z, s.t[j, i], gd
LID = [Lid(D + "/lidar.npz"), Lid(D + "/lidarN.npz")]
def look(g):
    for l in LID:
        r = l.grid(g)
        if r and r[3] is not None: return r
    return None
def poly(mask, X, Z):
    """boolean 1 m grid -> polygons"""
    R = []
    for j in range(mask.shape[0]):
        e = np.flatnonzero(np.diff(np.concatenate([[0], mask[j].astype(np.int8), [0]])))
        for a, b in zip(e[::2], e[1::2]): R.append(box(X[0, 0] + a - .5, Z[j, 0] - .5, X[0, 0] + b - .5, Z[j, 0] + .5))
    g = shapely.unary_union(R).buffer(-1.6, join_style=2).buffer(1.6, join_style=2); return [q for q in getattr(g, "geoms", [g]) if q.area > 45]
def tidy(q, tol=1.5):
    r = q.minimum_rotated_rectangle
    if r.area and q.area / r.area > .90: return r
    s = Polygon(q.exterior).simplify(tol); return s if s.is_valid and len(s.exterior.coords) < 26 else Polygon(q.exterior).simplify(tol * 2)
# solids -------------------------------------------------------------------
OUTS, EST = [], []
def ring(p):
    c = list(p.exterior.coords)[:-1]
    if Polygon(c).exterior.is_ccw: c = c[::-1]
    return c
def solid(style, p, y0, y1, top=None, crown=0):
    """prism of polygon p from y0 to y1; top = [(x,z,y)...] matching ring(p) makes a loft"""
    OUTS.append((style, ring(p) if isinstance(p, Polygon) else p, y0, y1, top))
STY = {}
def sty(name, wall, glass, pat, fw=3., fh=3.6, shine=1.): STY[name] = (len(STY), wall, glass, pat, fw, fh, shine); return name
# pattern: 0 curtain wall, 1 white slab bands, 2 punched windows, 3 vertical piers, 4 chequer of balconies, 5 plain
sty("beige", (.70, .66, .58), (.16, .18, .20), 2); sty("grey", (.52, .52, .50), (.14, .17, .20), 2); sty("brick", (.46, .32, .26), (.13, .14, .16), 2); sty("white", (.78, .77, .73), (.17, .21, .25), 2); sty("glass", (.42, .48, .52), (.13, .22, .30), 0); sty("dark", (.16, .18, .20), (.07, .10, .14), 0); sty("band", (.72, .72, .69), (.14, .20, .25), 1, 6, 3.3); sty("tan", (.56, .45, .34), (.14, .15, .17), 2)
sty("indep", (.86, .88, .90), (.30, .45, .58), 1, 7, 3.4); sty("indcrown", (.80, .74, .64), (.42, .40, .36), 3, 2.6, 30); sty("sail", (.80, .85, .88), (.27, .36, .43), 1, 9, 4.2); sty("fin", (.90, .92, .92), (.8, .84, .86), 5); sty("sixg", (.24, .33, .42), (.13, .21, .29), 0, 1.6, 3.6); sty("sixcrown", (.66, .73, .78), (.52, .60, .66), 3, 1.6, 40); sty("sixbalc", (.18, .20, .23), (.05, .07, .10), 1, 4, 3.4)
sty("repub", (.30, .40, .48), (.12, .20, .27), 0, 1.6, 4.2); sty("atx", (.46, .53, .58), (.13, .20, .27), 3, 5, 3.4); sty("teal", (.42, .54, .58), (.14, .28, .33), 0, 1.6, 3.5); sty("auston", (.48, .60, .66), (.15, .31, .46), 1, 3, 3.6); sty("three60", (.84, .85, .84), (.24, .34, .42), 3, 4.2, 3.2); sty("frost", (.60, .72, .78), (.24, .40, .50), 0, 1.6, 4.0); sty("frostcrown", (.84, .91, .93), (.70, .82, .86), 3, 1.8, 40)
sty("bowie", (.80, .76, .66), (.20, .26, .30), 1, 5, 3.3); sty("spring", (.84, .79, .66), (.20, .30, .34), 1, 4, 3.4); sty("north", (.72, .73, .72), (.09, .13, .17), 0, 5.5, 3.4); sty("seah", (.88, .90, .91), (.18, .36, .46), 1, 6, 3.4); sty("wat", (.80, .84, .86), (.13, .24, .33), 1, 9, 4.2); sty("watres", (.84, .86, .87), (.10, .19, .28), 4, 3.4, 3.5); sty("watcrown", (.84, .80, .70), (.10, .22, .32), 3, 7, 30)
sty("ashton", (.70, .55, .49), (.20, .25, .29), 2, 3.2, 3.3); sty("granite", (.42, .29, .26), (.09, .09, .10), 2, 2.4, 3.9); sty("sjc", (.74, .69, .60), (.10, .10, .11), 2, 3.0, 3.9); sty("roofslate", (.24, .22, .20), (.2, .2, .2), 5); sty("fairm", (.20, .27, .33), (.05, .11, .18), 0, 2.4, 3.6); sty("w", (.74, .80, .84), (.18, .32, .44), 1, 4, 3.5); sty("cap", (.66, .44, .35), (.18, .15, .14), 2, 4.5, 7.); sty("capdome", (.70, .50, .41), (.40, .27, .22), 3, 2.2, 9); sty("lime", (.76, .70, .57), (.20, .19, .17), 2, 3.4, 4.0); sty("utcap", (.74, .66, .50), (.24, .20, .15), 3, 2.4, 9); sty("steel", (.72, .74, .76), (.7, .7, .7), 5); sty("hyatt", (.82, .80, .74), (.13, .14, .15), 1, 9, 3.2); sty("shoal", (.56, .60, .62), (.07, .12, .17), 1, 6, 4.1); sty("umber", (.38, .33, .30), (.15, .16, .18), 2); sty("google", (.22, .32, .42), (.09, .16, .22), 0, 1.8, 4.2)
# names by the first letters of the Overture id
S = {"8f6807a9": "indep", "1b5b46d8": "sail", "568c3409": "sixg", "d4fb58f5": "repub", "19c6c9ad": "atx", "7a86153b": "teal", "851462e3": "auston", "e8d53dc9": "three60", "f267eb20": "frost", "bd87517a": "bowie", "44a18bed": "spring", "73f0de35": "north", "be059819": "wat", "1643988f": "ashton", "a7ff2f7b": "granite", "5e3ec6fe": "sjc", "602ebfec": "fairm", "05803113": "w", "0f5209b1": "cap", "a0af80df": "lime", "3bd0473d": "shoal", "2ce5c49e": "shoal", "c03fbde1": "umber", "8fc3f044": "umber", "c2f876d3": "google", "30273979": "dark", "2bffefc4": "glass", "2b550b25": "glass", "149e9686": "teal", "d9c856e3": "atx", "44355182": "three60", "ea1eca4c": "teal", "c81881c2": "glass", "9f087d74": "dark", "cf0f89a6": "glass", "959f2908": "bowie", "970dd3c4": "glass", "d87382a1": "beige", "db76528d": "beige", "062f30e0": "beige", "ec9a706c": "seah", "cbc863ee": "dark", "ba4eb851": "tan", "3c882eb1": "teal", "f433589a": "dark", "dd47f200": "band", "be0e5d02": "dark", "ac89b7bb": "band", "374819b5": "white", "c423484e": "granite", "72629371": "beige", "ded43455": "beige"}
bid = lambda b: b["properties"]["id"][:8]
def height(p): return p.get("height") or 0
def frac(p, x0, z0, x1, z1):
    """part of p between fractions of its own long axes (0..1 east, 0..1 south) of the street grid (turned 18 degrees)"""
    q = rotate(p, 18, origin=(0, 0)); a, b, c, d = q.bounds; return rotate(q.intersection(box(a + (c - a) * x0, b + (d - b) * z0, a + (c - a) * x1, b + (d - b) * z1)), -18, origin=(0, 0))
def levels(g, H):
    """roof steps from the lidar: [(polygon, y0, y1)], or None when the building is newer than the survey or the numbers disagree"""
    r = look(g)
    if not r: return None
    X, Z, T, gd = r; h = median_filter(T - gd, 5); m = shapely.contains_xy(g, X, Z) & (T > -50); v = h[m]
    if v.size < 60: return None
    t = np.percentile(v, 97)
    if t < 9 or (H and H > 1.35 * t): return None
    # one-dimensional clustering of roof heights
    cs = np.percentile(v, [10, 35, 60, 80, 98]).astype(float)
    for _ in range(12):
        k = np.abs(v[:, None] - cs).argmin(1); cs = np.array([v[k == i].mean() if (k == i).any() else cs[i] for i in range(len(cs))])
    cs = np.sort(cs); out = [cs[0]]; gap = max(3.5, .055 * t)
    for c in cs[1:]:
        if c - out[-1] > gap: out.append(c)
        else: out[-1] = c if c == cs[-1] else (out[-1] + c) / 2
    cs = [c for c in out if c > 5] or [t]; res = []; y0 = 0
    for i, c in enumerate(cs):
        ps = [tidy(g.simplify(1.2))] if i == 0 and out[0] == c else [tidy(q) for q in poly((h > (cs[i - 1] + c) / 2 if i else h > c / 2) & m, X, Z)]
        for q in ps: res.append((q, y0, float(c)))
        if ps: y0 = float(c)
    return res
def leaf(style, a, b, y0, y1, thick, n):
    """upright blade from a to b whose top narrows to a point above the middle"""
    ax, az = a; bx, bz = b; nx, nz = n[0] * thick, n[1] * thick; p = [(ax, az), (bx, bz), (bx - nx, bz - nz), (ax - nx, az - nz)]; mx, mz = (ax + bx) / 2 - nx * .6, (az + bz) / 2 - nz * .6
    if Polygon(p).exterior.is_ccw: p = p[::-1]
    solid(style, p, y0, y1, [(mx + (x - (ax + bx) / 2) * .10, mz + (z - (az + bz) / 2) * .10, y1) for x, z in p])
def cyl(style, x, z, r0, r1, y0, y1, n=16):
    p = [(x + r0 * math.cos(-2 * math.pi * i / n), z + r0 * math.sin(-2 * math.pi * i / n)) for i in range(n)]; solid(style, p, y0, y1, [(x + (a - x) * r1 / r0, z + (b - z) * r1 / r0, y1) for a, b in p])
def loft(style, p, q, y0, y1): solid(style, ring(p), y0, y1, [(x, z, y1) for x, z in ring(q)])
def shrink(p, d): return p.buffer(-d, join_style=2)
def rect(p): return p.minimum_rotated_rectangle
def main(b, gd):
    """special shapes; returns True when done"""
    k = bid(b); g = loc(shape(b["geometry"])); H = height(b["properties"]); pt = parts.get(b["properties"]["id"], []); big = lambda h: next(q for q, r in pt if (r.get("height") or 0) > h)
    if k == "8f6807a9":                # The Independent: four boxes pushed out of line, open screen on top
        r = rect(g); s = shrink(r, 1.6)
        ax = lambda p, a, c: translate(p, a * math.cos(.314) - c * math.sin(.314), a * math.sin(.314) + c * math.cos(.314))
        solid("dark", s, 0, 14); solid("indep", ax(s, 1.8, 0), 14, 64); solid("indep", ax(s, -1.8, -1.5), 64, 108); solid("indep", ax(shrink(r, 2.2), 2.2, 1.2), 110, 166); solid("dark", shrink(r, 5), 108, 110); solid("indep", ax(shrink(r, 3.2), -.4, -.8), 166, 192); solid("indcrown", ax(shrink(r, 5.2), -.4, -.8), 192, H)
    elif k == "1b5b46d8":              # Block 185: a sail, the south edge leaning back to a point on the north side
        c = [min(g.exterior.coords, key=lambda p: sx * (p[0] * math.cos(.314) + p[1] * math.sin(.314)) + sz * (-p[0] * math.sin(.314) + p[1] * math.cos(.314))) for sx, sz in ((1, 1), (-1, 1), (-1, -1), (1, -1))]   # NW, NE, SE, SW
        run = lambda y: 1 - .63 * (y / H) ** 1.2; lean = lambda y: .50 * (y / H) ** 2.5; mix = lambda p, q, t: tuple(p[i] + (q[i] - p[i]) * t for i in (0, 1))
        at0 = lambda y: (c[0], c[1], tuple(c[1][i] + (c[2][i] - c[1][i]) * run(y) for i in (0, 1)), tuple(c[0][i] + (c[3][i] - c[0][i]) * run(y) for i in (0, 1))); at = lambda y: (lambda a: (mix(a[0], a[1], lean(y)), a[1], a[2], mix(a[3], a[2], lean(y))))(at0(y)); N = 14; ys = [i / N * 168 for i in range(N + 1)]
        for u, v in zip(ys, ys[1:]): solid("sail", list(at(u)), u, v, [(x, z, v) for x, z in at(v)])
        # the west wall is a white-edged shell that runs on above the flat roof to a point at its south end
        ex = lambda p, q, d: (p[0] + (q[0] - p[0]) / math.dist(p, q) * d, p[1] + (q[1] - p[1]) / math.dist(p, q) * d)
        for u, v in list(zip(ys, ys[1:])) + [(168, H)]:
            a, c2 = at(u), at(v); f = lambda a: [a[0], ex(a[0], a[1], 1.2), ex(ex(a[3], a[2], 1.2), ex(a[0], a[1], 1.2), -1.5), ex(a[3], a[0], -1.5)]
            if u < 168: w = lambda a: [ex(a[3], a[0], .5), ex(ex(a[3], a[2], 1.6), ex(a[0], a[1], 1.6), .5), ex(ex(a[3], a[2], 1.6), ex(a[0], a[1], 1.6), -1.8), ex(a[3], a[0], -1.8)]; solid("fin", w(a), u, v, [(x, z, v) for x, z in w(c2)])
            else: t = f(c2); solid("fin", f(a), u, v, [(*t[0], 172), (*t[1], 172), (*t[2], H), (*t[3], H)])
    elif k == "568c3409":              # Sixth and Guadalupe
        for q, r in pt:
            if height(r) and height(r) < 100: solid("glass", tidy(q), 0, height(r))
        t = big(200); tw = frac(t, 0, .16, 1, 1).simplify(1); hi = frac(t, 0, .30, .84, 1).simplify(1); solid("sixg", tw, 0, 96); solid("sixbalc", shrink(tw, 1.5), 96, 101); solid("sixg", tw, 101, 244); solid("sixg", hi, 244, 252); solid("sixcrown", hi, 252, 268); rr = lambda a, b, c, d: rotate(box(a, b, c, d), -18, origin=(0, 0)); q = rotate(hi, 18, origin=(0, 0)).bounds; m = (q[0] + q[2]) / 2; w = (q[2] - q[0]) * .24
        solid("sixbalc", rr(m - w, q[1] - 5, m + w, q[3] + 5).intersection(hi.buffer(.5, join_style=2)), 101, 252)
    elif k == "f267eb20":              # Frost Bank Tower: measured steps, then the folded glass crown
        L = levels(g, 0); tw = rect(max((q for q, y0, y1 in L if y1 > 70), key=lambda q: q.area)); pod = [(q, y0, y1) for q, y0, y1 in L if y1 < 70]
        for q, y0, y1 in pod: solid("sjc", q, y0, y1)
        y0 = max([y for *_, y in pod], default=0); tw = tw if tw.area < 2300 else shrink(tw, 3); c = tw.buffer(-4, join_style=2).buffer(4, join_style=3); s2 = shrink(tw, 3).buffer(-4, join_style=2).buffer(4, join_style=3)
        solid("frost", c, y0, 104); solid("frost", s2, 104, 118); loft("frostcrown", shrink(tw, 4.5), shrink(tw, 9), 118, 139); loft("frostcrown", shrink(tw, 9), shrink(tw, 14.5), 139, 152)
        for d, a, h in ((3.2, 116, 141), (7.6, 122, 157)):
            R = ring(shrink(tw, d)); cx, cz = tw.centroid.x, tw.centroid.y
            for i in range(4):
                p0, p1 = R[i], R[(i + 1) % 4]; m = ((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2); l = math.hypot(m[0] - cx, m[1] - cz); n = ((m[0] - cx) / l, (m[1] - cz) / l)
                for u, v in ((0, .5), (.5, 1)): e = lambda t: (p0[0] + (p1[0] - p0[0]) * t, p0[1] + (p1[1] - p0[1]) * t); leaf("frostcrown", e(u), e(v), a, h, 7.5, n)
    elif k == "851462e3":              # The Austonian: rounded shaft, curved screen standing above the roof
        L = levels(g, 0); t = [q for q, y0, y1 in L if y1 > 120]; low = [(q, a, c) for q, a, c in L if c <= 120]; tw = max(t, key=lambda q: q.area); r = rect(tw); R = ring(r)
        for q, a, c in low: solid("white", q, a, c)
        cx, cz = r.centroid.x, r.centroid.y; e = sorted(((math.dist(R[i], R[(i + 1) % 4]), R[i], R[(i + 1) % 4]) for i in range(4)), key=lambda v: v[0]); la, sa = e[-1][0] / 2, e[0][0] / 2; an = math.atan2(e[-1][2][1] - e[-1][1][1], e[-1][2][0] - e[-1][1][0])
        def el(f, n=20):
            o = []
            for i in range(n): w = -2 * math.pi * i / n; c, s = math.cos(w), math.sin(w); u = la * f * math.copysign(abs(c) ** .72, c); v = sa * f * math.copysign(abs(s) ** .72, s); o.append((cx + u * math.cos(an) - v * math.sin(an), cz + u * math.sin(an) + v * math.cos(an), u))
            return o
        y0 = max([c for *_, c in low], default=0); p = el(1); solid("auston", [q[:2] for q in p], y0, 190); p = el(.90); solid("auston", [q[:2] for q in p], 190, 199); p = el(.88); solid("sixcrown", [q[:2] for q in p], 199, 208, [(x, z, 203 + 5 * (u / (la * .88)) ** 2) for x, z, u in p])
    elif k == "e8d53dc9":              # 360: ribbed shaft, notched top, mast
        L = levels(g, 0)
        for q, a, c in L: solid("three60" if c > 60 else "white", q, a, c)
        s = min((q for q, _ in pt), key=lambda q: q.area).centroid; m = max(c for *_, c in L); top_ = max((q for q, a, c in L if c == m), key=lambda q: q.area); u = ring(rect(top_)); zs = sorted(z for _, z in u); solid("three60", u, m, m + 1, [(x, z, m + (8 if z > (zs[1] + zs[2]) / 2 else .5)) for x, z in u]); s = translate(s, 1, -4); solid("three60", box(s.x - 4, s.y - 4, s.x + 4, s.y + 4), m - 20, 154); cyl("steel", s.x, s.y, 1.6, .3, 154, 172, 6)
    elif k == "be059819":              # Waterline: terraced podium, office shaft leaning in, open floor, residences, frame on top
        lo, t = next(q for q, r in pt if not height(r)), scale(rect(big(200)), .92, .92); f = g.simplify(2)
        solid("dark", rect(lo).intersection(g).simplify(2) if lo.is_valid else rect(lo), 0, 58); solid("dark", f.convex_hull.intersection(f).simplify(2), 0, 30)
        loft("wat", scale(t, 1.24, 1.24), scale(t, 1.06, 1.06), 42, 176); solid("dark", shrink(t, 3), 176, 184); solid("watres", shrink(t, .5), 184, 297); solid("watcrown", shrink(t, .5), 297, 310); solid("white", scale(t, 1.03, 1.03), 310, 311.5)
    elif k == "5e3ec6fe":              # San Jacinto Center: pyramid roof
        L = levels(g, 0)
        for q, a, c in L: solid("sjc", q, a, min(c, 88))
        t = rect(L[0][0]); loft("roofslate", scale(t, .62, .5), scale(t, .06, .06), 86, 97)
    elif k == "0f5209b1":              # Capitol
        for q, r in pt:
            h = height(r)
            if 0 < h < 60: solid("cap", tidy(q), 0, h)
        c = big(70).centroid; x, z = c.x, c.y; cyl("cap", x, z, 17, 17, 28, 42, 20); cyl("capdome", x, z, 15, 14, 42, 60, 20); r0, y0 = 13.6, 60
        for i in range(1, 7): a = i / 6 * 1.35; r1, y1 = 13.6 * math.cos(a), 60 + 17 * math.sin(a); cyl("capdome", x, z, r0, r1, y0, y1, 20); r0, y0 = r1, y1
        cyl("capdome", x, z, 3, 2.8, 75, 84, 10); cyl("capdome", x, z, 2.6, .4, 84, 88, 10); cyl("steel", x, z, .8, .4, 88, 92, 6)
    elif k == "a0af80df":              # University of Texas Tower
        c = big(90).centroid; x, z = c.x, c.y; q = rect(next(q for q, r in pt if height(r) == 72)); w = rect(next(q for q, r in pt if height(r) == 23)); solid("lime", tidy(g), 0, 20); solid("lime", w, 0, 23); solid("lime", q, 20, 72); solid("utcap", shrink(q, 2), 72, 81); solid("lime", shrink(q, 3.4), 81, 86); t = shrink(q, 3.8); loft("roofslate", t, scale(t, .12, .12), 86, 94)
    elif k == "602ebfec":              # Fairmont: slab, stepped, with its mast
        L = levels(g, 0); t = max((v for v in L), key=lambda v: v[2])
        for q, a, c in L: solid("fairm" if c > 45 else "grey", q, a, min(c, 160))
        c = t[0].centroid; cyl("steel", c.x, c.y, 1.4, .3, min(t[2], 160), 176, 6)
    else: return False
    return True
# podium heights and tower shares of towers newer than the survey, judged from photographs: id: (podium m, x0, z0, x1, z1 share of the footprint, crown style or None, crown m)
SPLIT = {"d4fb58f5": (58, .20, 0, 1, .40, None, 0), "c81881c2": (28, 0, 0, 1, .72, None, 0), "2b550b25": (48, 0, .10, 1, .92, None, 0), "19c6c9ad": (22, 0, 0, 1, 1, "sixcrown", 10), "7a86153b": (44, .04, 0, .96, .86, "dark", 6), "149e9686": (34, 0, 0, 1, .9, "dark", 5), "44355182": (30, 0, 0, 1, .66, None, 0), "ea1eca4c": (24, 0, 0, 1, .8, "dark", 5), "9f087d74": (26, 0, 0, 1, .72, "dark", 4), "cf0f89a6": (20, 0, 0, 1, 1, None, 0), "3c882eb1": (24, 0, 0, 1, .9, None, 0), "30273979": (32, 0, 0, 1, 1, None, 0), "270329fa": (22, 0, 0, 1, .62, None, 0)}
MEAS = {"be0e5d02": 134}       # Vesper: the map gives 7.9 m; 134 m measured on a photograph whose camera was solved from eleven known roof corners
n = [0, 0, 0]
for b in B + [{"properties": {"id": i}, "geometry": None} for i in parts if i not in {q["properties"]["id"] for q in B}]:
    p = b["properties"]
    if b["geometry"] is None:
        g = shapely.unary_union([q for q, _ in parts[p["id"]]]); p = {"id": p["id"], "height": 0, "num_floors": 0}
    else: g = loc(shape(b["geometry"]))
    if g.geom_type != "Polygon": g = max(g.geoms, key=lambda q: q.area)
    c = g.centroid
    if c.x < 1040 and -900 < c.y < 1500: continue
    k = p["id"][:8]; H = height(p); fl = p.get("num_floors") or 0; pt = parts.get(p["id"], []); H = max([H] + [height(r) for _, r in pt]); area = g.area
    H = MEAS.get(k, H)
    if (H < 16 or H < 20 and area < 900) and fl < 8 and k not in S: continue
    if area < 130 and k not in S: continue
    r = look(g); gd = r[3] if r else None
    mark = len(OUTS); st = S.get(k)
    if not st:
        h = zlib.crc32(p["id"].encode()); pal = ["glass", "band", "grey", "white", "beige", "tan"] if (H > 45) else ["beige", "grey", "brick", "white", "tan", "beige", "grey", "band"]; st = pal[h % len(pal)]
    if b["geometry"] is not None and main(b, gd): n[0] += 1
    else:
        L = levels(g, H)
        if L and max(v[2] for v in L) < 38 and k not in S: solid(st, tidy(g.simplify(1.5), 2), 0, max(L, key=lambda v: v[0].area)[2] if len(L) < 3 else sorted(v[2] for v in L)[len(L) // 2]); n[1] += 1
        elif L:
            top = max(v[2] for v in L)
            for q, y0, y1 in L: solid(st, q, y0, y1)
            n[1] += 1
        else:
            tall = [(q, height(r)) for q, r in pt if height(r) > 20] or [(q, max(H, (r.get("num_floors") or 0) * 3.3)) for q, r in pt if (r.get("num_floors") or 0) > 12]
            if H < fl * 2.4: H2 = max([h for _, h in tall] + [0]) or fl * 3.3; EST.append(((p.get("names") or k), fl, round(H2))) if not any(height(r) > 60 for _, r in pt) else None; H = H2
            if k in SPLIT:
                pod, x0, z0, x1, z1, cr, ch = SPLIT[k]; t = frac(g, x0, z0, x1, z1).simplify(1); solid("grey" if st in ("dark", "repub") else st, g.simplify(1), 0, pod); solid(st, t, pod, H - ch)
                if cr: solid(cr, shrink(t, 1.2 if cr == "dark" else 0), H - ch, H)
            elif tall and sum(q.area for q, _ in tall) < .8 * area:
                solid(st, g.simplify(1.2), 0, min(22, H * .25))
                for q, h in tall: solid(st, tidy(q), 0, h)
            else: solid(st, tidy(g, 1.2 if H > 40 else 2), 0, H)
            n[2] += 1
    z0 = (gd - 130) if gd is not None else 14
    for i in range(mark, len(OUTS)): OUTS[i] = OUTS[i] + (z0,)
# write: header style table, then one int list per solid in decimetres: style, base, y0, y1, count, x,z (first absolute, then differences), [top dx,dz,y]
R = lambda v: int(round(v * 10)); num = []; pts = 0
for s, p, y0, y1, top, z0 in OUTS:
    p = [(R(x), R(z)) for x, z in (ring(p) if isinstance(p, Polygon) else p)]; num += [STY[s][0], R(z0), R(y0), R(y1), len(p) * (-1 if top else 1)]; a = (0, 0); pts += len(p)
    for q in p: num += [q[0] - a[0], q[1] - a[1]]; a = q
    if top:
        for (x, z, y), q in zip(top, p): num += [R(x) - q[0], R(z) - q[1], R(y)]
st = [[*[round(v * 255) for v in w], *[round(v * 255) for v in gl], pat, fw, fh] for _, w, gl, pat, fw, fh, _ in STY.values()]
open(OUT, "w").write("/* Generated by tools/skyline.py from Overture Maps buildings (ODbL, © OpenStreetMap contributors) and USGS lidar. */\nexport const STYLES = %s;\nexport const SOLIDS = \"%s\";\n" % (json.dumps(st, separators=(",", ":")), " ".join(map(str, num))))
json.dump([(s, [list(q) for q in (ring(p) if isinstance(p, Polygon) else p)], y0, y1, top, z0) for s, p, y0, y1, top, z0 in OUTS], open(D + "/solids.json", "w"))
print("special %d, lidar steps %d, map only %d, solids %d, corners %d, bytes %d" % (*n, len(OUTS), pts, len(num) * 3)); print("no height in the map, floors x 3.3 m used:", *EST, sep="\n  ")
