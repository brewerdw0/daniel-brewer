/* Trees: each crown is a set of leaf sprays with normals bent outward from the clump they belong to, so light rolls across the crown like a real tree.
   Beyond the near range the same trees are drawn as flat pictures of themselves, rendered once at load (color and normal), and lit by the same code. */
import * as THREE from "three"; 
import { world, X0, Z0, X1, Z1, F, rng, clamp, lerp, raster, sampler, ss, pip, LM, POOL_LAWN } from "./data.js";
import { U, mat, SUN } from "./common.js";

const V3 = THREE.Vector3;
/* shape: H height, R crown radius, trunk fraction, clump layout */
const KINDS = [
  { seed: 3, H: 11.5, R: 8.4, trunk: .38, clumps: 30, flat: .52, tr: .46, tint: [.90, 1, .85], crs: 1.0 },   /* wide, low, spreading */
  { seed: 8, H: 13.5, R: 7.6, trunk: .39, clumps: 28, flat: .68, tr: .42, tint: [.95, 1.02, .8], crs: 1.05 },
  { seed: 14, H: 17, R: 6.6, trunk: .36, clumps: 30, flat: 1.0, tr: .36, tint: [1.08, 1.05, .72], crs: 1.1 },   /* tall, rounded */
  { seed: 21, H: 21, R: 5.4, trunk: .26, clumps: 30, flat: 1.65, tr: .46, tint: [1.0, .92, .62], crs: 1.0, cone: 1 }, /* tall, tapering */
  { seed: 33, H: 6.2, R: 3.5, trunk: .10, clumps: 15, flat: .85, tr: .16, tint: [.78, .92, .86], crs: .85 },  /* small, dense */
];
export const TREE_KINDS = KINDS;
function buildTree(k, cards) {
  const r = rng(k.seed), pos = [], nor = [], uv = [], dat = [], idx = []; /* dat: occlusion, sway, leaf(1)/bark(0), seed */
  const tube = (pts, r0, r1, seg = 7) => { const base = pos.length / 3; pts.forEach((p, i) => { const t = i / (pts.length - 1), dir = new V3().subVectors(pts[Math.min(i + 1, pts.length - 1)], pts[Math.max(i - 1, 0)]).normalize(), a = new V3(1, 0, .01).cross(dir).normalize(), b = new V3().crossVectors(dir, a), rad = lerp(r0, r1, Math.pow(t, .8)) * (i === 0 && r0 > .2 ? 1.5 : 1); for (let s = 0; s <= seg; s++) { const q = s / seg * 6.2832, n = a.clone().multiplyScalar(Math.cos(q)).addScaledVector(b, Math.sin(q)); pos.push(p.x + n.x * rad, p.y + n.y * rad, p.z + n.z * rad); nor.push(n.x, n.y, n.z); uv.push(s / seg * 2, p.y * .5 + p.x * .3); dat.push(clamp(.95 - Math.max(0, p.y / k.H - k.trunk * .75) * 2.4, .3, 1), clamp((p.y / k.H - .2) * .5, 0, .4), 0, 0); } if (i) for (let s = 0; s < seg; s++) { const o = base + (i - 1) * (seg + 1) + s; idx.push(o, o + 1, o + seg + 1, o + 1, o + seg + 2, o + seg + 1); } }); };
  const y0 = k.H * k.trunk, cy = y0 + (k.H - y0) * .46, ch = (k.H - y0) * .5; const bend = new V3((r() - .5) * 1.2, 0, (r() - .5) * 1.2);
  const fork = new V3(bend.x * .7, y0 * 1.15, bend.z * .7), top = new V3(bend.x, k.cone ? k.H * .93 : cy + ch * .25, bend.z); tube([new V3(0, -.6, 0), new V3(bend.x * .02, .35, bend.z * .02), new V3(bend.x * .1, y0 * .4, bend.z * .1), new V3(bend.x * .45, y0 * .85, bend.z * .45), fork, fork.clone().lerp(top, .5).add(new V3((r() - .5) * .5, 0, (r() - .5) * .5)), top], k.tr, k.tr * (k.cone ? .12 : .16), 9);
  const cl = []; for (let i = 0; i < k.clumps; i++) { const g = i * 2.39996, f = (i + .5) / k.clumps; let y = 1 - 1.72 * f; const rr = Math.sqrt(Math.max(0, 1 - y * y)); const out = .58 + r() * .34; let R = k.R * out * (k.cone ? lerp(1.12, .42, (y + 1) / 2) : 1); const c = new V3(Math.cos(g + (r() - .5) * .7) * rr * R + bend.x, cy + y * ch * .84 + (r() - .5) * ch * .34, Math.sin(g) * rr * R + bend.z); cl.push({ c, s: k.R * (k.cone ? .34 : .335) * (.72 + r() * .62) * k.crs }); }
  cl.push({ c: new V3(bend.x, cy + ch * .2, bend.z), s: k.R * .55 });
  if (k.cone) cl.forEach((q, i) => { if (i % 2) return; const y = clamp(q.c.y - k.R * .25, y0, k.H * .85), b = new V3(bend.x, y, bend.z); tube([b, b.clone().lerp(q.c, .5).add(new V3(0, .3, 0)), q.c], k.tr * .22, k.tr * .05, 4); });
  else { /* a handful of main limbs, each splitting toward its share of the crown */ const n = k.R > 5 ? 5 : 4, limb = Array.from({ length: n }, () => []); cl.forEach(q => { const a = (Math.atan2(q.c.z - fork.z, q.c.x - fork.x) + 6.2832) % 6.2832; limb[Math.floor(a / 6.2832 * n) % n].push(q.c); });
    limb.forEach((L, i) => { if (!L.length) return; const m = L.reduce((a, c) => a.add(c), new V3()).multiplyScalar(1 / L.length), s0 = fork.clone().add(new V3(0, -y0 * (.05 + .16 * (i % 3)), 0)), e = s0.clone().lerp(m, .62); const mid = s0.clone().lerp(e, .5).add(new V3((r() - .5) * k.R * .12, -k.R * .03 + r() * k.R * .05, (r() - .5) * k.R * .12)); tube([s0, mid, e], k.tr * .56, k.tr * .15, 7); L.forEach((c, j2) => { if (j2 % 2 && L.length > 4) return; tube([e, e.clone().lerp(c, .55).add(new V3((r() - .5) * .8, (r() - .2) * .7, (r() - .5) * .8)), c], k.tr * .16, k.tr * .04, 4); }); }); }
  const center = new V3(bend.x, cy - ch * .25, bend.z), per = Math.round(cards / cl.length);
  cl.forEach(q => { for (let i = 0; i < per; i++) {
    /* point in the shell of the clump */
    const u = r() * 2 - 1, a = r() * 6.2832, s = Math.sqrt(1 - u * u), d = new V3(Math.cos(a) * s, u * .82, Math.sin(a) * s), rad = q.s * (.45 + .5 * Math.sqrt(r())); const p = q.c.clone().addScaledVector(d, rad); { const lo = y0 * (k.H > 8 ? .82 : .62); if (p.y < lo) p.y = lo + r(); }
    const size = k.R * (.25 + r() * .13) * Math.sqrt(420 / cards) * 1.05; const n = d.clone().multiplyScalar(.80).add(p.clone().sub(center).normalize().multiplyScalar(.45)).normalize();
    /* card plane: random, leaning outward */
    const face = d.clone().add(new V3(r() - .5, r() - .5, r() - .5).multiplyScalar(1.5)).normalize(), t = new V3(r() - .5, r() - .5, r() - .5).cross(face).normalize(), b = new V3().crossVectors(face, t); const at = r() * 4 | 0, ux = (at % 2) * .5, uy = (at >> 1) * .5, base = pos.length / 3;
    const hgt = clamp((p.y - y0) / (k.H - y0), 0, 1), inner = clamp(p.distanceTo(new V3(center.x, cy, center.z)) / k.R, 0, 1); const occ = clamp((.22 + .38 * hgt + .40 * inner) * (.42 + .58 * (u * .5 + .5)) * (.45 + .55 * (rad / q.s - .45) / .5) * 1.35, .06, 1);
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([x, y]) => { const v = p.clone().addScaledVector(t, x * size).addScaledVector(b, y * size); const nn = n.clone().addScaledVector(t, x * .35).addScaledVector(b, y * .35).normalize(); pos.push(v.x, v.y, v.z); nor.push(nn.x, nn.y, nn.z); uv.push(ux + (x + 1) * .25, uy + (y + 1) * .25); dat.push(occ, .35 + .65 * inner, 1, r()); }); idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
  } });
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute("aDat", new THREE.Float32BufferAttribute(dat, 4)); g.setIndex(idx); return g;
}

