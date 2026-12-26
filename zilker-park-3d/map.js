void 0;
"use strict";
/* ============================================================
   Zilker Park — interactive terrain study, built on real data.
   Terrain: USGS 3DEP 1 m lidar (ImageServer export, resampled to a 4.9 m grid;
   pool surface set to the USGS gauge 08155500 level). Map: © OpenStreetMap contributors (ODbL).
   World units: 1 = 1 km, x = east, z = south, centre 30.2668 N 97.7690 W.
   Heights: metres above Lady Bird Lake (130.0 m ≈ 426.5 ft).
   ============================================================ */
const M=ZD.meta,E=M.E,N=M.N,V=N+1,BASE=130.0,M2FT=3.28084;
const ss=(a,b,x)=>{let t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646};
const K=a=>{const o=[];for(let i=0;i<a.length;i+=2)o.push([a[i]/2000,a[i+1]/2000]);return o}; // half-metres → km

/* ---------- Elevation grid ---------- */
const H=new Float32Array(V*V);
(()=>{const b=atob(ZD.dem);for(let i=0;i<V*V;i++){const v=b.charCodeAt(i*2)|(b.charCodeAt(i*2+1)<<8);H[i]=v/10+100-BASE}})();
function hAt(x,z){const fx=(x+E)/(2*E)*N,fz=(z+E)/(2*E)*N;if(fx<0||fz<0||fx>N||fz>N)return null;
  const i=Math.min(N-1,Math.floor(fx)),j=Math.min(N-1,Math.floor(fz)),u=fx-i,v=fz-j;
  const a=H[j*V+i],b=H[j*V+i+1],c=H[(j+1)*V+i],d=H[(j+1)*V+i+1];return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
const ground=(x,z)=>Math.max(0,hAt(x,z)??0);
const toFt=h=>Math.round((h+BASE)*M2FT);
const latlon=(x,z)=>{const lat=M.lat0-(z*1000)/M.mlat,lon=M.lon0+(x*1000)/M.mlon;return `${lat.toFixed(4)}° N ${Math.abs(lon).toFixed(4)}° W`};

/* ---------- Vector data ---------- */
const F={};
["wood","grass","lawn","garden","pitch","parking","resid","commercial","school","park","rail","mini"].forEach(k=>F[k]=ZD[k].map(K));
F.water=ZD.water.map(w=>({n:w.n,inner:!!w.inner,p:K(w.p)}));F.pools=ZD.pools.map(w=>({n:w.n,p:K(w.p)}));
F.ww=ZD.waterways.map(w=>({w:w.w,n:w.n,p:K(w.p)}));F.roads=ZD.roads.map(r=>({w:r.w,c:r.c,b:r.b,p:K(r.p)}));
F.paths=ZD.paths.map(r=>({b:r.b,p:K(r.p)}));F.bldg=ZD.bldg.map(b=>({h:b.h,p:K(b.p)}));F.lake=ZD.lake.map(c=>K(c.p));F.trees=K(ZD.trees);
const LMP=Object.fromEntries(Object.entries(ZD.lm).map(([k,v])=>[k,[v[0]/1000,v[1]/1000]]));

/* ---------- Canvas helpers ---------- */
const TX=E*2,P2=(c,W)=>[(c[0]+E)/TX*W,(c[1]+E)/TX*W];
function path(g,P,W,close){g.beginPath();P.forEach((p,i)=>{const q=P2(p,W);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});if(close)g.closePath()}
function fillP(g,P,W){path(g,P,W,true);g.fill()}
function strokeP(g,P,W,wm,dash){path(g,P,W,false);g.lineWidth=Math.max(0.6,wm/1000*W/TX);g.setLineDash(dash?dash.map(d=>d/1000*W/TX):[]);g.stroke()}
function waterShapes(g,W,col,landCol){g.fillStyle=col;F.lake.forEach(p=>fillP(g,p,W));F.water.filter(w=>!w.inner).forEach(w=>fillP(g,w.p,W));
  g.strokeStyle=col;g.lineCap="round";g.lineJoin="round";F.ww.forEach(w=>strokeP(g,w.p,W,w.w));
  if(landCol){g.fillStyle=landCol;F.water.filter(w=>w.inner).forEach(w=>fillP(g,w.p,W))}}

/* water mask: R = water, G = swimming pool / spring */
function makeMask(W){const c=document.createElement("canvas");c.width=c.height=W;const g=c.getContext("2d");g.fillStyle="#000";g.fillRect(0,0,W,W);
  waterShapes(g,W,"#ff0000","#000");g.fillStyle="#ffff00";F.pools.forEach(p=>fillP(g,p.p,W));
  g.strokeStyle="#000";g.lineCap="butt";F.roads.filter(r=>r.b).forEach(r=>strokeP(g,r.p,W,r.w+2));F.paths.filter(r=>r.b).forEach(r=>strokeP(g,r.p,W,4));return c}
const MASKR=1024;let maskData=null;
function isWater(x,z){if(!maskData)return false;const i=Math.floor((x+E)/TX*MASKR),j=Math.floor((z+E)/TX*MASKR);if(i<0||j<0||i>=MASKR||j>=MASKR)return false;return maskData[(j*MASKR+i)*4]>127}

function makePaint(W){const c=document.createElement("canvas");c.width=c.height=W;const g=c.getContext("2d");
  g.fillStyle="#8c9b66";g.fillRect(0,0,W,W);seed=11;
  for(let i=0;i<6000;i++){const x=rnd()*W,y=rnd()*W,r=(2+rnd()*12)*W/1024;g.fillStyle=`hsla(${70+rnd()*40},${20+rnd()*25}%,${32+rnd()*18}%,.22)`;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
  g.fillStyle="#aeac92";F.resid.forEach(p=>fillP(g,p,W));
  g.fillStyle="#b6b0a4";F.commercial.forEach(p=>fillP(g,p,W));F.school.forEach(p=>fillP(g,p,W));
  g.fillStyle="#8fae5c";F.grass.forEach(p=>fillP(g,p,W));
  g.fillStyle="#5c7a40";F.wood.forEach(p=>fillP(g,p,W));
  g.fillStyle="#a3c460";F.lawn.forEach(p=>fillP(g,p,W));
  g.save();F.lawn.forEach(p=>{path(g,p,W,true)});g.clip();for(let k=0;k<160;k++){const q=P2([-E+k*0.014,-E],W);g.fillStyle=k%2?"rgba(255,255,220,.08)":"rgba(40,80,20,.06)";g.fillRect(q[0],0,0.014*W/TX,W)}g.restore();
  g.fillStyle="#76a04f";F.garden.forEach(p=>fillP(g,p,W));seed=21;
  F.garden.forEach(P=>{let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;P.forEach(([x,z])=>{x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)});g.save();path(g,P,W,true);g.clip();
    const n=Math.min(900,((x1-x0)*(z1-z0))*4e5|0);for(let i=0;i<n;i++){const q=P2([x0+rnd()*(x1-x0),z0+rnd()*(z1-z0)],W);g.fillStyle=["#e85d9a","#f2c14e","#a66cd1","#f08a5d","#ffffff"][i%5];g.beginPath();g.arc(q[0],q[1],1.3*W/2048,0,7);g.fill()}g.restore()});
  g.fillStyle="#9cc067";F.pitch.forEach(p=>fillP(g,p,W));g.strokeStyle="rgba(255,255,255,.6)";F.pitch.forEach(p=>strokeP(g,[...p,p[0]],W,0.6));
  g.fillStyle="#8b8a86";F.parking.forEach(p=>fillP(g,p,W));
  waterShapes(g,W,"#2f6d73","#8c9b66");g.fillStyle="#58c2c0";F.pools.forEach(p=>fillP(g,p.p,W));
  g.lineCap="round";g.lineJoin="round";
  g.strokeStyle="#c9b88e";F.paths.forEach(r=>strokeP(g,r.p,W,2.2));
  const byW=[...F.roads].sort((a,b)=>a.w-b.w);
  g.strokeStyle="#4f4e4b";byW.forEach(r=>strokeP(g,r.p,W,r.w+1.5));g.strokeStyle="#6c6b67";byW.forEach(r=>strokeP(g,r.p,W,r.w));
  g.strokeStyle="rgba(255,236,170,.6)";byW.filter(r=>r.w>=10).forEach(r=>strokeP(g,r.p,W,0.5,[5,6]));
  g.strokeStyle="#6b5038";F.rail.forEach(p=>strokeP(g,p,W,3));g.strokeStyle="#8a4b2b";F.mini.forEach(p=>strokeP(g,p,W,1.4));
  g.fillStyle="#cfc7b6";F.bldg.forEach(b=>fillP(g,b.p,W));
  return c}
function makeLines(W){const c=document.createElement("canvas");c.width=c.height=W;const g=c.getContext("2d");g.fillStyle="#000";g.fillRect(0,0,W,W);
  g.globalCompositeOperation="lighter";g.lineCap="round";g.lineJoin="round";
  // roads: two edge lines (casing) + centre line on big roads → red
  g.strokeStyle="#ff0000";F.roads.forEach(r=>{const off=r.w/2000;[-1,1].forEach(sd=>{const P=r.p.map((p,i)=>{const q=r.p[Math.min(i+1,r.p.length-1)],o=r.p[Math.max(i-1,0)];const dx=q[0]-o[0],dz=q[1]-o[1],L=Math.hypot(dx,dz)||1;return [p[0]-dz/L*off*sd,p[1]+dx/L*off*sd]});strokeP(g,P,W,0.9)})});
  F.roads.filter(r=>r.w>=13).forEach(r=>strokeP(g,r.p,W,0.5,[6,6]));
  // trails + rail → green
  g.strokeStyle="#00ff00";F.paths.forEach(r=>strokeP(g,r.p,W,1.1,[5,4]));F.rail.forEach(p=>{strokeP(g,p,W,1);strokeP(g,p,W,4,[0.8,3])});F.mini.forEach(p=>strokeP(g,p,W,1.4,[1.5,2]));
  // boundaries, land-cover outlines, building footprints → blue
  g.strokeStyle="#0000ff";F.park.forEach(p=>strokeP(g,[...p,p[0]],W,3.5,[22,8,3,8]));
  [...F.lawn,...F.garden,...F.pitch,...F.parking].forEach(p=>strokeP(g,[...p,p[0]],W,0.8));
  g.strokeStyle="rgba(0,0,255,.75)";F.bldg.forEach(b=>strokeP(g,[...b.p,b.p[0]],W,0.6));
  g.strokeStyle="rgba(0,0,255,.5)";F.wood.forEach(p=>strokeP(g,[...p,p[0]],W,0.6,[2,3]));
  return c}
function makeDensity(W){const c=document.createElement("canvas");c.width=c.height=W;const g=c.getContext("2d");const gr=v=>`rgb(${v},${v},${v})`;
  g.fillStyle=gr(14);g.fillRect(0,0,W,W);g.fillStyle=gr(48);F.resid.forEach(p=>fillP(g,p,W));g.fillStyle=gr(25);F.commercial.forEach(p=>fillP(g,p,W));F.school.forEach(p=>fillP(g,p,W));
  g.fillStyle=gr(55);F.grass.forEach(p=>fillP(g,p,W));g.fillStyle=gr(255);F.wood.forEach(p=>fillP(g,p,W));g.fillStyle=gr(110);F.garden.forEach(p=>fillP(g,p,W));
  g.fillStyle=gr(6);F.lawn.forEach(p=>fillP(g,p,W));g.fillStyle="#000";[...F.pitch,...F.parking].forEach(p=>fillP(g,p,W));
  waterShapes(g,W,"#000","#000");F.pools.forEach(p=>fillP(g,p.p,W));g.strokeStyle="#000";g.lineCap="round";F.roads.forEach(r=>strokeP(g,r.p,W,r.w+4));F.paths.forEach(r=>strokeP(g,r.p,W,4));F.rail.forEach(p=>strokeP(g,p,W,8));
  F.bldg.forEach(b=>{fillP(g,b.p,W);strokeP(g,[...b.p,b.p[0]],W,5)});return g.getImageData(0,0,W,W).data}

/* ---------- Landmarks ---------- */
function nearestOn(list,tx,tz){let b=null,bd=1e9;list.forEach(P=>P.forEach(p=>{const d=Math.hypot(p[0]-tx,p[1]-tz);if(d<bd){bd=d;b=p}}));return b}
const creekPts=F.ww.filter(w=>/Barton Creek/.test(w.n)).map(w=>w.p);
const CREEK_PIN=nearestOn(creekPts,-0.75,0.55)||[-0.6,0.5];
let LAKE_PIN=[-0.35,-0.62];
const TREE_POS=LMP.tower,LAWN=LMP.lawn;
const TOL_C=[(TREE_POS[0]+LAWN[0])/2-0.02,(TREE_POS[1]+LAWN[1])/2-0.02];
const LM=[
 {n:"Barton Springs Pool",k:"Spring-fed · limestone",p:LMP.pool,t:"A three-acre pool dammed on Barton Creek and fed by springs from the Edwards Aquifer. In the model its surface sits at 433.6 ft, the USGS gauge reading for Dec 16, 2026. The city puts its average temperature at about 68–70°F all year, and the springs are home to the Barton Springs salamander, found nowhere else on Earth."},
 {n:"The Great Lawn",k:"Festival ground",p:LAWN,t:"The park's wide open lawn. Each October it becomes the grounds of the Austin City Limits Music Festival, and in spring the sky above the park fills with kites at one of the country's longest-running kite festivals."},
 {n:"Zilker Botanical Garden",k:"Terraced hillside",p:LMP.garden,t:"Gardens stepping down a hillside above the lake: a Japanese garden with koi ponds and arched bridges, rose terraces, and the Hartman Prehistoric Garden, where volunteers uncovered real dinosaur tracks in 1992. The tracks were reburied to protect them, and casts are on display."},
 {n:"Zilker Hillside Theater",k:"Open-air stage",p:LMP.theater,t:"A grassy slope that becomes an amphitheater on summer nights, home to Austin's long-running free summer musical. Bring a blanket; the hill is the seating."},
 {n:"Zilker Holiday Tree",k:"December · moonlight tower",p:TREE_POS,t:"Every December the park's moonlight tower, one of Austin's historic street lights, is strung with thousands of bulbs into a giant cone of light. Stand under the center, spin, and look up. Switch to Night to see it lit."},
 {n:"Trail of Lights",k:"December · night walk",p:TOL_C,t:"A winding holiday walk of light tunnels and displays through the park each December. Here it glows as a loop of twinkling lights between the tree and the lawn after dark (route approximate)."},
 {n:"Barton Creek",k:"Hill Country to the lake",p:CREEK_PIN,t:"Barton Creek winds out of the Hill Country through the Barton Creek Greenbelt, cutting the limestone bluffs you can see in the model before it feeds the pool and runs on to Lady Bird Lake."},
 {n:"Lady Bird Lake",k:"Colorado River",p:LAKE_PIN,t:"A reservoir on the Colorado River, named for Lady Bird Johnson. The Ann and Roy Butler Hike-and-Bike Trail loops roughly ten miles around its banks, with the park on its south shore."},
 {n:"Lou Neff Point",k:"Confluence · viewpoint",p:LMP.louneff,t:"Where Barton Creek meets Lady Bird Lake, a favorite stop on the trail for a straight view of the downtown skyline across the water."},
 {n:"Umlauf Sculpture Garden",k:"Art in the trees",p:LMP.umlauf,t:"A shaded garden and museum of bronze and stone works by sculptor Charles Umlauf, set among trees and water features east of the pool."},
 {n:"Austin Nature & Science Center",k:"Hands-on nature",p:LMP.nature,t:"A nature center by MoPac with rescued wildlife, trails and the Dino Pit, a dig pit full of fossil casts."},
 {n:"Zilker Eagle",k:"Miniature train",p:LMP.eagle,t:"A miniature train that runs from its depot near Barton Springs Pool along Barton Creek and turns around at Lou Neff Point, following the much-loved Zilker Zephyr. Watch for it running its real track in the model."},
 {n:"Old Mill Spring",k:"Sunken garden",p:LMP.oldmill,t:"One of the four Barton Springs, set in a stone-walled sunken garden below Barton Springs Road. Its water feeds the same aquifer-fed system as the pool."},
];
LM.forEach((l,i)=>{l.i=i;l.x=l.p[0];l.z=l.p[1];l.h=ground(l.x,l.z)});

/* ---------- WebGL ---------- */
const cv=document.getElementById("gl"),gl=cv.getContext("webgl2",{antialias:true,premultipliedAlpha:true});
if(!gl){document.getElementById("load").textContent="This model needs WebGL2 — try a current Chrome, Safari or Firefox."}
function sh(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s}
function prog(vs,fs){const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,vs));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));
  const u={};const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i);u[a.name]=gl.getUniformLocation(p,a.name)}return {p,u}}
function vao(data,layout,idx){const v=gl.createVertexArray();gl.bindVertexArray(v);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
  const st=layout.reduce((a,b)=>a+b,0)*4;let o=0;layout.forEach((n,i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,st,o);o+=n*4});
  if(idx){const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,idx,gl.STATIC_DRAW)}gl.bindVertexArray(null);return {v,b}}
function tex(c,unit){const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  const an=gl.getExtension("EXT_texture_filter_anisotropic");if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,8);return t}

