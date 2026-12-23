#!/usr/bin/env python3
"""Builds ../../world.js, the game's map data.

  python3 world.py MAPDATA_DIR DEM_MOSAIC.npz ../../../zdata.js

MAPDATA_DIR  GeoJSON extracts of Overture Maps / OpenStreetMap (water, segment, building, place, infrastructure, land, land_use)
DEM_MOSAIC   Terrarium elevation tiles (zoom 15) stitched into one array, for the ground west and south of the lidar grid
zdata.js     the 2.2 km lidar grid already used by the 3D map page
Output coordinates: half meters east (x) and south (z) of 30.2668, -97.769, delta coded along each line. Needs numpy and shapely."""
import sys, json, re, base64, math, collections
import numpy as np
from shapely.geometry import shape, box, LineString, Polygon, Point, MultiPolygon
from shapely.ops import unary_union, linemerge, transform
SRC, MOS, ZD = sys.argv[1:4]
LAT0, LON0, MLAT, MLON = 30.2668, -97.769, 110855, 96145.72
X0, Z0, X1, Z1, CELL = -2400, -900, 1040, 1500, 4
P = lambda x, y, z=None: ((np.asarray(x) - LON0) * MLON, (LAT0 - np.asarray(y)) * MLAT)
W = box(X0, Z0, X1, Z1)
def load(t):
    for f in json.load(open(f'{SRC}/{t}.geojson'))['features']:
        g = transform(P, shape(f['geometry']))
        if not g.is_valid: g = g.buffer(0)
        yield f['properties'], g
L = {t: list(load(t)) for t in ['water', 'segment', 'building', 'infrastructure', 'land', 'land_use']}
def polys(g):
    if g.is_empty: return []
    if g.geom_type == 'Polygon': return [g]
    return [p for q in getattr(g, 'geoms', []) for p in polys(q)]
def lines(g):
    if g.is_empty: return []
    if g.geom_type in ('LineString', 'LinearRing'): return [LineString(g.coords)]
    return [p for q in getattr(g, 'geoms', []) for p in lines(q)]
def enc(c, close=False):
    c = [(round(x * 2), round(z * 2)) for x, z in c]
    if close and c[0] == c[-1]: c = c[:-1]
    o = [c[0]]
    for p in c[1:]:
        if p != o[-1]: o.append(p)
    r = [o[0][0], o[0][1]]
    for a, b in zip(o, o[1:]): r += [b[0] - a[0], b[1] - a[1]]
    return r
def area(gs, tol=.6, mina=30):
    o = []
    for g in gs:
        for p in polys(g.intersection(W)):
            if p.area < mina: continue
            p = p.simplify(tol)
            o.append(enc(p.exterior.coords, True))
    return o
D = {}
names = []
def nm(n):
    if not n: return -1
    if n not in names: names.append(n)
    return names.index(n)
def pick(t, f): return [g for p, g in L[t] if f(p)]
def lu(*n): return pick('land_use', lambda p: p['names'] in n)

# ---------- water ----------
lake = unary_union(pick('water', lambda p: p['names'] == 'Lady Bird Lake' and p['class'] == 'reservoir'))
creek = unary_union([g for p, g in L['water'] if p['names'] == 'Barton Creek' and g.geom_type == 'Polygon'])
pool = [g for p, g in L['water'] if p['names'] == 'Barton Springs Pool' and g.geom_type == 'Polygon'][0]
delta = [g for p, g in L['water'] if p['class'] == 'stream' and g.geom_type == 'Polygon' and p['names'] != 'Barton Creek']
D['lake'] = area([lake, *delta], .4)
def holes(g): return [Polygon(r) for p in polys(g.intersection(W)) for r in p.interiors if Polygon(r).area > 20]
D['isle'] = [enc(h.exterior.coords, True) for h in holes(lake) + holes(creek)]
D['creek'] = area([creek], .3)
D['pool'] = enc(pool.exterior.coords, True)
D['ponds'] = area([g for p, g in L['water'] if g.geom_type == 'Polygon' and (p['class'] in ('pond', 'water') and p['names'] != 'Barton Springs Pool')], .3, 15)
D['swim'] = area(pick('water', lambda p: p['class'] == 'swimming_pool') + pick('water', lambda p: p['names'] == 'Deep Eddy Pool'), .4, 25)
up = max((g for p, g in L['water'] if p['names'] == 'Barton Creek' and g.geom_type == 'LineString'), key=lambda g: g.length)
up = max(lines(up.intersection(W)), key=lambda g: g.length)
if up.coords[0][0] < up.coords[-1][0]: up = LineString(list(up.coords)[::-1])   # from the pool upstream
D['brooks'] = [{'n': nm(p['names']), 'p': enc(l.simplify(.8).coords)} for p, g in L['water'] if g.geom_type == 'LineString' and p['class'] in ('stream', 'river') and p['names'] not in ('Barton Creek', 'Colorado River') for l in lines(g.intersection(W)) if l.length > 15]

