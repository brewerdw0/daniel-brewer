import * as THREE from "three";
import { world, X0, Z0, WW, WH, X1, Z1, NX, NZ, VX, VZ, CELL, F, ss, clamp, pip } from "./data.js";
import { U, mat, fsMat, pass, SUN } from "./common.js";

export function heightTextures() {
  const t = new THREE.DataTexture(world.H, VX, VZ, THREE.RedFormat, THREE.FloatType); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; U.tHeight.value = t;
  const m = new THREE.DataTexture(world.mask, world.MW, world.MH); m.minFilter = THREE.LinearMipmapLinearFilter; m.magFilter = THREE.LinearFilter; m.generateMipmaps = true; m.anisotropy = 8; m.needsUpdate = true; U.tMask.value = m;
  const G = new Uint8Array(VX * VZ * 4), H = world.H; for (let j = 0; j < VZ; j++) for (let i = 0; i < VX; i++) { const o = j * VX + i, dx = (H[i < NX ? o + 1 : o] - H[i ? o - 1 : o]) / (2 * CELL), dz = (H[j < NZ ? o + VX : o] - H[j ? o - VX : o]) / (2 * CELL), l = 1 / Math.sqrt(dx * dx + 1 + dz * dz); G[o * 4] = (-dx * l * .5 + .5) * 255; G[o * 4 + 1] = (-dz * l * .5 + .5) * 255; G[o * 4 + 2] = world.bank[o]; G[o * 4 + 3] = world.shore[o]; }
  const g = new THREE.DataTexture(G, VX, VZ); g.minFilter = THREE.LinearMipmapLinearFilter; g.magFilter = THREE.LinearFilter; g.generateMipmaps = true; g.anisotropy = 4; g.needsUpdate = true; U.tGround.value = g;
}
/* ---- light bake: marches every ground point toward the sun through terrain, tree crowns and buildings ---- */
export function bakeLight(renderer, trees, size, lamps, old) {
  const px = 2, W = WW / px, Hh = WH / px, top = new Float32Array(W * Hh), den = new Float32Array(W * Hh);
  const span = (x0, x1, z0, z1, fn) => { const i0 = Math.max(0, Math.floor((x0 - X0) / px)), i1 = Math.min(W - 1, Math.ceil((x1 - X0) / px)), j0 = Math.max(0, Math.floor((z0 - Z0) / px)), j1 = Math.min(Hh - 1, Math.ceil((z1 - Z0) / px)); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) fn(j * W + i, X0 + (i + .5) * px, Z0 + (j + .5) * px); };
  trees.forEach(t => { const R = t.r; span(t.x - R, t.x + R, t.z - R, t.z + R, (o, x, z) => { const d = Math.hypot(x - t.x, z - t.z) / R; if (d > 1.05) return; const y = t.y + t.h * (.55 + .45 * Math.sqrt(Math.max(0, 1 - d * d))); if (y > top[o]) top[o] = y; den[o] = Math.min(1, Math.max(den[o], 1.25 - d)); }); });
  F.bldg.forEach(b => { const y = world.h(b.c[0], b.c[1]) + b.h; span(b.b[0], b.b[2], b.b[1], b.b[3], (o, x, z) => { if (pip(b.p, x, z)) { top[o] = Math.max(top[o], y); den[o] = 2; } }); });
  const buf = new Float32Array(W * Hh * 2); for (let i = 0; i < W * Hh; i++) { buf[i * 2] = top[i]; buf[i * 2 + 1] = den[i]; }
  const tc = new THREE.DataTexture(buf, W, Hh, THREE.RGFormat, THREE.FloatType); tc.needsUpdate = true;
  const sh = Math.round(size * WH / WW), mk = mip => new THREE.WebGLRenderTarget(size, sh, { depthBuffer: false, generateMipmaps: mip, minFilter: mip ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter });
  const A = mk(false), B = mk(true);
  const com = `precision highp float;precision highp sampler2D;uniform sampler2D tC;uniform sampler2D tHeight;uniform vec3 uSun;
#define LN ${lamps.length}
uniform vec4 uL[LN];const vec2 WO=vec2(${X0}.,${Z0}.),WS=vec2(${WW}.,${WH}.);
  float H(vec2 xz){vec2 f=clamp((xz-WO)/${CELL}.,vec2(0.),vec2(${NX - 1}.,${NZ - 1}.));ivec2 i=ivec2(f);vec2 u=fract(f);float a=texelFetch(tHeight,i,0).r,b=texelFetch(tHeight,i+ivec2(1,0),0).r,c=texelFetch(tHeight,i+ivec2(0,1),0).r,d=texelFetch(tHeight,i+ivec2(1,1),0).r;return mix(mix(a,b,u.x),mix(c,d,u.x),u.y);}
  vec2 C(vec2 xz){vec2 f=(xz-WO)/${px}.-.5;ivec2 i=ivec2(floor(f));vec2 u=fract(f);ivec2 z=ivec2(0),m=ivec2(${W - 1},${Hh - 1});vec2 a=texelFetch(tC,clamp(i,z,m),0).rg,b=texelFetch(tC,clamp(i+ivec2(1,0),z,m),0).rg,c=texelFetch(tC,clamp(i+ivec2(0,1),z,m),0).rg,d=texelFetch(tC,clamp(i+ivec2(1,1),z,m),0).rg;return mix(mix(a,b,u.x),mix(c,d,u.x),u.y);}`;
  const m1 = fsMat(com + `void main(){vec2 xz=vUv*WS+WO;float y=H(xz)+.3;vec2 dir=normalize(uSun.xz);float sl=uSun.y/length(uSun.xz);float T=1.,t=1.5;float g=1.;
   for(int i=0;i<64;i++){vec2 p=xz+dir*t;float ry=y+sl*t;float h=H(p);g=min(g,clamp((ry-h)/(t*.03)+.6,0.,1.));vec2 c=C(p);if(c.y>0.){float base=h+(c.x-h)*(c.y>1.5?0.:.22);float in_=clamp((c.x-ry)/(1.+t*.02),0.,1.)*clamp((ry-base)/1.2+.5,0.,1.);T*=exp(-in_*min(c.y,1.6)*(1.1+t*.035)*.42);}t+=1.3+t*.045;}
   float occ=0.,cov=0.;for(int i=0;i<20;i++){float fi=float(i);float r=1.2+fi*1.05;float a=fi*2.399;vec2 p=xz+vec2(cos(a),sin(a))*r;vec2 c=C(p);float el=max(c.x-y,0.)/(r+3.);occ+=clamp(min(c.y,1.)*clamp(el,0.,1.4)*.8,0.,1.);float th=max(H(p)-y,0.)/r;occ+=th*.5;cov+=clamp(c.y,0.,1.)*step(r,9.);}
   gl_FragColor=vec4(T*g,exp(-occ/20.*2.1),clamp(cov/7.,0.,1.),1.);
   float lm=0.;for(int i=0;i<LN;i++){vec4 l=uL[i];vec2 q=xz-l.xy;lm+=l.w*exp(-dot(q,q)/(l.z*l.z)*2.2);}gl_FragColor.a=sqrt(clamp(lm/2.4,0.,1.));}`, { tC: { value: tc }, tHeight: U.tHeight, uSun: { value: SUN }, uL: { value: lamps } });
  /* in strips, so a phone's graphics driver never sees one very long job */
  A.scissorTest = true; const n = 12; for (let i = 0; i < n; i++) { const a = Math.floor(sh * i / n), b = Math.floor(sh * (i + 1) / n); A.scissor.set(0, a, size, b - a); pass(renderer, m1, A); renderer.getContext().flush(); } A.scissorTest = false;
  const m2 = fsMat(`uniform sampler2D t;uniform vec2 p;void main(){vec4 c=vec4(0.);float w=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){float k=(x==0?2.:1.)*(y==0?2.:1.);c+=texture(t,vUv+vec2(x,y)*p)*k;w+=k;}gl_FragColor=c/w;}`, { t: { value: A.texture }, p: { value: new THREE.Vector2(.8 / size, .8 / sh) } });
  pass(renderer, m2, B); A.dispose(); tc.dispose(); B.texture.anisotropy = 4; U.tBake.value = B.texture; m1.dispose(); m2.dispose(); if (old) old.dispose(); return B;
}

