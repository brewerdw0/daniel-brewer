/* Where lamplight falls after dark: [x, z, radius, strength]. The moonlight tower is mapped; the plain posts by the pool, the station, the theater and
   along the park's own roads are stand-ins, spaced by eye. The greenbelt trails have none. */
import { F, LM, world, walkAlong, pip } from "./data.js";
world.trailers = [];
export function lampList() {
  const L = [[LM.tower[0], LM.tower[1], 74, 1.5, 0]], add = (x, z, r = 21, s = 1.05, post = 5.2) => { if (L.length < 60 && !L.some(l => Math.hypot(l[0] - x, l[1] - z) < 24) && world.waterD(x, z) < -1) L.push([x, z, r, s, post]); };
  for (const [x, z] of [[-290, 296], [-235, 306], [-172, 309], [-112, 318], [-62, 304], [-178, 354], [-118, 366], [-60, 358]]) { let a = x, b = z; for (let k = 0; k < 12 && world.waterD(a, b) > -3.5; k++) b += z > 340 ? 1.5 : -1.5; add(a, b, 26, 1.1, 8); }
  add(-109, 254, 17, 1, 4.6); add(-320, 214, 24, .9, 8); add(-52, 218, 19, .9); add(150, -40, 18, .8); add(40, -205, 20, .8);
  F.roads.forEach(p => { if (p.c < 3) return; walkAlong(p.p, 46, (x, z, s, dx, dz) => { if (x > -480 && x < 700 && z > -420 && z < 260 && F.zilker.some(q => pip(q, x, z))) { const o = p.w / 2 + 1.6; add(x - dz * o, z + dx * o); } }); });
  return L;
}
