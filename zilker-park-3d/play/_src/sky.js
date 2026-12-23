import * as THREE from "three";
import { mat, U } from "./common.js";
export const CLOUD_GLSL = `uniform sampler2D tCloud;
vec4 cloud(vec3 d,float drift){float e=asin(clamp(d.y,0.,1.))/1.5707963;float v=pow(e,.625);float u=fract(atan(d.x,-d.z)/6.2831853+drift);v=clamp(v,.004,.996)/3.;vec2 gx=vec2(dFdx(d.x),0.);
 float L=textureLod(tCloud,vec2(u,v+.66667),0.).r,A=textureLod(tCloud,vec2(u,v+.33333),0.).r,O=textureLod(tCloud,vec2(u,v),0.).r;return vec4(L,A,O,e);}
vec3 skyFull(vec3 d,float disc){vec3 b=skyGrad(d);vec4 c=cloud(d,uTime*.00006);float m=max(dot(d,uSunSky),0.);float hz=smoothstep(0.,.16,d.y);
 vec3 lit=mix(uSky[7],uSky[8],smoothstep(.05,.6,d.y))*(1.+2.2*pow(m,10.));vec3 amb=mix(uSky[9],uSky[10],smoothstep(.0,.5,d.y));
 vec3 cc=c.r*lit+c.g*amb;vec3 o=b*(1.-c.b*mix(.55,1.,hz))+cc*mix(.55,1.,hz);
 o+=disc*(1.-c.b*.9)*(uSky[11]*smoothstep(.99985,.99994,dot(d,uSun))+uSky[12]*pow(max(dot(d,uSun),0.),900.));
 if(disc>.5&&uNight>.3){vec3 q=d*170.,id=floor(q),f=fract(q)-.5;float r=h12(id.xy+id.z*17.);if(r>.9945)o+=vec3(.8,.88,1.)*exp(-dot(f,f)*26.)*(.10+.9*fract(r*997.))*smoothstep(.3,1.,uNight)*(1.-c.b)*smoothstep(.02,.25,d.y)*.8;}return o;}`;
export function makeSky() {
  const m = mat({ defs: "", vs: "varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}", fs: "varying vec3 vD;" + CLOUD_GLSL + "void main(){vec3 d=normalize(vD);d.y=max(d.y,-.02);if(uUnder>.5){gl_FragColor=vec4(vec3(.05,.36,.36)*(uSunCol*.10+uSkyAmb*.5),1.);return;}gl_FragColor=vec4(skyFull(d,1.),1.);}", side: THREE.BackSide, depthWrite: false });
  const s = new THREE.Mesh(new THREE.SphereGeometry(10, 48, 32), m); s.frustumCulled = false; s.renderOrder = 5; return s;
}
export async function loadClouds(url) { const t = await new THREE.TextureLoader().loadAsync(url); t.wrapS = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = false; t.minFilter = t.magFilter = THREE.LinearFilter; U.tCloud.value = t; }
