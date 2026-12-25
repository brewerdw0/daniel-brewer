import * as THREE from "three";
import { F, X0, Z0, X1, Z1, world, LAKE_Y, POOL_Y } from "./data.js";
import { U, mat } from "./common.js";
import { CLOUD_GLSL } from "./sky.js";
const FS = /* glsl */`varying vec3 vW;uniform vec3 uDeep,uShal;uniform sampler2D tRefl;uniform mat4 uReflM;uniform float uUse,uCalm,uCreek,uClear;` + CLOUD_GLSL + /* glsl */`
float wv(vec2 p){return texture(tNoise,p).g;}
vec2 rip(vec2 xz,float s,vec2 v){vec2 p=xz*s+v*uTime;float e=.004;float a=wv(p);return vec2(wv(p+vec2(e,0.))-a,wv(p+vec2(0.,e))-a)/e;}
void main(){ float depth=vW.y-hAt(vW.xz);if(depth<.004)discard; vec3 V=vW-cameraPosition;float dist=length(V);vec3 I=V/dist;
  if(uUnder>.5){float r=texture(tNoise,vW.xz*.42+uTime*.03).g*texture(tNoise,vW.xz*.9-uTime*.04).r;gl_FragColor=vec4(under(vec3(.45,.95,1.)*(uSunCol*.16+uSkyAmb*1.3)*(.30+1.25*smoothstep(.18,.5,r)),vW),1.);return;}
  vec4 gd=groundAt(vW.xz);float gust=texture(tNoise,vW.xz*.0035+uTime*.004).r;float amp=mix(.35,1.,smoothstep(.3,.75,gust))*uCalm;
  vec2 g=rip(vW.xz,.055,vec2(.010,.004))*.010+rip(vW.xz,.17,vec2(-.016,.021))*.0062*(1.-smoothstep(80.,260.,dist))+rip(vW.xz,.61,vec2(.05,-.034))*.0034*(1.-smoothstep(14.,70.,dist));g*=amp;if(uWake>0.){/* rings and a wake around a swimmer */vec2 wd_=vW.xz-uPlayer.xz;float rd=length(wd_);if(rd<14.)g+=wd_/max(rd,.05)*sin(rd*7.5-uTime*6.5)*exp(-rd*.42)*smoothstep(.15,.6,rd)*.11*uWake;}if(uCreek>.5){float rf_=1.-smoothstep(.12,.42,depth);g+=rip(vW.xz,.9,vec2(.16,.05))*.006*rf_*(1.-smoothstep(20.,90.,dist));}
  vec3 N=normalize(vec3(-g.x,1.,-g.y));float c=max(dot(-I,N),0.);float fr=.02+.98*pow(1.-c,5.);fr=min(fr,.92);
  vec3 R=reflect(I,N);R.y=abs(R.y)+.004;vec3 rf;
  if(uUse>.5){vec4 q=uReflM*vec4(vW,1.);vec2 uv=q.xy/q.w+g*vec2(.55,1.6)*min(1.,18./dist+.22);rf=texture(tRefl,clamp(uv,.002,.998)).rgb;}
  else{rf=skyFull(normalize(R),0.);float bank=1.-smoothstep(.10,.24,R.y+(texture(tNoise,vec2(atan(R.x,R.z)*3.,.3)).r-.5)*.12);rf=mix(rf,haze(vec3(.055,.065,.028)*2.2,vW+R*180.),bank*.8);}
  float sv=bakedSun(vW),oc=skyOcc(vW);float thick=depth*mix(1.,.62/max(-I.y,.22),uClear);float dd=1.-exp(-thick*mix(mix(.95,1.35,uCreek),.36,uClear));vec2 bx=vW.xz+uClear*(I.xz/max(-I.y,.35)*depth*.72+g*depth*1.5);vec4 bn=texture(tNoise,bx*.55+g*.5);vec3 bed=mix(vec3(.30,.25,.15),uShal,.45);if(uCreek>.5){bed=mix(vec3(.22,.215,.14),vec3(.58,.57,.44),bn.r)*(.65+.6*texture(tNoise,vW.xz*1.9).b);bed=mix(bed,vec3(.10,.15,.05),smoothstep(.55,.8,texture(tNoise,vW.xz*.13).r)*.6);}if(uClear>.5){float a1=texture(tNoise,bx*.075).g,a2=texture(tNoise,bx*.31).r,a3=texture(tNoise,bx*1.3).b;bed=mix(vec3(.30,.31,.22),vec3(.66,.64,.50),smoothstep(.25,.75,a1*.6+a2*.4))*(.72+.5*a3);float cr=abs(texture(tNoise,bx*.11+.3).r-.5);bed*=mix(.42,1.,smoothstep(.0,.035,cr));bed=mix(bed,vec3(.10,.20,.07),smoothstep(.60,.80,texture(tNoise,bx*.052+.6).r)*.65);}
  vec2 cu=bx*.32;float ca=pow(1.-abs(texture(tNoise,cu+uTime*.013).g-texture(tNoise,cu*1.13-uTime*.011).a),9.);
  bed*=.75+1.1*ca*(1.-dd);vec3 body=mix(bed,uShal,smoothstep(0.,.6,dd));body=mix(body,uDeep,smoothstep(.45,1.,dd));body*=uSunCol*.30*mix(.45,1.,sv)+uSkyAmb*.75*oc;
  body+=uShal*pow(max(dot(I,uSun),0.),4.)*.5*sv;vec3 col=mix(body,rf,fr);
  vec3 H=normalize(uSun-I);vec3 Ns=normalize(vec3(-g.x*3.2,1.,-g.y*3.2));float sp=pow(max(dot(Ns,H),0.),420.);col+=uSunCol*sp*7.*sv;
  float foam=smoothstep(.16,.02,depth+(texture(tNoise,vW.xz*.6+uTime*.02).r-.5)*.12);col=mix(col,vec3(.62,.60,.52)*(uSunCol*.18*sv+uSkyAmb*.6),foam*.35);if(uCreek>.5){float w1=texture(tNoise,vW.xz*.42+vec2(uTime*.10,uTime*.03)).g*texture(tNoise,vW.xz*.93-vec2(uTime*.07,-uTime*.09)).r;float ww=smoothstep(.30,.46,w1)*(1.-smoothstep(.10,.34,depth))*smoothstep(.03,.12,depth);col=mix(col,vec3(.80,.80,.78)*(uSunCol*.20*sv+uSkyAmb*.75),ww*.6);}
  if(uWake>0.){float rd=length(vW.xz-uPlayer.xz);float fm=smoothstep(1.7,.3,rd)*smoothstep(1.7,.3,rd)*smoothstep(.42,.62,texture(tNoise,vW.xz*1.7+uTime*.06).r+.25*sin(rd*7.5-uTime*6.5));col=mix(col,vec3(.86,.90,.90)*(uSunCol*.20*sv+uSkyAmb*.8),fm*.7*uWake);}float a=smoothstep(.004,.16,depth);gl_FragColor=vec4(haze(col,vW),a);}`;
