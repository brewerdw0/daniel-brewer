"""Crop the USGS NAIP Plus aerial photo to the game's rectangle. Usage: aerial.py aerial.jpg out.webp [width] [quality]
Local meters: x = (lon + 97.769) * 96145.72, z = (30.2668 - lat) * 110855. Photo is linear in lon/lat."""
import sys
from PIL import Image
im = Image.open(sys.argv[1]).convert('RGB'); W = int(sys.argv[3]) if len(sys.argv) > 3 else 1720; Q = int(sys.argv[4]) if len(sys.argv) > 4 else 60
x0, x1 = (-97.800 + 97.769) * 96145.72, (-97.755 + 97.769) * 96145.72; z0, z1 = (30.2668 - 30.279) * 110855, (30.2668 - 30.252) * 110855
fx = lambda x: (x - x0) / (x1 - x0) * im.width; fz = lambda z: (z - z0) / (z1 - z0) * im.height
im.crop((round(fx(-2400)), round(fz(-900)), round(fx(1040)), round(fz(1500)))).resize((W, round(W * 2400 / 3440)), Image.LANCZOS).save(sys.argv[2], quality=Q, method=6)
