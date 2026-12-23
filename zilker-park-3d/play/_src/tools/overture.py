"""Fetch the map layers world.py, trees.py and skyline.py read, as GeoJSON in the current folder.
  python3 overture.py park        water, roads and trails, buildings, places, land cover around the park
  python3 overture.py downtown    buildings and building parts downtown (run in the folder skyline.py will read)
Source: Overture Maps on S3 (anonymous). Map data (c) OpenStreetMap contributors, Overture Maps. Releases are kept for about two months: set REL to a current one.
Needs pyarrow, shapely. Behind a proxy set HTTPS_PROXY, and SSL_CERT_FILE when it has its own certificate."""
import json, os, sys
from urllib.parse import urlparse
import pyarrow.compute as pc, pyarrow.dataset as ds, pyarrow.fs as fs, shapely
from shapely.geometry import mapping
REL = "2026-12-16.0"; opt = {}
if os.environ.get("HTTPS_PROXY"): u = urlparse(os.environ["HTTPS_PROXY"]); opt["proxy_options"] = {"scheme": "http", "host": u.hostname, "port": u.port}
if os.environ.get("SSL_CERT_FILE"): opt["tls_ca_file_path"] = os.environ["SSL_CERT_FILE"]
s3 = fs.S3FileSystem(anonymous=True, region="us-west-2", **opt); down = sys.argv[1] == "downtown"
W, S, E, N = (-97.760, 30.245, -97.725, 30.295) if down else (-97.800, 30.252, -97.755, 30.279)
SETS = [("buildings", "building"), ("buildings", "building_part")] if down else [("base", "water"), ("transportation", "segment"), ("buildings", "building"), ("places", "place"), ("base", "infrastructure"), ("base", "land"), ("base", "land_use")]
COLS = ["geometry", "names", "class", "subtype", "height", "categories"] + (["id", "building_id", "min_height", "num_floors", "min_floor", "roof_shape", "roof_height", "roof_direction", "facade_color", "facade_material", "roof_color", "has_parts", "sources"] if down else [])
for theme, t in SETS:
    d = ds.dataset(f"overturemaps-us-west-2/release/{REL}/theme={theme}/type={t}", filesystem=s3, format="parquet")
    f = (pc.field("bbox", "xmin") < E) & (pc.field("bbox", "xmax") > W) & (pc.field("bbox", "ymin") < N) & (pc.field("bbox", "ymax") > S); out = []
    for r in d.to_table(filter=f, columns=[c for c in COLS if c in d.schema.names]).to_pylist():
        g = mapping(shapely.from_wkb(r.pop("geometry"))); r["names"] = (r.get("names") or {}).get("primary")
        if "sources" in r: r["sources"] = [(x.get("dataset"), x.get("property")) for x in r["sources"] or []]
        out.append({"type": "Feature", "geometry": g, "properties": r})
    json.dump({"type": "FeatureCollection", "features": out}, open(t + ".geojson", "w"), default=str); print(t, len(out), flush=True)