const COMMON=`
uniform float uMode,uNight,uTime,uReveal;uniform vec3 uCam;
float lineAA(float v,float w){float g=abs(fract(v-.5)-.5)/max(fwidth(v),1e-5);return 1.-smoothstep(w-.5,w+.5,g);}
vec3 bgCol(){vec3 b=uMode<.5?vec3(.05,.17,.31):uMode<1.5?vec3(.93,.89,.8):vec3(.82,.89,.9);return mix(b,vec3(.03,.06,.14),uNight);}
vec3 fogit(vec3 c,vec3 p){float f=smoothstep(2.2,6.0,length(p-uCam));return mix(c,bgCol(),f*.75);}
`;
const T_VS=`#version 300 es
layout(location=0)in vec3 aP;layout(location=1)in vec2 aG;uniform mat4 uVP;uniform float uS;out vec3 vW;out float vH;out vec3 vN;
void main(){vec3 p=vec3(aP.x,aP.y*uS,aP.z);vW=p;vH=aP.y;vN=normalize(vec3(-aG.x*uS,1.,-aG.y*uS));gl_Position=uVP*vec4(p,1.);}`;
const T_FS=`#version 300 es
precision highp float;in vec3 vW;in float vH;in vec3 vN;out vec4 o;
uniform sampler2D uPaint,uLines,uMask;uniform float uCI,uE,uCurOn;uniform vec2 uCur;uniform vec3 uSun;${COMMON}
void main(){
 float r=length(vW.xz);if(r>uReveal)discard;
 vec2 uv=(vW.xz+uE)/(2.*uE);vec3 paint=texture(uPaint,uv).rgb;vec4 L=texture(uLines,uv);vec4 mk=texture(uMask,uv);
 float wet=smoothstep(.35,.65,mk.r),pool=smoothstep(.35,.65,mk.g)*wet,shore=smoothstep(.12,.45,mk.r)*(1.-smoothstep(.55,.88,mk.r));
 vec3 n=normalize(vN);float dif=max(dot(n,uSun),0.);float hill=.32+.78*dif;float slope=1.-n.y;
 float ft=(vH+130.)*3.28084;float c=ft/uCI;float minor=lineAA(c,.8);float major=lineAA(ft/(uCI*5.),1.4);
 minor*=1.-wet;major*=1.-wet;
 float gx=lineAA(vW.x*10.,.6),gz=lineAA(vW.z*10.,.6),gX=lineAA(vW.x*2.,1.),gZ=lineAA(vW.z*2.,1.);
 // water surface
 float t=uTime;vec2 p=vW.xz;
 vec3 wn=normalize(vec3(sin(p.x*95.+t*1.1)*.05+sin(p.y*140.-t*1.7+p.x*30.)*.035,1.,sin(p.y*80.+t*.9)*.05+cos(p.x*120.+t*1.4)*.03));
 vec3 vv=normalize(uCam-vW);float spec=pow(max(dot(wn,normalize(uSun+vv)),0.),90.);float fres=pow(1.-max(vv.y,0.),3.);
 vec3 col;
 if(uMode<.5){
  col=vec3(.06,.2,.36)*(.55+.75*dif);
  col+=vec3(.55,.78,1.)*(minor*.2+major*.5)+vec3(.5,.7,1.)*max(max(gx,gz)*.07,max(gX,gZ)*.16);
  vec3 wc=vec3(.09,.3,.55)+lineAA((p.x+p.y)*90.,.7)*.12+spec*.3;wc=mix(wc,vec3(.2,.7,.9),pool*.55);
  col=mix(col,wc,wet);
  col=mix(col,vec3(.92,.97,1.),clamp(L.r*.95+L.g*.6+L.b*.55+shore*.9,0.,1.));
 }else if(uMode<1.5){
  float tt=clamp(vH/62.,0.,1.);
  vec3 a=vec3(.70,.82,.6),b=vec3(.9,.87,.64),cc=vec3(.83,.67,.47),d=vec3(.66,.5,.4);
  vec3 ramp=tt<.33?mix(a,b,tt/.33):tt<.66?mix(b,cc,(tt-.33)/.33):mix(cc,d,(tt-.66)/.34);
  col=ramp*(.62+.48*dif);
  col=mix(col,vec3(.42,.27,.16),minor*.35+major*.65);
  vec3 wc=mix(vec3(.55,.74,.86),vec3(.48,.86,.9),pool);col=mix(col,wc,wet);
  col=mix(col,vec3(.98,.97,.93),L.r*.9);col=mix(col,vec3(.75,.25,.12),L.g*.6);col=mix(col,vec3(.45,.3,.45),L.b*.45);
  col=mix(col,vec3(.2,.4,.6),shore);
 }else{
  col=paint*hill;
  vec3 lime=vec3(.86,.82,.72)*hill;col=mix(col,lime,smoothstep(.2,.45,slope)*(1.-wet));
  col=mix(col,col*.82,minor*.1+major*.16);
  vec3 wc=mix(vec3(.13,.36,.4),vec3(.24,.78,.76),pool)+fres*.25*vec3(.7,.85,.95)+spec*vec3(1.,.97,.9)*.8;
  col=mix(col,wc,wet);
 }
 if(uNight>0.){
  vec3 nc=col*vec3(.16,.2,.34)+vec3(.0,.01,.03);
  nc+=vec3(1.,.72,.38)*L.r*.5+vec3(.6,.7,1.)*L.g*.1;nc+=spec*vec3(.6,.7,1.)*.5*wet+pool*vec3(.05,.3,.35)*.5;
  if(uMode<.5)nc=col*.55+vec3(.0,.02,.05);
  col=mix(col,nc,uNight);
 }
 if(uCurOn>0.){float d=length(vW.xz-uCur);float ring=1.-smoothstep(.6,2.,abs(d-.03)/max(fwidth(d),1e-5));
  float cr=(1.-smoothstep(.5,1.6,abs(vW.x-uCur.x)/max(fwidth(vW.x),1e-5)))*step(d,.06)+(1.-smoothstep(.5,1.6,abs(vW.z-uCur.y)/max(fwidth(vW.z),1e-5)))*step(d,.06);
  col=mix(col,vec3(1.,.6,.24),clamp(ring+cr*.6,0.,1.)*uCurOn);}
 float edge=smoothstep(uReveal-.08,uReveal,r);col+=vec3(.4,.8,1.)*edge*1.5;
 o=vec4(fogit(col,vW),1.);}`;
const B_VS=`#version 300 es
layout(location=0)in vec3 aP;layout(location=1)in float aO;layout(location=2)in vec3 aN;layout(location=3)in float aK;
uniform mat4 uVP;uniform float uS,uB;out vec3 vW;out vec3 vN;out float vK;
void main(){float k=(aK>.5&&aK<1.5)?uB:1.;vec3 p=vec3(aP.x,aP.y*uS+aO*k,aP.z);vW=p;vN=aN;vK=aK;gl_Position=uVP*vec4(p,1.);}`;
const B_FS=`#version 300 es
precision highp float;in vec3 vW;in vec3 vN;in float vK;out vec4 o;uniform vec3 uSun;uniform float uLine;${COMMON}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){
 if(length(vW.xz)>uReveal)discard;
 float dif=max(dot(normalize(vN),uSun),0.)*.7+.35;vec3 col;
 if(uLine>.5){o=vec4(vec3(.8,.92,1.)*.8,.8);return;}
 if(vK<.5){float band=step(.5,fract(vW.y*45.+sin(vW.x*30.+vW.z*30.)*.15));
  col=uMode<.5?vec3(.05,.15,.28)+band*.03:uMode<1.5?mix(vec3(.78,.7,.55),vec3(.7,.6,.45),band):mix(vec3(.76,.7,.58),vec3(.62,.55,.44),band);col*=dif;
 }else if(vK<1.5){
  col=uMode<.5?vec3(.1,.28,.48):uMode<1.5?vec3(.9,.86,.78):vec3(.84,.8,.74);
  if(vN.y>.5)col*=uMode<.5?1.15:.92;col*=dif;
  if(uNight>0.){vec2 g=vec2((vW.x+vW.z)*900.,vW.y*700.);vec2 f=fract(g);float win=step(.4,f.x)*step(.35,f.y)*step(.72,h2(floor(g)))*(1.-step(.5,vN.y));
   col=mix(col,col*.18+vec3(1.,.78,.45)*win*.9,uNight);}
 }else{col=vec3(.35,.38,.42)*dif;}
 o=vec4(fogit(col,vW),1.);}`;
const P_VS=`#version 300 es
layout(location=0)in vec3 aP;layout(location=1)in float aO;layout(location=2)in vec3 aC;layout(location=3)in float aSz;
uniform mat4 uVP;uniform float uS,uPx,uGlow,uTime,uB;out vec3 vC;out float vTw;out vec3 vW;
void main(){vec3 p=vec3(aP.x,aP.y*uS+aO*uB,aP.z);vW=p;vC=aC;vTw=.55+.45*sin(uTime*(2.+fract(aSz*91.)*3.)+aSz*400.);
 gl_Position=uVP*vec4(p,1.);gl_PointSize=clamp(uPx*aSz*uGlow*mix(1.,uB,.5)/gl_Position.w,1.5,56.);}`;
const TREE_FS=`#version 300 es
precision highp float;in vec3 vC;in float vTw;in vec3 vW;out vec4 o;${COMMON}
void main(){if(length(vW.xz)>uReveal)discard;vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;vec3 col;
 if(uMode<.5){if(r<.62||fract(vC.r*137.)>.5)discard;col=vec3(.55,.78,1.);}
 else{float sh=.72+.4*(-q.x*.5-q.y*.6)-.25*r;col=(uMode<1.5?vec3(.42,.55,.32)+vC*.15:vC)*sh;}
 col=mix(col,col*vec3(.12,.16,.26),uNight*(uMode<.5?.4:1.));
 o=vec4(fogit(col,vW),1.);}`;
const LIGHT_FS=`#version 300 es
precision highp float;in vec3 vC;in float vTw;in vec3 vW;out vec4 o;${COMMON}
void main(){if(length(vW.xz)>uReveal)discard;vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;
 float core=exp(-r*18.),halo=exp(-r*4.)*.45;float a=(core+halo*uNight)*mix(.55,1.,vTw);
 o=vec4(vC*a*mix(.55,1.05,uNight),a*.5);}`;

/* ear-clipping triangulation for building roofs */
function earcut2(P){const n=P.length;if(n<3)return [];let area=0;for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n];area+=a[0]*b[1]-b[0]*a[1]}
  const idx=[...Array(n).keys()];if(area<0)idx.reverse();const out=[];let guard=0;
  const cr=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
  const inT=(p,a,b,c)=>cr(a,b,p)>=0&&cr(b,c,p)>=0&&cr(c,a,p)>=0;
  while(idx.length>3&&guard++<5000){let cut=false;for(let i=0;i<idx.length;i++){const ia=idx[(i-1+idx.length)%idx.length],ib=idx[i],ic=idx[(i+1)%idx.length];const a=P[ia],b=P[ib],c=P[ic];
      if(cr(a,b,c)<=1e-14)continue;let ok=true;for(const j of idx){if(j===ia||j===ib||j===ic)continue;if(inT(P[j],a,b,c)){ok=false;break}}
      if(ok){out.push(ia,ib,ic);idx.splice(i,1);cut=true;break}}if(!cut)break}
  if(idx.length===3)out.push(...idx);return out}

let tProg,bProg,pProg,lProg,tVao,bVao,bLines,trVao,ltVao,tCount,bCount,blCount,trCount,ltCount;
function build(){
  tProg=prog(T_VS,T_FS);bProg=prog(B_VS,B_FS);pProg=prog(P_VS,TREE_FS);lProg=prog(P_VS,LIGHT_FS);
  const cell=2*E/N;
  // terrain
  const d=new Float32Array(V*V*5);
  for(let j=0;j<V;j++)for(let i=0;i<V;i++){const k=j*V+i,o=k*5;d[o]=-E+cell*i;d[o+1]=H[k];d[o+2]=-E+cell*j;
    const hl=H[j*V+Math.max(i-1,0)],hr=H[j*V+Math.min(i+1,N)],hu=H[Math.max(j-1,0)*V+i],hd=H[Math.min(j+1,N)*V+i];
    d[o+3]=(hr-hl)/(cell*(i>0&&i<N?2:1));d[o+4]=(hd-hu)/(cell*(j>0&&j<N?2:1))}
  const idx=new Uint32Array(N*N*6);let q=0;for(let j=0;j<N;j++)for(let i=0;i<N;i++){const a=j*V+i,b=a+1,c=a+V,e=c+1;idx.set([a,c,b,b,c,e],q);q+=6}
  tVao=vao(d,[3,2],idx).v;tCount=idx.length;
  // skirt + buildings + tower
  const B=[],BI=[],BL=[];let vc=0;const pv=(x,h,z,off,nx,ny,nz,k)=>{B.push(x,h,z,off,nx,ny,nz,k);return vc++};
  const runs={n:[...Array(V)].map((_,i)=>[i,0]),s:[...Array(V)].map((_,i)=>[i,N]),w:[...Array(V)].map((_,j)=>[0,j]),e:[...Array(V)].map((_,j)=>[N,j])};
  const nrm={n:[0,0,-1],s:[0,0,1],w:[-1,0,0],e:[1,0,0]};
  for(const s in runs){const R=runs[s],nn=nrm[s];for(let t=0;t<R.length-1;t++){const P=[R[t],R[t+1]].map(([i,j])=>[-E+cell*i,Math.max(0,H[j*V+i]),-E+cell*j]);
    const a=pv(P[0][0],P[0][1],P[0][2],0,...nn,0),b=pv(P[1][0],P[1][1],P[1][2],0,...nn,0),c=pv(P[0][0],0,P[0][2],-0.07,...nn,0),e=pv(P[1][0],0,P[1][2],-0.07,...nn,0);BI.push(a,c,b,b,c,e)}}
  function prism(P,ht,kind,lines){if(P.length<3)return;const inb=P.every(p=>Math.abs(p[0])<E-0.003&&Math.abs(p[1])<E-0.003);if(!inb)return;
    let g=1e9;P.forEach(p=>g=Math.min(g,ground(p[0],p[1])));
    for(let i=0;i<P.length;i++){const A=P[i],Bp=P[(i+1)%P.length];let nx=(Bp[1]-A[1]),nz=-(Bp[0]-A[0]);const L=Math.hypot(nx,nz)||1;nx/=L;nz/=L;
      const v0=pv(A[0],g,A[1],-0.003,nx,0,nz,kind),v1=pv(Bp[0],g,Bp[1],-0.003,nx,0,nz,kind),v2=pv(A[0],g,A[1],ht,nx,0,nz,kind),v3=pv(Bp[0],g,Bp[1],ht,nx,0,nz,kind);BI.push(v0,v2,v1,v1,v2,v3,v0,v1,v2,v1,v3,v2)}
    const base=vc;P.forEach(p=>pv(p[0],g,p[1],ht,0,1,0,kind));earcut2(P).forEach(k=>BI.push(base+k));
    if(lines){for(let i=0;i<P.length;i++)BL.push(base+i,base+(i+1)%P.length)}}
  F.bldg.forEach(b=>prism(b.p,b.h/1000,1,true));
  const T=LMP.tower,tw=0.0012;prism([[T[0]-tw,T[1]-tw],[T[0]+tw,T[1]-tw],[T[0]+tw,T[1]+tw],[T[0]-tw,T[1]+tw]],0.11,3,false);
  const b32=new Float32Array(B),bi32=new Uint32Array(BI);const bb=vao(b32,[3,1,3,1],bi32);bVao=bb.v;bCount=BI.length;
  bLines=gl.createVertexArray();gl.bindVertexArray(bLines);gl.bindBuffer(gl.ARRAY_BUFFER,bb.b);
  [3,1,3,1].reduce((o,n,i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,32,o*4);return o+n},0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(BL),gl.STATIC_DRAW);blCount=BL.length;gl.bindVertexArray(null);
  // textures + masks
  const mask=makeMask(4096);tex(makePaint(4096),0);tex(makeLines(4096),1);tex(mask,2);
  const sm=document.createElement("canvas");sm.width=sm.height=MASKR;const sg=sm.getContext("2d");sg.drawImage(mask,0,0,MASKR,MASKR);maskData=sg.getImageData(0,0,MASKR,MASKR).data;
  // lake pin: middle of the water run straight north of the lawn
  {const x=LAWN[0]-0.25;let a=null,b=null;for(let z=-E;z<0;z+=0.002){if(isWater(x,z)){if(a==null)a=z;b=z}else if(a!=null)break}if(a!=null){LAKE_PIN[0]=x;LAKE_PIN[1]=(a+b)/2;LM[7].x=x;LM[7].z=(a+b)/2;LM[7].h=0}}
  // trees: real OSM trees + density-weighted canopy from land cover
  const DW=1024,dens=makeDensity(DW),Tr=[];seed=99;
  const addTree=(x,z,sz,big)=>{const h=hAt(x,z);if(h==null)return;const g=0.26+rnd()*0.2;Tr.push(x,Math.max(h,0),z,sz*0.45,0.2+rnd()*0.1,g+0.12,0.1+rnd()*0.07,sz)};
  F.trees.forEach(([x,z])=>addTree(x,z,0.014+rnd()*0.006));
  for(let n=0;n<160000&&Tr.length<17000*8;n++){const x=-E+rnd()*TX,z=-E+rnd()*TX;const i=(x+E)/TX*DW|0,j=(z+E)/TX*DW|0;const dv=dens[(j*DW+i)*4]/255;
    const steep=(()=>{const a=hAt(x+0.006,z)??0,b=hAt(x-0.006,z)??0,c=hAt(x,z+0.006)??0,e=hAt(x,z-0.006)??0;return Math.hypot(a-b,c-e)/12})();
    if(rnd()>dv*0.6+Math.min(steep*0.9,0.35)*(dv>0.05?1:0))continue;addTree(x,z,0.007+rnd()*0.008)}
  trVao=vao(new Float32Array(Tr),[3,1,3,1]).v;trCount=Tr.length/8;
  // lights: holiday tree + trail of lights
  const Lt=[];const tg=ground(T[0],T[1]);const pal=[[1,.25,.2],[.2,1,.35],[.3,.5,1],[1,.85,.2],[1,.4,.9],[1,1,1]];
  for(let s=0;s<44;s++){const a=s/44*Math.PI*2;for(let k=1;k<=34;k++){const t=k/34;const c=pal[(s+k)%6];Lt.push(T[0]+Math.cos(a)*t*0.042,tg,T[1]+Math.sin(a)*t*0.042,(0.11-t*0.104)/2.5,...c,0.0032+((s*7+k)%5)*0.0002)}}
  for(let k=0;k<12;k++){const a=k/12*6.283;Lt.push(T[0]+Math.cos(a)*0.003,tg,T[1]+Math.sin(a)*0.003,0.114/2.5,1,.95,.6,0.009)}
  const C=TOL_C,TOL=[];for(let k=0;k<=360;k++){const a=k/360*Math.PI*2;const rr=1+0.18*Math.sin(a*3)+0.08*Math.sin(a*5);TOL.push([C[0]+Math.cos(a)*0.13*rr,C[1]+Math.sin(a)*0.075*rr])}
  TOL.forEach((p,i)=>{const q=TOL[(i+1)%TOL.length];const dx=q[0]-p[0],dz=q[1]-p[1],L=Math.hypot(dx,dz)||1;
    for(let side=-1;side<=1;side+=2){const x=p[0]-dz/L*0.006*side,z=p[1]+dx/L*0.006*side;Lt.push(x,ground(x,z),z,0.0008,...pal[(i+(side>0?3:0))%6],0.003)}
    if(i%24===0){for(let k=0;k<=10;k++){const a=k/10*Math.PI;const x=p[0]-dz/L*0.008*Math.cos(a),z=p[1]+dx/L*0.008*Math.cos(a);Lt.push(x,ground(x,z),z,(0.002+Math.sin(a)*0.012)/2.5,...pal[(i/24|0)%6],0.0035)}}});
  ltVao=vao(new Float32Array(Lt),[3,1,3,1]).v;ltCount=Lt.length/8;
}

/* ---------- Math ---------- */
const norm=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
function persp(f,a,n,fr){const t=1/Math.tan(f/2);return [t/a,0,0,0,0,t,0,0,0,0,(fr+n)/(n-fr),-1,0,0,2*fr*n/(n-fr),0]}
function look(e,c,u){const z=norm([e[0]-c[0],e[1]-c[1],e[2]-c[2]]),x=norm(cross(u,z)),y=cross(z,x);return [x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1]}
function mul(a,b){const o=new Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s}return o}
function inv(m){const o=new Array(16);
 o[0]=m[5]*m[10]*m[15]-m[5]*m[11]*m[14]-m[9]*m[6]*m[15]+m[9]*m[7]*m[14]+m[13]*m[6]*m[11]-m[13]*m[7]*m[10];
 o[4]=-m[4]*m[10]*m[15]+m[4]*m[11]*m[14]+m[8]*m[6]*m[15]-m[8]*m[7]*m[14]-m[12]*m[6]*m[11]+m[12]*m[7]*m[10];
 o[8]=m[4]*m[9]*m[15]-m[4]*m[11]*m[13]-m[8]*m[5]*m[15]+m[8]*m[7]*m[13]+m[12]*m[5]*m[11]-m[12]*m[7]*m[9];
 o[12]=-m[4]*m[9]*m[14]+m[4]*m[10]*m[13]+m[8]*m[5]*m[14]-m[8]*m[6]*m[13]-m[12]*m[5]*m[10]+m[12]*m[6]*m[9];
 o[1]=-m[1]*m[10]*m[15]+m[1]*m[11]*m[14]+m[9]*m[2]*m[15]-m[9]*m[3]*m[14]-m[13]*m[2]*m[11]+m[13]*m[3]*m[10];
 o[5]=m[0]*m[10]*m[15]-m[0]*m[11]*m[14]-m[8]*m[2]*m[15]+m[8]*m[3]*m[14]+m[12]*m[2]*m[11]-m[12]*m[3]*m[10];
 o[9]=-m[0]*m[9]*m[15]+m[0]*m[11]*m[13]+m[8]*m[1]*m[15]-m[8]*m[3]*m[13]-m[12]*m[1]*m[11]+m[12]*m[3]*m[9];
 o[13]=m[0]*m[9]*m[14]-m[0]*m[10]*m[13]-m[8]*m[1]*m[14]+m[8]*m[2]*m[13]+m[12]*m[1]*m[10]-m[12]*m[2]*m[9];
 o[2]=m[1]*m[6]*m[15]-m[1]*m[7]*m[14]-m[5]*m[2]*m[15]+m[5]*m[3]*m[14]+m[13]*m[2]*m[7]-m[13]*m[3]*m[6];
 o[6]=-m[0]*m[6]*m[15]+m[0]*m[7]*m[14]+m[4]*m[2]*m[15]-m[4]*m[3]*m[14]-m[12]*m[2]*m[7]+m[12]*m[3]*m[6];
 o[10]=m[0]*m[5]*m[15]-m[0]*m[7]*m[13]-m[4]*m[1]*m[15]+m[4]*m[3]*m[13]+m[12]*m[1]*m[7]-m[12]*m[3]*m[5];
 o[14]=-m[0]*m[5]*m[14]+m[0]*m[6]*m[13]+m[4]*m[1]*m[14]-m[4]*m[2]*m[13]-m[12]*m[1]*m[6]+m[12]*m[2]*m[5];
 o[3]=-m[1]*m[6]*m[11]+m[1]*m[7]*m[10]+m[5]*m[2]*m[11]-m[5]*m[3]*m[10]-m[9]*m[2]*m[7]+m[9]*m[3]*m[6];
 o[7]=m[0]*m[6]*m[11]-m[0]*m[7]*m[10]-m[4]*m[2]*m[11]+m[4]*m[3]*m[10]+m[8]*m[2]*m[7]-m[8]*m[3]*m[6];
 o[11]=-m[0]*m[5]*m[11]+m[0]*m[7]*m[9]+m[4]*m[1]*m[11]-m[4]*m[3]*m[9]-m[8]*m[1]*m[7]+m[8]*m[3]*m[5];
 o[15]=m[0]*m[5]*m[10]-m[0]*m[6]*m[9]-m[4]*m[1]*m[10]+m[4]*m[2]*m[9]+m[8]*m[1]*m[6]-m[8]*m[2]*m[5];
 const det=m[0]*o[0]+m[1]*o[4]+m[2]*o[8]+m[3]*o[12];return o.map(v=>v/det)}
