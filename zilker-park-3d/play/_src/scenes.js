/* What makes one dog round differ from the next: where it starts, the hour, and what is on.
   The mini train is the park's real one on its mapped track, and the road it runs under is named from the map.
   The stage, the acts, the kites and the side jobs are made up. No real event, band or festival is named or copied. */
import * as THREE from "three";
import { world, clamp, F, NAMES } from "./data.js";
import { mat } from "./common.js";
import { MODELS, Bag, makeThing } from "./life.js";
import { Mesh3, KIND, propMats, TRACK } from "./props.js";
import { randomPerson, P } from "./people.js";
const PI = Math.PI, R = Math.random, wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), pick = a => a[R() * a.length | 0], $ = i => document.getElementById(i), dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const LAWN = [40, 340, -190, 10];
export const SCENES = [
  { id: "picnic", n: "Picnic day", sub: "The Great Lawn. Tacos on every blanket.", at: [150, -66, -1.35], box: LAWN },
  { id: "train", n: "Train day", sub: "Barton Springs side. Ride the mini train without a ticket.", tod: "noon", at: [-8, 244, -PI / 2], box: [-300, 110, 150, 300], dare: ["Ride the mini train", 1, s => s.rides] },
  { id: "show", n: "Concert night", sub: "A sunset show on the lawn. Crash the stage.", tod: "sunset", at: [150, -66, -1.35], box: LAWN, dare: ["Crash the stage", 1, s => s.stage] },
  { id: "kites", n: "Kite day", sub: "The sky is full. Steal kites and they lift your jumps.", tod: "noon", at: [150, -66, -1.35], box: LAWN, dare: ["Steal 3 kites", 3, s => s.kites] },
  { id: "springs", n: "Springs day", sub: "Barton Springs. Run off the diving board and soak them all.", tod: "noon", at: [-171, 352, 0], box: [-330, -30, 250, 420], dare: ["Do 3 cannonballs", 3, s => s.bombs] },
  { id: "lake", n: "Lake day", sub: "Lady Bird Lake. Swim out and tip the paddlers.", tod: "morning", at: [200, -200, 0], box: [40, 380, -330, -120], dare: ["Tip 3 paddlers", 3, s => s.tips] },
  { id: "bats", n: "Bat night", sub: "Dusk on the lawn. Leap through the bats and they lift your jumps. In real life they fly March to October.", tod: "bats", at: [150, -66, -1.35], box: LAWN, dare: ["Leap through the bats 3 times", 3, s => s.bats] },
];
const KITEC = [[.70, .06, .05], [.05, .25, .62], [.78, .48, .03], [.10, .42, .18], [.52, .08, .40], [.80, .78, .70], [.05, .45, .50]], CLOTH = [[.45, .06, .05], [.06, .16, .34], [.10, .28, .20], [.55, .42, .14], [.42, .40, .36], [.35, .10, .26]];
Object.assign(MODELS, {
  goose() { const b = new Bag(), W = [.62, .60, .56], K = [.03, .03, .035], BR = [.30, .24, .17]; b.ell(0, .30, 0, .15, .15, .28, BR, 0).ell(0, .26, -.22, .10, .09, .13, W, 0).bar([0, .38, .2], [0, .66, .27], .036, K, 0, 6).ell(0, .69, .30, .05, .05, .07, K, 0).ell(0, .675, .30, .054, .028, .04, W, 0).bar([0, .68, .35], [0, .67, .42], .018, K); for (const s of [-1, 1]) b.box(s * .17, .34, -.02, .26, .03, .36, BR, s < 0 ? 1 : 2).bar([s * .06, .16, 0], [s * .06, 0, .02], .012, K); return b; },
  squirrel() { const b = new Bag(), C = [.36, .20, .09], T = [.42, .27, .14]; b.ell(0, .20, 0, .10, .13, .20, C).ell(0, .31, .20, .085, .08, .10, C).ell(0, .42, -.26, .09, .24, .11, T).ell(0, .62, -.20, .07, .09, .09, T); for (const s of [-1, 1]) b.ell(s * .05, .39, .19, .022, .04, .02, C).ell(s * .045, .33, .28, .012, .012, .010, [.02, .02, .02], 0, 5, 4); return b; },
  bat() { const b = new Bag(), K = [.016, .012, .016], M = [.035, .022, .020]; b.ell(0, 0, 0, .030, .028, .056, K, 0, 8, 6).ell(0, .012, .056, .023, .022, .024, K, 0, 7, 5); for (const s of [-1, 1]) { b.add(new THREE.ConeGeometry(.009, .030, 4).translate(s * .013, .038, .056), K, 0);
      /* a real wing: arm, wrist, long fingers, a scalloped trailing edge */ const P2 = [[.02, .025], [.09, .048], [.20, .0], [.155, -.062], [.115, -.020], [.07, -.068], [.04, -.020], [.02, -.05]], v = [], ix = []; for (const p of P2) v.push(s * p[0], .008, p[1]); for (let i = 1; i < P2.length - 1; i++) ix.push(0, i, i + 1); const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3)); g.setIndex(ix); g.computeVertexNormals(); b.add(g, M, s < 0 ? 1 : 2); b.bar([s * .02, .010, .025], [s * .09, .010, .048], .005, K, s < 0 ? 1 : 2, 4).bar([s * .09, .010, .048], [s * .20, .010, 0], .0035, K, s < 0 ? 1 : 2, 4); } return b; },
  ball() { return new Bag().ell(0, .2, 0, .2, .2, .2, [.70, .10, .06], 0, 12, 8).ell(0, .2, 0, .205, .05, .205, [.75, .72, .60], 0, 12, 4); },
  mic() { return new Bag().bar([0, 0, -.12], [0, 0, .10], .024, [.04, .04, .045]).ell(0, 0, .15, .055, .055, .055, [.5, .5, .52]); },
  kite() { const b = new Bag(), g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute([0, 2.1, 0, -1.45, .5, 0, 1.45, .5, 0, 0, -2.2, 0], 3)); g.setIndex([0, 1, 2, 1, 3, 2]); g.computeVertexNormals(); const g2 = g.clone(); g2.setIndex([0, 2, 1, 1, 2, 3]); g2.computeVertexNormals(); b.add(g.rotateX(-.45), null).add(g2.translate(0, 0, -.03).rotateX(-.45), null); for (let k = 0; k < 7; k++) b.box(Math.sin(k * 1.3) * .25, -2.4 - k * .65, .96, .5, .22, .03, k % 2 ? [.72, .10, .08] : [.78, .62, .10]); return b; },
});

