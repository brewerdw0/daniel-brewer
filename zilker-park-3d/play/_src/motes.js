/* Dust and seeds drifting in the low sun. */
import * as THREE from "three";
import { rng } from "./data.js";
import { mat } from "./common.js";
export function makeMotes(q) {
  const n = q.name === "low" ? 160 : 520, r = rng(9), a = new Float32Array(n * 4); for (let i = 0; i < a.length; i++) a[i] = r(); const g = new THREE.InstancedBufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute("iG", new THREE.InstancedBufferAttribute(a, 4)); g.instanceCount = n;
  const m = mat({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vs: `attribute vec4 iG;varying vec2 vU;varying float vA;void main(){vec3 S=vec3(34.,7.,34.);vec3 p=iG.xyz*S+vec3(uTime*.35+sin(uTime*.31+iG.w*40.)*.6,sin(uTime*.4+iG.w*70.)*.5,cos(uTime*.27+iG.w*50.)*.6);p.xz=mod(p.xz-uEye.xz,S.xz)-S.xz*.5+uEye.xz;float gy=hAt(p.xz);p.y=gy+.3+mod(p.y,S.y);vec4 v=viewMatrix*vec4(p,1.);float d=-v.z;vec3 I=normalize(p-cameraPosition);vA=pow(max(dot(I,uSun),0.),3.)*smoothstep(1.,3.,d)*(1.-smoothstep(10.,17.,d))*texture(tBake,wuv(p.xz)).r*(.5+.5*sin(uTime*(1.+iG.w*2.)+iG.w*90.));v.xy+=position.xy*(.007+.012*iG.w);vU=position.xy;gl_Position=projectionMatrix*v;}`, fs: `varying vec2 vU;varying float vA;void main(){float a=exp(-dot(vU,vU)*3.)*vA;gl_FragColor=vec4(uSunCol*a*1.1,1.);}` });
  const me = new THREE.Mesh(g, m); me.frustumCulled = false; me.renderOrder = 12; return me;
}