function xf(m,p){const x=p[0],y=p[1],z=p[2];return [m[0]*x+m[4]*y+m[8]*z+m[12],m[1]*x+m[5]*y+m[9]*z+m[13],m[2]*x+m[6]*y+m[10]*z+m[14],m[3]*x+m[7]*y+m[11]*z+m[15]]}

/* ---------- State ---------- */
const S={mode:0,night:0,nightT:0,exag:6,ci:10,cam:{tx:0,ty:0.06,tz:0,yaw:-0.35,pitch:0.82,dist:3.4},anim:null,idle:0,tour:false,tourT:0,sel:-1,cur:null,reveal:0,t0:performance.now()};
const FOV=0.72;let VP,IVP,eye,W=1,Hh=1,dpr=1,projScale=1;
const ov=document.getElementById("ov"),g2=ov.getContext("2d"),prof=document.getElementById("prof"),pg=prof.getContext("2d");
function resize(){dpr=Math.min(2,window.devicePixelRatio||1);W=innerWidth;Hh=innerHeight;cv.width=W*dpr;cv.height=Hh*dpr;ov.width=W*dpr;ov.height=Hh*dpr;
  prof.width=prof.clientWidth*dpr;prof.height=prof.clientHeight*dpr;projScale=Hh/(2*Math.tan(FOV/2))}
addEventListener("resize",resize);
const sc=()=>S.exag*0.001,bsc=()=>clamp(S.exag*0.5,1,3);
function camUpdate(){const c=S.cam;eye=[c.tx+c.dist*Math.cos(c.pitch)*Math.sin(c.yaw),c.ty+c.dist*Math.sin(c.pitch),c.tz+c.dist*Math.cos(c.pitch)*Math.cos(c.yaw)];
  VP=mul(persp(FOV,W/Hh,0.02,30),look(eye,[c.tx,c.ty,c.tz],[0,1,0]));IVP=inv(VP)}
function project(p){const c=xf(VP,p);if(c[3]<=0.01)return null;return [(c[0]/c[3]*0.5+0.5)*W,(1-(c[1]/c[3]*0.5+0.5))*Hh,c[3]]}
function ray(mx,my){const nx=mx/W*2-1,ny=1-my/Hh*2;const a=xf(IVP,[nx,ny,-1]),b=xf(IVP,[nx,ny,1]);const A=a.slice(0,3).map(v=>v/a[3]),B=b.slice(0,3).map(v=>v/b[3]);
  const d=norm([B[0]-A[0],B[1]-A[1],B[2]-A[2]]);const s=sc();let prev=null;
  for(let t=0;t<12;t+=0.01){const p=[A[0]+d[0]*t,A[1]+d[1]*t,A[2]+d[2]*t];const h=hAt(p[0],p[2]);if(h==null){prev=null;continue}
    if(p[1]<=Math.max(h,0)*s){if(!prev)return p;let lo=t-0.01,hi=t;for(let k=0;k<12;k++){const m=(lo+hi)/2,q=[A[0]+d[0]*m,A[1]+d[1]*m,A[2]+d[2]*m];const hq=hAt(q[0],q[2])??0;if(q[1]<=Math.max(hq,0)*s)hi=m;else lo=m}
      return [A[0]+d[0]*hi,A[1]+d[1]*hi,A[2]+d[2]*hi]}prev=p}return null}

/* ---------- UI ---------- */
const $=id=>document.getElementById(id);const pins=$("pins"),lgl=$("lgl");
function makePins(){LM.forEach(l=>{const p=document.createElement("div");p.className="pin";p.innerHTML=`<span class="dot">${l.i+1}</span><span class="lbl">${l.n}</span>`;p.onclick=e=>{e.stopPropagation();select(l.i,true)};pins.appendChild(p);l.el=p;
  const b=document.createElement("button");b.innerHTML=`<b>${l.i+1}</b>${l.n}`;b.onclick=()=>{stopTour();select(l.i,true)};lgl.appendChild(b);l.lb=b})}
function select(i,fly){S.sel=i;LM.forEach(l=>{l.el.classList.toggle("on",l.i===i);l.lb.classList.toggle("on",l.i===i)});
  if(i<0){$("card").classList.remove("show");return}
  const l=LM[i];$("ck").textContent=`${String(i+1).padStart(2,"0")} · ${l.k}`;$("ct").textContent=l.n;$("cp").textContent=l.t;
  $("ce").textContent=l.h<=0.05&&isWater(l.x,l.z)?`Water ≈ ${toFt(0)} ft`:`Elev ≈ ${toFt(l.h)} ft`;$("cl").textContent=latlon(l.x,l.z);$("card").classList.add("show");
  if((i===4||i===5)&&!S.night)setNight(true);
  if(fly)flyTo(l)}
function flyTo(l){const c=S.cam;S.anim={from:{...c},to:{tx:l.x,ty:l.h*sc(),tz:l.z,yaw:c.yaw+0.55,pitch:0.98,dist:l.i===7?1.3:0.85},t:0,dur:1.9}}
$("cx").onclick=()=>select(-1);
$("cnext").onclick=()=>{stopTour();select((S.sel+1)%LM.length,true)};$("cprev").onclick=()=>{stopTour();select((S.sel-1+LM.length)%LM.length,true)};
const modeNames=["bp","topo","nat"];
function setMode(m){S.mode=m;document.querySelectorAll("#modes button").forEach(b=>b.classList.toggle("on",+b.dataset.m===m));applyBody()}
function setNight(on){S.night=on?1:0;$("night").classList.toggle("on",on);applyBody()}
const BODY_FLAGS=["embed","clean","site"].filter(c=>document.body.classList.contains(c)).join(" ");
function applyBody(){document.body.className=(S.night?"night":modeNames[S.mode])+(BODY_FLAGS?" "+BODY_FLAGS:"");profKey=""}
document.querySelectorAll("#modes button").forEach(b=>b.onclick=()=>setMode(+b.dataset.m));
$("night").onclick=()=>setNight(!S.night);$("tour").onclick=()=>S.tour?stopTour():startTour();
function startTour(){S.tour=true;S.tourT=0;$("tour").classList.add("on");$("tour").textContent="■ Stop";select((S.sel+1)%LM.length,true)}
function stopTour(){if(!S.tour)return;S.tour=false;$("tour").classList.remove("on");$("tour").textContent="▶ Tour"}
$("ex").oninput=e=>{S.exag=+e.target.value;$("vex").textContent=S.exag+"×"};
$("ci").oninput=e=>{S.ci=+e.target.value;$("cil").textContent=S.ci+" ft"};
addEventListener("keydown",e=>{if(e.target.tagName==="INPUT")return;const k=e.key.toLowerCase();if(k==="1")setMode(0);if(k==="2")setMode(1);if(k==="3")setMode(2);if(k==="n")setNight(!S.night);if(k==="t")$("tour").click();if(k==="escape")select(-1);
  if(S.sel>=0||!HASNAV()){if(k==="arrowright")$("cnext").click();if(k==="arrowleft")$("cprev").click()}});
(function(){if(/embed|site/.test(document.body.className))return;const box=$("plates");for(let i=1;i<=4;i++){const im=new Image();im.onload=()=>{box.style.display="flex";box.appendChild(im)};im.onclick=()=>{const lb=$("lightbox");lb.querySelector("img").src=im.src;lb.style.display="grid"};im.src=`plate-${i}.png`}
  $("lightbox").onclick=()=>$("lightbox").style.display="none"})();

/* ---------- Pointer ---------- */
const ptrs=new Map();let drag=null,moved=0,pinch=0;
const HASNAV=()=>typeof NAV!=="undefined"; // nav.js (when present) takes over pointer, wheel and key movement
cv.addEventListener("contextmenu",e=>e.preventDefault());
cv.addEventListener("pointerdown",e=>{if(HASNAV())return;cv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,[e.clientX,e.clientY]);moved=0;S.anim=null;S.idle=0;stopTour();
  drag={x:e.clientX,y:e.clientY,pan:e.button===2||e.shiftKey};if(ptrs.size===2){const [a,b]=[...ptrs.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1])}});
cv.addEventListener("pointermove",e=>{if(HASNAV())return;S.idle=0;if(ptrs.has(e.pointerId))ptrs.set(e.pointerId,[e.clientX,e.clientY]);
  if(ptrs.size===2){const [a,b]=[...ptrs.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)S.cam.dist=clamp(S.cam.dist*pinch/d,(typeof POE!=="undefined"&&POE.on?0.09:0.25),5);pinch=d;return}
  if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);const c=S.cam;
    if(drag.pan){const k=c.dist*0.0016,cy=Math.cos(c.yaw),sy=Math.sin(c.yaw);c.tx=clamp(c.tx-dx*cy*k-dy*sy*k,-E,E);c.tz=clamp(c.tz+dx*sy*k-dy*cy*k,-E,E)}
    else{c.yaw-=dx*0.005;c.pitch=clamp(c.pitch+dy*0.004,0.12,1.45)}}
  S.mouse=[e.clientX,e.clientY]});
const up=e=>{if(HASNAV())return;ptrs.delete(e.pointerId);if(ptrs.size<2)pinch=0;if(drag&&moved<5){const hit=ray(e.clientX,e.clientY);if(hit){let best=-1,bd=0.05;LM.forEach(l=>{const d=Math.hypot(l.x-hit[0],l.z-hit[2]);if(d<bd){bd=d;best=l.i}});if(best>=0)select(best,true)}}drag=ptrs.size?drag:null};
cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);cv.addEventListener("pointerleave",()=>{if(!HASNAV())S.mouse=null});
cv.addEventListener("wheel",e=>{if(HASNAV())return;e.preventDefault();S.anim=null;S.idle=0;stopTour();S.cam.dist=clamp(S.cam.dist*Math.exp(e.deltaY*0.0012),(typeof POE!=="undefined"&&POE.on?0.09:0.25),5)},{passive:false});

/* ---------- Kites & the Zilker Eagle on its real track ---------- */
seed=3;const KITES=Array.from({length:7},(_,i)=>({x:LAWN[0]-0.12+rnd()*0.22,z:LAWN[1]-0.06+rnd()*0.12,h:0.07+rnd()*0.07,ph:rnd()*6,c:["#ff5a5f","#ffd23f","#3bceac","#7b6cf6","#ff8c42","#ee4266","#0ead69"][i]}));
const TRACK=(()=>{const segs=F.mini.map(s=>s.slice());if(!segs.length)return [];let c=segs.shift();
  while(segs.length){const e=c[c.length-1],s0=c[0];let bi=-1,bd=0.02,rev=false,front=false;
    segs.forEach((s,i)=>{const t=[[s[0],e,false,false],[s[s.length-1],e,true,false],[s[s.length-1],s0,false,true],[s[0],s0,true,true]];t.forEach(([p,q,r,f])=>{const d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(d<bd){bd=d;bi=i;rev=r;front=f}})});
    if(bi<0)break;let s=segs.splice(bi,1)[0];if(rev)s=s.reverse();c=front?s.concat(c):c.concat(s)}
  return c})();
const TRL=(()=>{let L=[0];for(let i=1;i<TRACK.length;i++)L.push(L[i-1]+Math.hypot(TRACK[i][0]-TRACK[i-1][0],TRACK[i][1]-TRACK[i-1][1]));return L})();
const LOOP=TRACK.length>2&&Math.hypot(TRACK[0][0]-TRACK[TRACK.length-1][0],TRACK[0][1]-TRACK[TRACK.length-1][1])<0.01;
function trainAt(u){const tot=TRL[TRL.length-1];if(LOOP)u=((u%tot)+tot)%tot;else{u=((u%(2*tot))+2*tot)%(2*tot);if(u>tot)u=2*tot-u}
  let i=1;while(i<TRL.length-1&&TRL[i]<u)i++;const t=(u-TRL[i-1])/((TRL[i]-TRL[i-1])||1);const a=TRACK[i-1],b=TRACK[i];return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]}
function drawOverlay(t){g2.setTransform(dpr,0,0,dpr,0,0);g2.clearRect(0,0,W,Hh);if(S.reveal<1.6)return;const s=sc();const bp=S.mode===0||S.night;
  if(TRACK.length>1){const u=t*0.025;const cars=[];for(let k=0;k<5;k++){const p=trainAt(u-k*0.007),q=trainAt(u-k*0.007+0.003);const A=project([p[0],ground(p[0],p[1])*s+0.002,p[1]]),B=project([q[0],ground(q[0],q[1])*s+0.002,q[1]]);if(A&&B)cars.push([A,B,k])}
    cars.reverse().forEach(([A,B,k])=>{const ang=Math.atan2(B[1]-A[1],B[0]-A[0]),sz=projScale*0.0055/A[2];g2.save();g2.translate(A[0],A[1]);g2.rotate(ang);
      g2.fillStyle=k===0?(bp?"#ffb35c":"#c0392b"):(bp?"#cfe6ff":["#2e86de","#f6b93b","#38ada9","#e55039"][k%4]);g2.strokeStyle="rgba(0,0,0,.35)";g2.lineWidth=1;g2.beginPath();g2.roundRect(-sz,-sz*0.45,sz*1.8,sz*0.9,sz*0.25);g2.fill();g2.stroke();g2.restore();
      if(k===0&&S.night){const gr=g2.createRadialGradient(B[0],B[1],0,B[0],B[1],sz*2.2);gr.addColorStop(0,"rgba(255,230,160,.8)");gr.addColorStop(1,"rgba(255,230,160,0)");g2.fillStyle=gr;g2.beginPath();g2.arc(B[0],B[1],sz*2.2,0,7);g2.fill()}})}
  if(S.nightT<0.99)KITES.forEach(k=>{const gx=k.x,gz=k.z,gy=ground(gx,gz)*s;const kx=gx+0.04+Math.sin(t*0.4+k.ph)*0.01,kz=gz-0.03+Math.cos(t*0.3+k.ph)*0.008,ky=gy+k.h+Math.sin(t*0.9+k.ph)*0.006;
    const A=project([gx,gy,gz]),Kp=project([kx,ky,kz]);if(!A||!Kp)return;const sz=projScale*0.007/Kp[2];g2.globalAlpha=1-S.nightT;
    g2.strokeStyle=bp?"rgba(220,240,255,.55)":"rgba(40,30,20,.45)";g2.lineWidth=0.8;g2.beginPath();g2.moveTo(A[0],A[1]);g2.quadraticCurveTo((A[0]+Kp[0])/2+sz*2,(A[1]+Kp[1])/2+sz*4,Kp[0],Kp[1]+sz);g2.stroke();
    g2.save();g2.translate(Kp[0],Kp[1]);g2.rotate(Math.sin(t*1.3+k.ph)*0.25);g2.beginPath();g2.moveTo(0,-sz*1.3);g2.lineTo(sz*0.9,0);g2.lineTo(0,sz*1.2);g2.lineTo(-sz*0.9,0);g2.closePath();
    if(bp){g2.strokeStyle="#e8f4ff";g2.lineWidth=1.2;g2.stroke();g2.beginPath();g2.moveTo(0,-sz*1.3);g2.lineTo(0,sz*1.2);g2.moveTo(-sz*.9,0);g2.lineTo(sz*.9,0);g2.stroke()}else{g2.fillStyle=k.c;g2.fill();g2.strokeStyle="rgba(0,0,0,.25)";g2.stroke()}
    g2.strokeStyle=bp?"#e8f4ff":k.c;g2.lineWidth=1;g2.beginPath();g2.moveTo(0,sz*1.2);for(let j=1;j<6;j++)g2.lineTo(Math.sin(t*3+j+k.ph)*sz*0.35,sz*1.2+j*sz*0.55);g2.stroke();g2.restore();g2.globalAlpha=1})}
let profKey="";
function drawProfile(zline,xmark){const w=prof.width,h=prof.height;pg.setTransform(1,0,0,1,0,0);pg.clearRect(0,0,w,h);const css=getComputedStyle(document.body);const ink=css.getPropertyValue("--ink").trim()||"#dcecff",acc=css.getPropertyValue("--accent").trim();
  const n=240,pts=[],wet=[];for(let i=0;i<=n;i++){const x=-E+2*E*i/n;pts.push(hAt(x,zline)??0);wet.push(isWater(x,zline))}const top=66;
  const Y=v=>h-6*dpr-(Math.max(v,-2)+2)/(top+2)*(h-18*dpr),X=i=>i/n*w;
  pg.fillStyle=ink;pg.globalAlpha=.12;pg.beginPath();pg.moveTo(0,h);pts.forEach((v,i)=>pg.lineTo(X(i),Y(v)));pg.lineTo(w,h);pg.fill();
  pg.globalAlpha=.5;pg.fillStyle="#3aa0ff";pts.forEach((v,i)=>{if(wet[i])pg.fillRect(X(i),Y(v)-2*dpr,w/n+1,4*dpr)});
  pg.globalAlpha=.9;pg.strokeStyle=ink;pg.lineWidth=1.2*dpr;pg.beginPath();pts.forEach((v,i)=>i?pg.lineTo(X(i),Y(v)):pg.moveTo(X(i),Y(v)));pg.stroke();
  pg.globalAlpha=.7;pg.font=`${13*dpr}px Jost,sans-serif`;pg.globalAlpha=.9;pg.fillStyle=ink;pg.fillText("West to east here",2*dpr,14*dpr);pg.textAlign="right";pg.fillText(`${toFt(top)} ft`,w-2*dpr,14*dpr);pg.textAlign="left";
  if(xmark!=null){const i=(xmark+E)/(2*E)*n;pg.globalAlpha=1;pg.strokeStyle=acc;pg.lineWidth=1.5*dpr;pg.beginPath();pg.moveTo(X(i),12*dpr);pg.lineTo(X(i),h);pg.stroke();pg.fillStyle=acc;pg.beginPath();pg.arc(X(i),Y(pts[Math.round(clamp(i,0,n))]),3*dpr,0,7);pg.fill()}pg.globalAlpha=1}