# ---------- ground ----------
m = np.load(MOS); M, tx0, ty0 = m['M'], int(m['x0']), int(m['y0']); n15 = 2 ** 15
def tiles(x, z):
    lon, lat = LON0 + x / MLON, np.radians(LAT0 - z / MLAT)
    fx = ((lon + 180) / 360 * n15 - tx0) * 256 - .5; fy = ((1 - np.arcsinh(np.tan(lat)) / math.pi) / 2 * n15 - ty0) * 256 - .5
    i, j = np.floor(fx).astype(int), np.floor(fy).astype(int); u, v = fx - i, fy - j
    return (M[j, i] * (1 - u) + M[j, i + 1] * u) * (1 - v) + (M[j + 1, i] * (1 - u) + M[j + 1, i + 1] * u) * v
DX, DZ = 25, 20   # the tiles sit about 30 m off the lidar grid; this shift gives the best match over the whole overlap
raw = np.frombuffer(base64.b64decode(re.search(r'"?dem"?\s*:\s*"([^"]+)"', open(ZD).read()).group(1)), '<u2').reshape(451, 451) / 10 + 100
def lidar(x, z):
    fx, fz = np.clip((x + 1100) / (2200 / 450), 0, 449.999), np.clip((z + 1100) / (2200 / 450), 0, 449.999); i, j = fx.astype(int), fz.astype(int); u, v = fx - i, fz - j
    return (raw[j, i] * (1 - u) + raw[j, i + 1] * u) * (1 - v) + (raw[j + 1, i] * (1 - u) + raw[j + 1, i + 1] * u) * v