export function makeWater(q) {
  const g = new THREE.Group(), rt = q.refl ? new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, generateMipmaps: false }) : null, M = new THREE.Matrix4(), all = [];
  const mk = (geo, y, deep, shal, calm, order, creek = 0) => { const m = mat({ transparent: true, vs: "varying vec3 vW;void main(){vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}", fs: FS, side: THREE.DoubleSide, uniforms: { uDeep: { value: new THREE.Vector3(...deep) }, uShal: { value: new THREE.Vector3(...shal) }, tRefl: { value: rt ? rt.texture : null }, uReflM: { value: M }, uUse: { value: 0 }, uCalm: { value: calm }, uCreek: { value: creek }, uClear: { value: 0 } } }); m.depthWrite = true; const me = new THREE.Mesh(geo, m); me.renderOrder = 6 + order; me.userData.y = y; g.add(me); all.push(me); return me; };
  const flat = (tris, y) => { const a = []; tris.forEach(p => a.push(p[0], typeof y === "function" ? y(p) : y, p[1])); const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(a, 3)); geo.computeBoundingSphere(); return geo; };
  const poly = P => { const s = P.map(p => new THREE.Vector2(p[0], p[1])); return THREE.ShapeUtils.triangulateShape(s, []).flatMap(t => t.map(i => P[i])); };
  /* a mapped outline pushed out a little so the bank, not the mesh, draws the edge */
  const grow = (P, by) => { const n = P.length; let area = 0; for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n]; area += a[0] * b[1] - b[0] * a[1]; } const sg = area > 0 ? 1 : -1; return P.map((p, i) => { const a = P[(i + n - 1) % n], b = P[(i + 1) % n], d1 = norm(p[0] - a[0], p[1] - a[1]), d2 = norm(b[0] - p[0], b[1] - p[1]), nx = (d1[1] + d2[1]) * sg, nz = -(d1[0] + d2[0]) * sg, l = Math.hypot(nx, nz) || 1; return [p[0] + nx / l * by, p[1] + nz / l * by]; }); };
  /* the lake sheet covers everything at lake level; ground above it hides it. It stops short of the higher water to the west */
  const xe = X1 + 1500, lakeQ = [[-900, Z0], [xe, Z0], [xe, Z1], [-900, Z0], [xe, Z1], [-900, Z1], [X0, Z0], [-900, Z0], [-900, -300], [X0, Z0], [-900, -300], [X0, -300]]; const lake = mk(flat(lakeQ, LAKE_Y), LAKE_Y, [.016, .046, .038], [.075, .105, .055], 1, 0);
  const pool = mk(flat(poly(grow(F.pool, .7).map(p => [Math.min(p[0], -35.6 + (p[1] - 288) * .055), p[1]])), POOL_Y), POOL_Y, [.012, .150, .145], [.110, .330, .265], .55, 1); pool.material.uniforms.uClear.value = 1;
  /* the creek above the pool follows its own falling surface */
  const st = world.up, tr = []; let pv = null; for (let i = 4; i < st.length; i++) { const s = st[i], n = st[Math.min(st.length - 1, i + 2)], b = st[i - 2], l = Math.hypot(n[0] - b[0], n[1] - b[1]) || 1, dx = (n[0] - b[0]) / l, dz = (n[1] - b[1]) / l, w = world.upW(s[2]) / 2 + 3.5, y = s[5], L = [s[0] - dz * w, s[1] + dx * w, y], R = [s[0] + dz * w, s[1] - dx * w, y]; if (pv) tr.push(pv[0], pv[1], L, L, pv[1], R); pv = [L, R]; }
  const creek = mk(flat(tr, p => p[2]), 3, [.010, .070, .062], [.070, .190, .135], .62, 2, 1);
  F.ponds.forEach(p => mk(flat(poly(grow(p, .6)), p.y), p.y, [.02, .05, .035], [.08, .11, .06], .4, 3));
  const cam = new THREE.PerspectiveCamera();
  /* mirror pass for whichever surface matters most from here */
  const reflect = (renderer, scene, main, vw, vh) => {
    if (!rt) return; const p = main.position; let me = lake, y = LAKE_Y; if (p.x > -335 && p.x < -28 && p.z > 235 && p.z < 420) { me = pool; y = POOL_Y; } else if (p.x < -310) { let bd = 110; for (let i = 4; i < st.length; i += 3) { const d = Math.hypot(st[i][0] - p.x, st[i][1] - p.z); if (d < bd) { bd = d; me = creek; y = st[i][5]; } } }
    if (p.y < y + .05) return; all.forEach(m => { m.material.uniforms.uUse.value = m === me ? 1 : 0; });
    const w = Math.max(64, vw * q.refl | 0), h = Math.max(64, vh * q.refl | 0); if (rt.width !== w || rt.height !== h) rt.setSize(w, h);
    const dir = new THREE.Vector3(0, 0, -1).applyQuaternion(main.quaternion), up = new THREE.Vector3(0, 1, 0).applyQuaternion(main.quaternion); cam.position.set(p.x, 2 * y - p.y, p.z); cam.up.set(up.x, -up.y, up.z); const tgt = new THREE.Vector3(p.x + dir.x, 2 * y - (p.y + dir.y), p.z + dir.z); cam.lookAt(tgt); cam.projectionMatrix.copy(main.projectionMatrix); cam.projectionMatrixInverse.copy(main.projectionMatrixInverse); cam.updateMatrixWorld();
    M.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse); cam.layers.set(2); U.uClipY.value = y - .05; renderer.setRenderTarget(rt); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(scene, cam); U.uClipY.value = -1e4;
  };
  const plain = () => all.forEach(m => { m.material.uniforms.uUse.value = 0; });
  return { group: g, reflect, plain, lake, pool, creek };
}
const norm = (x, z) => { const l = Math.hypot(x, z) || 1; return [x / l, z / l]; };