/* ---------- Frame ---------- */
let last=performance.now();
function frame(now){const dt=Math.min(0.05,(now-last)/1000);last=now;const t=(now-S.t0)/1000;
  S.reveal=Math.min(2.2,S.reveal+dt*(S.reveal<0.05?0.4:0.85));S.nightT+=(S.night-S.nightT)*Math.min(1,dt*2.2);
  const c=S.cam;
  if(S.anim){const a=S.anim;a.t+=dt/a.dur;const e=a.t>=1?1:(a.t<.5?4*a.t**3:1-Math.pow(-2*a.t+2,3)/2);for(const key in a.to)c[key]=a.from[key]+(a.to[key]-a.from[key])*e;if(a.t>=1)S.anim=null}
  S.idle+=dt;if(!S.anim&&!drag&&S.idle>7&&!(typeof POE!=="undefined"&&POE.on))c.yaw+=dt*0.035;
  if(S.tour){S.tourT+=dt;if(S.tourT>8){S.tourT=0;select((S.sel+1)%LM.length,true)}if(!S.anim)c.yaw+=dt*0.05}
  if(t<4&&!S.anim&&S.idle<0.5&&c.dist>2.2){c.dist+=(2.15-c.dist)*dt*0.9;c.pitch+=(0.72-c.pitch)*dt*0.9}
  if(HASNAV())NAV.step(dt);else camUpdate();
  const s=sc(),bs=bsc();const sun=norm(S.night?[0.4,0.7,0.3]:[-0.55,0.62,0.35]);
  gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.depthMask(true);
  const common=P=>{gl.useProgram(P.p);const u=P.u;u.uVP&&gl.uniformMatrix4fv(u.uVP,false,VP);u.uS&&gl.uniform1f(u.uS,s);u.uB&&gl.uniform1f(u.uB,bs);u.uMode&&gl.uniform1f(u.uMode,S.mode);u.uNight&&gl.uniform1f(u.uNight,S.nightT);
    u.uTime&&gl.uniform1f(u.uTime,t);u.uReveal&&gl.uniform1f(u.uReveal,S.reveal);u.uCam&&gl.uniform3fv(u.uCam,eye);u.uSun&&gl.uniform3fv(u.uSun,sun);u.uE&&gl.uniform1f(u.uE,E);return u};
  let hit=null;if(S.mouse&&!drag)hit=ray(S.mouse[0],S.mouse[1]);S.cur=hit;
  let u=common(tProg);gl.uniform1i(u.uPaint,0);gl.uniform1i(u.uLines,1);gl.uniform1i(u.uMask,2);gl.uniform1f(u.uCI,S.ci);gl.uniform1f(u.uCurOn,hit?1:0);gl.uniform2f(u.uCur,hit?hit[0]:9,hit?hit[2]:9);
  gl.bindVertexArray(tVao);gl.drawElements(gl.TRIANGLES,tCount,gl.UNSIGNED_INT,0);
  u=common(bProg);gl.uniform1f(u.uLine,0);gl.bindVertexArray(bVao);gl.drawElements(gl.TRIANGLES,bCount,gl.UNSIGNED_INT,0);
  if(S.mode===0&&S.nightT<0.5){gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.uniform1f(u.uLine,1);gl.bindVertexArray(bLines);gl.drawElements(gl.LINES,blCount,gl.UNSIGNED_INT,0);gl.disable(gl.BLEND)}
  u=common(pProg);gl.uniform1f(u.uPx,projScale*dpr);gl.uniform1f(u.uGlow,1);gl.bindVertexArray(trVao);gl.drawArrays(gl.POINTS,0,trCount);
  gl.enable(gl.BLEND);gl.depthMask(false);gl.blendFuncSeparate(gl.ONE,gl.ONE,gl.ONE,gl.ONE);
  u=common(lProg);gl.uniform1f(u.uPx,projScale*dpr);gl.uniform1f(u.uGlow,0.5+S.nightT*1.2);gl.uniform1f(u.uB,2.5);gl.bindVertexArray(ltVao);gl.drawArrays(gl.POINTS,0,ltCount);
  gl.depthMask(true);gl.disable(gl.BLEND);gl.bindVertexArray(null);
  const pinA=clamp((S.reveal-1.4)/0.6,0,1);LM.forEach(l=>{const p=project([l.x,l.h*s+0.012,l.z]);if(!p){l.el.style.opacity=0;return}
    const near=hit&&Math.hypot(hit[0]-l.x,hit[2]-l.z)<0.05;l.el.classList.toggle("near",!!near);
    l.el.style.transform=`translate(${p[0]-10}px,${p[1]-34}px)`;l.el.style.opacity=pinA*(p[2]>7?0.3:1);l.el.style.zIndex=Math.round(1000-p[2]*100)});
  $("cmp").setAttribute("transform",`rotate(${(c.yaw*180/Math.PI).toFixed(1)})`);
  const a=project([c.tx-0.25,c.ty,c.tz]),b=project([c.tx+0.25,c.ty,c.tz]);if(a&&b){const px=Math.hypot(b[0]-a[0],b[1]-a[1]);$("scl").textContent=`1 in ≈ ${Math.round(500/px*96)} m`}
  const probe=hit?[hit[0],hit[2]]:[c.tx,c.tz];const ph=hAt(probe[0],probe[1])??0;const wet=isWater(probe[0],probe[1]);
  $("rlat").textContent=latlon(probe[0],probe[1]);$("relev").innerHTML=`${toFt(ph)}<small>ft${wet?" · water":""}</small>`;
  const gxh=((hAt(probe[0]+0.004,probe[1])??ph)-(hAt(probe[0]-0.004,probe[1])??ph))/8,gzh=((hAt(probe[0],probe[1]+0.004)??ph)-(hAt(probe[0],probe[1]-0.004)??ph))/8;
  $("rslope").textContent=`${(Math.hypot(gxh,gzh)*100).toFixed(1)} %`;
  let nb=LM[0],nd=9;LM.forEach(l=>{const d=Math.hypot(l.x-probe[0],l.z-probe[1]);if(d<nd){nd=d;nb=l}});$("rnear").textContent=`${nb.n.replace("Zilker ","")} · ${Math.round(nd*1000)} m`;
  const key=probe[1].toFixed(3)+probe[0].toFixed(3);if(key!==profKey){profKey=key;drawProfile(probe[1],probe[0])}
  drawOverlay(t);$("hint").style.opacity=S.idle>3||t<6?1:0;
  requestAnimationFrame(frame)}

try{resize();build();makePins();camUpdate();requestAnimationFrame(t=>{last=t;$("load").classList.add("gone");frame(t)})}
catch(err){console.error(err);$("load").textContent="Could not start WebGL: "+err.message}
if(/embed|clean|site/.test(BODY_FLAGS))setMode(2); // website and embedded versions open in Terrain
if(/site/.test(BODY_FLAGS)){const ex=$("ex");ex.value=2;ex.oninput({target:ex})} // website page: closer to true scale (slider down to 1x)

/* ============================================================
   Find Daniel Poe: a seek-and-find game on the Zilker map.
   Daniel Poe (@danielpoephoto, @dannyp323) is drawn as an original,
   little photographer in his usual look (from his public Instagram): red
   flannel over a white tee, sandy tousled hair, short beard, big yellow camera.
   Red flannel AND yellow camera = him. The found card shows an original cartoon
   portrait (drawn here, not his photo) and links to his Instagram and site.
   Appended after app.js; uses its globals (S, project, ground, sc, g2 ...).
   ============================================================ */
