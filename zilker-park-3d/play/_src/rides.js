/* Getting around: rent a bike, ride the little train, paddle a kayak, swim in the springs, and spin under the holiday tree.
   One button (F) offers whatever is close by; the same button gets you off again. */
import * as THREE from "three";
import { F, LM, world, pip, clamp, lerp, LAKE_Y, POOL_Y } from "./data.js";
import { U } from "./common.js";
import { P } from "./people.js";
import { DAY, treeUp } from "./clock.js";
import { RING } from "./extras.js";
import { TRACK } from "./props.js";
const near = (p, q, d) => Math.hypot(p.x - q[0], p.z - q[1]) < d;
export const inPool = (x, z) => pip(F.pool, x, z) && world.waterD(x, z) > .7, onLake = (x, z) => world.waterD(x, z) > 1.3 && world.kindAt(x, z) !== 1 && world.kindAt(x, z) !== 2 && x > -900 && x < 1000 && z > -880 && z < 420;
export class Rides {
  constructor(g) { this.g = g; this.on = null; this.offer = null; this.tick = 0; this.dive = 0; this.diving = false; this.spin = 0; this.mine = null; }
  reset() { if (this.on) this.leave(true); this.mine = null; this.boat = null; this.dive = 0; this.diving = false; this.spin = 0; U.uUnder.value = 0; this.offer = null; }
  look() { /* what is in reach */
    const g = this.g, p = g.pos, X = g.e.extras; if (this.spin || g.aiming) return null;
    if (this.on === "bike") return { id: "off", n: "Park the bike" }; if (this.on === "train") return { id: "off", n: "Hop off" }; if (this.on === "swim") return { id: "off", n: "Climb out", dive: 1 };
    if (this.on === "kayak") return this.shore() ? { id: "off", n: "Land here" } : null;
    if (treeUp() && DAY.night > .3 && near(p, LM.tower, RING - 1)) return { id: "spin", n: "Spin under the lights" };
    if (this.mine && near(p, [this.mine.x, this.mine.z], 3)) return { id: "bike", n: "Get on your bike" };
    if (X.bikes.some(b => near(p, b, 5))) return { id: "bike", n: "Rent a bike" };
    const t = world.train; if (t && Math.hypot(t.x - p.x, t.z - p.z) < 13) return { id: "train", n: "Hop on the train" }; if (world.depot && near(p, LM.depot, 17)) return { id: "train", n: "Ride the train" };
    if (this.boat && near(p, [this.boat.x, this.boat.z], 9)) return { id: "kayak", n: "Paddle your kayak" }; if (X.boats.some(b => near(p, b, 8))) return { id: "kayak", n: "Paddle a kayak" };
    if (world.waterD(p.x, p.z) > -7 && world.waterD(p.x, p.z) < 1 && this.wet(p.x, p.z, inPool, 9)) return { id: "swim", n: "Jump in" }; return null; }
  wet(x, z, ok, R) { for (let d = 0; d <= R; d += 1) for (let a = 0; a < 6.28; a += .35) { const u = x + Math.cos(a) * d, v = z + Math.sin(a) * d; if (ok(u, v)) return [u, v]; if (!d) break; } return null; }
  shore(R = 9) { const p = this.g.pos; return this.wet(p.x, p.z, (x, z) => world.canWalk(x, z, world.h(x, z) + .5) && world.waterD(x, z) < -.6 && !this.g.e.treeGrid(x, z).some(t => Math.hypot(t.x - x, t.z - z) < t.tr + .5), R); }
  act() { const o = this.look(), g = this.g; if (!o) return; if (o.id === "off") return this.leave(); if (o.id === "spin") { this.spin = .001; this.yaw0 = g.yaw; g.vel.set(0, 0); g.snd.win(); g.o.prog.add("spin"); this.show(null); return; } this[o.id](); g.vel.set(0, 0); g.snd.note(587, 0, .07, .7); this.tick = 0; }
  /* ---- on ---- */
  bits(add, drop) { const m = this.g.me; this.kept = m.bits; m.bits = (m.bits & ~drop) | add; }
  bike() { const g = this.g, b = this.mine || { x: 0, y: 0, z: 0, yaw: 0, c: [.60, .42, .03] }, L = g.e.life.things.bike.list; this.mine = b; if (!L.includes(b)) L.unshift(b); this.on = "bike"; g.o.prog.add("bike"); g.snd.bell(); g.ui.say(g.o.touch ? "Push the stick up to pedal, farther to go faster." : "W to pedal, Shift to go faster, F to park it.", 3200); }
  kayak() { const g = this.g, w = this.wet(g.pos.x, g.pos.z, onLake, 24); if (!w) return; const b = this.boat || { x: 0, y: 0, z: 0, yaw: 0, c: [.62, .16, .03] }, L = g.e.life.things.kayak.list; this.boat = b; if (!L.includes(b)) L.unshift(b); this.on = "kayak"; this.bits(1 << P.PADDLE, 1 << P.PACK); g.pos.set(w[0], LAKE_Y, w[1]); g.o.prog.add("kayak"); g.snd.splash(); g.ui.say("Paddle to any bank to land.", 3000); }
  swim() { const g = this.g, w = this.wet(g.pos.x, g.pos.z, inPool, 9); if (!w) return; this.on = "swim"; this.bits(0, (1 << P.PACK) | (1 << P.CAP) | (1 << P.SUNHAT) | (1 << P.WEST) | (1 << P.BEANIE)); g.pos.set(w[0], POOL_Y, w[1]); g.o.prog.add("swim"); g.snd.splash(); g.snd.splash(); g.ui.say("Cold and clear. The springs stay about 68 to 70 degrees all year.", 4200); }
  train() { const g = this.g, T = world.trainRun, t = world.train; if (Math.hypot(t.x - g.pos.x, t.z - g.pos.z) >= 13) { let b = 0, bd = 1e9; for (let u = 14; u < TRACK.len - 14; u += 3) { const q = TRACK.at(u), d = Math.hypot(q.x - g.pos.x, q.z - g.pos.z); if (d < bd) { bd = d; b = u; } } T.u = b; T.dir = b < TRACK.len / 2 ? 1 : -1; } this.on = "train"; T.fast = 1; { const a = world.trainCar.rotation.y; g.yaw = Math.atan2(-Math.cos(a), Math.sin(a)); this.turn = 1; } this.bits(0, 1 << P.PACK); g.o.prog.add("train"); g.snd.horn(1); g.ui.say("All aboard. Hop off whenever you like.", 3000); }
  leave(quiet) { const g = this.g, k = this.on, m = g.me; if (!k) return; if (k !== "bike") { m.bits = g.o.prog.wear(this.kept ?? m.bits); if (!quiet) { const s = this.shore(k === "train" ? 30 : k === "swim" ? 60 : 9); if (!s) return; g.pos.set(s[0], world.gh(s[0], s[1]), s[1]); } } if (k === "train") world.trainRun.fast = 0; if (k === "swim") { this.diving = false; this.dive = 0; U.uUnder.value = 0; } this.on = null; g.vel.set(0, 0); this.tick = 0; }
  /* ---- moving: where this ride may go, and how fast ---- */
  canGo(x, z, y) { if (this.on === "kayak") return onLake(x, z); if (this.on === "swim") return inPool(x, z); if (this.on === "bike") return world.canWalk(x, z, y) && (world.waterD(x, z) < 0 || world.deckAt(x, z) > 0); return world.canWalk(x, z, y); }
  speed(fast, trail) { return this.on === "bike" ? (fast ? 16.5 : 12) * (trail ? 1 : .72) : this.on === "kayak" ? (fast ? 7.5 : 5.2) : this.on === "swim" ? (fast ? 4.2 : 2.8) : null; }
  floor() { return this.on === "kayak" ? LAKE_Y : this.on === "swim" ? POOL_Y : null; }
  pose(me, v, dt) { const g = this.g; if (this.on === "bike") { me.pose = 6; me.move = 0; me.run = 0; me.phase += v * dt * 1.1; Object.assign(this.mine, { x: me.x, y: me.y, z: me.z, yaw: me.yaw }); }
    else if (this.on === "kayak") { me.pose = 7; me.move = me.run = 0; me.phase += dt * (.4 + v * .55); me.y = LAKE_Y + Math.sin(g.t * 1.1) * .02; Object.assign(this.boat, { x: me.x, y: me.y, z: me.z, yaw: me.yaw }); if (v > 1 && Math.floor(me.phase / Math.PI) !== this.stroke) { this.stroke = Math.floor(me.phase / Math.PI); g.snd.paddle(); } }
    else if (this.on === "swim") { me.pose = v > .4 ? 11 : 12; me.move = me.run = 0; me.phase += dt * (.6 + v * .5); const deep = Math.max(-1.6, world.h(me.x, me.z) + .8 - POOL_Y); me.y = POOL_Y + this.dive * (me.pose === 11 ? Math.min(-.4, deep) : Math.min(0, deep + .6)); if (v > .6 && !this.diving && Math.floor(me.phase / 1.3) !== this.stroke) { this.stroke = Math.floor(me.phase / 1.3); g.snd.paddle(); } }
    else if (this.on === "train") { const c = world.trainCar; const s = Math.sin(c.rotation.y), k = Math.cos(c.rotation.y); me.x = c.position.x + .52 * k; me.z = c.position.z - .52 * s; me.y = c.position.y + .70; me.yaw = c.rotation.y + Math.PI / 2 * (world.trainRun.dir > 0 ? 1 : 1); if (this.lastA !== undefined && !this.turn) { let e = c.rotation.y - this.lastA; e = Math.atan2(Math.sin(e), Math.cos(e)); if (Math.abs(e) < .5) g.yaw += e; } this.turn = 0; this.lastA = c.rotation.y; me.pose = 4; me.move = me.run = 0; g.pos.set(me.x, me.y - .2, me.z); } }
  eye() { return this.on === "swim" ? .34 : this.on === "kayak" ? .95 : this.on === "train" ? 1.15 : 1.62; }
  toggleDive() { if (this.on !== "swim") return; this.diving = !this.diving; this.g.snd.splash(); if (this.diving) this.g.pitch = Math.min(this.g.pitch, -.12); }
  /* the camera under water, and looking up while you spin; returns true when it has placed the camera itself */
  camera(cam, dt) {
    this.dive += ((this.diving ? 1 : 0) - this.dive) * (1 - Math.exp(-dt * 4)); if (this.on === "swim") { if (this.dive > .02 && this.g.aim < .5) { const lo = Math.max(POOL_Y - 1.15, world.h(cam.position.x, cam.position.z) + .4); cam.position.y = lerp(Math.max(cam.position.y, POOL_Y + .3), lo, clamp(this.dive * 1.15, 0, 1)); if (Math.abs(cam.position.y - POOL_Y) < .10) cam.position.y = POOL_Y + (this.diving ? -.10 : .10); } } U.uUnder.value = this.on === "swim" && cam.position.y < POOL_Y ? 1 : 0; if (this.dive < .01) this.dive = 0;
    if (!this.spin) return false; const g = this.g, ox = g.pos.x - LM.tower[0], oz = g.pos.z - LM.tower[1], oL = Math.hypot(ox, oz) || 1, sx = LM.tower[0] + ox / oL * Math.min(oL, 3.6), sz = LM.tower[1] + oz / oL * Math.min(oL, 3.6), L = g.o.calm ? 9 : 8, turns = g.o.calm ? .5 : 3; this.spin += dt; const k = clamp(this.spin / L, 0, 1), e = k * k * (3 - 2 * k), up = Math.sin(Math.min(1, k * 3.2) * Math.PI / 2) * (1 - clamp((k - .86) / .14, 0, 1)); cam.position.set(lerp(g.pos.x, sx, up), g.pos.y + 1.5, lerp(g.pos.z, sz, up)); cam.rotation.set(.02 + 1.12 * up, this.yaw0 + e * turns * 6.28318, 0, "YXZ"); cam.fov = lerp(60, 88, up); if (k >= 1) { this.spin = 0; g.yaw = this.yaw0; g.pitch = 0; this.tick = 0; } return true; }
  show(o) { const k = o ? o.n + (o.dive ? this.diving : "") : ""; if (k === this.shown) return; this.shown = k; this.g.ui.ride(o, this.diving); }
  update(dt) { this.tick -= dt; if (this.tick > 0) return; this.tick = .25; this.show(this.look()); }
}
void THREE;