/* The ground is one small grid drawn many times: each copy covers 128 m and reads its heights from a texture. Copies near the camera use every sample, far ones skip. */
const T = 64, TS = T * CELL;
export function makeTerrain(q) {
  const g = new THREE.Group(), LV = [1, 2, 4, 8], cols = Math.ceil(NX / T), rows = Math.ceil(NZ / T), M = terrainMat(), sets = [];
  LV.forEach(st => {
    const n = T / st, pos = [], ix = []; for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) pos.push(i * st, 0, j * st); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + 1, c = a + n + 1, d = c + 1; ix.push(a, c, b, b, c, d); }
    const skirt = pts => { const b0 = pos.length / 3; pts.forEach(([x, z]) => pos.push(x, 0, z, x, 1, z)); for (let k = 1; k < pts.length; k++) { const b = b0 + k * 2; ix.push(b - 2, b - 1, b, b, b - 1, b + 1); } }; const e = Array.from({ length: n + 1 }, (_, k) => k * st); skirt(e.map(k => [k, 0])); skirt(e.map(k => [k, T])); skirt(e.map(k => [0, k])); skirt(e.map(k => [T, k]));
    const geo = new THREE.InstancedBufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(ix); const a = new THREE.InstancedBufferAttribute(new Float32Array(cols * rows * 2), 2).setUsage(THREE.DynamicDrawUsage); geo.setAttribute("iC", a); geo.instanceCount = 0; const m = new THREE.Mesh(geo, M); m.frustumCulled = false; m.layers.enable(2); m.matrixAutoUpdate = false; g.add(m); sets.push(geo);
  });
  const k = q.name === "low" ? .75 : q.name === "mid" ? 1 : 1.35, D = [90 * k, 250 * k, 620 * k], fr = new THREE.Vector3(), mids = []; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { let lo = 1e9, hi = -1e9; for (let b = 0; b <= T; b += 8) for (let a = 0; a <= T; a += 8) { const h = world.H[Math.min(NZ, j * T + b) * VX + Math.min(NX, i * T + a)]; lo = Math.min(lo, h); hi = Math.max(hi, h); } mids.push([i, j, lo, hi]); }
  g.userData.update = cam => {
    const p = cam.position, c = [0, 0, 0, 0]; fr.set(0, 0, -1).applyQuaternion(cam.quaternion); const fl = Math.hypot(fr.x, fr.z) || 1, fx = fr.x / fl, fz = fr.z / fl, th = Math.tan(cam.fov * Math.PI / 360) * cam.aspect, wide = Math.min(3, th / Math.max(.25, fl) + .25);
    for (const [i, j] of mids) { const x = X0 + i * TS, z = Z0 + j * TS, dx = Math.max(x - p.x, 0, p.x - x - TS), dz = Math.max(z - p.z, 0, p.z - z - TS), d = Math.hypot(dx, dz); if (d > 60) { const mx = x + TS / 2 - p.x, mz = z + TS / 2 - p.z, al = mx * fx + mz * fz, ac = Math.abs(mx * fz - mz * fx); if (al < -95 || ac > Math.max(0, al) * wide + 130) continue; } const l = d < D[0] ? 0 : d < D[1] ? 1 : d < D[2] ? 2 : 3, a = sets[l].attributes.iC.array; a[c[l] * 2] = i * T; a[c[l] * 2 + 1] = j * T; c[l]++; }
    sets.forEach((s, l) => { s.instanceCount = c[l]; s.attributes.iC.needsUpdate = true; });
  };
  /* beyond the data: a plain hazy skirt so the world has no visible edge */
  const far = new THREE.BufferGeometry(), fp = [], fi = [], seg = 160, cx = (X0 + X1) / 2, cz = (Z0 + Z1) / 2, ring = [0, .12, .5, 1.4, 3.4]; ring.forEach((r, k2) => { for (let i = 0; i <= seg; i++) { const a = i / seg * 6.28318, c = Math.cos(a), s = Math.sin(a), sq = Math.min(WW / 2 / Math.max(1e-6, Math.abs(c)), WH / 2 / Math.max(1e-6, Math.abs(s))), x = cx + c * (sq + r * 1700), z = cz + s * (sq + r * 1700), h = world.h(clamp(x, X0, X1), clamp(z, Z0, Z1)); /* the lake goes on past the edge */ const wet = x > X1 && z > -140 - (x - X1) * -.42 && z < 60 + (x - X1) * .42; fp.push(x, k2 ? (wet ? -1 : Math.max(h * .85, 4) + 5 * ss(0, 2, k2)) : h - .4, z); } }); for (let k2 = 0; k2 < ring.length - 1; k2++) for (let i = 0; i < seg; i++) { const a = k2 * (seg + 1) + i, b = a + 1, c = a + seg + 1, d = c + 1; fi.push(a, b, c, b, d, c); }
  far.setAttribute("position", new THREE.Float32BufferAttribute(fp, 3)); far.setIndex(fi); const fm = new THREE.Mesh(far, mat({ side: THREE.DoubleSide, vs: "varying vec3 vW;void main(){vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}", fs: "varying vec3 vW;void main(){if(vW.y<uClipY)discard;float n=texture(tNoise,vW.xz*.002).r;gl_FragColor=vec4(haze(mix(vec3(.05,.07,.03),vec3(.12,.13,.06),n)*3.,vW),1.);}" })); fm.layers.enable(2); fm.frustumCulled = false; g.add(fm);
  return g;
}

