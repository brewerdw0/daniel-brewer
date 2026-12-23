"""Grid the public USGS lidar (2017) into small arrays for skyline.py and trees.py.
  python3 lidar.py city lidar.npz  -97.7565 30.2525 -97.7325 30.2765     downtown, as skyline.py reads it
  python3 lidar.py city lidarN.npz -97.7525 30.2760 -97.7300 30.2900     Capitol and campus
  python3 lidar.py park park.npz                                         the whole playable rectangle on the game's own meter grid
Source: s3://usgs-lidar-public/USGS_LPC_TX_Central_B1_2017_LAS_2019 (public domain, anonymous read). Needs numpy, laspy[lazrs], pyarrow.
Behind a proxy set HTTPS_PROXY, and SSL_CERT_FILE when it has its own certificate."""
import concurrent.futures as cf, io, json, math, os, sys
from urllib.parse import urlparse
import laspy, numpy as np, pyarrow.fs as fs
ROOT = "usgs-lidar-public/USGS_LPC_TX_Central_B1_2017_LAS_2019/"; R = 6378137; KX, KZ = 96145.72, 110855.; SCALE = .8636   # SCALE: true meters per web mercator meter here
opt = {}
if os.environ.get("HTTPS_PROXY"): u = urlparse(os.environ["HTTPS_PROXY"]); opt["proxy_options"] = {"scheme": "http", "host": u.hostname, "port": u.port}
if os.environ.get("SSL_CERT_FILE"): opt["tls_ca_file_path"] = os.environ["SSL_CERT_FILE"]
s3 = fs.S3FileSystem(anonymous=True, region="us-west-2", **opt); rd = lambda p: s3.open_input_file(ROOT + p).read()
mx = lambda lo: lo * math.pi / 180 * R; my = lambda la: R * math.log(math.tan(math.pi / 4 + la * math.pi / 360))
def nodes(bx, depth):
    b = json.loads(rd("ept.json"))["bounds"]; S = b[3] - b[0]; out, todo = {}, ["0-0-0-0"]
    def hit(k): d, x, y, _ = map(int, k.split("-")); s = S / 2 ** d; return d <= depth and b[0] + x * s < bx[2] and b[0] + (x + 1) * s > bx[0] and b[1] + y * s < bx[3] and b[1] + (y + 1) * s > bx[1]
    while todo:
        with cf.ThreadPoolExecutor(12) as ex: H = list(ex.map(lambda k: json.loads(rd("ept-hierarchy/" + k + ".json")), todo))
        todo = []
        for h in H:
            for k, v in h.items():
                if not hit(k): continue
                if v == -1: todo.append(k)
                else: out[k] = v
    return out
def points(bx, depth, fields):
    N = nodes(bx, depth); print(len(N), "tiles", sum(N.values()), "points", flush=True)
    def get(k):
        l = laspy.read(io.BytesIO(rd("ept-data/" + k + ".laz"))); x, y, c = np.asarray(l.x), np.asarray(l.y), np.asarray(l.classification)
        m = (x > bx[0]) & (x < bx[2]) & (y > bx[1]) & (y < bx[3]) & (c != 7) & (c != 18); return [x[m], y[m], np.asarray(l.z)[m], c[m]] + [np.asarray(l[f])[m] for f in fields]
    with cf.ThreadPoolExecutor(12) as ex:
        it = iter(N); run = {ex.submit(get, k) for _, k in zip(range(24), it)}
        while run:
            done, run = cf.wait(run, return_when=cf.FIRST_COMPLETED)
            for f in done: yield f.result()
            run |= {ex.submit(get, k) for _, k in zip(range(len(done)), it)}
def city(out, lo0, la0, lo1, la1):
    bx = (mx(lo0), my(la0), mx(lo1), my(la1)); W, H = int((bx[2] - bx[0]) * SCALE), int((bx[3] - bx[1]) * SCALE); top = np.full((H, W), -99., np.float32); gnd = np.full((H // 10 + 1, W // 10 + 1), 999., np.float32)
    for x, y, z, c in points(bx, 11, []):
        i = ((x - bx[0]) * SCALE).astype(int).clip(0, W - 1); j = ((bx[3] - y) * SCALE).astype(int).clip(0, H - 1); np.maximum.at(top, (j, i), z); g = c == 2; np.minimum.at(gnd, (j[g] // 10, i[g] // 10), z[g])
    np.savez_compressed(out, top=top, gnd=gnd, b=[lo0, la0, lo1, la1])
def park(out, x0=-2400, z0=-900, x1=1040, z1=1500):
    bx = (mx(x0 / KX - 97.769), my(30.2668 - z1 / KZ), mx(x1 / KX - 97.769), my(30.2668 - z0 / KZ)); C = 2; W, H = (x1 - x0) * C, (z1 - z0) * C   # half-meter cells
    veg = np.full(W * H, -99., np.float32); gnd = np.full((H // 4) * (W // 4), 999., np.float32); cls = np.zeros(32, int)   # veg: top of the points classed as low, medium or high vegetation
    for x, y, z, c in points(bx, 12, []):
        X = (np.degrees(x / R) + 97.769) * KX; Z = (30.2668 - np.degrees(2 * np.arctan(np.exp(y / R)) - math.pi / 2)) * KZ; i = ((X - x0) * C).astype(int).clip(0, W - 1); j = ((Z - z0) * C).astype(int).clip(0, H - 1)
        v = (c >= 3) & (c <= 5); np.maximum.at(veg, j[v] * W + i[v], z[v]); g = c == 2; np.minimum.at(gnd, (j[g] // 4) * (W // 4) + i[g] // 4, z[g]); cls += np.bincount(c, minlength=32)[:32]
    print("points by class", {i: int(v) for i, v in enumerate(cls) if v}); np.savez_compressed(out, veg=veg.reshape(H, W), gnd=gnd.reshape(H // 4, W // 4), o=[x0, z0])
if __name__ == "__main__": city(sys.argv[2], *map(float, sys.argv[3:7])) if sys.argv[1] == "city" else park(sys.argv[2])