const POE=(()=>{
const LS={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
if(!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){r=Math.min(+r||0,Math.abs(w)/2,Math.abs(h)/2);this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath()};
const CALM=matchMedia("(prefers-reduced-motion: reduce)").matches,COARSE=matchMedia("(pointer: coarse)").matches;
const css=`
#poeBtn.on{background:var(--accent,#c9a66b);color:#111}
#poeHud{position:fixed;top:18px;left:50%;transform:translateX(-50%);z-index:9;display:none;min-width:300px;max-width:min(560px,calc(100vw - 24px));padding:10px 14px 11px;border-radius:4px;
  background:rgba(8,18,32,.86);color:#eef3f8;font:12px/1.45 var(--mono,Menlo,monospace);box-shadow:0 12px 40px rgba(0,0,0,.35);border:1px solid rgba(255,214,90,.45);text-align:center}
#poeHud .row{display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:#ffd65a}
#poeHud .clue{font:italic 17px/1.3 var(--serif,Georgia,serif);margin:7px 0 8px;color:#fff;letter-spacing:0;text-transform:none}
#poeHud .btns{display:flex;gap:8px;justify-content:center}
#poeHud button{font:inherit;font-size:10px;letter-spacing:.12em;text-transform:uppercase;padding:5px 10px;border-radius:2px;border:1px solid rgba(255,255,255,.35);background:transparent;color:#fff;cursor:pointer}
#poeHud button:hover{border-color:#ffd65a;color:#ffd65a}
#poeHud button:focus-visible,#poeWin button:focus-visible,#navPad button:focus-visible,#navPlaces button:focus-visible{outline:2px solid #ffd65a;outline-offset:2px}
@media (pointer:coarse){#poeHud button{padding:10px 12px;min-height:40px}}
#poeHud .tip{font-size:10px;color:#9fb3c8;margin-top:6px}
#poeToast{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%) scale(.9);z-index:12;pointer-events:none;opacity:0;transition:opacity .2s,transform .2s;
  background:rgba(8,18,32,.9);color:#fff;padding:10px 16px;border-radius:3px;font:13px var(--mono,Menlo,monospace)}
#poeToast.show{opacity:1;transform:translate(-50%,-50%) scale(1)}
#poeFlash{position:fixed;inset:0;z-index:11;background:#fff;opacity:0;pointer-events:none;transition:opacity .5s}
#poeWin{position:fixed;inset:0;z-index:13;display:none;place-items:center;background:rgba(0,0,0,.45)}
#poeWin .pol{background:#fbfaf6;padding:14px 14px 16px;width:min(380px,calc(100vw - 32px));box-shadow:0 30px 80px rgba(0,0,0,.5);transform:rotate(-2deg);color:#1d1d1d;text-align:center;animation:poeIn .45s cubic-bezier(.2,.8,.2,1.2)}
@keyframes poeIn{from{transform:rotate(-12deg) scale(.6);opacity:0}to{transform:rotate(-2deg) scale(1);opacity:1}}
#poeWin canvas{position:static;inset:auto;width:100%;height:auto;aspect-ratio:3/2;display:block;background:#222}
#poeWin h3{font:500 26px/1.1 var(--serif,Georgia,serif);margin:12px 0 2px}
#poeWin .st{font:12px/1.5 var(--mono,Menlo,monospace);color:#555}
#poeWin .stars{font-size:22px;letter-spacing:4px;color:#e0a800;margin:4px 0}
#poeWin .who{display:flex;gap:12px;align-items:center;text-align:left;margin-top:10px;padding-top:10px;border-top:1px dashed #d6d0c2}
#poeWin canvas#poeFace{width:76px;height:76px;aspect-ratio:1;flex:none;background:none;border-radius:50%}
#poeWin .cred{font:11px/1.4 var(--mono,Menlo,monospace);color:#555}
#poeWin .links{display:flex;flex-direction:column;gap:3px;margin-top:4px}
#poeWin .links a{font:12px/1.35 var(--mono,Menlo,monospace);color:#9a1c22;text-decoration:none;border-bottom:1px solid transparent;width:max-content}
#poeWin .links a:hover,#poeWin .links a:focus-visible{border-bottom-color:#9a1c22;outline:none}
#poeWin .btns{display:flex;gap:8px;justify-content:center;margin-top:12px;flex-wrap:wrap}
#poeWin button{font:11px var(--mono,Menlo,monospace);letter-spacing:.1em;text-transform:uppercase;padding:8px 12px;border:1px solid #222;background:#fff;color:#111;border-radius:2px;cursor:pointer}
#poeWin button.pri{background:#111;color:#ffd65a}
html.poe-on #pins,html.poe-on #legend,html.poe-on #card,html.poe-on #hint{display:none!important}
@media (max-width:700px){#poeHud{top:8px;min-width:0;width:calc(100vw - 16px);padding:7px 10px}#poeHud .clue{font-size:15px;margin:4px 0 6px}#poeHud .tip{display:none}}
#poeArrow{position:fixed;z-index:9;pointer-events:none;width:0;height:0;opacity:0;transition:opacity .25s}
#poeArrow.show{opacity:1}#poeArrow i{position:absolute;left:-16px;top:-16px;width:32px;height:32px;border-radius:50%;background:rgba(255,236,160,.9);box-shadow:0 0 24px 8px rgba(255,236,160,.6)}
#poeArrow b{position:absolute;left:-7px;top:-30px;border:7px solid transparent;border-bottom:12px solid #ffd21f}
#poeCount{font-size:10px;color:#9fb3c8;margin-top:4px}`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
const el=(h)=>{const d=document.createElement("div");d.innerHTML=h.trim();return d.firstChild};
const btn=el(`<button class="tbtn" id="poeBtn" title="Find Daniel Poe (P)">📷 Find Poe</button>`);$("controls").insertBefore(btn,$("tour").nextSibling);
const hud=el(`<div id="poeHud"><div class="row"><span id="poeTag">Daily hunt</span><span id="poeTime">0:00</span></div><div class="clue" id="poeClue" role="status" aria-live="polite"></div>
  <div class="btns"><button id="poeFest" title="Fall music festival weekend: a packed lawn, stages, phone flashes and golf carts. Harder.">🎸 Music Fest</button><button id="poeHint">Another clue</button><button id="poeQuit">Give up</button></div><div class="tip">Red flannel <b>and</b> yellow camera = him. Drag to move, scroll to zoom, right-drag to turn. Watch for his flash.</div></div>`);
document.body.appendChild(hud);
const toast=el(`<div id="poeToast" role="status" aria-live="assertive"></div>`);document.body.appendChild(toast);
const flash=el(`<div id="poeFlash"></div>`);document.body.appendChild(flash);
const arrow=el(`<div id="poeArrow"><i></i><b></b></div>`);document.body.appendChild(arrow);
const win=el(`<div id="poeWin" role="dialog" aria-modal="true" aria-labelledby="poeH"><div class="pol"><canvas id="poeShot" width="480" height="320"></canvas><h3 id="poeH">Found him!</h3><div class="stars" id="poeStars"></div>
  <div class="st" id="poeStat"></div><div id="poeCount" class="st"></div><div class="who"><canvas id="poeFace" width="200" height="200" role="img" aria-label="Cartoon of Daniel Poe"></canvas><div><div class="cred" id="poeCred">Daniel Poe · photographer</div><div class="links"><a href="https://www.instagram.com/dannyp323/" target="_blank" rel="noopener">Instagram @dannyp323</a><a href="https://www.instagram.com/danielpoephoto/" target="_blank" rel="noopener">Portraits @danielpoephoto</a><a href="https://www.danielpoephoto.com/" target="_blank" rel="noopener">danielpoephoto.com</a></div></div></div>
  <div class="btns"><button class="pri" id="poeAgain">Play again</button><button id="poeShare">Share</button><button id="poeClose">Explore</button></div></div></div>`);
document.body.appendChild(win);

/* ---- where he hides ---- */
const off=(p,dx,dz)=>[p[0]+dx,p[1]+dz];
const SPOTS=[
 {n:"Barton Springs Pool",at:()=>off(LMP.pool,0.004,-0.006),pose:"float",clues:["He's chilling at 68 degrees, no towel needed.","Spring water, limestone bottom, three acres of it.","Floating in Barton Springs Pool."]},
 {n:"Lou Neff Point",at:()=>off(LMP.louneff,-0.012,0.01),clues:["He came for the skyline shot everyone wants.","Where the creek gives itself to the lake.","Lou Neff Point, east end of the park."]},
 {n:"The Zilker Eagle",at:t=>{const p=trainAt(t*0.025-2*0.007);return p},ride:1,clues:["He never stays put. Listen for the whistle.","His seat moves back and forth all day.","Riding the Zilker Eagle, third car."]},
 {n:"Kite over the Great Lawn",at:t=>kiteAt(2,t),kite:1,req:"day",clues:["Look up. Way up.","The wind is doing all the work.","Hanging from a kite over the Great Lawn."]},
 {n:"Under the Holiday Tree",at:()=>off(TREE_POS,0.006,0.004),req:"night",clues:["He only comes out after dark.","Stand under it, spin, look up.","Under the Holiday Tree, in Night mode."]},
 {n:"Hillside Theater stage",at:()=>off(LMP.theater,0.008,0.012),req:"bp",clues:["Blueprints show what eyes don't.","Summer nights, a blanket, and a stage.","On the Hillside Theater stage, in Blueprint view."]},
 {n:"Barton Creek bluff",at:()=>highNear(CREEK_PIN,0.05),req:"topo",clues:["Only the contour lines know where he is.","High on a bluff over the creek's bend.","Above Barton Creek, in Topo view."]},
 {n:"Zilker Botanical Garden",at:()=>off(LMP.garden,-0.01,0.012),clues:["Koi, bridges and a lot of patience.","Terraced gardens above the lake.","In the Zilker Botanical Garden."]},
 {n:"Umlauf Sculpture Garden",at:()=>off(LMP.umlauf,0.006,-0.004),statue:1,clues:["He's holding very, very still today.","Bronze and stone, and one of them blinks.","Posing as a statue in the Umlauf garden. No flash."]},
 {n:"Old Mill Spring",at:()=>off(LMP.oldmill,0.004,0.004),clues:["A sunken garden keeps a secret.","One of the four Barton Springs, behind stone walls.","Down in Old Mill Spring."]},
 {n:"Lady Bird Lake",at:t=>lakeAt(t),pose:"kayak",clues:["He brought a paddle.","The Colorado River, slowed down.","Kayaking on Lady Bird Lake."]},
 {n:"Nature & Science Center",at:()=>off(LMP.nature,0.012,0.006),clues:["Rescued owls make great models.","Near MoPac, where visitors dig for fossil casts.","At the Austin Nature & Science Center."]},
 {n:"The Great Lawn crowd",at:()=>off(LAWN,-0.03,0.02),crowd:1,clues:["Hide in plain sight: in a crowd.","Festival ground, wide open grass.","In the crowd on the Great Lawn."]},
 {n:"Eliza Spring",at:()=>off(LMP.eliza,0.004,-0.003),clues:["A salamander is his co-star.","A small spring behind the pool's bathhouse.","At Eliza Spring, by Barton Springs Pool."]},
 {n:"Rock wall above the lawn",at:()=>off(LMP.rockwall,0.004,0.006),clues:["He likes a little elevation.","Old stone walls frame the festival ground.","On the rock wall near the Great Lawn."]},
];
function dry(p){if(!isWater(p[0],p[1]))return p;for(let r=0.003;r<0.06;r+=0.003)for(let a=0;a<6.28;a+=0.4){const q=[p[0]+Math.cos(a)*r,p[1]+Math.sin(a)*r];if(hAt(q[0],q[1])!=null&&!isWater(q[0],q[1]))return q}return p}
function highNear(p,R){let b=p,bh=-1e9;for(let i=-12;i<=12;i++)for(let j=-12;j<=12;j++){const q=[p[0]+i*R/12,p[1]+j*R/12],h=hAt(q[0],q[1]);if(h!=null&&!isWater(q[0],q[1])&&h>bh){bh=h;b=q}}return b}
const RIDDLES=[["Seasons change their coats. This water never changes its mind.", "Born under stone and kept at sixty-eight. He drifts where nobody needs a heater.", "A red ring with no finger in it, over three acres of limestone floor."], ["Two waters shake hands, and the city watches the ceremony.", "A creek ends its sentence here, and the lake picks up the next line.", "Aim at sunrise and the towers pose back. The point he's on has a name."], ["Named for a bird, yet it never leaves the ground.", "It runs beside the creek, then thinks better of it and turns around.", "Listen for the little whistle. He has the window seat."], ["His tripod is the wind. Come while the sun is up.", "Tethered and aloft, he shoots the grass from the top down.", "Follow a string up from the widest grass. He hangs on the end of it."], ["Tall, dressed in bulbs, and pointless until the sun clocks out.", "A tower that sleeps all day. Wake it with darkness.", "Spin beneath it and look up. He's at the foot of the light."], ["Grass for seats, a hill for a balcony. Tonight's show runs only in white lines on blue.", "Summer songs cost nothing here. Study the plans, not the scenery.", "Center stage, and the whole house is a slope."], ["The ground draws rings around itself. Learn to read them.", "Where the lines crowd closest, the creek is far below.", "Above the water's chatter, on the edge the lines keep warning you about."], ["Earth climbs in steps, and fish glide under bowing crossings.", "A green staircase. Arches bow over water where orange fish loiter.", "Between the koi and the curve of a bridge, he waits for the light."], ["Everyone here stands still. One of them is pretending.", "Bronze doesn't blink and stone doesn't breathe. He does both, quietly.", "Among the cast and the carved, his camera keeps its flash to itself."], ["One of four siblings: the one that sank.", "Stone walls hold a garden below the ground.", "The quietest of the springs: sunken, walled and shaded."], ["A river on a leash, and he's walking it.", "Not quite a lake, not quite free. He sits low and paddles.", "The Colorado took a breath and stopped here. Look for the paddle."], ["Second chances for wings, second copies of bones.", "Round eyes that were rescued, and a pit where you dig for casts.", "Where the owls live on purpose, close to the road that never stops humming."], ["Hide a needle in a haystack, then make the hay wear sneakers.", "The widest grass draws the most feet. He's one of them.", "A red flannel in a sea of shirts, where the festivals stand."], ["The big pool's quiet neighbor keeps a tenant almost nobody sees.", "Behind the bathhouse, a small spring with an endangered resident.", "Find the salamander's address. He's at the door."], ["Old stones stacked in a line. He's on the fence about the lawn.", "No mortar jokes, please. He sits where rock frames the grass.", "A wall built long ago makes a fine bench beside the festival ground."]];SPOTS.forEach((s,i)=>s.clues=RIDDLES[i]);
const FIRST_RIDDLE=393,NEXT_RIDDLE=90; /* no clues or hints before 6:33 */
SPOTS.forEach(s=>{if(s.ride||s.kite||s.pose)return;const f=s.at;let c=null;s.at=t=>c||(c=dry(f(t)))});
function kiteAt(i,t){const k=KITES[i],gx=k.x,gz=k.z;return [gx+0.04+Math.sin(t*0.4+k.ph)*0.01,gz-0.03+Math.cos(t*0.3+k.ph)*0.008]}
function kiteY(i,t){const k=KITES[i];return ground(k.x,k.z)*sc()+k.h+Math.sin(t*0.9+k.ph)*0.006}
const LAKE0=(()=>{for(let r=0;r<0.4;r+=0.01){const p=[LAKE_PIN[0]+r*0.3,LAKE_PIN[1]+r*0.2];if(isWater(p[0],p[1]))return p}return LAKE_PIN})();
function lakeAt(t){const a=Math.sin(t*0.05)*0.06;const p=[LAKE0[0]+a,LAKE0[1]+a*0.55];return isWater(p[0],p[1])?p:LAKE0}
const reqOK=r=>!r||(r==="night"?S.night:r==="day"?!S.night:r==="topo"?S.mode===1&&!S.night:r==="bp"?S.mode===0&&!S.night:true);

/* ---- the crowd ---- */
let crowd=[];
const SHIRTS=["#e74c3c","#3498db","#9b59b6","#e67e22","#ecf0f1","#2c3e50","#f1c40f","#16a085","#c0392b","#27ae60","#1abc9c","#d35400"];
function makeCrowd(spot,seedN){let sd=seedN;const r=()=>{sd=(sd*16807)%2147483647;return (sd-1)/2147483646};crowd=[];
  const hubs=[LAWN,LMP.pool,LMP.garden,LMP.louneff,LMP.theater,TREE_POS,LMP.umlauf,LMP.nature,LMP.oldmill,LMP.eliza,LMP.rockwall];
  const add=(cx,cz,n,rad)=>{for(let i=0;i<n;i++){for(let k=0;k<8;k++){const x=cx+(r()-0.5)*rad*2,z=cz+(r()-0.5)*rad*2;if(hAt(x,z)==null||isWater(x,z))continue;
    const q=r(),fe=G.fest,herring=q<(fe?0.16:0.14),shooter=q>=(fe?0.16:0.14)&&q<(fe?0.3:0.24),dog=!fe&&q>0.93;crowd.push({x,z,dog,shirt:herring?"#b5262b":SHIRTS[Math.floor(r()*SHIRTS.length)],cam:shooter,bag:!herring&&!shooter&&r()<0.2,hat:r()<0.4,ph:r()*6,walk:r()<0.45});break}}};
  hubs.forEach(h=>add(h[0],h[1],28,0.06));add(LAWN[0],LAWN[1],150,0.12);
  for(let g=0;g<14;g++){const h=hubs[Math.floor(r()*hubs.length)];add(h[0]+(r()-0.5)*0.2,h[1]+(r()-0.5)*0.2,7,0.008)} /* little groups */
  if(G.fest){festPeople(r,add);makeCarts(r)}
  const p=spot.at(0);if(!spot.ride&&!spot.kite&&!spot.cart)add(p[0],p[1],spot.crowd?40:14,0.025)}

/* ---- drawing ---- */
/* sprite cache: a crowd figure is drawn once per look and size, then stamped */
const SPR=new Map();let sprN=0;
function figureCached(x,y,sz,o){const b=Math.pow(1.18,Math.round(Math.log(Math.max(1,sz))/Math.log(1.18))),key=o.shirt+(o.hat?1:0)+(o.cam?1:0)+(o.bag?1:0)+(o.badge?1:0)+"|"+b;let e=SPR.get(key);
  if(!e){if(sprN>4000){SPR.clear();sprN=0}const k=dpr,w=Math.ceil(b*2.6),h=Math.ceil(b*3.4),c=document.createElement("canvas");c.width=Math.ceil(w*k);c.height=Math.ceil(h*k);const g=c.getContext("2d");g.setTransform(k,0,0,k,0,0);
    figure0(w/2,h-b*0.8,b,Object.assign({},o,{walk:false,alpha:1}),g);e={c,w,h,ox:w/2,oy:h-b*0.8};SPR.set(key,e);sprN++}
  const s=sz/b;g2.globalAlpha=o.alpha??1;g2.drawImage(e.c,x-e.ox*s,y-e.oy*s,e.w*s,e.h*s);g2.globalAlpha=1}
function figure(x,y,sz,o){if(!o.pose&&!o.vest&&!o.glint&&(sz<5||!o.walk))return figureCached(x,y,sz,o);return figure0(x,y,sz,o)}
function figure0(x,y,sz,o,ctx){/* o: shirt, cam, bag, hat, alpha, pose */
  const g=ctx||g2;g.save();g.translate(x,y);g.globalAlpha=o.alpha??1;const u=sz;
  if(o.pose==="float"){g.fillStyle="#ff6b6b";g.beginPath();g.ellipse(0,u*0.2,u*1.5,u*0.55,0,0,7);g.fill();g.fillStyle="rgba(255,255,255,.7)";g.beginPath();g.ellipse(0,u*0.2,u*0.7,u*0.22,0,0,7);g.fill()}
  if(o.pose==="kayak"){g.fillStyle="#f39c12";g.beginPath();g.ellipse(0,u*0.25,u*2.4,u*0.45,0,0,7);g.fill();g.strokeStyle="#333";g.lineWidth=Math.max(1,u*0.18);g.beginPath();g.moveTo(-u*1.6,-u*0.9);g.lineTo(u*1.6,u*0.8);g.stroke()}
  const sit=o.pose==="float"||o.pose==="kayak"||o.pose==="seat";
  if(!sit){g.strokeStyle="#2b2b2b";g.lineWidth=Math.max(1,u*0.32);g.lineCap="round";const sw=o.walk?Math.sin(o.t*6+o.ph)*u*0.25:0;
    g.beginPath();g.moveTo(-u*0.22,-u*0.2);g.lineTo(-u*0.28-sw,u*0.75);g.moveTo(u*0.22,-u*0.2);g.lineTo(u*0.28+sw,u*0.75);g.stroke()}
  const by=sit?-u*0.4:-u*1.05;
  g.fillStyle=o.shirt;g.beginPath();g.roundRect(-u*0.5,by,u*1.0,u*1.05,u*0.25);g.fill();
  if(o.vest){g.fillStyle="#b5262b";g.fillRect(-u*0.52,by+u*0.05,u*0.3,u*0.98);g.fillRect(u*0.22,by+u*0.05,u*0.3,u*0.98);if(u>=4){g.fillStyle="rgba(30,8,10,.55)";for(let k=0;k<3;k++){g.fillRect(-u*0.52,by+u*(0.2+k*0.3),u*0.3,u*0.07);g.fillRect(u*0.22,by+u*(0.2+k*0.3),u*0.3,u*0.07)}g.fillRect(-u*0.4,by+u*0.05,u*0.06,u*0.98);g.fillRect(u*0.34,by+u*0.05,u*0.06,u*0.98)}}
  g.fillStyle="#d9b38c";g.beginPath();g.arc(0,by-u*0.38,u*0.36,0,7);g.fill();
  if(o.vest){g.fillStyle="#9c7444";g.beginPath();g.arc(0,by-u*0.24,u*0.3,0.15*Math.PI,0.85*Math.PI);g.fill();g.fillStyle="#cda56a";g.beginPath();g.arc(-u*0.18,by-u*0.68,u*0.2,0,7);g.arc(u*0.04,by-u*0.76,u*0.22,0,7);g.arc(u*0.24,by-u*0.64,u*0.18,0,7);g.fill()}
  else if(o.hat){g.fillStyle="#555";g.fillRect(-u*0.38,by-u*0.78,u*0.76,u*0.3);g.fillRect(-u*0.5,by-u*0.52,u*0.85,u*0.12)}
  if(o.badge){g.strokeStyle="#c0392b";g.lineWidth=Math.max(0.6,u*0.07);g.beginPath();g.moveTo(-u*0.2,by+u*0.05);g.lineTo(0,by+u*0.45);g.lineTo(u*0.2,by+u*0.05);g.stroke();g.fillStyle="#fff";g.fillRect(-u*0.17,by+u*0.42,u*0.34,u*0.26);g.fillStyle="#c0392b";g.fillRect(-u*0.17,by+u*0.42,u*0.34,u*0.08)}
  if(o.bag){g.fillStyle="#f5c542";g.fillRect(u*0.45,by+u*0.4,u*0.45,u*0.45)}
  if(o.cam){g.fillStyle="#ffd21f";g.strokeStyle="#111";g.lineWidth=Math.max(0.8,u*0.1);g.beginPath();g.roundRect(-u*0.55,by+u*0.2,u*1.1,u*0.62,u*0.12);g.fill();g.stroke();
    g.fillStyle="#111";g.beginPath();g.arc(0,by+u*0.51,u*0.22,0,7);g.fill();if(o.glint){g.fillStyle="#7df9ff";g.beginPath();g.arc(u*0.07,by+u*0.45,Math.max(0.8,u*0.08),0,7);g.fill()}}
  g.restore()}
function hidden(p3){const e=eye,n=14;for(let i=2;i<n-2;i++){const k=i/n,x=e[0]+(p3[0]-e[0])*k,y=e[1]+(p3[1]-e[1])*k,z=e[2]+(p3[2]-e[2])*k;const h=hAt(x,z);if(h!=null&&h*sc()>y+0.006)return true}return false}
const G={on:false,spot:null,t0:0,clue:0,miss:0,found:false,daily:true,scr:null,flashT:-9,shotPending:false,best:+LS.get("poeBest")||0};
/* ---- Music Fest mode (generic festival; no event names or logos): packed lawn, two stages, phone flashes, golf carts ---- */
function festWeekend(d){d=d||new Date();if(d.getMonth()!==9)return false;let f=1;while(new Date(d.getFullYear(),9,f).getDay()!==5)f++;const x=d.getDate();return (x>=f&&x<=f+2)||(x>=f+7&&x<=f+9)}
const FEST={route:[],len:0,stops:[],carts:[],stages:[],lastT:null};
(function(){const c=LAWN,rx=0.1,rz=0.06,N=96;for(let i=0;i<=N;i++){const a=i/N*6.2832;let p=[c[0]+Math.cos(a)*rx,c[1]+Math.sin(a)*rz];p=dry(p);FEST.route.push(p)}
  let L=[0];for(let i=1;i<FEST.route.length;i++)L.push(L[i-1]+Math.hypot(FEST.route[i][0]-FEST.route[i-1][0],FEST.route[i][1]-FEST.route[i-1][1]));FEST.L=L;FEST.len=L[L.length-1];
  FEST.stops=[["the main stage",0],["the food court",0.25],["the second stage",0.5],["the front gate",0.75]].map(([n,f])=>({n,u:f*FEST.len,p:routeAt(f*FEST.len)}));
  FEST.stages=[{c:[c[0]+rx*0.7,c[1]],w:0.05,d:0.014,h:0.02,big:1},{c:[c[0]-rx*0.72,c[1]],w:0.036,d:0.012,h:0.016}];})();
function routeAt(u){const L=FEST.L,R=FEST.route,tot=FEST.len;u=((u%tot)+tot)%tot;let i=1;while(i<L.length-1&&L[i]<u)i++;const k=(u-L[i-1])/((L[i]-L[i-1])||1);return [R[i-1][0]+(R[i][0]-R[i-1][0])*k,R[i-1][1]+(R[i][1]-R[i-1][1])*k]}
function makeCarts(r){FEST.carts=[];const n=8,poeI=Math.floor(r()*n);
  for(let i=0;i<n;i++){const poe=i===poeI,dir=r()<0.5?1:-1;
    const drv=poe?{poe:1}:(()=>{const q=r();return {shirt:q<0.45?"#b5262b":q<0.7?"#f1c40f":"#e8e1d4",hat:r()<0.7,cam:q>=0.7&&r()<0.6}})();
    const pass=[];const k=Math.floor(r()*3);for(let j=0;j<k;j++)pass.push({shirt:SHIRTS[Math.floor(r()*SHIRTS.length)],hat:r()<0.4,cam:!poe&&r()<0.3});
    FEST.carts.push({u:r()*FEST.len,dir,v:0.006+r()*0.004,poe,drv,pass,stop:-1,wait:0,next:null})}
  FEST.lastT=null}
function cartAt(c){return routeAt(c.u)}
function festPeople(r,add){const k=COARSE?0.6:1;add(LAWN[0],LAWN[1],1100*k|0,0.095);FEST.stages.forEach(s=>add(s.c[0]-Math.sign(s.c[0]-LAWN[0])*0.03,s.c[1],(s.big?420:260)*k|0,0.028));FEST.stops.forEach(s=>add(s.p[0],s.p[1],30,0.012));
  {const TC=["#ff5a5f","#ffd23f","#3bceac","#7b6cf6","#ff8c42","#ee4266","#ffffff"];const lawnF=crowd.filter(c=>Math.hypot((c.x-LAWN[0])/0.1,(c.z-LAWN[1])/0.06)<0.8);for(let i=0;i<34&&lawnF.length;i++){const c=lawnF[Math.floor(r()*lawnF.length)];c.totem={c:TC[Math.floor(r()*TC.length)],k:Math.floor(r()*3)}}}
  crowd=crowd.filter(c=>{const e=Math.hypot((c.x-LAWN[0])/0.1,(c.z-LAWN[1])/0.06);if(e<0.86||e>1.14)return true;return FEST.stops.some(s=>Math.hypot(c.x-s.p[0],c.z-s.p[1])<0.014)&&e<0.95||e>1.1})}
function festStep(t){if(FEST.lastT==null){FEST.lastT=t;return}const dt=Math.min(0.1,t-FEST.lastT);FEST.lastT=t;
  FEST.carts.forEach(c=>{if(c.wait>0){c.wait-=dt;if(c.wait<=0){c.stop=-1}return}
    const before=c.u;c.u+=c.dir*c.v*dt;
    FEST.stops.forEach((s,i)=>{if(i===c.lastStop)return;let d=Math.abs(c.u-s.u)%FEST.len;d=Math.min(d,FEST.len-d);if(d<0.003){c.lastStop=i;c.stop=i;c.wait=3.2+Math.random()*1.5;exchange(c,s,t)}})})}
function exchange(c,s,t){const p=cartAt(c);
  c.pass.forEach(q=>{const a=Math.random()*6.28;crowd.push({x:p[0],z:p[1],shirt:q.shirt,hat:q.hat,cam:q.cam,ph:Math.random()*6,walk:true,leave:{t0:t,dx:Math.cos(a)*0.012,dz:Math.sin(a)*0.012}})});
  c.pass=[];const want=1+Math.floor(Math.random()*3);
  const near=crowd.filter(q=>!q.dog&&!q.board&&!q.leave&&Math.hypot(q.x-p[0],q.z-p[1])<0.02).slice(0,want);
  near.forEach(q=>{q.board={cart:c,t0:t,fx:q.x,fz:q.z}})}
function posOf(c,t){if(c.board){const k=Math.min(1,(t-c.board.t0)/1.6),p=cartAt(c.board.cart);if(k>=1){const cc=c.board.cart;if(cc.pass.length<3&&!cc.poe||cc.pass.length<2)cc.pass.push({shirt:c.shirt,hat:c.hat,cam:c.cam});c.gone=1;return null}
    return [c.board.fx+(p[0]-c.board.fx)*k,c.board.fz+(p[1]-c.board.fz)*k]}
  if(c.leave){const k=Math.min(1,(t-c.leave.t0)/2.5);if(k>=1){c.x+=c.leave.dx;c.z+=c.leave.dz;c.leave=null;c.walk=false;return [c.x,c.z]}return [c.x+c.leave.dx*k,c.z+c.leave.dz*k]}
  return c.walk?[c.x+Math.sin(t*0.15+c.ph)*0.004,c.z+Math.cos(t*0.12+c.ph)*0.004]:[c.x,c.z]}
function P3(x,z,y){return project([x,ground(x,z)*sc()+(y||0),z])}
function poly(pts,fill,stroke){if(pts.some(p=>!p))return;const g=g2;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=1;g.stroke()}}
function drawStages(t){const dark=S.night,g=g2;
  FEST.stages.forEach((s,si)=>{const dx=Math.sign(s.c[0]-LAWN[0]);const fx=s.c[0]-dx*s.d/2,bx=s.c[0]+dx*s.d/2,z1=s.c[1]-s.w/2,z2=s.c[1]+s.w/2;const base=ground(s.c[0],s.c[1])*sc();
    const Q=(x,z,y)=>project([x,base+y,z]);
    poly([Q(fx,z1,0.002),Q(fx,z2,0.002),Q(bx,z2,0.002),Q(bx,z1,0.002)],dark?"#1a1d26":"#3b3f4a");
    poly([Q(bx,z1,0),Q(bx,z2,0),Q(bx,z2,s.h),Q(bx,z1,s.h)],dark?"#0d0f15":"#22252e","rgba(255,255,255,.25)");
    poly([Q(fx,z1,s.h),Q(fx,z2,s.h),Q(bx,z2,s.h),Q(bx,z1,s.h)],"#2a2d36","rgba(255,255,255,.35)");
    [z1,z2].forEach(z=>{const a=Q(fx,z,0),b=Q(fx,z,s.h);if(a&&b){g.strokeStyle="#9aa3b2";g.lineWidth=2;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}});
    const sm=s.w*0.32;[s.c[1]-s.w/2-sm*0.6,s.c[1]+s.w/2+sm*0.6].forEach((zc,k)=>{const hue=(t*40+k*120+si*60)%360;poly([Q(fx,zc-sm/2,s.h*0.35),Q(fx,zc+sm/2,s.h*0.35),Q(fx,zc+sm/2,s.h*0.95),Q(fx,zc-sm/2,s.h*0.95)],dark?"#0b0e1a":"#1b2030","#111");
      for(let i=0;i<7;i++){const z1b=zc-sm/2+(i+0.18)/7*sm,z2b=zc-sm/2+(i+0.82)/7*sm,lv=s.h*(0.38+(0.12+0.8*Math.abs(Math.sin(t*(2.6+si)+i*1.3+k*2)))*0.54);poly([Q(fx-dx*0.0002,z1b,s.h*0.38),Q(fx-dx*0.0002,z2b,s.h*0.38),Q(fx-dx*0.0002,z2b,lv),Q(fx-dx*0.0002,z1b,lv)],`hsl(${(hue+i*18)%360},85%,${dark?60:52}%)`)}});
    for(let j=0;j<6;j++){const ph=(t*0.3+j/6+si*0.37)%1,zn=s.c[1]+Math.sin(j*2.1+t*0.4)*s.w*0.45,q=Q(fx-dx*(0.004+ph*0.02),zn,s.h*(0.7+ph*2.2));if(!q)continue;const fs=Math.max(9,projScale*0.0055/q[2]);g.globalAlpha=(1-ph)*0.9;g.fillStyle=`hsl(${(j*55+si*90)%360},90%,${dark?70:45}%)`;g.font=`bold ${fs|0}px Georgia,serif`;g.fillText(j%2?"♫":"♪",q[0],q[1]);g.globalAlpha=1}
    if(dark){g.save();g.globalCompositeOperation="lighter";for(let k=0;k<6;k++){const zz=z1+(k+0.5)/6*s.w,top=Q(fx,zz,s.h),sw=Math.sin(t*1.3+k*1.7)*0.03,end=Q(fx-dx*0.045,zz+sw,0);if(!top||!end)continue;
      const hue=(k*60+t*50)%360,gr=g.createLinearGradient(top[0],top[1],end[0],end[1]);gr.addColorStop(0,`hsla(${hue},90%,65%,.55)`);gr.addColorStop(1,`hsla(${hue},90%,65%,0)`);g.fillStyle=gr;
      const wd=Math.max(4,Math.abs(end[0]-top[0])*0.25+6);g.beginPath();g.moveTo(top[0],top[1]);g.lineTo(end[0]-wd,end[1]);g.lineTo(end[0]+wd,end[1]);g.closePath();g.fill()}g.restore()}});
  /* fence + vendor tents */
  g.setLineDash([3,3]);g.strokeStyle=dark?"rgba(255,255,255,.35)":"rgba(30,30,30,.45)";g.lineWidth=1.2;g.beginPath();let first=true;
  for(let i=0;i<=64;i++){const a=i/64*6.2832,x=LAWN[0]+Math.cos(a)*0.13,z=LAWN[1]+Math.sin(a)*0.085,q=P3(x,z,0.001);if(!q){first=true;continue}first?g.moveTo(q[0],q[1]):g.lineTo(q[0],q[1]);first=false}g.stroke();g.setLineDash([]);
  const fc=FEST.stops[1].p;for(let i=0;i<9;i++){const x=fc[0]-0.03+i*0.0075,z=fc[1]+(LAWN[1]<fc[1]?0.008:-0.008);const a=P3(x-0.0028,z,0.0005),b=P3(x+0.0028,z,0.0005),c=P3(x,z,0.006);if(a&&b&&c)poly([a,b,c],i%2?"#f4f1ea":"#e85d4a","rgba(0,0,0,.3)")}}
function drawCart(c,t){const p=cartAt(c),ah=routeAt(c.u+c.dir*0.004);const P=[p[0],ground(p[0],p[1])*sc()+0.0015,p[1]],q=project(P),q2=P3(ah[0],ah[1],0.0015);if(!q||!q2){c.sx=null;return}
  const u=Math.max(0.9,projScale*0.0021/q[2]);if(hidden(P)){c.sx=null;return}const face=q2[0]>=q[0]?1:-1,g=g2;c.sx=q[0];c.sy=q[1];c.sz=u;
  g.save();g.translate(q[0],q[1]);g.scale(face,1);
  g.fillStyle="#222";[-1.3,1.2].forEach(x=>{g.beginPath();g.arc(x*u,-u*0.25,u*0.38,0,7);g.fill()});
  g.fillStyle=c.poe?"#f7f7f2":"#f3f3ef";g.strokeStyle="rgba(0,0,0,.45)";g.lineWidth=Math.max(0.8,u*0.1);g.beginPath();g.roundRect(-u*1.9,-u*1.05,u*3.8,u*0.85,u*0.25);g.fill();g.stroke();
  g.fillStyle="#cfd4da";g.fillRect(-u*1.85,-u*2.95,u*3.7,u*0.22);g.strokeStyle="#9aa";g.beginPath();g.moveTo(-u*1.7,-u*2.8);g.lineTo(-u*1.7,-u*1.0);g.moveTo(u*1.6,-u*2.8);g.lineTo(u*1.4,-u*1.0);g.stroke();
  g.restore();
  const seat=(dx,o)=>figure(q[0]+face*dx*u,q[1]-u*0.85,u*0.9,Object.assign({pose:"seat",t,ph:0},o));
  c.pass.forEach((ps,i)=>seat(-0.9-i*0.0,{shirt:ps.shirt,hat:ps.hat,cam:ps.cam}));
  if(c.pass.length>1)seat(-0.2,{shirt:c.pass[1].shirt,hat:c.pass[1].hat,cam:c.pass[1].cam});
  if(c.poe){const glint=(t%3)<0.25;seat(0.75,{shirt:"#e8e1d4",vest:1,cam:1,glint,badge:1});c.dsx=q[0]+face*0.75*u;c.dsy=q[1]-u*1.3}
  else seat(0.75,Object.assign({badge:1},c.drv))}

const CART_SPOT={n:"Festival golf cart",cart:1,at:()=>{const c=FEST.carts.find(c=>c.poe);return c?cartAt(c):LAWN},clues:["He works this festival every fall. Today his feet never touch the grass.", "Eight of them circle, stop and swap. Only one driver carries a lens.", "Watch the wheel, not the riders. The crew badge you want is on the one who steers."]};
function poePos(t){const s=G.spot,p=s.at(t);let y=ground(p[0],p[1])*sc()+0.0015;if(s.kite)y=kiteY(2,t)-0.004;if(s.ride)y+=0.003;if(s.cart)y+=0.0045;return [p[0],y,p[1]]}
function draw(t){G.lastT=t;try{drawHunt(t)}catch(e){console.warn("poe draw",e)}if(!G.vis)arrow.classList.remove("show");if(G.shotPending){G.shotPending=false;snap()}}
function drawHunt(t){if(!G.on||G.found&&!G.shotPending)return;G.fr=(G.fr||0)+1;const ck=eye.map(v=>v.toFixed(4)).join();G.camMoved=ck!==G.camKey;G.camKey=ck;const now=performance.now()/1000;
  const s=sc();
  if(G.fest){festStep(t);drawStages(t);crowd=crowd.filter(c=>!c.gone)}
  const DL=[];crowd.forEach(c=>{c.sx=null;const wp=posOf(c,t);if(!wp)return;const wx=wp[0],wz=wp[1];if(c.board||c.leave||c.gy==null||c.gs!==s){c.gy=ground(wx,wz)*s+0.0015;c.gs=s}const P=[wx,c.gy,wz];const q=project(P);
    if(!q||q[0]<-20||q[1]<-20||q[0]>W+20||q[1]>Hh+20)return;const sz=projScale*0.0021/q[2];if(sz<0.9)return;if(G.camMoved||c.hid==null||((G.fr+(c.ph*10|0))%6===0))c.hid=hidden(P);if(c.hid)return;c.sx=q[0];c.sy=q[1];c.sz=sz;DL.push([q[2],()=>{
    if(c.dog){const g=g2;g.fillStyle="#8b5a2b";g.beginPath();g.ellipse(q[0],q[1]-sz*0.35,sz*0.6,sz*0.28,0,0,7);g.fill();g.beginPath();g.arc(q[0]+sz*0.55,q[1]-sz*0.55,sz*0.22,0,7);g.fill();return}
    figure(q[0],q[1],sz,{shirt:c.shirt,bag:c.bag,hat:c.hat,cam:c.cam,walk:c.walk,ph:c.ph,t,alpha:S.night?0.75:1});
    if(c.totem){const g=g2,top=q[1]-sz*5.2,x0=q[0]+sz*0.55;g.strokeStyle=S.night?"#ccd":"#444";g.lineWidth=Math.max(0.8,sz*0.12);g.beginPath();g.moveTo(x0,q[1]-sz*0.9);g.lineTo(x0,top);g.stroke();g.fillStyle=c.totem.c;const w=Math.sin(t*3+c.ph)*sz*0.3;
      if(c.totem.k===0){g.beginPath();g.moveTo(x0,top);g.lineTo(x0+sz*1.6,top+sz*0.45+w);g.lineTo(x0,top+sz*0.9);g.closePath();g.fill()}else if(c.totem.k===1){g.beginPath();g.arc(x0,top-sz*0.4,sz*0.55,0,7);g.fill()}else{g.fillRect(x0-sz*0.7,top-sz*0.5+w*0.3,sz*1.4,sz*0.9)}}
    if(G.fest&&!CALM){if(Math.random()<0.0012)c.fl=t;if(t-(c.fl||-9)<0.2){const a=1-(t-c.fl)/0.2,rr=sz*3.2+3,gr=g2.createRadialGradient(q[0],q[1]-sz,0,q[0],q[1]-sz,rr);gr.addColorStop(0,`rgba(255,255,240,${0.85*a})`);gr.addColorStop(1,'rgba(255,255,240,0)');g2.fillStyle=gr;g2.beginPath();g2.arc(q[0],q[1]-sz,rr,0,7);g2.fill()}}}])});
  if(G.fest)FEST.carts.forEach(c=>{const p=cartAt(c),q=P3(p[0],p[1],0.0015);DL.push([q?q[2]:0,()=>drawCart(c,t)])});
  const flushDL=()=>DL.sort((a,b)=>b[0]-a[0]).forEach(d=>d[1]());
  const period=G.spot.statue?1e9:G.fest?14:8;if(G.nextFlash==null)G.nextFlash=t+period;if(!G.found&&t>=G.nextFlash){G.flashT=t;G.nextFlash=t+period}
  if(!reqOK(G.spot.req)){G.vis=false;flushDL();return}
  const P=poePos(t),q=project(P);if(!q){G.vis=false;flushDL();return}const sz=Math.max(0.9,projScale*0.0021/q[2]);G.sx=q[0];G.sy=q[1];G.sz=sz;
  if(hidden(P)&&!G.spot.kite){G.vis=false;flushDL();return}G.vis=true;
  const glint=(t%3)<0.25;if(G.spot.cart){flushDL();const pc=FEST.carts.find(c=>c.poe);if(!pc||pc.sx==null){G.vis=false;return}G.sx=pc.dsx;G.sy=pc.dsy+sz*0.6}else{const pose=G.spot.pose,sw=pose?0:Math.sin(t*0.6)*sz*0.15;DL.push([q[2],()=>figure(q[0]+sw,q[1],sz,{shirt:"#e8e1d4",vest:1,cam:1,glint,pose,walk:false,t,ph:0,alpha:S.night&&!pose?0.75:1})]);flushDL()}
  
  const on=q[0]>8&&q[1]>8&&q[0]<W-8&&q[1]<Hh-8;if(t-G.flashT<1.1&&!G.found&&!G.fest&&G.clue>=1&&(!on||sz<1.6)){const cx=W/2,cy=Hh/2;let dx=q[0]-cx,dy=q[1]-cy;if(q[2]<0){dx=-dx;dy=-dy}const k=Math.min((W/2-40)/Math.abs(dx||1),(Hh/2-60)/Math.abs(dy||1),on?1:1e9);
    const ax=on?q[0]:cx+dx*k,ay=on?q[1]-sz*2-26:cy+dy*k;arrow.style.transform=`translate(${ax}px,${ay}px) rotate(${on?180:Math.atan2(dy,dx)*180/Math.PI+90}deg)`;arrow.classList.add("show")}else arrow.classList.remove("show");
  if(t-G.flashT<0.35){const a=(CALM?0.45:1)*(1-(t-G.flashT)/0.35),r=sz*6+12;const gr=g2.createRadialGradient(q[0],q[1]-sz,0,q[0],q[1]-sz,r);gr.addColorStop(0,`rgba(255,255,240,${0.95*a})`);gr.addColorStop(1,"rgba(255,255,240,0)");g2.fillStyle=gr;g2.beginPath();g2.arc(q[0],q[1]-sz,r,0,7);g2.fill()}
}
function tick(){if(!G.on||G.found)return;const el=(performance.now()-G.t0)/1000;$("poeTime").textContent=fmt(el+G.miss*3+(G.blind||0));
  if(G.clue===0){const left=FIRST_RIDDLE-el;$("poeClue").textContent=left>0?`No clues yet. Keep looking. First riddle in ${fmt(left)}.`:""}
  for(let n=1;n<=3;n++)if(el>=FIRST_RIDDLE+(n-1)*NEXT_RIDDLE&&G.clue<n){nextClue(true);break}}
const fmt=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`;
function showClue(){const s=G.spot,off=G.clue<1||G.clue>=3;if(G.clue>=1)$("poeClue").textContent=`Riddle ${G.clue} of 3: “${s.clues[G.clue-1]}”`;else $("poeClue").textContent=`No clues yet. Keep looking. First riddle in ${fmt(FIRST_RIDDLE)}.`;$("poeHint").disabled=off;$("poeHint").style.opacity=off?.4:1;$("poeHint").textContent=G.clue>=1?"Next riddle":"Riddles at 6:33"}
function nextClue(auto){if(G.clue>=3)return;if(!auto&&G.clue<1)return;G.clue++;showClue();say("Riddle "+G.clue+" of 3")}
function say(m){toast.textContent=m;toast.classList.add("show");clearTimeout(say.t);say.t=setTimeout(()=>toast.classList.remove("show"),1100)}
function dayNum(){const d=new Date();return Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(2026,11,16))/864e5)}
function start(daily){clearTimeout(G.quitT);G.quitT=null;G.shotPending=false;G.flashT=-9;G.nextFlash=null;G.vis=false;G.lastMiss=0;G.blind=0;G.sx=G.sy=null;arrow.classList.remove("show");win.style.display="none";stopTour();select(-1);G.daily=daily;const n=dayNum();G.fest=G.festPick??festWeekend();festBtn.classList.toggle('on',G.fest);festBtn.textContent=G.fest?'🎸 Music Fest: on':'🎸 Music Fest';
  const idx=daily?((n*7+3)%SPOTS.length+SPOTS.length)%SPOTS.length:Math.floor(Math.random()*SPOTS.length);G.spot=G.fest?CART_SPOT:SPOTS[idx];
  makeCrowd(G.spot,daily?1000+n:Math.floor(Math.random()*1e6)+1);G.on=true;G.found=false;G.clue=0;G.miss=0;G.t0=performance.now();
  document.documentElement.classList.add("poe-on");hud.style.display="block";btn.classList.add("on");btn.textContent="■ Stop hunt";
  $("poeTag").textContent=(G.fest?"Music Fest · ":"")+(daily?`Daily hunt #${n+1}`:"Free play");showClue();
  const c=S.cam;S.anim={from:{...c},to:G.fest?{tx:LAWN[0],ty:ground(LAWN[0],LAWN[1])*sc(),tz:LAWN[1],yaw:c.yaw,pitch:0.8,dist:0.7}:{tx:0,ty:0.05,tz:0,yaw:c.yaw,pitch:0.85,dist:2.0},t:0,dur:1.2};say(G.fest?"Music Fest weekend! Find Daniel Poe in the crowd":"Find Daniel Poe!")}
function stop(){clearTimeout(G.quitT);G.quitT=null;G.on=false;arrow.classList.remove("show");document.documentElement.classList.remove("poe-on");hud.style.display="none";btn.classList.remove("on");btn.textContent="📷 Find Poe"}
function shutter(){try{const a=shutter.a||(shutter.a=new (window.AudioContext||window.webkitAudioContext)());a.resume&&a.resume();const n=a.createBuffer(1,a.sampleRate*0.12,a.sampleRate),d=n.getChannelData(0);
  for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3)*(i<d.length*0.3||i>d.length*0.55?1:0.2);const s=a.createBufferSource();s.buffer=n;s.connect(a.destination);s.start()}catch(e){}}