function terrainMat() {
  return mat({
    vs: `attribute vec2 iC;varying vec3 vW;void main(){ivec2 g=ivec2(iC+position.xz+.5);g=min(g,ivec2(${NX},${NZ}));float h=texelFetch(tHeight,g,0).r-position.y*5.;vW=vec3(WO.x+float(g.x)*${CELL}.,h,WO.y+float(g.y)*${CELL}.);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
    fs: /* glsl */`varying vec3 vW;
    void main(){ if(vW.y<uClipY)discard;
      vec2 xz=vW.xz;vec4 gd=groundAt(xz);vec3 N=normalize(vec3(gd.x,sqrt(max(.02,1.-dot(gd.xy,gd.xy))),gd.y)),Vd=vW-cameraPosition;float dist=length(Vd);vec3 I=Vd/dist;
      vec4 n0=texture(tNoise,xz*.021),n1=texture(tNoise,xz*.17),n2=texture(tNoise,xz*.83);float near=1.-smoothstep(12.,70.,dist);
      vec4 mk=coverAt(xz+(n0.rg-.5)*2.2+(n1.rg-.5)*.7);vec4 mc=coverAt(xz+(n1.rg-.5)*.16);vec4 bk=texture(tBake,wuv(xz));
      float lawn=mk.b,wood=max(mk.a*.8,smoothstep(.25,.85,bk.b));
      vec3 alb=grassTone(xz,lawn,wood);vec2 gt=texture(tGrass,xz*.42).rg*.6+texture(tGrass,mat2(.8,-.6,.6,.8)*xz*.13).rg*.4;float gb=gt.r/.36;alb*=mix(1.,gb*gb*.62+.34,.35+.65*(1.-smoothstep(18.,120.,dist)));alb*=mix(1.18,.80,(1.-smoothstep(6.,26.,dist))*(1.-smoothstep(.44,.56,mc.g)));
      /* clover and small flowers, thinning with distance */
      float fl=smoothstep(.62,.80,texture(tNoise,xz*.012+.37).g)*(1.-lawn*.75);vec4 fn=texture(tNoise,xz*2.9);float dot_=step(.965,fn.b)*fl*near;alb=mix(alb,mix(vec3(.62,.50,.16),vec3(.52,.44,.55),step(.5,n1.a)),dot_*.55);
      /* worn soil, leaf litter under the trees */
      vec3 soil=mix(vec3(.20,.135,.075),vec3(.33,.235,.135),n1.r)*(.7+.6*n2.g);float litter=smoothstep(.42,.72,wood*.75+(n0.g-.5)*.8+(n1.r-.5)*.45);vec3 leafy=soil*vec3(1.,.93,.80);leafy=mix(leafy,vec3(.34,.20,.08)*(.6+.8*fn.r),smoothstep(.55,.8,texture(tNoise,xz*1.7).r)*.55*near);alb=mix(alb,leafy,litter*.85*(1.-lawn*.6));
      /* limestone: bedded ledges on slopes, pale slabs and gravel along the water */
      float slope=1.-N.y;float bank=gd.z;float rock=max(smoothstep(.13,.30,slope+(n1.g-.5)*.12),smoothstep(.34,.62,bank+(n1.g-.5)*.55+(n0.r-.5)*.25));vec4 ph=texture(tPhoto,wuv(xz));rock=max(rock,smoothstep(.35,.75,ph.g+(n1.g-.5)*.5)*smoothstep(-34.,-20.,gd.w)*step(.02,bank+smoothstep(-34.,-10.,gd.w)));
      float bed=texture(tNoise,vec2((xz.x+xz.y)*.013,vW.y*.55)).g,crack=smoothstep(.0,.16,abs(fract(vW.y*1.7+n1.r*.7+bed*.8)-.5))*.5+.5;float flat_=smoothstep(.93,.99,N.y);
      vec3 lime=mix(vec3(.46,.385,.27),vec3(.72,.62,.455),n1.r)*(.60+.62*n2.r);lime*=mix(mix(.62,1.06,crack)*(.82+.36*bed),1.,flat_);lime=mix(lime,vec3(.30,.27,.20),smoothstep(.55,.85,n0.g)*.40);
      float joints=smoothstep(.02,.10,abs(texture(tNoise,xz*.055).r-.5))*smoothstep(.015,.07,abs(texture(tNoise,xz*.11+.3).g-.5));lime*=mix(1.,.55+.45*joints,flat_*.8);
      vec3 grav=mix(vec3(.40,.34,.245),vec3(.74,.655,.50),fn.g)*(.55+.75*fn.b);lime=mix(lime,grav,flat_*smoothstep(.45,.62,texture(tNoise,xz*.05+.7).r)*.85);
      float moss=smoothstep(.45,.75,texture(tNoise,xz*.09+.13).r)*(1.-smoothstep(-6.,-1.,gd.w))*smoothstep(.12,.45,1.-slope*1.6);lime=mix(lime,alb*1.1,moss*.55);
      alb=mix(alb,lime,rock*.94);
      /* paths: crushed granite */
      float pv=mk.r+(n1.g-.5)*.34;float path=smoothstep(.36,.56,pv)*(1.-rock*smoothstep(-2.,0.,gd.w));vec3 gran=mix(vec3(.38,.285,.185),vec3(.55,.43,.30),n0.r*.5+n1.r*.5)*(.80+.30*n2.r+.30*(texture(tNoise,xz*3.1).b-.5)*near);gran*=.86+.14*smoothstep(.45,.75,pv);alb=mix(alb,gran,path);
      float road=smoothstep(.44,.56,mc.g);vec3 asp=mix(vec3(.105,.103,.105),vec3(.185,.178,.170),n0.g*.6+n1.r*.4)*(.8+.4*n2.b*near+.2*(1.-near));alb=mix(alb,asp,road);
      float edge=smoothstep(.36,.46,mc.g)*(1.-smoothstep(.50,.58,mc.g));alb=mix(alb,vec3(.42,.39,.34),edge*.55);
      /* the wet line, and everything under water */
      float wl=smoothstep(-1.5,.1,gd.w+(n1.r-.5)*1.2);alb*=mix(vec3(1.),vec3(.52,.50,.46),wl*(1.-road));if(gd.w>.4)alb=mix(alb,mix(vec3(.30,.29,.20),vec3(.52,.50,.38),n1.r)*(.6+.7*n2.r),smoothstep(.4,2.,gd.w)*.7);
      float grassy=(1.-path)*(1.-road)*(1.-rock)*(1.-litter*.7);
      /* close to the eye: grit, clover and dry flecks */
      {vec4 mi=texture(tNoise,xz*3.7);alb*=mix(1.,.78+.46*mi.a,near*.85);alb=mix(alb,alb*vec3(1.25,1.12,.62),grassy*near*smoothstep(.72,.9,mi.g)*.5);alb=mix(alb,alb*vec3(.55,.62,.5),(path+road)*near*smoothstep(.62,.8,mi.b)*.5);}
      /* scanned surfaces: real grit, cracks, stones and thatch */
      float SL=road>.5?3.:path>.5?2.:rock>.5?5.:litter>.5?1.:0.;vec2 su=xz*(SL>2.5&&SL<3.5?.22:SL<.5?.55:.4),su2=mat2(.8,-.6,.6,.8)*xz*.083;
      {vec3 k=surfK(su,SL),k2=surfK(su2,SL);float nearT=1.-smoothstep(20.,90.,dist);k=mix(k2,k*mix(vec3(1.),k2,.5),nearT);float hard=max(max(road,path),rock);alb*=mix(vec3(1.),mix(vec3(dot(k,vec3(.3,.6,.1))),k,mix(.45,1.,hard)),mix(.8,.95,hard));if(hard>.5)alb=mix(alb,surfC(su,SL)*(road>.5?.55:rock>.5?1.15:.95),.45*nearT);}
      vec2 sn=surfN(su,SL)*(1.-smoothstep(10.,60.,dist));
      /* small-scale relief */
      float e=.035;vec2 q=xz*.83;float hx=texture(tNoise,q+vec2(e,0.)).r-n2.r,hz=texture(tNoise,q+vec2(0.,e)).r-n2.r;float hx1=texture(tNoise,xz*.17+vec2(.02,0.)).r-n1.r,hz1=texture(tNoise,xz*.17+vec2(0.,.02)).r-n1.r;
      float rough=mix(1.,.28,road)*mix(1.,.40,path)*mix(1.,1.9,rock);vec3 Nn=normalize(N+rough*vec3(-(hx*near*1.1+hx1*.9),0.,-(hz*near*1.1+hz1*.9))+vec3(sn.x,0.,sn.y)*mix(.9,.55,grassy));
      float sv=sunVis(vW+N*.05,gl_FragCoord.xy);float nl=dot(Nn,uSun);
      /* grass is a volume, not a plate: it keeps catching low sun and glows when the sun is behind it */
      float wrap=mix(max(nl,0.),sat(nl*.75+.24),grassy);float back=pow(max(dot(I,uSun),0.),3.);float graze=pow(1.-max(dot(-I,N),0.),2.5);
      vec3 c=alb*(uSunCol*wrap*sv+ambient(Nn,bk.g));
      c+=grassy*alb*uSunCol*sv*vec3(1.25,1.15,.45)*(back*1.15+graze*.10)*graze;
      vec3 Hf=normalize(uSun-I);float wet=road*.35+path*.05+wl*rock*.5;c+=uSunCol*sv*wet*pow(max(dot(Nn,Hf),0.),46.)*.9;c+=(road+wl*rock*.6)*skyGrad(reflect(I,vec3(0.,1.,0.)))*pow(1.-max(dot(-I,N),0.),5.)*.35*bk.g;
      gl_FragColor=vec4(haze(c,vW),1.);}`
  });
}