const LEAF_ALB = `uniform vec3 uTint;
vec3 leafAlb(vec4 t,float seed,float inst){vec3 a=mix(vec3(.030,.068,.020),vec3(.088,.122,.030),t.g*1.1);a*=.30+1.25*t.r;a=mix(a,a*vec3(1.75,1.05,.6),smoothstep(.80,1.,inst)*.75);a=mix(a,a*vec3(.80,.94,.98),smoothstep(.38,0.,inst)*.7);return a*uTint*(.85+.3*seed);}
float barkH(vec2 uv){float w=texture(tNoise,uv*vec2(.5,.25)).r*.10;float a=abs(texture(tNoise,uv*vec2(1.,.13)+w).a-.5)*2.,b=abs(texture(tNoise,uv*vec2(2.,.34)+w+.4).g-.5)*2.;return smoothstep(.0,.34,a)*.65+smoothstep(0.,.40,b)*.35;}
vec3 barkAlb(vec2 uv){float h=barkH(uv),n=texture(tNoise,uv*vec2(.5,.10)).g,g=texture(tNoise,uv*vec2(3.,2.)).b;vec3 c=mix(vec3(.028,.022,.018),mix(vec3(.120,.095,.074),vec3(.190,.168,.142),n),h)*(.72+.56*g);c=mix(c,vec3(.085,.098,.050),smoothstep(.60,.80,texture(tNoise,uv*.21+.6).r)*.35*h);/* scanned bark over the painted one */vec3 k=surfC(uv*vec2(.5,.16),4.);return mix(c,k*.42*(.6+.5*h),.8);}`;
/* light arriving through leaves */
const LEAF_LIT = `vec3 leafLit(vec3 alb,vec3 n,float occ,float sv,vec3 I,vec3 w){float nl=dot(n,uSun);float d=sat(nl*.72+.28);float tr=pow(max(dot(I,uSun),0.),2.5);
  float so=mix(occ*occ*occ,1.,.10);vec3 c=alb*uSunCol*d*sv*so*1.45;c+=alb*vec3(1.6,1.35,.42)*uSunCol*sv*(tr*1.0*(.12+.88*occ*occ)+sat(-nl)*.14*occ);c+=alb*ambient(n,occ*.74+.20)*1.1;return c;}`;
