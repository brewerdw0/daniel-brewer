"use strict";(()=>{const Et=(()=>{const s=oe=>!!(window.matchMedia&&matchMedia(oe).matches),_e=/[?&]phone=([01])/.exec(location.search),A=_e?_e[1]==="1":s("(pointer: coarse)")&&s("(hover: none)")&&(navigator.maxTouchPoints||0)>0,I={phone:A,on:!1,start(){},mode(){},tick(){}};if(!A)return I;const b=document.documentElement;b.classList.add("phone");const et=document.querySelector("meta[name=viewport]");et&&(et.content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover");const V=document.createElement("style");V.textContent=`
html.phone,html.phone body{touch-action:none;overscroll-behavior:none;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;position:fixed;inset:0;width:100%;height:100%;overflow:hidden}
#tc{position:fixed;inset:0;z-index:15;pointer-events:none;display:none;font:700 12px/1 -apple-system,system-ui,Roboto,sans-serif;letter-spacing:.04em;color:#fff}
#tc.on{display:block}
#tc>*{position:absolute;pointer-events:auto;touch-action:none}
#tcS{left:0;bottom:0;width:36%;height:74%}
#tcL{right:0;top:0;width:62%;height:100%}
#tcB{pointer-events:none!important;width:124px;height:124px;margin:-62px;border-radius:50%;border:2px solid rgba(255,255,255,.38);background:rgba(8,16,26,.28);opacity:.65}
#tcB.held{opacity:1}
#tcK{position:absolute;left:50%;top:50%;width:56px;height:56px;margin:-28px;border-radius:50%;background:rgba(255,255,255,.5);border:2px solid rgba(255,255,255,.8)}
#tc .b{display:flex;align-items:center;justify-content:center;text-align:center;border-radius:50%;border:2px solid rgba(255,255,255,.5);background:rgba(8,16,26,.4);text-shadow:0 1px 3px #000}
#tc .b.big{font-size:15px;border-color:rgba(255,196,110,.95);background:rgba(120,60,10,.42)}
#tc .b.held{background:rgba(255,255,255,.42)}
#tc .b svg{width:20px;height:20px;fill:#fff}
#tcT{position:fixed;inset:0;z-index:60;display:none;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:rgba(5,8,14,.96);color:#fff;text-align:center;font:600 19px/1.4 -apple-system,system-ui,Roboto,sans-serif;padding:28px}
#tcT i{width:54px;height:92px;border:3px solid #ffc46e;border-radius:11px;animation:tcT 2.4s ease-in-out infinite}
#tcT button{font:inherit;font-size:15px;letter-spacing:0;text-transform:none;font-weight:600;color:#fff;background:none;border:1px solid rgba(255,255,255,.5);border-radius:24px;padding:13px 22px;margin:6px 0 0;box-shadow:none}
@media (orientation:portrait){#tcT.want{display:flex}#tc .b:not([data-b="9"]),#tcB:not(.held){transform:translateY(-72px)}}
@keyframes tcT{0%,30%{transform:none}65%,100%{transform:rotate(-90deg)}}
@media (prefers-reduced-motion:reduce){#tcT i{animation:none;transform:rotate(-90deg)}}`,document.head.appendChild(V);const ze=Array.from({length:17},()=>({pressed:!1,touched:!1,value:0})),e={id:"Touch controls",index:0,connected:!1,mapping:"standard",timestamp:0,buttons:ze,axes:[0,0,0,0],vibrationActuator:null};navigator.vibrate&&(e.vibrationActuator={type:"dual-rumble",playEffect:(oe,me)=>{try{navigator.vibrate(Math.min(120,(me&&me.duration||0)*Math.max(me.strongMagnitude||0,me.weakMagnitude||0)))}catch{}return Promise.resolve("complete")},reset:()=>Promise.resolve("complete")});const Ae=navigator.getGamepads?navigator.getGamepads.bind(navigator):()=>[],ce=()=>{let oe=[];try{oe=Array.from(Ae()||[])}catch{}if(e.connected){let me=0;for(;oe[me]&&me<3;)me++;e.index!==me&&!oe[e.index]&&(me=e.index),e.index=me,oe[me]=e}return oe};try{Object.defineProperty(navigator,"getGamepads",{configurable:!0,value:ce})}catch{navigator.getGamepads=ce}const Be=(oe,me)=>{ze[oe].value=me,ze[oe].pressed=me>.5,ze[oe].touched=me>0,e.timestamp=performance.now()},he=[];for(const oe of["AudioContext","webkitAudioContext"]){const me=window[oe];me&&(window[oe]=class extends me{constructor(...ot){super(...ot),he.push(this)}})}let l=!0;const C=()=>{for(const oe of he)oe.state!=="running"&&oe.state!=="closed"&&oe.resume().catch(()=>{});if(l){l=!1;try{const oe=b.requestFullscreen&&b.requestFullscreen({navigationUI:"hide"});oe&&oe.then&&oe.then(()=>screen.orientation.lock("landscape")).catch(()=>{})}catch{}}};addEventListener("touchend",C,{capture:!0,passive:!0});for(const oe of["gesturestart","dblclick","contextmenu"])document.addEventListener(oe,me=>me.preventDefault(),{passive:!1});let P=null,G,w,X,j,D=null,Q=null,be=0,Pe=0,De=0,Ke=0,pe="";const Le=(oe,me)=>{const ot=document.createElement("div");return oe&&(ot.id=oe),me&&(ot.className=me),ot},we=46,Qe=()=>{w.style.left="calc(env(safe-area-inset-left,0px) + 108px)",w.style.top="calc(100% - 104px)",X.style.transform="",w.classList.remove("held")},We=()=>{D=Q=null,e.axes[0]=e.axes[1]=0;for(let oe=0;oe<17;oe++)Be(oe,0);if(G){for(const oe of G.querySelectorAll(".held"))oe.classList.remove("held");Qe()}P&&P.auto!=null&&I.on&&Be(P.auto,1)},tt=()=>{Be(16,1),setTimeout(()=>Be(16,0),160)};return I.start=oe=>{P=oe,G=Le("tc");const me=Le("tcS");if(w=Le("tcB"),X=Le("tcK"),w.appendChild(X),P.look){const ee=Le("tcL");G.appendChild(ee),ee.addEventListener("pointerdown",xe=>{if(xe.preventDefault(),Q===null){Q=xe.pointerId,De=xe.clientX,Ke=xe.clientY;try{ee.setPointerCapture(Q)}catch{}}});const Te=xe=>{xe.pointerId===Q&&(Q=null)};ee.addEventListener("pointerup",Te),ee.addEventListener("pointercancel",Te),ee.addEventListener("pointermove",xe=>{xe.pointerId===Q&&(P.look(xe.clientX-De,xe.clientY-Ke),De=xe.clientX,Ke=xe.clientY)})}G.append(me,w);const ot=ee=>{let Te=ee.clientX-be,xe=ee.clientY-Pe;const Ce=Math.hypot(Te,xe);Ce>we&&(be+=Te*(1-we/Ce),Pe+=xe*(1-we/Ce),w.style.left=be+"px",w.style.top=Pe+"px",Te*=we/Ce,xe*=we/Ce),X.style.transform="translate("+Te+"px,"+xe+"px)",e.axes[0]=Te/we,e.axes[1]=xe/we,e.timestamp=performance.now()};me.addEventListener("pointerdown",ee=>{if(ee.preventDefault(),D===null){D=ee.pointerId;try{me.setPointerCapture(D)}catch{}be=ee.clientX,Pe=ee.clientY,w.style.left=be+"px",w.style.top=Pe+"px",w.classList.add("held"),ot(ee)}}),me.addEventListener("pointermove",ee=>{ee.pointerId===D&&ot(ee)});const He=ee=>{ee.pointerId===D&&(D=null,e.axes[0]=e.axes[1]=0,Qe())};me.addEventListener("pointerup",He),me.addEventListener("pointercancel",He);for(const ee of P.buttons){const Te=Le(null,"b"+(ee.big?" big":"")),xe=ee.size||62;Te.setAttribute("role","button"),Te.setAttribute("aria-label",ee.name||ee.t),ee.t==="II"?Te.innerHTML='<svg viewBox="0 0 20 20"><path d="M4 2h4v16H4zM12 2h4v16h-4z"/></svg>':Te.textContent=ee.t,Te.dataset.b=ee.b,Te.style.cssText="width:"+xe+"px;height:"+xe+"px;right:calc(env(safe-area-inset-right,0px) + "+(ee.x-xe/2)+"px);"+(ee.y<0?"top:calc(env(safe-area-inset-top,0px) + "+(-ee.y-xe/2)+"px)":"bottom:calc(env(safe-area-inset-bottom,0px)*.5 + "+(ee.y-xe/2)+"px)");let Ce=null,Bt=0,mt=0;Te.addEventListener("pointerdown",de=>{if(de.preventDefault(),de.stopPropagation(),Ce===null){Ce=de.pointerId,Bt=de.clientX,mt=de.clientY;try{Te.setPointerCapture(Ce)}catch{}Te.classList.add("held"),Be(ee.b,1),P.auto!=null&&ee.off&&Be(P.auto,0)}}),Te.addEventListener("pointermove",de=>{de.pointerId===Ce&&(P.look&&ee.aim&&P.look(de.clientX-Bt,de.clientY-mt),Bt=de.clientX,mt=de.clientY)});const pt=de=>{de.pointerId===Ce&&(Ce=null,Te.classList.remove("held"),setTimeout(()=>{Ce===null&&Be(ee.b,0)},40),P.auto!=null&&ee.off&&I.on&&Be(P.auto,1))};Te.addEventListener("pointerup",pt),Te.addEventListener("pointercancel",pt),G.appendChild(Te)}j=Le("tcT"),j.innerHTML="<i></i><div>Turn your phone sideways to play</div>";const n=document.createElement("button");n.type="button",n.textContent="Play upright anyway",n.onclick=()=>{j.classList.remove("want")},j.appendChild(n),j.classList.add("want"),document.body.append(G,j),Qe(),addEventListener("blur",We),document.addEventListener("visibilitychange",We),addEventListener("resize",We)},I.connect=()=>{if(e.connected)return;e.connected=!0,ce();const oe=new Event("gamepadconnected");oe.gamepad=e,dispatchEvent(oe)},I.mode=oe=>{if(oe===pe)return;pe=oe;const me=oe==="play";I.on=me,G.classList.toggle("on",me),me&&(I.connect(),tt()),We(),me&&tt()},I})(),fo={},d={};d.head=`#version 300 es
precision highp float;precision highp int;precision highp sampler2D;precision highp sampler3D;
#define PI 3.14159265359
`;d.vsFull=d.head+`
uniform float uZ;
out vec2 vUv;
void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));vUv=p;gl_Position=vec4(p*2.-1.,uZ,1.);}`;d.noise=`
uvec2 pcg2(uvec2 v){v=v*1664525u+1013904223u;v.x+=v.y*1664525u;v.y+=v.x*1664525u;v^=v>>16u;v.x+=v.y*1664525u;v.y+=v.x*1664525u;v^=v>>16u;return v;}
uvec3 pcg3(uvec3 v){v=v*1664525u+1013904223u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;v^=v>>16u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;return v;}
vec2 h22(vec2 ip,float per,float s){vec2 q=mod(ip,per);uvec2 h=pcg2(uvec2(ivec2(q))+uvec2(uint(s)*7919u+13u,uint(s)*104729u+71u));return vec2(h)*(1./4294967296.);}
vec3 h33(vec3 ip,float per,float s){vec3 q=mod(ip,per);uvec3 h=pcg3(uvec3(ivec3(q))+uvec3(uint(s)*7919u+13u));return vec3(h)*(1./4294967296.);}
vec2 gdir(vec2 ip,float per,float s){float a=h22(ip,per,s).x*6.2831853;return vec2(cos(a),sin(a));}
vec3 gnoise(vec2 p,float per,float s){
vec2 i=floor(p),f=p-i;
vec2 u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.);
vec2 ga=gdir(i,per,s),gb=gdir(i+vec2(1.,0.),per,s),gc=gdir(i+vec2(0.,1.),per,s),gd=gdir(i+vec2(1.,1.),per,s);
float va=dot(ga,f),vb=dot(gb,f-vec2(1.,0.)),vc=dot(gc,f-vec2(0.,1.)),vd=dot(gd,f-vec2(1.,1.));
float k=va-vb-vc+vd;
return 1.41*vec3(va+u.x*(vb-va)+u.y*(vc-va)+u.x*u.y*k,ga+u.x*(gb-ga)+u.y*(gc-ga)+u.x*u.y*(ga-gb-gc+gd)+du*(u.yx*k+vec2(vb,vc)-va));
}
float gn3c(vec3 i,vec3 f,vec3 o,float per,float s){vec3 g=h33(i+o,per,s)*2.-1.;return dot(g,f-o);}
float gnoise3(vec3 p,float per,float s){
vec3 i=floor(p),f=p-i;vec3 u=f*f*f*(f*(f*6.-15.)+10.);
return 1.2*mix(mix(mix(gn3c(i,f,vec3(0.,0.,0.),per,s),gn3c(i,f,vec3(1.,0.,0.),per,s),u.x),mix(gn3c(i,f,vec3(0.,1.,0.),per,s),gn3c(i,f,vec3(1.,1.,0.),per,s),u.x),u.y),
mix(mix(gn3c(i,f,vec3(0.,0.,1.),per,s),gn3c(i,f,vec3(1.,0.,1.),per,s),u.x),mix(gn3c(i,f,vec3(0.,1.,1.),per,s),gn3c(i,f,vec3(1.,1.,1.),per,s),u.x),u.y),u.z);
}
float worley2(vec2 p,float per,float s){vec2 i=floor(p),f=p-i;float d=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=vec2(float(x),float(y));vec2 r=o+h22(i+o,per,s)-f;d=min(d,dot(r,r));}return sqrt(d);}
float worley3(vec3 p,float per,float s){vec3 i=floor(p),f=p-i;float d=9.;for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 o=vec3(float(x),float(y),float(z));vec3 r=o+h33(i+o,per,s)-f;d=min(d,dot(r,r));}return min(sqrt(d),1.);}
`;d.genHeight=d.head+d.noise+`
uniform float uSeed;
in vec2 vUv;out vec4 o;
float fbm(vec2 p,float per,int oct,float s){float a=0.,amp=.5,fr=1.;for(int i=0;i<oct;i++){a+=amp*gnoise(p*fr,per*fr,s+float(i)*3.).x;amp*=.5;fr*=2.;}return a;}
float efbm(vec2 p,float per,int oct,float s){float a=0.,b=1.,nr=0.,fr=1.;vec2 d=vec2(0.);for(int i=0;i<oct;i++){vec3 n=gnoise(p*fr,per*fr,s+float(i)*3.);d+=n.yz*.38;a+=b*(n.x*.5+.5)/(1.+dot(d,d));nr+=b;b*=.5;fr*=2.;}return a/nr;}
float ridged(vec2 p,float per,int oct,float s){float a=0.,amp=.5,fr=1.,pv=1.,nr=0.;for(int i=0;i<oct;i++){float n=1.-abs(gnoise(p*fr,per*fr,s+float(i)*3.).x);n*=n;a+=n*amp*pv;nr+=amp;pv=clamp(n*1.2,0.,1.);amp*=.5;fr*=2.;}return a/nr;}
float baseH(vec2 uv){
vec2 wp=vec2(fbm(uv*3.+vec2(3.1,7.7),3.,4,uSeed+11.),fbm(uv*3.+vec2(9.2,1.3),3.,4,uSeed+23.));
vec2 q=uv+wp*.05;
float cont=fbm(q*3.,3.,5,uSeed+5.);
float land=smoothstep(-.14,.24,cont);
float under=smoothstep(-.14,-.55,cont);
float m=efbm(q*4.,4.,9,uSeed+71.);
float r=ridged(q*3.+wp*.4,3.,7,uSeed+91.);
float mt=m*.66+r*.34;
float h=mix(-12.,-380.,under)+land*(30.+2500.*pow(mt,1.45)*(.25+.75*land));
h+=land*(.25+mt)*150.*fbm(q*22.+vec2(1.7,4.1),22.,4,uSeed+151.);
float fj=abs(fbm(q*4.+vec2(5.5,2.2),4.,4,uSeed+131.));
float ch=smoothstep(.2,.012,fj);ch*=ch;
h=mix(h,min(h,-60.),ch*smoothstep(1700.,500.,h));
return h;
}
float gully(vec2 p,vec2 dir,float per,float s){
vec2 ip=floor(p),fp=p-ip;float acc=0.,ws=0.;
for(int j=-1;j<=2;j++)for(int i=-1;i<=2;i++){
vec2 o=vec2(float(i),float(j));vec2 h=h22(ip+o,per,s)-.5;vec2 pp=fp-o-h;
float w=exp(-dot(pp,pp)*2.2);acc+=cos(dot(pp,dir)*6.2831853)*w;ws+=w;
}
return acc/ws;
}
void main(){
float e=1./2048.;
vec2 P0=vUv,P1=vUv+vec2(e,0.),P2=vUv+vec2(0.,e);
float h0=baseH(P0),h1=baseH(P1),h2=baseH(P2);
float fr=16.,amp=50.;
for(int i=0;i<5;i++){
vec2 g=vec2(h1-h0,h2-h0)*.125;float sl=length(g);
vec2 dir=sl>1e-5?vec2(g.y,-g.x)/sl:vec2(1.,0.);
float st=amp*smoothstep(.03,.6,sl)*smoothstep(-30.,40.,h0);
float s=uSeed+200.+float(i)*17.;
h0+=st*(gully(P0*fr,dir,fr,s)-.25);h1+=st*(gully(P1*fr,dir,fr,s)-.25);h2+=st*(gully(P2*fr,dir,fr,s)-.25);
fr*=2.;amp*=.44;
}
if(abs(h0)<22.)h0=sign(h0)*22.*pow(abs(h0)/22.,1.8);
o=vec4(h0,0.,0.,1.);
}`;d.genAux=d.head+`
uniform sampler2D uTex0;
in vec2 vUv;out vec4 o;
void main(){
float h0=max(textureLod(uTex0,vUv,0.).r,0.);float occ=0.;
for(int d=0;d<12;d++){
float a=float(d)*(6.2831853/12.)+.26;vec2 dir=vec2(cos(a),sin(a));float mx=0.,dist=2.;
for(int k=0;k<7;k++){float h=max(textureLod(uTex0,vUv+dir*dist/2048.,max(0.,log2(dist)-2.)).r,0.);mx=max(mx,(h-h0)/(dist*8.));dist*=2.;}
occ+=mx/sqrt(1.+mx*mx);
}
float ao=1.-occ/12.;
float e=4./2048.;
float lap=textureLod(uTex0,vUv+vec2(e,0.),1.).r+textureLod(uTex0,vUv-vec2(e,0.),1.).r+textureLod(uTex0,vUv+vec2(0.,e),1.).r+textureLod(uTex0,vUv-vec2(0.,e),1.).r-4.*textureLod(uTex0,vUv,1.).r;
o=vec4(ao,clamp(.5+lap*.012,0.,1.),0.,1.);
}`;d.genNoise=d.head+d.noise+`
in vec2 vUv;out vec4 o;
void main(){
vec2 p=vUv*8.;float a=0.,amp=.5,fr=1.;vec2 g=vec2(0.);
for(int i=0;i<5;i++){vec3 n=gnoise(p*fr,8.*fr,40.+float(i)*5.);a+=amp*n.x;g+=amp*fr*n.yz;amp*=.5;fr*=2.;}
o=vec4(a*.5+.5,g*.1+.5,clamp(worley2(vUv*32.,32.,77.),0.,1.));
}`;d.genCloud=d.head+d.noise+`
uniform float uSlice;
in vec2 vUv;out vec4 o;
void main(){
vec3 p=vec3(vUv,uSlice);
float pf=0.,amp=.5,fr=4.;for(int i=0;i<4;i++){pf+=amp*gnoise3(p*fr,fr,9.+float(i));amp*=.5;fr*=2.;}
pf=clamp(pf*.5+.5,0.,1.);
float w1=1.-worley3(p*4.,4.,21.),w2=1.-worley3(p*8.,8.,22.),w3=1.-worley3(p*16.,16.,23.),w4=1.-worley3(p*32.,32.,24.);
float wf=w1*.625+w2*.25+w3*.125;
float pw=clamp((pf-(wf-1.))/(1.-(wf-1.)),0.,1.);
o=vec4(pw,w2*.625+w3*.25+w4*.125,w1,pf);
}`;d.shadow=d.head+`
uniform sampler2D uTex0,uTex1;uniform vec2 uDir;uniform float uDrop,uInit;
in vec2 vUv;out vec4 o;
void main(){
float h=textureLod(uTex0,vUv,0.).r;float best=h,bd=0.;
if(uInit<.5){float st=1.;for(int k=0;k<6;k++){vec2 s=textureLod(uTex1,vUv+uDir*st,0.).rg;float c=s.r-st*uDrop;if(c>best){best=c;bd=s.g+st*8.;}st*=4.;}}
o=vec4(best,bd,0.,1.);
}`;d.atmo=`
const vec3 BR=vec3(5.802e-6,13.558e-6,33.1e-6);
const vec3 BO=vec3(.650e-6,1.881e-6,.085e-6);
const float BM0=2.0e-5;
float mieDens(float h){h=max(h,0.);return exp(-h/1200.)+1.6*exp(-h/220.);}
`;d.skyLut=d.head+d.atmo+`
uniform float uSunEl,uCamH,uHaze;uniform vec3 uLum;
in vec2 vUv;out vec4 o;
const float RG=6360e3,RT=6460e3;
vec2 rsi(vec3 ro,vec3 rd,float r){float b=dot(ro,rd),c=dot(ro,ro)-r*r,d=b*b-c;if(d<0.)return vec2(-1.);d=sqrt(d);return vec2(-b-d,-b+d);}
vec3 dens(float h){return vec3(exp(-max(h,0.)/8000.),mieDens(h),max(0.,1.-abs(h-25000.)/15000.));}
vec3 sunOD(vec3 p,vec3 sd){float L=rsi(p,sd,RT).y;vec3 od=vec3(0.);float tp=0.;
for(int i=0;i<8;i++){float x=(float(i)+1.)/8.;float t=L*x*x;float dt=t-tp;vec3 q=p+sd*(tp+dt*.5);tp=t;od+=dens(length(q)-RG)*dt;}return od;}
void main(){
float az=(vUv.x-.5)*2.*PI;float s=vUv.y*2.-1.;float el=sign(s)*s*s*PI*.5;
vec3 rd=vec3(cos(el)*cos(az),sin(el),cos(el)*sin(az));
vec3 sd=vec3(cos(uSunEl),sin(uSunEl),0.);
vec3 ro=vec3(0.,RG+uCamH,0.);
float tmax=rsi(ro,rd,RT).y;vec2 tg=rsi(ro,rd,RG);if(tg.x>0.)tmax=tg.x;
float mu=dot(rd,sd);float pR=3./(16.*PI)*(1.+mu*mu);
float g=.78;float pM=(1.-g*g)/(4.*PI*pow(1.+g*g-2.*g*mu,1.5));
float bm=BM0*uHaze;
vec3 od=vec3(0.),L=vec3(0.);float tp=0.;
for(int i=0;i<36;i++){
float x=(float(i)+1.)/36.;float t=tmax*x*x;float dt=t-tp;vec3 p=ro+rd*(tp+dt*.5);tp=t;
vec3 d=dens(length(p)-RG)*dt;vec3 odm=od+d*.5;od+=d;
vec3 T=exp(-(BR*odm.x+bm*1.1*odm.y+BO*odm.z));
float pd=dot(p,sd);float ca=length(p-sd*pd);float vis=pd<0.?smoothstep(RG-2000.,RG+6000.,ca):1.;
vec3 so=sunOD(p,sd);vec3 Ts=exp(-(BR*so.x+bm*1.1*so.y+BO*so.z))*vis;
L+=T*Ts*(BR*d.x*pR+bm*d.y*pM+(BR*d.x+bm*d.y)*.04);
}
o=vec4(L*20.*uLum,1.);
}`;d.common=d.atmo+`
uniform vec3 uCamPos,uCamR,uCamU,uCamF;uniform float uTanFov,uAspect;uniform vec2 uProj,uJit;
uniform float uTime,uFrame;
uniform vec3 uSunDir,uSunCol,uSunColHi;uniform vec2 uSunXZ;
uniform float uHaze,uCloudy,uNight;
uniform sampler2D uHeight,uAux,uNoise,uSky,uShadow;uniform sampler3D uCloud;
uniform sampler2D uTreeSh;uniform vec4 uTsh;uniform float uTshA;
const float W=16384.,TEXN=2048.,KC=7.86e-8,CB=2700.,CT=4300.;
vec4 project(vec3 wp){vec3 v=wp-uCamPos;float z=dot(v,uCamF);vec4 c=vec4(dot(v,uCamR)/(uAspect*uTanFov),dot(v,uCamU)/uTanFov,z*uProj.x+uProj.y,z);c.xy+=uJit*c.w;return c;}
vec3 viewRay(vec2 uv){vec2 n=uv*2.-1.-uJit;return uCamF+uCamR*(n.x*uAspect*uTanFov)+uCamU*(n.y*uTanFov);}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float hg(float mu,float g){float g2=g*g;return (1.-g2)/(4.*PI*pow(1.+g2-2.*g*mu,1.5));}
vec3 skyLut(vec3 d,float lod){
float el=asin(clamp(d.y,-1.,1.));float s=sign(el)*sqrt(abs(el)/(PI*.5));
vec2 l=vec2(dot(d.xz,uSunXZ),d.z*uSunXZ.x-d.x*uSunXZ.y);
return textureLod(uSky,vec2(atan(l.y,l.x+1e-6)/(2.*PI)+.5,s*.5+.5),lod).rgb;
}
vec4 nzl(vec2 xz,float scale,float fp){return textureLod(uNoise,xz/scale,max(0.,log2(fp*512./scale)));}
float hLod(vec2 xz,float lod){return textureLod(uHeight,xz*(1./W),lod).r;}
float hCubic(vec2 xz){
vec2 st=xz*(TEXN/W)-.5;vec2 i=floor(st),f=st-i;vec2 f2=f*f,f3=f2*f;
vec2 w0=(1.-f)*(1.-f)*(1.-f)/6.,w1=(4.-6.*f2+3.*f3)/6.,w2=(1.+3.*f+3.*f2-3.*f3)/6.,w3=f3/6.;
vec2 g0=w0+w1,g1=w2+w3;
vec2 p0=(i-.5+w1/g0)/TEXN,p1=(i+1.5+w3/g1)/TEXN;
return g0.y*(g0.x*textureLod(uHeight,p0,0.).r+g1.x*textureLod(uHeight,vec2(p1.x,p0.y),0.).r)
+g1.y*(g0.x*textureLod(uHeight,vec2(p0.x,p1.y),0.).r+g1.x*textureLod(uHeight,p1,0.).r);
}
float terrainH(vec2 xz,float dist){
float hl=hLod(xz,max(0.,log2(dist/1500.)));
float h=dist<1700.?mix(hCubic(xz),hl,smoothstep(1100.,1700.,dist)):hl;
float fade=1.-smoothstep(200.,480.,dist);
if(fade>0.){float d=(textureLod(uNoise,xz/41.,0.).r-.5)*2.4+(textureLod(uNoise,xz/13.,0.).r-.5)*.8;h+=d*fade*smoothstep(1.,9.,h);}
return h;
}
float sunVis(vec3 p){vec2 s=textureLod(uShadow,p.xz*(1./W),0.).rg;float pen=1.2+s.g*.009;float v=clamp((p.y-s.r)/pen+1.,0.,1.);return v*v*(3.-2.*v);}
float cloudCov(vec2 xz){
float a=textureLod(uNoise,(xz+uTime*vec2(11.,5.))*(1./21000.),0.).r;
return smoothstep(.62-uCloudy*.3,.9-uCloudy*.3,a);
}
float cloudShadow(vec3 p){
float k=(3300.-p.y)/max(uSunDir.y,.06);
return 1.-.62*cloudCov(p.xz+uSunDir.xz*k)*smoothstep(.012,.08,uSunDir.y);
}
vec3 detailSh(vec2 xz){vec2 uv=(xz-uTsh.xy)*uTsh.z;vec2 e=abs(uv-.5);float k=1.-smoothstep(.43,.5,max(e.x,e.y));vec3 s=textureLod(uTreeSh,uv,0.).rgb;return vec3(s.rg*(uTsh.w*k),s.b*uTshA*k);}
vec3 fogT(float y0,float rdy,float t){
float a=abs(rdy)<1e-4?1e-4:rdy;float bm=BM0*uHaze*1.1;
float oR=exp(-max(y0,0.)/8000.)*(1.-exp(-a*t/8000.))*8000./a;
float oM=exp(-max(y0,0.)/1200.)*(1.-exp(-a*t/1200.))*1200./a+1.6*exp(-max(y0,0.)/220.)*(1.-exp(-a*t/220.))*220./a;
return exp(-(BR*max(oR,0.)+bm*max(oM,0.)));
}
#ifndef FOG_N
#define FOG_N 10
#endif
float fogMarch(vec3 rd,float tEnd,float dither,out vec3 Tr){
float tMax=min(tEnd,50000.);float bm=BM0*uHaze;
vec3 T=vec3(1.);float lit=0.,tot=1e-6,tp=0.;
for(int i=0;i<FOG_N;i++){
float x=(float(i)+1.)/float(FOG_N);float t1=tMax*x*x;float dt=t1-tp;float tm=tp+dt*dither;tp=t1;
vec3 p=uCamPos+rd*tm;p.y+=KC*tm*tm;
vec3 ext=BR*exp(-max(p.y,0.)/8000.)+bm*1.1*mieDens(p.y);
vec3 Ti=exp(-ext*dt);float w=T.g*(1.-Ti.g);
lit+=w*sunVis(p)*cloudShadow(p);tot+=w;T*=Ti;
}
if(tEnd>tMax)T*=fogT(uCamPos.y+rd.y*tMax,rd.y,min(tEnd-tMax,200000.));
Tr=T;return lit/tot;
}
vec3 fogColor(vec3 rd){return skyLut(normalize(vec3(rd.x,max(rd.y,0.)+.012,rd.z)),0.);}
`;d.genScatter=d.head+d.common+`
in vec2 vUv;out vec4 o;
void main(){
vec2 xz=vUv*W;float fp=.1,e=3.;
vec2 d=vec2(hCubic(xz+vec2(e,0.))-hCubic(xz-vec2(e,0.)),hCubic(xz+vec2(0.,e))-hCubic(xz-vec2(0.,e)));
vec3 n=normalize(vec3(-d.x,2.*e,-d.y));float h=hCubic(xz);
vec4 n1=nzl(xz,4100.,fp),n2=nzl(xz,517.,fp),n3=nzl(xz,61.,fp);
float sl=1.-n.y,var=n1.r;
float rock=smoothstep(.27,.47,sl+(n2.r-.5)*.25+(n3.r-.5)*.12);
float treeL=800.+(var-.5)*320.;
float fpn=nzl(xz+vec2(700.,300.),2300.,fp).r;
float able=smoothstep(.4,.24,sl)*smoothstep(treeL+60.,treeL-90.,h+(n2.r-.5)*130.)*smoothstep(5.,16.,h);
float forest=able*smoothstep(.27,.45,fpn+(n2.r-.5)*.3);
o=vec4(forest,rock,clamp(sl*2.,0.,1.),able);
}`;d.instVS=d.head+d.common+`
layout(location=0) in vec4 aPos;
layout(location=1) in vec3 aNrm;
layout(location=2) in vec4 iA;
layout(location=3) in vec4 iB;
layout(location=4) in vec4 aUv;
uniform vec4 uInst;
out vec3 vW;out vec3 vN;out vec4 vC;out vec4 vU;
void main(){
float d=length(iA.xz-uCamPos.xz);
float fade=1.-smoothstep(uInst.x,uInst.y,d);
float c=cos(iB.x),s=sin(iB.x);
vec3 l=aPos.xyz*vec3(iB.y,1.,iB.y)*iA.w*fade;
l.xz=vec2(c*l.x+s*l.z,-s*l.x+c*l.z);
vec3 n=aNrm;n.xz=vec2(c*n.x+s*n.z,-s*n.x+c*n.z);
vec3 b=iA.xyz;
float f2=1.-smoothstep(200.,480.,d);
if(f2>0.){float dd=(textureLod(uNoise,b.xz/41.,0.).r-.5)*2.4+(textureLod(uNoise,b.xz/13.,0.).r-.5)*.8;b.y+=dd*f2*smoothstep(1.,9.,b.y);}
if(uInst.z<.5||uInst.z>1.5){float sw=aPos.y*aPos.y*iA.w*.016;l.x+=sin(uTime*1.4+b.x*.07+iB.w*6.)*sw;l.z+=cos(uTime*1.1+b.z*.06+iB.w*4.)*sw*.7;b.y-=.6;}
else b.y-=iA.w*.22;
if(uInst.z>1.5){
float la=iB.w*39.;l.xz+=vec2(cos(la),sin(la))*((fract(iB.w*7.3)-.25)*.14*aPos.y*aPos.y*iA.w*fade);
if(aUv.z>.5)l+=n*(sin(uTime*2.7+aUv.w*37.+iB.w*11.)*.0035*iA.w*fade);
}
vec3 wp=b+l;
vW=wp;vN=n;vC=vec4(aPos.w,aPos.y,iB.z,iB.w);vU=aUv;
gl_Position=project(vec3(wp.x,wp.y-KC*d*d,wp.z));
}`;d.instFS=d.head+d.common+`
in vec3 vW;in vec3 vN;in vec4 vC;in vec4 vU;out vec4 o;
uniform vec4 uInst;uniform sampler2D uLeaf;
void main(){
vec3 v=vW-uCamPos;float t=length(v);vec3 rd=v/t;
if(t<15.&&uInst.z!=1.&&smoothstep(5.,15.,t)<=fract(ign(gl_FragCoord.xy)+uFrame*.618034))discard;
vec3 n,alb;float ao,wrap,side=1.,gloss=0.,thru=0.;
vec4 lt=vec4(1.);
if(uInst.z>2.5){
lt=texture(uLeaf,vU.xy,-.6);
if(vU.z>.5){
float face=abs(dot(normalize(cross(dFdx(vW),dFdy(vW))),rd));
if(lt.a<mix(.5,.26,smoothstep(25.,150.,t))+(1.-smoothstep(.06,.32,face))*.55+(fract(ign(gl_FragCoord.xy)+uFrame*.618034)-.5)*.16)discard;
}
if(uInst.w>.5){o=vec4(0.);return;}
}
if(uInst.z<.5){
n=normalize(vN);if(!gl_FrontFacing)n=-n;
float g=nzl(vW.xz*1.3+vW.y*2.1,6.,max(t*.0016,.1)).r;
alb=mix(vec3(.013,.03,.011),vec3(.03,.05,.016),vC.z)*mix(.4,1.2,vC.x)*mix(.7,1.2,vC.y)*mix(.55,1.35,g);
n=normalize(n+(g-.5)*vec3(.8,.3,.8));
ao=mix(.25,1.,vC.x)*mix(.45,1.,vC.y);wrap=.25;
}else if(uInst.z>1.5){
vec3 cn=normalize(vN);float fp2=max(t*.0016,.03);bool leafy=vU.z>.5;
if(uInst.z<2.5){
float g=nzl(vW.xz*1.7+vW.y*2.3,7.,fp2).r,rim=1.-abs(dot(cn,rd));
if(smoothstep(.33,.67,nzl(vW.xz+vW.y*vec2(.61,-.47),3.4,fp2).r)<rim*rim*.66)discard;
lt=vec4(mix(.4,.72,smoothstep(.38,.62,g)),fract(g*4.3),0.,1.);leafy=true;
if(!gl_FrontFacing){cn=-cn;lt.r*=.5;}
}
if(leafy){
float id=lt.g,sh=lt.r;
n=normalize(cn+(vec3(fract(id*7.31),fract(id*3.17),fract(id*5.73))-.5)*1.2);
vec3 green=mix(vec3(.017,.036,.01),vec3(.034,.054,.014),vC.z);
green*=mix(vec3(.78,.9,1.1),vec3(1.3,1.14,.7),smoothstep(.15,.85,fract(id*2.7+vU.w)));
vec3 gold=mix(vec3(.12,.085,.02),vec3(.1,.05,.016),fract(vC.w*17.+id*.6));
alb=mix(green,gold,smoothstep(.83,.88,vC.w)*.8)*mix(.4,1.3,sh)*mix(.85,1.15,vU.w);
alb=mix(alb,vec3(.034,.03,.024),lt.b);
ao=mix(.2,1.,vC.x)*mix(.45,1.,sh);wrap=.35;gloss=mix(.3,1.,sh)*(1.-lt.b);thru=1.-lt.b;
side=smoothstep(-.6,.3,dot(cn,uSunDir));
}else{
float g=nzl(vec2(vW.x-vW.z,vW.y*.2),1.1,fp2).r,g2=nzl(vW.xz*3.+vW.y,2.3,fp2).r;
alb=mix(vec3(.022,.019,.016),vec3(.08,.068,.055),smoothstep(.4,.62,g))*mix(.7,1.2,g2);
n=normalize(cn+(vec3(g,0.,g2)-.5)*1.4);
ao=mix(.35,1.,vC.x);wrap=.1;
}
}else{
n=normalize(cross(dFdx(vW),dFdy(vW)));if(dot(n,rd)>0.)n=-n;
float g=nzl(vW.xz+vW.y*.7,7.3,max(t*.0014,.1)).r;
alb=mix(vec3(.15,.14,.13),vec3(.27,.225,.18),vC.z)*mix(.6,1.25,g);
ao=mix(.4,1.,smoothstep(-.5,.35,vC.y));wrap=0.;
}
float vis=sunVis(vW+vec3(0.,1.,0.))*cloudShadow(vW);
float ndl=max((dot(n,uSunDir)+wrap)/(1.+wrap),0.)*side;
vec3 amb=skyLut(normalize(mix(n,vec3(0.,1.,0.),.5)),5.)*ao*(1.25+.9*uCloudy);
vec3 col=alb*(uSunCol*(ndl*vis*mix(1.,ao,.5)/PI)+amb);
if(uInst.z>1.5){
col+=alb*vec3(1.15,1.3,.6)*uSunCol*vis*(pow(max(dot(rd,uSunDir),0.),4.)*.2+.08)*mix(.4,1.,side)*vC.x*thru;
col+=uSunCol*vis*ndl*pow(max(dot(n,normalize(uSunDir-rd)),0.),30.)*.012*gloss*vC.x;
}else if(uInst.z<.5)col+=alb*uSunCol*vis*pow(max(dot(rd,uSunDir),0.),6.)*.16*vC.x;
vec3 T=fogT(uCamPos.y,rd.y,t);
col=col*T+fogColor(rd)*(1.-T);
o=vec4(col,0.);
}`;d.tshVS=d.head+`
layout(location=0) in vec4 aPos;
layout(location=2) in vec4 iA;
layout(location=3) in vec4 iB;
uniform vec4 uTsh;
uniform vec4 uShp;
uniform vec2 uSun;
out float vE;
void main(){
vec2 xz;
if(uShp.w>1.5)xz=iA.xz+vec2(aPos.x*2.-1.,aPos.y)*(iA.w*iB.y*uShp.z);
else if(uShp.w>.5)xz=aPos.xy;
else{
float L=min(iA.w/max(uShp.x,.07),120.);
float ax=aPos.x<.25?0.:aPos.x>.75?1.:uShp.y;
vec2 d=-uSun,sd=vec2(-d.y,d.x);
xz=iA.xz+d*(ax*L)+sd*(aPos.y*iA.w*iB.y*uShp.z*(1.+ax*.7));
}
vE=aPos.z;
gl_Position=vec4((xz-uTsh.xy)*uTsh.z*2.-1.,0.,1.);
}`;d.tshFS=d.head+`
in float vE;uniform vec3 uInk;out vec4 o;
void main(){o=vec4(uInk*smoothstep(0.,.55,vE),1.);}`;d.trailVS=d.head+d.common+`
layout(location=0) in vec4 aA;
layout(location=1) in vec4 aB;
out vec3 vW;out vec4 vA;
void main(){
vW=aA.xyz;vA=vec4(aA.w,aB.xyz);
float d=length(aA.xz-uCamPos.xz);
gl_Position=project(vec3(aA.x,aA.y-KC*d*d,aA.z));
}`;d.trailFS=d.head+d.common+`
in vec3 vW;in vec4 vA;out vec4 o;
void main(){
vec3 v=vW-uCamPos;float t=length(v);vec3 rd=v/t;
float e=max(1.-vA.x*vA.x,0.);
float nz=textureLod(uNoise,(vW.xz+vW.y*.7)*(1./7.),0.).r,n2=textureLod(uNoise,(vW.zx-vW.y*.4)*(1./2.3),0.).g;
float a=vA.y*pow(e,1.1)*mix(.5,1.,nz)*mix(.75,1.,n2)*smoothstep(5.,24.,t);
if(a<.004)discard;
float vis=sunVis(vW)*cloudShadow(vW);
vec3 col=uSunCol*vis*(.2+.85*hg(dot(rd,uSunDir),.5))+skyLut(vec3(0.,1.,0.),5.)*1.25;
col*=vA.w>.5?.85:.66;
if(vA.w>.5){a*=mix(.3,1.,smoothstep(.35,.65,n2))*1.3;}
vec3 T=fogT(uCamPos.y,rd.y,t);
col=col*T+fogColor(rd)*(1.-T);
o=vec4(col*a,a);
}`;d.orbVS=d.head+d.common+`
layout(location=0) in vec4 aPos;
layout(location=1) in vec3 aNrm;
layout(location=2) in vec4 iA;
layout(location=3) in vec4 iB;
uniform float uGlow;
out vec3 vW;out vec3 vL;out vec4 vI;out float vS;
void main(){
vec3 wp;
if(uGlow>.5){wp=iA.xyz+(uCamR*aPos.x+uCamU*aPos.y)*iA.w*iB.z;vL=vec3(aPos.xy,0.);vS=0.;}
else{
float a=uTime*(iB.y>.5?1.7:.45)+iB.x*6.2832;float c=cos(a),s=sin(a);
vec3 l=aPos.xyz;l.xz=vec2(c*l.x+s*l.z,-s*l.x+c*l.z);
if(iB.y<.5){float b=uTime*.33+iB.x*3.;float cb=cos(b),sb=sin(b);l.xy=vec2(cb*l.x+sb*l.y,-sb*l.x+cb*l.y);}
wp=iA.xyz+l*iA.w*iB.w;vL=l;vS=aPos.w;
}
vW=wp;vI=iB;float d=length(wp.xz-uCamPos.xz);
gl_Position=project(vec3(wp.x,wp.y-KC*d*d,wp.z));
}`;d.orbFS=d.head+d.common+`
in vec3 vW;in vec3 vL;in vec4 vI;in float vS;out vec4 o;
uniform float uGlow;
void main(){
bool shard=vI.y>.5;
vec3 hot=shard?vec3(1.,.6,.15):vec3(1.,.06,.025);
float pulse=shard?1.:.6+.4*sin(uTime*5.+vI.x*20.);
if(uGlow>.5){float g=pow(max(1.-length(vL.xy),0.),2.6);o=vec4(hot*g*pulse*(shard?3.:2.2)*vI.w,0.);return;}
vec3 n=normalize(cross(dFdx(vW),dFdy(vW)));vec3 V=normalize(uCamPos-vW);if(dot(n,V)<0.)n=-n;
float fr=pow(1.-max(dot(n,V),0.),2.5);
vec3 col;
if(shard)col=hot*(5.+16.*fr+22.*pow(max(dot(n,normalize(uSunDir+V)),0.),8.));
else col=vec3(.03,.028,.03)*(uSunCol*max(dot(n,uSunDir),0.)/PI+skyLut(n,5.))+hot*(smoothstep(.25,1.,vS)*60.*pulse+fr*5.);
o=vec4(col,0.);
}`;d.terrainVS=d.head+d.common+`
layout(location=0) in vec2 aPos;
uniform vec4 uLvl;
out vec3 vW;
void main(){
vec2 w=uLvl.xy+aPos*uLvl.z;
vec2 d=abs(w-uCamPos.xz)/uLvl.w;
float a=clamp((max(d.x,d.y)-.62)/.28,0.,1.);
w-=fract(aPos*.5)*2.*uLvl.z*a;
float dist=length(w-uCamPos.xz);
float h=terrainH(w,dist);
vW=vec3(w.x,h,w.y);
gl_Position=project(vec3(w.x,h-KC*dist*dist,w.y));
}`;d.terrainLib=`
vec3 terrainNormal(vec2 xz,float t){
vec2 d;float e;
if(t<2500.){e=max(3.,t*.002);d=vec2(hCubic(xz+vec2(e,0.))-hCubic(xz-vec2(e,0.)),hCubic(xz+vec2(0.,e))-hCubic(xz-vec2(0.,e)));}
else{e=max(8.,t*.0018);float l=log2(e/8.);d=vec2(hLod(xz+vec2(e,0.),l)-hLod(xz-vec2(e,0.),l),hLod(xz+vec2(0.,e),l)-hLod(xz-vec2(0.,e),l));}
return normalize(vec3(-d.x,2.*e,-d.y));
}
float crownAt(vec2 xz,float fp){return clamp(1.-1.35*nzl(xz,150.,fp).a,0.,1.);}
void material(vec3 p,float t,vec3 rd,float dith,inout vec3 n,out vec3 alb,out float rough,out float ao,out float snow,out float fsh){
float fp=max(t*.0014,.1);
vec4 aux=textureLod(uAux,p.xz*(1./W),0.);ao=aux.r;float curv=aux.g-.5;
vec4 n1=nzl(p.xz,4100.,fp),n2=nzl(p.xz,517.,fp),n3=nzl(p.xz,61.,fp),n4=nzl(p.xz,9.7,fp),n5=nzl(p.xz.yx+3.3,2.3,fp);
float h=p.y,sl=1.-n.y,var=n1.r;
float rock=smoothstep(.27,.47,sl+(n2.r-.5)*.25+(n3.r-.5)*.12);
float snowL=1180.+(var-.5)*520.-curv*700.;
snow=smoothstep(snowL-70.,snowL+150.,h+(n2.r-.5)*180.)*(1.-smoothstep(.46,.7,sl+(n3.r-.5)*.1));
float treeL=800.+(var-.5)*320.;
float fpn=nzl(p.xz+vec2(700.,300.),2300.,fp).r;
float forest=smoothstep(.4,.24,sl)*smoothstep(treeL+60.,treeL-90.,h+(n2.r-.5)*130.)*smoothstep(5.,16.,h)*smoothstep(.27,.45,fpn+(n2.r-.5)*.3);
float sand=smoothstep(8.,2.5,h+(n3.r-.5)*3.)*(1.-rock*.6);
vec3 cRock=mix(vec3(.15,.14,.13),vec3(.27,.225,.18),n2.r)*mix(.62,1.3,n3.r)*mix(.8,1.15,n4.r);
float st=nzl(vec2(h*2.2+n2.r*90.+n1.r*300.,(p.x+p.z)*.12),61.,fp).r;cRock*=mix(1.,mix(.62,1.25,smoothstep(.3,.7,st)),smoothstep(.3,.55,sl));
float crack=min(smoothstep(0.,.022,abs(n4.r-.5)),smoothstep(0.,.014,abs(n3.r-.52)));cRock*=mix(.42,1.,crack);
cRock=mix(cRock,vec3(.2,.185,.165)*mix(.8,1.2,n4.r),smoothstep(.5,.28,sl)*.7);
cRock*=mix(.55,1.12,smoothstep(-.12,.1,curv));
vec3 cGrass=mix(vec3(.075,.105,.028),vec3(.19,.17,.065),smoothstep(.3,.72,n2.r*.6+var*.5+h/treeL*.18-.08))*mix(.8,1.16,n3.r);
vec3 cTundra=mix(vec3(.16,.135,.08),vec3(.115,.105,.07),n3.r);
vec3 cForest=mix(vec3(.014,.036,.011),vec3(.032,.055,.017),n2.r);
vec3 cSand=mix(vec3(.43,.37,.265),vec3(.34,.295,.215),n3.r)*mix(.5,1.,smoothstep(.2,3.,h));
alb=mix(cGrass,cTundra,smoothstep(treeL-120.,treeL+260.,h));
vec2 g=(n2.gb-.5)*1.1+(n3.gb-.5)*1.8+(n4.gb-.5)*1.6+(n5.gb-.5)*1.3;
float amt=mix(.55,2.3,rock);
fsh=1.;
if(forest>.03){
#ifndef REFL
float Ht=(6.5+7.*n3.r)*smoothstep(.05,.6,forest)*(1.-smoothstep(650.,1000.,t))*mix(.3,1.,smoothstep(120.,520.,t));
if(Ht>.3){
float k=max(dot(-rd,n)/max(n.y,.3),.03);
float sTop=min(Ht/k,Ht*8.),ds=sTop/8.,s=sTop-ds*dith,sP=sTop,dP=-.5,hs=0.;
for(int i=0;i<8;i++){
float d=crownAt(p.xz-rd.xz*s,fp)*Ht-s*k;
if(d>=0.){hs=mix(sP,s,dP/(dP-d));break;}
sP=s;dP=d;s-=ds;
}
vec2 q=p.xz-rd.xz*hs;float hh=hs*k,hf=clamp(hh/Ht,0.,1.);
float c0=crownAt(q,fp);
vec2 gr=vec2(crownAt(q+vec2(.7,0.),fp),crownAt(q+vec2(0.,.7),fp))-c0;
g=mix(g,-gr*(Ht/.7)*.5+((n4.gb-.5)*2.6+(n5.gb-.5)*2.2)*smoothstep(.02,.2,hf),forest);amt=mix(amt,1.,forest);
float tanE=uSunDir.y/max(length(uSunDir.xz),.05);
float s1=crownAt(q+uSunXZ*2.2,fp)*Ht-(hh+2.2*tanE),s2=crownAt(q+uSunXZ*5.5,fp)*Ht-(hh+5.5*tanE);
fsh=1.-forest*smoothstep(-.3,.6,max(s1,s2));
alb=mix(alb,mix(vec3(.02,.016,.01),cForest*mix(.7,1.6,hf)*mix(.7,1.35,n4.r)*mix(.8,1.2,n5.r),smoothstep(0.,.12,hf)),forest);
ao*=mix(1.,mix(.3,1.,hf),forest);
}else
#endif
{
vec4 f0=nzl(p.xz,150.,fp);float crown=1.-f0.a;
vec2 fg=vec2(nzl(p.xz+vec2(1.2,0.),150.,fp).a,nzl(p.xz+vec2(0.,1.2),150.,fp).a)-f0.a;
alb=mix(alb,cForest*mix(.6,1.3,crown),forest);
g=mix(g,g*.4-fg*3.,forest);amt=mix(amt,1.,forest);
ao*=mix(1.,.6+.4*crown,forest);
}
}
{vec3 ds=detailSh(p.xz);float open=1.-smoothstep(.12,.55,forest);fsh*=1.-max(ds.r*open,ds.g);ao*=1.-ds.b*open*.6;}
alb=mix(alb,cRock,rock*(1.-forest*.7));
ao*=mix(1.,mix(.55,1.1,smoothstep(.35,.65,n4.r))*mix(.8,1.1,n5.r),rock*.8);
alb*=mix(.8,1.2,n5.r)*mix(.9,1.1,n4.r);
alb=mix(alb,cSand*mix(.9,1.1,n5.r),sand);
alb=mix(alb,vec3(.86,.89,.93),snow);
amt=mix(amt,.22,max(snow,sand*.7));
rough=mix(.92,.5,snow);
n=normalize(n+vec3(g.x,0.,g.y)*amt);
}
`;d.terrainFS=s=>d.head+(s?`#define REFL
#define FOG_N 1
`:`#define FOG_N 10
`)+d.common+d.terrainLib+`
in vec3 vW;out vec4 o;
void main(){
vec3 p=vW;
#ifdef REFL
if(p.y<0.)discard;
#endif
vec3 v=p-uCamPos;float t=length(v);vec3 rd=v/t;
vec3 ng=terrainNormal(p.xz,t);vec3 n=ng;
vec3 alb;float rough,ao,snow,fsh;
float dither=fract(ign(gl_FragCoord.xy)+uFrame*.618034);
material(p,t,rd,dither,n,alb,rough,ao,snow,fsh);
float vis=sunVis(p+vec3(0.,1.5,0.))*cloudShadow(p)*fsh;
float ndl=max(dot(n,uSunDir),0.)*smoothstep(-.06,.08,dot(ng,uSunDir));
vec3 amb=skyLut(normalize(mix(n,vec3(0.,1.,0.),.5)),5.)*ao*(1.25+.9*uCloudy);
vec3 bounce=uSunCol*max(uSunDir.y,0.)*(.07/PI)*vec3(.9,.8,.62)*(1.-n.y*.6)*ao*ao;
vec3 col=alb*(uSunCol*(ndl*vis*mix(1.,ao,.45)/PI)+amb+bounce);
#ifdef REFL
vec3 T=fogT(uCamPos.y,rd.y,t);
col=col*T+fogColor(rd)*(1.-T);
#else
vec3 hv=normalize(uSunDir-rd);float ndh=max(dot(n,hv),0.);float a2=rough*rough;a2*=a2;
float D=a2/(PI*pow(ndh*ndh*(a2-1.)+1.,2.));
col+=uSunCol*vis*ndl*D*.04*mix(.25,1.,snow);
vec3 T;float lit=fogMarch(rd,t,dither,T);
col=col*T+fogColor(rd)*(1.-T)*mix(.28,1.,lit);
#endif
o=vec4(col,0.);
}`;d.waterVS=d.head+d.common+`
layout(location=0) in vec2 aPos;
out vec3 vW;
void main(){
vec2 w=uCamPos.xz+aPos;float d2=dot(aPos,aPos);
vW=vec3(w.x,0.,w.y);
gl_Position=project(vec3(w.x,-KC*d2,w.y));
}`;d.waterFS=d.head+`#define FOG_N 8
`+d.common+`
in vec3 vW;out vec4 o;
uniform sampler2D uRefl;uniform vec2 uRes;
void main(){
vec3 p=vec3(vW.x,0.,vW.z);vec3 v=p-uCamPos;float t=length(v);vec3 rd=v/t;
float depth=-hLod(p.xz,max(0.,log2(t/3000.)));
if(depth<-4.){o=vec4(0.);return;}
float fp=t*.0014/max(-rd.y,.15);
vec2 g=vec2(0.);
g+=(nzl(p.xz+uTime*vec2(3.1,1.7),1100.,fp).gb-.5)*.9;
g+=(nzl(p.xz+uTime*vec2(-2.6,2.2),370.,fp).gb-.5)*.9;
g+=(nzl(p.xz+uTime*vec2(2.2,-1.5),117.,fp).gb-.5)*.8;
g+=(nzl(p.xz+uTime*vec2(-1.4,1.9),37.,fp).gb-.5)*.7;
g+=(nzl(p.xz+uTime*vec2(.9,1.3),11.,fp).gb-.5)*.5;
g+=(nzl(p.xz+uTime*vec2(-.7,.5),3.7,fp).gb-.5)*.4;
g+=(nzl(p.xz+uTime*vec2(.45,-.4),1.3,fp).gb-.5)*.28;
float gust=smoothstep(.34,.68,nzl(p.xz*vec2(1.,.55)+uTime*vec2(5.,2.5),2300.,fp).r);
float calm=mix(.3,1.,smoothstep(1.,40.,depth))*mix(.5,1.18,gust);
vec3 n=normalize(vec3(-g.x*.42*calm,1.,-g.y*.42*calm));
float ndv=max(dot(n,-rd),.05);
float F=.02+.98*pow(1.-ndv,5.);
vec3 r=reflect(rd,n);r.y=abs(r.y);
vec3 m1=vec3(r.x,-r.y,r.z);
vec2 a1=vec2(dot(m1,uCamR)/uAspect,dot(m1,uCamU))/(max(dot(m1,uCamF),.05)*uTanFov);
vec2 a0=vec2(dot(rd,uCamR)/uAspect,dot(rd,uCamU))/(max(dot(rd,uCamF),.05)*uTanFov);
vec2 ruv=gl_FragCoord.xy/uRes+clamp((a1-a0)*.35,-.12,.12);
vec3 refl=textureLod(uRefl,clamp(ruv,.003,.997),clamp(log2(1.+t/700.)-.5,0.,3.5)).rgb;
vec3 sigma=vec3(.36,.075,.05);
float path=depth/max(-refract(rd,n,.75).y,.3);
vec3 trans=exp(-sigma*path);
float vis=sunVis(vec3(p.x,.5,p.z))*cloudShadow(p);
{vec3 ds=detailSh(p.xz);vis*=1.-max(ds.r,ds.g);}
vec3 Ein=uSunCol*max(uSunDir.y,0.)*vis+skyLut(vec3(0.,1.,0.),5.)*PI*.8;
vec3 bedAlb=mix(vec3(.42,.37,.27),vec3(.2,.19,.15),nzl(p.xz,83.,fp).r);
vec3 body=bedAlb*Ein*(1./PI)*exp(-sigma*depth)*trans+Ein*(1./PI)*vec3(.004,.02,.026)*(1.-trans);
vec3 col=mix(body,refl,F);
float rough=mix(.035,.21,smoothstep(50.,9000.,t));
vec3 hv=normalize(uSunDir-rd);float ndh=max(dot(n,hv),0.);float a2=rough*rough;
float D=a2/(PI*pow(ndh*ndh*(a2-1.)+1.,2.));
float Fh=.02+.98*pow(1.-max(dot(hv,-rd),0.),5.);
col+=min(uSunCol*vis*D*Fh/(4.*ndv+.02),vec3(700.));
float fn=nzl(p.xz+uTime*vec2(.6,.4),23.,fp).r;
float shore=smoothstep(1.5,.1,depth+(fn-.5)*1.4+.35*sin(uTime*.8+p.x*.05+p.z*.04))*smoothstep(-.6,.05,depth);
col=mix(col,vec3(.8)*Ein*(1./PI),shore*.85);
float dither=fract(ign(gl_FragCoord.xy)+uFrame*.618034);
vec3 T;float lit=fogMarch(rd,t,dither,T);
col=col*T+fogColor(rd)*(1.-T)*mix(.28,1.,lit);
o=vec4(col,0.);
}`;d.skyFS=s=>d.head+(s?`#define REFL
#define CLOUD_N 10
#define FOG_N 1
#define AUR_N 4
#define AUR_K 1.2
`:`#define CLOUD_N 30
#define FOG_N 8
#define AUR_N 8
#define AUR_K 1.2
`)+d.common+`
in vec2 vUv;out vec4 o;
uniform float uStars;
float cloudDens(vec3 p,float cov,bool hi){
float hn=(p.y-CB)/(CT-CB);if(hn<0.||hn>1.)return 0.;
float top=mix(.36,1.,cov);
float prof=smoothstep(0.,.07,hn)*smoothstep(top,top*.28,hn);
vec3 q=(p+vec3(uTime*11.,0.,uTime*5.))*(1./7000.);
float base=textureLod(uCloud,q,0.).r*prof;
float d=clamp((base-(1.-cov))/max(cov,.01),0.,1.)*cov;
if(hi&&d>0.){float e=textureLod(uCloud,q*4.7,0.).g;float k=(1.-e)*.42;d=clamp((d-k)/(1.-k),0.,1.);}
return d;
}
float aurD(vec2 p,vec2 A,vec2 B,float v0,float wide,float fine,float row){
float u=dot(p,A);
return dot(p,B)-v0-(textureLod(uNoise,vec2(u*(1./1300.)+uTime*.0011,row),0.).r-.5)*wide-(textureLod(uNoise,vec2(u*(1./250.),row+.34),0.).r-.5)*fine;
}
vec3 aurora(vec3 rd,float dith){
if(rd.y<.02)return vec3(0.);
vec2 m=normalize(uSunDir.xz);vec2 B=vec2(.616*m.x+.788*m.y,-.788*m.x+.616*m.y),A=vec2(-B.y,B.x);
float t0=(95000.-uCamPos.y)/rd.y,dt=165000./rd.y/float(AUR_N);
float dv=165.*dot(rd.xz,B)/rd.y,du=165.*dot(rd.xz,A)/rd.y;
float sp=dv/float(AUR_N),lim=2./float(AUR_N);
vec3 acc=vec3(0.);
for(int i=0;i<=AUR_N;i++){
float fi=(float(i)+dith-.5)/float(AUR_N),t=t0+dt*(float(i)+dith-.5);if(t>1400000.)break;
vec2 p=(uCamPos.xz+rd.xz*t)*.001;float u=dot(p,A);
for(int k=0;k<2;k++){
float d=k==0?aurD(p,A,B,230.,190.,46.,.37):aurD(p,A,B,440.,260.,60.,.12);
float w=(k==0?150.:260.)+1.2*sp*sp,g=exp(-d*d/w)*sqrt(150./w);
if(g<.004)continue;
float c=clamp(d/(abs(dv)>1e-3?dv:1e-3),-lim,lim),fc=fi-c,uc=u-c*du;
float rays=textureLod(uNoise,vec2(uc*(1./52.)+uTime*.006,k==0?.81:.57),0.).r;
float lively=smoothstep(.28,.6,textureLod(uNoise,vec2(uc*(1./760.)-uTime*.0021,k==0?.23:.66),0.).r);
acc+=mix(vec3(.1,1.,.42),vec3(.5,.2,.9),smoothstep(.1,.62,fc))*smoothstep(0.,.05,fc)*exp(-max(fc,0.)*3.3)*lively*g*(.2+1.9*rays*rays)*(k==0?1.:.7);
}
}
return acc*(6./float(AUR_N))*smoothstep(.02,.1,rd.y);
}
float hash13(vec3 p){uvec3 u=uvec3(ivec3(floor(p))+ivec3(8192));uint h=u.x*73856093u^u.y*19349663u^u.z*83492791u;h^=h>>13u;h*=0x5bd1e995u;h^=h>>15u;return float(h)*(1./4294967296.);}
void main(){
vec3 rd=normalize(viewRay(vUv));
float dither=fract(ign(gl_FragCoord.xy)+uFrame*.618034);
vec3 sky=skyLut(rd,0.);
float mu=dot(rd,uSunDir);
#ifndef REFL
vec3 Tn;float lit=fogMarch(rd,42000.,dither,Tn);
sky*=1.-(1.-dot(Tn,vec3(.3,.5,.2)))*(1.-lit)*.75;
if(uStars>.001){
float mw=uNight*exp(-pow(dot(rd,vec3(.35,.5,-.79))*4.6,2.))*(.35+.65*textureLod(uNoise,rd.xz*1.3+rd.y*.7,0.).r);
vec3 q=rd*230.;float h=hash13(q);vec3 f=fract(q)-.5;float thr=mix(.992,.978-.016*mw,uNight),sb=clamp((h-thr)/(1.-thr),0.,1.);
float tw=.75+.25*sin(uTime*(2.+h*6.)+h*90.);
sky+=mix(vec3(.85,.93,1.),vec3(1.,.8,.58),fract(h*71.))*step(thr,h)*smoothstep(.3,0.,length(f))*uStars*mix((.4+h)*.012,(.05+1.6*sb*sb*sb)*tw,uNight)*smoothstep(-.02,.2,rd.y);
sky+=vec3(.5,.6,.85)*mw*.012;
}
if(uNight>.01)sky+=aurora(rd,dither)*uNight*AUR_K;
float ang=acos(clamp(mu,-1.,1.));float sr=mix(.0082,.017,uNight);
vec3 sun=uSunCol*mix(230.,30.,uNight)*smoothstep(sr,sr*.8,ang)*(1.-mix(.45,.1,uNight)*min(ang/sr,1.));
if(uNight>.5&&ang<sr){
vec3 ma=normalize(cross(uSunDir,vec3(0.,1.,0.)));vec3 mb=cross(ma,uSunDir);vec2 m=vec2(dot(rd,ma),dot(rd,mb))/sr;
sun*=mix(.4,1.,smoothstep(.4,.58,textureLod(uNoise,m*.075+vec2(.31,.67),0.).r));
}
#else
vec3 sun=vec3(0.);
if(uNight>.01)sky+=aurora(rd,.5)*uNight*AUR_K;
#endif
vec3 ambZ=textureLod(uSky,vec2(.25,.95),5.).rgb,ambH=textureLod(uSky,vec2(.25,.6),5.).rgb;
float cc=9000.-uCamPos.y;float tc=2.*cc/(rd.y+sqrt(rd.y*rd.y+4.*KC*cc));
if(tc<160000.){
vec2 cp=uCamPos.xz+rd.xz*tc+uTime*vec2(30.,12.);
float cn=textureLod(uNoise,cp*vec2(1./90000.,1./31000.),0.).r*textureLod(uNoise,cp*(1./23000.)+.3,0.).r;
float ca=smoothstep(.2,.42,cn)*.42*(1.-smoothstep(60000.,160000.,tc));
sky=mix(sky,uSunColHi*(hg(mu,.55)*1.3+.045)+ambZ*.4,ca);
}
vec3 L=vec3(0.);float T=1.;
float c0=CB-uCamPos.y,c1=CT-uCamPos.y;
float t0=2.*c0/(rd.y+sqrt(rd.y*rd.y+4.*KC*c0)),t1=2.*c1/(rd.y+sqrt(rd.y*rd.y+4.*KC*c1));
if(t0<110000.&&c0>0.){
t1=min(t1,t0+18000.);float span=t1-t0,tp=t0,tF=-1.;
float ph=.75*hg(mu,.72)+.25*hg(mu,-.2);
for(int i=0;i<CLOUD_N;i++){
float x=(float(i)+1.)/float(CLOUD_N);float tn=t0+span*pow(x,1.35);float dt=tn-tp;float t=tp+dt*dither;tp=tn;
vec3 p=uCamPos+rd*t;p.y+=KC*t*t;
float cov=cloudCov(p.xz);
if(cov>.01){
float d=cloudDens(p,cov,true);
if(d>.004){
float od=0.,ls=90.;vec3 lp=p;
#ifdef REFL
for(int j=0;j<2;j++){lp+=uSunDir*ls*2.;od+=cloudDens(lp,cloudCov(lp.xz),false)*ls*2.;ls*=3.;}
#else
for(int j=0;j<4;j++){lp+=uSunDir*ls;od+=cloudDens(lp,cloudCov(lp.xz),false)*ls;ls*=2.;}
#endif
float tau=od*.011;float hn=clamp((p.y-CB)/(CT-CB),0.,1.);
float e=max(exp(-tau),.6*exp(-tau*.22));
vec3 S=uSunColHi*e*mix(ph,.0796,clamp(tau*.45,0.,.82))*2.1+mix(ambH,ambZ,hn)*.9*mix(.6,1.,hn);
float Ti=exp(-d*.011*dt);
L+=T*(1.-Ti)*S;T*=Ti;if(tF<0.)tF=t;
if(T<.03)break;
}
}
}
if(tF>0.){vec3 Tf=fogT(uCamPos.y,rd.y,tF);L=L*Tf+skyLut(rd,0.)*(1.-Tf)*(1.-T);}
}
o=vec4(min((sky+sun)*T+L,vec3(5000.)),.25);
}`;d.planeVS=d.head+d.common+`
layout(location=0) in vec2 aPos;
uniform vec3 uPlanePos;
void main(){gl_Position=project(uPlanePos+(uCamR*aPos.x+uCamU*aPos.y)*9.);}`;d.planeFS=d.head+d.common+`
uniform vec3 uPlanePos,uPlaneR,uPlaneU,uPlaneF;uniform float uBoost;uniform vec2 uRes;
out vec4 o;
float sdEll(vec3 p,vec3 r){float k0=length(p/r);float k1=length(p/(r*r));return k0*(k0-1.)/(k1+1e-5);}
float sdEl2(vec2 p,vec2 r){float k0=length(p/r);float k1=length(p/(r*r));return k0*(k0-1.)/(k1+1e-5);}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
vec2 mapP(vec3 p){
vec3 q=vec3(abs(p.x),p.y,p.z);
float fus=sdEll(p-vec3(0.,0.,.3),vec3(.66,.6,5.4));
float pod=sdEll(q-vec3(.74,-.12,-1.9),vec3(.36,.33,2.3));
float body=max(smin(fus,pod,.35),-(p.z+4.55));
float sp=clamp(q.x/5.6,0.,1.);float ch=mix(1.7,.5,sp);
float wing=max(sdEl2(vec2(p.z+.5+q.x*.45-(1.7-ch)*.3,p.y+.14-q.x*.05),vec2(ch,mix(.13,.055,sp))),q.x-5.6);
vec2 fd=vec2(.6,.8);vec2 fo=q.xy-vec2(.18,.12);float fs=dot(fo,fd),fc=dot(fo,vec2(-fd.y,fd.x));
float fl=clamp(fs/2.3,0.,1.);float fch=mix(.9,.38,fl);
float fin=max(max(sdEl2(vec2(p.z+3.9+fs*.55-(.9-fch)*.4,fc),vec2(fch,.075)),fs-2.3),-fs-.3);
float d=smin(smin(body,wing,.12),fin,.08);
float m=1.;
float can=sdEll(p-vec3(0.,.33,1.75),vec3(.37,.36,1.45));
if(can<d)m=2.;
d=smin(d,can,.06);
if(p.z<-4.5&&length(p.xy)<.5)m=3.;
return vec2(d,m);
}
void main(){
vec3 rd=normalize(viewRay(gl_FragCoord.xy/uRes));
vec3 oc=uCamPos-uPlanePos;
vec3 lo=vec3(dot(oc,uPlaneR),dot(oc,uPlaneU),dot(oc,uPlaneF)),ld=vec3(dot(rd,uPlaneR),dot(rd,uPlaneU),dot(rd,uPlaneF));
float b=dot(lo,ld),c=dot(lo,lo)-46.;float disc=b*b-c;if(disc<0.)discard;
float sq=sqrt(disc);float t=max(-b-sq,0.),te=-b+sq;float mat=0.;bool hit=false;
for(int i=0;i<80;i++){vec2 m=mapP(lo+ld*t);if(m.x<.004){mat=m.y;hit=true;break;}t+=m.x*.75;if(t>te)break;}
if(!hit)discard;
vec3 pl=lo+ld*t;vec2 e=vec2(.012,0.);
vec3 nl=normalize(vec3(mapP(pl+e.xyy).x-mapP(pl-e.xyy).x,mapP(pl+e.yxy).x-mapP(pl-e.yxy).x,mapP(pl+e.yyx).x-mapP(pl-e.yyx).x));
vec3 n=nl.x*uPlaneR+nl.y*uPlaneU+nl.z*uPlaneF;
vec3 V=-rd;float ndv=max(dot(n,V),.02);
float vis=sunVis(uPlanePos)*cloudShadow(uPlanePos);
vec3 alb=vec3(.74,.75,.77);float rough=.3,f0=.05;vec3 emis=vec3(0.);
vec3 q=vec3(abs(pl.x),pl.y,pl.z);
if(mat<1.5){
float under=smoothstep(.04,-.12,nl.y);
alb=mix(alb,vec3(.1,.11,.13),under*.85);
float tip=smoothstep(4.3,4.45,q.x)+smoothstep(1.3,1.45,dot(q.xy-vec2(.18,.12),vec2(.6,.8)))*step(pl.z,-3.);
float stripe=smoothstep(.07,.035,abs(pl.y-.1))*step(abs(pl.z-.2),4.)*step(q.x,.8);
alb=mix(alb,vec3(.95,.16,.025),clamp(tip+stripe,0.,1.)*(1.-under));
alb=mix(alb,vec3(.035),smoothstep(4.9,5.2,pl.z));
emis=uNight*smoothstep(5.2,5.5,q.x)*(pl.x>0.?vec3(.08,1.,.22):vec3(1.,.07,.04))*26.;
}else if(mat<2.5){alb=vec3(.012,.014,.018);rough=.07;f0=.09;}
else{alb=vec3(.02);emis=mix(vec3(1.,.42,.1)*16.,vec3(.55,.8,1.)*110.,uBoost)*max(1.2-length(pl.xy)*2.4,0.);}
float ndl=max(dot(n,uSunDir),0.);
float occ=.5+.5*smoothstep(-.7,.4,nl.y);
vec3 amb=skyLut(normalize(mix(n,vec3(0.,1.,0.),.25)),5.);
vec3 env=skyLut(reflect(rd,n),1.+rough*5.);
float F=f0+(1.-f0)*pow(1.-ndv,5.);
vec3 hv=normalize(uSunDir+V);float ndh=max(dot(n,hv),0.);float a2=rough*rough;a2*=a2;
float D=a2/(PI*pow(ndh*ndh*(a2-1.)+1.,2.));
vec3 col=alb*(uSunCol*ndl*vis/PI+amb*occ)*(1.-F)+env*F*occ+uSunCol*vis*ndl*min(D,60.)*F*.25+emis;
float z=t*dot(rd,uCamF);
gl_FragDepth=(uProj.x+uProj.y/z)*.5+.5;
o=vec4(col,1.);
}`;d.gateVS=d.head+d.common+`
layout(location=0) in vec2 aPos;
uniform vec4 uGate,uGateN;uniform float uTube,uDisc;
out vec3 vN;out vec3 vWp;out float vR;
void main(){
vec3 n=uGateN.xyz;vec3 e1=normalize(cross(n,vec3(0.,1.,0.)));vec3 e2=cross(n,e1);
vec3 rad=cos(aPos.x)*e1+sin(aPos.x)*e2;vec3 wp;
if(uDisc>.5){wp=uGate.xyz+rad*uGate.w*aPos.y;vN=n;vR=aPos.y;}
else{vec3 nn=cos(aPos.y)*rad+sin(aPos.y)*n;wp=uGate.xyz+rad*uGate.w+nn*uTube;vN=nn;vR=1.;}
vWp=wp;float d=length(wp.xz-uCamPos.xz);
gl_Position=project(vec3(wp.x,wp.y-KC*d*d,wp.z));
}`;d.gateFS=d.head+d.common+`
in vec3 vN;in vec3 vWp;in float vR;out vec4 o;
uniform vec3 uColor;uniform float uDisc;
void main(){
if(uDisc>.5){float rim=pow(vR,9.);float pulse=.5+.5*sin(uTime*3.2-vR*10.);float a=.003+.26*rim+.01*vR*pulse+.55*(1.-smoothstep(0.,.055,vR));o=vec4(uColor*a*.1,0.);}
else{vec3 V=normalize(uCamPos-vWp);float fr=pow(1.-abs(dot(normalize(vN),V)),2.);o=vec4(uColor*(.7+.6*fr),0.);}
}`;d.taa=d.head+d.common+`
in vec2 vUv;out vec4 o;
uniform sampler2D uTex0,uTex1,uTex2;
uniform vec3 uPCamPos,uPCamR,uPCamU,uPCamF;uniform float uPTanFov,uReset;uniform vec2 uInRes,uOutRes;
uniform vec3 uPlanePos,uPlaneR,uPlaneU,uPlaneF,uQPlanePos,uQPlaneR,uQPlaneU,uQPlaneF;
float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
vec4 hist(vec2 uv){
vec2 sp=uv*uOutRes;vec2 t1=floor(sp-.5)+.5;vec2 f=sp-t1;
vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f);
vec2 w12=w1+w2;vec2 p0=(t1-1.)/uOutRes,p3=(t1+2.)/uOutRes,p12=(t1+w2/w12)/uOutRes;
vec4 r=texture(uTex2,p12)*(w12.x*w12.y)+texture(uTex2,vec2(p12.x,p0.y))*(w12.x*w0.y)+texture(uTex2,vec2(p0.x,p12.y))*(w0.x*w12.y)
+texture(uTex2,vec2(p3.x,p12.y))*(w3.x*w12.y)+texture(uTex2,vec2(p12.x,p3.y))*(w12.x*w3.y);
float ws=w12.x*w12.y+w12.x*w0.y+w0.x*w12.y+w3.x*w12.y+w12.x*w3.y;
return max(r/ws,vec4(0.));
}
void main(){
vec2 juv=vUv+uJit*.5;vec2 ipx=juv*uInRes;ivec2 lim=ivec2(uInRes)-1;
ivec2 ip=clamp(ivec2(floor(ipx)),ivec2(0),lim);vec2 dd=ipx-(vec2(ip)+.5);
vec4 cn=texelFetch(uTex0,ip,0);
vec3 cur=texture(uTex0,juv).rgb;
vec3 mn=cn.rgb,mx=cn.rgb;
ivec2 dp=ip;bool pln=cn.a>.5;
for(int k=0;k<4;k++){ivec2 of=k==0?ivec2(1,0):k==1?ivec2(-1,0):k==2?ivec2(0,1):ivec2(0,-1);ivec2 jp=clamp(ip+of,ivec2(0),lim);vec4 s=texelFetch(uTex0,jp,0);mn=min(mn,s.rgb);mx=max(mx,s.rgb);if(!pln&&s.a>.5){pln=true;dp=jp;}}
mn=min(mn,cur);mx=max(mx,cur);
float d=texelFetch(uTex1,dp,0).r;
vec2 puv=vUv;bool ok=true;
{
float z=d>=1.?1e7:uProj.y/(2.*d-1.-uProj.x);
vec3 wp=uCamPos+viewRay(juv)*z;
if(pln){vec3 l=wp-uPlanePos;wp=uQPlanePos+uQPlaneR*dot(l,uPlaneR)+uQPlaneU*dot(l,uPlaneU)+uQPlaneF*dot(l,uPlaneF);}
vec3 v=wp-uPCamPos;float pz=dot(v,uPCamF);
puv=vec2(dot(v,uPCamR)/(pz*uAspect*uPTanFov),dot(v,uPCamU)/(pz*uPTanFov))*.5+.5;
ok=pz>0.;
}
ok=ok&&all(greaterThan(puv,vec2(0.)))&&all(lessThan(puv,vec2(1.)))&&uReset<.5;
vec4 hs=hist(puv);
bool sky=!pln&&abs(cn.a-.25)<.03&&abs(hs.a-.25)<.004;
if(sky){vec3 e=(mx-mn)*1.25+mx*.04;mn-=e;mx+=e;}
vec3 h=clamp(hs.rgb,mn,mx);
float r=uOutRes.x/uInRes.x;
float conf=exp(-dot(dd,dd)*r*r*1.6);
float w=ok?mix(.045,.2,conf)*(sky?.6:1.):1.;
float off=length(hs.rgb-h)/(lum(hs.rgb)+lum(h)+.02);
w=max(w,smoothstep(.12,.6,off));
float wc=w/(1.+lum(cur)),wh=(1.-w)/(1.+lum(h));
o=vec4((cur*wc+h*wh)/(wc+wh),pln?1.:cn.a);
}`;d.down=d.head+`
in vec2 vUv;out vec4 o;uniform sampler2D uTex0;uniform vec2 uPx;uniform float uKaris;
void main(){
vec3 a=texture(uTex0,vUv+uPx*vec2(-1.,-1.)).rgb,b=texture(uTex0,vUv+uPx*vec2(1.,-1.)).rgb,c=texture(uTex0,vUv+uPx*vec2(-1.,1.)).rgb,d=texture(uTex0,vUv+uPx*vec2(1.,1.)).rgb;
if(uKaris>.5){float wa=1./(1.+dot(a,vec3(.2126,.7152,.0722))),wb=1./(1.+dot(b,vec3(.2126,.7152,.0722))),wc=1./(1.+dot(c,vec3(.2126,.7152,.0722))),wd=1./(1.+dot(d,vec3(.2126,.7152,.0722)));o=vec4((a*wa+b*wb+c*wc+d*wd)/(wa+wb+wc+wd),1.);}
else o=vec4((a+b+c+d)*.25,1.);
}`;d.up=d.head+`
in vec2 vUv;out vec4 o;uniform sampler2D uTex0;uniform vec2 uPx;
void main(){
vec3 s=texture(uTex0,vUv).rgb*4.;
s+=(texture(uTex0,vUv+uPx*vec2(1.,0.)).rgb+texture(uTex0,vUv-uPx*vec2(1.,0.)).rgb+texture(uTex0,vUv+uPx*vec2(0.,1.)).rgb+texture(uTex0,vUv-uPx*vec2(0.,1.)).rgb)*2.;
s+=texture(uTex0,vUv+uPx).rgb+texture(uTex0,vUv-uPx).rgb+texture(uTex0,vUv+uPx*vec2(1.,-1.)).rgb+texture(uTex0,vUv+uPx*vec2(-1.,1.)).rgb;
o=vec4(s*(1./16.),1.);
}`;d.lum=d.head+`
in vec2 vUv;out vec4 o;uniform sampler2D uTex0,uTex1;uniform float uRate;
void main(){
float s=0.,ws=0.;
for(int y=0;y<6;y++)for(int x=0;x<6;x++){vec2 q=(vec2(float(x),float(y))+.5)/6.;float w=1.-.6*length(q-.5);vec3 c=texture(uTex0,q).rgb;s+=w*log(max(dot(c,vec3(.2126,.7152,.0722)),1e-4));ws+=w;}
float l=exp(s/ws);float p=texture(uTex1,vec2(.5)).r;
o=vec4(uRate>=1.?l:mix(p,l,uRate),0.,0.,1.);
}`;d.composite=d.head+`
in vec2 vUv;out vec4 o;
uniform sampler2D uTex0,uTex1,uTex2;uniform float uExp,uBlur,uFade,uBloomK,uNight;uniform vec3 uTint;
vec3 tonemap(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){
vec3 c=texture(uTex0,vUv).rgb;
if(uBlur>.002){vec2 dir=vUv-.5;float k=dot(dir,dir)*4.*uBlur;vec3 a=c;for(int i=1;i<6;i++)a+=texture(uTex0,vUv-dir*k*float(i)*.2).rgb;c=a*(1./6.);}
c=mix(c,texture(uTex1,vUv).rgb*uBloomK,.07);
float L=texture(uTex2,vec2(.5)).r;
c*=uExp*.2/pow(clamp(L,mix(.004,.035,uNight),8.),.86)*mix(1.,.5,uNight);
float m=max(c.r,max(c.g,c.b));c=mix(c,vec3(m),smoothstep(1.5,12.,m)*.35);
c=tonemap(c*.82);
float l=dot(c,vec3(.2126,.7152,.0722));
c=mix(vec3(l),c,1.07);
c=mix(c,c*c*(3.-2.*c),.22);
c*=mix(vec3(.96,1.,1.06),vec3(1.04,1.,.95),smoothstep(0.,.7,l));
if(uNight>.01){float ln=dot(c,vec3(.2126,.7152,.0722));c=mix(c,mix(vec3(ln),c,.72)*vec3(.82,.94,1.14),uNight);}
c=mix(c,uTint,uFade);
o=vec4(pow(max(c,0.),vec3(1./2.2)),1.);
}`;d.final=d.head+`
in vec2 vUv;out vec4 o;
uniform sampler2D uTex0;uniform vec2 uPx;uniform float uTime,uSharp;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){
vec2 d=vUv-.5;float r2=dot(d,d);
vec2 ca=d*r2*.006;
vec3 c=vec3(texture(uTex0,vUv+ca).r,texture(uTex0,vUv).g,texture(uTex0,vUv-ca).b);
vec3 nb=(texture(uTex0,vUv+vec2(uPx.x,0.)).rgb+texture(uTex0,vUv-vec2(uPx.x,0.)).rgb+texture(uTex0,vUv+vec2(0.,uPx.y)).rgb+texture(uTex0,vUv-vec2(0.,uPx.y)).rgb)*.25;
c+=(c-nb)*uSharp;
c*=1.-r2*.55;
c+=(h21(gl_FragCoord.xy+fract(uTime)*91.7)-.5)*.022;
o=vec4(c,1.);
}`;(function(){const s={};fo.Engine=s;const _e=16384,A=2048,I=8,b=256,et=9,V=.9,ze={uHeight:0,uAux:1,uNoise:2,uCloud:3,uSky:4,uShadow:5,uRefl:6,uTex0:7,uTex1:8,uTex2:9,uTreeSh:10,uLeaf:11};s.W=_e,s.SUN_AZ=V,s.skip={};let e,Ae,ce=!1,Be=0,he=0;s.onLost=s.onRestored=()=>{},s.isReady=()=>ce&&!e.isContextLost();const l={},C={},P={};let G=null,w,X,j,D,Q,be,Pe,De,Ke,pe,Le,we,Qe,We,tt,oe,me,ot,He=null;const n={};let ee=0,Te=0,xe=0,Ce=0,Bt=1.5,mt=0,pt=0,de=1,vt=!0,Gt=0,Oe=0,xt=0,wt=!0,dt=!0,ho=null,Ye=null;const Je=[];function Ie(r,u,m){const x=(R,q)=>{const F=e.createShader(R);if(e.shaderSource(F,q),e.compileShader(F),!e.getShaderParameter(F,e.COMPILE_STATUS)){const W=e.getShaderInfoLog(F)||"",E=/ERROR: \d+:(\d+)/.exec(W);let U="";if(E){const ne=q.split(`
`),re=+E[1];U=`
>> `+(ne[re-1]||"").slice(0,300)}throw new Error('Shader "'+m+'" failed: '+W.slice(0,300)+U)}return F},M=e.createProgram(),p=x(e.VERTEX_SHADER,r),c=x(e.FRAGMENT_SHADER,u);if(e.attachShader(M,p),e.attachShader(M,c),e.linkProgram(M),e.deleteShader(p),e.deleteShader(c),!e.getProgramParameter(M,e.LINK_STATUS)){const R=e.getProgramInfoLog(M);throw new Error('Link "'+m+'" failed: '+R)}const f={},k=e.getProgramParameter(M,e.ACTIVE_UNIFORMS);for(let R=0;R<k;R++){const q=e.getActiveUniform(M,R);f[q.name.replace(/\[0\]$/,"")]=e.getUniformLocation(M,q.name)}e.useProgram(M);for(const R in ze)f[R]&&e.uniform1i(f[R],ze[R]);return{p:M,u:f,name:m}}function S(r,u,m,x,M,p){const c=r.u[u];c!=null&&(m.length!==void 0?m.length===2?e.uniform2fv(c,m):m.length===3?e.uniform3fv(c,m):e.uniform4fv(c,m):x===void 0?e.uniform1f(c,m):M===void 0?e.uniform2f(c,m,x):p===void 0?e.uniform3f(c,m,x,M):e.uniform4f(c,m,x,M,p))}function Xe(r,u,m,x,M,p){p=p||{};const c=e.createTexture();return e.bindTexture(e.TEXTURE_2D,c),e.texImage2D(e.TEXTURE_2D,0,m,r,u,0,x,M,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,p.min||e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,p.mag||e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,p.wrapS||p.wrap||e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,p.wrapT||p.wrap||e.CLAMP_TO_EDGE),c.w=r,c.h=u,c}function ct(r,u,m){const x=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,x),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0),u&&e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,u,0),m&&e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,m);const M=e.checkFramebufferStatus(e.FRAMEBUFFER);if(M!==e.FRAMEBUFFER_COMPLETE)throw new Error("Framebuffer incomplete: 0x"+M.toString(16));return x}function Ee(r,u,m){e.activeTexture(e.TEXTURE0+r),e.bindTexture(m||e.TEXTURE_2D,u)}function Ze(){e.bindVertexArray(w),e.drawArrays(e.TRIANGLES,0,3)}function Mo(r,u){let m=1,x=0;for(;r>0;)m/=u,x+=m*(r%u),r=Math.floor(r/u);return x}const Se=(r,u,m=0)=>Math.sqrt(r*r+u*u+m*m),At=(r,u,m)=>Math.min(m,Math.max(u,r)),Ro=(r,u,m)=>{const x=At((m-r)/(u-r),0,1);return x*x*(3-2*x)},Lt=[5802e-9,13558e-9,331e-7],Go=[65e-8,1881e-9,85e-9],nt=2e-5,Ko=r=>Math.exp(-r/1200)+1.6*Math.exp(-r/220);function Lo(r,u,m){const p=636e4+r,c=Math.cos(u),f=Math.sin(u),k=p*f,R=-k+Math.sqrt(k*k-(p*p-646e4*646e4)),q=f<0?Ro(6358e3,6366e3,p*c):1;let F=0,W=0,E=0,U=0;const ne=48;for(let z=0;z<ne;z++){const ae=(z+1)/ne,T=R*ae*ae,K=T-U,ue=U+K*.5;U=T;const Y=Math.max(Se(c*ue,p+f*ue)-636e4,0);F+=Math.exp(-Y/8e3)*K,W+=Ko(Y)*K,E+=Math.max(0,1-Math.abs(Y-25e3)/15e3)*K}const re=nt*m*1.1;return[0,1,2].map(z=>Math.exp(-(Lt[z]*F+re*W+Go[z]*E))*q)}s.sunTransmit=Lo;const Eo=786e-10;s.opts={cullF:!0,cullO:!0,cullW:!0,waterFirst:!0,trees:!0,rocks:!0,treeRange:1500,shadows:!0,trails:!0};const Ho=()=>({tAll:0,tDrawn:0,tFrustum:0,tHidden:0,tWater:0,cAll:0,cDrawn:0,cFrustum:0,cHidden:0,trees:0,rocks:0,orbs:0,tris:0,shTrees:0,dropped:0});s.stats=Ho();const Co=Ho();let no=null,mo=null;function Uo(){no=[G],mo=[G];for(let r=A>>1;r>=4;r>>=1){const u=no[no.length-1],m=mo[mo.length-1],x=new Float32Array(r*r),M=new Float32Array(r*r),p=r*2;for(let c=0;c<r;c++)for(let f=0;f<r;f++){const k=c*2*p+f*2;x[c*r+f]=Math.min(u[k],u[k+1],u[k+p],u[k+p+1]),M[c*r+f]=Math.max(m[k],m[k+1],m[k+p],m[k+p+1])}no.push(x),mo.push(M)}}const No=[0,0];function qo(r,u,m,x){const M=Math.max(m-r,x-u);let p=0;for(;p<9&&M>16<<p;)p++;const c=I<<p,f=A>>p,k=f-1,R=no[p],q=mo[p];let F=Math.floor(r/c),W=Math.floor(m/c),E=Math.floor(u/c),U=Math.floor(x/c);W-F>=f&&(F=0,W=k),U-E>=f&&(E=0,U=k);let ne=1e9,re=-1e9;for(let z=E;z<=U;z++){const ae=(z&k)*f;for(let T=F;T<=W;T++){const K=ae+(T&k);R[K]<ne&&(ne=R[K]),q[K]>re&&(re=q[K])}}return No[0]=ne,No[1]=re,No}function Bo(r,u,m){const x=I<<m,M=A>>m,p=M-1,c=no[m],f=Math.floor(r/x-.5),k=Math.floor(u/x-.5),R=f&p,q=f+1&p,F=(k&p)*M,W=(k+1&p)*M;return Math.min(c[F+R],c[F+q],c[W+R],c[W+q])}function Ao(r,u,m,x,M){const p=u-r[0],c=x-r[2],f=Se(p,c),k=f-M;if(k<80)return!1;const R=Math.min(28,Math.max(4,Math.ceil(k/36))),q=k/f,F=m-Eo*f*f-r[1];for(let W=1;W<=R;W++){const E=q*W/R,U=f*E;let ne=3,re=1500;for(;U>re&&ne<9;)ne++,re*=2;if(Bo(r[0]+p*E,r[2]+c*E,ne)-Eo*U*U>r[1]+F*E+4+U*.004)return!0}return!1}function Do(r,u,m,x,M,p,c){const f=Se(x-u,M-m)+24;if(!Ao(r,(u+x)*.5,p,(m+M)*.5,f))return!1;for(let k=0;k<c;k++)for(let R=0;R<c;R++)if(!Ao(r,u+(x-u)*R/(c-1),p,m+(M-m)*k/(c-1),f))return!1;return!0}function Dt(r,u){const m=r.tan*u*1.04,x=r.tan*1.04,M=r.f,p=r.r,c=r.u,f=[],k=(R,q,F)=>{const W=R[0]*q+M[0]*F,E=R[1]*q+M[1]*F,U=R[2]*q+M[2]*F,ne=Se(W,E,U);f.push(W/ne,E/ne,U/ne)};return k(p,1,m),k(p,-1,m),k(c,1,x),k(c,-1,x),f}function ao(r,u,m,x,M,p,c,f){for(let k=0;k<12;k+=3){const R=r[k],q=r[k+1],F=r[k+2];if(((R>0?p:m)-u[0])*R+((q>0?c:x)-u[1])*q+((F>0?f:M)-u[2])*F<0)return!0}return!1}s.cullTest={hidden:Do,blocked:Ao,rangeY:qo,frustum:Dt,outside:ao},s.init=async function(r,u){Ae||(Ae=r,Ae.addEventListener("webglcontextlost",E=>{E.preventDefault(),ce=!1,s.onLost()}),Ae.addEventListener("webglcontextrestored",()=>s.onRestored())),ce=!1;for(const E of[l,C,P,n])for(const U in E)delete E[U];if(Je.length=0,Gt=Oe=xt=oo=0,ho=Ye=null,wt=dt=vt=!0,e=Ae.getContext("webgl2",{antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),!e)throw new Error("This browser has no WebGL2. Use a current Chrome or Safari.");if(e.isContextLost())throw new Error("The graphics driver is busy. Reload the page.");if(!e.getExtension("EXT_color_buffer_float"))throw new Error("This graphics driver has no float render targets.");s.floatLinear=!!e.getExtension("OES_texture_float_linear"),He=e.getExtension("WEBGL_multi_draw"),s.multiDraw=!!He,s.gl=e;const m=++he,x=(E,U)=>(u&&u(E,U),new Promise((ne,re)=>setTimeout(()=>{if(m===he)ne();else{const z=new Error("Rebuilding");z.stale=!0,re(z)}},0))),M=s.floatLinear?e.R32F:e.R16F,p=s.floatLinear?e.RG32F:e.RG16F;w=e.createVertexArray(),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.pixelStorei(e.PACK_ALIGNMENT,1),await x(.02,"Compiling world shaders"),l.genNoise=Ie(d.vsFull,d.genNoise,"genNoise"),l.genHeight=Ie(d.vsFull,d.genHeight,"genHeight"),l.genAux=Ie(d.vsFull,d.genAux,"genAux"),l.genCloud=Ie(d.vsFull,d.genCloud,"genCloud"),l.shadow=Ie(d.vsFull,d.shadow,"shadow"),l.skyLut=Ie(d.vsFull,d.skyLut,"skyLut"),await x(.06,"Growing noise"),C.noise=Xe(512,512,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,{min:e.LINEAR_MIPMAP_LINEAR,wrap:e.REPEAT});let c=ct(C.noise);e.viewport(0,0,512,512),e.useProgram(l.genNoise.p),Ze(),e.bindTexture(e.TEXTURE_2D,C.noise),e.generateMipmap(e.TEXTURE_2D),e.deleteFramebuffer(c),C.height=Xe(A,A,M,e.RED,e.FLOAT,{min:e.LINEAR_MIPMAP_LINEAR,wrap:e.REPEAT}),c=ct(C.height),e.useProgram(l.genHeight.p),S(l.genHeight,"uSeed",s.seed||7),e.enable(e.SCISSOR_TEST);const f=A/4;for(let E=0;E<4;E++)for(let U=0;U<4;U++)e.bindFramebuffer(e.FRAMEBUFFER,c),e.viewport(0,0,A,A),e.scissor(U*f,E*f,f,f),e.useProgram(l.genHeight.p),Ze(),e.flush(),await x(.08+.42*(E*4+U+1)/16,"Raising mountains");if(e.disable(e.SCISSOR_TEST),e.bindFramebuffer(e.FRAMEBUFFER,c),G=new Float32Array(A*A),e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)===e.RED&&e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)===e.FLOAT)e.readPixels(0,0,A,A,e.RED,e.FLOAT,G);else{const U=new Float32Array(A*256*4);for(let ne=0;ne<A;ne+=256){e.readPixels(0,ne,A,256,e.RGBA,e.FLOAT,U);for(let re=0,z=A*256;re<z;re++)G[ne*A+re]=U[re*4]}}e.deleteFramebuffer(c);let k=1e9,R=-1e9,q=0,F=0;for(let E=0;E<G.length;E++){const U=G[E];if(U!==U){F++;continue}U<k&&(k=U),U>R&&(R=U),U>0&&q++}s.hMin=k,s.hMax=R,s.landFrac=q/G.length,Ee(0,C.height),e.generateMipmap(e.TEXTURE_2D),Uo(),await x(.52,"Measuring the sky"),C.aux=Xe(A,A,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,{min:e.LINEAR_MIPMAP_LINEAR,wrap:e.REPEAT}),c=ct(C.aux),e.viewport(0,0,A,A),e.useProgram(l.genAux.p),Ee(7,C.height),Ze(),Ee(1,C.aux),e.generateMipmap(e.TEXTURE_2D),e.deleteFramebuffer(c),await x(.55,"Planting forests"),l.genScatter=Ie(d.vsFull,d.genScatter,"genScatter");{const E=Xe(A,A,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE);c=ct(E),e.viewport(0,0,A,A),e.useProgram(l.genScatter.p),Ee(0,C.height),Ee(2,C.noise),Ze();const U=new Uint8Array(A*A*4);e.readPixels(0,0,A,A,e.RGBA,e.UNSIGNED_BYTE,U),Ct=new Uint8Array(A*A),xo=new Uint8Array(A*A),go=new Uint8Array(A*A),yo=new Uint8Array(A*A);let ne=0;for(let re=0,z=0;re<Ct.length;re++,z+=4)Ct[re]=U[z],xo[re]=U[z+1],go[re]=U[z+2],yo[re]=U[z+3],U[z]>96&&ne++;s.forestFrac=ne/Ct.length,e.deleteFramebuffer(c),e.deleteTexture(E)}await x(.58,"Seeding clouds");const W=96;C.cloud=e.createTexture(),Ee(3,C.cloud,e.TEXTURE_3D),e.texImage3D(e.TEXTURE_3D,0,e.RGBA8,W,W,W,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_3D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_3D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_3D,e.TEXTURE_WRAP_S,e.REPEAT),e.texParameteri(e.TEXTURE_3D,e.TEXTURE_WRAP_T,e.REPEAT),e.texParameteri(e.TEXTURE_3D,e.TEXTURE_WRAP_R,e.REPEAT),c=e.createFramebuffer(),e.viewport(0,0,W,W),e.useProgram(l.genCloud.p);for(let E=0;E<W;E++)e.bindFramebuffer(e.FRAMEBUFFER,c),e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,C.cloud,0,E),e.useProgram(l.genCloud.p),S(l.genCloud,"uSlice",(E+.5)/W),Ze(),E%16===15&&(e.flush(),await x(.58+.1*E/W,"Seeding clouds"));e.deleteFramebuffer(c),C.shadow=[0,1].map(()=>Xe(A,A,p,e.RG,e.FLOAT,{wrap:e.REPEAT})),P.shadow=C.shadow.map(E=>ct(E)),C.sky=Xe(256,128,e.RGBA16F,e.RGBA,e.HALF_FLOAT,{min:e.LINEAR_MIPMAP_LINEAR,wrapS:e.REPEAT,wrapT:e.CLAMP_TO_EDGE}),P.sky=ct(C.sky),C.tsh=Xe(Ft,Ft,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE),P.tsh=ct(C.tsh),C.lum=[0,1].map(()=>Xe(1,1,e.R16F,e.RED,e.HALF_FLOAT,{min:e.NEAREST,mag:e.NEAREST})),P.lum=C.lum.map(E=>ct(E)),await x(.7,"Compiling the renderer"),l.terrain=Ie(d.terrainVS,d.terrainFS(!1),"terrain"),await x(.76,"Compiling the renderer"),l.terrainR=Ie(d.terrainVS,d.terrainFS(!0),"terrainRefl"),await x(.8,"Compiling the renderer"),l.water=Ie(d.waterVS,d.waterFS,"water"),await x(.84,"Compiling the renderer"),l.sky=Ie(d.vsFull,d.skyFS(!1),"sky"),l.skyR=Ie(d.vsFull,d.skyFS(!0),"skyRefl"),await x(.89,"Compiling the renderer"),l.plane=Ie(d.planeVS,d.planeFS,"plane"),l.gate=Ie(d.gateVS,d.gateFS,"gate"),l.inst=Ie(d.instVS,d.instFS,"inst"),l.orb=Ie(d.orbVS,d.orbFS,"orb"),l.tsh=Ie(d.tshVS,d.tshFS,"treeShadow"),l.trail=Ie(d.trailVS,d.trailFS,"trail"),await x(.93,"Compiling the renderer"),l.taa=Ie(d.vsFull,d.taa,"taa"),l.down=Ie(d.vsFull,d.down,"down"),l.up=Ie(d.vsFull,d.up,"up"),l.lum=Ie(d.vsFull,d.lum,"lum"),l.composite=Ie(d.vsFull,d.composite,"composite"),l.final=Ie(d.vsFull,d.final,"final");for(const E of["genNoise","genHeight","genAux","genCloud","genScatter"])e.deleteProgram(l[E].p),delete l[E];if(_o(),await x(.96,"Casting first light"),s.resize(),e.isContextLost())throw new Error("The graphics were interrupted.");ce=!0};function _o(){const r=b,u=r+1,m=new Float32Array(u*u*2);for(let B=0;B<u;B++)for(let h=0;h<u;h++)m[(B*u+h)*2]=h,m[(B*u+h)*2+1]=B;const x=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,x),e.bufferData(e.ARRAY_BUFFER,m,e.STATIC_DRAW);const M=B=>{const h=[],te=[],J=r/4+2,N=3*r/4-1;for(let fe=0;fe<r/Jt;fe++)for(let se=0;se<r/Jt;se++){const ve=h.length;for(let ie=fe*Jt;ie<(fe+1)*Jt;ie++)for(let ge=se*Jt;ge<(se+1)*Jt;ge++){if(B&&ge>=J&&ge<N&&ie>=J&&ie<N)continue;const L=ie*u+ge;h.push(L,L+1,L+u+1,L,L+u+1,L+u)}h.length>ve&&te.push({bx:se,bz:fe,off:ve*4,cnt:h.length-ve})}return[new Uint32Array(h),te]},p=B=>{const h=e.createVertexArray();e.bindVertexArray(h),e.bindBuffer(e.ARRAY_BUFFER,x),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const te=e.createBuffer();return e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,te),e.bufferData(e.ELEMENT_ARRAY_BUFFER,B,e.STATIC_DRAW),h};let c=M(!1);we=c[0].length,X=p(c[0]),me=c[1],c=M(!0),Qe=c[0].length,j=p(c[0]),ot=c[1];const f=(B,h)=>{const te=e.createVertexArray();e.bindVertexArray(te);const J=e.createBuffer();if(e.bindBuffer(e.ARRAY_BUFFER,J),e.bufferData(e.ARRAY_BUFFER,new Float32Array(B),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),h){const N=e.createBuffer();e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,N),e.bufferData(e.ELEMENT_ARRAY_BUFFER,new Uint32Array(h),e.STATIC_DRAW)}return te},k=(B,h,te)=>{const J=[],N=[];for(let fe=0;fe<=B;fe++)for(let se=0;se<=h;se++){const ve=te(fe,se);J.push(ve[0],ve[1])}for(let fe=0;fe<B;fe++)for(let se=0;se<h;se++){const ve=fe*(h+1)+se;N.push(ve,ve+1,ve+h+2,ve,ve+h+2,ve+h+1)}return[J,N]},R=72,q=128,F=Math.pow(26e4/3,1/(R-1));let W=k(R,q,(B,h)=>{const te=B===0?0:3*Math.pow(F,B-1),J=h/q*Math.PI*2;return[Math.cos(J)*te,Math.sin(J)*te]});D=f(W[0],W[1]),We=W[1].length,W=k(96,12,(B,h)=>[B/96*Math.PI*2,h/12*Math.PI*2]),be=f(W[0],W[1]),tt=W[1].length,W=k(96,1,(B,h)=>[B/96*Math.PI*2,h]),Pe=f(W[0],W[1]),oe=W[1].length,Q=f([-1,-1,1,-1,-1,1,1,1]);const E=(B,h,te,J)=>{J=J||7;const N=J*4,fe=e.createVertexArray();e.bindVertexArray(fe);const se=e.createBuffer();if(e.bindBuffer(e.ARRAY_BUFFER,se),e.bufferData(e.ARRAY_BUFFER,new Float32Array(B),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,N,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,N,16),J>7&&(e.enableVertexAttribArray(4),e.vertexAttribPointer(4,4,e.FLOAT,!1,N,28)),h){const ie=e.createBuffer();e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,ie),e.bufferData(e.ELEMENT_ARRAY_BUFFER,new Uint16Array(h),e.STATIC_DRAW)}const ve=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,ve),e.bufferData(e.ARRAY_BUFFER,te*32,e.DYNAMIC_DRAW),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,32,0),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.FLOAT,!1,32,16),e.vertexAttribDivisor(3,1),{vao:fe,ibuf:ve,n:h?h.length:B.length/J,tris:h?h.length/3:2,cap:te,data:new Float32Array(te*8),count:0,indexed:!!h}},U=(B,h,te)=>{const J=[],N=[];let fe=91;const se=()=>(fe=fe*1664525+1013904223>>>0,fe/4294967296);for(const ve of B){const ie=J.length/7,ge=Math.atan2(ve[2],ve[1]-ve[0]),L=Math.cos(ge),$=Math.sin(ge);J.push(0,ve[1],0,.5,0,1,0);for(let Me=0;Me<h;Me++){const Ue=(Me+ve[3]+(se()-.5)*.5)/h*Math.PI*2,Ge=Me%2===1,je=ve[2]*(Ge?.95+se()*.4:.5+se()*.25);J.push(Math.cos(Ue)*je,ve[0]-(Ge?.02+se()*.035:-.015-se()*.03),Math.sin(Ue)*je,Ge?1:.55,Math.cos(Ue)*L,$,Math.sin(Ue)*L)}for(let Me=0;Me<h;Me++)N.push(ie,ie+1+Me,ie+1+(Me+1)%h)}if(te){const ve=J.length/7;for(let ie=0;ie<4;ie++){const ge=ie/4*Math.PI*2+.4,L=Math.cos(ge),$=Math.sin(ge);J.push(L*.02,-.06,$*.02,.2,L,0,$,L*.016,.3,$*.016,.2,L,0,$)}for(let ie=0;ie<4;ie++){const ge=ve+ie*2,L=ve+(ie+1)%4*2;N.push(ge,L,ge+1,L,L+1,ge+1)}}return[J,N]},ne=B=>{const h=(1+Math.sqrt(5))/2;let te=[[-1,h,0],[1,h,0],[-1,-h,0],[1,-h,0],[0,-1,h],[0,1,h],[0,-1,-h],[0,1,-h],[h,0,-1],[h,0,1],[-h,0,-1],[-h,0,1]].map(N=>{const fe=Se(N[0],N[1],N[2]);return[N[0]/fe,N[1]/fe,N[2]/fe]}),J=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];for(let N=0;N<B;N++){const fe=new Map,se=[],ve=(ie,ge)=>{const L=ie<ge?ie*4096+ge:ge*4096+ie;if(!fe.has(L)){const $=[te[ie][0]+te[ge][0],te[ie][1]+te[ge][1],te[ie][2]+te[ge][2]],Me=Se($[0],$[1],$[2]);te.push([$[0]/Me,$[1]/Me,$[2]/Me]),fe.set(L,te.length-1)}return fe.get(L)};for(const ie of J){const ge=ve(ie[0],ie[1]),L=ve(ie[1],ie[2]),$=ve(ie[2],ie[0]);se.push([ie[0],ge,$],[ie[1],L,ge],[ie[2],$,L],[ge,L,$])}J=se}return[te,J]},re=(B,h,te)=>{const J=[];return B.forEach((N,fe)=>{const se=te(N,fe);J.push(N[0]*se[0],N[1]*se[1],N[2]*se[0],se[2],N[0],N[1],N[2])}),[J,[].concat(...h)]},z=(B,h,te)=>{const J=ne(B),N=[].concat(...J[1]),fe=[],se=[];let ve=53;const ie=()=>(ve=ve*1664525+1013904223>>>0,ve/4294967296);for(let ge=0;ge<h;ge++){const L=ie()*6.2832,$=ge?.13+.08*ie():0,Me=ge?.5+.3*ie():.6,Ue=ge?.15+.07*ie():h>1?.26:.33,Ge=Math.cos(L)*$,je=Math.sin(L)*$,st=fe.length/7,ut=[];for(let qe=0;qe<6;qe++){const ft=ie()*6.2832,$e=ie()*1.3-.35,Pt=Math.sqrt(1-$e*$e);ut.push([Math.cos(ft)*Pt,$e,Math.sin(ft)*Pt])}for(const qe of J[0]){let ft=0;for(const Mt of ut)ft=Math.max(ft,Math.pow(Math.max(0,qe[0]*Mt[0]+qe[1]*Mt[1]+qe[2]*Mt[2]),3));const $e=Ue*(.8+.35*ft),Pt=Ge+qe[0]*$e,Nt=Me+qe[1]*$e*(qe[1]<0?.7:1),Ot=je+qe[2]*$e;fe.push(Pt,Nt,Ot,At(.25+.5*Se(Pt,Ot)/.36+.35*(Nt-.45)/.45,.3,1)*(.8+.2*ft),qe[0],qe[1],qe[2])}for(const qe of N)se.push(st+qe)}if(te){const ge=fe.length/7;for(let L=0;L<4;L++){const $=L/4*Math.PI*2+.4,Me=Math.cos($),Ue=Math.sin($);fe.push(Me*.022,-.06,Ue*.022,.1,Me,0,Ue,Me*.016,.5,Ue*.016,.1,Me,0,Ue)}for(let L=0;L<4;L++){const $=ge+L*2,Me=ge+(L+1)%4*2;se.push($,Me,$+1,Me,Me+1,$+1)}}return[fe,se]},ae=B=>{const h=[],te=[];let J=77;const N=()=>(J=J*1664525+1013904223>>>0,J/4294967296),fe=.63,se=L=>{const $=Se(L[0],L[1],L[2])||1;return[L[0]/$,L[1]/$,L[2]/$]},ve=(L,$)=>[L[1]*$[2]-L[2]*$[1],L[2]*$[0]-L[0]*$[2],L[0]*$[1]-L[1]*$[0]],ie=(L,$)=>{const Me=h.length/11;L.forEach((Ue,Ge)=>{const je=L[Math.min(Ge+1,L.length-1)],st=L[Math.max(Ge-1,0)],ut=se([je[0]-st[0],je[1]-st[1],je[2]-st[2]]),qe=se(ve(ut,Math.abs(ut[1])>.9?[1,0,0]:[0,1,0])),ft=ve(qe,ut);for(let $e=0;$e<$;$e++){const Pt=$e/$*6.2832,Nt=Math.cos(Pt),Ot=Math.sin(Pt),Mt=[qe[0]*Nt+ft[0]*Ot,qe[1]*Nt+ft[1]*Ot,qe[2]*Nt+ft[2]*Ot];h.push(Ue[0]+Mt[0]*Ue[3],Ue[1]+Mt[1]*Ue[3],Ue[2]+Mt[2]*Ue[3],Ue[4],Mt[0],Mt[1],Mt[2],$e/$,Ue[1],0,0)}});for(let Ue=0;Ue<L.length-1;Ue++)for(let Ge=0;Ge<$;Ge++){const je=Me+Ue*$+Ge,st=Me+Ue*$+(Ge+1)%$;te.push(je,st,je+$,st,st+$,je+$)}};B?ie([[0,-.07,0,.034,.5],[.007,.22,-.002,.02,.5],[0,.62,0,.007,.25]],4):ie([[0,-.07,0,.04,.5],[.002,.015,.001,.026,.55],[.009,.2,-.004,.02,.5],[.003,.4,.005,.016,.3],[0,.64,0,.006,.2]],6);const ge=[];for(let L=0;L<5;L++){const $=(L+.35*N())/5*6.2832,Me=.19+.06*N();ge.push([Math.cos($)*Me,.54+.13*N(),Math.sin($)*Me,.135+.035*N(),10,1])}for(let L=0;L<3;L++){const $=(L+.5+.35*N())/3*6.2832,Me=.23+.05*N();ge.push([Math.cos($)*Me,.41+.07*N(),Math.sin($)*Me,.105+.025*N(),7,1])}for(let L=0;L<3;L++){const $=(L+.2+.4*N())/3*6.2832,Me=.1+.05*N();ge.push([Math.cos($)*Me,.71+.07*N(),Math.sin($)*Me,.13+.025*N(),8,1])}if(ge.push([.02,.86,-.015,.13,9,1],[0,.62,0,.17,8,0]),!B)for(let L=0;L<8;L++){const $=ge[L],Me=Math.max(.2,$[1]-.2-.1*N());ie([[.004,Me,0,.012,.4],[$[0]*.5,(Me+$[1])/2-.012,$[2]*.5,.008,.35],[$[0]*.95,$[1]-.02,$[2]*.95,.003,.3]],3)}return ge.forEach((L,$)=>{const Me=B?L[5]?1:3:L[4];for(let Ue=0;Ue<Me;Ue++){let Ge,je,st,ut;if(B)L[5]?(Ge=se([L[0],(L[1]-fe)*1.2+.12,L[2]]),je=L[3]*.25,st=se([Ge[0]+(N()-.5)*.5,Ge[1]+(N()-.5)*.5,Ge[2]+(N()-.5)*.5]),ut=L[3]*1.6):(Ge=[0,0,0],je=0,st=Ue===0?[1,0,0]:Ue===1?[0,0,1]:[0,1,0],ut=.27);else{const o=1-(Ue+.5)/Me*2,a=Math.sqrt(1-o*o),i=Ue*2.39996+$*1.7;Ge=se([Math.cos(i)*a+(N()-.5)*.5,o+(N()-.5)*.5,Math.sin(i)*a+(N()-.5)*.5]),je=L[3]*(L[5]?.62+.38*N():.3+.5*N()),st=se([Ge[0]+(N()-.5)*.9,Ge[1]+(N()-.5)*.9,Ge[2]+(N()-.5)*.9]),ut=L[3]*(.75+.35*N())}const qe=[L[0]+Ge[0]*je*1.15,L[1]+Ge[1]*je*.7,L[2]+Ge[2]*je*1.15],ft=se(ve(st,se([N()-.5,N()-.5,N()-.5]))),$e=ve(st,ft),Pt=Math.floor(N()*4),Nt=(Pt&1)*.5,Ot=(Pt>>1)*.5,Mt=N()<.5,Xo=N(),t=h.length/11;for(let o=0;o<4;o++){const a=o&1?1:-1,i=o&2?1:-1,v=[qe[0]+(ft[0]*a+$e[0]*i)*ut,qe[1]+(ft[1]*a+$e[1]*i)*ut,qe[2]+(ft[2]*a+$e[2]*i)*ut],y=se([v[0]-L[0],v[1]-L[1],v[2]-L[2]]),g=se([v[0],v[1]-fe,v[2]]),H=se([y[0]*.35+g[0]*.65+st[0]*.3,y[1]*.35+g[1]*.65+st[1]*.3,y[2]*.35+g[2]*.65+st[2]*.3]),O=At(.2+.5*Se(v[0],v[2])/.36+.4*(v[1]-.45)/.5,.22,1)*(L[5]?1:B?.8:.55);h.push(v[0],v[1],v[2],O,H[0],H[1],H[2],Nt+(a>0!==Mt?.5:0),Ot+(i>0?.5:0),1,Xo)}te.push(t,t+1,t+2,t+1,t+3,t+2)}}),[h,te]};let T=U([[.09,.36,.165,0],[.22,.5,.145,.5],[.36,.64,.122,.2],[.5,.77,.098,.7],[.64,.89,.072,.4],[.78,1,.046,.9]],10,!0);n.tree0=E(T[0],T[1],9e3),T=U([[.09,.5,.16,0],[.34,.78,.115,.5],[.62,1,.07,.2]],6,!1),n.tree1=E(T[0],T[1],3e4),T=U([[.07,.62,.15,0],[.42,1,.085,.5]],5,!1),n.tree2=E(T[0],T[1],1e5),C.leaf=Ht(),T=ae(0),n.leaf0=E(T[0],T[1],4e3,11),T=ae(1),n.leaf1=E(T[0],T[1],16e3,11),T=z(0,1,!1),n.leaf2=E(T[0],T[1],5e4);const K=[0,0,0,0,0,0,0,.5,-1,0,0,0,0,0,1,0,0,0,0,0,0,.5,1,0,0,0,0,0,.5,0,1,0,0,0,0],ue=[4,0,1,4,1,2,4,2,3,4,3,0];n.shC=E(K,ue,26e3),n.shB=E(K,ue,14e3);let Y=ne(1),Fe=7;const _=()=>(Fe=Fe*1664525+1013904223>>>0,Fe/4294967296);T=re(Y[0],Y[1],()=>{const B=.78+_()*.5;return[B,B*.72,1]}),n.rock=E(T[0],T[1],4e3),Y=ne(1),T=re(Y[0],Y[1],(B,h)=>h<12?[1.75,1.75,1]:[.92,.92,0]),n.mine=E(T[0],T[1],64),T=re([[0,1,0],[0,-1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]],[[0,4,2],[0,2,5],[0,5,3],[0,3,4],[1,2,4],[1,5,2],[1,3,5],[1,4,3]],B=>[.72,1.5,Math.abs(B[1])]),n.shard=E(T[0],T[1],64),n.glow=E([-1,-1,0,1,0,0,1,1,-1,0,1,0,0,1,-1,1,0,1,0,0,1,1,1,0,1,0,0,1],null,128),De=e.createVertexArray(),e.bindVertexArray(De),Ke=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,Ke),e.bufferData(e.ARRAY_BUFFER,zo*32,e.DYNAMIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,32,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,32,16),pe=e.createVertexArray(),e.bindVertexArray(pe),Le=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,Le),e.bufferData(e.ARRAY_BUFFER,480,e.DYNAMIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,16,0),e.bindVertexArray(null)}const Qt=r=>{r&&e.deleteTexture(r)},Tt=r=>{r&&e.deleteFramebuffer(r)};function Wo(){Qt(C.color),Qt(C.depth),Qt(C.refl),Tt(P.main),Tt(P.refl),P.reflRb&&e.deleteRenderbuffer(P.reflRb),ee=At(Math.round(mt*de),96,xe),Te=At(Math.round(pt*de),60,Ce),C.color=Xe(ee,Te,e.RGBA16F,e.RGBA,e.HALF_FLOAT),C.depth=Xe(ee,Te,e.DEPTH_COMPONENT32F,e.DEPTH_COMPONENT,e.FLOAT,{min:e.NEAREST,mag:e.NEAREST}),P.main=ct(C.color,C.depth);const r=Math.max(48,ee>>1),u=Math.max(30,Te>>1);C.refl=Xe(r,u,e.RGBA16F,e.RGBA,e.HALF_FLOAT,{min:e.LINEAR_MIPMAP_LINEAR}),P.reflRb=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,P.reflRb),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,r,u),P.refl=ct(C.refl,null,P.reflRb),e.bindFramebuffer(e.FRAMEBUFFER,null)}function po(){Qt(C.ldr),(C.hist||[]).forEach(Qt),Je.forEach(x=>{Qt(x.t),Tt(x.f)}),Je.length=0,Tt(P.ldr),(P.hist||[]).forEach(Tt),xe=Ae.width,Ce=Ae.height,C.hist=[0,1].map(()=>Xe(xe,Ce,e.RGBA16F,e.RGBA,e.HALF_FLOAT)),P.hist=C.hist.map(x=>ct(x));let r=xe,u=Ce;const m=Ce>1e3?7:6;for(let x=0;x<m;x++){r=Math.max(2,r>>1),u=Math.max(2,u>>1);const M=Xe(r,u,e.RGBA16F,e.RGBA,e.HALF_FLOAT);Je.push({t:M,f:ct(M),w:r,h:u})}C.ldr=Xe(xe,Ce,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE),P.ldr=ct(C.ldr),e.bindFramebuffer(e.FRAMEBUFFER,null),vt=!0}s.resize=function(){if(e.isContextLost())return;mt=Math.max(160,Ae.clientWidth||window.innerWidth),pt=Math.max(100,Ae.clientHeight||window.innerHeight);const r=Math.min(window.devicePixelRatio||1,2,Bt,e.getParameter(e.MAX_TEXTURE_SIZE)/Math.max(mt,pt));Ae.width=Math.round(mt*r),Ae.height=Math.round(pt*r),po(),Wo()},s.setScale=function(r){r=At(r,.25,2),!(Math.abs(r-de)<.004)&&(de=r,ce&&Wo())},s.getScale=()=>de,s.setOutMul=function(r){r=At(r,.5,2),r!==Bt&&(Bt=r,ce&&s.resize())},s.getOutMul=()=>Bt,s.info=()=>({iw:ee,ih:Te,ow:xe,oh:Ce,cw:Ae.width,ch:Ae.height,scale:de}),s.heightAt=function(r,u){const m=r/I-.5,x=u/I-.5,M=Math.floor(m),p=Math.floor(x),c=m-M,f=x-p,k=(M%A+A)%A,R=(k+1)%A,q=(p%A+A)%A,F=(q+1)%A,W=G;return(W[q*A+k]*(1-c)+W[q*A+R]*c)*(1-f)+(W[F*A+k]*(1-c)+W[F*A+R]*c)*f};function Io(r,u){const m=r/I-.5,x=u/I-.5,M=Math.floor(m),p=Math.floor(x),c=m-M,f=x-p,k=A-1,R=G,q=[(1-c)*(1-c)*(1-c)/6,(4-6*c*c+3*c*c*c)/6,(1+3*c+3*c*c-3*c*c*c)/6,c*c*c/6],F=[(1-f)*(1-f)*(1-f)/6,(4-6*f*f+3*f*f*f)/6,(1+3*f+3*f*f-3*f*f*f)/6,f*f*f/6];let W=0;for(let E=0;E<4;E++){const U=(p-1+E&k)*A;W+=F[E]*(q[0]*R[U+(M-1&k)]+q[1]*R[U+(M&k)]+q[2]*R[U+(M+1&k)]+q[3]*R[U+(M+2&k)])}return W}s.groundAt=Io,s.forestAt=(r,u)=>Ct?Ct[(Math.floor(u/I)&A-1)*A+(Math.floor(r/I)&A-1)]/255:0;function Ht(){const m=()=>{const z=document.createElement("canvas");return z.width=z.height=1024,z.getContext("2d",{willReadFrequently:!0})},x=m(),M=m(),p=m();x.fillStyle="rgb(70,70,70)",x.fillRect(0,0,1024,1024),M.fillStyle="rgb(128,0,0)",M.fillRect(0,0,1024,1024),p.fillStyle="#000",p.fillRect(0,0,1024,1024);let c=4711;const f=()=>(c=c*1664525+1013904223>>>0,c/4294967296);x.lineCap=M.lineCap=p.lineCap="round";const k=(z,ae,T,K,ue)=>{const Y=K*(.24+.08*f()),Fe=.85+.3*f(),_=Math.floor(f()*256),B=Math.min(255,ue);for(const h of[x,M,p]){if(h.save(),h.translate(z,ae),h.rotate(T),h.beginPath(),h.moveTo(0,0),h.bezierCurveTo(K*.22,-Y*1.25*Fe,K*.68,-Y*.95,K,0),h.bezierCurveTo(K*.68,Y*.95,K*.22,Y*1.25/Fe,0,0),h.closePath(),h===x){const te=h.createLinearGradient(0,-Y,0,Y),J=N=>{const fe=Math.round(B*N);return"rgb("+fe+","+fe+","+fe+")"};te.addColorStop(0,J(.74)),te.addColorStop(.46,J(.86)),te.addColorStop(.54,J(1)),te.addColorStop(1,J(.9)),h.shadowColor="rgba(0,0,0,0.5)",h.shadowBlur=K*.2,h.shadowOffsetX=K*.04,h.shadowOffsetY=K*.08,h.fillStyle=te,h.fill(),h.shadowColor="transparent",h.strokeStyle=J(Math.min(255/B,1.18)),h.lineWidth=Math.max(1,K*.03),h.beginPath(),h.moveTo(0,0),h.lineTo(K*.92,0),h.stroke()}else h.fillStyle=h===M?"rgb("+_+",0,0)":"#fff",h.fill();h.restore()}},R=(z,ae,T,K,ue)=>{x.shadowColor="transparent",x.strokeStyle="rgb(60,60,60)",M.strokeStyle="rgb(128,255,0)",p.strokeStyle="#fff";for(const Y of[x,M,p])Y.lineWidth=ue,Y.beginPath(),Y.moveTo(z,ae),Y.lineTo(T,K),Y.stroke()},q=(z,ae,T,K,ue,Y,Fe,_,B)=>{const h=Math.max(3,Math.round(K/17)),te=(f()-.5)*.7;let J=z,N=ae,fe=T;for(let se=1;se<=h;se++){fe+=te/h;const ve=J+Math.cos(fe)*K/h,ie=N+Math.sin(fe)*K/h;if(Se(ve-Fe,ie-_)>B)break;R(J,N,ve,ie,Math.max(1.1,(ue?1.5:2.6)*(1-se/h*.6))),J=ve,N=ie;const ge=se%2?1:-1;k(J,N,fe+ge*(.55+.55*f()),27+17*f(),Y*(.8+.25*f())),!ue&&se>1&&se<h&&f()<.5&&q(J,N,fe-ge*(.5+.45*f()),K*(.3+.3*f()),1,Y,Fe,_,B)}k(J,N,fe+(f()-.5)*.5,30+16*f(),Y*1.05)};for(let z=0;z<4;z++){const ae=(z&1)*512+256,T=(z>>1)*512+512/2,K=z>1,ue=190;for(let Y=0;Y<170;Y++){const Fe=f()*6.2832,_=Math.pow(f(),.7)*175;k(ae+Math.cos(Fe)*_,T+Math.sin(Fe)*_,f()*6.2832,28+16*f(),70+50*f())}for(let Y=0;Y<2;Y++){const Fe=K?6+Y:8+Y,_=Y?215:150;for(let B=0;B<Fe;B++)if(K)q(ae+(f()-.5)*30,T+165,-1.5708+((B+.5)/Fe-.5)*2.5+(f()-.5)*.25,230+110*f(),0,_+30*f(),ae,T,ue);else{const h=(B+Y*.5+(f()-.5)*.5)/Fe*6.2832,te=8+22*f();q(ae+Math.cos(h)*te,T+Math.sin(h)*te,h+(f()-.5)*.5,150+45*f(),0,_+30*f(),ae,T,ue)}}}const F=x.getImageData(0,0,1024,1024).data,W=M.getImageData(0,0,1024,1024).data,E=p.getImageData(0,0,1024,1024).data,U=new Uint8Array(1024*1024*4);for(let z=0;z<1024*1024*4;z+=4)U[z]=F[z],U[z+1]=W[z],U[z+2]=W[z+1],U[z+3]=E[z];const ne=e.createTexture();e.bindTexture(e.TEXTURE_2D,ne),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,1024,1024,0,e.RGBA,e.UNSIGNED_BYTE,U),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);const re=e.getExtension("EXT_texture_filter_anisotropic");return re&&e.texParameterf(e.TEXTURE_2D,re.TEXTURE_MAX_ANISOTROPY_EXT,4),ne.w=ne.h=1024,ne}const Ve=64,vo=10,Wt=9e3,Vt=new Map,so=[];let Ct=null,xo=null,go=null,yo=null;function _t(r,u){const m=_e/Ve,x=(r%m+m)%m,M=(u%m+m)%m;let p=(Math.imul(x,73856093)^Math.imul(M,19349663)^2654435769)>>>0;const c=()=>{p=p+1831565813>>>0;let z=Math.imul(p^p>>>15,1|p);return z=z+Math.imul(z^z>>>7,61|z)^z,((z^z>>>14)>>>0)/4294967296},f=[],k=[],R=[],q=r*Ve,F=u*Ve,W=A-1;let E=1e9,U=-1e9;const ne=c(),re=.01+.1*ne*ne*ne;for(let z=0;z<vo;z++)for(let ae=0;ae<vo;ae++){const T=q+(ae+c())/vo*Ve,K=F+(z+c())/vo*Ve,ue=c(),Y=c(),Fe=c(),_=c(),B=c(),h=c(),te=c(),J=(Math.floor(K/I)&W)*A+(Math.floor(T/I)&W),N=Ct[J]/255,fe=N>=.14+.5*ue;if(!fe&&!(yo[J]>140&&ue<re))continue;const se=Io(T,K);if(se<4)continue;const ve=te<(fe?.6:.85)*At((340-se)/240,0,1),ie=ve?6+7*Y*Y+2*N:8+13*Y*Y+4*N;(ve?k:f).push(T,se,K,ie,Fe*6.2832,(ve?.85:.8)+.5*_,B,h),se-1<E&&(E=se-1),se+ie>U&&(U=se+ie)}for(let z=0;z<3;z++)for(let ae=0;ae<3;ae++){const T=q+(ae+c())/3*Ve,K=F+(z+c())/3*Ve,ue=c(),Y=c(),Fe=c(),_=c(),B=c(),h=c(),te=(Math.floor(K/I)&W)*A+(Math.floor(T/I)&W);if(Ct[te]>110||go[te]>150||ue>.2+.5*xo[te]/255)continue;const J=Io(T,K);if(J<.8)continue;const N=.7+4.3*Y*Y*Y;R.push(T,J,K,N,Fe*6.2832,.75+.6*_,B,h),J-N<E&&(E=J-N),J+N>U&&(U=J+N)}return{t:f.length?new Float32Array(f):null,b:k.length?new Float32Array(k):null,k:R.length?new Float32Array(R):null,y0:E,y1:U,d:0,cx:r,cz:u}}const ro=(r,u)=>{const m=(r+32768)*65536+(u+32768);let x=Vt.get(m);return x||(x=_t(r,u),Vt.set(m,x)),x},Ut=(r,u)=>{const m=u.length>>3;return r.count+m>r.cap?!1:(r.data.set(u,r.count*8),r.count+=m,!0)};function at(r){r.count&&(e.bindVertexArray(r.vao),e.bindBuffer(e.ARRAY_BUFFER,r.ibuf),e.bufferSubData(e.ARRAY_BUFFER,0,r.data,0,r.count*8),r.indexed?e.drawElementsInstanced(e.TRIANGLES,r.n,e.UNSIGNED_SHORT,0,r.count):e.drawArraysInstanced(e.TRIANGLE_STRIP,0,r.n,r.count))}function Xt(r,u,m){const x=s.opts,M=s.stats,p=r.pos,c=x.treeRange,f=Math.min(c,300),k=n.tree0,R=n.tree1,q=n.tree2,F=n.leaf0,W=n.leaf1,E=n.leaf2,U=n.rock;if(k.count=R.count=q.count=F.count=W.count=E.count=U.count=0,!Ct||!x.trees&&!x.rocks)return;const ne=Math.floor((p[0]-c)/Ve),re=Math.floor((p[0]+c)/Ve),z=Math.floor((p[2]-c)/Ve),ae=Math.floor((p[2]+c)/Ve);so.length=0;for(let T=z;T<=ae;T++)for(let K=ne;K<=re;K++){const ue=K*Ve,Y=T*Ve,Fe=ue+Ve,_=Y+Ve,B=Se(Math.max(ue-p[0],0,p[0]-Fe),Math.max(Y-p[2],0,p[2]-_));if(B>c)continue;const h=ro(K,T);if(!(!h.t&&!h.b&&!h.k)){if(M.cAll++,x.cullF&&ao(m,p,ue-6,h.y0-3,Y-6,Fe+6,h.y1+3,_+6)){M.cFrustum++;continue}if(x.cullO&&B>90&&Do(p,ue-6,Y-6,Fe+6,_+6,h.y1+3,2)){M.cHidden++;continue}h.d=B,so.push(h)}}so.sort((T,K)=>T.d-K.d),M.cDrawn=so.length;for(const T of so)x.trees&&(T.t&&!(T.d<170&&Ut(k,T.t)||T.d<430&&Ut(R,T.t)||Ut(q,T.t))&&M.dropped++,T.b&&!(T.d<140&&Ut(F,T.b)||T.d<330&&Ut(W,T.b)||Ut(E,T.b))&&M.dropped++),T.k&&x.rocks&&T.d<f&&Ut(U,T.k);if(M.trees=k.count+R.count+q.count+F.count+W.count+E.count,M.rocks=U.count,M.tris=k.count*k.tris+R.count*R.tris+q.count*q.tris+F.count*F.tris+W.count*W.tris+E.count*E.tris+U.count*U.tris,Vt.size>Wt)for(const[T,K]of Vt)(Math.abs(K.cx*Ve-p[0])>c+900||Math.abs(K.cz*Ve-p[2])>c+900)&&Vt.delete(T);!M.trees&&!M.rocks||(rt(l.inst,r,u),S(l.inst,"uInst",c-180,c-10,0,0),at(k),at(R),at(q),S(l.inst,"uInst",c-180,c-10,2,0),at(E),(F.count||W.count)&&(Ee(11,C.leaf),S(l.inst,"uInst",c-180,c-10,3,1),e.colorMask(!1,!1,!1,!1),at(F),at(W),S(l.inst,"uInst",c-180,c-10,3,0),e.colorMask(!0,!0,!0,!0),e.depthFunc(e.EQUAL),e.depthMask(!1),at(F),at(W),e.depthFunc(e.LESS),e.depthMask(!0)),S(l.inst,"uInst",f-80,f-5,1,0),at(U))}const Ft=1024,Kt=640,zt=[0,0],io=new Float32Array(120);let lo=0,Fo=0;const Oo=[-.6,0,-4.6,.6,0,-4.6,.35,0,5.4,-.6,0,-4.6,.35,0,5.4,-.35,0,5.4,.5,-.1,1.2,.5,-.1,-2.2,5.6,.15,-3.16,.5,-.1,1.2,5.6,.15,-3.16,5.6,.15,-2.16,-.5,-.1,1.2,-.5,-.1,-2.2,-5.6,.15,-3.16,-.5,-.1,1.2,-5.6,.15,-3.16,-5.6,.15,-2.16,.2,.15,-3.5,.2,.15,-4.5,1.56,1.96,-5.4,.2,.15,-3.5,1.56,1.96,-5.4,1.56,1.96,-5,-.2,.15,-3.5,-.2,.15,-4.5,-1.56,1.96,-5.4,-.2,.15,-3.5,-1.56,1.96,-5.4,-1.56,1.96,-5];function Vo(r,u,m){const x=n.shC,M=n.shB;x.count=M.count=0,lo=Fo=0;const p=u.sunDir[1]/Math.max(Se(u.sunDir[0],u.sunDir[2]),.001),c=p>=.02;if(!s.opts.shadows||!Ct)return;lo=Ro(.02,.07,p),Fo=1;const f=Se(r.f[0],r.f[2]),k=Kt/Ft,R=f>.2?230/f:0;zt[0]=Math.round((r.pos[0]+r.f[0]*R-Kt/2)/k)*k,zt[1]=Math.round((r.pos[2]+r.f[2]*R-Kt/2)/k)*k;const q=Math.min(27/Math.max(p,.07),120);let F=zt[0]-8,W=zt[0]+Kt+8,E=zt[1]-8,U=zt[1]+Kt+8;if(u.sx>0?W+=q*u.sx:F+=q*u.sx,u.sz>0?U+=q*u.sz:E+=q*u.sz,s.opts.trees)for(let ne=Math.floor(E/Ve);ne<=Math.floor(U/Ve);ne++)for(let re=Math.floor(F/Ve);re<=Math.floor(W/Ve);re++){const z=ro(re,ne);z.t&&Ut(x,z.t),z.b&&Ut(M,z.b)}if(s.stats.shTrees=x.count+M.count,e.bindFramebuffer(e.FRAMEBUFFER,P.tsh),e.viewport(0,0,Ft,Ft),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.disable(e.DEPTH_TEST),e.enable(e.BLEND),e.blendEquation(e.MAX),e.blendFunc(e.ONE,e.ONE),e.useProgram(l.tsh.p),S(l.tsh,"uTsh",zt[0],zt[1],1/Kt,0),S(l.tsh,"uSun",u.sx,u.sz),S(l.tsh,"uInk",.82,0,0),c&&(S(l.tsh,"uShp",p,.14,.15,0),at(x),S(l.tsh,"uShp",p,.6,.3,0),at(M)),S(l.tsh,"uInk",0,0,.85),S(l.tsh,"uShp",0,0,.2,2),at(x),S(l.tsh,"uShp",0,0,.46,2),at(M),m&&c){const ne=m.pos,re=m.r,z=m.u,ae=m.f,T=_=>ne[1]-_*p-Math.max(s.heightAt(ne[0]-u.sx*_,ne[2]-u.sz*_),0);let K=0,ue=-1;for(let _=0;_<900;){if(_+=3+_*.12,T(_)<=0){ue=_;break}K=_}for(let _=0;_<6&&ue>0;_++){const B=(K+ue)/2;T(B)<=0?ue=B:K=B}const Y=ne[1]-ue*p,Fe=ue/Math.max(Se(u.sunDir[0],u.sunDir[2]),.001);if(ue>0){for(let _=0;_<30;_++){const B=Oo[_*3],h=Oo[_*3+1],te=Oo[_*3+2],J=ne[1]+re[1]*B+z[1]*h+ae[1]*te,N=(J-Y)/p;io[_*4]=ne[0]+re[0]*B+z[0]*h+ae[0]*te-u.sx*N,io[_*4+1]=ne[2]+re[2]*B+z[2]*h+ae[2]*te-u.sz*N,io[_*4+2]=1,io[_*4+3]=0}S(l.tsh,"uInk",0,.8/(1+Fe/300*(Fe/300)),0),S(l.tsh,"uShp",0,0,0,1),e.bindVertexArray(pe),e.bindBuffer(e.ARRAY_BUFFER,Le),e.bufferSubData(e.ARRAY_BUFFER,0,io),e.drawArrays(e.TRIANGLES,0,30)}}e.blendEquation(e.FUNC_ADD),e.disable(e.BLEND)}const zo=1400,Zt=new Float32Array(zo*8),co=[];function Po(r,u,m){let x=0;co.length=0;const M=u.pos,p=Zt;for(const c of r){const f=c.p,k=c.n;if(k<2||x+k*2>zo)continue;const R=x;for(let q=0;q<k;q++){const F=Math.max(q-1,0)*5,W=Math.min(q+1,k-1)*5,E=q*5,U=f[W]-f[F],ne=f[W+1]-f[F+1],re=f[W+2]-f[F+2];let z,ae,T;if(c.flat)z=re,ae=0,T=-U;else{const ue=f[E]-M[0],Y=f[E+1]-M[1],Fe=f[E+2]-M[2];z=ne*Fe-re*Y,ae=re*ue-U*Fe,T=U*Y-ne*ue}const K=f[E+4]/(Se(z,ae,T)||1);for(let ue=-1;ue<=1;ue+=2){const Y=x++*8;p[Y]=f[E]+z*K*ue,p[Y+1]=f[E+1]+ae*K*ue,p[Y+2]=f[E+2]+T*K*ue,p[Y+3]=ue,p[Y+4]=f[E+3],p[Y+5]=0,p[Y+6]=c.kind||0,p[Y+7]=0}}co.push(R,x-R)}if(x){rt(l.trail,u,m),e.bindVertexArray(De),e.bindBuffer(e.ARRAY_BUFFER,Ke),e.bufferSubData(e.ARRAY_BUFFER,0,p,0,x*8),e.enable(e.BLEND),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE_MINUS_SRC_ALPHA);for(let c=0;c<co.length;c+=2)e.drawArrays(e.TRIANGLE_STRIP,co[c],co[c+1]);e.disable(e.BLEND)}}function uo(r,u,m){const x=n.mine,M=n.shard,p=n.glow;x.count=M.count=p.count=0;for(const c of r){const f=c.p,k=c.r*4.5,R=c.kind?M:x;if(R.count>=R.cap||p.count>=p.cap||s.opts.cullF&&ao(u,m,f[0]-k,f[1]-k,f[2]-k,f[0]+k,f[1]+k,f[2]+k)||s.opts.cullO&&Ao(m,f[0],f[1]+k,f[2],k+20))continue;const q=R.data,F=R.count++*8;q[F]=f[0],q[F+1]=f[1],q[F+2]=f[2],q[F+3]=c.r,q[F+4]=c.ph,q[F+5]=c.kind,q[F+6]=c.kind?4.4:3.4,q[F+7]=c.a,p.data.set(q.subarray(F,F+8),p.count++*8)}s.stats.orbs=p.count}function rt(r,u,m){e.useProgram(r.p),S(r,"uCamPos",u.pos),S(r,"uCamR",u.r),S(r,"uCamU",u.u),S(r,"uCamF",u.f),S(r,"uTanFov",u.tan),S(r,"uAspect",m.aspect),S(r,"uProj",m.pa,m.pb),S(r,"uJit",m.jx,m.jy),S(r,"uTime",m.time),S(r,"uFrame",m.frame%64),S(r,"uSunDir",m.sunDir),S(r,"uSunCol",m.sunCol),S(r,"uSunColHi",m.sunColHi),S(r,"uSunXZ",m.sx,m.sz),S(r,"uHaze",m.haze),S(r,"uCloudy",m.cloudy),S(r,"uNight",m.night),S(r,"uTsh",zt[0],zt[1],1/Kt,lo),S(r,"uTshA",Fo)}const Jt=32,$t=new Int32Array(64),eo=new Int32Array(64);function It(r,u,m,x,M){const p=u.pos,c=p[0],f=p[2],k=s.opts,R=M?s.stats:Co;for(let q=m;q<et;q++){const F=2*Math.pow(2,q),W=b/2*F,E=Math.floor((c-W)/(2*F))*2*F,U=Math.floor((f-W)/(2*F))*2*F;e.uniform4f(r.u.uLvl,E,U,F,W);const ne=q===m?me:ot,re=Jt*F;let z=0;for(const ae of ne){R.tAll++;const T=E+ae.bx*re-2*F,K=T+re+4*F,ue=U+ae.bz*re-2*F,Y=ue+re+4*F,Fe=Se(Math.max(T-c,0,c-K),Math.max(ue-f,0,f-Y)),_=Se(Math.max(Math.abs(T-c),Math.abs(K-c)),Math.max(Math.abs(ue-f),Math.abs(Y-f))),B=16+_/90,h=qo(T-B,ue-B,K+B,Y+B),te=h[1]+4;if(k.cullW&&h[1]<-.5){R.tWater++;continue}if(k.cullF&&ao(x,p,T,h[0]-4-Eo*_*_,ue,K,te-Eo*Fe*Fe,Y)){R.tFrustum++;continue}if(M&&k.cullO&&Fe>200&&Do(p,T,ue,K,Y,te,3)){R.tHidden++;continue}$t[z]=ae.cnt,eo[z]=ae.off,z++}if(R.tDrawn+=z,!!z)if(e.bindVertexArray(q===m?X:j),He)He.multiDrawElementsWEBGL(e.TRIANGLES,$t,0,e.UNSIGNED_INT,eo,0,z);else for(let ae=0;ae<z;){let T=ae,K=$t[ae];for(;T+1<z&&eo[T+1]===eo[T]+$t[T]*4;)T++,K+=$t[T];e.drawElements(e.TRIANGLES,K,e.UNSIGNED_INT,eo[ae]),ae=T+1}}}const to=4;let oo=0,bo=0;function Yt(r,u,m){if(e.disable(e.DEPTH_TEST),e.disable(e.BLEND),e.viewport(0,0,A,A),e.useProgram(l.shadow.p),Ee(7,C.height),S(l.shadow,"uDir",Math.sin(V)/A,Math.cos(V)/A),m)S(l.shadow,"uDrop",I*Math.max(Math.tan(r),.012)),S(l.shadow,"uInit",1),e.bindFramebuffer(e.FRAMEBUFFER,P.shadow[1-xt]),Ee(8,C.shadow[xt]),Ze(),xt=1-xt,oo=0;else{S(l.shadow,"uInit",0),e.enable(e.SCISSOR_TEST);for(let x=0;x<u;x++)oo===0&&(bo=r),S(l.shadow,"uDrop",I*Math.max(Math.tan(bo),.012)),e.bindFramebuffer(e.FRAMEBUFFER,P.shadow[1-xt]),Ee(8,C.shadow[xt]),e.scissor(0,oo*A/to,A,A/to),Ze(),++oo===to&&(oo=0,xt=1-xt);e.disable(e.SCISSOR_TEST)}Ee(8,null),Ee(5,C.shadow[xt])}s.settleShadows=function(r,u){Yt(r,1,!0),Yt(r,(u||40)*to,!1)},s.render=function(r){if(!ce)return;Be++;const u=r.cam,m=2.5,x=4e5,M=r.sunEl,p=Math.cos(M),c=r.night||0,f=[.03,.04,.058],k=f.map(_=>1+(_-1)*c),R={aspect:xe/Ce,pa:(x+m)/(x-m),pb:-2*x*m/(x-m),time:r.time,frame:Be,haze:r.haze,cloudy:r.cloudy,night:c};for(const _ in s.stats)s.stats[_]=0;for(const _ in Co)Co[_]=0;R.sx=Math.sin(V),R.sz=Math.cos(V),R.sunDir=[R.sx*p,Math.sin(M),R.sz*p],R.sunCol=Lo(At(u.pos[1],2,6e3),M,r.haze).map((_,B)=>_*20*k[B]),R.sunColHi=Lo(3400,M,r.haze).map((_,B)=>_*20*k[B]);const q=xe>ee*2.2?32:16;R.jx=(Mo(Be%q+1,2)-.5)*2/ee,R.jy=(Mo(Be%q+1,3)-.5)*2/Te,s.lastEnv=R,e.disable(e.BLEND),e.disable(e.CULL_FACE),e.depthMask(!0),Ee(0,C.height),Ee(1,C.aux),Ee(2,C.noise),Ee(3,C.cloud,e.TEXTURE_3D),Ee(4,C.sky),Ee(6,C.refl),s.skip.shadow||Yt(M,r.shadowIters||1,!1),Vo(u,R,r.plane),Ee(10,C.tsh),!s.skip.lut&&(Be%2===0||dt)&&(dt=!1,e.bindFramebuffer(e.FRAMEBUFFER,P.sky),e.viewport(0,0,256,128),e.useProgram(l.skyLut.p),S(l.skyLut,"uSunEl",M),S(l.skyLut,"uCamH",At(u.pos[1],5,5e3)),S(l.skyLut,"uHaze",r.haze),S(l.skyLut,"uLum",k),Ze(),Ee(4,C.sky),e.generateMipmap(e.TEXTURE_2D));const F=_=>[_[0],-_[1],_[2]],W={pos:F(u.pos),r:F(u.r),u:F(u.u),f:F(u.f),tan:u.tan},E=Object.assign({},R,{jx:0,jy:0});e.bindFramebuffer(e.FRAMEBUFFER,P.refl),e.viewport(0,0,C.refl.w,C.refl.h),s.skip.refl||(e.disable(e.DEPTH_TEST),rt(l.skyR,W,E),S(l.skyR,"uZ",0),Ze(),e.enable(e.DEPTH_TEST),e.depthFunc(e.LESS),e.clearDepth(1),e.clear(e.DEPTH_BUFFER_BIT),s.skip.reflT||(rt(l.terrainR,W,E),It(l.terrainR,W,1,Dt(W,R.aspect),!1)),Ee(6,C.refl),e.generateMipmap(e.TEXTURE_2D)),e.enable(e.DEPTH_TEST),e.depthFunc(e.LESS),e.clearDepth(1),e.bindFramebuffer(e.FRAMEBUFFER,P.main),e.viewport(0,0,ee,Te),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),r.plane&&(rt(l.plane,u,R),S(l.plane,"uPlanePos",r.plane.pos),S(l.plane,"uPlaneR",r.plane.r),S(l.plane,"uPlaneU",r.plane.u),S(l.plane,"uPlaneF",r.plane.f),S(l.plane,"uBoost",r.plane.boost||0),S(l.plane,"uRes",ee,Te),e.bindVertexArray(Q),e.drawArrays(e.TRIANGLE_STRIP,0,4));const U=Dt(u,R.aspect),ne=()=>{s.skip.water||(rt(l.water,u,R),S(l.water,"uRes",ee,Te),e.bindVertexArray(D),e.drawElements(e.TRIANGLES,We,e.UNSIGNED_INT,0))};s.opts.waterFirst&&(ne(),e.depthFunc(e.LEQUAL)),s.skip.terrain||(rt(l.terrain,u,R),It(l.terrain,u,0,U,!0)),e.depthFunc(e.LESS),s.opts.waterFirst||ne(),Xt(u,R,U),uo(r.orbs||[],U,u.pos),(n.mine.count||n.shard.count)&&(rt(l.orb,u,R),S(l.orb,"uGlow",0),at(n.mine),at(n.shard));const re=r.gates||[];if(re.length){rt(l.gate,u,R),e.bindVertexArray(be),S(l.gate,"uDisc",0);for(const _ of re){const B=Se(_.p[0]-u.pos[0],_.p[1]-u.pos[1],_.p[2]-u.pos[2]);S(l.gate,"uGate",_.p[0],_.p[1],_.p[2],_.R),S(l.gate,"uGateN",_.n[0],_.n[1],_.n[2],0),S(l.gate,"uTube",Math.max(1.2,B*.0032)),S(l.gate,"uColor",_.color),e.drawElements(e.TRIANGLES,tt,e.UNSIGNED_INT,0)}}if(e.depthFunc(e.LEQUAL),e.depthMask(!1),s.skip.sky||(rt(l.sky,u,R),S(l.sky,"uZ",1),S(l.sky,"uStars",r.stars||0),Ze()),s.opts.trails&&r.trails&&r.trails.length&&Po(r.trails,u,R),re.length||n.glow.count){if(e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),re.length){rt(l.gate,u,R),e.bindVertexArray(Pe),S(l.gate,"uDisc",1);for(const _ of re)_.film&&(S(l.gate,"uGate",_.p[0],_.p[1],_.p[2],_.R),S(l.gate,"uGateN",_.n[0],_.n[1],_.n[2],0),S(l.gate,"uColor",_.color),e.drawElements(e.TRIANGLES,oe,e.UNSIGNED_INT,0))}n.glow.count&&(rt(l.orb,u,R),S(l.orb,"uGlow",1),at(n.glow)),e.disable(e.BLEND)}e.depthMask(!0),e.depthFunc(e.LESS),e.disable(e.DEPTH_TEST);const z=ho||u;e.bindFramebuffer(e.FRAMEBUFFER,P.hist[1-Gt]),e.viewport(0,0,xe,Ce),rt(l.taa,u,R),Ee(7,C.color),Ee(8,C.depth),Ee(9,C.hist[Gt]);const ae=r.plane,T=ae&&Ye?Ye:ae;ae&&(S(l.taa,"uPlanePos",ae.pos),S(l.taa,"uPlaneR",ae.r),S(l.taa,"uPlaneU",ae.u),S(l.taa,"uPlaneF",ae.f),S(l.taa,"uQPlanePos",T.pos),S(l.taa,"uQPlaneR",T.r),S(l.taa,"uQPlaneU",T.u),S(l.taa,"uQPlaneF",T.f)),Ye=ae?{pos:ae.pos.slice(),r:ae.r.slice(),u:ae.u.slice(),f:ae.f.slice()}:null,S(l.taa,"uPCamPos",z.pos),S(l.taa,"uPCamR",z.r),S(l.taa,"uPCamU",z.u),S(l.taa,"uPCamF",z.f),S(l.taa,"uPTanFov",z.tan),S(l.taa,"uReset",vt||r.cut?1:0),S(l.taa,"uInRes",ee,Te),S(l.taa,"uOutRes",xe,Ce),S(l.taa,"uZ",0),Ze(),Gt=1-Gt,vt=!1,ho={pos:u.pos.slice(),r:u.r.slice(),u:u.u.slice(),f:u.f.slice(),tan:u.tan};const K=C.hist[Gt];e.useProgram(l.down.p);let ue=K,Y=xe,Fe=Ce;for(let _=0;_<Je.length;_++){const B=Je[_];e.bindFramebuffer(e.FRAMEBUFFER,B.f),e.viewport(0,0,B.w,B.h),Ee(7,ue),S(l.down,"uPx",.5/Y,.5/Fe),S(l.down,"uKaris",_===0?1:0),Ze(),ue=B.t,Y=B.w,Fe=B.h}e.bindFramebuffer(e.FRAMEBUFFER,P.lum[1-Oe]),e.viewport(0,0,1,1),e.useProgram(l.lum.p),Ee(7,Je[Je.length-1].t),Ee(8,C.lum[Oe]),S(l.lum,"uRate",wt?1:At((r.dt||.016)*2.2,0,1)),Ze(),Oe=1-Oe,wt=!1,e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),e.useProgram(l.up.p);for(let _=Je.length-2;_>=0;_--){const B=Je[_],h=Je[_+1];e.bindFramebuffer(e.FRAMEBUFFER,B.f),e.viewport(0,0,B.w,B.h),Ee(7,h.t),S(l.up,"uPx",1/h.w,1/h.h),Ze()}e.disable(e.BLEND),e.bindFramebuffer(e.FRAMEBUFFER,P.ldr),e.viewport(0,0,xe,Ce),e.useProgram(l.composite.p),Ee(7,K),Ee(8,Je[0].t),Ee(9,C.lum[Oe]),S(l.composite,"uBloomK",1/Je.length),S(l.composite,"uExp",r.exposure||1),S(l.composite,"uBlur",r.blur||0),S(l.composite,"uFade",r.fade||0),S(l.composite,"uTint",r.tint||[0,0,0]),S(l.composite,"uNight",c),Ze(),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,Ae.width,Ae.height),e.useProgram(l.final.p),Ee(7,C.ldr),S(l.final,"uPx",1/xe,1/Ce),S(l.final,"uTime",r.time),S(l.final,"uSharp",r.sharp==null?.5:r.sharp),Ze(),Ee(7,null),Ee(8,null),Ee(9,null)},s.glError=()=>e.getError(),s.lumRead=()=>{const r=new Float32Array(4);return e.bindFramebuffer(e.FRAMEBUFFER,P.lum[Oe]),e.readPixels(0,0,1,1,e.RGBA,e.FLOAT,r),e.bindFramebuffer(e.FRAMEBUFFER,null),r[0]},s.reset=()=>{wt=!0,dt=!0,vt=!0},s.holdFrame=()=>{Be--},s.cellCount=()=>Vt.size,s.cellOf=(r,u)=>ro(Math.floor(r/Ve),Math.floor(u/Ve)),s.buckets=()=>["tree0","tree1","tree2","leaf0","leaf1","leaf2","shC","shB"].map(r=>n[r].count+"/"+n[r].cap),s.tshRead=()=>{const r=new Uint8Array(Ft*Ft*4);return e.bindFramebuffer(e.FRAMEBUFFER,P.tsh),e.readPixels(0,0,Ft,Ft,e.RGBA,e.UNSIGNED_BYTE,r),e.bindFramebuffer(e.FRAMEBUFFER,null),{px:r,origin:zt.slice(),size:Kt,n:Ft,k:lo}}})();(function(){const s="duskwing.save",_e="duskwing.save.bak",I=["gold","narrows","moon"],b=!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches),et={volume:[[0,1,2,3,4,5,6,7,8,9,10],8],muted:[[!1,!0],!1],music:[[!1,!0],!0],shake:[[0,1,2],b?0:2],flash:[[0,1,2],b?1:2],invert:[[!1,!0],!1],pull:[[!1,!0],!0],rumble:[[!1,!0],!0],quality:[[0,1,2],Et.phone?0:1]},V=he=>{try{return localStorage.getItem(he)}catch{return null}},ze=(he,l)=>{try{return localStorage.setItem(he,l),!0}catch{return!1}},e=he=>{const l=Math.floor(Number(he));return l>0&&l<1e10?l:0};function Ae(he){if(!he)return null;try{const l=JSON.parse(he);return l&&typeof l=="object"&&Number(l.v)>=1?l:null}catch{return null}}const ce=fo.Save={bests:{},flight:I[0],set:{},ok:!0,from:"new"};function Be(){const he={};for(const l of I)he[l]=e(V("duskwing.best."+l));return he.gold=he.gold||e(V("duskwing.best")),{bests:he,flight:V("duskwing.flight"),set:{pull:Et.phone?!1:V("duskwing.pad.pull")!=="0",rumble:V("duskwing.pad.rumble")!=="0"}}}ce.load=function(){const he=Ae(V(s)),l=Ae(V(_e)),C=Be(),P=[he,l,C].filter(Boolean);ce.from=he?"save":l?"backup":"old keys";for(const w of I)ce.bests[w]=Math.max(0,...P.map(X=>e(X.bests&&X.bests[w])));const G=P.find(w=>I.includes(w.flight));ce.flight=G?G.flight:I[0];for(const w in et){const X=P.find(j=>j.set&&et[w][0].includes(j.set[w]));ce.set[w]=X?X.set[w]:et[w][1]}},ce.write=function(){const he=V(s),l=Ae(he);if(l&&l.bests)for(const C of I)ce.bests[C]=Math.max(ce.bests[C]||0,e(l.bests[C]));l&&ze(_e,he),ce.ok=ze(s,JSON.stringify({v:1,bests:ce.bests,flight:ce.flight,set:ce.set}));for(const C of I)ce.bests[C]&&ze("duskwing.best."+C,String(ce.bests[C]))},ce.record=function(he,l){const C=e(l);return C<=(ce.bests[he]||0)?!1:(ce.bests[he]=C,ce.write(),!0)},ce.turn=function(he,l){const C=et[he][0],P=C.indexOf(ce.set[he])+l;ce.set[he]=C.length===2?C[(P+2)%2]:C[Math.min(C.length-1,Math.max(0,P))],ce.write()}})();(function(){const s=fo.Sound={ctx:null},_e=[0,2,4,7,9,12,14,16,19,21,24],A=[55,82.6,110.4],I=[[146.83,220,349.23,523.25],[116.54,174.61,293.66,440],[174.61,261.63,440,659.25],[130.81,196,329.63,493.88]],b={volume:8,muted:!1,music:!0};let et=!1,V=0;s.voices=0;const ze=28,e=40,Ae=()=>b.muted?0:b.volume/10,ce=(w,X,j)=>w.setTargetAtTime(X,s.ctx.currentTime,j||.05);s.options=w=>{b.volume=w.volume,b.muted=w.muted,b.music=w.music,s.ctx&&(ce(s.master.gain,Ae()),ce(s.music.gain,b.music?1:0,.3))},s.pause=w=>{et=w,s.ctx&&ce(s.world.gain,w?0:1)},s.wake=()=>{if(s.ctx&&s.ctx.state!=="running"&&!document.hidden){const w=s.ctx.resume();w&&w.catch&&w.catch(()=>{})}},s.sleep=()=>{if(s.ctx&&s.ctx.state==="running"){const w=s.ctx.suspend();w&&w.catch&&w.catch(()=>{})}},s.blocked=()=>!!s.ctx&&s.ctx.state==="suspended"&&!b.muted,s.init=function(){if(s.ctx){s.wake();return}const w=window.AudioContext||window.webkitAudioContext;if(!w)return;let X;try{X=new w}catch{return}s.ctx=X,s.master=X.createGain(),s.master.gain.value=Ae();const j=X.createDynamicsCompressor();s.master.connect(j),j.connect(X.destination),s.world=X.createGain(),s.world.gain.value=et?0:1,s.world.connect(s.master),s.rev=X.createGain(),s.rev.gain.value=.3;const D=X.createDelay(1),Q=X.createDelay(1),be=X.createGain(),Pe=X.createGain(),De=X.createBiquadFilter();D.delayTime.value=.31,Q.delayTime.value=.47,be.gain.value=.42,Pe.gain.value=.38,De.type="lowpass",De.frequency.value=2400,s.rev.connect(D),s.rev.connect(Q),D.connect(be),be.connect(Q),Q.connect(Pe),Pe.connect(De),De.connect(D),D.connect(s.world),Q.connect(s.world);const Ke=X.createBuffer(1,X.sampleRate*2,X.sampleRate),pe=Ke.getChannelData(0);for(let we=0;we<pe.length;we++)pe[we]=Math.random()*2-1;s.noise=Ke;const Le=(we,Qe,We)=>{const tt=X.createBufferSource(),oe=X.createBiquadFilter(),me=X.createGain();return tt.buffer=Ke,tt.loop=!0,oe.type=we,oe.frequency.value=Qe,oe.Q.value=We,me.gain.value=0,tt.connect(oe),oe.connect(me),me.connect(s.world),tt.start(),{f:oe,g:me}};s.wind=Le("bandpass",500,.6),s.hiss=Le("highpass",2600,.5),s.engF=X.createBiquadFilter(),s.engF.type="lowpass",s.engF.frequency.value=300,s.engG=X.createGain(),s.engG.gain.value=0,s.engF.connect(s.engG),s.engG.connect(s.world),s.osc=A.map((we,Qe)=>{const We=X.createOscillator();return We.type=Qe<2?"sawtooth":"triangle",We.frequency.value=we,We.connect(s.engF),We.start(),We}),s.music=X.createGain(),s.music.gain.value=b.music?1:0,s.music.connect(s.world),s.music.connect(s.rev),s.mi=0,Be(),V||(V=setInterval(Be,6e3)),X.onstatechange=()=>{s.mi||Be()}};function Be(){if(!s.ctx||s.ctx.state!=="running"||et||!b.music)return;const w=s.ctx,X=w.currentTime+.1;I[s.mi++%4].forEach((D,Q)=>{const be=w.createOscillator(),Pe=w.createGain(),De=w.createBiquadFilter();be.type=Q<2?"sawtooth":"triangle",be.frequency.value=D,be.detune.value=Q%2?6:-6,De.type="lowpass",De.frequency.value=600+Q*240,Pe.gain.setValueAtTime(0,X),Pe.gain.linearRampToValueAtTime(.03,X+2.8),Pe.gain.linearRampToValueAtTime(.02,X+5.6),Pe.gain.linearRampToValueAtTime(0,X+9),be.connect(De),De.connect(Pe),Pe.connect(s.music),be.start(X),be.stop(X+9.2)})}s.tick=function(w,X,j){if(!s.ctx||et)return;const D=s.ctx.currentTime;s.wind.g.gain.setTargetAtTime((.05+.15*w)*j,D,.1),s.wind.f.frequency.setTargetAtTime(350+900*w,D,.1),s.engG.gain.setTargetAtTime((.05+.05*w)*j,D,.1),s.engF.frequency.setTargetAtTime(170+450*w+500*X,D,.1);for(let Q=0;Q<3;Q++)s.osc[Q].frequency.setTargetAtTime(A[Q]*(.8+.5*w),D,.15);s.hiss.g.gain.setTargetAtTime(.1*X*j,D,.08)};function he(w,X,j,D){s.voices++,w.onended=()=>{s.voices--;for(const Q of X)Q.disconnect()},w.start(j),w.stop(j+D+.05)}const l=w=>s.ctx&&s.voices<(s.ctx.state!=="running"?4:w?e:ze),C=w=>1+(Math.random()*2-1)*w;function P(w,X,j,D,Q,be,Pe,De){if(!l(Pe))return;const Ke=s.ctx,pe=Ke.currentTime+X,Le=Ke.createOscillator(),we=Ke.createGain();Le.type=D,Le.frequency.setValueAtTime(w,pe),be&&Le.frequency.exponentialRampToValueAtTime(be,pe+j),we.gain.setValueAtTime(0,pe),we.gain.linearRampToValueAtTime(Q,pe+.008),we.gain.exponentialRampToValueAtTime(1e-4,pe+j),Le.connect(we),we.connect(De||s.world),De||we.connect(s.rev),he(Le,[Le,we],pe,j)}function G(w,X,j,D,Q,be){if(!l(be))return;const Pe=s.ctx,De=Pe.currentTime,Ke=C(.09),pe=Pe.createBufferSource(),Le=Pe.createBiquadFilter(),we=Pe.createGain();pe.buffer=s.noise,pe.loop=!0,Le.type=Q||"lowpass",Le.frequency.setValueAtTime(X*Ke,De),Le.frequency.exponentialRampToValueAtTime(j*Ke,De+w),we.gain.setValueAtTime(D*C(.08),De),we.gain.exponentialRampToValueAtTime(1e-4,De+w),pe.connect(Le),Le.connect(we),we.connect(s.world),we.connect(s.rev),he(pe,[pe,Le,we],De,w)}s.gate=(w,X)=>{const j=587.33*Math.pow(2,_e[Math.min(w-1,_e.length-1)]/12);P(j,0,1.1,"sine",.2),P(j*2,0,.6,"sine",.06),P(j*1.5,.07,.9,"sine",.09),X&&P(j*2,.14,1.3,"triangle",.09)},s.miss=()=>P(196,0,.4,"triangle",.14,120),s.crash=()=>{G(1.5,2600,60,.9,"lowpass",!0),P(140*C(.06),0,1,"sine",.55,32,!0)},s.begin=()=>{G(1.2,300,5e3,.16,"bandpass"),P(293.66,0,1.4,"sine",.12),P(440,.12,1.4,"sine",.1),P(587.33,.24,1.8,"sine",.1)},s.mine=()=>{G(.7,4e3,120,.7,"lowpass",!0),P(92*C(.06),0,.6,"sawtooth",.3,40,!0)},s.shard=()=>{P(1318.5,0,.5,"sine",.12),P(1975.5,.06,.7,"sine",.1),P(2637,.12,.9,"triangle",.06)},s.whoosh=w=>G(.9*w+.3,500,2600,.11,"bandpass"),s.boost=()=>G(.55,420,1900,.13,"bandpass"),s.pass=()=>G(.45,1700,380,.16,"bandpass"),s.stunt=()=>{P(880,0,.5,"sine",.09),P(1318.5,.07,.7,"sine",.08)},s.low=w=>P(w?392:329.63,0,.16,"sine",w?.1:.06),s.over=()=>{P(293.66,0,3,"sine",.12),P(220,.4,3.2,"sine",.12),P(146.83,.8,4,"sine",.14)},s.click=()=>{s.ctx&&P(660,0,.09,"sine",.12,0,!0,s.master)}})();(function(){const s={A:0,B:1,X:2,Y:3,LB:4,RB:5,LT:6,RT:7,BACK:8,START:9,L3:10,R3:11,UP:12,DOWN:13,LEFT:14,RIGHT:15,HOME:16,TOUCH:17},_e=18,A=(G,w,X)=>Math.min(X,Math.max(w,G)),I=[],b=fo.Pad={PB:s,on:!1,lost:!1,idx:-1,id:"",ps:!0,name:"Controller",freeBtn:8,lx:0,ly:0,rx:0,ry:0,lt:0,rt:0,down:new Array(_e).fill(!1),hit:new Array(_e).fill(!1),lookX:0,lookY:0,away:!1,knock:!1,rumbles:!0,always:!1,hooks:{found(){},lost(){},away(){},used(){},press(){}}},et=()=>{try{return navigator.getGamepads?navigator.getGamepads():I}catch{return I}},V=G=>G&&G.connected&&G.buttons.length>=8&&G.axes.length>=2,ze=G=>G?G.value>0?G.value:G.pressed?1:0:0,e=G=>{let w=0;for(let X=0;X<_e&&X<G.buttons.length;X++)ze(G.buttons[X])>.5&&(w|=1<<X);return w};let Ae=[],ce=[];const Be=()=>{b.lx=b.ly=b.rx=b.ry=b.lt=b.rt=0,b.down.fill(!1),b.hit.fill(!1)},he=G=>G<.14?0:Math.pow(Math.min(1,(G-.14)/.8),1.3)/G*1.15;function l(G,w){b.on=!0,b.lost=!1,b.idx=G.index,b.id=G.id||"";const X=b.id.toLowerCase(),j=/xbox|45e/.test(X),D=!j&&/54c|dualshock|dualsense|playstation|wireless controller/.test(X);b.ps=D,b.name=D?/0ce6|0df2|dualsense/.test(X)?"PS5 controller":"PS4 controller":j?"Xbox controller":"Controller",b.freeBtn=D&&G.buttons.length>17?s.TOUCH:s.BACK;for(let Q=0;Q<_e;Q++)b.down[Q]=!!w&&ze(G.buttons[Q])>.5;b.hooks.found()}b.poll=function(G){const w=b.always||!document.hasFocus||document.hasFocus(),X=et();let j=null,D=0,Q=null,be=!1,Pe=!1;ce.length=0;for(let He=0;He<X.length;He++){const n=X[He];if(!V(n))continue;const ee=e(n),Te=Ae[n.index],xe=Te>=0,Ce=xe?ee&~Te:ee;for(;ce.length<=n.index;)ce.push(-1);ce[n.index]=ee,Ce&&(Pe=!0),b.on&&n.index===b.idx?(j=n,D=Ce):Ce&&!Q&&(Q=n,be=!xe)}const De=Ae;if(Ae=ce,ce=De,b.on&&!j&&(b.on=!1,b.idx=-1,Be(),b.hooks.lost()),!w){(!b.away||Pe&&!b.knock)&&(b.away=!0,b.knock=b.knock||Pe,Be(),b.hooks.away());return}if(b.away){if(b.away=b.knock=!1,j)for(let He=0;He<_e;He++)b.down[He]=!!(Ae[j.index]>>He&1);b.hooks.away()}if(Q&&!D&&(!j||G)&&(j=Q,l(j,be)),!j)return;const Ke=j.buttons,pe=j.axes,Le=pe[0]||0,we=pe[1]||0,Qe=pe[2]||0,We=pe[3]||0,tt=he(Math.hypot(Le,we)),oe=he(Math.hypot(Qe,We));b.lx=A(Le*tt,-1,1),b.ly=A(we*tt,-1,1),b.rx=A(Qe*oe,-1,1),b.ry=A(We*oe,-1,1),b.lt=ze(Ke[s.LT]),b.rt=ze(Ke[s.RT]);let me=Math.max(Math.abs(b.lx),Math.abs(b.ly),Math.abs(b.rx),Math.abs(b.ry))>.25,ot=!1;for(let He=0;He<_e;He++){const n=ze(Ke[He])>.5;b.hit[He]=n&&!b.down[He],b.down[He]=n,n&&(me=!0),b.hit[He]&&(ot=!0)}me&&b.hooks.used(),b.hooks.press(ot)};let C=0,P=0;b.count=0,b.rumble=function(G,w,X){if(!b.on||!b.rumbles)return;const j=Math.max(G,w),D=performance.now();if(D<C&&j<P)return;const Q=et()[b.idx],be=Q&&Q.vibrationActuator;if(!(!be||!be.playEffect)){C=D+X,P=j,b.count++;try{const Pe=be.playEffect("dual-rumble",{startDelay:0,duration:X,strongMagnitude:G,weakMagnitude:w});Pe&&Pe.catch&&Pe.catch(()=>{})}catch{}}}})();(function(){const s=fo.Engine,_e=fo.Save,A=fo.Sound,I=fo.Pad,b=I.PB,et={},V=t=>et[t]||(et[t]=document.getElementById(t)),ze=(t,o,a)=>Math.min(a,Math.max(o,t)),e=(t,o,a)=>t+(o-t)*a,Ae=t=>t*Math.PI/180,ce=(t,o,a=0)=>Math.sqrt(t*t+o*o+a*a),Be=(t,o)=>[t[1]*o[2]-t[2]*o[1],t[2]*o[0]-t[0]*o[2],t[0]*o[1]-t[1]*o[0]],he=t=>{const o=ce(t[0],t[1],t[2])||1;return[t[0]/o,t[1]/o,t[2]/o]},l=(t,o)=>{let a=(t-o)%(Math.PI*2);return a>Math.PI&&(a-=Math.PI*2),a<-Math.PI&&(a+=Math.PI*2),a};let C=20261224;const P=()=>(C=C*1664525+1013904223>>>0,C/4294967296),G=(t,o)=>s.heightAt(t,o),w=t=>Math.max(t,0),X=(t,o)=>w(G(t,o))+(s.forestAt(t,o)>.55?9:0),j=Object.create(null);let D="loading",Q=!1,be=!1,Pe=!1,De=!1;const Ke=1/60;let pe=0,Le=0,we=1/60,Qe=0,We=0,tt=5,oe=.8,me=0,ot=0,He=60;const n={x:0,y:160,z:0,yaw:0,pitch:0,roll:0,f:[0,0,1],u:[0,1,0],r:[1,0,0],speed:118,boost:1,cr:0,fovK:0,dead:0,safe:0,boosting:!1,stunt:null,free:!1,pr:0,pq:0,g:0,rr:0,pull:0,empty:!1};let ee=[],Te=[],xe=[],Ce=0,Bt=null,mt=null;const pt=[{id:"gold",name:"Golden Hour",tag:"Outfly the sunset",info:"Open fjords · the classic run",style:"open",night:0,cloudy:.5,haze:1,light:"daylight",over:"THE SUN HAS SET",shard:"Sun shard",seed:20261224,mines:6,shards:2,drift:12},{id:"narrows",name:"The Narrows",tag:"Thread the fjord",info:"Low between the cliffs · tight rings",style:"canyon",night:0,cloudy:.64,haze:1.2,light:"daylight",over:"THE SUN HAS SET",shard:"Sun shard",seed:777013,mines:4,shards:1,drift:9},{id:"moon",name:"Moonlight",tag:"Outfly the moonset",info:"Night flight · stars and northern lights",style:"open",night:1,cloudy:.4,haze:.8,light:"moonlight",over:"THE MOON HAS SET",shard:"Moon shard",seed:4242,mines:5,shards:2,drift:11}];let de=pt[0],vt=0;const Gt=_e.bests,Oe=_e.set,xt=[0,.35,1];let wt=0,dt=0,ho=0,Ye=45,Je=Ae(6.5),Ie=0,S=0,Xe=0,ct=0,Ee=!0,Ze=0,Mo=!1,Se=null,At=8,Ro=-9,Lt=!1,Go=!1;const nt={P:n,E:s,freeCam:null,sunOverride:null,haze:1,cloudy:.5,auto:!1,noPerf:!1,FLIGHTS:pt,god:!1,count:{crash:0,mine:0,shard:0,stunt:0,near:0}};function Ko(t,o,a){const i=Math.cos(t),v=Math.sin(t),y=Math.cos(o),g=Math.sin(o),H=[y*v,g,y*i],O=[i,0,-v],Z=[-g*v,y,-g*i],Re=Math.cos(a),ye=Math.sin(a);return{f:H,r:[O[0]*Re-Z[0]*ye,O[1]*Re-Z[1]*ye,O[2]*Re-Z[2]*ye],u:[Z[0]*Re+O[0]*ye,Z[1]*Re+O[1]*ye,Z[2]*Re+O[2]*ye]}}function Lo(t,o,a,i){const v=w(G(t[0],t[2]))+3.5;t[1]<v&&(t[1]=v);const y=he([o[0]-t[0],o[1]-t[1],o[2]-t[2]]),g=he([y[2],0,-y[0]]),H=Be(y,g),O=Math.cos(a),Z=Math.sin(a);return{pos:t,f:y,r:[g[0]*O-H[0]*Z,g[1]*O-H[1]*Z,g[2]*O-H[2]*Z],u:[H[0]*O+g[0]*Z,H[1]*O+g[1]*Z,H[2]*O+g[2]*Z],tan:i}}const Eo=t=>Ae(-1.2+15.5*Math.pow(ze(t/75,0,1),.85));function Ho(){let t=null,o=-1e9;for(let a=0;a<500;a++){const i=P()*s.W,v=P()*s.W;if(!(G(i,v)>-15))for(let y=0;y<5;y++){const g=s.SUN_AZ+(y-2)*.4,H=Math.sin(g),O=Math.cos(g);let Z=0;for(let Ne=100;Ne<=5e3&&!(G(i+H*Ne,v+O*Ne)>-2);Ne+=100)Z=Ne;if(Z<1600)continue;let Re=0;for(let Ne=-1;Ne<=1;Ne+=.5)for(let ke=2500;ke<=7e3;ke+=500)Re=Math.max(Re,G(i+Math.sin(g+Ne*.6)*ke,v+Math.cos(g+Ne*.6)*ke));const ye=Math.min(Z,3200)*.3+Re-Math.abs(y-2)*160;ye>o&&(o=ye,t={x:i,z:v,yaw:g})}}return t||{x:0,z:0,yaw:s.SUN_AZ}}function Co(){let t=null,o=-1e9;for(let a=0;a<5e3;a++){const i=P()*s.W,v=P()*s.W,y=P()*Math.PI*2,g=Math.sin(y),H=Math.cos(y);if(G(i,v)>-10)continue;let O=0;for(let ye=60;ye<=2400&&!(G(i+g*ye,v+H*ye)>-3);ye+=60)O=ye;if(O<900)continue;let Z=1e9;for(let ye=0;ye<=900;ye+=300){let Ne=0,ke=0;for(let le=120;le<=520;le+=80)Ne=Math.max(Ne,G(i+g*ye-H*le,v+H*ye+g*le)),ke=Math.max(ke,G(i+g*ye+H*le,v+H*ye-g*le));Z=Math.min(Z,Ne,ke)}const Re=Math.min(Z,700)+Math.min(O,2e3)*.1;Re>o&&(o=Re,t={x:i,z:v,yaw:y})}return t}function no(t,o){const a=de.style==="canyon",i=a?430+P()*230+Math.min(o,30)*3:620+P()*340+Math.min(o,40)*4,v=a?Math.max(23,33-o*.2):Math.max(27,40-o*.22),y=110+460*(.5-.5*Math.cos(o*.37))*(.55+.45*Math.sin(o*.11+1)),g=a?13:11,H=a?1.9:1.5,O=a?34:50;let Z=null,Re=1e18;for(let ye=0;ye<g;ye++){const Ne=(ye/(g-1)-.5)*H+(P()-.5)*.12,ke=t.hd+Ne,le=Math.sin(ke),it=Math.cos(ke),lt=t.x+le*i,ht=t.z+it*i;let gt=w(G(lt,ht))+v+(a?12+P()*26:18+P()*55)+14*s.forestAt(lt,ht);for(let yt=.15;yt<=1.4;yt+=.05){const kt=w(G(t.x+le*i*yt,t.z+it*i*yt))+O,bt=yt<=1?(kt-t.y*(1-yt))/yt:kt-(yt-1)*i*.3;bt>gt&&(gt=bt)}gt=Math.max(gt,t.y-.4*i);const Rt=(gt-t.y)/i;let St;if(a){let yt=0,kt=0;for(let bt=110;bt<=430;bt+=80)yt=Math.max(yt,G(lt-it*bt,ht+le*bt)),kt=Math.max(kt,G(lt+it*bt,ht-le*bt));St=gt*1.1+Math.abs(Ne)*60-.22*Math.min(yt,kt,600)+P()*50}else St=Math.abs(gt-y)+Math.abs(Ne)*140+P()*120;Rt>.36&&(St+=600+1e4*(Rt-.36)),gt>2050&&(St+=1e6),St<Re&&(Re=St,Z={x:lt,y:gt,z:ht,hd:ke,R:v})}if(o>=de.drift){const ye=Math.min(22,8+(o-de.drift)*1.1),Ne=Math.cos(Z.hd),ke=-Math.sin(Z.hd),le=Math.max(w(G(Z.x+Ne*ye,Z.z+ke*ye)),w(G(Z.x-Ne*ye,Z.z-ke*ye)))+Z.R+12;Z.y=Math.max(Z.y,le)+ye*.5,Z.c=[Z.x,Z.y,Z.z],Z.mv={A:ye,w:.8+P()*.5,ph:P()*6.283,ex:Ne,ez:ke}}return Z.n=he([Z.x-t.x,Z.y-t.y,Z.z-t.z]),Z.p=[Z.x,Z.y,Z.z],Z.i=o,mo(t,Z,o),Z}function mo(t,o,a){const i=o.x-t.x,v=o.y-t.y,y=o.z-t.z,g=ce(i,y)||1,H=y/g,O=-i/g,Z=(Re,ye,Ne,ke,le)=>{const it=t.x+i*Re+H*ye,lt=t.z+y*Re+O*ye,ht=Math.max(t.y+v*Re+Ne,w(G(it,lt))+(ke?14:24));xe.push({x:it,y:ht,z:lt,y0:ht,r:le,kind:ke,i:a,ph:P(),a:1,gone:!1,near:1e9})};if(a>=de.mines){const Re=1+(P()<Math.min(.75,(a-de.mines)*.06)?1:0)+(a>de.mines+14&&P()<.4?1:0);for(let ye=0;ye<Re;ye++){const Ne=P()<.45;Z(.32+.5*P(),Ne?(P()-.5)*14:(P()<.5?-1:1)*(16+P()*26),(P()-.5)*16,0,6.5)}}a>=de.shards&&P()<.62&&Z(.3+.45*P(),(P()<.5?-1:1)*(38+P()*46),-10-P()*30,1,4.2)}function Uo(t){let o=ee.length?ee[ee.length-1]:t;for(;ee.length<5;){const a=no(o,Ce++);ee.push(a),o=a}}function No(){ee=[],xe=[],Ce=0,Uo({x:n.x,y:n.y,z:n.z,hd:n.yaw})}function qo(){for(const t of ee){if(!t.mv)continue;const o=pe*t.mv.w+t.mv.ph,a=Math.cos(o)*t.mv.A;t.x=t.c[0]+t.mv.ex*a,t.z=t.c[2]+t.mv.ez*a,t.y=t.c[1]+Math.sin(o)*t.mv.A*.5,t.p[0]=t.x,t.p[1]=t.y,t.p[2]=t.z}}function Bo(t,o){const a=ee[0]?ee[0].i:0;for(const i of xe){if(i.kind===0&&(i.y=i.y0+Math.sin(pe*.9+i.ph*6.283)*3),i.gone){i.a-=t*6;continue}if(!o)continue;const v=(n.x-i.x)**2+(n.y-i.y)**2+(n.z-i.z)**2;i.kind===0&&v<(i.r+4.5)**2?(i.gone=!0,Ao(i)):i.kind===1&&v<289?(i.gone=!0,Do(i)):i.kind===0&&(v>i.near&&i.near<576?(A.pass(),_t(0,.3,60),nt.count.near++,i.near=-1):i.near>=0&&(i.near=v))}xe=xe.filter(i=>i.a>0&&i.i>=a)}function Ao(t){dt=0,Ye=Math.max(.01,Ye-4),Ze=.9,Ie=.55,n.speed*=.8,n.boost=Math.max(0,n.boost-.15),Te.push({p:[t.x,t.y,t.z],n:n.f.slice(),R:9,t:0,col:[60,5,2]}),_t(.9,.6,320),A.mine(),f("Mine","−4 s "+de.light),nt.count.mine++}function Do(t){const o=150*Math.max(1,Math.min(dt,8));wt+=o,Ye=Math.min(75,Ye+2.5),n.boost=Math.min(1,n.boost+.2),S=.6,Te.push({p:[t.x,t.y,t.z],n:n.f.slice(),R:6,t:0,col:[50,30,7]}),_t(0,.4,70),A.shard(),f("+"+o,de.shard+" · +2.5 s"),nt.count.shard++}const Dt=Math.PI*2,ao=(t,o)=>t[0]*o[0]+t[1]*o[1]+t[2]*o[2];function _o(){const t=n.f;n.pitch=Math.asin(ze(t[1],-1,1)),ce(t[0],t[2])>.02&&(n.yaw=Math.atan2(t[0],t[2])),n.roll=Math.atan2(-n.r[1],n.u[1])}function Qt(t,o,a){const i=Ko(t,o,a);n.f=i.f,n.u=i.u,n.r=i.r,n.stunt=null,n.pr=n.pq=n.g=n.rr=n.pull=0,_o()}function Tt(t,o,a){const i=Math.cos(a),v=Math.sin(a);for(let y=0;y<3;y++){const g=t[y],H=o[y];t[y]=g*i+H*v,o[y]=H*i-g*v}}function Wo(t){const o=Math.cos(t),a=Math.sin(t);for(const i of[n.f,n.u,n.r]){const v=i[0],y=i[2];i[0]=v*o+y*a,i[2]=y*o-v*a}}function po(t){const o=n.f[2],a=-n.f[0],i=ce(o,a);if(i<.05)return;const v=[o/i,0,a/i],y=Math.cos(t),g=-Math.sin(t);for(const H of[n.f,n.u,n.r]){const O=ao(v,H),Z=Be(v,H);for(let Re=0;Re<3;Re++)H[Re]=H[Re]*y+Z[Re]*g+v[Re]*O*(1-y)}}const Io=.4;let Ht=null,Ve=1,vo=-9;function Wt(t,o){if(!(n.dead>0)){if(n.stunt){n.stunt.kind===t&&t!=="roll"?(n.stunt=null,Ht=null):(Ht=t,Ve=o||1,vo=pe);return}Ht=null,n.stunt={kind:t,dir:o||1,done:0,phase:0,off:[0,0,0],r0:n.r.slice(),u0:n.u.slice()},D==="playing"&&A.whoosh(t==="roll"?.6:1)}}function Vt(t,o){if(D!=="playing")return;if(o<=50){if(pe-Ro<2.5)return;Ro=pe}const a=Math.max(1,Math.min(dt,8));wt+=o*a,n.boost=Math.min(1,n.boost+.1),S=.4,f(t,"+"+(o*a).toLocaleString()),_t(.25,.5,140),A.stunt(),nt.count.stunt++}function so(){n.free=!n.free,n.pr=n.pq=0,V("mode").style.opacity=n.free?"1":"0",f(n.free?"Free flight":"Assisted flight",n.free?"No auto-level · roll and loop by hand":"Auto-level on")}function Ct(t,o){const a=n.f,i=n.u,v=n.r,y=[a[0],a[1],a[2]],g=ce(a[0],a[2]),H=n.free&&!o.auto;let O=n.stunt,Z=0;if(!O&&Ht&&(pe-vo<Io&&Wt(Ht,Ve),Ht=null,O=n.stunt),!O&&o.rollKey&&(Wt("roll",o.rollKey),O=n.stunt),O&&O.kind==="roll"){const le=Math.min((.3+.7*Math.sin(Math.PI*O.done/Dt))*5.4*t,Dt-O.done);O.done+=le,Z=O.dir*le/t,Tt(i,v,O.dir*le);const it=Math.sin(Math.PI*O.done/Dt),lt=6.5*it*it,ht=Math.sin(O.done)*O.dir*lt,gt=(1-Math.cos(O.done))*lt,Rt=O.off,St=[O.r0[0]*ht+O.u0[0]*gt,O.r0[1]*ht+O.u0[1]*gt,O.r0[2]*ht+O.u0[2]*gt];n.x+=St[0]-Rt[0],n.y+=St[1]-Rt[1],n.z+=St[2]-Rt[2],O.off=St,O.done>=Dt-1e-6&&(n.stunt=null,Vt("Barrel roll",50))}else if(O&&O.kind==="loop"){const le=Math.min(n.speed/88*t,Dt-O.done);O.done+=le,Tt(a,i,le),Tt(i,v,(o.roll||0)*.8*t),O.done>=Dt-1e-6&&(n.stunt=null,Vt("Loop",400))}else if(O)if(O.phase===0){const le=Math.min(n.speed/80*t,Math.PI-O.done);O.done+=le,Tt(a,i,le),O.done>=Math.PI-1e-6&&(O.phase=1,O.done=0)}else{const le=Math.min((.3+.7*Math.sin(O.done))*4.8*t,Math.PI-O.done);O.done+=le,Z=O.dir*le/t,Tt(i,v,O.dir*le),O.done>=Math.PI-1e-6&&(n.stunt=null,Vt("Turn-back",250))}else if(H)n.pr+=(o.roll*3.2-n.pr)*Math.min(1,t*9),n.pq+=(o.pitch*1.3-n.pq)*Math.min(1,t*9),Tt(i,v,n.pr*t),Tt(a,i,n.pq*t),Z=n.pr,po(-.16*(1-Math.abs(i[1]))*g*t);else{const le=n.roll,it=ze(l(o.roll*1.15,le)*4.2,-5,5)*Math.min(1,g*3);Tt(i,v,it*t),Z=it,Wo(Math.sin(le+it*t)*.98*t*Math.min(1,g*2)),po(o.pitch*.95*t),_o(),Math.abs(o.pitch)<.05&&po(-n.pitch*Math.min(1,t*.45));const lt=Math.abs(n.pitch)-1.05;lt>0&&po(-Math.sign(n.pitch)*Math.min(lt,1.8*t)),g<.06&&Tt(a,i,-Math.sign(a[1])*1.2*t)}n.y>2300&&a[1]>-.15&&po(-1.2*t);const Re=he(a),ye=he(Be(i,Re)),Ne=Be(Re,ye);for(let le=0;le<3;le++)a[le]=Re[le],v[le]=ye[le],i[le]=Ne[le];_o(),n.g=ce(a[0]-y[0],a[1]-y[1],a[2]-y[2])/t,n.rr=Z,n.pull+=((H&&!n.stunt?Math.abs(o.pitch):0)-n.pull)*Math.min(1,t*6);let ke=118;n.boosting=!1,n.boost<=.01?n.empty=!0:n.empty&&(!o.boost||n.boost>.12)&&(n.empty=!1),o.boost&&!n.empty?(ke=208,n.boost=Math.max(0,n.boost-t*.22),n.boosting=!0):o.brake&&(ke=74),ke-=a[1]*36,n.speed+=(ke-n.speed)*Math.min(1,t*(ke>n.speed?1.1:.7)),n.x+=a[0]*n.speed*t,n.y+=a[1]*n.speed*t,n.z+=a[2]*n.speed*t,n.fovK+=((n.boosting?1:0)-n.fovK)*Math.min(1,t*3),n.safe>0&&(n.safe-=t)}let xo=0,go=0,yo=!1;const _t=(t,o,a)=>{Lt&&I.rumble(t,o,a)};I.hooks.found=()=>{xo=go=0,L(),Lt=!0,Ft()},I.hooks.lost=()=>{const t=Lt;Lt=!1,t&&D==="playing"&&!Q&&(I.lost=!0,It()),Xt()},I.hooks.away=()=>Xt(),I.hooks.used=()=>{L(),Lt||(Lt=!0,Ft())},I.hooks.press=t=>{const o=I.hit,a=I.down,i=be||Q,v=i||D==="title"?(a[b.RIGHT]||I.lx>.6?1:0)-(a[b.LEFT]||I.lx<-.6?1:0):0,y=i?(a[b.DOWN]||I.ly>.6?1:0)-(a[b.UP]||I.ly<-.6?1:0):0;v&&v!==xo&&(i?m(v):Zt(vt+v)),y&&y!==go&&u(y),xo=v,go=y,t&&(A.wake(),i&&(yo=!0),be?o[b.A]||o[b.B]||o[b.X]||o[b.START]?p(!1):o[b.Y]&&ro():D==="playing"&&!Q?o[b.START]?It():(o[b.Y]&&Wt("loop"),o[b.X]&&Wt("turn",I.lx<-.3?-1:1),o[I.freeBtn]&&so()):D==="playing"?o[b.START]||o[b.A]?It():o[b.B]?eo():o[b.RB]?$t():o[b.Y]?ro():o[b.X]?(x("rumble",1),_t(.5,.6,180)):o[b.LB]&&x("pull",1):(D==="title"||D==="gameover"&&Xe>1.5)&&(o[b.A]||o[b.START])?uo():D==="gameover"&&Xe>1.5&&o[b.B]?Po():D==="title"&&o[b.Y]?ro():D==="title"&&o[b.X]&&p(!0))};function ro(){if(document.fullscreenElement)document.exitFullscreen();else if(document.documentElement.requestFullscreen){const t=document.documentElement.requestFullscreen();t&&t.catch&&t.catch(()=>{})}}const Ut={},at=["pauseH","keys","press0","padMsg","hint","boostLbl","mode","press1","esc1","press2","esc2","padLine"];function Xt(){if(!Ut.keys)for(const i of at)Ut[i]=V(i).innerHTML;const t=Lt&&I.on,o=" &nbsp;·&nbsp; ",a={};for(const i of at)a[i]=Ut[i];if(I.on&&(a.padMsg=I.name+" connected"),be&&(a.pauseH="SETTINGS",a.press2="Press Esc when done",a.esc2=a.padLine=""),I.lost&&(a.padLine="Controller disconnected · plug it back in and press a button"),t){const i=I.ps?{a:"✕",b:"◯",x:"▢",y:"△",lb:"L1",rb:"R1",lt:"L2",rt:"R2",st:"OPTIONS"}:{a:"A",b:"B",x:"X",y:"Y",lb:"LB",rb:"RB",lt:"LT",rt:"RT",st:"Start"},v=I.freeBtn===b.TOUCH?"Touchpad":I.ps?"SHARE":"Back",y=g=>"<b>"+g+"</b>";a.keys=y("Left stick")+" fly"+o+y(i.rt)+" boost"+o+y(i.lt)+" brake"+o+y("Right stick")+" look around<br>"+y(i.lb+" "+i.rb)+" barrel roll"+o+y(i.y)+" loop"+o+y(i.x)+" turn back"+o+y(v)+" free flight, no auto-level",a.press0="← → choose a flight"+o+i.a+" to fly"+o+i.x+" settings",a.padMsg=I.name+" connected"+o+i.y+" full screen",a.hint=y("Left stick")+" fly &nbsp; "+y("Right stick")+" look<br>"+y(i.lb+" "+i.rb)+" barrel roll &nbsp; "+y(i.y)+" loop &nbsp; "+y(i.x)+" turn back<br>"+y(v)+" free flight &nbsp; "+y(i.rt)+" boost &nbsp; "+y(i.lt)+" brake<br>"+y(i.st)+" pause and settings",a.boostLbl="Boost · "+i.rt,a.mode="Free flight · "+v,a.press1="Press "+i.a+" to fly again",a.esc1=i.b+" · choose another flight",a.press2="Press "+i.st+" to resume",a.esc2=i.rb+" · start again"+o+i.b+" · choose another flight",be?(a.press2="Press "+i.a+" when done",a.esc2="",a.padLine=i.y+" full screen"):a.padLine=i.y+" full screen"+o+i.x+" rumble "+y(Oe.rumble?"on":"off")+o+i.lb+" stick "+y(Oe.pull?"pull back to climb":"push up to climb")}if(I.away&&I.knock&&(a.padMsg=a.padLine="Click the game once to use the controller"),Et.phone){const i=(v,y)=>'<button data-k="'+v+'">'+y+"</button>";a.keys="Left thumb steers · buttons on the right boost, brake, roll and loop",a.padMsg=a.hint=a.padLine="",a.boostLbl="Boost",a.mode="Free flight",a.press0=i("go","Fly")+i("set","Settings"),a.press1=i("go","Fly again")+i("quit","Choose another flight"),a.esc1="",a.press2=be?i("go","Done"):i("go","Resume")+i("again","Start again")+i("quit","Quit"),a.esc2=""}for(const i of at)V(i).innerHTML=a[i];V("padMsg").classList.toggle("on",I.on)}function Ft(){Xt(),D==="playing"&&(ct=0,V("hint").style.opacity="1")}function Kt(){let t=(j.ArrowRight||j.KeyD?1:0)-(j.ArrowLeft||j.KeyA?1:0),o=(j.ArrowUp||j.KeyW?1:0)-(j.ArrowDown||j.KeyS?1:0);Oe.invert&&(o=-o);let a=!!j.Space,i=!!(j.ShiftLeft||j.ShiftRight),v=(j.KeyE?1:0)-(j.KeyQ?1:0);return I.on&&(I.lx&&(t=I.lx),I.ly&&(o=Oe.pull?I.ly:-I.ly),(I.rt>.25||I.down[b.A])&&(a=!0),(I.lt>.25||I.down[b.B])&&(i=!0),!I.down[b.RB]&&!I.down[b.LB]&&(yo=!1),yo||(I.down[b.RB]?v=1:I.down[b.LB]&&(v=-1))),{roll:ze(t,-1,1),pitch:ze(o,-1,1),boost:a,brake:i,rollKey:v}}function zt(){const t=ee[0];if(!t)return{roll:0,pitch:0,auto:!0};const o=t.x-n.x,a=t.y-n.y,i=t.z-n.z;let v=Math.atan2(a,ce(o,i));for(const g of[150,300,500]){const H=Math.atan2(w(G(n.x+Math.sin(n.yaw)*g,n.z+Math.cos(n.yaw)*g))+60-n.y,g);H>v&&(v=H)}let y=0;for(const g of xe){if(g.kind||g.gone)continue;const H=g.x-n.x,O=g.z-n.z,Z=H*Math.sin(n.yaw)+O*Math.cos(n.yaw);if(Z<0||Z>320)continue;const Re=H*Math.cos(n.yaw)-O*Math.sin(n.yaw);Math.abs(Re)<22&&Math.abs(g.y-n.y-Math.sin(n.pitch)*Z)<22&&(y+=(Re>0?-1:1)*(1-Z/320)*1.8)}return{roll:ze(l(Math.atan2(o,i),n.yaw)*2.2+y,-1,1),pitch:ze((v-n.pitch)*4,-1,1),auto:!0}}function io(){if(n.safe>0)return!1;if(n.y-2.4<X(n.x,n.z)||n.y+n.f[1]*5-1.4<X(n.x+n.f[0]*5,n.z+n.f[2]*5))return!0;const t=n.r[0]*5.5,o=n.r[1]*5.5,a=n.r[2]*5.5;return n.y+o+3.2<w(G(n.x+t,n.z+a))||n.y-o+3.2<w(G(n.x-t,n.z-a))}function lo(t){const o=Bt||{x:mt.x,y:160,z:mt.z,hd:mt.yaw};n.x=o.x,n.y=Math.max(o.y,w(G(o.x,o.z))+60),n.z=o.z,Qt(o.hd,0,0),n.speed=118,n.safe=1.5,n.dead=0,n.cr=0,n.empty=!1,Ee=!0,Ht=null,T(),ee=[],xe=[],Uo({x:n.x,y:n.y,z:n.z,hd:n.yaw}),t||f("Back in the air","Last gate")}function Fo(t){const o=ee[0];if(!o)return;const a=(n.x-o.x)*o.n[0]+(n.y-o.y)*o.n[1]+(n.z-o.z)*o.n[2];if(o.s!==void 0&&o.s<0&&a>=0){const i=(n.x-o.x)**2+(n.y-o.y)**2+(n.z-o.z)**2,v=Math.sqrt(Math.max(i-a*a,0)),y=v<o.R-1;ee.shift(),Uo(),y?(Te.push({p:o.p,n:o.n,R:o.R,t:0}),Bt=o,t&&Oo(o,v)):t&&(dt=0,f("Missed","Combo lost"),A.miss())}else o.s=a}function Oo(t,o){dt++,ho++;const a=n.stunt?n.stunt.kind==="roll"?"Rolled through":"Stunt ring":n.u[1]<-.45?"Inverted":Math.abs(n.u[1])<.3?"Knife edge":"",i=Math.min(dt,8),v=o<t.R*.3,y=(100+(v?50:0)+(a?100:0))*i,g=Math.max(3.6,6.6-t.i*.05)+(v?1:0);wt+=y,Ye=Math.min(75,Ye+g),n.boost=Math.min(1,n.boost+.28),S=1,f("+"+y,a?a+" · ×"+i:v?"Bullseye · ×"+i:i>1?"Combo ×"+i:"+"+g.toFixed(1)+" s "+de.light),_t(v?.35:.15,v?.7:.5,v?130:90),A.gate(dt,v);const H=V("flash");H.style.transition="none",H.style.opacity=String(.55*xt[Oe.flash]),H.offsetWidth,H.style.transition="opacity .5s",H.style.opacity="0"}const Vo=()=>Ae(de.night?12:6.5);function zo(){C=de.seed+17,n.x=mt.x,n.z=mt.z,n.y=de.style==="canyon"?95:150,Qt(mt.yaw,0,0),n.speed=118,n.dead=0,n.safe=0,n.cr=0,n.empty=!1,Bt=null,Te=[],Ee=!0,Ht=null,T(),No()}function Zt(t){vt=(t+pt.length)%pt.length,de=pt[vt],_e.flight!==de.id&&(_e.flight=de.id,_e.write()),nt.haze=de.haze,nt.cloudy=de.cloudy,de.start||(C=de.seed,de.start=de.style==="canyon"&&Co()||Ho()),mt=de.start,zo(),Je=Vo(),s.reset(),s.settleShadows(Je,20),document.querySelectorAll("#flights .fl").forEach((o,a)=>o.classList.toggle("on",a===vt)),V("tag").textContent=de.tag,V("lightLbl").textContent=de.light+" left",V("overH").textContent=de.over}function co(){pt.forEach((t,o)=>{const a=V("fb"+o);a&&(a.textContent=Gt[t.id]?"Best "+Math.round(Gt[t.id]).toLocaleString():"")})}function Po(){D="title",Q=be=!1,A.pause(!1),to(),V("over").classList.add("hidden"),V("pause").classList.add("hidden"),V("hud").classList.add("hidden"),V("title").classList.remove("hidden"),co(),Zt(vt),Xt()}function uo(){A.init(),A.pause(!1),_t(.3,.5,200),A.begin(),D="playing",Q=!1,I.lost=!1,R=0,to(),wt=0,dt=0,ho=0,Ye=45,n.boost=1,ct=0,Xe=0,zo(),V("title").classList.add("hidden"),V("over").classList.add("hidden"),V("pause").classList.add("hidden"),De||V("hud").classList.remove("hidden"),V("hint").style.opacity="1",Ro=-9,V("mode").style.opacity=n.free?"1":"0",f("Chase the light","Fly through the rings")}const rt=()=>D==="playing"&&_e.record(de.id,wt);function Jt(){wt=Math.floor(wt);const t=rt();D="gameover",Xe=0,to(),V("overScore").textContent=wt.toLocaleString(),V("overGates").textContent=ho,V("overBest").textContent=(Gt[de.id]||0).toLocaleString(),V("newbest").textContent=t?"New best":"",V("hud").classList.add("hidden"),_t(.5,.2,500),A.over(),n.stunt=null,Ht=null}function $t(){const t=rt();uo(),t&&f("New best saved",Gt[de.id].toLocaleString())}function eo(){rt(),Po()}function It(){D==="playing"&&(Q=!Q,Q||(I.lost=!1),A.pause(Q),V("pause").classList.toggle("hidden",!Q),to(),r(),Xt())}const to=()=>document.body.classList.toggle("fly",D==="playing"&&!Q),oo=["Off","Low","Full"],bo=[["volume","Volume",t=>Oe.muted?"Muted":t?"●".repeat(t)+"<s>"+"●".repeat(10-t)+"</s>":"Off"],["music","Music",t=>t?"On":"Off"],["shake","Camera shake",t=>oo[t]],["flash","Flashes",t=>oo[t]],["invert","Keyboard ↑",t=>t?"Dives":"Climbs"],["pull","Controller stick",t=>t?"Pull back to climb":"Push up to climb"],["rumble","Controller rumble",t=>t?"On":"Off"],["quality","Picture",t=>["Fast","Balanced","Sharp"][t]]].filter(t=>!Et.phone||t[0]!=="invert"&&(t[0]!=="rumble"||navigator.vibrate)).map(t=>Et.phone&&t[0]==="pull"?[t[0],"Stick",t[2]]:Et.phone&&t[0]==="rumble"?[t[0],"Vibration",t[2]]:t);let Yt=0;function r(){V("set").innerHTML=bo.map((t,o)=>'<div class="r'+(o===Yt?" on":"")+'" data-r="'+o+'"><span>'+t[1]+'</span><u data-d="-1">‹</u><b>'+t[2](Oe[t[0]])+'</b><u data-d="1">›</u></div>').join("")+(_e.ok?"":"<p>This browser is not letting the game save</p>")}function u(t){Yt=(Yt+t+bo.length)%bo.length,r(),A.click()}function m(t){x(bo[Yt][0],t)}function x(t,o){t==="volume"&&Oe.muted&&(Oe.muted=!1,o=0),_e.turn(t,o),M(),t==="quality"&&Nt(),r(),Xt(),A.click()}const M=()=>{A.options(Oe),I.rumbles=Oe.rumble};function p(t){D==="title"&&(be=t,t&&(A.init(),r()),V("pause").classList.toggle("hidden",!t),V("title").classList.toggle("hidden",t),Xt())}let c=0;function f(t,o){const a=V("call");if(a.innerHTML="",a.appendChild(document.createTextNode(t)),o){const i=document.createElement("small");i.textContent=o,a.appendChild(i)}a.classList.remove("show"),a.offsetWidth,a.classList.add("show"),c=pe}function k(t){const o=Math.max(1,Math.ceil(t/Ke-.05)),a=t/o;for(let i=0;i<o;i++)q(a)}let R=0;function q(t){pe+=t;const o=Kt();for(const a of Te)a.t+=t;if(Te=Te.filter(a=>a.t<.7),Ie=Math.max(0,Ie-t*1.4),S=Math.max(0,S-t*3),Ze=Math.max(0,Ze-t*1.6),qo(),D==="playing"){ct+=t,ct>14&&(V("hint").style.opacity="0"),n.dead>0?(n.dead-=t,Bo(t,!1),ae(t),n.dead<=0&&lo(!1)):(Ct(t,nt.auto?zt():o),Fo(!0),Bo(t,!0),ue(),n.boosting&&!Go&&(_t(.35,.3,160),A.boost()),Go=n.boosting,Mo=n.y-w(G(n.x,n.z))<48,Mo&&(n.boost=Math.min(1,n.boost+t*.13),wt+=t*30*Math.max(1,Math.min(dt,8))),io()&&(n.dead=1.1,Ie=1,Ze=1,dt=0,Ye=Math.max(.01,Ye-6),_t(1,1,550),A.crash(),re(),f("Crashed","−6 s "+de.light),nt.count.crash++)),Ye-=t,nt.god&&(Ye=45);const a=Ye<10?Math.ceil(Ye):0;a&&a!==R&&A.low(a<=3),R=a,Ye<=0&&(Ye=0,Jt())}else{if(D==="gameover"&&(Xe+=t,Xe>1.4&&V("over").classList.contains("hidden")&&V("over").classList.remove("hidden")),n.dead>0&&lo(!0),D==="title"&&!n.stunt&&pe>At){At=pe+6+Math.random()*7;const a=n.y-Math.max(w(G(n.x,n.z)),w(G(n.x+n.f[0]*300,n.z+n.f[2]*300)),w(G(n.x+n.f[0]*600,n.z+n.f[2]*600)));a>70&&Math.abs(n.roll)<.5&&Wt(a>260&&Math.random()<.3?"loop":"roll",Math.random()<.5?-1:1)}Ct(t,zt()),Fo(!1),Bo(t,!1),ue(),io()&&lo(!0)}}const F={f:[0,0,1],u:[0,1,0]};function W(t){const o=n.f,a=n.stunt;Ee&&(F.f=o.slice(),F.u=[0,1,0],n.cr=0);const i=he([o[0],o[1]*.8,o[2]]),v=1-Math.exp(-t*5);F.f=he([F.f[0]+(i[0]-F.f[0])*v,F.f[1]+(i[1]-F.f[1])*v,F.f[2]+(i[2]-F.f[2])*v]);const y=qt=>{const jt=ao(qt,F.f);return[qt[0]-F.f[0]*jt,qt[1]-F.f[1]*jt,qt[2]-F.f[2]*jt]};let g=he(y(F.u)),H=y([0,1,0]);const O=a&&a.kind!=="roll"&&a.phase===0?1:ze(n.pull*1.6,0,1),Z=ce(H[0],H[1],H[2]);if(Z>.05){if(H=[H[0]/Z,H[1]/Z,H[2]/Z],ao(g,H)<-.85){const jt=Be(g,F.f),wo=n.rr<0?-.5:.5,To=y(n.u);H=he([To[0]+jt[0]*wo,To[1]+jt[1]*wo,To[2]+jt[2]*wo])}const qt=Math.min(1,t*3.5*(1-O)*(1-F.f[1]*F.f[1]));g=he([g[0]+(H[0]-g[0])*qt,g[1]+(H[1]-g[1])*qt,g[2]+(H[2]-g[2])*qt])}F.u=g,n.cr+=(.34*Math.sin(n.roll)*(a||n.free?.3:1)-n.cr)*(1-Math.exp(-t*3.5));const Re=21+n.fovK*5,ye=5.2,Ne=Ze*xt[Oe.shake]*.6,ke=Math.sin(pe*71)*Ne,le=Math.cos(pe*83)*Ne,it=1-Math.exp(-t*7);I.lookX+=((Lt?I.rx:0)-I.lookX)*it,I.lookY+=((Lt?I.ry:0)-I.lookY)*it;let lt=F.f,ht=16;const gt=ce(I.lookX,I.lookY);if(gt>.003){const qt=I.lookX*2.7,jt=-I.lookY*.55,wo=he(Be(g,F.f)),To=Math.cos(qt),Yo=Math.sin(qt),jo=Math.cos(jt),Qo=Math.sin(jt);lt=he([(F.f[0]*To+wo[0]*Yo)*jo+g[0]*Qo,(F.f[1]*To+wo[1]*Yo)*jo+g[1]*Qo,(F.f[2]*To+wo[2]*Yo)*jo+g[2]*Qo]),ht=16*Math.max(0,1-gt*2.5)}const Rt=[n.x-lt[0]*Re+g[0]*ye+ke,n.y-lt[1]*Re+g[1]*ye+le,n.z-lt[2]*Re+g[2]*ye],St=w(G(Rt[0],Rt[2]))+3.5;Rt[1]<St&&(Rt[1]=St);const yt=he([n.x+o[0]*ht+g[0]*2.2-Rt[0],n.y+o[1]*ht+g[1]*2.2-Rt[1],n.z+o[2]*ht+g[2]*2.2-Rt[2]]),kt=he(Be(g,yt)),bt=Be(yt,kt),So=Math.cos(n.cr),ko=Math.sin(n.cr);return{pos:Rt,f:yt,r:[kt[0]*So-bt[0]*ko,kt[1]*So-bt[1]*ko,kt[2]*So-bt[2]*ko],u:[bt[0]*So+kt[0]*ko,bt[1]*So+kt[1]*ko,bt[2]*So+kt[2]*ko],tan:Math.tan(Ae(27.5+6.5*n.fovK))}}const E=(t,o,a,i)=>({pts:[],life:t,grow:o,flat:a,kind:i,last:-1,on:!1,cur:null,out:new Float32Array(262*5)}),U={smoke:E(9,6.5,!1,0),tipL:E(.5,.55,!1,0),tipR:E(.5,.55,!1,0),wake:E(2.8,7,!0,1)},ne=[];for(let t=0;t<7;t++){const o=U["bit"+t]=E(1.6,13,!1,0);ne.push({tr:o,x:0,y:0,z:0,vx:0,vy:0,vz:0})}function re(){const t=G(n.x,n.z)<0,o=Math.random()*Dt;ne.forEach((a,i)=>{const v=o+i/ne.length*Dt,y=26+Math.random()*26;a.x=n.x,a.y=Math.max(n.y,w(G(n.x,n.z))+1),a.z=n.z,a.tr.kind=t?1:0,a.vx=Math.cos(v)*y+n.f[0]*n.speed*.34,a.vz=Math.sin(v)*y+n.f[2]*n.speed*.34,a.vy=24+Math.random()*26})}const z=[0,0,0];function ae(t){for(const o of ne)o.vy-=48*t,o.x+=o.vx*t,o.y+=o.vy*t,o.z+=o.vz*t,z[0]=o.x,z[1]=o.y,z[2]=o.z,K(o.tr,z,o.y>w(G(o.x,o.z))?.95*ze(n.dead/.5,0,1):0,1.6,.04)}function T(){for(const t in U)U[t].pts.length=0,U[t].on=!1,U[t].cur=null}function K(t,o,a,i,v){if(a<=.01){t.on&&(t.pts.push([o[0],o[1],o[2],pe,0,i]),t.on=!1,t.cur=null);return}t.on?pe-t.last>=v&&(t.pts.push([o[0],o[1],o[2],pe,a,i]),t.last=pe):(t.pts.push([o[0],o[1],o[2],pe,0,i]),t.on=!0,t.last=pe),t.cur=[o[0],o[1],o[2],a,i]}function ue(){const t=n.f,o=n.u,a=n.r,i=n.dead<=0,v=(g,H,O)=>[n.x+a[0]*g+o[0]*H+t[0]*O,n.y+a[1]*g+o[1]*H+t[1]*O,n.z+a[2]*g+o[2]*H+t[2]*O];K(U.smoke,v(0,0,-5.4),i&&(n.stunt||n.free&&D==="playing")?.9:0,.8,.045);const y=i?ze((n.g-.5)*1.1,0,1)*.5+ze((Math.abs(n.rr)-1.6)*.3,0,.45)+n.fovK*.2:0;K(U.tipL,v(-5.55,.12,-2.7),y*.7,.22,0),K(U.tipR,v(5.55,.12,-2.7),y*.7,.22,0),K(U.wake,[n.x-t[0]*6,.3,n.z-t[2]*6],i&&n.y<26&&G(n.x,n.z)<-.6?(1-n.y/26)*.75:0,2.2,.035)}function Y(){const t=[];for(const o in U){const a=U[o],i=a.out;let v=0;for(;a.pts.length&&pe-a.pts[0][3]>a.life;)a.pts.shift();a.pts.length>260&&a.pts.splice(0,a.pts.length-260);for(const y of a.pts){const g=(pe-y[3])/a.life,H=v++*5;i[H]=y[0],i[H+1]=y[1],i[H+2]=y[2],i[H+3]=y[4]*Math.pow(1-g,1.2),i[H+4]=y[5]+a.grow*Math.sqrt(g)}if(a.cur&&n.dead<=0){const y=a.cur,g=v++*5;i[g]=y[0],i[g+1]=y[1],i[g+2]=y[2],i[g+3]=y[3],i[g+4]=y[4]}v>1&&t.push({p:i,n:v,flat:a.flat,kind:a.kind})}return t}function Fe(){const t=pe*.1+s.SUN_AZ+Math.PI+.5,o=30;return Lo([n.x+Math.sin(t)*o,n.y+6+3*Math.sin(pe*.07),n.z+Math.cos(t)*o],[n.x,n.y+1.5,n.z],0,Math.tan(Ae(25)))}function _(t){Se=nt.freeCam||(D==="playing"?W(t):Fe());let o=D==="playing"?Eo(Ye):D==="gameover"?Ae(e(-1.2,-8.5,ze(Xe/14,0,1))):Vo();nt.sunOverride!=null&&(o=Ae(nt.sunOverride));const a=o-Je;Je+=a*(1-Math.exp(-t*1.8));const i=[],v=de.night?.6:1,y=[];D!=="gameover"&&ee.slice(0,4).forEach((g,H)=>i.push({p:g.p,n:g.n,R:g.R,film:H===0,color:(H===0?[34,120,106]:[5.2-H*1.1,14-H*3.1,17-H*3.7]).map(O=>O*v)}));for(const g of Te){const H=(1-g.t/.7)**2,O=g.col||[42,36,22];i.push({p:g.p,n:g.n,R:g.R*(1+g.t*(g.col?4:1.6)),film:!1,color:[O[0]*H,O[1]*H,O[2]*H]})}if(D!=="gameover")for(const g of xe)y.push({p:[g.x,g.y,g.z],r:g.r,kind:g.kind,ph:g.ph,a:Math.max(g.a,0)*(g.gone?1.6:1)});s.render({cam:Se,sunEl:Je,time:pe,dt:t,haze:nt.haze,cloudy:nt.cloudy,plane:n.dead>0?null:{pos:[n.x,n.y,n.z],r:n.r,u:n.u,f:n.f,boost:n.fovK},trails:Y(),gates:i,orbs:y,night:de.night,stars:Math.max(de.night,ze((Ae(-1.5)-Je)/Ae(5),0,1)),blur:.3*n.fovK+Ie*.4*xt[Oe.flash],exposure:1+S*.16*xt[Oe.flash],fade:Ie*.75*xt[Oe.flash],tint:[1,.62,.3],shadowIters:Math.abs(a)>.004?2:1,cut:Ee}),Ee=!1}let B=0;function h(t){if(D!=="playing")return;if(B+=t,B>.08&&(B=0,V("scoreV").textContent=Math.floor(wt).toLocaleString(),V("combo").textContent=dt>1?"×"+Math.min(dt,8)+" COMBO":"",V("lightV").textContent=Ye.toFixed(1),V("lightFill").style.width=(ze(Ye/75,0,1)*100).toFixed(1)+"%",V("light").classList.toggle("low",Ye<10),V("spd").textContent=Math.round(n.speed*3.6),V("alt").textContent=Math.round(n.y-w(G(n.x,n.z))),V("boostFill").style.width=(n.boost*100).toFixed(0)+"%",V("skim").style.opacity=Mo&&n.dead<=0?"1":"0",V("snd").style.opacity=A.blocked()?"1":"0",Pe)){const ke=s.info(),le=s.stats;V("dbg").textContent=He.toFixed(0)+` fps
`+ke.iw+"×"+ke.ih+" → "+ke.ow+"×"+ke.oh+`
scale `+ke.scale.toFixed(2)+`
land blocks `+le.tDrawn+" of "+le.tAll+`
  sea `+le.tWater+" · off-screen "+le.tFrustum+" · hidden "+le.tHidden+`