gx, gz = np.arange(X0, X1 + 1, CELL, float), np.arange(Z0, Z1 + 1, CELL, float); X, Z = np.meshgrid(gx, gz)
T = tiles(X + DX, Z + DZ); inside = np.minimum.reduce([X + 1100, 1100 - X, Z + 1100, 1100 - Z]); k = np.clip(inside / 90, 0, 1); k = k * k * (3 - 2 * k)
# carry the lidar's height offset a little way past its edge so the join is smooth
off = lidar(X, Z) - tiles(np.clip(X, -1100, 1100) + DX, np.clip(Z, -1100, 1100) + DZ); fade = np.exp(-np.maximum(0, -inside) / 90.)
H = np.where(inside > 0, lidar(X, Z) * k + (T + np.clip(off, -4, 4)) * (1 - k), T + np.clip(off, -4, 4) * fade)
D['grid'] = {'x0': X0, 'z0': Z0, 'cell': CELL, 'nx': H.shape[1], 'nz': H.shape[0], 'base': 100}
Q = np.round((H - 100) * 10).astype(int)
pad = np.zeros((Q.shape[0] + 1, Q.shape[1] + 1), int); pad[1:, 1:] = Q; pred = pad[:-1, 1:] + pad[1:, :-1] - pad[:-1, :-1]; pred[0] = pad[1, :-1]; pred[:, 0] = pad[:-1, 1]
R = (Q - pred).ravel(); R[0] = Q[0, 0]
AL = ''.join(chr(c) for c in range(35, 127) if chr(c) not in '\\"~')   # one character per sample, ~ escapes big steps
B = len(AL) // 2
out = []
for r in R.tolist(): out.append(AL[r + B] if -B <= r < B else '~%s%s%s' % (AL[(r + 100000) // 6400 % 80], AL[(r + 100000) // 80 % 80], AL[(r + 100000) % 80]))
D['dem'] = ''.join(out); D['al'] = AL
print('dem', len(D['dem']), 'escapes', D['dem'].count('~'), 'range', H.min(), H.max())
def hs(x, z):
    fx, fz = np.clip((x - X0) / CELL, 0, H.shape[1] - 1.001), np.clip((z - Z0) / CELL, 0, H.shape[0] - 1.001); i, j = int(fx), int(fz); u, v = fx - i, fz - j
    return (H[j, i] * (1 - u) + H[j, i + 1] * u) * (1 - v) + (H[j + 1, i] * (1 - u) + H[j + 1, i + 1] * u) * v
# creek surface above the pool: lowest ground across the channel, never falling as you go upstream
S = np.arange(0, up.length, 12); lv = []; lowx = []
for s in S:
    a, b = up.interpolate(max(0, s - 6)), up.interpolate(min(up.length, s + 6)); dx, dz = b.x - a.x, b.y - a.y; l = math.hypot(dx, dz) or 1; c = up.interpolate(s)
    prof = [(hs(c.x - dz / l * t, c.y + dx / l * t), t) for t in range(-26, 27, 2)]; h, t = min(prof); lv.append(h); lowx.append(t)
lv = np.array(lv); sm = np.array([np.median(lv[max(0, i - 4):i + 5]) for i in range(len(lv))]); sm = np.minimum.accumulate(sm[::-1])[::-1]; sm = np.maximum(np.maximum.accumulate(np.maximum(sm, 132.2)), 132.2); sm = np.convolve(np.pad(sm, 4, 'edge'), np.ones(9) / 9, 'valid')
print('creek levels', [round(float(x), 1) for x in sm[::12]], 'offset of low point', np.round(np.array(lowx)[::8]))
D['up'] = {'p': enc([(up.interpolate(s).x, up.interpolate(s).y) for s in S]), 'y': [round(float(y) * 10) for y in sm]}

# ---------- roads, trails, rails ----------
WID = {'motorway': 11, 'primary': 11, 'secondary': 10, 'tertiary': 8.5, 'residential': 7, 'unclassified': 6.5, 'living_street': 6, 'service': 4.6}
PW = {'cycleway': 3.0, 'footway': 1.8, 'path': 1.5, 'steps': 1.8, 'track': 2.6, 'pedestrian': 3}
br = [g for p, g in L['infrastructure'] if p['class'] == 'bridge' and g.geom_type == 'LineString']; brz = unary_union([g.buffer(.6) for g in br])
roads, paths, rail, mini, bridges = collections.OrderedDict(), [], [], [], []
CL = list(WID); PC = list(PW)
for p, g in L['segment']:
    c = p['class']
    if p['subtype'] == 'rail':
        for l in lines(g.intersection(W)): (mini if p['names'] in ('Zilker Eagle', 'Zilker Metro Loop') else rail).append(l)
        continue
    if p['names'] == 'Zilker Eagle': mini.append(g); continue
    if c == 'unknown': c = 'motorway' if 'Mopac Exp' in (p['names'] or '') else 'residential' if p['names'] else 'service'
    for l in lines(g.intersection(W)):
        if l.length < 3: continue
        if c in WID:
            b = l.intersection(brz); land = l.difference(brz)
            for s in lines(b):
                if s.length > 5: bridges.append({'w': WID[c], 'c': CL.index(c), 'n': nm(p['names']), 'p': enc(s.simplify(.4).coords)})
            for s in lines(land): roads.setdefault((c, p['names']), []).append(s)
        elif c in PW:
            for s in lines(l.intersection(brz)):
                if s.length > 5: bridges.append({'w': PW[c] + .8, 'c': -1, 'n': nm(p['names']), 'p': enc(s.simplify(.3).coords)})
            paths.append((c, p['names'], l))
def join(ls):
    m = linemerge(ls) if len(ls) > 1 else ls[0]
    return lines(m)
D['roads'] = [{'c': CL.index(c), 'w': WID[c], 'n': nm(n), 'p': enc(l.simplify(.6).coords)} for (c, n), ls in roads.items() for l in join(ls)]
pg = collections.OrderedDict()
for c, n, l in paths: pg.setdefault((c, n), []).append(l)
D['paths'] = [{'c': PC.index(c), 'w': PW[c], 'n': nm(n), 'p': enc(l.simplify(.35).coords)} for (c, n), ls in pg.items() for l in join(ls)]
D['bridges'] = bridges; D['rail'] = [enc(l.simplify(.5).coords) for l in join(rail)]
D['mini'] = [enc(l.simplify(.3).coords) for l in sorted(join(mini), key=lambda l: -l.length)]
print('mini', [(round(l.length), l.bounds) for l in join(mini)])

# ---------- buildings ----------
bl = []
play = box(-2350, -420, 760, 1460)
for p, g in L['building']:
    for q in polys(g):
        if q.area < 14 or not W.contains(q.centroid): continue
        h = p['height'] or {'house': 5.5, 'detached': 5.5, 'cabin': 3.4, 'shelter': 3.2, 'roof': 3.6, 'carport': 2.7}.get(p['class'], 5.5)
        bl.append({'h': round(float(h) * 2), 'n': nm(p['names']) if q.within(box(-700, -700, 800, 460)) else -1, 'p': enc(q.simplify(.7).exterior.coords, True)})
D['bldg'] = bl
D['open'] = [i for i, (b) in enumerate(bl) if 0]

# ---------- land ----------
z, gb = unary_union(lu('Zilker Metropolitan Park')), unary_union(lu('Barton Creek Greenbelt'))
D['zilker'] = area([z], .5); D['greenbelt'] = area([gb], .5); D['garden'] = area(lu('Zilker Botanical Garden'), .4)
D['lawn'] = area(lu('Great Lawn at Zilker Metropolitan Park'), .3)
D['parks'] = area([g for p, g in L['land_use'] if p['class'] in ('park', 'dog_park', 'recreation_ground') and p['names'] not in ('Zilker Metropolitan Park', 'Barton Creek Greenbelt')], 1)
D['wood'] = area([g for p, g in L['land'] if p['class'] in ('wood', 'forest', 'scrub')], .8)
D['grass'] = area([g for p, g in L['land'] if p['class'] in ('grassland',)] + [g for p, g in L['land_use'] if p['class'] in ('grass',) and p['names'] != 'Great Lawn at Zilker Metropolitan Park'], .8)
D['wet'] = area([g for p, g in L['land'] if p['class'] in ('wetland',)], .8)
D['rock'] = area([g for p, g in L['land'] if p['class'] in ('bare_rock', 'shingle')], .3)
D['pitch'] = area([g for p, g in L['land_use'] if p['class'] == 'pitch' and 'olly' not in (p['names'] or '')], .5); D['sand'] = area([g for p, g in L['land_use'] if 'olly' in (p['names'] or '')], .3)
D['play'] = area([g for p, g in L['land_use'] if p['class'] == 'playground'], .4)
D['parking'] = area([g for p, g in L['infrastructure'] if p['class'] == 'parking' and 'arage' not in (p['names'] or '')], .5)
D['resid'] = area([unary_union([g.buffer(.5) for p, g in L['land_use'] if p['class'] == 'residential'])], 2.5); D['commercial'] = area([g for p, g in L['land_use'] if p['class'] in ('commercial', 'retail', 'industrial', 'school')], 1.5)
pts = lambda t, c: enc([(g.x, g.y) for p, g in L[t] if p['class'] == c and g.geom_type == 'Point' and W.contains(g)])
D['trees'] = pts('land', 'tree'); D['bench'] = pts('infrastructure', 'bench'); D['lamp'] = pts('infrastructure', 'street_lamp'); D['fount'] = pts('infrastructure', 'drinking_water')
D['dams'] = [enc(l.coords) for p, g in L['infrastructure'] if p['class'] in ('dam', 'weir') for l in lines(g.intersection(W))]
D['names'] = names
js = json.dumps(D, separators=(',', ':'), ensure_ascii=False)
OUT = __file__.rsplit('/', 3)[0] + '/world.js' if '/' in __file__ else '../../world.js'
open(OUT, 'w').write('/* Generated by _src/tools/world.py. Map data © OpenStreetMap contributors (ODbL), Overture Maps. Elevation: USGS 3DEP. */\nconst WD=' + js + ';\n')
import gzip
for k_ in D: print(k_, len(D[k_]) if hasattr(D[k_], '__len__') else '', len(json.dumps(D[k_], separators=(',', ':'))))
b = open(OUT, 'rb').read(); print('world.js', len(b), 'gzip', len(gzip.compress(b, 9)))
