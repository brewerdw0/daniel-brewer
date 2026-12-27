/* Shared light, haze and shadow code. Every material in the scene uses these same functions, which is what makes it read as one place. */
import * as THREE from "three";
import { X0, Z0, WW, WH, CELL, VX, VZ } from "./data.js";
const az = 258 * Math.PI / 180, el = 14 * Math.PI / 180;
export const SUN = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)).normalize();
const c = (r, g, b) => new THREE.Vector3(r, g, b);
export const U = {
  uTime: { value: 0 }, uSun: { value: SUN }, uSunCol: { value: c(6.6, 3.75, 1.75) }, uSunSky: { value: SUN.clone() }, uSky: { value: Array.from({ length: 14 }, () => c(1, 1, 1)) }, uNight: { value: 0 }, uUnder: { value: 0 }, uFlash: { value: new THREE.Vector4(0, 0, 0, 0) }, uSkyAmb: { value: c(.40, .53, .86) }, uGndAmb: { value: c(.24, .19, .12) },
  uHaze: { value: 1 }, uClipY: { value: -1e4 }, uPlayer: { value: new THREE.Vector4(0, 0, 0, 0) }, uEye: { value: c(0, 0, 0) }, uWind: { value: 1 }, uWake: { value: 0 },
  tBake: { value: null }, tNoise: { value: null }, tSurfD: { value: null }, tSurfN: { value: null }, tCloud: { value: null }, tMask: { value: null }, tGrass: { value: null }, tHeight: { value: null }, tGround: { value: null }, tPhoto: { value: null },
  tItem: { value: null }, uMat: { value: Array.from({ length: 8 }, () => new THREE.Vector4()) }, uMatS: { value: Array.from({ length: 8 }, () => new THREE.Vector2(1, 1)) }, uMatN: { value: 0 },
  tShadow: { value: null }, uShM: { value: new THREE.Matrix4() }, uShC: { value: new THREE.Vector4(0, 0, 0, 0) }, uShTexel: { value: 1 / 2048 },
};
export const GLSL = /* glsl */`
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DShadow;
#define PI 3.14159265
#define WO vec2(${X0.toFixed(1)},${Z0.toFixed(1)})
#define WS vec2(${WW.toFixed(1)},${WH.toFixed(1)})
uniform float uTime,uHaze,uClipY,uShTexel,uWind,uWake; uniform float uNight,uUnder; uniform vec3 uSky[14]; uniform vec3 uSunSky,uSun,uSunCol,uSkyAmb,uGndAmb,uEye; uniform vec4 uPlayer,uShC,uFlash;
uniform sampler2D tBake,tNoise,tMask,tHeight,tGrass,tGround,tPhoto; uniform mediump sampler2DArray tSurfD,tSurfN; uniform sampler2DShadow tShadow; uniform mat4 uShM;
float sat(float x){return clamp(x,0.,1.);}
/* scanned surfaces. Layer: 0 grass, 1 woodland floor, 2 gravel, 3 asphalt, 4 bark, 5 stony ground. surfK: color relative to the layer's own mean, so it adds real detail and keeps our tones */
vec3 surfC(vec2 uv,float l){return texture(tSurfD,vec3(uv,l)).rgb;}
vec3 surfK(vec2 uv,float l){return surfC(uv,l)/max(textureLod(tSurfD,vec3(uv,l),12.).rgb,vec3(.004));}
vec2 surfN(vec2 uv,float l){return texture(tSurfN,vec3(uv,l)).xy*2.-1.;} float sq(float x){return x*x;}
float h12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 wuv(vec2 xz){return (xz-WO)/WS;}
/* per-point ground data: normal x and z, bare limestone, distance to the water edge in meters (positive = wet) */
vec4 groundAt(vec2 xz){vec4 g=texture(tGround,(xz-WO+${(CELL/2).toFixed(1)})/(WS+${CELL.toFixed(1)}));return vec4(g.xy*2.-1.,g.z,g.w*63.75-32.);}
/* ---- s is clamped: looking exactly away from the sun, rounding took it below zero and pow() returned NaN (a dashed vertical line).
   sky gradient. Haze uses the same function, so distant ground melts into the sky behind it ---- */
vec3 skyGrad(vec3 d){
  float y=max(d.y,0.),s=sat(dot(normalize(d.xz+1e-5),normalize(uSunSky.xz))*.5+.5),m=max(dot(d,uSunSky),0.);
  vec3 hor=mix(uSky[0],uSky[1],pow(s,2.4)); vec3 mid=mix(uSky[2],uSky[3],pow(s,3.2)); vec3 zen=uSky[4];
  vec3 c=mix(hor,mid,smoothstep(0.,.24,y)); c=mix(c,zen,smoothstep(.08,.85,y));
  c+=uSky[5]*pow(m,9.)*.34+uSky[6]*pow(m,60.)*.75; return c;}
/* below the surface of the springs: clear, blue-green, darker with distance */
vec3 under(vec3 col,vec3 w){float d=distance(w,cameraPosition);vec3 T=exp(-d*vec3(.17,.045,.050));float ca=pow(1.-abs(texture(tNoise,w.xz*.30+uTime*.013).g-texture(tNoise,w.xz*.34-uTime*.011).a),9.);col*=.38+.62*ca;return col*T+vec3(.05,.36,.36)*(uSunCol*.10+uSkyAmb*.5)*(1.-T);}
vec3 haze(vec3 col,vec3 w){
  if(uUnder>.5)return under(col,w); vec3 v=w-cameraPosition; float d=length(v); vec3 n=v/max(d,.001);
  float k=.020,b=.00078*uHaze; float dy=v.y; float hh=exp(-max(cameraPosition.y-2.,0.)*k); float t=abs(dy*k)>1e-3?(1.-exp(-dy*k))/(dy*k):1.;
  float f=1.-exp(-b*d*hh*t); f=min(f*1.02,1.);
  vec3 fc=skyGrad(normalize(vec3(n.x,max(n.y,.0)*.6+.02,n.z)))*vec3(.86,.88,.92); return mix(col,fc,f);}
/* ---- sun visibility: sharp live shadow near the player, baked shadow everywhere else ---- */
/* gLamp: lamplight on the ground here, kept in the bake's last channel, plus a small light the player carries at night */
float gLamp=0.;
void lampAt(float a,vec3 w){gLamp=uNight*(a*a*2.4+.30*uPlayer.w*exp(-dot(w-uPlayer.xyz,w-uPlayer.xyz)*.008))+uFlash.w*exp(-dot(w-uFlash.xyz,w-uFlash.xyz)*.05);}
float bakedSun(vec3 w){vec4 b=texture(tBake,wuv(w.xz));lampAt(b.a,w);return b.r;}
float skyOcc(vec3 w){vec4 b=texture(tBake,wuv(w.xz));lampAt(b.a,w);return b.g;}
float liveShadow(vec3 w,vec2 fc,out float k){
  k=0.; if(uShC.w<.5)return 1.; float r=distance(w.xz,uShC.xz)/uShC.w; if(r>1.)return 1.; vec4 s=uShM*vec4(w,1.); vec3 p=s.xyz*.5+.5; if(any(lessThan(p,vec3(0.)))||any(greaterThan(p,vec3(1.))))return 1.;
  k=1.-smoothstep(.72,1.,r); float a=h12(fc)*6.283; mat2 R=mat2(cos(a),sin(a),-sin(a),cos(a)); float o=0.; 
  for(int i=0;i<5;i++){float fi=float(i);vec2 q=R*(vec2(cos(fi*2.4),sin(fi*2.4))*sqrt((fi+.5)/5.)*2.1*uShTexel);o+=texture(tShadow,vec3(p.xy+q,p.z-.0009));} return o/5.;}
float sunVis(vec3 w,vec2 fc){float k,s=liveShadow(w,fc,k),b=bakedSun(w);return mix(b,s,k);}
vec3 ambient(vec3 n,float occ){vec3 a=mix(uGndAmb,uSkyAmb,n.y*.5+.5);float s=dot(n,normalize(vec3(uSun.x,.25,uSun.z)))*.5+.5;return (a+uSky[13]*s*s*.42)*(.21+.95*occ)+vec3(1.,.66,.36)*gLamp*(.30+.70*occ)*(.75+.25*n.y);}
/* ground height that matches the terrain triangles exactly */
float hAt(vec2 xz){vec2 f=clamp((xz-WO)/${CELL.toFixed(1)},vec2(0.),vec2(${(VX - 1.01).toFixed(2)},${(VZ - 1.01).toFixed(2)}));ivec2 i=ivec2(f);vec2 u=fract(f);float a=texelFetch(tHeight,i,0).r,b=texelFetch(tHeight,i+ivec2(1,0),0).r,c=texelFetch(tHeight,i+ivec2(0,1),0).r,d=texelFetch(tHeight,i+ivec2(1,1),0).r;return u.x+u.y<1.?a+(b-a)*u.x+(c-a)*u.y:d+(c-d)*(1.-u.x)+(b-d)*(1.-u.y);}
vec3 windAt(vec3 w,float amt){float t=uTime;float g=texture(tNoise,w.xz*.004-vec2(t*.022,t*.006)).r;g=smoothstep(.25,.8,g);return vec3(1.,.0,-.28)*amt*uWind*(g*1.1+.18*sin(t*2.1+w.x*.35+w.z*.21)*g+.1*sin(t*4.7+w.x*1.3+w.z));}
/* ---- ground color, shared by the terrain and the grass that grows out of it ---- */
vec4 coverAt(vec2 xz){return texture(tMask,wuv(xz));}
vec3 grassTone(vec2 xz,float lawn,float shade){
  float m=texture(tNoise,xz*.0042).r,n=texture(tNoise,xz*.031).g,f=texture(tNoise,xz*.13).r;
  vec3 a=mix(vec3(.050,.098,.026),vec3(.092,.128,.036),smoothstep(.25,.75,m)); a=mix(a,vec3(.185,.150,.066),smoothstep(.50,.86,n)*(.70-.45*lawn)); a=mix(a,mix(vec3(.135,.108,.048),vec3(.190,.142,.066),n),texture(tPhoto,wuv(xz)).r*.74); a*=.74+.52*f;
  float st=sin(dot(xz,vec2(.55,.835))*1.05);a*=1.+.05*smoothstep(-.25,.25,st)*lawn-.025*lawn; return mix(a,a*vec3(.72,.80,.80),shade*.6);}
`;
export function mat(o) {
  const m = new THREE.ShaderMaterial({ uniforms: Object.assign({}, U, o.uniforms || {}), vertexShader: (o.defs || "") + GLSL + o.vs, fragmentShader: (o.defs || "") + GLSL + o.fs, side: o.side ?? THREE.FrontSide, transparent: !!o.transparent, depthWrite: o.depthWrite ?? true, depthTest: o.depthTest ?? true, blending: o.blending ?? THREE.NormalBlending });
  m.alphaToCoverage = !!o.a2c; if (o.extra) Object.assign(m, o.extra); return m;
}
/* fullscreen passes */
const fsScene = new THREE.Scene(), fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); const tri = new THREE.BufferGeometry(); tri.setAttribute("position", new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)); const fsMesh = new THREE.Mesh(tri); fsMesh.frustumCulled = false; fsScene.add(fsMesh);
export function fsMat(fs, uniforms, defs) { return new THREE.ShaderMaterial({ uniforms, vertexShader: "varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}", fragmentShader: (defs || "") + "precision highp float;precision highp sampler2D;varying vec2 vUv;\n" + fs, depthTest: false, depthWrite: false }); }
export function pass(renderer, material, target) { fsMesh.material = material; renderer.setRenderTarget(target || null); renderer.render(fsScene, fsCam); }