scenery cells `+le.cDrawn+" of "+le.cAll+`
  off-screen `+le.cFrustum+" · hidden "+le.cHidden+`
trees `+le.trees+" · rocks "+le.rocks+`
instanced triangles `+Math.round(le.tris/1e3)+`k in 6 draws
tree shadows `+le.shTrees}const o=ee[0],a=V("marker");if(!o||!Se||n.dead>0){a.style.opacity="0";return}const i=[o.x-Se.pos[0],o.y-Se.pos[1],o.z-Se.pos[2]],v=i[0]*Se.f[0]+i[1]*Se.f[1]+i[2]*Se.f[2],y=i[0]*Se.r[0]+i[1]*Se.r[1]+i[2]*Se.r[2],g=i[0]*Se.u[0]+i[1]*Se.u[1]+i[2]*Se.u[2],H=window.innerWidth,O=window.innerHeight,Z=H/O,Re=y/(v*Z*Se.tan),ye=g/(v*Se.tan),Ne=ce(i[0],i[1],i[2]);if(a.style.opacity="1",v>0&&Math.abs(Re)<.9&&Math.abs(ye)<.84)a.classList.remove("off"),a.style.transform="translate("+((Re*.5+.5)*H).toFixed(1)+"px,"+((.5-ye*.5)*O).toFixed(1)+"px)",a.firstElementChild.style.opacity="0",V("markerD").textContent=Ne<260?"":Math.round(Ne)+" M",V("markerD").style.top=(o.R/(v*Se.tan)*O*.5+10).toFixed(0)+"px";else{const ke=Math.atan2(y,g),le=ze(Math.sin(ke)*.62*(O/H)*1.4,-.46,.46),it=ze(Math.cos(ke)*.4,-.4,.4);a.classList.add("off"),a.style.transform="translate("+((.5+le)*H).toFixed(1)+"px,"+((.5-it)*O).toFixed(1)+"px)",a.children[1].style.transform="rotate("+ke.toFixed(3)+"rad)"}}let te=0,J=0;const N={max:.8,mul:1.5};function fe(t){if(me++,ot+=t,ot>.5&&(He=me/ot,me=0,ot=0),t>.12||Q||document.hidden||nt.noPerf)return;we=we*.94+t*.06;const o=te?te*1.15:1/50,a=te?te*1.05:1/57,i=.45;we>o?(Qe+=t,We=0):we<a?(We+=t,Qe=0):(Qe=0,We=0);const v=s.getScale();Qe>.8&&v>i+.005?(J||(J=we),s.setScale(Math.max(i,v*(we>o*1.4?.8:.9))),Qe=0,We=0,tt=Math.min(tt*1.6,60),we=o*.92):Qe>2.5&&v<=i+.005?s.getOutMul()>1?(s.setOutMul(1),oe=Math.min(oe,.6),Qe=0,we=o*.92):!te&&J&&we>J*.9?(te=we,J=0,oe=N.max,s.setOutMul(N.mul),s.setScale(Math.min(N.max,.7)),Qe=0,We=0):Qe=0:We>tt&&v<oe&&(s.setScale(Math.min(oe,v*1.08)),We=0,J=0)}const se=()=>A.tick(ze((n.speed-60)/150,0,1),n.fovK,D==="playing"&&n.dead<=0?1:.3);let ve=0,ie=0,ge=!1;const L=()=>{ve=performance.now()},$=()=>I.poll(D!=="playing"||Q);let Me=0,Ue=0,Ge=0,je=0;function st(t){const o=innerWidth,a=innerHeight,i=devicePixelRatio;o!==Me||a!==Ue||i!==Ge?(Me&&(je=t),Me=o,Ue=a,Ge=i):je&&t-je>120&&(je=0,s.resize())}let ut=0;function qe(t){if(requestAnimationFrame(qe),!s.isReady()||ut>5){Le=t;return}try{ft(t),ut=0}catch{if(s.gl.isContextLost())return;++ut>5&&(D==="playing"&&!Q&&It(),rt(),$e("Something went wrong. Reload the page to fly on. Your best scores are safe.",!0))}}function ft(t){if(ie++,Et.phone&&Et.mode(D==="playing"&&!Q?"play":"menu"),$(),ge=!nt.noRest&&(Q||D!=="playing"&&t-ve>45e3),ge&&ie%(Q?6:3))return;st(t);let o=(t-Le)/1e3;Le=t,o>0||(o=1/60),ge||fe(o),o=Math.min(o,.1),!Q&&!nt.freeze&&k(o),_(Q||nt.freeze?1e-4:o),h(o),se()}function $e(t,o){V("load").classList.remove("hidden"),V("loadMsg").textContent=t,V("loadMsg").style.color=o?"#ff8a6a":""}s.onLost=()=>{D==="playing"&&!Q&&It(),$e("The graphics were interrupted. Rebuilding the world")},s.onRestored=async()=>{try{await s.init(V("gl"),Pt)}catch(t){!t.stale&&!s.gl.isContextLost()&&$e(t.message,!0);return}if(D==="loading"){Xo();return}Nt(),s.reset(),s.settleShadows(Je,20),Ee=!0,ut=0,V("load").classList.add("hidden")};const Pt=(t,o)=>{V("loadFill").style.width=(t*100).toFixed(0)+"%",V("loadMsg").textContent=o};function Nt(){const t=Oe.quality;N.max=oe=[.6,.8,1][t],N.mul=[1,1.5,2][t],te=J=0,tt=t?3:tt,Et.phone&&(N.max=oe=[.8,.9,1][t],N.mul=[1.5,1.8,2][t]),s.opts.treeRange=(Et.phone?[600,1e3,1500]:[800,1500,2200])[t],s.setOutMul(N.mul),t||s.setScale(Math.min(s.getScale(),.6))}const Ot=()=>{for(const t in j)j[t]=!1};addEventListener("keydown",t=>{if(t.metaKey||t.ctrlKey||t.altKey){Ot();return}L();const o=t.code,a=D==="playing"&&!Q,i=D==="gameover"&&Xe>1.5;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(o)&&t.preventDefault(),!(D==="loading"||!s.isReady()||t.repeat)){if(j[o]=!0,A.wake(),Lt&&(Lt=!1,Ft()),be||Q){if(o==="ArrowUp"||o==="ArrowDown"){u(o==="ArrowUp"?-1:1);return}if(o==="ArrowLeft"||o==="ArrowRight"){m(o==="ArrowLeft"?-1:1);return}}be&&(o==="Escape"||o==="Enter"||o==="Space"||o==="KeyO")?p(!1):o==="Space"||o==="Enter"?(D==="title"||i)&&uo():D==="title"&&!be&&(o==="ArrowLeft"||o==="KeyA")?Zt(vt-1):D==="title"&&!be&&(o==="ArrowRight"||o==="KeyD")?Zt(vt+1):D==="title"&&o==="KeyO"?p(!0):D==="gameover"&&o==="Escape"?i&&Po():Q&&o==="KeyQ"?eo():a&&(o==="KeyQ"||o==="KeyE")?Wt("roll",o==="KeyE"?1:-1):a&&o==="KeyZ"?Wt("loop"):a&&o==="KeyC"?Wt("turn",j.ArrowLeft||j.KeyA?-1:1):a&&o==="KeyX"?so():o==="KeyP"||o==="Escape"?It():o==="KeyM"?(Oe.muted=!Oe.muted,_e.write(),M(),r(),f(Oe.muted?"Sound off":"Sound on")):o==="KeyI"?(x("invert",1),f(Oe.invert?"Pitch inverted":"Pitch normal")):o==="KeyH"?(De=!De,V("hud").classList.toggle("hidden",De||D!=="playing")):o==="KeyR"&&D==="playing"?$t():o==="KeyF"?ro():(o==="Digit1"||o==="Digit2"||o==="Digit3")&&(Oe.quality=+o[5]-1,_e.write(),Nt(),r(),f("Quality",["Fast","Balanced","Sharp"][Oe.quality]))}}),addEventListener("keyup",t=>{t.key==="Meta"?Ot():j[t.code]=!1});const Mt=()=>{Ot(),D==="playing"&&!Q&&It()};addEventListener("blur",Mt),document.addEventListener("visibilitychange",()=>{document.hidden?(Mt(),A.sleep()):A.wake()}),addEventListener("pagehide",()=>{rt()}),addEventListener("pointermove",L),addEventListener("gamepadconnected",L),addEventListener("gamepaddisconnected",L),addEventListener("pointerdown",t=>{if(L(),D==="loading"||!s.isReady())return;A.wake();const o=i=>t.target&&t.target.closest?t.target.closest(i):null;if(Et.phone){const i=o("[data-k]"),v=i&&i.dataset.k,y=o(".fl"),g=o(".r"),H=o("u");be||Q?g?(Yt=+g.dataset.r,H?m(+H.dataset.d):r()):v==="go"?be?p(!1):It():v==="again"?$t():v==="quit"&&eo():D==="title"?y&&+y.dataset.i!==vt?Zt(+y.dataset.i):y||v==="go"?uo():v==="set"&&p(!0):D==="gameover"&&Xe>1.5&&(v==="go"?uo():v==="quit"&&Po());return}if(be||Q){const i=o(".r"),v=o("u");i?(Yt=+i.dataset.r,v?m(+v.dataset.d):r()):o("#press2")&&(be?p(!1):It());return}const a=o(".fl");if(a&&D==="title"&&+a.dataset.i!==vt){Zt(+a.dataset.i);return}(D==="title"||D==="gameover"&&Xe>1.5)&&uo()}),(async function(){_e.load(),M(),Nt();try{await s.init(V("gl"),Pt)}catch(o){if(o.stale||s.gl&&s.gl.isContextLost())return;$e(o.message,!0);return}Xo()})();function Xo(){const t=Math.max(0,pt.findIndex(o=>o.id===_e.flight));V("flights").innerHTML=pt.map((o,a)=>'<div class="fl" data-i="'+a+'"><b>'+o.name+"</b><span>"+o.info+'</span><i id="fb'+a+'"></i></div>').join(""),co(),Xt(),s.setScale(Math.min(.7,N.max)),tt=5,Zt(t),D="title",V("load").classList.add("hidden"),V("title").classList.remove("hidden"),Et.phone&&!Et.started&&(Et.started=!0,Et.start({buttons:[{b:7,t:"BOOST",x:74,y:78,size:96,big:!0},{b:6,t:"BRAKE",x:166,y:52,size:64},{b:4,t:"‹ ROLL",name:"Roll left",x:154,y:128,size:60},{b:5,t:"ROLL ›",name:"Roll right",x:78,y:168,size:60},{b:3,t:"LOOP",x:150,y:200,size:56},{b:2,t:"TURN",name:"Turn back",x:76,y:236,size:56},{b:9,t:"II",name:"Pause",x:40,y:-36,size:50}]})),Le=performance.now(),L(),requestAnimationFrame(qe)}})();})();
