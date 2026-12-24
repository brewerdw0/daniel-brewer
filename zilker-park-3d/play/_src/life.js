/* A busy day in the park: picnics, frisbee, dogs, sunbathers, swimmers, people on the trails, bikes, and paddlers on the water.
   Where they gather follows the map (lawn, pool, trails, courts, playground, lake, creek). They are ordinary visitors: nobody here
   carries a camera or wears the photographer's shirt, so they never count as lookalikes. */
import * as THREE from "three";
import { F, world, rng, pip, lerp, LAKE_Y, POOL_Y, POOL_LAWN, LM } from "./data.js";
import { mat } from "./common.js";
import { DAY, treeUp } from "./clock.js";
import { randomPerson, P, FLAG, LOOKS, bit } from "./people.js";
const PI = Math.PI;
/* ---------- things they bring ---------- */
export class Bag { constructor() { this.p = []; this.n = []; this.c = []; this.i = []; }
  add(g, col, part = 0) { const b = this.p.length / 3, P2 = g.attributes.position, N = g.attributes.normal; for (let i = 0; i < P2.count; i++) { this.p.push(P2.getX(i), P2.getY(i), P2.getZ(i)); this.n.push(N.getX(i), N.getY(i), N.getZ(i)); this.c.push(...(col || [-1, 0, 0]), part); } const I = g.index; for (let i = 0; i < I.count; i++) this.i.push(b + I.getX(i)); return this; }
  box(x, y, z, a, b, c, col, part, rx = 0, rz = 0) { return this.add(new THREE.BoxGeometry(a, b, c).rotateX(rx).rotateZ(rz).translate(x, y, z), col, part); }
  /* a tapering tube along a path in the yz plane: [y, z, half width, half thickness, x offset] */
  path(x, pts, seg, col, part) { const v = [], ix = [], N = pts.length; pts.forEach((p, i) => { const a = pts[Math.max(0, i - 1)], c = pts[Math.min(N - 1, i + 1)], ty = c[0] - a[0], tz = c[1] - a[1], l = Math.hypot(ty, tz) || 1; for (let s = 0; s < seg; s++) { const q = s / seg * 2 * PI; v.push(x + (p[4] || 0) + Math.cos(q) * p[2], p[0] + Math.sin(q) * p[3] * tz / l, p[1] - Math.sin(q) * p[3] * ty / l); } }); for (let i = 0; i < N - 1; i++) for (let s = 0; s < seg; s++) { const a = i * seg + s, d = i * seg + (s + 1) % seg; ix.push(a, d, a + seg, d, d + seg, a + seg); } for (const e of [0, N - 1]) for (let s = 1; s < seg - 1; s++) ix.push(e * seg, e * seg + s, e * seg + s + 1); const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3)); g.setIndex(ix); g.computeVertexNormals(); return this.add(g, col, part); }
  ell(x, y, z, a, b, c, col, part, n = 9, m = 6) { return this.add(new THREE.SphereGeometry(1, n, m).scale(a, b, c).translate(x, y, z), col, part); }
  bar(a, b, r, col, part, s = 5) { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), g = new THREE.CylinderGeometry(r, r, d.length(), s, 1); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())).translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); return this.add(g, col, part); } }