/* the stage band: three kinds of set, all made here from oscillators and noise */
const hz = m => 196 * Math.pow(2, m / 12), ACTS = [["Willie Nelsnout", "George Stray", "Dolly Pawton", "Johnny Leash"], ["Stevie Ray Dawg", "Muddy Paws", "ZZ Pup", "B.B. Kibble"], ["Daft Pug", "LCD Hound System", "Bark Ronson", "Fatboy Sit"]]; /* joke names: every one is a dog pun, none is a real act */
const TWO = [7, 9, 12, 9, 7, 4, 2, 0, 4, 7, 9, 7, 4, 2, 4, -1, 12, 14, 16, 14, 12, 9, 7, 9, 7, 4, 2, 4, 0, -1, 0, -1], LICK = [12, -1, 10, 12, -1, 7, -1, -1, 5, 6, 7, -1, 3, -1, 0, -1, -1, -1, 7, -1, 10, 12, -1, -1];
const STYLE = [
  { bpm: 116, div: 4, play(b, n, t, mute) { const k = n % 16, bar = (n >> 4) % 8, root = [0, 0, 5, 0, 7, 7, 0, 0][bar]; if (k === 0) { b.tone(hz(root - 24), t, .30, .30); b.hit(0, t, .5); } if (k === 8) { b.tone(hz(root - 29), t, .26, .30); b.hit(0, t, .4); } if (k === 4 || k === 12) { for (const m of [0, 4, 7]) b.tone(hz(root + m), t, .045, .09, "sawtooth"); b.hit(1, t, .09); } if (k % 2 === 0) b.hit(2, t, .04); const m = TWO[(bar % 4) * 8 + (k >> 1)]; if (k % 2 === 0 && m >= 0 && !mute) b.tone(hz(root + m + 12), t, .10, .24, "triangle", .035); } },
  { bpm: 100, div: 3, play(b, n, t, mute) { const k = n % 12, bar = Math.floor(n / 12) % 12, root = [0, 0, 0, 0, 5, 5, 0, 0, 7, 5, 0, 7][bar] - 3, beat = k / 3 | 0, tr = k % 3; if (tr !== 1) b.tone(hz(root + [0, 4, 7, 9][beat] - 24), t, tr ? .17 : .27, .22); if (tr === 0) b.hit(beat % 2, t, beat % 2 ? .13 : .5); if (tr !== 1) b.hit(2, t, .045); const m = LICK[(bar % 2) * 12 + k]; if (m >= 0 && !mute) b.tone(hz(m + 9), t, .075, .32, "sawtooth", .02); } },
  { bpm: 124, div: 4, play(b, n, t, mute) { const k = n % 16, bar = (n >> 4) % 4, root = [0, -4, 3, -2][bar] + 2, third = bar ? 4 : 3; if (k % 4 === 0) b.hit(0, t, .62); if (k % 4 === 2) { b.hit(2, t, .07); b.tone(hz(root - 24), t, .26, .16, "sawtooth"); } if (k === 4 || k === 12) b.hit(1, t, .12); if (!mute) b.tone(hz(root + [0, third, 7, 12][k % 4] + 12), t, .06, .13, "square"); if (k === 0) for (const m of [0, third, 7]) b.tone(hz(root + m), t, .03, 1.7, "sawtooth"); } },
];
class Band { constructor(s) { this.s = s; this.n = 0; this.at = 0; }
  bus() { const c = this.s.c; if (!this.g) { this.g = c.createGain(); this.g.gain.value = 0; this.f = c.createBiquadFilter(); this.f.type = "lowpass"; this.g.connect(this.f); this.f.connect(this.s.out); } }
  tone(f, t, g, d, type = "triangle", slide = 0) { const c = this.s.c, o = c.createOscillator(), v = c.createGain(); o.type = type; o.frequency.setValueAtTime(f * (1 - slide), t); if (slide) o.frequency.exponentialRampToValueAtTime(f, t + .05); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + .008); v.gain.exponentialRampToValueAtTime(.0005, t + d); o.connect(v); v.connect(this.g); o.start(t); o.stop(t + d + .03); }
  /* 0 kick, 1 snare, 2 hat */
  hit(kind, t, g) { const c = this.s.c; if (kind === 0) { const o = c.createOscillator(), v = c.createGain(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(46, t + .11); v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(.0005, t + .24); o.connect(v); v.connect(this.g); o.start(t); o.stop(t + .26); return; } const s = c.createBufferSource(), b = c.createBiquadFilter(), v = c.createGain(), d = kind === 1 ? .14 : .04; s.buffer = this.s.noise; b.type = kind === 1 ? "bandpass" : "highpass"; b.frequency.value = kind === 1 ? 1900 : 7500; v.gain.setValueAtTime(g * (kind === 1 ? 3 : 1.2), t); v.gain.exponentialRampToValueAtTime(.0008, t + d); s.connect(b); b.connect(v); v.connect(this.g); s.start(t, Math.random() * 3, d + .05); }
  /* near: 1 at the stage, toward 0 far across the lawn. Far away it is quiet and muffled, as it would be */
  step(act, near, mute) { const c = this.s.c; if (!c || c.state !== "running") return; this.bus(); const now = c.currentTime; this.g.gain.setTargetAtTime(.22 + near * .95, now, .25); this.f.frequency.setTargetAtTime(700 + 11000 * near * near, now, .25); if (this.at < now) this.at = now + .05; const A = STYLE[act]; while (this.at < now + .18) { const n = this.n++; A.play(this, n, this.at, mute); this.at += 60 / A.bpm / A.div; } }
  hush() { if (this.g) this.g.gain.setTargetAtTime(0, this.s.c.currentTime, .08); } }