function found(){G.found=true;G.shotPending=true;S.anim=null;try{NAV.state.vel=[0,0];NAV.state.zoom=null}catch(e){}const secs=(performance.now()-G.t0)/1000+G.miss*3+(G.blind||0);G.secs=secs;
  const pts=Math.max(100,Math.round((1000-secs*1.6-G.clue*120-G.miss*40)*(G.fest?1.3:1)));G.pts=pts;const stars=pts>=(G.fest?1000:800)?3:pts>=(G.fest?600:450)?2:1;G.stars=stars;
  if(pts>G.best){G.best=pts;LS.set("poeBest",pts)}
  if(G.daily)LS.set("poeDaily"+dayNum(),pts);const fk="poeFinds"+dayNum();G.finds=(+LS.get(fk)||0)+1;LS.set(fk,G.finds);arrow.classList.remove("show");
  shutter();flash.style.transition="none";flash.style.opacity=CALM?0:0.95;requestAnimationFrame(()=>{flash.style.transition="opacity .6s";flash.style.opacity=0});
  G.shotPending=true;if(typeof gtag==="function")try{gtag("event","poe_found",{spot:G.spot.n,seconds:Math.round(secs)})}catch(e){}}
function drawFace(){const c=$("poeFace");if(!c||c.dataset.done)return;c.dataset.done=1;const x=c.getContext("2d"),R=100;x.save();
  x.beginPath();x.arc(R,R,R,0,7);x.clip();x.fillStyle="#f1e6cf";x.fillRect(0,0,200,200);
  /* shoulders: red flannel open over a white tee */
  x.fillStyle="#b5262b";x.beginPath();x.moveTo(10,200);x.quadraticCurveTo(22,150,70,140);x.lineTo(130,140);x.quadraticCurveTo(178,150,190,200);x.fill();
  x.save();x.clip();x.fillStyle="rgba(35,8,10,.5)";for(let i=0;i<8;i++){x.fillRect(0,146+i*14,200,4);x.fillRect(14+i*26,130,5,80)}x.fillStyle="rgba(255,255,255,.08)";for(let i=0;i<8;i++)x.fillRect(6+i*26,130,9,80);x.restore();
  x.fillStyle="#fbfbf8";x.beginPath();x.moveTo(74,141);x.lineTo(126,141);x.lineTo(116,200);x.lineTo(84,200);x.fill();
  x.strokeStyle="#7d1418";x.lineWidth=3;x.beginPath();x.moveTo(74,141);x.lineTo(88,200);x.moveTo(126,141);x.lineTo(112,200);x.stroke();
  /* camera strap */
  x.strokeStyle="#222";x.lineWidth=5;x.beginPath();x.moveTo(70,142);x.lineTo(124,200);x.stroke();
  /* neck and head */
  x.fillStyle="#e2b98f";x.fillRect(86,118,28,26);x.beginPath();x.ellipse(100,92,34,40,0,0,7);x.fill();
  x.beginPath();x.ellipse(66,96,6,9,0,0,7);x.ellipse(134,96,6,9,0,0,7);x.fill();
  /* short beard */
  x.fillStyle="#a37b4c";x.beginPath();x.moveTo(67,92);x.quadraticCurveTo(68,132,100,134);x.quadraticCurveTo(132,132,133,92);x.quadraticCurveTo(128,108,116,110);x.quadraticCurveTo(100,104,84,110);x.quadraticCurveTo(72,108,67,92);x.fill();
  x.fillStyle="#e2b98f";x.beginPath();x.ellipse(100,114,9,4,0,0,7);x.fill();x.strokeStyle="#7a4b36";x.lineWidth=2;x.beginPath();x.moveTo(93,115);x.quadraticCurveTo(100,119,107,115);x.stroke();
  /* eyes, brows, nose */
  x.fillStyle="#2a2018";x.beginPath();x.ellipse(87,90,3.4,4,0,0,7);x.ellipse(113,90,3.4,4,0,0,7);x.fill();
  x.strokeStyle="#8a6235";x.lineWidth=3.5;x.lineCap="round";x.beginPath();x.moveTo(79,80);x.quadraticCurveTo(87,76,95,79);x.moveTo(105,79);x.quadraticCurveTo(113,76,121,80);x.stroke();
  x.strokeStyle="#c29470";x.lineWidth=2.2;x.beginPath();x.moveTo(101,92);x.quadraticCurveTo(97,103,102,104);x.stroke();
  /* sandy, tousled hair swept up and back */
  x.fillStyle="#c79f62";[[70,66,20],[86,54,22],[104,50,24],[122,58,20],[134,74,14],[66,80,11]].forEach(([a,b,r])=>{x.beginPath();x.arc(a,b,r,0,7);x.fill()});
  x.fillStyle="#e3c48c";[[84,48,9],[106,44,10],[124,54,7]].forEach(([a,b,r])=>{x.beginPath();x.ellipse(a,b,r*1.4,r*0.6,-0.4,0,7);x.fill()});
  x.strokeStyle="#9c7444";x.lineWidth=2;x.beginPath();x.moveTo(78,66);x.quadraticCurveTo(92,58,98,68);x.moveTo(102,62);x.quadraticCurveTo(116,54,124,66);x.stroke();
  x.restore();x.strokeStyle="#1f2937";x.lineWidth=6;x.beginPath();x.arc(R,R,R-3,0,7);x.stroke()}