/* front is +z; a color of null takes the owner's color. part: 1 to 4 legs, 5 tail, 6 head */
const DARK = [.03, .03, .035], STEEL = [.3, .31, .32];
export const MODELS = {
  bike() { const b = new Bag(); for (const z of [-.52, .53]) { b.add(new THREE.TorusGeometry(.33, .018, 5, 18).rotateY(PI / 2).translate(0, .35, z), DARK); for (let k = 0; k < 3; k++) { const a = k * PI / 3; b.bar([0, .35 - Math.sin(a) * .32, z - Math.cos(a) * .32], [0, .35 + Math.sin(a) * .32, z + Math.cos(a) * .32], .004, STEEL, 0, 3); } } const T = [[[0, .35, -.52], [0, .33, -.05]], [[0, .33, -.05], [0, .86, -.20]], [[0, .33, -.05], [0, .80, .34]], [[0, .78, -.18], [0, .82, .33]], [[0, .35, -.52], [0, .80, -.18]], [[0, .92, .32], [0, .35, .53]]]; T.forEach(([p, q]) => b.bar(p, q, .019, null)); b.bar([-.23, .98, .38], [.23, .98, .38], .014, DARK).bar([0, .90, .33], [0, .98, .38], .016, STEEL).box(0, .89, -.21, .13, .05, .24, DARK).bar([-.09, .30, -.05], [.09, .30, -.05], .02, STEEL); return b; },
  kayak() { const b = new Bag(), g = new THREE.SphereGeometry(1, 14, 8), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const z = p.getZ(i), y = p.getY(i); p.setXYZ(i, p.getX(i) * .37, y > 0 ? y * .17 + Math.pow(Math.abs(z), 4) * .10 : y * .16, z * 1.62); } g.computeVertexNormals(); b.add(g.translate(0, .10, 0), null).ell(0, .24, -.06, .23, .05, .46, DARK); b.box(0, .36, -.44, .36, .30, .05, DARK, 0, -.2); return b; },
  sup() { const b = new Bag(), g = new THREE.SphereGeometry(1, 16, 6), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const z = p.getZ(i); p.setXYZ(i, p.getX(i) * .40, p.getY(i) * .055 + Math.max(0, z - .6) * .25, z * 1.6); } g.computeVertexNormals(); return b.add(g.translate(0, .05, 0), null).box(0, .105, -.05, .5, .012, 1.0, [.16, .17, .18]); },
  dog() { const b = new Bag(), L = (part, x, pts, seg = 10, col = null) => b.path(x, pts, seg, col, part);
    L(0, 0, [[.500, -.318, .024, .030], [.497, -.290, .068, .072], [.478, -.225, .098, .102], [.476, -.120, .090, .090], [.464, 0, .099, .108], [.455, .100, .111, .130], [.460, .190, .110, .134], [.488, .255, .084, .104], [.520, .298, .050, .066]], 14);
    L(6, 0, [[.500, .215, .080, .098], [.560, .272, .070, .086], [.630, .318, .058, .068], [.690, .362, .046, .052]], 12); L(6, 0, [[.700, .328, .026, .028], [.712, .352, .062, .062], [.722, .398, .074, .072], [.716, .440, .064, .062], [.700, .470, .045, .047], [.690, .520, .037, .037], [.686, .566, .032, .030], [.686, .596, .014, .013]], 12);
    b.ell(0, .700, .594, .017, .013, .013, DARK, 6, 7, 5).box(0, .667, .556, .040, .004, .062, DARK, 6);
    for (const s of [-1, 1]) { L(6, s * .058, [[.768, .362, .010, .016], [.752, .372, .015, .032, s * .012], [.712, .384, .012, .036, s * .026], [.668, .392, .008, .026, s * .029], [.648, .394, .003, .010, s * .027]], 7); b.ell(s * .044, .733, .452, .0105, .0125, .0095, DARK, 6, 7, 5).ell(s * .046, .738, .4605, .0032, .0032, .0026, [.8, .8, .78], 6, 4, 3);
      const f = s > 0 ? 2 : 1, h = s > 0 ? 4 : 3; L(f, s * .068, [[.500, .180, .036, .060], [.420, .186, .036, .047], [.310, .194, .027, .031], [.225, .197, .023, .026], [.110, .200, .018, .019], [.040, .204, .020, .024]], 8); b.ell(s * .068, .021, .222, .027, .021, .041, null, f, 8, 5);
      L(h, s * .070, [[.500, -.190, .042, .086], [.420, -.198, .042, .076], [.325, -.192, .033, .050], [.245, -.222, .022, .029], [.190, -.252, .018, .021], [.105, -.244, .016, .018], [.040, -.238, .019, .023]], 8); b.ell(s * .070, .021, -.220, .026, .021, .041, null, h, 8, 5); }
    L(5, 0, [[.528, -.285, .022, .022], [.562, -.345, .022, .026], [.625, -.412, .018, .026], [.695, -.452, .012, .020], [.748, -.462, .003, .006]], 7);
    b.add(new THREE.TorusGeometry(.071, .010, 6, 16).scale(1, 1.22, 1).rotateX(.95).translate(0, .600, .296), [.50, .05, .04], 6); return b; },
  blanket() { const b = new Bag(); b.box(0, .02, 0, 2.1, .035, 1.7, null); for (const [x, z] of [[-.6, .4], [.5, -.45]]) b.box(x, .045, z, .42, .02, .34, [.55, .52, .44]); return b; },
  towel() { return new Bag().box(0, .02, 0, .82, .03, 1.9, null).box(0, .038, -.72, .70, .02, .16, [.6, .57, .5]); },
  cooler() { return new Bag().box(0, .19, 0, .58, .36, .36, null).box(0, .405, 0, .62, .07, .40, [.66, .65, .62]).bar([-.31, .30, -.12], [-.31, .30, .12], .014, STEEL); },
  disc() { return new Bag().add(new THREE.CylinderGeometry(.135, .150, .028, 14), null); },
};
const VS = `attribute vec4 aC;attribute vec4 iA;attribute vec4 iC;varying vec3 vW,vN,vC,vL;varying float vA;void rx(inout vec3 p,inout vec3 n,vec3 o,float a){float c=cos(a),s=sin(a);mat3 m=mat3(1.,0.,0.,0.,c,s,0.,-s,c);p=m*(p-o)+o;n=m*n;}
void main(){vec3 p=position,n=normal;float part=aC.w,ph=iC.w;
#ifdef DOG
 float run=smoothstep(.0,.6,iA2.x),sit=iA2.y,sn=iA2.z;if(part>.5&&part<4.5){float k=(part<1.5||part>3.5)?0.:PI;float a=sin(ph+k)*.62*run;bool back=part>2.5;if(back)a-=sit*1.2;rx(p,n,vec3(0.,.43,back?-.21:.19),a*(p.y<.44?1.:0.));if(back){p.y-=sit*.215;p.z+=sit*.04;}}
 if(part>4.5&&part<5.5){float w=sin(uTime*(9.+run*5.)+ph)*(.55);p.x+=w*(-p.z-.28)*1.0;} if(part>5.5){rx(p,n,vec3(0.,.52,.28),sn*1.15+.05*sin(ph)*run);p.y-=sn*.06;}
 p.y+=abs(sin(ph))*.045*run;if(part<.5||part>4.5){rx(p,n,vec3(0.,.42,.19),-sit*.62);} p*=iA2.w;
#endif
#ifdef BIRD
 if(part>.5&&part<2.5){float o=abs(p.x);if(ph>.01){p.y+=o*sin(ph)*.95;p.x*=1.5;}else{p.x*=.30;p.y-=.03;p.z-=.03;}}p*=1.5;
#endif
#ifdef LOOT
 p*=ph>.5?.62:1.35+1.7*sat((distance(iA.xyz,uEye)-14.)/45.);
#endif
 float c=cos(iA.w),s=sin(iA.w);mat2 R=mat2(c,-s,s,c);p.xz=R*p.xz;n.xz=R*n.xz;vW=p+iA.xyz;vN=n;vL=vec3(position.yz,aC.x<0.?1.:0.);vC=aC.x<0.?iC.rgb:aC.rgb;vA=sat(.55+position.y*.6);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`;
