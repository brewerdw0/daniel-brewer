/* Grass that follows the viewer. Tufts sit on an endless wrapped grid, take their height, color and shade from the ground under them, and lean in the same wind as the trees. */
import * as THREE from "three";
import { rng } from "./data.js";
import { mat } from "./common.js";
export function makeGrass(q) {
  const n = q.grass, r = rng(4), g = new THREE.InstancedBufferGeometry(), pos = [], dat = [], ix = [], B = q.blades;
  for (let b = 0; b < B; b++) { const a = r() * 6.283, d = Math.sqrt(r()) * .13, x = Math.cos(a) * d, z = Math.sin(a) * d, f = r() * 6.283, h = .62 + r() * .5, base = pos.length / 3;
    [[-1, 0], [1, 0], [-.8, .45], [.8, .45], [0, 1]].forEach(([s, t]) => { pos.push(x, t, z); dat.push(s, f, h, r()); }); for (let i = 1; i < 5; i++) dat[(base + i) * 4 + 3] = dat[base * 4 + 3]; ix.push(base, base + 1, base + 2, base + 1, base + 3, base + 2, base + 2, base + 3, base + 4); }
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("aB", new THREE.Float32BufferAttribute(dat, 4)); g.setIndex(ix);
  const ins = new Float32Array(n * 4); for (let i = 0; i < n; i++) { const outer = i > n * .58; ins[i * 4] = r(); ins[i * 4 + 1] = r(); ins[i * 4 + 2] = outer ? 1 : 0; ins[i * 4 + 3] = r(); } g.setAttribute("iG", new THREE.InstancedBufferAttribute(ins, 4)); g.instanceCount = n;
  const m = mat({ side: THREE.DoubleSide, uniforms: { uR: { value: new THREE.Vector2(q.grassR * .34, q.grassR) } },
    vs: `attribute vec4 aB,iG;uniform vec2 uR;varying vec3 vW,vC,vN;varying vec3 vT;
    void main(){float R=iG.z>.5?uR.y:uR.x;float S=R*2.;vec2 c=uEye.xz;vec2 p=(iG.xy*S)-c;p=mod(p,S)-R;vec2 o=p;float rd=length(o)/R;vec2 xz=c+p;
      float a0=iG.w*6.283;vec2 q=mat2(cos(a0),-sin(a0),sin(a0),cos(a0))*position.xz;float sc=iG.z>.5?1.75:1.;vec2 rt=xz;
      vec4 mk=coverAt(rt);vec4 bk=texture(tBake,wuv(rt));vec4 n0=texture(tNoise,rt*.021),n1=texture(tNoise,rt*.17);
      vec4 mw=coverAt(rt+(n0.rg-.5)*2.2+(n1.rg-.5)*.7);float bare=max(smoothstep(.34,.5,mw.r+(n1.g-.5)*.34),smoothstep(.25,.45,mk.g));
      float wood=max(mk.a*.8,smoothstep(.25,.85,bk.b));float litter=smoothstep(.45,.75,wood*.75+(n0.g-.5)*.8+(n1.r-.5)*.45)*(1.-mk.b*.6);
      float tall=mix(smoothstep(.35,.75,n0.r)*.30+.17,.105+.06*n1.r,smoothstep(.45,.8,mk.b));tall*=mix(1.,.55,litter);
      float keep=step(max(bare,litter*.72),iG.w*.96+.02)*step(bare,.9);float edge=1.-smoothstep(.72,1.,rd);if(iG.z>.5)edge*=smoothstep(uR.x*.62/uR.y,uR.x/uR.y,rd);
      float h=tall*aB.z*keep*edge*(iG.z>.5?1.15:1.);vec3 w=vec3(xz.x+q.x*sc,0.,xz.y+q.y*sc);float gy=hAt(w.xz);w.y=gy;vec4 gd=groundAt(w.xz);if(gd.w>-.7||gd.z+(n1.g-.5)*.5>.42||length(gd.xy)>.52)h=0.;
      float t=position.y;float wd=(.0065+.008*tall)*sc*(1.-t*.55)*(iG.z>.5?1.5:1.);float fa=aB.y+a0;vec3 side=vec3(cos(fa),0.,sin(fa)),lean=vec3(-side.z,0.,side.x);
      w+=side*aB.x*wd*step(.001,h);w.y+=h*t-.01;w+=lean*h*t*(.45+.75*aB.w);w+=windAt(w,h*t*t*.95);
      vec2 dp=w.xz-uPlayer.xz;float pd=length(dp);w.xz+=normalize(dp+.001)*(1.-smoothstep(.15,.62,pd))*t*.22*uPlayer.w;w.y-=(1.-smoothstep(.1,.5,pd))*h*t*.7*uPlayer.w;
      vec3 base=grassTone(xz,mk.b,wood);vC=base*mix(.55,1.75,t)*(.72+.6*aB.w);if(aB.w>.93&&mk.b<.7)vC=mix(vC,vec3(.26,.20,.09),t);vT=vec3(t,bk.g,h);vN=normalize(vec3(0.,1.,0.)+lean*.35);vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);if(h<=0.)gl_Position=vec4(2.,2.,2.,0.);}`,
    fs: `varying vec3 vW,vC,vN;varying vec3 vT;void main(){vec3 I=normalize(vW-cameraPosition);float sv=sunVis(vW,gl_FragCoord.xy);float nl=sat(dot(normalize(vN),uSun)*.75+.30);float tr=pow(max(dot(I,uSun),0.),3.);
      vec3 c=vC*(uSunCol*sv*nl+ambient(vec3(0.,1.,0.),vT.y*mix(.5,1.,vT.x)));c+=vC*vec3(1.45,1.3,.42)*uSunCol*sv*tr*vT.x*.95;gl_FragColor=vec4(haze(c,vW),1.);}` });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 1; return mesh;
}