function snap(){const c=$("poeShot"),x=c.getContext("2d"),k=dpr;const w=Math.min(W,Hh)*0.5,h=w*2/3;const sx=clamp(G.sx-w/2,0,W-w),sy=clamp(G.sy-h*0.6,0,Hh-h);
  x.fillStyle="#cfe0ea";x.fillRect(0,0,480,320);try{x.drawImage(cv,sx*k,sy*k,w*k,h*k,0,0,480,320);x.drawImage(ov,sx*k,sy*k,w*k,h*k,0,0,480,320)}catch(e){}
  const px=(G.sx-sx)/w*480,py=(G.sy-sy)/h*320;x.strokeStyle="#ffd21f";x.lineWidth=3;x.beginPath();x.arc(px,py-6,22,0,7);x.stroke();
  x.fillStyle="rgba(0,0,0,.55)";x.fillRect(0,290,480,30);x.fillStyle="#fff";x.font="13px Menlo,monospace";x.fillText("ZILKER PARK · "+G.spot.n.toUpperCase(),12,310);if(G.fest){x.fillStyle="#ffd21f";x.font="bold 13px Menlo,monospace";x.fillText("FEST MODE ×1.3",360,310)}
  $("poeCred").textContent=G.fest?"Daniel Poe · festival crew photographer":"Daniel Poe · photographer · Dallas, Austin, Tyler";drawFace();
  $("poeH").textContent=G.secs<20?"Eagle eye!":G.secs<45?"Found him!":"Got him!";$("poeStars").textContent="★".repeat(G.stars)+"☆".repeat(3-G.stars);
  $("poeStat").innerHTML=`${G.spot.n}<br>${fmt(G.secs)} · ${G.clue?G.clue+" riddle"+(G.clue>1?"s":""):"no riddles"} · ${G.miss} miss${G.miss===1?"":"es"}${G.blind?" · "+G.blind+" blind tap"+(G.blind>1?"s":""):""} · <b>${G.pts} pts</b><br>Best: ${G.best} pts`;
  $("poeCount").textContent=`Finds today: ${G.finds} · film roll ${"▮".repeat(Math.min(G.finds,7))}${"▯".repeat(Math.max(0,7-G.finds))}`;
  win.style.display="grid";hud.style.display="none";setTimeout(()=>$("poeAgain").focus(),50)}
function tryTap(mx,my){if(!G.on||G.found)return false;const nw=performance.now();
  const cand=[];if(G.vis){const mv=G.spot.ride||G.spot.kite||G.spot.cart||G.spot.pose==="kayak";const d=Math.hypot(mx-G.sx,my-(G.sy-G.sz*0.6));if(d<Math.max(mv?24:16,G.sz*(mv?3:2.2)))cand.push({poe:1,d})}
  crowd.forEach(c=>{if(c.sx==null)return;const d=Math.hypot(mx-c.sx,my-(c.sy-c.sz*0.6));if(d<Math.max(12,c.sz*2.2))cand.push({c,d})});
  if(G.fest)FEST.carts.forEach(c=>{if(c.poe||c.sx==null)return;const d=Math.hypot(mx-c.sx,my-(c.sy-c.sz*1.2));if(d<Math.max(14,c.sz*2.6))cand.push({cart:c,d})});
  cand.sort((a,b)=>a.d-b.d);const hit=cand[0];
  if(hit&&hit.poe){if(G.sz<2.2){say("Too far away to tell. Zoom in closer.");return true}found();return true}
  if(nw-(G.lastMiss||0)<400)return true;G.lastMiss=nw;
  if(!hit){G.blind=(G.blind||0)+1;say("Nobody there. +1 s");return true}
  G.miss++;
  if(hit.cart){const c=hit.cart;say(c.drv.cam?"Driver has a camera, but no red flannel. +3 s":c.pass.some(p=>p.cam)?"A passenger with a camera. Poe drives. +3 s":c.drv.shirt==="#b5262b"?"Red shirt, no camera. Wrong cart. +3 s":"Wrong cart. +3 s");return true}
  const near=hit.c;say(near.dog?"Good dog. Not Poe. +3 s":near.shirt==="#b5262b"?"Red, but no camera. +3 s":near.cam?"Another photographer. No red flannel. +3 s":near.bag?"That's a yellow bag. +3 s":"Not him. +3 s");return true}
let down=null,nPtr=0;cv.addEventListener("pointerdown",e=>{nPtr++;down=e.isPrimary&&e.button===0&&nPtr===1?{x:e.clientX,y:e.clientY,t:performance.now()}:null});
const ptrEnd=()=>{nPtr=Math.max(0,nPtr-1)};cv.addEventListener("pointercancel",()=>{ptrEnd();down=null});
cv.addEventListener("pointerup",e=>{ptrEnd();if(!down)return;const m=Math.hypot(e.clientX-down.x,e.clientY-down.y),dt=performance.now()-down.t;down=null;if(m<6&&dt<450)tryTap(e.clientX,e.clientY)});
btn.onclick=()=>G.on?stop():start(!LS.get("poeDaily"+dayNum()));
$("poeHint").onclick=()=>nextClue(false);$("poeQuit").onclick=()=>{if(!G.on||G.quitT)return;say("He was at "+G.spot.n);const p=poePos(G.lastT||0);S.anim={from:{...S.cam},to:{tx:p[0],ty:p[1],tz:p[2],yaw:S.cam.yaw,pitch:0.9,dist:0.45},t:0,dur:1.6};G.clue=3;showClue();G.quitT=setTimeout(()=>{G.quitT=null;stop()},2600)};
$("poeAgain").onclick=()=>{win.style.display="none";start(false)};$("poeClose").onclick=()=>{win.style.display="none";stop()};
$("poeShare").onclick=async()=>{const txt=`I found Daniel Poe at Zilker Park (${G.spot.n}) in ${fmt(G.secs)} ${"★".repeat(G.stars)} 📷 Photographer: @dannyp323 on Instagram`;
  try{if(navigator.share){await navigator.share({text:txt,url:location.href.split("?")[0]});return}await navigator.clipboard.writeText(txt+" "+location.href.split("?")[0]);say("Copied to clipboard")}catch(e){say("Couldn't share")}};
addEventListener("keydown",e=>{const tg=e.target;if(e.key==="Escape"&&win.style.display==="grid"){$("poeClose").click();return}if(tg.tagName==="INPUT"||tg.tagName==="TEXTAREA"||tg.tagName==="SELECT"||tg.isContentEditable||e.metaKey||e.ctrlKey||e.altKey||e.repeat)return;if(e.key.toLowerCase()==="p")btn.click()});
setInterval(tick,250);
const festBtn=$("poeFest");festBtn.onclick=()=>{G.festPick=!G.fest;start(false)};
const _dO=drawOverlay;drawOverlay=function(t){_dO(t);draw(t)};
const _sel=select;select=function(i,fly){if(G.on&&i>=0)return;_sel(i,fly)}; // no landmark fly-to while hunting
G.SPOTS=SPOTS;G.start=start;G.FEST=FEST;G.crowd=()=>crowd;return G})();

/* ============================================================
   Navigation for the Zilker map and the Find Daniel Poe hunt.
   - Drag moves the map (the ground stays under the finger), with a fling.
   - Scroll, pinch and double-click zoom toward the pointer.
   - Right-drag, Shift-drag or a two-finger twist turns and tilts.
   - WASD / arrows move, Q E turn, R F tilt, + - zoom, Space = overview, 0 = reset.
   - Minimap: view outline, tap or drag to jump, landmark dots,
     "already searched" shading and a search zone that follows the clues.
   - The camera follows the ground, so close zoom works on the hills.
   Appended after app.js and poe.js; uses their globals. app.js hands its
   pointer and wheel handling over to this file when NAV exists.
   ============================================================ */
const NAV=(()=>{
const hunt=()=>typeof POE!=="undefined"&&POE.on;
const coarse=matchMedia("(pointer:coarse)").matches;
const nv={mode:null,keys:new Set(),shift:false,vel:[0,0],v:[0,0],lastMove:0,zoom:null,over:null,map:true,wasHunt:null,t0:-1,grab:null,two:null,hover:null,tipN:0};
const minD=()=>hunt()?0.09:0.25,MAXD=5;
const dragMode=()=>nv.mode||(hunt()?"move":"orbit");
const wrapA=a=>{a=(a+Math.PI)%(2*Math.PI);if(a<0)a+=2*Math.PI;return a-Math.PI};
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return ((h>>>0)%10007)/10007};

/* ---------- styles + elements ---------- */
const st=document.createElement("style");st.textContent=`
#navBox{right:22px;bottom:22px;display:flex;gap:8px;align-items:flex-end;z-index:6}
#navMap{position:relative;width:168px;height:168px;overflow:hidden;cursor:pointer;touch-action:none;padding:0}
html.poe-on #navMap{width:214px;height:214px}
#navCv{position:static;inset:auto;width:100%;height:100%;display:block}
#navLbl{position:absolute;left:5px;top:5px;max-width:calc(100% - 10px);font-size:9px;letter-spacing:.12em;text-transform:uppercase;padding:2px 5px;background:var(--panel);color:var(--ink);border-radius:2px;pointer-events:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#navKey{position:absolute;left:5px;bottom:5px;font-size:8.5px;letter-spacing:.1em;text-transform:uppercase;padding:2px 5px;background:var(--panel);color:var(--dim);border-radius:2px;pointer-events:none;display:none}
html.poe-on #navKey{display:block}
#navPad{display:grid;grid-template-columns:34px 34px;gap:4px;padding:5px}
#navPad button{all:unset;box-sizing:border-box;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;font-size:17px;line-height:1;color:var(--ink);border:1px solid var(--line);border-radius:3px;user-select:none;-webkit-user-select:none;touch-action:none}
#navPad button:hover{background:rgba(127,127,127,.22)}
#navPad button:active,#navPad button.on{background:var(--accent);border-color:var(--accent);color:#111}
#navPad svg{width:20px;height:20px;display:block}
html.nav-nomap #navMap{display:none}
html:not(.nav-nomap) #legend{max-height:calc(100vh - 410px)}
html.poe-on #tblock{display:none}
body.embed #navBox{display:none}
#gl.nav-move{cursor:grab}#gl.nav-drag{cursor:grabbing}
#navTip{position:fixed;left:50%;bottom:104px;transform:translateX(-50%);z-index:9;pointer-events:none;opacity:0;transition:opacity .5s;background:rgba(8,18,32,.88);color:#eef3f8;border:1px solid rgba(255,214,90,.45);border-radius:4px;padding:8px 14px;font:11px/1.6 var(--mono,Menlo,monospace);letter-spacing:.06em;text-align:center;max-width:calc(100vw - 24px)}
#navTip.show{opacity:1}#navTip b{color:#ffd65a;font-weight:600}
#navPlaces{position:fixed;left:50%;transform:translateX(-50%);z-index:10;display:none;flex-wrap:wrap;gap:6px;justify-content:center;width:min(560px,calc(100vw - 24px));padding:10px;border-radius:4px;background:rgba(8,18,32,.92);border:1px solid rgba(255,214,90,.45);box-shadow:0 12px 40px rgba(0,0,0,.35)}
#navPlaces.show{display:flex}
#navPlaces button{all:unset;cursor:pointer;font:10.5px var(--mono,Menlo,monospace);letter-spacing:.08em;color:#eef3f8;padding:5px 9px;border:1px solid rgba(255,255,255,.3);border-radius:20px}
#navPlaces button:hover{border-color:#ffd65a;color:#ffd65a}
@media (max-width:900px){#navBox{right:10px;flex-direction:column-reverse;align-items:flex-end}#navMap,html.poe-on #navMap{width:112px;height:112px}
  #navPad .opt{display:none}html.poe-on #readout,html.poe-on #title,html.poe-on #controls .sl{display:none}html.poe-on #controls{gap:6px 8px;padding:6px 8px}#navTip{bottom:150px;font-size:10px}#navKey{display:none!important}}`;
st.textContent+=`@media (max-width:1300px){html.poe-on #title{display:none}}`;
document.head.appendChild(st);
const mk=h=>{const d=document.createElement("div");d.innerHTML=h.trim();return d.firstChild};
const box=mk(`<div id="navBox" class="hud">
 <div id="navPad" class="panel">
  <button id="nvN" title="North up"><svg viewBox="-10 -10 20 20"><g id="nvNeedle"><path d="M0-8.5 L4 1 L0-1 L-4 1Z" fill="var(--accent)"/><path d="M0 8.5 L4-1 L0 1 L-4-1Z" fill="currentColor" fill-opacity=".45"/></g></svg></button>
  <button id="nvM" title="What a drag does: move the map, or turn it (V)">✥</button>
  <button class="opt" data-hold="zi" title="Zoom in (+)">+</button>
  <button class="opt" data-hold="zo" title="Zoom out (-)">−</button>
  <button class="opt" data-hold="yl" title="Turn left (Q)">↺</button>
  <button class="opt" data-hold="yr" title="Turn right (E)">↻</button>
  <button id="nvH" title="Reset the view (0)">⌂</button>
  <button id="nvO" title="Pull up to see the whole park, press again to drop back (Space)">⤢</button>
 </div>
 <div id="navMap" class="panel"><canvas id="navCv"></canvas><span id="navLbl">Map</span><span id="navKey">Shaded = searched</span></div>
</div>`);
document.body.appendChild(box);
const tip=mk(`<div id="navTip"></div>`);document.body.appendChild(tip);
const places=mk(`<div id="navPlaces"></div>`);document.body.appendChild(places);
const mapEl=$("navMap"),mc=$("navCv"),mg=mc.getContext("2d"),lbl=$("navLbl");

/* ---------- camera helpers ---------- */
function rayAD(mx,my){const nx=mx/W*2-1,ny=1-my/Hh*2;const a=xf(IVP,[nx,ny,-1]),b=xf(IVP,[nx,ny,1]);const A=[a[0]/a[3],a[1]/a[3],a[2]/a[3]],B=[b[0]/b[3],b[1]/b[3],b[2]/b[3]];return [A,norm([B[0]-A[0],B[1]-A[1],B[2]-A[2]])]}
/* where a screen point meets the flat plane y = y0; cap = longest ray allowed */
function onPlane(mx,my,y0,cap){const [A,d]=rayAD(mx,my);let t=d[1]<-0.02?(y0-A[1])/d[1]:Infinity,ok=true;if(cap!=null){if(t>cap){t=cap;ok=false}}else if(d[1]>-0.07||t>40)return null;return [A[0]+d[0]*t,A[2]+d[2]*t,ok]}
function fly(to,dur){nv.zoom=null;nv.vel=[0,0];S.idle=0;S.anim={from:{...S.cam},to,t:0,dur:dur||0.7}}
function goTo(x,z,dist){x=clamp(x,-E,E);z=clamp(z,-E,E);const to={tx:x,tz:z,ty:ground(x,z)*sc()};if(dist!=null)to.dist=dist;nv.over=null;fly(to,0.65)}
function zoomAt(nd,mx,my,anchor){const c=S.cam;nd=clamp(nd,minD(),MAXD);const h=anchor||(mx!=null?ray(mx,my):null);c.dist=nd;
  if(h){camUpdate();const p=onPlane(mx,my,h[1]);if(p){c.tx=clamp(c.tx+h[0]-p[0],-E,E);c.tz=clamp(c.tz+h[2]-p[1],-E,E)}}camUpdate()}
function overview(){const c=S.cam;if(nv.over){const o=nv.over;nv.over=null;fly({dist:o.dist,pitch:o.pitch},0.5)}else{const o={dist:c.dist,pitch:c.pitch};fly({dist:Math.max(c.dist,2.1),pitch:1.08},0.5);nv.over=o}}
function reset(){const c=S.cam;c.yaw=wrapA(c.yaw+0.35)-0.35;nv.over=null;fly({tx:0,tz:0,ty:ground(0,0)*sc(),yaw:-0.35,pitch:0.85,dist:2.0},0.8)}
function northUp(){const c=S.cam;c.yaw=wrapA(c.yaw);fly({yaw:0},0.5)}
function setMode(m){nv.mode=m;syncUI()}
function syncUI(){const mv=dragMode()==="move";$("nvM").textContent=mv?"✥":"⟲";$("nvM").classList.toggle("on",mv);cv.classList.toggle("nav-move",mv);
  $("nvM").title=(mv?"A drag moves the map":"A drag turns the map")+". Press to switch (V). Right-drag does the other one."}

/* ---------- pointer: mouse, pen and touch ---------- */
const P=new Map();
function grabStart(x,y){const h=ray(x,y);nv.grab=h?{x:h[0],y:h[1],z:h[2]}:null}
function moveBy(mx,my,dx,dy){const c=S.cam,px=c.tx,pz=c.tz;const p=nv.grab&&onPlane(mx,my,nv.grab.y);
  if(p){let ex=nv.grab.x-p[0],ez=nv.grab.z-p[1];const L=Math.hypot(ex,ez),cap=c.dist*0.6;if(L>cap){ex*=cap/L;ez*=cap/L}c.tx+=ex;c.tz+=ez}
  else{const kx=c.dist/projScale,kz=kx/Math.max(0.3,Math.sin(c.pitch)),cy=Math.cos(c.yaw),sy=Math.sin(c.yaw);c.tx+=-dx*cy*kx-dy*sy*kz;c.tz+=dx*sy*kx-dy*cy*kz}
  c.tx=clamp(c.tx,-E,E);c.tz=clamp(c.tz,-E,E);camUpdate();
  const now=performance.now(),ms=Math.max(4,now-nv.lastMove);nv.v=[nv.v[0]*0.4+(c.tx-px)/ms*600,nv.v[1]*0.4+(c.tz-pz)/ms*600];nv.lastMove=now}
function twoState(){const [a,b]=[...P.values()];return {a,b,cx:(a[0]+b[0])/2,cy:(a[1]+b[1])/2,d:Math.hypot(a[0]-b[0],a[1]-b[1])||1,ang:Math.atan2(b[1]-a[1],b[0]-a[0])}}
cv.addEventListener("pointerdown",e=>{try{cv.setPointerCapture(e.pointerId)}catch(_){}P.set(e.pointerId,[e.clientX,e.clientY]);moved=0;S.anim=null;S.idle=0;stopTour();nv.vel=[0,0];nv.v=[0,0];nv.zoom=null;nv.lastMove=performance.now();
  places.classList.remove("show");if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
  let m=dragMode();if(e.button===2||e.button===1||e.shiftKey||e.ctrlKey||e.metaKey)m=m==="move"?"orbit":"move";
  drag={x:e.clientX,y:e.clientY,m,live:false};if(m==="move")grabStart(e.clientX,e.clientY);
  if(P.size===2){nv.two=twoState();nv.two0=nv.two;nv.twoKind=null;moved=99}cv.classList.add("nav-drag")});
cv.addEventListener("pointermove",e=>{S.idle=0;const had=P.has(e.pointerId);if(had)P.set(e.pointerId,[e.clientX,e.clientY]);
  if(e.pointerType==="mouse")S.mouse=[e.clientX,e.clientY];
  if(P.size>=2&&nv.two){const n=twoState(),o=nv.two,c=S.cam;moved=99;
    if(!nv.twoKind){ /* decide once per gesture: both fingers sliding the same way up or down = tilt, anything else = pinch and twist */
      const s=nv.two0,ax=n.a[0]-s.a[0],ay=n.a[1]-s.a[1],bx=n.b[0]-s.b[0],by=n.b[1]-s.b[1];if(Math.max(Math.hypot(ax,ay),Math.hypot(bx,by))<10)return;
      nv.twoKind=dragMode()==="move"&&Math.abs(ay)>4&&Math.abs(by)>4&&ay*by>0&&Math.abs(ay)>Math.abs(ax)&&Math.abs(by)>Math.abs(bx)?"tilt":"pinch";nv.two=n;return}
    nv.two=n;const da=wrapA(n.ang-o.ang),ddx=n.cx-o.cx,ddy=n.cy-o.cy;
    if(nv.twoKind==="tilt"){c.pitch=clamp(c.pitch+ddy*0.006,0.12,1.45)}
    else{zoomAt(c.dist*o.d/n.d,n.cx,n.cy);c.yaw+=da;
      if(dragMode()!=="move"){const kx=c.dist/projScale,kz=kx/Math.max(0.3,Math.sin(c.pitch)),cy=Math.cos(c.yaw),sy=Math.sin(c.yaw);c.tx=clamp(c.tx-ddx*cy*kx-ddy*sy*kz,-E,E);c.tz=clamp(c.tz+ddx*sy*kx-ddy*cy*kz,-E,E)}}
    camUpdate();return}
  if(drag&&had){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);if(moved<5)return;nv.over=null;
    if(drag.m==="move")moveBy(e.clientX,e.clientY,dx,dy);else{const c=S.cam;c.yaw-=dx*0.005;c.pitch=clamp(c.pitch+dy*0.004,0.12,1.45)}}});