const FADE = `float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}`;

export function treeMaterials(leaf) {
  const near = (k, shadow, bake) => mat({
    defs: (shadow ? "#define SHADOW\n" : "") + (bake ? `#define BAKE ${bake}\n` : ""), a2c: !shadow && !bake, side: THREE.DoubleSide, uniforms: { tLeaf: { value: leaf }, uTint: { value: new V3(...k.tint) }, uNear: UN, uFade: FADE_D },
    vs: `attribute vec4 aDat;attribute vec4 iPos;attribute vec4 iMisc;varying vec2 vU;varying vec4 vD;varying vec3 vW,vN;varying vec2 vI;uniform vec2 uNear;
    void main(){float c=cos(iMisc.x),s=sin(iMisc.x);vec3 S=vec3(iPos.w,iMisc.z,iPos.w);vec3 p=position*S;p.xz=mat2(c,-s,s,c)*p.xz;vec3 n=normalize(normal/S);n.xz=mat2(c,-s,s,c)*n.xz;vec3 w=p+iPos.xyz;
    #ifndef BAKE
      float sw=aDat.y;w+=windAt(iPos.xyz,sw*sw*.55);if(aDat.z>.5){float t=uTime*3.1+aDat.w*40.+w.x*.7;w+=vec3(sin(t),cos(t*1.27)*.7,sin(t*.83))*.045*uWind*(.4+sw);}
    #endif
      vU=uv;vD=aDat;vW=w;vN=n;vI=vec2(iMisc.y,distance(iPos.xz,uEye.xz));gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
    fs: `uniform sampler2D tLeaf;uniform vec2 uNear;uniform float uFade;varying vec2 vU;varying vec4 vD;varying vec3 vW,vN;varying vec2 vI;` + LEAF_ALB + LEAF_LIT + FADE + `
    void main(){
    #ifndef BAKE
      #ifndef SHADOW
        if(vW.y<uClipY)discard; float fd=smoothstep(uNear.x,uNear.x-uNear.y,vI.y); if(fd<ign(gl_FragCoord.xy))discard;
      #endif
    #endif
      bool leaf=vD.z>.5;vec4 t=vec4(1.);float a=1.;
      if(leaf){t=texture(tLeaf,vU);vec2 dx=dFdx(vU*1024.),dy=dFdy(vU*1024.);float mip=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy))));a=t.a*(1.+mip*.32);
        #if !defined(SHADOW) && !defined(BAKE)
          a*=smoothstep(uFade*.22,uFade*.85,distance(vW,cameraPosition)); /* near the lens each leaf shrinks away; dithering it left specks */
        #endif
        vec3 gn=normalize(cross(dFdx(vW),dFdy(vW)));float ed=abs(dot(gn,normalize(vW-cameraPosition)));
        #ifndef SHADOW
          a*=smoothstep(.02,.30,ed);
        #endif
      }
      #if defined(SHADOW)
        if(a<.42)discard;gl_FragColor=vec4(1.);
      #else
        #ifdef BAKE
          if(a<.40)discard;a=1.;
        #else
          a=sat((a-.42)/max(fwidth(a),.001)+.5);if(a<.02)discard;
        #endif
        vec3 n=normalize(vN);
        #ifndef BAKE
          if(!leaf&&vI.y<45.){vec3 px=dFdx(vW),py=dFdy(vW);float h=barkH(vU);vec3 r1=cross(py,n),r2=cross(n,px);float dt=dot(px,r1);vec3 gr=sign(dt)*(dFdx(h)*r1+dFdy(h)*r2)*.045;n=normalize(abs(dt)*n-gr);}
        #endif
        vec3 alb=leaf?leafAlb(t,vD.w,vI.x):barkAlb(vU);
        #if defined(BAKE)
          #if BAKE==1
            gl_FragColor=vec4(sqrt(alb*2.),1.);
          #else
            gl_FragColor=vec4(n*.5+.5,vD.x*.5+(leaf?.5:0.));
          #endif
        #else
          vec3 I=normalize(vW-cameraPosition);float k,sv=liveShadow(vW+uSun*.25,gl_FragCoord.xy,k);float gb=mix(1.,bakedSun(vW),sat(1.1-vD.x)*.8);sv=mix(gb,sv,k*.8);
          vec3 c=leaf?leafLit(alb,n,vD.x,sv,I,vW):alb*(uSunCol*max(dot(n,uSun),0.)*sv*smoothstep(.38,.72,vD.x)+ambient(n,skyOcc(vW)*.6+.25)*mix(.35,1.,smoothstep(.35,.85,vD.x)));
          gl_FragColor=vec4(haze(c,vW),a);
        #endif
      #endif
    }` });
  return near;
}
export const UN = { value: new THREE.Vector2(90, 14) }, FADE_D = { value: 5 };

const near2 = (x, z) => world.nearD(x, z) < 60;
/* density of trees from the mapped land cover, plus the wooded creek and lake banks */
/* Every tree the lidar survey found, with its own height and crown width (tools/trees.py). The list is the same on every device.
   A crown can reach over a road, a trail or the water; the trunk then stands at the nearest free ground under it. */
function measured(hd, out, r) {
  const [A, B, C, D] = WD.canopy, v = (s, i) => { const c = s.charCodeAt(i); return c > 91 ? c - 36 : c - 35; }; let row = 0, x2 = 0, n = 0;
  for (let i = 0; i < A.length; i++) {
    if (A[i] === "~") { row++; x2 = 0; continue; } if (A[i] === "}") { x2 += 80; continue; } x2 += v(A, i); const cx = X0 + x2 / 2, cz = Z0 + row * 8 + v(B, n) / 2, h = v(C, n) / 2, R = v(D, n) / 4; n++; const yaw = r() * 6.283, tint = r();
    const ok = (x, z) => world.waterD(x, z) < -.7 && hd(x, z) < 40; let x = cx, z = cz, f = ok(x, z); for (let d = .8; !f && d < Math.max(2.4, R * .85); d += .8) for (let a = 0; a < 6.2; a += .524) { x = cx + Math.cos(a) * d; z = cz + Math.sin(a) * d; if (f = ok(x, z)) break; } if (!f) continue;
    /* shape from the measured proportions; the tall tapering form only close to water */
    const wd = world.waterD(cx, cz), k = h / R, kind = h < 7 ? 4 : h > 13.5 && wd > -24 && k > 2 ? 3 : k < 1.65 ? 0 : k < 2.2 ? 1 : 2, K = KINDS[kind];
    out.push({ x, z, y: world.h(x, z) - .15, kind, s: R / K.R, v: h / K.H, r: R, h, yaw, tint, tr: clamp(K.tr * Math.sqrt(R / K.R * h / K.H), .10, .75) });
  }
  world.mapped = n;
}
export function placeTrees(q) {
  const W = 1720, D = raster(W, r => {
    const { col, fill, line } = r; col(24); r.g.fillRect(0, 0, W, r.H); col(74); F.resid.forEach(fill); col(30); F.commercial.forEach(fill); col(46); F.zilker.forEach(fill); F.parks.forEach(fill); col(195); F.greenbelt.forEach(fill); col(38); F.grass.forEach(fill); col(135); F.garden.forEach(fill); col(255); F.wood.forEach(fill); col(5); F.lawn.forEach(fill); fill(POOL_LAWN);
    col(0); r.dot(LM.tower[0], LM.tower[1], 34); r.dot(-318, 228, 30); /* tower lawn and theater hill stay open */
  });
  const hard = raster(W, r => { const { col, fill, line } = r; col(255); F.pitch.forEach(fill); F.sand.forEach(fill); F.play.forEach(fill); F.parking.forEach(fill); F.roads.forEach(p => line(p.p, p.w + 4)); F.bridges.forEach(p => line(p.p, p.w + 6)); F.paths.forEach(p => line(p.p, p.w + 2)); F.mini.forEach(p => line(p, 6)); F.rail.forEach(p => line(p, 9)); F.swim.forEach(p => { fill(p); line([...p, p[0]], 5); }); F.bldg.forEach(b => { fill(b.p); line([...b.p, b.p[0]], 5); }); fill(F.pool); line([...F.pool, F.pool[0]], 8); });
  const dn = sampler(D, W), hd = sampler(hard, W), r = rng(77), out = [], cellMap = new Map(), key = (x, z) => ((x + 4000) / 8 | 0) * 2000 + ((z + 4000) / 8 | 0);
  const clash = (x, z, R) => { for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) { const c = cellMap.get(((x + 4000) / 8 + a | 0) * 2000 + ((z + 4000) / 8 + b | 0)); if (c) for (const t of c) if (Math.hypot(t.x - x, t.z - z) < (t.r + R) * .60) return true; } return false; };
  const add = (x, z, kind, s, seed) => { const k = KINDS[kind], t = { x, z, y: world.h(x, z) - .15, kind, s, v: s, r: k.R * s, h: k.H * s, yaw: seed * 6.283, tint: seed * 37.7 % 1, tr: k.tr * s }; out.push(t); const o = key(x, z); (cellMap.get(o) || cellMap.set(o, []).get(o)).push(t); };
  if (WD.canopy) measured(hd, out, r); else {
  F.trees.forEach(([x, z]) => { if (world.waterD(x, z) > -2) return; add(x, z, r() < .45 ? 0 : r() < .6 ? 1 : 2, .78 + r() * .35, r()); }); world.mapped = out.length;
  const step = 7.2, near = near2;
  for (let z = Z0 + 4; z < Z1; z += step) for (let x = X0 + 4; x < X1; x += step) {
    const px = x + (r() - .5) * step * .95, pz = z + (r() - .5) * step * .95, a = r(), b = r(), s0 = r(), sd = r(), wd = world.waterD(px, pz); if (wd > -2.2 || hd(px, pz) > 40) continue;
    const up = world.kindAt(px, pz) === 1; let p = dn(px, pz) / 255 * .62; const poolLawn = pip(POOL_LAWN, px, pz); if (wd > -20 && !poolLawn && !(px > 640 && Math.abs(pz + 40) < 26)) p = Math.max(p, up ? .46 : .30); if (!near(px, pz)) p *= q.far; if (a > p) continue;
    let kind = wd > -16 ? (b < .42 ? 3 : b < .75 ? 2 : b < .9 ? 0 : 4) : (b < .30 ? 0 : b < .56 ? 1 : b < .80 ? 2 : b < .84 ? 3 : 4); if (up && wd < -16) kind = b < .28 ? 0 : b < .42 ? 1 : b < .52 ? 2 : 4; const s = (.70 + s0 * .45) * (kind === 3 && up ? 1.12 : 1); if (clash(px, pz, KINDS[kind].R * s)) continue; add(px, pz, kind, s, sd);
  }
  }
  for (let i = 0; i < 1500 * q.far; i++) { const a = r() * 6.283, c = Math.cos(a), s1 = Math.sin(a), sq = Math.min((X1 - X0) / 2 / Math.max(1e-6, Math.abs(c)), (Z1 - Z0) / 2 / Math.max(1e-6, Math.abs(s1))) + 20 + r() * r() * 900, x = (X0 + X1) / 2 + c * sq, z = (Z0 + Z1) / 2 + s1 * sq; if (x > X1 && z > -300 && z < 420) continue; const k = KINDS[2], s = 1 + r() * .5; out.push({ x, z, y: Math.max(3, world.h(x, z) * .85), kind: 2, s, v: s, r: k.R * s, h: k.H * s, yaw: r() * 6.283, tint: r(), tr: .4, far: 1 }); }
  return out;
}

export function makeTrees(renderer, leaf, list, q) {
  const group = new THREE.Group(), geos = KINDS.map(k => buildTree(k, q.cards)), mk = treeMaterials(leaf), A = q.atlas, atlas = [];
  /* ---- picture of each kind, two sides, for distance ---- */
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, .1, 200), sc = new THREE.Scene(), cols = KINDS.length;
  for (let p = 1; p <= 2; p++) {
    const rt = new THREE.WebGLRenderTarget(A * cols, A * 2, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, depthBuffer: true }); rt.texture.anisotropy = 4; renderer.setRenderTarget(rt); renderer.setClearColor(p === 1 ? 0x6b7a3c : 0x8080ff, 0); renderer.clear(); const ac = renderer.autoClear; renderer.autoClear = false;
    KINDS.forEach((k, i) => { for (let side = 0; side < 2; side++) { const g = new THREE.InstancedBufferGeometry(); Object.entries(geos[i].attributes).forEach(([n, a]) => g.setAttribute(n, a)); g.setIndex(geos[i].index); g.setAttribute("iPos", new THREE.InstancedBufferAttribute(new Float32Array([0, 0, 0, 1]), 4)); g.setAttribute("iMisc", new THREE.InstancedBufferAttribute(new Float32Array([side * 1.7, .5, 1, 0]), 4)); g.instanceCount = 1; const m = new THREE.Mesh(g, mk(k, false, p)); m.frustumCulled = false; sc.add(m); const S = extent(k); cam.left = -S; cam.right = S; cam.bottom = -S * .06; cam.top = S * 1.94; cam.position.set(0, 0, 60); cam.lookAt(0, 0, 0); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); rt.viewport.set(i * A, side * A, A, A); rt.scissor.set(i * A, side * A, A, A); rt.scissorTest = true; renderer.setRenderTarget(rt); renderer.render(sc, cam); sc.remove(m); m.material.dispose(); } });
    renderer.autoClear = ac; atlas.push(rt); 
  }
  renderer.setRenderTarget(null);
  /* ---- near trees ---- */
  const MAXN = q.nearTrees, near = KINDS.map((k, i) => { const g = new THREE.InstancedBufferGeometry(); Object.entries(geos[i].attributes).forEach(([n, a]) => g.setAttribute(n, a)); g.setIndex(geos[i].index); g.setAttribute("iPos", new THREE.InstancedBufferAttribute(new Float32Array(MAXN * 4), 4).setUsage(THREE.DynamicDrawUsage)); g.setAttribute("iMisc", new THREE.InstancedBufferAttribute(new Float32Array(MAXN * 4), 4).setUsage(THREE.DynamicDrawUsage)); g.instanceCount = 0; const m = new THREE.Mesh(g, mk(k, false, 0)); m.frustumCulled = false; m.renderOrder = 2; m.layers.enable(1); m.layers.enable(2); m.userData.depth = mk(k, true, 0); group.add(m); return g; });
  /* ---- far trees: one draw call ---- */
  const fg = new THREE.InstancedBufferGeometry(); fg.setAttribute("position", new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)); fg.setIndex([0, 1, 2, 0, 2, 3]); const fp = new Float32Array(list.length * 4), fm = new Float32Array(list.length * 4); fg.setAttribute("iPos", new THREE.InstancedBufferAttribute(fp, 4).setUsage(THREE.DynamicDrawUsage)); fg.setAttribute("iMisc", new THREE.InstancedBufferAttribute(fm, 4).setUsage(THREE.DynamicDrawUsage));
  const farMat = mat({ a2c: true, side: THREE.DoubleSide, uniforms: { tA: { value: atlas[0].texture }, tN: { value: atlas[1].texture }, uNear: UN, uTint: { value: new V3(1, 1, 1) } },
    vs: `attribute vec4 iPos,iMisc;varying vec2 vU;varying vec3 vW,vR;varying vec3 vI;uniform vec2 uNear;void main(){float side=mod(iMisc.w,2.),only=step(1.5,iMisc.w),V=abs(iMisc.x);vec3 to=cameraPosition-iPos.xyz;to.y=0.;to=normalize(to);vec3 rt=vec3(to.z,0.,-to.x);float fl=sign(iMisc.x);float S=iPos.w;vec3 w=iPos.xyz+rt*position.x*S+vec3(0.,(position.y*2.-.06)*V,0.);w+=windAt(iPos.xyz,position.y*position.y*.4);w+=to*S*.15;
      vU=vec2((iMisc.z+(position.x*fl*.5+.5)*.992+.004)/${KINDS.length}.,(side+position.y*.992+.004)*.5);vW=w;vR=rt*fl;vI=vec3(iMisc.y,only>.5?9999.:distance(iPos.xz,uEye.xz),position.y);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
    fs: `uniform sampler2D tA,tN;uniform vec2 uNear;varying vec2 vU;varying vec3 vW,vR,vI;` + LEAF_ALB + LEAF_LIT + FADE + `
    void main(){if(vW.y<uClipY)discard;float fd=smoothstep(uNear.x,uNear.x-uNear.y,vI.y);if(fd>=ign(gl_FragCoord.xy))discard;vec4 t=texture(tA,vU);vec2 sz=vec2(textureSize(tA,0));vec2 dx=dFdx(vU*sz),dy=dFdy(vU*sz);float mip=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy))));float a=t.a*(1.+mip*.22);a=sat((a-.45)/max(fwidth(a),.001)+.5);if(a<.02)discard;
      t.rgb/=max(t.a,.02);vec3 alb=t.rgb*t.rgb*.5;float inst=vI.x;alb=mix(alb,alb*vec3(1.75,1.05,.6),smoothstep(.62,1.,inst)*.85);alb=mix(alb,alb*vec3(.80,.94,.98),smoothstep(.38,0.,inst)*.7);vec4 nn=texture(tN,vU)/max(t.a,.02);vec3 n=nn.xyz*2.-1.;vec3 F=normalize(cross(vR,vec3(0.,1.,0.)));vec3 fw=normalize(vec3(cameraPosition.x-vW.x,0.,cameraPosition.z-vW.z));n=normalize(vR*n.x+vec3(0.,n.y,0.)+fw*n.z);float occ=sat((nn.a-.5)*2.);
      vec3 I=normalize(vW-cameraPosition);float sv=mix(1.,bakedSun(vW),sat(1.-vI.z*1.6)*.9);vec3 c=leafLit(alb,n,max(occ,.15),sv,I,vW);gl_FragColor=vec4(haze(c,vW),a);}` });
  const far = new THREE.Mesh(fg, farMat); far.frustumCulled = false; far.layers.enable(2); far.renderOrder = 3; group.add(far);
  let lx = 1e9, lz = 1e9;
  /* re-sort trees between near and far lists when the viewer has moved a few meters */
  const update = (x, z, force) => {
    UN.value.x = q.nearR; if (!force && Math.hypot(x - lx, z - lz) < 5) return; lx = x; lz = z; const c = KINDS.map(() => 0); let f = 0; const R = q.nearR, B = UN.value.y; const cand = [];
    const flat = (t, only) => { const S = extent(KINDS[t.kind]), o = f * 4; fp[o] = t.x; fp[o + 1] = t.y; fp[o + 2] = t.z; fp[o + 3] = S * t.s; fm[o] = (t.tint * 97 % 1 < .5 ? -1 : 1) * S * t.v; fm[o + 1] = t.tint; fm[o + 2] = t.kind; fm[o + 3] = (t.yaw > 3.14 ? 1 : 0) + (only ? 2 : 0); f++; };
    for (const t of list) { const d = Math.hypot(t.x - x, t.z - z); if (d > q.view && (d > q.view * 1.9 || t.tint > .5 || t.r < 4)) continue; if (d < R + 6) cand.push([d, t]); else flat(t); }
    /* the nearest trees in full; when there are more than this device can draw, the rest stay flat pictures */
    cand.sort((a, b) => a[0] - b[0]); for (const [d, t] of cand) { const g = near[t.kind], n = c[t.kind]; if (n >= MAXN) { flat(t, 1); continue; } if (d > R - B - 6) flat(t); const a = g.attributes.iPos.array, m = g.attributes.iMisc.array, o = n * 4; a[o] = t.x; a[o + 1] = t.y; a[o + 2] = t.z; a[o + 3] = t.s; m[o] = t.yaw; m[o + 1] = t.tint; m[o + 2] = t.v; c[t.kind]++; }
    near.forEach((g, i) => { g.instanceCount = c[i]; g.attributes.iPos.needsUpdate = g.attributes.iMisc.needsUpdate = true; }); fg.instanceCount = f; fg.attributes.iPos.needsUpdate = fg.attributes.iMisc.needsUpdate = true;
  };
  return { group, update, atlas, near, far };
}
const extent = k => Math.max(k.R * 1.22, k.H * .56);
void ss; void pip; void SUN; void U;