const SX = 292, SZ = -86, KX = 1.5, KY = 1.25, H0 = 1.1, DX = 4.5 * KX, DZ = 8 * KX, onDeck = (x, z) => Math.abs(x - SX) < DX && Math.abs(z - SZ) < DZ;
export const SH = H0 * KY;
/* the evening flight: thousands of bats in one long ribbon across the sky, all on the graphics card */
function batRiver(q) {
  const n = { low: 900, mid: 3000, high: 6000 }[q.name] || 3000, a = new Float32Array(n * 4); let sd = 77; for (let i = 0; i < a.length; i++) { sd = (sd * 16807) % 2147483647; a[i] = sd / 2147483647; }
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, .30, -.42, 0, .16, -1, 0, -.05, -.5, 0, -.28, 0, 0, -.16, .5, 0, -.28, 1, 0, -.05, .42, 0, .16], 3)); g.setIndex([0, 1, 4, 1, 2, 3, 1, 3, 4, 0, 4, 7, 7, 4, 5, 7, 5, 6]); g.setAttribute("iG", new THREE.InstancedBufferAttribute(a, 4)); g.instanceCount = n;
  const m = mat({ side: THREE.DoubleSide, vs: `attribute vec4 iG;varying float vD;
vec3 path(float s){return vec3(mix(1100.,-900.,s),34.+46.*sin(s*3.1416)+10.*sin(s*17.+uTime*.11),-210.+170.*sin(s*5.2+uTime*.035)+60.*sin(s*13.-uTime*.05));}
void main(){float sp=.012+.004*iG.w,s=fract(iG.x+uTime*sp);vec3 c=path(s),f=normalize(path(s+.004)-c),sd=normalize(cross(vec3(0.,1.,0.),f)),up=cross(f,sd);
 float wd=(14.+26.*(.5+.5*sin(s*21.-uTime*.25)))*smoothstep(0.,.06,s)*smoothstep(1.,.9,s);vec2 o=(iG.yz-.5)*vec2(wd,wd*.42);o+=vec2(sin(uTime*(.7+iG.w)+iG.y*40.),cos(uTime*(.9+iG.z)+iG.w*30.))*2.2;c+=sd*o.x+up*o.y;
 float fl=sin(uTime*(17.+8.*iG.w)+iG.x*90.),sz=.55+.3*iG.z;vec3 p=position*sz;p.y+=abs(position.x)*fl*.55*sz;p.x*=1.-.25*abs(fl);
 vec3 W=c+sd*p.x+up*p.y+f*p.z;vec4 v=viewMatrix*vec4(W,1.);vD=-v.z;gl_Position=projectionMatrix*v;}`, fs: `varying float vD;void main(){vec3 c=mix(vec3(.012,.010,.016),skyGrad(vec3(.0,.12,-1.))*.55,smoothstep(250.,900.,vD));gl_FragColor=vec4(c,1.);}` });
  const me = new THREE.Mesh(g, m); me.frustumCulled = false; return me;
}
export class Extras {
  constructor(run) {
    const g = run.g, L = g.e.life; this.r = run; this.g = g; for (const [n, m] of [["goose", 8], ["squirrel", 1], ["ball", 1], ["mic", 1], ["kite", 18], ["bat", 200]]) { run.T[n] = L.things[n] = makeThing(n, m); L.group.add(run.T[n].m); } this.band = new Band(g.snd); this.river = batRiver(g.e.q); this.river.visible = false; g.e.scene.add(this.river);
    const lg = new THREE.BufferGeometry(); lg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(18 * 6), 3).setUsage(THREE.DynamicDrawUsage)); this.lines = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0x8a8a8a, transparent: true, opacity: .5 })); this.lines.frustumCulled = false; this.lines.visible = false; g.e.scene.add(this.lines);
    /* where the track runs under a road bridge: [distance along the track, bridge, its name on the map] */
    this.under = []; for (let u = 0; u < TRACK.len; u += 2) { const p = TRACK.at(u); F.bridges.forEach((b, bi) => { if (p.x < b.b[0] - 6 || p.x > b.b[2] + 6 || p.z < b.b[1] - 6 || p.z > b.b[3] + 6) return; for (let i = 1; i < b.p.length; i++) { const a = b.p[i - 1], c = b.p[i], ex = c[0] - a[0], ez = c[1] - a[1], k = clamp(((p.x - a[0]) * ex + (p.z - a[1]) * ez) / (ex * ex + ez * ez || 1), 0, 1); if (Math.hypot(a[0] + ex * k - p.x, a[1] + ez * k - p.z) < b.w / 2 + 1) { this.under.push([u, bi, b.n >= 0 ? NAMES[b.n] : ""]); return; } } }); }
    for (const q of this.under) if (!q[2]) { const n = this.under.find(o => o[2] && Math.abs(o[0] - q[0]) < 40); if (n) q[2] = n[2]; }
    this.sc = SCENES[0]; this.kites = []; this.side = null; this.ride = null; this.stageOn = false; this.sideText = "";
  }
  add(p) { this.g.crowd.push(p); this.g.e.people.list.push(p); return p; }
  mk(rr, x, z, pose, yaw, o) { return this.add(Object.assign(randomPerson(rr), { x, z, y: world.h(x, z), pose, yaw }, o)); }
  /* a blanket with two or three people on it, looking the way yaw points */
  picnic(rr, x, z, yaw) { this.g.e.life.things.blanket.list.push({ x, z, y: world.h(x, z) + .02, yaw: rr() * 6.28, c: CLOTH[rr() * CLOTH.length | 0] }); const n = 2 + (rr() * 2 | 0); for (let i = 0; i < n; i++) { const a = i / n * 6.28 + rr(); this.mk(rr, x + Math.sin(a) * .75, z + Math.cos(a) * .75, rr() < .25 ? 9 : 4, yaw === undefined ? a + PI : yaw + (rr() - .5) * .6); } }
  /* called after the park is filled and before lunch is served */
  setup(sc, rr) {
    const r = this.r, g = this.g; this.sc = sc; this.t = 0; this.side = null; this.sideWait = 13; this.sideText = ""; this.ride = null; this.rideCd = 0; this.rode = false; this.kites = []; this.own = 0; this.grav = 17; this.discT = 0; this.bombCd = 0; this.swarms = []; this.boats = null; this.bellT = 4; this.trainSetup(rr);
    this.jobs = ["geese", "squirrel", "ball"]; for (let i = 2; i > 0; i--) { const j = rr() * (i + 1) | 0; [this.jobs[i], this.jobs[j]] = [this.jobs[j], this.jobs[i]]; } this.jobI = 0;
    this.stageOn = sc.id === "show"; this.actI = -1; this.stT = 0; this.stCd = 0; this.micGone = false; this.micT = 0; this.hinted = false; this.crashed = false; this.lines.visible = sc.id === "kites"; this.lines.geometry.setDrawRange(0, 0); if (this.stage) this.stage.visible = this.stageOn;
    const near = (x, z, d) => g.e.life.things.blanket.list.some(b => Math.hypot(b.x - x, b.z - z) < d);
    if (sc.id === "springs" && world.board) { const B = world.board; sc.at = [B.x + B.nx * 9, B.z + B.nz * 9, Math.atan2(B.nx, B.nz)]; }
    if (sc.id === "lake") { let q = null; for (const x of [200, 160, 240, 120, 280]) { for (let z = -130; z > -420 && !q; z -= 2) if (world.waterD(x, z) > -9 && world.waterD(x, z) < -3 && g.free(x, z, 1)) q = [x, z]; if (q) break; } if (q) { sc.at = [q[0], q[1], 0]; sc.box = [q[0] - 160, q[0] + 180, q[1] - 110, q[1] + 90]; } }
    this.river.visible = sc.id === "bats"; this.moths = []; this.batT = 0; if (sc.id === "bats") this.batSetup(rr);
    if (sc.id === "train" || sc.id === "springs" || sc.id === "lake") {
      let at = null; for (let d = 0; d < 40 && !at; d += 3) for (let a = 0; a < 6.28; a += .8) { const x = sc.at[0] + Math.cos(a) * d, z = sc.at[1] + Math.sin(a) * d; if (g.free(x, z, 1.5)) { at = [x, z]; break; } } if (at) g.put(at[0], at[1], sc.at[2]);
      let n = 0; for (let i = 0; i < 160 && n < 16; i++) { const x = sc.box[0] + rr() * (sc.box[1] - sc.box[0]), z = sc.box[2] + rr() * (sc.box[3] - sc.box[2]); if (g.free(x, z, 2.2) && world.waterD(x, z) < -4 && !near(x, z, 7) && Math.hypot(x - g.pos.x, z - g.pos.z) > 8) { this.picnic(rr, x, z); n++; } }
      if (sc.id === "lake") this.lakeSetup(rr); if (sc.id === "train") { const T = world.trainRun; let b = 20, bd = 1e9; for (let u = 14; u < TRACK.len - 14; u += 3) { const q = TRACK.at(u), D = Math.hypot(q.x - g.pos.x, q.z - g.pos.z); if (D < bd) { bd = D; b = u; } } T.u = clamp(b - 30, 14, TRACK.len - 14); T.dir = 1; }
    }
    if (sc.id === "show") this.showSetup(rr, near); if (sc.id === "kites") this.kiteSetup(rr);
  }
  stop() { this.band.hush(); for (const p of this.riders || []) p.hide = true; this.riders = null; this.r.T.bat.list.length = 0; this.river.visible = false; this.g.snd.hush(); for (const p of this.boats || []) if (p.tipT > 0) this.untip(p); for (const p of this.bandP || []) p.hide = true; this.bandP = null; this.lines.visible = false; if (this.stage) this.stage.visible = false; if (world.trainRun) world.trainRun.fast = 0; this.ride = null; this.side = null; this.sideText = ""; this.stageOn = false; }
  step(dt) { this.t += dt; this.rideCd -= dt; this.stCd -= dt; this.trainStep(dt); if (this.stageOn) this.showStep(dt); if (this.sc.id === "kites") this.kiteStep(dt); if (this.sc.id === "springs") this.springStep(dt); { const snd = this.g.snd, d = this.r.d, e = world.train; snd.train(world.trainRun ? world.trainRun.v : 0, e ? Math.hypot(e.x - d.x, e.z - d.z) : 1e9, !!this.ride); if ((this.murT = (this.murT || 0) - dt) < 0) { this.murT = .3; let n = 0; for (const p of this.g.crowd) if (!p.hide && Math.abs(p.x - d.x) < 16 && Math.hypot(p.x - d.x, p.z - d.z) < 16) n++; snd.murmur(n, .3); } } if (this.swarms.length) this.batStep(dt); this.lakeStep(dt); this.sideStep(dt); this.discStep(dt); }
  verb() { if (this.ride) return "Hop off"; if (this.car() >= 0) return "Hop on"; return ""; }
  act() { if (this.ride) { this.hopOff(); return true; } const i = this.car(); if (i >= 0) { this.hopOn(i); return true; } return false; }
  blocked(x, z) { return this.stageOn && onDeck(x, z) && !(this.r.onStage || (this.r.hop > .7 && this.stCd <= 0)); }
  deck(x, z) { return this.stageOn && onDeck(x, z); }

  /* ---------- the mini train ---------- */
  car() { const C = world.trainCars, d = this.r.d; if (!C || this.rideCd > 0 || this.r.onStage) return -1; let b = -1, bd = 5.5; for (let i = 1; i < C.length; i++) { const D = Math.hypot(C[i].position.x - d.x, C[i].position.z - d.z); if (D < bd) { bd = D; b = i; } } return b; }
  hopOn(i) { const r = this.r, d = r.d; this.ride = { i, t: 0, pay: 0, last: 0 }; r.stat.rides++; r.air = false; r.hop = 0; this.g.snd.horn(.8); r.win(this.rode ? 150 : 500, this.rode ? "Back on the roof" : "Train surfing! No ticket", d.x, d.y + 1.6, d.z); this.rode = true; for (const p of this.riders || []) { p.pose = 3; p.raise = .5; } }
  hopOff() { const r = this.r, d = r.d, c = world.trainCars[this.ride.i], a = c.rotation.y + PI / 2, nx = Math.cos(a), nz = -Math.sin(a); for (const s of [1, -1, 1.6, -1.6]) { const x = c.position.x + nx * 2.4 * s, z = c.position.z + nz * 2.4 * s; if (r.can(x, z) && world.canWalk(x, z)) { d.x = x; d.z = z; break; } } r.gy = world.gh(d.x, d.z); this.g.pos.set(d.x, r.gy, d.z); r.air = true; r.vy = 6; r.hop = .7; r.boost = 1.5; r.safe = 2; d.sit = 0; this.ride = null; this.rideCd = 8; world.trainRun.fast = 0; for (const p of this.riders || []) { p.pose = 4; p.raise = 0; } }
  rideStep(dt) {
    const r = this.r, g = this.g, d = r.d, c = world.trainCars[this.ride.i], a = c.rotation.y + PI / 2, v = world.trainRun.v; d.x = c.position.x; d.z = c.position.z; d.y = c.position.y + 2.12; d.yaw = a; d.sit += (0 - d.sit) * Math.min(1, dt * 9); d.move = 0; d.lean = d.air = d.sq = 0; d.sniff = 0; r.gy = d.y; r.hop = 0; r.air = false; g.pos.set(d.x, d.y, d.z); g.vel.set(Math.sin(a) * v, Math.cos(a) * v);
    const looked = g.look.x || g.look.y; g.yaw = wrap(g.yaw + g.look.x); g.pitch = clamp(g.pitch + g.look.y, -.5, .25); g.look.x = g.look.y = 0; r.idle = looked ? 0 : (r.idle || 0) + dt; if (r.idle > .35) g.yaw += wrap(Math.atan2(-g.vel.x, -g.vel.y) - g.yaw) * dt * 1.6;
  }
  trainStep(dt) {
    const r = this.r, d = r.d, T = world.trainRun, s = this.ride; if (!T) return; this.riderStep(dt); if (!s) { T.fast = this.sc.id === "train" ? .7 : 0; return; }
    T.fast = 3; s.t += dt; s.pay += dt; r.chainT = Math.max(r.chainT, 3); if (s.pay >= 1) { s.pay -= 1; r.score += 40 * r.mult(); r.stat.train++; r.recruit(d.x, d.z, 11, 1); if (R() < .3) r.pop(pick(["Is that a dog?", "On the train!", "Look!"]), d.x, d.y + 2.2, d.z, true); }
    const b = this.under.find(q => q[2] && Math.abs(q[0] - T.u) < 6) || this.under.find(q => Math.abs(q[0] - T.u) < 4); if (!b) s.last = 0; else if (!s.last) { s.last = 1; r.big(); r.win(600, b[2] ? `Under ${b[2]}!` : "Under the road!", d.x, d.y + 1.6, d.z); }
    if (s.t > 28) { r.say("Tickets, please!", 1.6); this.g.snd.miss(); this.hopOff(); }
  }

  /* ---------- the show ---------- */
  buildStage() {
    const m = new Mesh3(), { PLAIN, METAL, WOOD, GLOW, SPEAKER, SCREEN } = KIND, K = [.035, .035, .04], ST = [.30, .30, .32], [SUNLIT, DEPTH] = propMats(), LC = [[1, .25, .2], [.2, .5, 1], [1, .75, .2], [.7, .25, 1], [.2, 1, .6], [1, .4, .7]];
    m.box(0, H0 / 2, 0, 9, H0, 16, [.10, .085, .07], WOOD).box(-4.53, H0 / 2, 0, .06, H0, 16, K, PLAIN).box(4.35, 4.6, 0, .16, 7, 15.6, [.05, .05, .06], PLAIN).box(0, 8.3, 0, 9.8, .4, 16.8, K, METAL);
    /* lattice towers and a lattice front beam, not solid posts */
    const lat = (P, n) => { const c = (i, t) => [0, 1, 2].map(k => P[i][0][k] + (P[i][1][k] - P[i][0][k]) * t); for (let i = 0; i < 4; i++) { m.beam(P[i][0], P[i][1], .034, ST, METAL); for (let j = 0; j < n; j++) m.beam(c(i, j / n), c((i + 1) % 4, (j + 1) / n), .017, ST, METAL).beam(c(i, (j + 1) / n), c((i + 1) % 4, (j + 1) / n), .014, ST, METAL); } };
    for (const x of [-4.2, 4.2]) for (const z of [-7.7, 7.7]) { const w = .2; lat([[-w, -w], [w, -w], [w, w], [-w, w]].map(([a, b]) => [[x + a, 0, z + b], [x + a, 8.2, z + b]]), 16); m.box(x, .06, z, .7, .12, .7, ST, METAL); }
    { const w = .2; lat([[-w, -w], [w, -w], [w, w], [-w, w]].map(([a, b]) => [[-4.2 + a, 7.9 + b, -7.5], [-4.2 + a, 7.9 + b, 7.5]]), 28); } LC.forEach((c, i) => m.cyl(-4.2, 7.45, -6.2 + i * 2.48, .2, .26, .4, c, GLOW, 8));
    for (const z of [-9.7, 9.7]) { m.box(-3.4, 1.7, z, 1.7, 3.4, 2, K, PLAIN).box(-4.27, 1.7, z, .04, 3.1, 1.8, [.09, .09, .10], SPEAKER); /* hanging line array */ for (let i = 0; i < 6; i++) { const y = 7.35 - i * .5, x = -4.75 + i * i * .022; m.box(x, y, z * .9, .8, .46, 1.5, K, PLAIN).box(x - .41, y, z * .9, .03, .40, 1.42, [.09, .09, .10], SPEAKER); } m.beam([-4.6, 7.9, z * .9], [-4.75, 7.6, z * .9], .02, ST, METAL); }
    /* the LED wall behind the band, and a skirt on the deck front */ m.box(4.24, 4.6, 0, .03, 6.4, 15.0, [1, 1, 1], SCREEN).box(-4.56, H0 - .09, 0, .05, .18, 16.1, ST, METAL);
    m.box(1.8, H0 + .2, 0, 2.6, .4, 2.6, K, PLAIN).cyl(1.6, H0 + .4, -.5, .32, .32, .4, [.5, .08, .08], METAL, 12).cyl(1.6, H0 + .4, .5, .28, .28, .34, [.5, .08, .08], METAL, 12).cyl(2.3, H0 + .4, 0, .42, .42, .5, [.5, .08, .08], METAL, 12).cyl(1.3, H0 + 1.1, -.9, .3, .3, .03, [.6, .5, .2], METAL, 12);
    for (const z of [-3.5, 3.5]) m.box(-4.0, H0 + .18, z, .5, .34, .8, K, PLAIN).box(-3.74, H0 + .2, z, .02, .28, .7, [.09, .09, .10], SPEAKER).box(-1.0, H0 + .5, z * 1.2, .6, 1.0, .9, K, PLAIN); m.beam([-3.5, H0, 0], [-3.5, H0 + 1.15, 0], .018, [.5, .5, .5], METAL);
    const e = new THREE.Mesh(m.geo(), SUNLIT()); e.layers.enable(1); e.layers.enable(2); e.userData.depth = DEPTH(); e.frustumCulled = false; const G = this.stage = new THREE.Group(); G.scale.set(KX, KY, KX); G.add(e);
    this.beams = LC.map((c, i) => { const b = new THREE.Mesh(new THREE.ConeGeometry(2.8, 18, 14, 1, true).translate(0, -9, 0), mat({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uCol: { value: new THREE.Vector3(...c) }, uPulse: { value: 1 } }, vs: "varying float vK;void main(){vK=uv.y;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}", fs: "uniform vec3 uCol;uniform float uPulse;varying float vK;void main(){gl_FragColor=vec4(uCol*vK*vK*(.05+.4*uNight)*uPulse,1.);}" })); b.position.set(-4.2, 7.4, -6.2 + i * 2.48); b.renderOrder = 11; b.frustumCulled = false; G.add(b); return b; });
    this.g.e.scene.add(G);
  }
  showSetup(rr, near) {
    const g = this.g, y0 = this.y0 = world.h(SX, SZ), L = g.e.life.things; this.names = ACTS.map(a => a[rr() * a.length | 0]); if (!this.stage) this.buildStage(); this.stage.position.set(SX, y0, SZ); this.stage.visible = true; this.stage.updateMatrixWorld(true);
    /* clear the ground the stage and the pit stand on */ const inPit = (x, z) => Math.abs(x - SX + 5) < 17 && Math.abs(z - SZ) < 18; for (const p of g.crowd) if (inPit(p.x, p.z)) { p.hide = true; p.keep = 1; } for (const n of ["blanket", "cooler", "dog"]) L[n].list = L[n].list.filter(o => !inPit(o.x, o.z) || o === g.dog.d); g.e.life.dogs = g.e.life.dogs.filter(o => !inPit(o.x, o.z));
    this.bandP = [[-3, 0], [-2.2, -4.2], [-2.2, 4.2], [1.8, 0]].map(([a, b], i) => this.mk(rr, SX + a * KX, SZ + b * KX, 0, -PI / 2, { y: y0 + SH + (i === 3 ? .5 : 0), keep: 1, raise: i ? 0 : .5, scale: 1 }));
    this.fans = []; for (let i = 0; i < 160 && this.fans.length < 70; i++) { const x = SX - DX - 2 - rr() * 17, z = SZ + (rr() - .5) * 36; if (g.free(x, z, .3) && !this.fans.some(f => Math.hypot(f.x - x, f.z - z) < 1)) this.fans.push(this.mk(rr, x, z, rr() < .4 ? 3 : 0, PI / 2 + (rr() - .5) * .4)); }
    let n = 0; for (let i = 0; i < 300 && n < 34; i++) { const x = SX - 30 - rr() * 70, z = SZ + (rr() - .5) * 100; if (g.free(x, z, 2.2) && !near(x, z, 4.6)) { this.picnic(rr, x, z, PI / 2); n++; } }
  }
  cheer(k = 1) { const s = this.g.snd; s.burst(1.8, 1500, .4, .09 * k); s.burst(1.3, 2700, .6, .05 * k, 0, "bandpass", .12); for (let i = 0; i < 3; i++) s.note(1700 + R() * 700, R() * .5, .018 * k, .3); }
  enterStage() { const r = this.r, d = r.d; this.stT = 0; this.stPay = 0; r.stat.stage++; this.cheer(1.4); if (!this.crashed) { this.crashed = true; r.big(); r.win(800, "Crashed the stage!", d.x, d.y + 1.6, d.z); } else r.win(200, "Encore!", d.x, d.y + 1.6, d.z); for (const f of this.fans) if (!f.chase) f.pose = 3; }
  leaveStage(x) { const r = this.r, d = r.d; this.stCd = 7; if (x < SX - DX + .2) { r.big(); this.cheer(1.6); r.win(600, "Stage dive!", d.x, d.y + 1.6, d.z); r.recruit(SX - DX - 6, SZ, 12, 3); } }
  showStep(dt) {
    const r = this.r, d = r.d, g = this.g, D = Math.hypot(d.x - SX, d.z - SZ), act = Math.floor(this.t / 40) % 3; if (act !== this.actI && this.t > 3) { if (this.actI >= 0) this.cheer(); r.say(`On stage: ${this.names[act]}`, 2.4); this.actI = act; } this.micT -= dt; this.band.step(act, clamp(1.2 - D / 150, .2, 1), this.micT > 0);
    const beat = this.t * STYLE[act].bpm / 60, bop = Math.abs(Math.sin(beat * PI)), pulse = .55 + .9 * Math.pow(1 - (beat % 1), 2); for (const f of this.fans) if (!f.chase && !(f.tired > 0)) f.y = world.h(f.x, f.z) + bop * (.05 + (f.z * 7 % 1 + 1) % 1 * .12);
    this.beams.forEach((b, i) => { b.material.uniforms.uPulse.value = pulse; b.rotation.set(Math.sin(this.t * (.5 + act * .25) + i * 1.7) * .55, 0, -(.75 + Math.sin(this.t * .7 + i) * .3)); });
    if (!this.hinted && D < 26 && !r.onStage) { this.hinted = true; r.say("Jump onto the stage!", 2); }
    if (!r.onStage) return; this.stT += dt; this.stPay += dt; r.chainT = Math.max(r.chainT, 3); if (this.stPay >= 1) { this.stPay -= 1; r.score += 60 * r.mult(); }
    const s = this.bandP[0]; if (!this.micGone && Math.hypot(d.x - s.x, d.z - s.z) < 1.7) { this.micGone = true; this.micT = 10; r.carry("mic", 10); s.pose = 3; s.raise = 0; r.pop("My mic!", s.x, s.y + 2.1, s.z, true); r.win(700, "Stole the mic!", d.x, d.y + 1.6, d.z); r.recruit(SX - DX - 6, SZ, 16, 6); }
    if (this.stT > 7) { r.say("Security! Off you go", 1.5); g.vel.set(-15, 0); r.air = true; r.vy = 7.5; this.stT = 0; }
  }

  /* ---------- kites ---------- */
  kiteSetup(rr) { const g = this.g, T = this.r.T.kite.list; for (let i = 0; i < 300 && this.kites.length < 14; i++) { const x = 70 + rr() * 260, z = -170 + rr() * 160; if (!g.free(x, z, 1.5) || this.kites.some(k => Math.hypot(k.p.x - x, k.p.z - z) < 15) || Math.hypot(x - g.pos.x, z - g.pos.z) < 10) continue; const p = this.mk(rr, x, z, 0, 1.4, { raise: .55 }), o = { x, y: p.y + 20, z, yaw: 0, c: KITEC[rr() * KITEC.length | 0] }; T.push(o); this.kites.push({ p, o, own: false, H: 16 + rr() * 22, D: 14 + rr() * 14, ph: rr() * 9 }); } }
  kiteStep(dt) {
    const r = this.r, d = r.d, t = this.t, P = this.lines.geometry.attributes.position; let n = 0, own = 0;
    for (const k of this.kites) {
      if (!k.own && !k.p.chase && r.hug <= 0 && Math.hypot(k.p.x - d.x, k.p.z - d.z) < 1.9) { k.own = true; k.i = this.own++; k.p.raise = 0; r.stat.kites++; r.chaseP(k.p); r.pop("My kite!", k.p.x, k.p.y + 2.1, k.p.z, true); this.g.snd.voice("hey", 0, .9); this.g.snd.whoosh(.5, false); r.win(300, this.own > 1 ? `Kite thief x${this.own}!` : "Kite thief!", d.x, d.y + 1.6, d.z); if (this.own === 3) r.say("Kites lift your jumps!", 2); }
      let ax, ay, az, tx, ty, tz; if (k.own) { own++; const D = 1.5 + k.i * .8, H = 10 + k.i * 2.6; ax = d.x; ay = d.y + .85; az = d.z; tx = d.x - Math.sin(d.yaw) * D + Math.sin(t * 1.1 + k.ph) * 2.2; ty = d.y + H + Math.sin(t * 1.3 + k.ph) * .6; tz = d.z - Math.cos(d.yaw) * D + Math.cos(t * .9 + k.ph) * 2.2; } else { const a = Math.sin(t * .35 + k.ph) * .3; ax = k.p.x + .25; ay = k.p.y + 1.95; az = k.p.z; tx = k.p.x + k.D * Math.cos(a); tz = k.p.z - k.D * .3 + k.D * Math.sin(a); ty = k.p.y + k.H + Math.sin(t * .8 + k.ph) * 1.6; }
      const q = k.o, e = 1 - Math.exp(-dt * (k.own ? 2.4 : 4)); q.x += (tx - q.x) * e; q.y += (ty - q.y) * e; q.z += (tz - q.z) * e; q.yaw = Math.atan2(ax - q.x, az - q.z); P.setXYZ(n++, ax, ay, az); P.setXYZ(n++, q.x, q.y - .4, q.z);
    }
    P.needsUpdate = true; this.lines.geometry.setDrawRange(0, n); this.grav = 17 - Math.min(own, 5) * 2.2; this.kPay = (this.kPay || 0) + own * 12 * dt; if (this.kPay >= 1) { r.score += this.kPay | 0; this.kPay %= 1; }
  }

  /* ---------- frisbees: a sparkle on each one in the air nearby ---------- */
  discStep(dt) { const r = this.r, d = r.d; this.disc = null; let bd = 150; for (const f of this.g.e.life.fly) { const D = Math.hypot(f.d.x - d.x, f.d.z - d.z); if (D < bd) { bd = D; this.disc = f.d; } if (D < 80 && R() < dt * 22) r.puffs.put(f.d.x, f.d.y, f.d.z, 0, .3, 0, [1.5, 1.5, 1.2], .85, .09, .55, 0); } }

  /* ---------- side jobs: one at a time ---------- */
  spot(lo, hi, from) { const g = this.g, o = from || this.r.d, fa = Math.atan2(-Math.sin(g.yaw), -Math.cos(g.yaw)), B = this.sc.box; for (let i = 0; i < 60; i++) { const a = fa + (R() - .5) * (i < 30 ? 2.4 : 6.3), rad = lo + R() * (hi - lo), x = o.x + Math.sin(a) * rad, z = o.z + Math.cos(a) * rad; if (g.free(x, z, 1.2) && x > B[0] - 30 && x < B[1] + 30 && z > B[2] - 30 && z < B[3] + 30) return [x, z]; } return null; }
  sideStart() {
    const r = this.r, k = this.jobs[this.jobI++ % 3], T = r.T; let s = null;
    if (k === "geese") { const c = this.spot(26, 40); if (c) { s = { k, t: 40, n: 0, x: c[0], z: c[1], flee: 0, gone: 0, G: [] }; for (let i = 0; i < 6; i++) { const o = { ox: Math.sin(i * 1.05) * (1 + i % 2), oz: Math.cos(i * 1.05) * (1 + i % 2), x: c[0], z: c[1], y: 0, yaw: R() * 6.28, c: [1, 1, 1], phase: 0 }; s.G.push(o); T.goose.list.push(o); } } }
    if (k === "squirrel") { const d = r.d, near = (world.trees || []).filter(t => { const D = Math.hypot(t.x - d.x, t.z - d.z); return D > 18 && D < 42 && this.g.free(t.x + t.tr + .9, t.z); }), t = near.length ? pick(near) : null, c = t ? [t.x + t.tr + .9, t.z] : this.spot(20, 34); if (c) { s = { k, t: 40, n: 0, to: null, up: 0, o: { x: c[0], z: c[1], y: world.h(c[0], c[1]), yaw: R() * 6.28, c: [1, 1, 1], phase: 0 } }; T.squirrel.list.push(s.o); } }
    if (k === "ball") { const a = this.spot(22, 34); let b = null; for (let i = 0; i < 12 && a && !b; i++) { const q = this.spot(28, 46, { x: a[0], z: a[1] }); if (q && Math.hypot(q[0] - r.d.x, q[1] - r.d.z) > 20) b = q; } if (a && b) { s = { k, t: 48, ph: 0, o: { x: a[0], z: a[1], y: world.h(a[0], a[1]), yaw: 0, c: [1, 1, 1] } }; T.ball.list.push(s.o); s.kid = this.mk(R, b[0], b[1], 3, Math.atan2(a[0] - b[0], a[1] - b[1]), { scale: .6, keep: 1 }); r.pop("My ball!", b[0], world.h(b[0], b[1]) + 1.6, b[1], true); } }
    if (!s) { this.sideWait = 4; return; } this.side = s; r.say("Side job!", 1.3); this.g.snd.bell();
  }
  job_geese(s, dt) {
    const r = this.r, d = r.d, g = this.g; if (s.gone > 0) { s.gone -= dt; for (const o of s.G) { o.x += o.vx * dt; o.z += o.vz * dt; o.y += 4.5 * dt; o.phase += dt * 18; } return s.gone <= 0; }
    if (s.flee > 0) { s.flee -= dt; const nx = s.x + s.dx * 9.5 * dt, nz = s.z + s.dz * 9.5 * dt; if (g.free(nx, nz)) { s.x = nx; s.z = nz; } else { const a = Math.atan2(s.dx, s.dz) + 1.2; s.dx = Math.sin(a); s.dz = Math.cos(a); } }
    else if (Math.hypot(s.x - d.x, s.z - d.z) < 5.2) { s.n++; for (let i = 0; i < 3; i++) { g.snd.note(300 + R() * 40, i * .13, .10, .16); g.snd.burst(.12, 640, 7, .10, 0, "bandpass", i * .13); } const a = Math.atan2(s.x - d.x, s.z - d.z) + (R() - .5) * .9; s.dx = Math.sin(a); s.dz = Math.cos(a); if (s.n >= 3) { s.gone = 2.6; for (const o of s.G) { const b = a + (R() - .5) * .7, v = 9 + R() * 4; o.vx = Math.sin(b) * v; o.vz = Math.cos(b) * v; o.yaw = b; } r.pop("HONK!", s.x, d.y + 2, s.z, true); } else { s.flee = 1.9; r.win(120, `Shoo! ${s.n}/3`, s.x, d.y + 1.6, s.z); } }
    const run = s.flee > 0; for (const o of s.G) { o.x = s.x + o.ox; o.z = s.z + o.oz; o.y = world.h(o.x, o.z); if (run) { o.yaw = Math.atan2(s.dx, s.dz); o.phase += dt * 22; } else o.phase = 0; } return false;
  }
  job_squirrel(s, dt) {
    const r = this.r, d = r.d, o = s.o; if (s.up > 0) { s.up -= dt; o.y += 7 * dt; return s.up <= 0; }
    if (s.to) { const ex = s.to[0] - o.x, ez = s.to[1] - o.z, D = Math.hypot(ex, ez), v = 17 * dt; o.phase += dt * 26; if (D <= v) { o.x = s.to[0]; o.z = s.to[1]; s.to = null; } else { o.x += ex / D * v; o.z += ez / D * v; o.yaw = Math.atan2(ex, ez); } o.y = world.h(o.x, o.z) + Math.abs(Math.sin(o.phase)) * .22; return false; }
    o.y = world.h(o.x, o.z); if (Math.hypot(o.x - d.x, o.z - d.z) > 2.3) return false; s.n++; this.g.snd.burst(.05, 4200, 6, .12); this.g.snd.burst(.05, 4600, 6, .12, 0, "bandpass", .07); if (s.n >= 3) { s.up = 1.1; r.pop("Up the tree!", o.x, o.y + 1.4, o.z, true); return false; }
    const C = (world.trees || []).filter(t => { const D = Math.hypot(t.x - o.x, t.z - o.z); return D > 15 && D < 36 && (t.x - o.x) * (o.x - d.x) + (t.z - o.z) * (o.z - d.z) > 0 && this.g.free(t.x + t.tr + .9, t.z); }), t = C.length ? pick(C) : null; s.to = t ? [t.x + t.tr + .9, t.z] : this.spot(16, 28, o) || [o.x + 12, o.z]; r.win(120, `Almost! ${s.n}/3`, o.x, o.y + 1.4, o.z); return false;
  }
  job_ball(s) {
    const r = this.r, d = r.d; if (s.ph === 0 && Math.hypot(s.o.x - d.x, s.o.z - d.z) < 1.9 && r.hug <= 0) { s.ph = 1; r.drop(); const L = r.T.ball.list; L.splice(L.indexOf(s.o), 1); r.carry("ball", 99); r.mouth.keep = true; r.win(100, "Got it! Take it back", d.x, d.y + 1.6, d.z); }
    if (s.ph === 1 && Math.hypot(s.kid.x - d.x, s.kid.z - d.z) < 2.7) { r.mouth.keep = false; r.drop(); r.puffs.burst(24, s.kid.x, s.kid.y + 1.2, s.kid.z, [.8, .15, .22], { v: 1.6, up: 2.4, s: .16, grav: 0, life: 1.1 }); r.pop("Good dog!", s.kid.x, s.kid.y + 1.6, s.kid.z, true); return true; } return false;
  }
  sideEnd(won) {
    const r = this.r, s = this.side, T = r.T, d = r.d; for (const n of ["goose", "squirrel", "ball"]) T[n].list.length = 0; if (r.mouth && r.mouth.k === "ball") { r.mouth.keep = false; r.drop(); } if (s.kid) { s.kid.pose = won ? 3 : 0; s.kid.keep = 0; }
    if (won) { r.stat.side++; r.confetti(120); r.big(); this.g.snd.win(); r.win(s.k === "ball" ? 900 : 700, s.k === "geese" ? "Geese gone!" : s.k === "squirrel" ? "Tree'd the squirrel!" : "A good deed?!", d.x, d.y + 1.8, d.z); } else r.say("Side job missed", 1.3); this.side = null; this.sideWait = 9;
  }
  sideStep(dt) {
    const r = this.r, s = this.side; if (!s) { if ((this.sideWait -= dt) < 0 && r.left > 30 && !this.ride && !r.onStage) this.sideStart(); } else { s.t -= dt; if (this["job_" + s.k](s, dt)) this.sideEnd(true); else if (s.t <= 0 || r.left < .2) this.sideEnd(false); }
    const q = this.side, t = !q ? "" : (q.k === "geese" ? `Shoo the geese ${q.n}/3` : q.k === "squirrel" ? `Tree the squirrel ${q.n}/3` : q.ph ? "Take the ball back to the kid" : "Fetch the kid's ball") + ` \u00b7 ${Math.max(0, Math.ceil(q.t))}s`; if (t !== this.sideText) { this.sideText = t; r.drawDares(); }
  }
  /* ---------- riders on the mini train: they sit under the canopies and ride with it ---------- */
  trainSetup(rr) { const C = world.trainCars; this.riders = []; if (!C) return; for (let i = 1; i < C.length; i++) for (const sx of [-.98, -.13, .72, 1.57]) for (const sz of [-.26, .26]) if (rr() < .55) this.riders.push(this.mk(rr, 0, 0, 4, 0, { keep: 1, car: i, sx, sz, scale: .86 + rr() * .1 })); this.riderStep(0); }
  riderStep(dt) { const C = world.trainCars, d = this.g.pos, e = C && C[0].position; if (!e || !this.riders) return; const far = Math.hypot(e.x - d.x, e.z - d.z) > 260; for (const p of this.riders) { p.hide = far; if (far) continue; const c = C[p.car], a = c.rotation.y, cs = Math.cos(a), sn = Math.sin(a); p.x = c.position.x + p.sx * cs + p.sz * sn; p.z = c.position.z - p.sx * sn + p.sz * cs; p.y = c.position.y + .80; p.yaw = a + PI / 2; }
    if (!far && (this.bellT -= dt) < 0 && Math.hypot(e.x - d.x, e.z - d.z) < 45) { this.bellT = 7; this.g.snd.bell(); } }

  /* ---------- Barton Springs: the diving board and the big splash ---------- */
  springStep(dt) { const r = this.r, d = r.d, B = world.board, g = this.g; this.bombCd -= dt; if (!B || r.air || this.bombCd > 0 || r.hug > 0) return; const lx = B.x + B.nx * 3.4, lz = B.z + B.nz * 3.4; if (Math.hypot(d.x - lx, d.z - lz) < 2.4 && g.vel.x * -B.nx + g.vel.y * -B.nz > 2) { this.bombCd = 3; this.offBoard = this.t; d.x = B.x + B.nx * .5; d.z = B.z + B.nz * .5; g.pos.set(d.x, r.gy, d.z); g.vel.set(-B.nx * 9, -B.nz * 9); r.air = true; r.vy = 10.5; r.hop = 1.2; g.snd.note(180, 0, .16, .3); g.snd.note(360, .08, .12, .3); r.pop("Boing!", d.x, d.y + 2, d.z); } }
  /* called when the dog hits water; air = seconds of the jump that ended here. True if this was a scored splash */
  splash(x, y, z, air) {
    const r = this.r, g = this.g, pool = world.kindAt(x, z) === 2; if (this.sc.id !== "springs" || !pool) return false; const board = this.t - (this.offBoard || -9) < 4; if (air < .3 && !board) return false; this.offBoard = -9;
    r.stat.bombs++; r.stat.swim++; g.snd.splash(); g.snd.burst(.7, 500, .5, .5); r.puffs.burst(140, x, y + .5, z, [.80, .90, .98], { v: 7, up: 9, s: .16, life: 1.2 }); const N = g.crowd.filter(p => !p.hide && Math.hypot(p.x - x, p.z - z) < 9); N.forEach((p, i) => { p.soak = 1e3; if (i < 3) r.pop(pick(["Eek!", "So cold!", "My towel!", "Hey!"]), p.x, p.y + 2, p.z, true); }); r.stat.shake += N.length;
    if (board) r.big(); r.win((board ? 1500 : 500) + Math.round(air * 40) * 10 + N.length * 100, board ? "Off the diving board!" : N.length > 1 ? `Cannonball! Soaked ${N.length}` : "Cannonball!", x, y + 1.8, z);
    /* the whistle */ for (const t of [0, .22]) { g.snd.note(2950, t, .07, .16); g.snd.note(3120, t, .05, .16); } const q = g.crowd.filter(p => !p.hide && !p.chase && !p.boat && p.pose !== 11 && world.waterD(p.x, p.z) < -.5).sort((a, b) => Math.hypot(a.x - x, a.z - z) - Math.hypot(b.x - x, b.z - z))[0]; if (q && Math.hypot(q.x - x, q.z - z) < 40) { r.pop("No dogs in the pool!", q.x, q.y + 2.1, q.z, true); r.chaseP(q); } return true;
  }

  /* ---------- the lake: knock a paddler in ---------- */
  lakeSetup(rr) { const g = this.g, d = g.pos, B = g.crowd.filter(p => p.boat && p.at0).sort((a, b) => Math.hypot(a.x - d.x, a.z - d.z) - Math.hypot(b.x - d.x, b.z - d.z)).slice(0, 14), put = []; for (const p of B) for (let i = 0; i < 40; i++) { const a = rr() * 6.28, R = 16 + rr() * 60, x = d.x + Math.sin(a) * R, z = d.z + Math.cos(a) * R; if (world.waterD(x, z) < 7 || world.kindAt(x, z) === 1 || put.some(q => Math.hypot(q[0] - x, q[1] - z) < 10)) continue; put.push([x, z]); p.at0 = [x, z]; p.drift = 4 + rr() * 5; break; } }
  untip(p) { p.tipT = 0; p.boat = p.hull; p.pose = p.pose0; p.hull = null; }
  lakeStep(dt) {
    const r = this.r, d = r.d, g = this.g; if (!this.boats) this.boats = g.crowd.filter(p => p.boat && p.at0);
    for (const p of this.boats) { if (p.tipT > 0) { const h = p.hull; p.tipT -= dt; h.x += p.tvx * dt; h.z += p.tvz * dt; h.yaw += p.tw * dt; p.tvx *= 1 - dt; p.tvz *= 1 - dt; p.tw *= 1 - dt * .8; h.y = p.y; if (p.tipT <= 0) this.untip(p); continue; }
      if (p.tipCd > 0) { p.tipCd -= dt; continue; } if (Math.abs(p.x - d.x) > 2.6 || Math.hypot(p.x - d.x, p.z - d.z) > 2.6 || r.hug > 0) continue;
      const a = Math.atan2(p.x - d.x, p.z - d.z); p.tipT = 7; p.tipCd = 14; p.hull = p.boat; p.boat = {}; p.pose0 = p.pose; p.pose = 11; p.tvx = Math.sin(a) * 2.4; p.tvz = Math.cos(a) * 2.4; p.tw = 2.5; r.stat.tips++; g.snd.splash(); g.snd.burst(.5, 700, .6, .35); r.puffs.burst(70, p.x, p.y + .4, p.z, [.80, .90, .98], { v: 5, up: 6, s: .14 }); r.pop(pick(["Whoa!", "My board!", "Man overboard!", "Cold! Cold!"]), p.x, p.y + 2, p.z, true); r.win(500, r.stat.tips > 1 ? `Tipped a paddler x${r.stat.tips}!` : "Tipped a paddler!", d.x, d.y + 1.6, d.z); }
  }

  /* ---------- bats at dusk: two loose swarms that hunt low over the grass ---------- */
  batSetup(rr) { const L = this.r.T.bat.list; L.length = 0; for (let s = 0; s < 5; s++) { const S = { ph: s * 1.9 + rr() * 1.2, x: 0, y: 0, z: 0, spread: 1, cd: 0, call: 0, follow: 0, B: [] }; for (let i = 0; i < 38; i++) { const o = { x: 0, y: 0, z: 0, yaw: 0, c: [1, 1, 1], phase: .02 + rr() * 6, a: rr() * 6.28, w: (1.2 + rr() * 1.6) * (rr() < .5 ? -1 : 1), R: .8 + rr() * 3.6, h: (rr() - .5) * 2.6, scale: .8 + rr() * .5 }; S.B.push(o); L.push(o); } this.swarms.push(S); }
    /* glowing moths: catch one in the air and the bats come to you */ this.moths = []; for (let i = 0; i < 9; i++) { const m = { x: 0, y: 0, z: 0, cd: 0, ph: rr() * 9 }; this.mothPut(m, 14 + i * 9); this.moths.push(m); } this.mT = 0; this.hint = 1.2; }
  mothPut(m, far) { const d = this.r.d || { x: this.sc.at[0], z: this.sc.at[1] }, g = this.g, B = this.sc.box; for (let k = 0; k < 30; k++) { const a = R() * 6.28, D = (far || 30) + R() * 35, x = clamp(d.x + Math.cos(a) * D, B[0] + 8, B[1] - 8), z = clamp(d.z + Math.sin(a) * D, B[2] + 8, B[3] - 8); if (!g.free(x, z, 1.5)) continue; m.x = x; m.z = z; m.y = world.h(x, z) + 1.9; m.cd = 0; return; } m.cd = 2; }
  batStep(dt) {
    const r = this.r, d = r.d, t = this.t, g = this.g; if (this.hint > 0 && (this.hint -= dt) <= 0) r.say("Catch the glowing moths. They call the bats.", 3.5); this.batT = Math.max(0, this.batT - dt); this.grav = this.batT > 0 ? 8.5 : 17; if (this.batT > 0 && r.air && R() < dt * 40) r.puffs.put(d.x + (R() - .5), d.y + .6, d.z + (R() - .5), 0, -.4, 0, [.5, .3, .9], .6, .10, .5, 0);
    for (const S of this.swarms) { S.cd -= dt; S.call = Math.max(0, S.call - dt); S.follow = Math.max(0, S.follow - dt); S.spread += (1 - S.spread) * Math.min(1, dt * .9);
      let tx = 190 + 110 * Math.sin(t * .05 + S.ph), tz = -90 + 70 * Math.sin(t * .073 + S.ph * 2), ty = world.h(tx, tz) + 2.5 + 1.3 * Math.sin(t * .6 + S.ph), k = dt * 1.6;
      if (S.follow > 0) { tx = d.x - Math.sin(d.yaw) * .5; tz = d.z - Math.cos(d.yaw) * .5; ty = d.y + 1.5; k = dt * 7; } else if (S.call > 0) { tx = d.x + Math.cos(S.ph + t * .4) * 2.2; tz = d.z + Math.sin(S.ph + t * .4) * 2.2; ty = world.h(tx, tz) + 2.3; k = dt * 1.3; }
      if (!S.init) { S.init = 1; S.x = tx; S.y = ty; S.z = tz; } k = Math.min(1, k); S.x += (tx - S.x) * k; S.y += (ty - S.y) * k; S.z += (tz - S.z) * k; const tight = S.follow > 0 ? .42 : 1;
      for (const o of S.B) { o.a += o.w * dt * (S.follow > 0 ? 1.8 : 1); const Rr = o.R * S.spread * tight; o.x = S.x + Math.cos(o.a) * Rr; o.z = S.z + Math.sin(o.a) * Rr; o.y = S.y + o.h * S.spread * tight + Math.sin(o.a * 3) * .4; o.yaw = Math.atan2(-Math.sin(o.a) * o.w, Math.cos(o.a) * o.w); o.phase += dt * 34; }
      if (S.cd <= 0 && S.follow <= 0 && r.hop > .35 && Math.hypot(S.x - d.x, S.z - d.z) < 4.2) { S.cd = 10; S.follow = 7; S.spread = 3; this.batT = 7; r.stat.bats++; for (let i = 0; i < 5; i++) g.snd.note(5200 + R() * 2600, i * .05, .035, .09); r.win(400 + 150 * Math.min(r.stat.bats - 1, 6), r.stat.bats > 1 ? `Through the bats x${r.stat.bats}!` : "Through the bats!", d.x, d.y + 1.8, d.z); r.say(r.stat.bats === 1 ? "Bat wings! Your jumps go long." : "Bat wings!", 2); g.snd.shimmer(); } }
    { let nd = 1e9; for (const S of this.swarms) nd = Math.min(nd, Math.hypot(S.x - d.x, S.z - d.z)); g.snd.bats(clamp(1 - nd / 45, 0, 1), this.batT > 0, dt); }
    /* moths */ this.mT += dt; const emit = this.mT > .07; if (emit) this.mT = 0;
    for (const m of this.moths) { if (m.cd > 0) { m.cd -= dt; if (m.cd <= 0) this.mothPut(m); continue; } const D = Math.hypot(m.x - d.x, m.z - d.z); if (D > 120) { this.mothPut(m); continue; }
      if (emit && D < 90) { const a = t * 5 + m.ph; r.puffs.put(m.x + Math.cos(a) * .32, m.y + Math.sin(a * 1.7) * .22, m.z + Math.sin(a) * .32, 0, .15, 0, [3.2, 2.3, .6], .95, .20 + .05 * Math.sin(a * 3), .5, 0); r.puffs.put(m.x, m.y, m.z, 0, 0, 0, [2.2, 1.5, .4], .22, .75, .16, 0); if (R() < .3) r.puffs.put(m.x, m.y, m.z, (R() - .5) * .6, .5, (R() - .5) * .6, [1.5, 1.0, .3], .7, .05, .9, .4); }
      if (D < 2.1 && r.hop > .3) { m.cd = 5; r.stat.moths = (r.stat.moths || 0) + 1; r.puffs.burst(26, m.x, m.y, m.z, [1.7, 1.3, .45], { v: 3, up: 2, a: .95, s: .08, life: .7, grav: 2 }); g.snd.note(1320, 0, .09, .12); g.snd.note(1760, .08, .12, .12); r.win(200, r.stat.moths > 1 ? `Moth snack x${r.stat.moths}!` : "Moth snack!", d.x, d.y + 1.6, d.z); this.swarms.filter(S => S.follow <= 0).sort((a, b) => Math.hypot(a.x - d.x, a.z - d.z) - Math.hypot(b.x - d.x, b.z - d.z)).slice(0, 2).forEach(S => { S.call = 8; S.cd = Math.min(S.cd, .6); }); } }
  }
  /* signs for what is worth running to */
  signs() {
    const r = this.r, d = r.d, C = world.trainCars, m = o => Math.round(Math.hypot(o.x - d.x, o.z - d.z)); const c = C && C[1].position, tD = c ? m(c) : 1e9; r.sign("dTrain", !!c && !this.ride && (this.sc.id === "train" || tD < 150) && tD > 6, c ? c.x : 0, c ? c.y + 2.6 : 0, c ? c.z : 0, `Mini train ${tD} m`);
    const f = this.disc; r.sign("dDisc", !!f && !(r.mouth && r.mouth.k === "disc"), f ? f.x : 0, f ? f.y + .9 : 0, f ? f.z : 0, f ? `Frisbee ${m(f)} m` : "");
    const S = this.swarms.slice().sort((a, b) => m(a) - m(b))[0]; r.sign("dBat", !!S && S.cd <= 0, S ? S.x : 0, S ? S.y + 1.5 : 0, S ? S.z : 0, S ? `Bats ${m(S)} m` : ""); const B = this.sc.id === "springs" && world.board; r.sign("dBoard", !!B && this.bombCd <= 0 && !r.air, B ? B.x + B.nx * 3 : 0, B ? d.y + 3 : 0, B ? B.z + B.nz * 3 : 0, B ? `Diving board ${m({ x: B.x, z: B.z })} m` : ""); const M = this.moths && this.moths.filter(o => o.cd <= 0).sort((a, b) => m(a) - m(b))[0]; if (this.sc.id === "bats") r.sign("dBoard", !!M && this.batT <= 0, M ? M.x : 0, M ? M.y + .8 : 0, M ? M.z : 0, M ? `Moth ${m(M)} m` : "");
    const s = this.side, o = !s || s.gone > 0 || s.up > 0 ? null : s.k === "geese" ? s : s.k === "squirrel" ? s.o : s.ph ? s.kid : s.o; r.sign("dSideS", !!o, o ? o.x : 0, o ? (o.y || d.y) + 1.9 : 0, o ? o.z : 0, o ? `${s.k === "geese" ? "Geese" : s.k === "squirrel" ? "Squirrel" : s.ph ? "Kid" : "Ball"} ${m(o)} m` : "");
  }
}