const up=e=>{const was=P.size;P.delete(e.pointerId);nv.two=null;
  if(P.size===1){const [x,y]=[...P.values()][0];drag={x,y,m:dragMode()};if(drag.m==="move")grabStart(x,y)}
  if(P.size===0){if(drag&&moved<5&&was===1){if(!hunt()){const hit=ray(e.clientX,e.clientY);if(hit){let best=-1,bd=0.05;LM.forEach(l=>{const d=Math.hypot(l.x-hit[0],l.z-hit[2]);if(d<bd){bd=d;best=l.i}});if(best>=0)select(best,true)}}}
    else if(drag&&drag.m==="move"&&performance.now()-nv.lastMove<70){const sp=Math.hypot(nv.v[0],nv.v[1]),mx=S.cam.dist*1.6;if(sp>S.cam.dist*0.08){const k=Math.min(1,mx/sp);nv.vel=[nv.v[0]*k,nv.v[1]*k]}}
    drag=null;cv.classList.remove("nav-drag")}
  if(e.pointerType!=="mouse")S.mouse=null};
cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);cv.addEventListener("pointerleave",()=>{S.mouse=null});
cv.addEventListener("wheel",e=>{e.preventDefault();S.anim=null;S.idle=0;stopTour();nv.vel=[0,0];nv.over=null;const k=e.ctrlKey?0.012:e.deltaMode===1?0.05:0.0016;
  setZoom(clamp((nv.zoom?nv.zoom.goal:S.cam.dist)*Math.exp(e.deltaY*k),minD(),MAXD),e.clientX,e.clientY)},{passive:false});
function setZoom(goal,mx,my){const z=nv.zoom,same=z&&z.a&&Math.hypot(z.mx-mx,z.my-my)<4;nv.zoom={goal,mx,my,a:same?z.a:ray(mx,my)}}
cv.addEventListener("dblclick",e=>{if(hunt()&&POE.found)return;nv.over=null;setZoom(clamp(S.cam.dist*(e.shiftKey?2:0.5),minD(),MAXD),e.clientX,e.clientY)});

/* ---------- keyboard ---------- */
const KEYS={w:"f",arrowup:"f",s:"b",arrowdown:"b",a:"l",arrowleft:"l",d:"r",arrowright:"r",q:"yl",e:"yr",r:"pu",f:"pd","=":"zi","+":"zi","-":"zo","_":"zo"};
addEventListener("keydown",e=>{if(e.target.tagName==="INPUT"||e.metaKey||e.ctrlKey||e.altKey)return;const k=e.key.toLowerCase();
  if((k==="arrowleft"||k==="arrowright")&&!hunt()&&S.sel>=0)return; /* a landmark card is open: arrows page through cards */
  const a=KEYS[k];nv.shift=e.shiftKey;
  if(a){e.preventDefault();if(!nv.keys.size){S.anim=null;stopTour();nv.zoom=null;nv.vel=[0,0]}nv.keys.add(a);if(a!=="zi"&&a!=="zo"&&a!=="pu"&&a!=="pd"&&a!=="yl"&&a!=="yr")nv.over=null;return}
  if(e.repeat)return;
  if(k===" "){if(e.target.closest&&e.target.closest("button,a,select,textarea,[contenteditable]"))return;e.preventDefault();overview()}else if(k==="0"||k==="home"){reset()}else if(k==="v"){setMode(dragMode()==="move"?"orbit":"move")}
  else if(k==="m"){nv.map=!nv.map;document.documentElement.classList.toggle("nav-nomap",!nv.map);layout()}});
addEventListener("keyup",e=>{const k=e.key.toLowerCase();if(k===" ")e.preventDefault();nv.shift=e.shiftKey;const a=KEYS[k];if(a)nv.keys.delete(a)});
addEventListener("blur",()=>nv.keys.clear());

/* ---------- buttons ---------- */
box.querySelectorAll("#navPad button").forEach(b=>{const h=b.dataset.hold;if(!h)return;
  const off=()=>nv.keys.delete(h);b.addEventListener("pointerdown",e=>{e.preventDefault();S.anim=null;stopTour();nv.zoom=null;nv.keys.add(h)});
  ["pointerup","pointerleave","pointercancel"].forEach(t=>b.addEventListener(t,off))});
$("nvN").onclick=northUp;$("nvH").onclick=reset;$("nvO").onclick=overview;$("nvM").onclick=()=>setMode(dragMode()==="move"?"orbit":"move");

/* ---------- places ---------- */
const PLACES=LM.map(l=>({n:l.n,x:l.x,z:l.z}));
[["Eliza Spring","eliza"],["Rock wall","rockwall"],["Hartman Prehistoric Garden","hartman"]].forEach(([n,k])=>{const p=LMP[k];if(p&&!PLACES.some(q=>Math.hypot(q.x-p[0],q.z-p[1])<0.02))PLACES.push({n,x:p[0],z:p[1]})});
PLACES.forEach(p=>{const b=document.createElement("button");b.textContent=p.n.replace("Zilker ","").replace("Austin ","");b.onclick=()=>{places.classList.remove("show");goTo(p.x,p.z,Math.min(S.cam.dist,0.55))};places.appendChild(b)});
if($("poeQuit")){const pb=document.createElement("button");pb.id="poePlaces";pb.textContent="Places";pb.title="Jump to a named place";$("poeQuit").parentNode.insertBefore(pb,$("poeQuit"));
  pb.onclick=()=>{places.style.top=($("poeHud").getBoundingClientRect().bottom+6)+"px";places.classList.toggle("show");pb.blur()}}

/* ---------- minimap ---------- */
const BM=512;let baseNat,baseBP;
(function(){const src=makePaint(BM),g=src.getContext("2d"),im=g.getImageData(0,0,BM,BM),d=im.data,b=new ImageData(BM,BM),bd=b.data,st=TX/BM;
  for(let j=0;j<BM;j++)for(let i=0;i<BM;i++){const x=-E+(i+0.5)*st,z=-E+(j+0.5)*st,h=hAt(x,z)??0;
    const sh=clamp(1+(((hAt(x-0.008,z)??h)-(hAt(x+0.008,z)??h))+((hAt(x,z-0.008)??h)-(hAt(x,z+0.008)??h)))*0.035,0.6,1.3),o=(j*BM+i)*4;
    const r=d[o]*sh,gg=d[o+1]*sh,bl=d[o+2]*sh;d[o]=r;d[o+1]=gg;d[o+2]=bl;
    const wet=d[o+2]>d[o]*1.15&&d[o+2]>90*sh,lum=Math.pow(clamp((r*0.3+gg*0.59+bl*0.11)/255,0,1),1.3);
    bd[o]=wet?40:14+lum*120;bd[o+1]=wet?110:44+lum*150;bd[o+2]=wet?170:84+lum*160;bd[o+3]=255}
  g.putImageData(im,0,0);baseNat=src;baseBP=document.createElement("canvas");baseBP.width=baseBP.height=BM;baseBP.getContext("2d").putImageData(b,0,0)})();
const CV=128,cov=document.createElement("canvas");cov.width=cov.height=CV;const cg=cov.getContext("2d");
const tint=document.createElement("canvas");tint.width=tint.height=CV;const tg=tint.getContext("2d");
function zone(){if(!hunt()||POE.found||!POE.spot||POE.clue<3)return null;const s=POE.spot;if(s.ride)return {track:true};
  const p=s.at(0),R=Math.max(0.15,s.pose==="kayak"?0.2:0),h=(hash(s.n)+(POE.t0%997)/997)%1,a=h*6.283,r=R*0.5*((h*7.31)%1);return {x:p[0]+Math.cos(a)*r,z:p[1]+Math.sin(a)*r,R}}
function drawMini(dt){if(!nv.map||!mc.width)return;const w=mc.width,g=mg,c=S.cam,X=v=>(v+E)/TX*w,dark=S.mode===0||S.night,k=w/190;
  g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(S.mode===0?baseBP:baseNat,0,0,w,w);if(S.night&&S.mode!==0){g.fillStyle="rgba(4,8,26,.55)";g.fillRect(0,0,w,w)}
  const corner=cap=>[[0,0],[W,0],[W,Hh],[0,Hh]].map(([x,y])=>onPlane(x,y,c.ty,cap));
  if(hunt()){ /* mark the ground you have looked at closely enough to tell the figures apart */
    if(!POE.found){const cap=projScale*0.0021/3.0,mid=onPlane(W/2,Hh*0.62,c.ty,cap);
      if(mid[2]){const q=corner(cap),Xc=v=>(v+E)/TX*CV;cg.globalAlpha=Math.min(1,dt*1.6);cg.fillStyle="#fff";cg.beginPath();q.forEach((p,i)=>i?cg.lineTo(Xc(p[0]),Xc(p[1])):cg.moveTo(Xc(p[0]),Xc(p[1])));cg.closePath();cg.fill();cg.globalAlpha=1}}
    tg.globalCompositeOperation="source-over";tg.clearRect(0,0,CV,CV);tg.fillStyle=dark?"#bfe2ff":"#0b1a2c";tg.fillRect(0,0,CV,CV);tg.globalCompositeOperation="destination-in";tg.drawImage(cov,0,0);
    g.globalAlpha=dark?0.34:0.5;g.drawImage(tint,0,0,w,w);g.globalAlpha=1}
  const zn=zone();if(zn){const pulse=0.5+0.5*Math.sin(performance.now()/350);g.strokeStyle="#ffd21f";g.lineWidth=2*k;g.setLineDash([5*k,4*k]);
    if(zn.track){g.setLineDash([]);g.lineWidth=(2.5+pulse)*k;g.beginPath();TRACK.forEach((p,i)=>i?g.lineTo(X(p[0]),X(p[1])):g.moveTo(X(p[0]),X(p[1])));g.stroke()}
    else{g.fillStyle=`rgba(255,210,31,${0.1+0.1*pulse})`;g.beginPath();g.arc(X(zn.x),X(zn.z),zn.R/TX*w,0,7);g.fill();g.stroke()}g.setLineDash([])}
  PLACES.forEach(p=>{const on=nv.hover===p;g.fillStyle=on?"#ffd21f":"#fff";g.strokeStyle="rgba(0,0,0,.7)";g.lineWidth=1*k;g.beginPath();g.arc(X(p.x),X(p.z),(on?4:2.4)*k,0,7);g.fill();g.stroke()});
  const q=corner(4);g.fillStyle="rgba(255,255,255,.16)";g.strokeStyle=dark?"#ffb35c":"#d9480f";g.lineWidth=1.6*k;g.lineJoin="round";g.beginPath();q.forEach((p,i)=>i?g.lineTo(X(p[0]),X(p[1])):g.moveTo(X(p[0]),X(p[1])));g.closePath();g.fill();g.stroke();
  /* you are here: a dart that points where the camera looks */
  g.save();g.translate(X(c.tx),X(c.tz));g.rotate(-c.yaw);g.fillStyle="#fff";g.strokeStyle="#111";g.lineWidth=1.2*k;g.beginPath();g.moveTo(0,-7*k);g.lineTo(4.5*k,5*k);g.lineTo(0,2.5*k);g.lineTo(-4.5*k,5*k);g.closePath();g.fill();g.stroke();g.restore();
  g.fillStyle=dark?"#dcecff":"#1d2a22";g.font=`600 ${13*k}px Jost,sans-serif`;g.textAlign="right";g.fillText("N ↑",w-6*k,13*k);g.textAlign="left";
  lbl.textContent=nv.hover?nv.hover.n:zn?(zn.track?"He is on the train line":"Search zone marked"):hunt()?(w<300?"Tap to jump":"Tap the map to jump"):"Map"}
const mapPt=e=>{const r=mapEl.getBoundingClientRect();return [clamp((e.clientX-r.left)/r.width,0,1)*TX-E,clamp((e.clientY-r.top)/r.height,0,1)*TX-E]};
const nearPlace=(x,z,R)=>{let b=null,bd=R;PLACES.forEach(p=>{const d=Math.hypot(p.x-x,p.z-z);if(d<bd){bd=d;b=p}});return b};
let md=null;
mapEl.addEventListener("pointerdown",e=>{e.preventDefault();try{mapEl.setPointerCapture(e.pointerId)}catch(_){}stopTour();places.classList.remove("show");const [x,z]=mapPt(e);md={x:e.clientX,y:e.clientY,drag:false};
  const p=nearPlace(x,z,0.06);if(p)goTo(p.x,p.z,Math.min(S.cam.dist,0.7));else goTo(x,z)});
mapEl.addEventListener("pointermove",e=>{const [x,z]=mapPt(e);if(md){if(!md.drag&&Math.hypot(e.clientX-md.x,e.clientY-md.y)>4)md.drag=true;if(md.drag){S.anim=null;S.idle=0;nv.over=null;S.cam.tx=x;S.cam.tz=z}}
  nv.hover=e.pointerType==="mouse"||md?nearPlace(x,z,0.07):null});
["pointerup","pointercancel"].forEach(t=>mapEl.addEventListener(t,()=>{md=null}));mapEl.addEventListener("pointerleave",()=>{if(!md)nv.hover=null});
mapEl.addEventListener("wheel",e=>{e.preventDefault();S.anim=null;nv.over=null;const base=nv.zoom?nv.zoom.goal:S.cam.dist;nv.zoom={goal:clamp(base*Math.exp(e.deltaY*(e.ctrlKey?0.012:0.0016)),minD(),MAXD),mx:null,my:null}},{passive:false});

/* ---------- layout ---------- */
function layout(){const h=hunt(),small=innerWidth<=900;
  if(small){box.style.bottom="auto";box.style.top=(h?$("poeHud").getBoundingClientRect().bottom+8:150)+"px"}
  else{box.style.top="auto";const tb=$("tblock").getBoundingClientRect();let b=!h&&tb.height>0?22+tb.height+10:22;box.style.bottom=b+"px";
    const ct=$("controls").getBoundingClientRect(),bx=box.getBoundingClientRect();if(ct.right>bx.left-8&&ct.top<bx.bottom){b=innerHeight-ct.top+10;box.style.bottom=b+"px"}}
  const s=mapEl.clientWidth;if(s){const px=Math.round(s*Math.min(2,devicePixelRatio||1));if(mc.width!==px)mc.width=mc.height=px}}
addEventListener("resize",layout);
function showTip(){if(nv.tipN++>=3)return;tip.innerHTML=coarse?`<b>Drag</b> to move · <b>Pinch</b> to zoom · <b>Twist</b> two fingers to turn · tap the <b>small map</b> to jump`
  :`<b>Drag</b> to move · <b>Scroll</b> to zoom · <b>Right-drag</b> to turn · <b>W A S D</b> move · <b>Q E</b> turn · <b>Space</b> whole park · tap the <b>small map</b> to jump`;
  tip.style.bottom=(innerHeight-$("controls").getBoundingClientRect().top+10)+"px";tip.classList.add("show");clearTimeout(showTip.t);showTip.t=setTimeout(()=>tip.classList.remove("show"),9000)}

/* ---------- every frame (called from app.js before it draws) ---------- */
function step(dt){const c=S.cam,h=hunt();
  if(h!==nv.wasHunt){nv.wasHunt=h;nv.mode=null;nv.over=null;syncUI();layout();if(h)showTip();else{tip.classList.remove("show");places.classList.remove("show")}}
  if(h&&POE.t0!==nv.t0){nv.t0=POE.t0;cg.clearRect(0,0,CV,CV)}
  if(nv.keys.size){S.idle=0;const K=nv.keys,sp=(nv.shift?2.5:1)*dt,mv=c.dist*0.95*sp,f=(K.has("f")?1:0)-(K.has("b")?1:0),r=(K.has("r")?1:0)-(K.has("l")?1:0),cy=Math.cos(c.yaw),sy=Math.sin(c.yaw);
    c.tx=clamp(c.tx+(-sy*f+cy*r)*mv,-E,E);c.tz=clamp(c.tz+(-cy*f-sy*r)*mv,-E,E);
    c.yaw+=((K.has("yr")?1:0)-(K.has("yl")?1:0))*1.5*sp;c.pitch=clamp(c.pitch+((K.has("pu")?1:0)-(K.has("pd")?1:0))*0.9*sp,0.12,1.45);
    const z=(K.has("zo")?1:0)-(K.has("zi")?1:0);if(z)c.dist=clamp(c.dist*Math.exp(z*1.7*sp),minD(),MAXD)}
  if(!drag&&!S.anim&&Math.hypot(nv.vel[0],nv.vel[1])>0.003){c.tx=clamp(c.tx+nv.vel[0]*dt,-E,E);c.tz=clamp(c.tz+nv.vel[1]*dt,-E,E);const k=Math.exp(-dt*4.5);nv.vel[0]*=k;nv.vel[1]*=k}
  if(nv.zoom&&!S.anim){const z=nv.zoom,nd=c.dist*Math.pow(z.goal/c.dist,Math.min(1,dt*13));zoomAt(nd,z.mx,z.my,z.a);if(Math.abs(Math.log(z.goal/c.dist))<0.004&&Math.abs(ground(c.tx,c.tz)*sc()-c.ty)<0.0015)nv.zoom=null}
  if(!S.anim){const gy=ground(c.tx,c.tz)*sc();c.ty+=(gy-c.ty)*Math.min(1,dt*6)} /* the camera rides the terrain */
  camUpdate();
  if(eye[1]<ground(eye[0],eye[2])*sc()+0.012&&c.pitch<1.45){c.pitch=Math.min(1.45,c.pitch+dt*1.6);camUpdate()} /* never dip under a hill */
  $("nvNeedle").setAttribute("transform",`rotate(${(c.yaw*180/Math.PI).toFixed(1)})`);
  drawMini(dt)}
$("hint").textContent="Drag orbit · Right-drag move · Scroll zoom · W A S D move · Q E turn · Space whole park · 1 2 3 style · N night · T tour";
syncUI();layout();
try{new ResizeObserver(()=>layout()).observe($("poeHud"))}catch(e){}
return {step,goTo,fly,reset,overview,northUp,setMode,layout,state:nv,PLACES}})();