const FS = `varying vec3 vW,vN,vC,vL;varying float vA;void main(){
#ifdef SHADOW
gl_FragColor=vec4(1.);
#else
if(vW.y<uClipY)discard;vec3 n=normalize(vN);vec3 I=normalize(vW-cameraPosition);if(dot(n,I)>0.)n=-n;vec3 a=vC;
#ifdef CLOTH
vec2 q=abs(fract(vW.xz*2.2)-.5);a*=mix(1.,.55,step(.25,q.x)*.5+step(.25,q.y)*.5);
#endif
#ifdef DOG
if(vL.z>.5){/* coat: strands, a paler chest and muzzle, darker ears and back */float f=texture(tNoise,vL.yx*vec2(1.6,4.5)).b*.55+texture(tNoise,vL.yx*vec2(.9,2.6)).g*.9;a*=.42+.80*f;a=mix(a,min(a*1.7+.02,vec3(.62)),smoothstep(.44,.36,vL.x)*.45+smoothstep(.50,.56,vL.y)*.35);a*=1.-.22*smoothstep(.50,.58,vL.x)*step(vL.y,.24);n=normalize(n+(f-.7)*vec3(.35,.2,.35));}
#endif
float k,sv=liveShadow(vW+n*.03+uSun*.03,gl_FragCoord.xy,k);sv=mix(bakedSun(vW),sv,k);vec3 c=a*(uSunCol*sat(dot(n,uSun)*.9+.1)*sv+ambient(n,skyOcc(vW)*vA));vec3 H=normalize(uSun-I);c+=uSunCol*pow(max(dot(n,H),0.),50.)*.12*sv;
#ifdef LOOT
c=max(c,a*1.1)+a*.35;
#endif
gl_FragColor=vec4(haze(c,vW),1.);
#endif
}`;
export function makeThing(kind, MAX) {
  const b = MODELS[kind](), g = new THREE.InstancedBufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute("aC", new THREE.Float32BufferAttribute(b.c, 4)); g.setIndex(b.i); const dog = kind === "dog", at = dog ? ["iA", "iC", "iA2"] : ["iA", "iC"]; at.forEach(n => g.setAttribute(n, new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4).setUsage(THREE.DynamicDrawUsage))); g.instanceCount = 0;
  const defs = dog ? "#define DOG\n" : kind === "blanket" ? "#define CLOTH\n" : /bird|goose|bat/.test(kind) ? "#define BIRD\n" : /taco|hotdog|melon|disc/.test(kind) ? "#define LOOT\n" : "", vs = (dog ? "attribute vec4 iA2;" : "") + VS, m = new THREE.Mesh(g, mat({ defs, vs, fs: FS, side: THREE.DoubleSide })); m.userData.depth = mat({ defs: defs + "#define SHADOW\n", vs, fs: FS, side: THREE.DoubleSide }); m.frustumCulled = false; m.layers.enable(2); if (!/blanket|towel/.test(kind)) m.layers.enable(1); m.name = kind;
  return { m, list: [], MAX, fill(cam, fw, R) { let n = 0; const A = g.attributes.iA.array, C = g.attributes.iC.array, D = dog && g.attributes.iA2.array; for (const t of this.list) { if (n >= MAX || t.hide) continue; const dx = t.x - cam.position.x, dz = t.z - cam.position.z, d = Math.hypot(dx, dz); if (d > R || (d > 12 && dx * fw.x + dz * fw.z < d * .3)) continue; const o = n++ * 4; A[o] = t.x; A[o + 1] = t.y; A[o + 2] = t.z; A[o + 3] = t.yaw; C[o] = t.c[0]; C[o + 1] = t.c[1]; C[o + 2] = t.c[2]; C[o + 3] = t.phase || 0; if (D) { D[o] = t.move || 0; D[o + 1] = t.sit || 0; D[o + 2] = t.sniff || 0; D[o + 3] = t.scale || 1; } } g.instanceCount = n; m.visible = n > 0; at.forEach(k => { g.attributes[k].needsUpdate = true; }); } };
}
const CLOTHC = [[.45, .06, .05], [.06, .16, .34], [.10, .28, .20], [.55, .42, .14], [.42, .40, .36], [.35, .10, .26]], GEARC = [[.62, .16, .03], [.04, .30, .34], [.60, .42, .03], [.45, .05, .06], [.10, .26, .08], [.66, .64, .58]], COAT = [[.30, .17, .07], [.045, .04, .04], [.50, .36, .18], [.55, .52, .46], [.18, .10, .06], [.22, .21, .20]];
/* a way to follow: points with running length */
const way = (P2, w, o) => { const L = [0]; for (let i = 1; i < P2.length; i++) L.push(L[i - 1] + Math.hypot(P2[i][0] - P2[i - 1][0], P2[i][1] - P2[i - 1][1])); return { P: P2, L, len: L[L.length - 1], w, o }; };
function at(W, u, out) { const L = W.L; let a = 0, b = L.length - 1; while (b - a > 1) { const m = (a + b) >> 1; L[m] <= u ? a = m : b = m; } const k = (u - L[a]) / (L[b] - L[a] || 1), p = W.P[a], q = W.P[b], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; out.x = lerp(p[0], q[0], k); out.z = lerp(p[1], q[1], k); out.dx = (q[0] - p[0]) / l; out.dz = (q[1] - p[1]) / l; return out; }
export class Life {
  constructor(engine) {
    this.e = engine; const k = this.k = { low: .72, mid: .85, high: 1 }[engine.q.name]; this.group = new THREE.Group(); this.things = {}; for (const [n, m] of [["bike", 26], ["kayak", 26], ["sup", 16], ["dog", 41], ["blanket", 70], ["towel", 50], ["cooler", 50], ["disc", 12]]) { const t = this.things[n] = makeThing(n, m); this.group.add(t.m); } this.people = []; this.fly = []; this.dogs = []; this.pt = {};
  }
  /* free(x,z,pad) says whether ground is open. avoid: the hiding place, kept clear so his photo and the search stay fair */
  build(r, free, avoid, near) {
    const T = this.things; Object.values(T).forEach(t => { t.list.length = 0; }); this.people = []; this.fly = []; this.dogs = []; const out = this.people, pick = a => a[r() * a.length | 0], dark = DAY.night > .5, N = n => Math.max(1, Math.round(n * (this.fixK || this.k) * (dark ? .42 : 1))), clear = (x, z, d = 17) => !avoid || Math.hypot(x - avoid.x, z - avoid.z) > d;
    const man = (x, z, pose, yaw, y) => { const p = randomPerson(r); p.x = x; p.z = z; p.y = y === undefined ? world.h(x, z) : y; p.pose = pose; p.yaw = yaw; p.life = 1; out.push(p); return p; };
    const find = (test, x0, x1, z0, z1, pad = 1.2) => { for (let i = 0; i < 60; i++) { const x = lerp(x0, x1, r()), z = lerp(z0, z1, r()); if (test(x, z) && clear(x, z) && free(x, z, pad)) return [x, z]; } return null; };
    const lawn = F.lawn[0], onLawn = (x, z) => pip(lawn, x, z), swim = p => { p.bits &= ~((1 << P.PACK) | (1 << P.TOTE) | (1 << P.SKIRT) | (1 << P.BEARD) | FLAG.LONGSLEEVE); p.bits |= FLAG.SHORTS; if (r() < .55) p.shirt = p.skin; p.pants = pick(GEARC); return p; };
    const taken = [], apart = (x, z, d) => { if (taken.some(t => Math.hypot(t[0] - x, t[1] - z) < d)) return false; taken.push([x, z]); return true; };
    const dog = (x, z, kind, owner) => { const d = { x, z, y: world.h(x, z), yaw: r() * 6.28, c: pick(COAT), phase: 0, move: 0, scale: .72 + r() * .4, home: [x, z], ow: owner, t: r() * 5, kind, aim: [x, z], life: 1 }; T.dog.list.push(d); this.dogs.push(d); return d; };
    /* picnics: on the Great Lawn, then under the oaks around the playground and the tower */
    const picnic = (x, z) => { const a = r() * 6.28, c = pick(CLOTHC); T.blanket.list.push({ x, z, y: world.h(x, z) + .02, yaw: a, c }); const n = 2 + (r() * 3 | 0); for (let i = 0; i < n; i++) { const b = a + i / n * 6.28 + .4, px = x + Math.sin(b) * .75, pz = z + Math.cos(b) * .75; man(px, pz, r() < .22 && n < 4 ? 9 : 4, r() < .8 ? b + PI + (r() - .5) : b); } if (r() < .7) { const b = a + 1.5; T.cooler.list.push({ x: x + Math.sin(b) * 1.5, z: z + Math.cos(b) * 1.5, y: world.h(x + Math.sin(b) * 1.5, z + Math.cos(b) * 1.5), yaw: r() * 6, c: pick([[.05, .15, .35], [.42, .04, .04], [.08, .22, .14]]) }); } if (r() < .3) dog(x + 2.2, z + 1, "lie"); };
    for (let i = 0; i < N(56); i++) { const s = i % 3 ? [40, 340, -200, 20] : [90, 300, -130, -10], q = find((x, z) => onLawn(x, z) && apart(x, z, 9), ...s, 2.5); if (q) picnic(...q); }
    for (let i = 0; i < N(8); i++) { const q = find((x, z) => world.maskAt(x, z, 2) > 40 && world.maskAt(x, z, 0) < 30 && world.maskAt(x, z, 1) < 20 && world.waterD(x, z) < -8 && apart(x, z, 12), -330, -20, -60, 240, 1.5); if (q) picnic(...q); }
    /* frisbee and catch */
    if (!dark) for (let i = 0; i < N(this.fixK ? 13 : 6); i++) { const q = find((x, z) => onLawn(x, z) && apart(x, z, this.fixK ? 18 : 26), 30, 360, -190, 10, 3); if (!q) continue; const a = r() * 6.28, D = 7 + r() * 4, dx = Math.sin(a), dz = Math.cos(a), A = man(q[0] - dx * D, q[1] - dz * D, 10, a), B = man(q[0] + dx * D, q[1] + dz * D, 10, a + PI); A.phase = 0; B.phase = PI; const d = { c: pick(GEARC), yaw: 0, x: 0, y: 0, z: 0 }; T.disc.list.push(d); this.fly.push({ A, B, d, t: r() * 4, T: D * .17 + .5 }); if (r() < .5) dog(q[0], q[1], "chase", d); }
    /* dogs and their people */
    for (let i = 0; i < N(12); i++) { const q = i < 9 ? find((x, z) => onLawn(x, z) && apart(x, z, 9), 20, 420, -200, 20) : find(() => true, -330, 0, -40, 230); if (q) dog(q[0] + 1.5, q[1], "roam", man(q[0], q[1], r() < .5 ? 0 : 5, r() * 6.28)); }
    /* people standing about in twos and threes, some with a kite line */
    for (let i = 0; i < N(40); i++) { const q = i < 33 ? find((x, z) => onLawn(x, z) && apart(x, z, 6), 40, 400, -200, 10) : find((x, z) => world.waterD(x, z) < -3, -300, 330, -60, 300); if (!q) continue; const n = 2 + (r() * 2 | 0); for (let k = 0; k < n; k++) { const a = k / n * 6.28 + r(); man(q[0] + Math.sin(a) * .8, q[1] + Math.cos(a) * .8, r() < .5 ? 5 : 0, a + PI); } }
    if (!dark) (this.e.props.kites || []).slice(0, 3).forEach(k => { if (clear(k.hx, k.hz)) man(k.hx - .2, k.hz, 0, 1.4).raise = .55; });
    /* the pool: towels on the grass slopes, people on the edge, swimmers */
    const south = [[-190, 352], [-120, 346], [-46, 332], [-34, 384], [-80, 408], [-116, 386], [-124, 362], [-180, 366]], onSlope = (x, z) => pip(south, x, z) || pip(POOL_LAWN, x, z);
    for (let i = 0; i < N(46); i++) { const s = i % 5 < 3 ? [-186, -36, 334, 406] : [-316, -40, 262, 336], q = find((x, z) => onSlope(x, z) && world.waterD(x, z) < -2.5 && world.maskAt(x, z, 1) < 60 && apart(x, z, 3.4), ...s, .6); if (!q) continue; const up = i % 5 < 3 ? PI : 0, a = up + (r() - .5) * .5; T.towel.list.push({ x: q[0], z: q[1], y: world.h(...q) + .03, yaw: a, c: pick(CLOTHC) }); const p = swim(man(q[0], q[1], r() < .55 ? 9 : 4, a)); if (p.pose === 9) { p.x += Math.sin(a) * .75; p.z += Math.cos(a) * .75; p.y = world.h(p.x, p.z) + .04; } }
    for (let i = 0; i < N(22); i++) { for (let t = 0; t < 40; t++) { const x = lerp(-310, -44, r()), z = lerp(286, 364, r()), d = world.waterD(x, z); if (!pip(F.pool, x, z) || d < 2 || !clear(x, z, 9)) continue; const p = swim(man(x, z, r() < .55 ? 11 : 12, r() * 6.28, POOL_Y)); if (p.pose === 11) { p.drift = 5 + r() * 6; p.at0 = [x, z]; p.yaw = 1.76 + (r() < .5 ? PI : 0); p.sp = .55 + r() * .3; } p.bits &= ~((1 << P.SUNHAT) | (1 << P.CAP)); p.phase = r() * 6; break; } }
    for (let i = 0; i < N(12); i++) { const q = find((x, z) => { const d = world.waterD(x, z); return d < -1 && d > -5; }, -310, -44, 280, 366, .3); if (q) swim(man(q[0], q[1], r() < .4 ? 5 : 0, r() * 6.28)); }
    /* sand courts: four a side for looks */
    if (!dark) F.sand.slice(0, 1).forEach(S => { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; S.forEach(p => { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]); }); for (let i = 0; i < N(13); i++) { const q = find((x, z) => pip(S, x, z) && apart(x, z, 3), x0, x1, z0, z1, .5); if (q) { const p = swim(man(...q, r() < .3 ? 3 : r() < .5 ? 1 : 0, r() * 6.28)); p.move = p.pose === 1 ? .5 : 0; if (p.pose === 1) p.jog = 1; } } });
    /* playground */
    if (!dark) for (let i = 0; i < N(14); i++) { const a = r() * 6.28, d = 4 + r() * 13, x = LM_PLAY[0] + Math.cos(a) * d, z = LM_PLAY[1] + Math.sin(a) * d; if (!clear(x, z) || !free(x, z, .4)) continue; const p = man(x, z, r() < .4 ? 5 : r() < .3 ? 4 : 0, r() * 6.28); if (i % 3) { p.scale = .56 + r() * .16; p.bits &= ~(1 << P.BEARD); if (r() < .5) { p.pose = 1; p.move = 1; p.run = .6; p.jog = 1; p.ring = [x, z, 1.5 + r() * 2]; } } }
    /* families under the holiday tree after dark */
    if (dark && treeUp()) for (let i = 0; i < Math.round(34 * this.k); i++) { const a = r() * 6.28, d = 3 + r() * 19, x = LM.tower[0] + Math.cos(a) * d, z = LM.tower[1] + Math.sin(a) * d; if (!clear(x, z) || !free(x, z, .5)) continue; const p = man(x, z, r() < .4 ? 5 : 0, r() < .6 ? Math.atan2(LM.tower[0] - x, LM.tower[1] - z) : r() * 6.28); if (i % 4 === 0) { p.scale = .58 + r() * .16; p.bits &= ~(1 << P.BEARD); if (i % 8 === 0) { p.pose = 1; p.move = 1; p.run = .6; p.jog = 1; p.ring = [x, z, 1.4 + r()]; } } }
    /* a short line at each food trailer */
    for (const t of this.e.extras ? this.e.extras.trailers : []) for (let i = 0; i < 4; i++) { const x = t.front[0] + Math.sin(t.yaw) * i * .95 + (r() - .5) * .3, z = t.front[2] + Math.cos(t.yaw) * i * .95 + (r() - .5) * .3; if (clear(x, z)) man(x, z, i % 3 === 1 ? 5 : 0, t.yaw + PI + (r() - .5) * .7); }
    /* the trails, bikeways and quiet park roads */
    if (!this.ways) { const W = []; F.paths.forEach(p => { if (p.c > 2) return; const w = way(p.p, p.w, 0); if (w.len > 70 && w.P.some(q => q[0] > -1750 && q[0] < 760 && world.nearD(q[0], q[1]) < 1)) { w.bike = p.c === 0; w.lake = p.n >= 0; W.push(w); } }); F.roads.forEach(p => { if (p.c < 4 || p.w > 7) return; const w = way(p.p, p.w, p.w * .5 - .8); if (w.len > 120 && w.P.every(q => q[0] > -500 && q[0] < 760 && q[1] > -460 && q[1] < 330)) { w.bike = w.road = true; W.push(w); } }); this.ways = W; }
    const W = this.ways, near2 = W.filter(w => near && w.P.some(q => Math.hypot(q[0] - near.x, q[1] - near.z) < 260)), mover = (kind, w) => { const p = man(0, 0, kind === "bike" ? 6 : 1, 0, 0); p.w = w; p.u = r() * w.len; p.dir = r() < .5 ? 1 : -1; p.side = (w.o || w.w * .25) + (r() - .5) * .3; p.sp = kind === "bike" ? 4.2 + r() * 1.8 : kind === "run" ? 2.7 + r() * .8 : 1.15 + r() * .35; p.move = kind === "bike" ? 0 : kind === "run" ? 1 : .85; p.run = kind === "run" ? .55 : 0; if (kind !== "walk") { p.bits &= ~((1 << P.TOTE) | (1 << P.SKIRT) | (1 << P.SUNHAT)); p.bits |= FLAG.SHORTS; } if (kind === "bike") { const b = { x: 0, y: 0, z: 0, yaw: 0, c: pick(GEARC) }; p.bike = b; T.bike.list.push(b); p.bits |= 1 << P.CAP; } if (kind === "walk" && r() < .22) { const d = dog(0, 0, "heel", p); d.off = r() < .5 ? .8 : -.8; } this.step1(p, 0); return p; };
    const total = W.reduce((s, w) => s + w.len, 0), any = f => { let u = r() * total; for (const w of W) { u -= w.len; if (u < 0) return f(w) ? w : any(f); } return W[0]; };
    if (W.length) { for (let i = 0; i < N(30); i++) mover("walk", near2.length && i % 3 ? pick(near2) : any(() => true)); for (let i = 0; i < N(16); i++) mover("run", near2.length && i % 2 ? pick(near2) : any(() => true)); const bw = W.filter(w => w.bike), nb = near2.filter(w => w.bike); for (let i = 0; i < N(16); i++) mover("bike", nb.length && i % 2 ? pick(nb) : pick(bw)); }
    /* on the water: the lake, and the creek below the pool */
    const boat = (x0, x1, z0, z1, y, sup) => { for (let t = 0; t < 60; t++) { const x = lerp(x0, x1, r()), z = lerp(z0, z1, r()); if (world.waterD(x, z) < 6 || world.kindAt(x, z) === 1 || !apart(x, z, 7)) continue; const e = 6, gx = world.waterD(x + e, z) - world.waterD(x - e, z), gz = world.waterD(x, z + e) - world.waterD(x, z - e), a = Math.atan2(-gz, gx) + (r() < .5 ? 0 : PI) || r() * 6; const p = man(x, z, sup ? 8 : 7, a, y); p.at0 = [x, z]; p.drift = 6 + r() * 10; p.sp = .7 + r() * .4; p.boat = { x, y, z, yaw: a, c: pick(GEARC) }; p.bits |= 1 << (sup ? P.PADDLE1 : P.PADDLE); p.bits &= ~((1 << P.PACK) | (1 << P.TOTE) | (1 << P.SKIRT)); p.phase = r() * 6; T[sup ? "sup" : "kayak"].list.push(p.boat); if (sup && r() < .25) { const d = dog(x, z, "deck", p); d.scale = .7; } return; } };
    for (let i = 0; i < N(18); i++) boat(-80, 760, -430, 20, LAKE_Y, i % 5 > 2); for (let i = 0; i < N(13); i++) boat(20, 640, 40, 340, LAKE_Y, i % 5 > 2);
    void LM; return out;
  }
  /* one walker, runner or rider, moved along its way */
  step1(p, dt) { const w = p.w; p.u += p.dir * p.sp * dt; if (p.u > w.len - .5) { p.u = w.len - .5; p.dir = -1; } else if (p.u < .5) { p.u = .5; p.dir = 1; } const q = at(w, p.u, this.pt), dx = q.dx * p.dir, dz = q.dz * p.dir, x = q.x - dz * p.side, z = q.z + dx * p.side; const yaw = Math.atan2(dx, dz); if (!dt) p.yaw = yaw; else { const e = Math.atan2(Math.sin(yaw - p.yaw), Math.cos(yaw - p.yaw)); p.yaw += e * Math.min(1, dt * 5); } p.x = x; p.z = z; p.phase += p.sp * dt * (p.bike ? 1.5 : p.run ? 2.6 : 4.1); if (p.phase > 628) p.phase -= 628.3185; }
  update(dt, t, cam) {
    const cx = cam.position.x, cz = cam.position.z; for (const p of this.people) {
      if (p.w) { this.step1(p, dt); if (Math.hypot(p.x - cx, p.z - cz) < 330) p.y = world.gh(p.x, p.z); if (p.bike) { const b = p.bike; b.x = p.x; b.z = p.z; b.y = p.y; b.yaw = p.yaw; } }
      else if (p.drift) { const s = p.sp / p.drift, a = t * s + p.phase0 || (p.phase0 = p.phase, t * s + p.phase), k = Math.sin(a), v = Math.cos(a); if (p.dirX === undefined) { p.dirX = Math.sin(p.yaw); p.dirZ = Math.cos(p.yaw); p.y0 = p.yaw; } p.x = p.at0[0] + p.dirX * k * p.drift; p.z = p.at0[1] + p.dirZ * k * p.drift; const want = p.y0 + (v < 0 ? PI : 0), e = Math.atan2(Math.sin(want - p.yaw), Math.cos(want - p.yaw)); p.yaw += e * Math.min(1, dt * 1.2); p.phase += dt * 1.7; if (p.boat) { p.y = LAKE_Y + Math.sin(t * 1.1 + p.drift) * .02; Object.assign(p.boat, { x: p.x, y: p.y, z: p.z, yaw: p.yaw }); } }
      else if (p.jog) { if (p.ring) { p.phase += dt * 7; const a = p.phase * .16; p.x = p.ring[0] + Math.cos(a) * p.ring[2]; p.z = p.ring[1] + Math.sin(a) * p.ring[2]; p.y = world.h(p.x, p.z); p.yaw = -a; } else p.phase += dt * 5; }
    }
    for (const f of this.fly) { f.t += dt; const L = f.T + 1.1, k = Math.floor(f.t / L), q = Math.min(1, (f.t - k * L) / f.T), A = k % 2 ? f.B : f.A, B = k % 2 ? f.A : f.B; f.d.x = lerp(A.x, B.x, q); f.d.z = lerp(A.z, B.z, q); f.d.y = lerp(A.y, B.y, q) + 1.15 + Math.sin(q * PI) * 1.4; f.d.yaw = f.t * 14; A.raise = 0; A.phase = f.t; }
    for (const d of this.dogs) this.dogStep(d, dt);
  }
  dogStep(d, dt) {
    const go = (x, z, v) => { const ex = x - d.x, ez = z - d.z, D = Math.hypot(ex, ez); if (D < .35) { d.move += (0 - d.move) * Math.min(1, dt * 6); return D; } const s = Math.min(v, D * 2.2); d.x += ex / D * s * dt; d.z += ez / D * s * dt; const w = Math.atan2(ex, ez), e = Math.atan2(Math.sin(w - d.yaw), Math.cos(w - d.yaw)); d.yaw += e * Math.min(1, dt * 7); d.move += (Math.min(1, s / 2.4) - d.move) * Math.min(1, dt * 6); d.phase += dt * (3 + s * 2.6); return D; };
    d.t -= dt; const o = d.ow;
    if (d.kind === "heel") { const s = Math.sin(o.yaw), c = Math.cos(o.yaw); go(o.x + c * d.off + s * .5, o.z - s * d.off + c * .5, 3.4); if (!d.set) { d.set = 1; d.x = o.x + c * d.off; d.z = o.z - s * d.off; d.yaw = o.yaw; } }
    else if (d.kind === "chase") go(o.x + 1, o.z + .8, 6.5);
    else if (d.kind === "roam") { if (d.t < 0) { d.t = 2 + Math.random() * 5; const a = Math.random() * 6.28, q = 2 + Math.random() * 8; d.aim = [o.x + Math.cos(a) * q, o.z + Math.sin(a) * q]; if (!world.canWalk(...d.aim)) d.aim = [o.x + 1, o.z]; d.sniff = 0; d.nx = Math.random() < .5 ? 1 : 0; } const D = go(d.aim[0], d.aim[1], 3.8); d.sniff = (d.sniff || 0) + ((D < .5 && d.nx ? 1 : 0) - (d.sniff || 0)) * Math.min(1, dt * 5); d.sit = D < .5 && !d.nx ? 1 : 0; }
    else if (d.kind === "deck") { d.x = o.x + Math.sin(o.yaw) * .85; d.z = o.z + Math.cos(o.yaw) * .85; d.y = o.y + .1; d.yaw = o.yaw; d.sit = 1; return; }
    else { d.sit = 1; return; }
    d.y = world.gh(d.x, d.z, d.y + .5);
  }
  sync(cam, fw) { const R = { low: 200, mid: 280, high: 380 }[this.e.q.name]; for (const [n, t] of Object.entries(this.things)) t.fill(cam, fw, n === "disc" ? 120 : R); }
}
const LM_PLAY = [-43, 234]; void bit; void LOOKS;
