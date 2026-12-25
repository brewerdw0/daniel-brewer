"use strict";(()=>{const co={},d={};d.head=`#version 300 es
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
}`;(function(){const s={};co.Engine=s;const Ue=16384,F=2048,G=8,M=256,lt=9,V=.9,Fe={uHeight:0,uAux:1,uNoise:2,uCloud:3,uSky:4,uShadow:5,uRefl:6,uTex0:7,uTex1:8,uTex2:9,uTreeSh:10,uLeaf:11};s.W=Ue,s.SUN_AZ=V,s.skip={};let e,Te,ce=!1,Ie=0,fe=0;s.onLost=s.onRestored=()=>{},s.isReady=()=>ce&&!e.isContextLost();const l={},L={},D={};let W=null,C,j,$,I,ae,we,ze,Le,Ye,me,Ne,ye,nt,Xe,ct,et,bt,Gt,Oe=null;const a={};let Pe=0,We=0,De=0,Ze=0,Jt=1.5,Ct=0,zt=0,ge=1,wt=!0,_t=0,ke=0,dt=0,pt=!0,ut=!0,uo=null,Ge=null;const Ke=[];function Se(r,u,m){const v=(w,H)=>{const R=e.createShader(w);if(e.shaderSource(R,H),e.compileShader(R),!e.getShaderParameter(R,e.COMPILE_STATUS)){const q=e.getShaderInfoLog(R)||"",T=/ERROR: \d+:(\d+)/.exec(q);let k="";if(T){const ee=H.split(`
`),ne=+T[1];k=`
>> `+(ee[ne-1]||"").slice(0,300)}throw new Error('Shader "'+m+'" failed: '+q.slice(0,300)+k)}return R},b=e.createProgram(),p=v(e.VERTEX_SHADER,r),c=v(e.FRAGMENT_SHADER,u);if(e.attachShader(b,p),e.attachShader(b,c),e.linkProgram(b),e.deleteShader(p),e.deleteShader(c),!e.getProgramParameter(b,e.LINK_STATUS)){const w=e.getProgramInfoLog(b);throw new Error('Link "'+m+'" failed: '+w)}const f={},P=e.getProgramParameter(b,e.ACTIVE_UNIFORMS);for(let w=0;w<P;w++){const H=e.getActiveUniform(b,w);f[H.name.replace(/\[0\]$/,"")]=e.getUniformLocation(b,H.name)}e.useProgram(b);for(const w in Fe)f[w]&&e.uniform1i(f[w],Fe[w]);return{p:b,u:f,name:m}}function z(r,u,m,v,b,p){const c=r.u[u];c!=null&&(m.length!==void 0?m.length===2?e.uniform2fv(c,m):m.length===3?e.uniform3fv(c,m):e.uniform4fv(c,m):v===void 0?e.uniform1f(c,m):b===void 0?e.uniform2f(c,m,v):p===void 0?e.uniform3f(c,m,v,b):e.uniform4f(c,m,v,b,p))}function He(r,u,m,v,b,p){p=p||{};const c=e.createTexture();return e.bindTexture(e.TEXTURE_2D,c),e.texImage2D(e.TEXTURE_2D,0,m,r,u,0,v,b,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,p.min||e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,p.mag||e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,p.wrapS||p.wrap||e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,p.wrapT||p.wrap||e.CLAMP_TO_EDGE),c.w=r,c.h=u,c}function st(r,u,m){const v=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,v),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0),u&&e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,u,0),m&&e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,m);const b=e.checkFramebufferStatus(e.FRAMEBUFFER);if(b!==e.FRAMEBUFFER_COMPLETE)throw new Error("Framebuffer incomplete: 0x"+b.toString(16));return v}function xe(r,u,m){e.activeTexture(e.TEXTURE0+r),e.bindTexture(m||e.TEXTURE_2D,u)}function Ve(){e.bindVertexArray(C),e.drawArrays(e.TRIANGLES,0,3)}function wo(r,u){let m=1,v=0;for(;r>0;)m/=u,v+=m*(r%u),r=Math.floor(r/u);return v}const Me=(r,u,m=0)=>Math.sqrt(r*r+u*u+m*m),Tt=(r,u,m)=>Math.min(m,Math.max(u,r)),To=(r,u,m)=>{const v=Tt((m-r)/(u-r),0,1);return v*v*(3-2*v)},Pt=[5802e-9,13558e-9,331e-7],Oo=[65e-8,1881e-9,85e-9],Qe=2e-5,Xo=r=>Math.exp(-r/1200)+1.6*Math.exp(-r/220);function So(r,u,m){const p=636e4+r,c=Math.cos(u),f=Math.sin(u),P=p*f,w=-P+Math.sqrt(P*P-(p*p-646e4*646e4)),H=f<0?To(6358e3,6366e3,p*c):1;let R=0,q=0,T=0,k=0;const ee=48;for(let A=0;A<ee;A++){const te=(A+1)/ee,y=w*te*te,X=y-k,ie=k+X*.5;k=y;const K=Math.max(Me(c*ie,p+f*ie)-636e4,0);R+=Math.exp(-K/8e3)*X,q+=Xo(K)*X,T+=Math.max(0,1-Math.abs(K-25e3)/15e3)*X}const ne=Qe*m*1.1;return[0,1,2].map(A=>Math.exp(-(Pt[A]*R+ne*q+Oo[A]*T))*H)}s.sunTransmit=So;const Mo=786e-10;s.opts={cullF:!0,cullO:!0,cullW:!0,waterFirst:!0,trees:!0,rocks:!0,treeRange:1500,shadows:!0,trails:!0};const Go=()=>({tAll:0,tDrawn:0,tFrustum:0,tHidden:0,tWater:0,cAll:0,cDrawn:0,cFrustum:0,cHidden:0,trees:0,rocks:0,orbs:0,tris:0,shTrees:0,dropped:0});s.stats=Go();const ko=Go();let $t=null,fo=null;function Lo(){$t=[W],fo=[W];for(let r=F>>1;r>=4;r>>=1){const u=$t[$t.length-1],m=fo[fo.length-1],v=new Float32Array(r*r),b=new Float32Array(r*r),p=r*2;for(let c=0;c<r;c++)for(let f=0;f<r;f++){const P=c*2*p+f*2;v[c*r+f]=Math.min(u[P],u[P+1],u[P+p],u[P+p+1]),b[c*r+f]=Math.max(m[P],m[P+1],m[P+p],m[P+p+1])}$t.push(v),fo.push(b)}}const Co=[0,0];function Ho(r,u,m,v){const b=Math.max(m-r,v-u);let p=0;for(;p<9&&b>16<<p;)p++;const c=G<<p,f=F>>p,P=f-1,w=$t[p],H=fo[p];let R=Math.floor(r/c),q=Math.floor(m/c),T=Math.floor(u/c),k=Math.floor(v/c);q-R>=f&&(R=0,q=P),k-T>=f&&(T=0,k=P);let ee=1e9,ne=-1e9;for(let A=T;A<=k;A++){const te=(A&P)*f;for(let y=R;y<=q;y++){const X=te+(y&P);w[X]<ee&&(ee=w[X]),H[X]>ne&&(ne=H[X])}}return Co[0]=ee,Co[1]=ne,Co}function Uo(r,u,m){const v=G<<m,b=F>>m,p=b-1,c=$t[m],f=Math.floor(r/v-.5),P=Math.floor(u/v-.5),w=f&p,H=f+1&p,R=(P&p)*b,q=(P+1&p)*b;return Math.min(c[R+w],c[R+H],c[q+w],c[q+H])}function Ro(r,u,m,v,b){const p=u-r[0],c=v-r[2],f=Me(p,c),P=f-b;if(P<80)return!1;const w=Math.min(28,Math.max(4,Math.ceil(P/36))),H=P/f,R=m-Mo*f*f-r[1];for(let q=1;q<=w;q++){const T=H*q/w,k=f*T;let ee=3,ne=1500;for(;k>ne&&ee<9;)ee++,ne*=2;if(Uo(r[0]+p*T,r[2]+c*T,ee)-Mo*k*k>r[1]+R*T+4+k*.004)return!0}return!1}function No(r,u,m,v,b,p,c){const f=Me(v-u,b-m)+24;if(!Ro(r,(u+v)*.5,p,(m+b)*.5,f))return!1;for(let P=0;P<c;P++)for(let w=0;w<c;w++)if(!Ro(r,u+(v-u)*w/(c-1),p,m+(b-m)*P/(c-1),f))return!1;return!0}function Ut(r,u){const m=r.tan*u*1.04,v=r.tan*1.04,b=r.f,p=r.r,c=r.u,f=[],P=(w,H,R)=>{const q=w[0]*H+b[0]*R,T=w[1]*H+b[1]*R,k=w[2]*H+b[2]*R,ee=Me(q,T,k);f.push(q/ee,T/ee,k/ee)};return P(p,1,m),P(p,-1,m),P(c,1,v),P(c,-1,v),f}function eo(r,u,m,v,b,p,c,f){for(let P=0;P<12;P+=3){const w=r[P],H=r[P+1],R=r[P+2];if(((w>0?p:m)-u[0])*w+((H>0?c:v)-u[1])*H+((R>0?f:b)-u[2])*R<0)return!0}return!1}s.cullTest={hidden:No,blocked:Ro,rangeY:Ho,frustum:Ut,outside:eo},s.init=async function(r,u){Te||(Te=r,Te.addEventListener("webglcontextlost",T=>{T.preventDefault(),ce=!1,s.onLost()}),Te.addEventListener("webglcontextrestored",()=>s.onRestored())),ce=!1;for(const T of[l,L,D,a])for(const k in T)delete T[k];if(Ke.length=0,_t=ke=dt=Zt=0,uo=Ge=null,pt=ut=wt=!0,e=Te.getContext("webgl2",{antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),!e)throw new Error("This browser has no WebGL2. Use a current Chrome or Safari.");if(e.isContextLost())throw new Error("The graphics driver is busy. Reload the page.");if(!e.getExtension("EXT_color_buffer_float"))throw new Error("This graphics driver has no float render targets.");s.floatLinear=!!e.getExtension("OES_texture_float_linear"),Oe=e.getExtension("WEBGL_multi_draw"),s.multiDraw=!!Oe,s.gl=e;const m=++fe,v=(T,k)=>(u&&u(T,k),new Promise((ee,ne)=>setTimeout(()=>{if(m===fe)ee();else{const A=new Error("Rebuilding");A.stale=!0,ne(A)}},0))),b=s.floatLinear?e.R32F:e.R16F,p=s.floatLinear?e.RG32F:e.RG16F;C=e.createVertexArray(),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.pixelStorei(e.PACK_ALIGNMENT,1),await v(.02,"Compiling world shaders"),l.genNoise=Se(d.vsFull,d.genNoise,"genNoise"),l.genHeight=Se(d.vsFull,d.genHeight,"genHeight"),l.genAux=Se(d.vsFull,d.genAux,"genAux"),l.genCloud=Se(d.vsFull,d.genCloud,"genCloud"),l.shadow=Se(d.vsFull,d.shadow,"shadow"),l.skyLut=Se(d.vsFull,d.skyLut,"skyLut"),await v(.06,"Growing noise"),L.noise=He(512,512,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,{min:e.LINEAR_MIPMAP_LINEAR,wrap:e.REPEAT});let c=st(L.noise);e.viewport(0,0,512,512),e.useProgram(l.genNoise.p),Ve(),e.bindTexture(e.TEXTURE_2D,L.noise),e.generateMipmap(e.TEXTURE_2D),e.deleteFramebuffer(c),L.height=He(F,F,b,e.RED,e.FLOAT,{min:e.LINEAR_MIPMAP_LINEAR,wrap:e.REPEAT}),c=st(L.height),e.useProgram(l.genHeight.p),z(l.genHeight,"uSeed",s.seed||7),e.enable(e.SCISSOR_TEST);const f=F/4;for(let T=0;T<4;T++)for(let k=0;k<4;k++)e.bindFramebuffer(e.FRAMEBUFFER,c),e.viewport(0,0,F,F),e.scissor(k*f,T*f,f,f),e.useProgram(l.genHeight.p),Ve(),e.flush(),await v(.08+.42*(T*4+k+1)/16,"Raising mountains");if(e.disable(e.SCISSOR_TEST),e.bindFramebuffer(e.FRAMEBUFFER,c),W=new Float32Array(F*F),e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)===e.RED&&e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)===e.FLOAT)e.readPixels(0,0,F,F,e.RED,e.FLOAT,W);else{const k=new Float32Array(F*256*4);for(let ee=0;ee<F;ee+=256){e.readPixels(0,ee,F,256,e.RGBA,e.FLOAT,k);for(let ne=0,A=F*256;ne<A;ne++)W[ee*F+ne]=k[ne*4]}}e.deleteFramebuffer(c);let P=1e9,w=-1e9,H=0,R=0;for(let T=0;T<W.length;T++){const k=W[T];if(k!==k){R++;continue}k<P&&(P=k),k>w&&(w=k),k>0&&H++}s.hMin=P,s.hMax=w,s.landFrac=H/W.length,xe(0,L.height),e.generateMipmap(e.TEXTURE_2D),Lo(),await v(.52,"Measuring the sky"),L.aux=He(F,F,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,{min:e.LINEAR_MIPMAP_LINEAR,wrap:e.REPEAT}),c=st(L.aux),e.viewport(0,0,F,F),e.useProgram(l.genAux.p),xe(7,L.height),Ve(),xe(1,L.aux),e.generateMipmap(e.TEXTURE_2D),e.deleteFramebuffer(c),await v(.55,"Planting forests"),l.genScatter=Se(d.vsFull,d.genScatter,"genScatter");{const T=He(F,F,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE);c=st(T),e.viewport(0,0,F,F),e.useProgram(l.genScatter.p),xe(0,L.height),xe(2,L.noise),Ve();const k=new Uint8Array(F*F*4);e.readPixels(0,0,F,F,e.RGBA,e.UNSIGNED_BYTE,k),St=new Uint8Array(F*F),vo=new Uint8Array(F*F),po=new Uint8Array(F*F),xo=new Uint8Array(F*F);let ee=0;for(let ne=0,A=0;ne<St.length;ne++,A+=4)St[ne]=k[A],vo[ne]=k[A+1],po[ne]=k[A+2],xo[ne]=k[A+3],k[A]>96&&ee++;s.forestFrac=ee/St.length,e.deleteFramebuffer(c),e.deleteTexture(T)}await v(.58,"Seeding clouds");const q=96;L.cloud=e.createTexture(),xe(3,L.cloud,e.TEXTURE_3D),e.texImage3D(e.TEXTURE_3D,0,e.RGBA8,q,q,q,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_3D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_3D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_3D,e.TEXTURE_WRAP_S,e.REPEAT),e.texParameteri(e.TEXTURE_3D,e.TEXTURE_WRAP_T,e.REPEAT),e.texParameteri(e.TEXTURE_3D,e.TEXTURE_WRAP_R,e.REPEAT),c=e.createFramebuffer(),e.viewport(0,0,q,q),e.useProgram(l.genCloud.p);for(let T=0;T<q;T++)e.bindFramebuffer(e.FRAMEBUFFER,c),e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,L.cloud,0,T),e.useProgram(l.genCloud.p),z(l.genCloud,"uSlice",(T+.5)/q),Ve(),T%16===15&&(e.flush(),await v(.58+.1*T/q,"Seeding clouds"));e.deleteFramebuffer(c),L.shadow=[0,1].map(()=>He(F,F,p,e.RG,e.FLOAT,{wrap:e.REPEAT})),D.shadow=L.shadow.map(T=>st(T)),L.sky=He(256,128,e.RGBA16F,e.RGBA,e.HALF_FLOAT,{min:e.LINEAR_MIPMAP_LINEAR,wrapS:e.REPEAT,wrapT:e.CLAMP_TO_EDGE}),D.sky=st(L.sky),L.tsh=He(Mt,Mt,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE),D.tsh=st(L.tsh),L.lum=[0,1].map(()=>He(1,1,e.R16F,e.RED,e.HALF_FLOAT,{min:e.NEAREST,mag:e.NEAREST})),D.lum=L.lum.map(T=>st(T)),await v(.7,"Compiling the renderer"),l.terrain=Se(d.terrainVS,d.terrainFS(!1),"terrain"),await v(.76,"Compiling the renderer"),l.terrainR=Se(d.terrainVS,d.terrainFS(!0),"terrainRefl"),await v(.8,"Compiling the renderer"),l.water=Se(d.waterVS,d.waterFS,"water"),await v(.84,"Compiling the renderer"),l.sky=Se(d.vsFull,d.skyFS(!1),"sky"),l.skyR=Se(d.vsFull,d.skyFS(!0),"skyRefl"),await v(.89,"Compiling the renderer"),l.plane=Se(d.planeVS,d.planeFS,"plane"),l.gate=Se(d.gateVS,d.gateFS,"gate"),l.inst=Se(d.instVS,d.instFS,"inst"),l.orb=Se(d.orbVS,d.orbFS,"orb"),l.tsh=Se(d.tshVS,d.tshFS,"treeShadow"),l.trail=Se(d.trailVS,d.trailFS,"trail"),await v(.93,"Compiling the renderer"),l.taa=Se(d.vsFull,d.taa,"taa"),l.down=Se(d.vsFull,d.down,"down"),l.up=Se(d.vsFull,d.up,"up"),l.lum=Se(d.vsFull,d.lum,"lum"),l.composite=Se(d.vsFull,d.composite,"composite"),l.final=Se(d.vsFull,d.final,"final");for(const T of["genNoise","genHeight","genAux","genCloud","genScatter"])e.deleteProgram(l[T].p),delete l[T];if(Bo(),await v(.96,"Casting first light"),s.resize(),e.isContextLost())throw new Error("The graphics were interrupted.");ce=!0};function Bo(){const r=M,u=r+1,m=new Float32Array(u*u*2);for(let U=0;U<u;U++)for(let h=0;h<u;h++)m[(U*u+h)*2]=h,m[(U*u+h)*2+1]=U;const v=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,v),e.bufferData(e.ARRAY_BUFFER,m,e.STATIC_DRAW);const b=U=>{const h=[],J=[],Z=r/4+2,N=3*r/4-1;for(let le=0;le<r/jt;le++)for(let oe=0;oe<r/jt;oe++){const ue=h.length;for(let se=le*jt;se<(le+1)*jt;se++)for(let de=oe*jt;de<(oe+1)*jt;de++){if(U&&de>=Z&&de<N&&se>=Z&&se<N)continue;const S=se*u+de;h.push(S,S+1,S+u+1,S,S+u+1,S+u)}h.length>ue&&J.push({bx:oe,bz:le,off:ue*4,cnt:h.length-ue})}return[new Uint32Array(h),J]},p=U=>{const h=e.createVertexArray();e.bindVertexArray(h),e.bindBuffer(e.ARRAY_BUFFER,v),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const J=e.createBuffer();return e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,J),e.bufferData(e.ELEMENT_ARRAY_BUFFER,U,e.STATIC_DRAW),h};let c=b(!1);ye=c[0].length,j=p(c[0]),bt=c[1],c=b(!0),nt=c[0].length,$=p(c[0]),Gt=c[1];const f=(U,h)=>{const J=e.createVertexArray();e.bindVertexArray(J);const Z=e.createBuffer();if(e.bindBuffer(e.ARRAY_BUFFER,Z),e.bufferData(e.ARRAY_BUFFER,new Float32Array(U),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),h){const N=e.createBuffer();e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,N),e.bufferData(e.ELEMENT_ARRAY_BUFFER,new Uint32Array(h),e.STATIC_DRAW)}return J},P=(U,h,J)=>{const Z=[],N=[];for(let le=0;le<=U;le++)for(let oe=0;oe<=h;oe++){const ue=J(le,oe);Z.push(ue[0],ue[1])}for(let le=0;le<U;le++)for(let oe=0;oe<h;oe++){const ue=le*(h+1)+oe;N.push(ue,ue+1,ue+h+2,ue,ue+h+2,ue+h+1)}return[Z,N]},w=72,H=128,R=Math.pow(26e4/3,1/(w-1));let q=P(w,H,(U,h)=>{const J=U===0?0:3*Math.pow(R,U-1),Z=h/H*Math.PI*2;return[Math.cos(Z)*J,Math.sin(Z)*J]});I=f(q[0],q[1]),Xe=q[1].length,q=P(96,12,(U,h)=>[U/96*Math.PI*2,h/12*Math.PI*2]),we=f(q[0],q[1]),ct=q[1].length,q=P(96,1,(U,h)=>[U/96*Math.PI*2,h]),ze=f(q[0],q[1]),et=q[1].length,ae=f([-1,-1,1,-1,-1,1,1,1]);const T=(U,h,J,Z)=>{Z=Z||7;const N=Z*4,le=e.createVertexArray();e.bindVertexArray(le);const oe=e.createBuffer();if(e.bindBuffer(e.ARRAY_BUFFER,oe),e.bufferData(e.ARRAY_BUFFER,new Float32Array(U),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,N,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,N,16),Z>7&&(e.enableVertexAttribArray(4),e.vertexAttribPointer(4,4,e.FLOAT,!1,N,28)),h){const se=e.createBuffer();e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,se),e.bufferData(e.ELEMENT_ARRAY_BUFFER,new Uint16Array(h),e.STATIC_DRAW)}const ue=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,ue),e.bufferData(e.ARRAY_BUFFER,J*32,e.DYNAMIC_DRAW),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,32,0),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.FLOAT,!1,32,16),e.vertexAttribDivisor(3,1),{vao:le,ibuf:ue,n:h?h.length:U.length/Z,tris:h?h.length/3:2,cap:J,data:new Float32Array(J*8),count:0,indexed:!!h}},k=(U,h,J)=>{const Z=[],N=[];let le=91;const oe=()=>(le=le*1664525+1013904223>>>0,le/4294967296);for(const ue of U){const se=Z.length/7,de=Math.atan2(ue[2],ue[1]-ue[0]),S=Math.cos(de),Q=Math.sin(de);Z.push(0,ue[1],0,.5,0,1,0);for(let ve=0;ve<h;ve++){const Ee=(ve+ue[3]+(oe()-.5)*.5)/h*Math.PI*2,Ce=ve%2===1,qe=ue[2]*(Ce?.95+oe()*.4:.5+oe()*.25);Z.push(Math.cos(Ee)*qe,ue[0]-(Ce?.02+oe()*.035:-.015-oe()*.03),Math.sin(Ee)*qe,Ce?1:.55,Math.cos(Ee)*S,Q,Math.sin(Ee)*S)}for(let ve=0;ve<h;ve++)N.push(se,se+1+ve,se+1+(ve+1)%h)}if(J){const ue=Z.length/7;for(let se=0;se<4;se++){const de=se/4*Math.PI*2+.4,S=Math.cos(de),Q=Math.sin(de);Z.push(S*.02,-.06,Q*.02,.2,S,0,Q,S*.016,.3,Q*.016,.2,S,0,Q)}for(let se=0;se<4;se++){const de=ue+se*2,S=ue+(se+1)%4*2;N.push(de,S,de+1,S,S+1,de+1)}}return[Z,N]},ee=U=>{const h=(1+Math.sqrt(5))/2;let J=[[-1,h,0],[1,h,0],[-1,-h,0],[1,-h,0],[0,-1,h],[0,1,h],[0,-1,-h],[0,1,-h],[h,0,-1],[h,0,1],[-h,0,-1],[-h,0,1]].map(N=>{const le=Me(N[0],N[1],N[2]);return[N[0]/le,N[1]/le,N[2]/le]}),Z=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];for(let N=0;N<U;N++){const le=new Map,oe=[],ue=(se,de)=>{const S=se<de?se*4096+de:de*4096+se;if(!le.has(S)){const Q=[J[se][0]+J[de][0],J[se][1]+J[de][1],J[se][2]+J[de][2]],ve=Me(Q[0],Q[1],Q[2]);J.push([Q[0]/ve,Q[1]/ve,Q[2]/ve]),le.set(S,J.length-1)}return le.get(S)};for(const se of Z){const de=ue(se[0],se[1]),S=ue(se[1],se[2]),Q=ue(se[2],se[0]);oe.push([se[0],de,Q],[se[1],S,de],[se[2],Q,S],[de,S,Q])}Z=oe}return[J,Z]},ne=(U,h,J)=>{const Z=[];return U.forEach((N,le)=>{const oe=J(N,le);Z.push(N[0]*oe[0],N[1]*oe[1],N[2]*oe[0],oe[2],N[0],N[1],N[2])}),[Z,[].concat(...h)]},A=(U,h,J)=>{const Z=ee(U),N=[].concat(...Z[1]),le=[],oe=[];let ue=53;const se=()=>(ue=ue*1664525+1013904223>>>0,ue/4294967296);for(let de=0;de<h;de++){const S=se()*6.2832,Q=de?.13+.08*se():0,ve=de?.5+.3*se():.6,Ee=de?.15+.07*se():h>1?.26:.33,Ce=Math.cos(S)*Q,qe=Math.sin(S)*Q,$e=le.length/7,rt=[];for(let Be=0;Be<6;Be++){const it=se()*6.2832,je=se()*1.3-.35,Et=Math.sqrt(1-je*je);rt.push([Math.cos(it)*Et,je,Math.sin(it)*Et])}for(const Be of Z[0]){let it=0;for(const gt of rt)it=Math.max(it,Math.pow(Math.max(0,Be[0]*gt[0]+Be[1]*gt[1]+Be[2]*gt[2]),3));const je=Ee*(.8+.35*it),Et=Ce+Be[0]*je,Lt=ve+Be[1]*je*(Be[1]<0?.7:1),Bt=qe+Be[2]*je;le.push(Et,Lt,Bt,Tt(.25+.5*Me(Et,Bt)/.36+.35*(Lt-.45)/.45,.3,1)*(.8+.2*it),Be[0],Be[1],Be[2])}for(const Be of N)oe.push($e+Be)}if(J){const de=le.length/7;for(let S=0;S<4;S++){const Q=S/4*Math.PI*2+.4,ve=Math.cos(Q),Ee=Math.sin(Q);le.push(ve*.022,-.06,Ee*.022,.1,ve,0,Ee,ve*.016,.5,Ee*.016,.1,ve,0,Ee)}for(let S=0;S<4;S++){const Q=de+S*2,ve=de+(S+1)%4*2;oe.push(Q,ve,Q+1,ve,ve+1,Q+1)}}return[le,oe]},te=U=>{const h=[],J=[];let Z=77;const N=()=>(Z=Z*1664525+1013904223>>>0,Z/4294967296),le=.63,oe=S=>{const Q=Me(S[0],S[1],S[2])||1;return[S[0]/Q,S[1]/Q,S[2]/Q]},ue=(S,Q)=>[S[1]*Q[2]-S[2]*Q[1],S[2]*Q[0]-S[0]*Q[2],S[0]*Q[1]-S[1]*Q[0]],se=(S,Q)=>{const ve=h.length/11;S.forEach((Ee,Ce)=>{const qe=S[Math.min(Ce+1,S.length-1)],$e=S[Math.max(Ce-1,0)],rt=oe([qe[0]-$e[0],qe[1]-$e[1],qe[2]-$e[2]]),Be=oe(ue(rt,Math.abs(rt[1])>.9?[1,0,0]:[0,1,0])),it=ue(Be,rt);for(let je=0;je<Q;je++){const Et=je/Q*6.2832,Lt=Math.cos(Et),Bt=Math.sin(Et),gt=[Be[0]*Lt+it[0]*Bt,Be[1]*Lt+it[1]*Bt,Be[2]*Lt+it[2]*Bt];h.push(Ee[0]+gt[0]*Ee[3],Ee[1]+gt[1]*Ee[3],Ee[2]+gt[2]*Ee[3],Ee[4],gt[0],gt[1],gt[2],je/Q,Ee[1],0,0)}});for(let Ee=0;Ee<S.length-1;Ee++)for(let Ce=0;Ce<Q;Ce++){const qe=ve+Ee*Q+Ce,$e=ve+Ee*Q+(Ce+1)%Q;J.push(qe,$e,qe+Q,$e,$e+Q,qe+Q)}};U?se([[0,-.07,0,.034,.5],[.007,.22,-.002,.02,.5],[0,.62,0,.007,.25]],4):se([[0,-.07,0,.04,.5],[.002,.015,.001,.026,.55],[.009,.2,-.004,.02,.5],[.003,.4,.005,.016,.3],[0,.64,0,.006,.2]],6);const de=[];for(let S=0;S<5;S++){const Q=(S+.35*N())/5*6.2832,ve=.19+.06*N();de.push([Math.cos(Q)*ve,.54+.13*N(),Math.sin(Q)*ve,.135+.035*N(),10,1])}for(let S=0;S<3;S++){const Q=(S+.5+.35*N())/3*6.2832,ve=.23+.05*N();de.push([Math.cos(Q)*ve,.41+.07*N(),Math.sin(Q)*ve,.105+.025*N(),7,1])}for(let S=0;S<3;S++){const Q=(S+.2+.4*N())/3*6.2832,ve=.1+.05*N();de.push([Math.cos(Q)*ve,.71+.07*N(),Math.sin(Q)*ve,.13+.025*N(),8,1])}if(de.push([.02,.86,-.015,.13,9,1],[0,.62,0,.17,8,0]),!U)for(let S=0;S<8;S++){const Q=de[S],ve=Math.max(.2,Q[1]-.2-.1*N());se([[.004,ve,0,.012,.4],[Q[0]*.5,(ve+Q[1])/2-.012,Q[2]*.5,.008,.35],[Q[0]*.95,Q[1]-.02,Q[2]*.95,.003,.3]],3)}return de.forEach((S,Q)=>{const ve=U?S[5]?1:3:S[4];for(let Ee=0;Ee<ve;Ee++){let Ce,qe,$e,rt;if(U)S[5]?(Ce=oe([S[0],(S[1]-le)*1.2+.12,S[2]]),qe=S[3]*.25,$e=oe([Ce[0]+(N()-.5)*.5,Ce[1]+(N()-.5)*.5,Ce[2]+(N()-.5)*.5]),rt=S[3]*1.6):(Ce=[0,0,0],qe=0,$e=Ee===0?[1,0,0]:Ee===1?[0,0,1]:[0,1,0],rt=.27);else{const o=1-(Ee+.5)/ve*2,n=Math.sqrt(1-o*o),i=Ee*2.39996+Q*1.7;Ce=oe([Math.cos(i)*n+(N()-.5)*.5,o+(N()-.5)*.5,Math.sin(i)*n+(N()-.5)*.5]),qe=S[3]*(S[5]?.62+.38*N():.3+.5*N()),$e=oe([Ce[0]+(N()-.5)*.9,Ce[1]+(N()-.5)*.9,Ce[2]+(N()-.5)*.9]),rt=S[3]*(.75+.35*N())}const Be=[S[0]+Ce[0]*qe*1.15,S[1]+Ce[1]*qe*.7,S[2]+Ce[2]*qe*1.15],it=oe(ue($e,oe([N()-.5,N()-.5,N()-.5]))),je=ue($e,it),Et=Math.floor(N()*4),Lt=(Et&1)*.5,Bt=(Et>>1)*.5,gt=N()<.5,Vo=N(),t=h.length/11;for(let o=0;o<4;o++){const n=o&1?1:-1,i=o&2?1:-1,x=[Be[0]+(it[0]*n+je[0]*i)*rt,Be[1]+(it[1]*n+je[1]*i)*rt,Be[2]+(it[2]*n+je[2]*i)*rt],E=oe([x[0]-S[0],x[1]-S[1],x[2]-S[2]]),g=oe([x[0],x[1]-le,x[2]]),O=oe([E[0]*.35+g[0]*.65+$e[0]*.3,E[1]*.35+g[1]*.65+$e[1]*.3,E[2]*.35+g[2]*.65+$e[2]*.3]),_=Tt(.2+.5*Me(x[0],x[2])/.36+.4*(x[1]-.45)/.5,.22,1)*(S[5]?1:U?.8:.55);h.push(x[0],x[1],x[2],_,O[0],O[1],O[2],Lt+(n>0!==gt?.5:0),Bt+(i>0?.5:0),1,Vo)}J.push(t,t+1,t+2,t+1,t+3,t+2)}}),[h,J]};let y=k([[.09,.36,.165,0],[.22,.5,.145,.5],[.36,.64,.122,.2],[.5,.77,.098,.7],[.64,.89,.072,.4],[.78,1,.046,.9]],10,!0);a.tree0=T(y[0],y[1],9e3),y=k([[.09,.5,.16,0],[.34,.78,.115,.5],[.62,1,.07,.2]],6,!1),a.tree1=T(y[0],y[1],3e4),y=k([[.07,.62,.15,0],[.42,1,.085,.5]],5,!1),a.tree2=T(y[0],y[1],1e5),L.leaf=Dt(),y=te(0),a.leaf0=T(y[0],y[1],4e3,11),y=te(1),a.leaf1=T(y[0],y[1],16e3,11),y=A(0,1,!1),a.leaf2=T(y[0],y[1],5e4);const X=[0,0,0,0,0,0,0,.5,-1,0,0,0,0,0,1,0,0,0,0,0,0,.5,1,0,0,0,0,0,.5,0,1,0,0,0,0],ie=[4,0,1,4,1,2,4,2,3,4,3,0];a.shC=T(X,ie,26e3),a.shB=T(X,ie,14e3);let K=ee(1),be=7;const B=()=>(be=be*1664525+1013904223>>>0,be/4294967296);y=ne(K[0],K[1],()=>{const U=.78+B()*.5;return[U,U*.72,1]}),a.rock=T(y[0],y[1],4e3),K=ee(1),y=ne(K[0],K[1],(U,h)=>h<12?[1.75,1.75,1]:[.92,.92,0]),a.mine=T(y[0],y[1],64),y=ne([[0,1,0],[0,-1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]],[[0,4,2],[0,2,5],[0,5,3],[0,3,4],[1,2,4],[1,5,2],[1,3,5],[1,4,3]],U=>[.72,1.5,Math.abs(U[1])]),a.shard=T(y[0],y[1],64),a.glow=T([-1,-1,0,1,0,0,1,1,-1,0,1,0,0,1,-1,1,0,1,0,0,1,1,1,0,1,0,0,1],null,128),Le=e.createVertexArray(),e.bindVertexArray(Le),Ye=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,Ye),e.bufferData(e.ARRAY_BUFFER,Ao*32,e.DYNAMIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,32,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,32,16),me=e.createVertexArray(),e.bindVertexArray(me),Ne=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,Ne),e.bufferData(e.ARRAY_BUFFER,480,e.DYNAMIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,16,0),e.bindVertexArray(null)}const Kt=r=>{r&&e.deleteTexture(r)},xt=r=>{r&&e.deleteFramebuffer(r)};function qo(){Kt(L.color),Kt(L.depth),Kt(L.refl),xt(D.main),xt(D.refl),D.reflRb&&e.deleteRenderbuffer(D.reflRb),Pe=Tt(Math.round(Ct*ge),96,De),We=Tt(Math.round(zt*ge),60,Ze),L.color=He(Pe,We,e.RGBA16F,e.RGBA,e.HALF_FLOAT),L.depth=He(Pe,We,e.DEPTH_COMPONENT32F,e.DEPTH_COMPONENT,e.FLOAT,{min:e.NEAREST,mag:e.NEAREST}),D.main=st(L.color,L.depth);const r=Math.max(48,Pe>>1),u=Math.max(30,We>>1);L.refl=He(r,u,e.RGBA16F,e.RGBA,e.HALF_FLOAT,{min:e.LINEAR_MIPMAP_LINEAR}),D.reflRb=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,D.reflRb),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,r,u),D.refl=st(L.refl,null,D.reflRb),e.bindFramebuffer(e.FRAMEBUFFER,null)}function ho(){Kt(L.ldr),(L.hist||[]).forEach(Kt),Ke.forEach(v=>{Kt(v.t),xt(v.f)}),Ke.length=0,xt(D.ldr),(D.hist||[]).forEach(xt),De=Te.width,Ze=Te.height,L.hist=[0,1].map(()=>He(De,Ze,e.RGBA16F,e.RGBA,e.HALF_FLOAT)),D.hist=L.hist.map(v=>st(v));let r=De,u=Ze;const m=Ze>1e3?7:6;for(let v=0;v<m;v++){r=Math.max(2,r>>1),u=Math.max(2,u>>1);const b=He(r,u,e.RGBA16F,e.RGBA,e.HALF_FLOAT);Ke.push({t:b,f:st(b),w:r,h:u})}L.ldr=He(De,Ze,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE),D.ldr=st(L.ldr),e.bindFramebuffer(e.FRAMEBUFFER,null),wt=!0}s.resize=function(){if(e.isContextLost())return;Ct=Math.max(160,Te.clientWidth||window.innerWidth),zt=Math.max(100,Te.clientHeight||window.innerHeight);const r=Math.min(window.devicePixelRatio||1,2,Jt,e.getParameter(e.MAX_TEXTURE_SIZE)/Math.max(Ct,zt));Te.width=Math.round(Ct*r),Te.height=Math.round(zt*r),ho(),qo()},s.setScale=function(r){r=Tt(r,.25,2),!(Math.abs(r-ge)<.004)&&(ge=r,ce&&qo())},s.getScale=()=>ge,s.setOutMul=function(r){r=Tt(r,.5,2),r!==Jt&&(Jt=r,ce&&s.resize())},s.getOutMul=()=>Jt,s.info=()=>({iw:Pe,ih:We,ow:De,oh:Ze,cw:Te.width,ch:Te.height,scale:ge}),s.heightAt=function(r,u){const m=r/G-.5,v=u/G-.5,b=Math.floor(m),p=Math.floor(v),c=m-b,f=v-p,P=(b%F+F)%F,w=(P+1)%F,H=(p%F+F)%F,R=(H+1)%F,q=W;return(q[H*F+P]*(1-c)+q[H*F+w]*c)*(1-f)+(q[R*F+P]*(1-c)+q[R*F+w]*c)*f};function _o(r,u){const m=r/G-.5,v=u/G-.5,b=Math.floor(m),p=Math.floor(v),c=m-b,f=v-p,P=F-1,w=W,H=[(1-c)*(1-c)*(1-c)/6,(4-6*c*c+3*c*c*c)/6,(1+3*c+3*c*c-3*c*c*c)/6,c*c*c/6],R=[(1-f)*(1-f)*(1-f)/6,(4-6*f*f+3*f*f*f)/6,(1+3*f+3*f*f-3*f*f*f)/6,f*f*f/6];let q=0;for(let T=0;T<4;T++){const k=(p-1+T&P)*F;q+=R[T]*(H[0]*w[k+(b-1&P)]+H[1]*w[k+(b&P)]+H[2]*w[k+(b+1&P)]+H[3]*w[k+(b+2&P)])}return q}s.groundAt=_o,s.forestAt=(r,u)=>St?St[(Math.floor(u/G)&F-1)*F+(Math.floor(r/G)&F-1)]/255:0;function Dt(){const m=()=>{const A=document.createElement("canvas");return A.width=A.height=1024,A.getContext("2d",{willReadFrequently:!0})},v=m(),b=m(),p=m();v.fillStyle="rgb(70,70,70)",v.fillRect(0,0,1024,1024),b.fillStyle="rgb(128,0,0)",b.fillRect(0,0,1024,1024),p.fillStyle="#000",p.fillRect(0,0,1024,1024);let c=4711;const f=()=>(c=c*1664525+1013904223>>>0,c/4294967296);v.lineCap=b.lineCap=p.lineCap="round";const P=(A,te,y,X,ie)=>{const K=X*(.24+.08*f()),be=.85+.3*f(),B=Math.floor(f()*256),U=Math.min(255,ie);for(const h of[v,b,p]){if(h.save(),h.translate(A,te),h.rotate(y),h.beginPath(),h.moveTo(0,0),h.bezierCurveTo(X*.22,-K*1.25*be,X*.68,-K*.95,X,0),h.bezierCurveTo(X*.68,K*.95,X*.22,K*1.25/be,0,0),h.closePath(),h===v){const J=h.createLinearGradient(0,-K,0,K),Z=N=>{const le=Math.round(U*N);return"rgb("+le+","+le+","+le+")"};J.addColorStop(0,Z(.74)),J.addColorStop(.46,Z(.86)),J.addColorStop(.54,Z(1)),J.addColorStop(1,Z(.9)),h.shadowColor="rgba(0,0,0,0.5)",h.shadowBlur=X*.2,h.shadowOffsetX=X*.04,h.shadowOffsetY=X*.08,h.fillStyle=J,h.fill(),h.shadowColor="transparent",h.strokeStyle=Z(Math.min(255/U,1.18)),h.lineWidth=Math.max(1,X*.03),h.beginPath(),h.moveTo(0,0),h.lineTo(X*.92,0),h.stroke()}else h.fillStyle=h===b?"rgb("+B+",0,0)":"#fff",h.fill();h.restore()}},w=(A,te,y,X,ie)=>{v.shadowColor="transparent",v.strokeStyle="rgb(60,60,60)",b.strokeStyle="rgb(128,255,0)",p.strokeStyle="#fff";for(const K of[v,b,p])K.lineWidth=ie,K.beginPath(),K.moveTo(A,te),K.lineTo(y,X),K.stroke()},H=(A,te,y,X,ie,K,be,B,U)=>{const h=Math.max(3,Math.round(X/17)),J=(f()-.5)*.7;let Z=A,N=te,le=y;for(let oe=1;oe<=h;oe++){le+=J/h;const ue=Z+Math.cos(le)*X/h,se=N+Math.sin(le)*X/h;if(Me(ue-be,se-B)>U)break;w(Z,N,ue,se,Math.max(1.1,(ie?1.5:2.6)*(1-oe/h*.6))),Z=ue,N=se;const de=oe%2?1:-1;P(Z,N,le+de*(.55+.55*f()),27+17*f(),K*(.8+.25*f())),!ie&&oe>1&&oe<h&&f()<.5&&H(Z,N,le-de*(.5+.45*f()),X*(.3+.3*f()),1,K,be,B,U)}P(Z,N,le+(f()-.5)*.5,30+16*f(),K*1.05)};for(let A=0;A<4;A++){const te=(A&1)*512+256,y=(A>>1)*512+512/2,X=A>1,ie=190;for(let K=0;K<170;K++){const be=f()*6.2832,B=Math.pow(f(),.7)*175;P(te+Math.cos(be)*B,y+Math.sin(be)*B,f()*6.2832,28+16*f(),70+50*f())}for(let K=0;K<2;K++){const be=X?6+K:8+K,B=K?215:150;for(let U=0;U<be;U++)if(X)H(te+(f()-.5)*30,y+165,-1.5708+((U+.5)/be-.5)*2.5+(f()-.5)*.25,230+110*f(),0,B+30*f(),te,y,ie);else{const h=(U+K*.5+(f()-.5)*.5)/be*6.2832,J=8+22*f();H(te+Math.cos(h)*J,y+Math.sin(h)*J,h+(f()-.5)*.5,150+45*f(),0,B+30*f(),te,y,ie)}}}const R=v.getImageData(0,0,1024,1024).data,q=b.getImageData(0,0,1024,1024).data,T=p.getImageData(0,0,1024,1024).data,k=new Uint8Array(1024*1024*4);for(let A=0;A<1024*1024*4;A+=4)k[A]=R[A],k[A+1]=q[A],k[A+2]=q[A+1],k[A+3]=T[A];const ee=e.createTexture();e.bindTexture(e.TEXTURE_2D,ee),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,1024,1024,0,e.RGBA,e.UNSIGNED_BYTE,k),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);const ne=e.getExtension("EXT_texture_filter_anisotropic");return ne&&e.texParameterf(e.TEXTURE_2D,ne.TEXTURE_MAX_ANISOTROPY_EXT,4),ee.w=ee.h=1024,ee}const _e=64,mo=10,Ht=9e3,qt=new Map,to=[];let St=null,vo=null,po=null,xo=null;function Nt(r,u){const m=Ue/_e,v=(r%m+m)%m,b=(u%m+m)%m;let p=(Math.imul(v,73856093)^Math.imul(b,19349663)^2654435769)>>>0;const c=()=>{p=p+1831565813>>>0;let A=Math.imul(p^p>>>15,1|p);return A=A+Math.imul(A^A>>>7,61|A)^A,((A^A>>>14)>>>0)/4294967296},f=[],P=[],w=[],H=r*_e,R=u*_e,q=F-1;let T=1e9,k=-1e9;const ee=c(),ne=.01+.1*ee*ee*ee;for(let A=0;A<mo;A++)for(let te=0;te<mo;te++){const y=H+(te+c())/mo*_e,X=R+(A+c())/mo*_e,ie=c(),K=c(),be=c(),B=c(),U=c(),h=c(),J=c(),Z=(Math.floor(X/G)&q)*F+(Math.floor(y/G)&q),N=St[Z]/255,le=N>=.14+.5*ie;if(!le&&!(xo[Z]>140&&ie<ne))continue;const oe=_o(y,X);if(oe<4)continue;const ue=J<(le?.6:.85)*Tt((340-oe)/240,0,1),se=ue?6+7*K*K+2*N:8+13*K*K+4*N;(ue?P:f).push(y,oe,X,se,be*6.2832,(ue?.85:.8)+.5*B,U,h),oe-1<T&&(T=oe-1),oe+se>k&&(k=oe+se)}for(let A=0;A<3;A++)for(let te=0;te<3;te++){const y=H+(te+c())/3*_e,X=R+(A+c())/3*_e,ie=c(),K=c(),be=c(),B=c(),U=c(),h=c(),J=(Math.floor(X/G)&q)*F+(Math.floor(y/G)&q);if(St[J]>110||po[J]>150||ie>.2+.5*vo[J]/255)continue;const Z=_o(y,X);if(Z<.8)continue;const N=.7+4.3*K*K*K;w.push(y,Z,X,N,be*6.2832,.75+.6*B,U,h),Z-N<T&&(T=Z-N),Z+N>k&&(k=Z+N)}return{t:f.length?new Float32Array(f):null,b:P.length?new Float32Array(P):null,k:w.length?new Float32Array(w):null,y0:T,y1:k,d:0,cx:r,cz:u}}const oo=(r,u)=>{const m=(r+32768)*65536+(u+32768);let v=qt.get(m);return v||(v=Nt(r,u),qt.set(m,v)),v},kt=(r,u)=>{const m=u.length>>3;return r.count+m>r.cap?!1:(r.data.set(u,r.count*8),r.count+=m,!0)};function Je(r){r.count&&(e.bindVertexArray(r.vao),e.bindBuffer(e.ARRAY_BUFFER,r.ibuf),e.bufferSubData(e.ARRAY_BUFFER,0,r.data,0,r.count*8),r.indexed?e.drawElementsInstanced(e.TRIANGLES,r.n,e.UNSIGNED_SHORT,0,r.count):e.drawArraysInstanced(e.TRIANGLE_STRIP,0,r.n,r.count))}function Wt(r,u,m){const v=s.opts,b=s.stats,p=r.pos,c=v.treeRange,f=Math.min(c,300),P=a.tree0,w=a.tree1,H=a.tree2,R=a.leaf0,q=a.leaf1,T=a.leaf2,k=a.rock;if(P.count=w.count=H.count=R.count=q.count=T.count=k.count=0,!St||!v.trees&&!v.rocks)return;const ee=Math.floor((p[0]-c)/_e),ne=Math.floor((p[0]+c)/_e),A=Math.floor((p[2]-c)/_e),te=Math.floor((p[2]+c)/_e);to.length=0;for(let y=A;y<=te;y++)for(let X=ee;X<=ne;X++){const ie=X*_e,K=y*_e,be=ie+_e,B=K+_e,U=Me(Math.max(ie-p[0],0,p[0]-be),Math.max(K-p[2],0,p[2]-B));if(U>c)continue;const h=oo(X,y);if(!(!h.t&&!h.b&&!h.k)){if(b.cAll++,v.cullF&&eo(m,p,ie-6,h.y0-3,K-6,be+6,h.y1+3,B+6)){b.cFrustum++;continue}if(v.cullO&&U>90&&No(p,ie-6,K-6,be+6,B+6,h.y1+3,2)){b.cHidden++;continue}h.d=U,to.push(h)}}to.sort((y,X)=>y.d-X.d),b.cDrawn=to.length;for(const y of to)v.trees&&(y.t&&!(y.d<170&&kt(P,y.t)||y.d<430&&kt(w,y.t)||kt(H,y.t))&&b.dropped++,y.b&&!(y.d<140&&kt(R,y.b)||y.d<330&&kt(q,y.b)||kt(T,y.b))&&b.dropped++),y.k&&v.rocks&&y.d<f&&kt(k,y.k);if(b.trees=P.count+w.count+H.count+R.count+q.count+T.count,b.rocks=k.count,b.tris=P.count*P.tris+w.count*w.tris+H.count*H.tris+R.count*R.tris+q.count*q.tris+T.count*T.tris+k.count*k.tris,qt.size>Ht)for(const[y,X]of qt)(Math.abs(X.cx*_e-p[0])>c+900||Math.abs(X.cz*_e-p[2])>c+900)&&qt.delete(y);!b.trees&&!b.rocks||(tt(l.inst,r,u),z(l.inst,"uInst",c-180,c-10,0,0),Je(P),Je(w),Je(H),z(l.inst,"uInst",c-180,c-10,2,0),Je(T),(R.count||q.count)&&(xe(11,L.leaf),z(l.inst,"uInst",c-180,c-10,3,1),e.colorMask(!1,!1,!1,!1),Je(R),Je(q),z(l.inst,"uInst",c-180,c-10,3,0),e.colorMask(!0,!0,!0,!0),e.depthFunc(e.EQUAL),e.depthMask(!1),Je(R),Je(q),e.depthFunc(e.LESS),e.depthMask(!0)),z(l.inst,"uInst",f-80,f-5,1,0),Je(k))}const Mt=1024,Vt=640,Rt=[0,0],ao=new Float32Array(120);let no=0,Eo=0;const Do=[-.6,0,-4.6,.6,0,-4.6,.35,0,5.4,-.6,0,-4.6,.35,0,5.4,-.35,0,5.4,.5,-.1,1.2,.5,-.1,-2.2,5.6,.15,-3.16,.5,-.1,1.2,5.6,.15,-3.16,5.6,.15,-2.16,-.5,-.1,1.2,-.5,-.1,-2.2,-5.6,.15,-3.16,-.5,-.1,1.2,-5.6,.15,-3.16,-5.6,.15,-2.16,.2,.15,-3.5,.2,.15,-4.5,1.56,1.96,-5.4,.2,.15,-3.5,1.56,1.96,-5.4,1.56,1.96,-5,-.2,.15,-3.5,-.2,.15,-4.5,-1.56,1.96,-5.4,-.2,.15,-3.5,-1.56,1.96,-5.4,-1.56,1.96,-5];function Wo(r,u,m){const v=a.shC,b=a.shB;v.count=b.count=0,no=Eo=0;const p=u.sunDir[1]/Math.max(Me(u.sunDir[0],u.sunDir[2]),.001),c=p>=.02;if(!s.opts.shadows||!St)return;no=To(.02,.07,p),Eo=1;const f=Me(r.f[0],r.f[2]),P=Vt/Mt,w=f>.2?230/f:0;Rt[0]=Math.round((r.pos[0]+r.f[0]*w-Vt/2)/P)*P,Rt[1]=Math.round((r.pos[2]+r.f[2]*w-Vt/2)/P)*P;const H=Math.min(27/Math.max(p,.07),120);let R=Rt[0]-8,q=Rt[0]+Vt+8,T=Rt[1]-8,k=Rt[1]+Vt+8;if(u.sx>0?q+=H*u.sx:R+=H*u.sx,u.sz>0?k+=H*u.sz:T+=H*u.sz,s.opts.trees)for(let ee=Math.floor(T/_e);ee<=Math.floor(k/_e);ee++)for(let ne=Math.floor(R/_e);ne<=Math.floor(q/_e);ne++){const A=oo(ne,ee);A.t&&kt(v,A.t),A.b&&kt(b,A.b)}if(s.stats.shTrees=v.count+b.count,e.bindFramebuffer(e.FRAMEBUFFER,D.tsh),e.viewport(0,0,Mt,Mt),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.disable(e.DEPTH_TEST),e.enable(e.BLEND),e.blendEquation(e.MAX),e.blendFunc(e.ONE,e.ONE),e.useProgram(l.tsh.p),z(l.tsh,"uTsh",Rt[0],Rt[1],1/Vt,0),z(l.tsh,"uSun",u.sx,u.sz),z(l.tsh,"uInk",.82,0,0),c&&(z(l.tsh,"uShp",p,.14,.15,0),Je(v),z(l.tsh,"uShp",p,.6,.3,0),Je(b)),z(l.tsh,"uInk",0,0,.85),z(l.tsh,"uShp",0,0,.2,2),Je(v),z(l.tsh,"uShp",0,0,.46,2),Je(b),m&&c){const ee=m.pos,ne=m.r,A=m.u,te=m.f,y=B=>ee[1]-B*p-Math.max(s.heightAt(ee[0]-u.sx*B,ee[2]-u.sz*B),0);let X=0,ie=-1;for(let B=0;B<900;){if(B+=3+B*.12,y(B)<=0){ie=B;break}X=B}for(let B=0;B<6&&ie>0;B++){const U=(X+ie)/2;y(U)<=0?ie=U:X=U}const K=ee[1]-ie*p,be=ie/Math.max(Me(u.sunDir[0],u.sunDir[2]),.001);if(ie>0){for(let B=0;B<30;B++){const U=Do[B*3],h=Do[B*3+1],J=Do[B*3+2],Z=ee[1]+ne[1]*U+A[1]*h+te[1]*J,N=(Z-K)/p;ao[B*4]=ee[0]+ne[0]*U+A[0]*h+te[0]*J-u.sx*N,ao[B*4+1]=ee[2]+ne[2]*U+A[2]*h+te[2]*J-u.sz*N,ao[B*4+2]=1,ao[B*4+3]=0}z(l.tsh,"uInk",0,.8/(1+be/300*(be/300)),0),z(l.tsh,"uShp",0,0,0,1),e.bindVertexArray(me),e.bindBuffer(e.ARRAY_BUFFER,Ne),e.bufferSubData(e.ARRAY_BUFFER,0,ao),e.drawArrays(e.TRIANGLES,0,30)}}e.blendEquation(e.FUNC_ADD),e.disable(e.BLEND)}const Ao=1400,so=new Float32Array(Ao*8),ro=[];function Io(r,u,m){let v=0;ro.length=0;const b=u.pos,p=so;for(const c of r){const f=c.p,P=c.n;if(P<2||v+P*2>Ao)continue;const w=v;for(let H=0;H<P;H++){const R=Math.max(H-1,0)*5,q=Math.min(H+1,P-1)*5,T=H*5,k=f[q]-f[R],ee=f[q+1]-f[R+1],ne=f[q+2]-f[R+2];let A,te,y;if(c.flat)A=ne,te=0,y=-k;else{const ie=f[T]-b[0],K=f[T+1]-b[1],be=f[T+2]-b[2];A=ee*be-ne*K,te=ne*ie-k*be,y=k*K-ee*ie}const X=f[T+4]/(Me(A,te,y)||1);for(let ie=-1;ie<=1;ie+=2){const K=v++*8;p[K]=f[T]+A*X*ie,p[K+1]=f[T+1]+te*X*ie,p[K+2]=f[T+2]+y*X*ie,p[K+3]=ie,p[K+4]=f[T+3],p[K+5]=0,p[K+6]=c.kind||0,p[K+7]=0}}ro.push(w,v-w)}if(v){tt(l.trail,u,m),e.bindVertexArray(Le),e.bindBuffer(e.ARRAY_BUFFER,Ye),e.bufferSubData(e.ARRAY_BUFFER,0,p,0,v*8),e.enable(e.BLEND),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE_MINUS_SRC_ALPHA);for(let c=0;c<ro.length;c+=2)e.drawArrays(e.TRIANGLE_STRIP,ro[c],ro[c+1]);e.disable(e.BLEND)}}function Fo(r,u,m){const v=a.mine,b=a.shard,p=a.glow;v.count=b.count=p.count=0;for(const c of r){const f=c.p,P=c.r*4.5,w=c.kind?b:v;if(w.count>=w.cap||p.count>=p.cap||s.opts.cullF&&eo(u,m,f[0]-P,f[1]-P,f[2]-P,f[0]+P,f[1]+P,f[2]+P)||s.opts.cullO&&Ro(m,f[0],f[1]+P,f[2],P+20))continue;const H=w.data,R=w.count++*8;H[R]=f[0],H[R+1]=f[1],H[R+2]=f[2],H[R+3]=c.r,H[R+4]=c.ph,H[R+5]=c.kind,H[R+6]=c.kind?4.4:3.4,H[R+7]=c.a,p.data.set(H.subarray(R,R+8),p.count++*8)}s.stats.orbs=p.count}function tt(r,u,m){e.useProgram(r.p),z(r,"uCamPos",u.pos),z(r,"uCamR",u.r),z(r,"uCamU",u.u),z(r,"uCamF",u.f),z(r,"uTanFov",u.tan),z(r,"uAspect",m.aspect),z(r,"uProj",m.pa,m.pb),z(r,"uJit",m.jx,m.jy),z(r,"uTime",m.time),z(r,"uFrame",m.frame%64),z(r,"uSunDir",m.sunDir),z(r,"uSunCol",m.sunCol),z(r,"uSunColHi",m.sunColHi),z(r,"uSunXZ",m.sx,m.sz),z(r,"uHaze",m.haze),z(r,"uCloudy",m.cloudy),z(r,"uNight",m.night),z(r,"uTsh",Rt[0],Rt[1],1/Vt,no),z(r,"uTshA",Eo)}const jt=32,io=new Int32Array(64),lo=new Int32Array(64);function It(r,u,m,v,b){const p=u.pos,c=p[0],f=p[2],P=s.opts,w=b?s.stats:ko;for(let H=m;H<lt;H++){const R=2*Math.pow(2,H),q=M/2*R,T=Math.floor((c-q)/(2*R))*2*R,k=Math.floor((f-q)/(2*R))*2*R;e.uniform4f(r.u.uLvl,T,k,R,q);const ee=H===m?bt:Gt,ne=jt*R;let A=0;for(const te of ee){w.tAll++;const y=T+te.bx*ne-2*R,X=y+ne+4*R,ie=k+te.bz*ne-2*R,K=ie+ne+4*R,be=Me(Math.max(y-c,0,c-X),Math.max(ie-f,0,f-K)),B=Me(Math.max(Math.abs(y-c),Math.abs(X-c)),Math.max(Math.abs(ie-f),Math.abs(K-f))),U=16+B/90,h=Ho(y-U,ie-U,X+U,K+U),J=h[1]+4;if(P.cullW&&h[1]<-.5){w.tWater++;continue}if(P.cullF&&eo(v,p,y,h[0]-4-Mo*B*B,ie,X,J-Mo*be*be,K)){w.tFrustum++;continue}if(b&&P.cullO&&be>200&&No(p,y,ie,X,K,J,3)){w.tHidden++;continue}io[A]=te.cnt,lo[A]=te.off,A++}if(w.tDrawn+=A,!!A)if(e.bindVertexArray(H===m?j:$),Oe)Oe.multiDrawElementsWEBGL(e.TRIANGLES,io,0,e.UNSIGNED_INT,lo,0,A);else for(let te=0;te<A;){let y=te,X=io[te];for(;y+1<A&&lo[y+1]===lo[y]+io[y]*4;)y++,X+=io[y];e.drawElements(e.TRIANGLES,X,e.UNSIGNED_INT,lo[te]),te=y+1}}}const Yt=4;let Zt=0,go=0;function Qt(r,u,m){if(e.disable(e.DEPTH_TEST),e.disable(e.BLEND),e.viewport(0,0,F,F),e.useProgram(l.shadow.p),xe(7,L.height),z(l.shadow,"uDir",Math.sin(V)/F,Math.cos(V)/F),m)z(l.shadow,"uDrop",G*Math.max(Math.tan(r),.012)),z(l.shadow,"uInit",1),e.bindFramebuffer(e.FRAMEBUFFER,D.shadow[1-dt]),xe(8,L.shadow[dt]),Ve(),dt=1-dt,Zt=0;else{z(l.shadow,"uInit",0),e.enable(e.SCISSOR_TEST);for(let v=0;v<u;v++)Zt===0&&(go=r),z(l.shadow,"uDrop",G*Math.max(Math.tan(go),.012)),e.bindFramebuffer(e.FRAMEBUFFER,D.shadow[1-dt]),xe(8,L.shadow[dt]),e.scissor(0,Zt*F/Yt,F,F/Yt),Ve(),++Zt===Yt&&(Zt=0,dt=1-dt);e.disable(e.SCISSOR_TEST)}xe(8,null),xe(5,L.shadow[dt])}s.settleShadows=function(r,u){Qt(r,1,!0),Qt(r,(u||40)*Yt,!1)},s.render=function(r){if(!ce)return;Ie++;const u=r.cam,m=2.5,v=4e5,b=r.sunEl,p=Math.cos(b),c=r.night||0,f=[.03,.04,.058],P=f.map(B=>1+(B-1)*c),w={aspect:De/Ze,pa:(v+m)/(v-m),pb:-2*v*m/(v-m),time:r.time,frame:Ie,haze:r.haze,cloudy:r.cloudy,night:c};for(const B in s.stats)s.stats[B]=0;for(const B in ko)ko[B]=0;w.sx=Math.sin(V),w.sz=Math.cos(V),w.sunDir=[w.sx*p,Math.sin(b),w.sz*p],w.sunCol=So(Tt(u.pos[1],2,6e3),b,r.haze).map((B,U)=>B*20*P[U]),w.sunColHi=So(3400,b,r.haze).map((B,U)=>B*20*P[U]);const H=De>Pe*2.2?32:16;w.jx=(wo(Ie%H+1,2)-.5)*2/Pe,w.jy=(wo(Ie%H+1,3)-.5)*2/We,s.lastEnv=w,e.disable(e.BLEND),e.disable(e.CULL_FACE),e.depthMask(!0),xe(0,L.height),xe(1,L.aux),xe(2,L.noise),xe(3,L.cloud,e.TEXTURE_3D),xe(4,L.sky),xe(6,L.refl),s.skip.shadow||Qt(b,r.shadowIters||1,!1),Wo(u,w,r.plane),xe(10,L.tsh),!s.skip.lut&&(Ie%2===0||ut)&&(ut=!1,e.bindFramebuffer(e.FRAMEBUFFER,D.sky),e.viewport(0,0,256,128),e.useProgram(l.skyLut.p),z(l.skyLut,"uSunEl",b),z(l.skyLut,"uCamH",Tt(u.pos[1],5,5e3)),z(l.skyLut,"uHaze",r.haze),z(l.skyLut,"uLum",P),Ve(),xe(4,L.sky),e.generateMipmap(e.TEXTURE_2D));const R=B=>[B[0],-B[1],B[2]],q={pos:R(u.pos),r:R(u.r),u:R(u.u),f:R(u.f),tan:u.tan},T=Object.assign({},w,{jx:0,jy:0});e.bindFramebuffer(e.FRAMEBUFFER,D.refl),e.viewport(0,0,L.refl.w,L.refl.h),s.skip.refl||(e.disable(e.DEPTH_TEST),tt(l.skyR,q,T),z(l.skyR,"uZ",0),Ve(),e.enable(e.DEPTH_TEST),e.depthFunc(e.LESS),e.clearDepth(1),e.clear(e.DEPTH_BUFFER_BIT),s.skip.reflT||(tt(l.terrainR,q,T),It(l.terrainR,q,1,Ut(q,w.aspect),!1)),xe(6,L.refl),e.generateMipmap(e.TEXTURE_2D)),e.enable(e.DEPTH_TEST),e.depthFunc(e.LESS),e.clearDepth(1),e.bindFramebuffer(e.FRAMEBUFFER,D.main),e.viewport(0,0,Pe,We),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),r.plane&&(tt(l.plane,u,w),z(l.plane,"uPlanePos",r.plane.pos),z(l.plane,"uPlaneR",r.plane.r),z(l.plane,"uPlaneU",r.plane.u),z(l.plane,"uPlaneF",r.plane.f),z(l.plane,"uBoost",r.plane.boost||0),z(l.plane,"uRes",Pe,We),e.bindVertexArray(ae),e.drawArrays(e.TRIANGLE_STRIP,0,4));const k=Ut(u,w.aspect),ee=()=>{s.skip.water||(tt(l.water,u,w),z(l.water,"uRes",Pe,We),e.bindVertexArray(I),e.drawElements(e.TRIANGLES,Xe,e.UNSIGNED_INT,0))};s.opts.waterFirst&&(ee(),e.depthFunc(e.LEQUAL)),s.skip.terrain||(tt(l.terrain,u,w),It(l.terrain,u,0,k,!0)),e.depthFunc(e.LESS),s.opts.waterFirst||ee(),Wt(u,w,k),Fo(r.orbs||[],k,u.pos),(a.mine.count||a.shard.count)&&(tt(l.orb,u,w),z(l.orb,"uGlow",0),Je(a.mine),Je(a.shard));const ne=r.gates||[];if(ne.length){tt(l.gate,u,w),e.bindVertexArray(we),z(l.gate,"uDisc",0);for(const B of ne){const U=Me(B.p[0]-u.pos[0],B.p[1]-u.pos[1],B.p[2]-u.pos[2]);z(l.gate,"uGate",B.p[0],B.p[1],B.p[2],B.R),z(l.gate,"uGateN",B.n[0],B.n[1],B.n[2],0),z(l.gate,"uTube",Math.max(1.2,U*.0032)),z(l.gate,"uColor",B.color),e.drawElements(e.TRIANGLES,ct,e.UNSIGNED_INT,0)}}if(e.depthFunc(e.LEQUAL),e.depthMask(!1),s.skip.sky||(tt(l.sky,u,w),z(l.sky,"uZ",1),z(l.sky,"uStars",r.stars||0),Ve()),s.opts.trails&&r.trails&&r.trails.length&&Io(r.trails,u,w),ne.length||a.glow.count){if(e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),ne.length){tt(l.gate,u,w),e.bindVertexArray(ze),z(l.gate,"uDisc",1);for(const B of ne)B.film&&(z(l.gate,"uGate",B.p[0],B.p[1],B.p[2],B.R),z(l.gate,"uGateN",B.n[0],B.n[1],B.n[2],0),z(l.gate,"uColor",B.color),e.drawElements(e.TRIANGLES,et,e.UNSIGNED_INT,0))}a.glow.count&&(tt(l.orb,u,w),z(l.orb,"uGlow",1),Je(a.glow)),e.disable(e.BLEND)}e.depthMask(!0),e.depthFunc(e.LESS),e.disable(e.DEPTH_TEST);const A=uo||u;e.bindFramebuffer(e.FRAMEBUFFER,D.hist[1-_t]),e.viewport(0,0,De,Ze),tt(l.taa,u,w),xe(7,L.color),xe(8,L.depth),xe(9,L.hist[_t]);const te=r.plane,y=te&&Ge?Ge:te;te&&(z(l.taa,"uPlanePos",te.pos),z(l.taa,"uPlaneR",te.r),z(l.taa,"uPlaneU",te.u),z(l.taa,"uPlaneF",te.f),z(l.taa,"uQPlanePos",y.pos),z(l.taa,"uQPlaneR",y.r),z(l.taa,"uQPlaneU",y.u),z(l.taa,"uQPlaneF",y.f)),Ge=te?{pos:te.pos.slice(),r:te.r.slice(),u:te.u.slice(),f:te.f.slice()}:null,z(l.taa,"uPCamPos",A.pos),z(l.taa,"uPCamR",A.r),z(l.taa,"uPCamU",A.u),z(l.taa,"uPCamF",A.f),z(l.taa,"uPTanFov",A.tan),z(l.taa,"uReset",wt||r.cut?1:0),z(l.taa,"uInRes",Pe,We),z(l.taa,"uOutRes",De,Ze),z(l.taa,"uZ",0),Ve(),_t=1-_t,wt=!1,uo={pos:u.pos.slice(),r:u.r.slice(),u:u.u.slice(),f:u.f.slice(),tan:u.tan};const X=L.hist[_t];e.useProgram(l.down.p);let ie=X,K=De,be=Ze;for(let B=0;B<Ke.length;B++){const U=Ke[B];e.bindFramebuffer(e.FRAMEBUFFER,U.f),e.viewport(0,0,U.w,U.h),xe(7,ie),z(l.down,"uPx",.5/K,.5/be),z(l.down,"uKaris",B===0?1:0),Ve(),ie=U.t,K=U.w,be=U.h}e.bindFramebuffer(e.FRAMEBUFFER,D.lum[1-ke]),e.viewport(0,0,1,1),e.useProgram(l.lum.p),xe(7,Ke[Ke.length-1].t),xe(8,L.lum[ke]),z(l.lum,"uRate",pt?1:Tt((r.dt||.016)*2.2,0,1)),Ve(),ke=1-ke,pt=!1,e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),e.useProgram(l.up.p);for(let B=Ke.length-2;B>=0;B--){const U=Ke[B],h=Ke[B+1];e.bindFramebuffer(e.FRAMEBUFFER,U.f),e.viewport(0,0,U.w,U.h),xe(7,h.t),z(l.up,"uPx",1/h.w,1/h.h),Ve()}e.disable(e.BLEND),e.bindFramebuffer(e.FRAMEBUFFER,D.ldr),e.viewport(0,0,De,Ze),e.useProgram(l.composite.p),xe(7,X),xe(8,Ke[0].t),xe(9,L.lum[ke]),z(l.composite,"uBloomK",1/Ke.length),z(l.composite,"uExp",r.exposure||1),z(l.composite,"uBlur",r.blur||0),z(l.composite,"uFade",r.fade||0),z(l.composite,"uTint",r.tint||[0,0,0]),z(l.composite,"uNight",c),Ve(),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,Te.width,Te.height),e.useProgram(l.final.p),xe(7,L.ldr),z(l.final,"uPx",1/De,1/Ze),z(l.final,"uTime",r.time),z(l.final,"uSharp",r.sharp==null?.5:r.sharp),Ve(),xe(7,null),xe(8,null),xe(9,null)},s.glError=()=>e.getError(),s.lumRead=()=>{const r=new Float32Array(4);return e.bindFramebuffer(e.FRAMEBUFFER,D.lum[ke]),e.readPixels(0,0,1,1,e.RGBA,e.FLOAT,r),e.bindFramebuffer(e.FRAMEBUFFER,null),r[0]},s.reset=()=>{pt=!0,ut=!0,wt=!0},s.holdFrame=()=>{Ie--},s.cellCount=()=>qt.size,s.cellOf=(r,u)=>oo(Math.floor(r/_e),Math.floor(u/_e)),s.buckets=()=>["tree0","tree1","tree2","leaf0","leaf1","leaf2","shC","shB"].map(r=>a[r].count+"/"+a[r].cap),s.tshRead=()=>{const r=new Uint8Array(Mt*Mt*4);return e.bindFramebuffer(e.FRAMEBUFFER,D.tsh),e.readPixels(0,0,Mt,Mt,e.RGBA,e.UNSIGNED_BYTE,r),e.bindFramebuffer(e.FRAMEBUFFER,null),{px:r,origin:Rt.slice(),size:Vt,n:Mt,k:no}}})();(function(){const s="duskwing.save",Ue="duskwing.save.bak",G=["gold","narrows","moon"],M=!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches),lt={volume:[[0,1,2,3,4,5,6,7,8,9,10],8],muted:[[!1,!0],!1],music:[[!1,!0],!0],shake:[[0,1,2],M?0:2],flash:[[0,1,2],M?1:2],invert:[[!1,!0],!1],pull:[[!1,!0],!0],rumble:[[!1,!0],!0],quality:[[0,1,2],1]},V=fe=>{try{return localStorage.getItem(fe)}catch{return null}},Fe=(fe,l)=>{try{return localStorage.setItem(fe,l),!0}catch{return!1}},e=fe=>{const l=Math.floor(Number(fe));return l>0&&l<1e10?l:0};function Te(fe){if(!fe)return null;try{const l=JSON.parse(fe);return l&&typeof l=="object"&&Number(l.v)>=1?l:null}catch{return null}}const ce=co.Save={bests:{},flight:G[0],set:{},ok:!0,from:"new"};function Ie(){const fe={};for(const l of G)fe[l]=e(V("duskwing.best."+l));return fe.gold=fe.gold||e(V("duskwing.best")),{bests:fe,flight:V("duskwing.flight"),set:{pull:V("duskwing.pad.pull")!=="0",rumble:V("duskwing.pad.rumble")!=="0"}}}ce.load=function(){const fe=Te(V(s)),l=Te(V(Ue)),L=Ie(),D=[fe,l,L].filter(Boolean);ce.from=fe?"save":l?"backup":"old keys";for(const C of G)ce.bests[C]=Math.max(0,...D.map(j=>e(j.bests&&j.bests[C])));const W=D.find(C=>G.includes(C.flight));ce.flight=W?W.flight:G[0];for(const C in lt){const j=D.find($=>$.set&&lt[C][0].includes($.set[C]));ce.set[C]=j?j.set[C]:lt[C][1]}},ce.write=function(){const fe=V(s),l=Te(fe);if(l&&l.bests)for(const L of G)ce.bests[L]=Math.max(ce.bests[L]||0,e(l.bests[L]));l&&Fe(Ue,fe),ce.ok=Fe(s,JSON.stringify({v:1,bests:ce.bests,flight:ce.flight,set:ce.set}));for(const L of G)ce.bests[L]&&Fe("duskwing.best."+L,String(ce.bests[L]))},ce.record=function(fe,l){const L=e(l);return L<=(ce.bests[fe]||0)?!1:(ce.bests[fe]=L,ce.write(),!0)},ce.turn=function(fe,l){const L=lt[fe][0],D=L.indexOf(ce.set[fe])+l;ce.set[fe]=L.length===2?L[(D+2)%2]:L[Math.min(L.length-1,Math.max(0,D))],ce.write()}})();(function(){const s=co.Sound={ctx:null},Ue=[0,2,4,7,9,12,14,16,19,21,24],F=[55,82.6,110.4],G=[[146.83,220,349.23,523.25],[116.54,174.61,293.66,440],[174.61,261.63,440,659.25],[130.81,196,329.63,493.88]],M={volume:8,muted:!1,music:!0};let lt=!1,V=0;s.voices=0;const Fe=28,e=40,Te=()=>M.muted?0:M.volume/10,ce=(C,j,$)=>C.setTargetAtTime(j,s.ctx.currentTime,$||.05);s.options=C=>{M.volume=C.volume,M.muted=C.muted,M.music=C.music,s.ctx&&(ce(s.master.gain,Te()),ce(s.music.gain,M.music?1:0,.3))},s.pause=C=>{lt=C,s.ctx&&ce(s.world.gain,C?0:1)},s.wake=()=>{if(s.ctx&&s.ctx.state!=="running"&&!document.hidden){const C=s.ctx.resume();C&&C.catch&&C.catch(()=>{})}},s.sleep=()=>{if(s.ctx&&s.ctx.state==="running"){const C=s.ctx.suspend();C&&C.catch&&C.catch(()=>{})}},s.blocked=()=>!!s.ctx&&s.ctx.state==="suspended"&&!M.muted,s.init=function(){if(s.ctx){s.wake();return}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;let j;try{j=new C}catch{return}s.ctx=j,s.master=j.createGain(),s.master.gain.value=Te();const $=j.createDynamicsCompressor();s.master.connect($),$.connect(j.destination),s.world=j.createGain(),s.world.gain.value=lt?0:1,s.world.connect(s.master),s.rev=j.createGain(),s.rev.gain.value=.3;const I=j.createDelay(1),ae=j.createDelay(1),we=j.createGain(),ze=j.createGain(),Le=j.createBiquadFilter();I.delayTime.value=.31,ae.delayTime.value=.47,we.gain.value=.42,ze.gain.value=.38,Le.type="lowpass",Le.frequency.value=2400,s.rev.connect(I),s.rev.connect(ae),I.connect(we),we.connect(ae),ae.connect(ze),ze.connect(Le),Le.connect(I),I.connect(s.world),ae.connect(s.world);const Ye=j.createBuffer(1,j.sampleRate*2,j.sampleRate),me=Ye.getChannelData(0);for(let ye=0;ye<me.length;ye++)me[ye]=Math.random()*2-1;s.noise=Ye;const Ne=(ye,nt,Xe)=>{const ct=j.createBufferSource(),et=j.createBiquadFilter(),bt=j.createGain();return ct.buffer=Ye,ct.loop=!0,et.type=ye,et.frequency.value=nt,et.Q.value=Xe,bt.gain.value=0,ct.connect(et),et.connect(bt),bt.connect(s.world),ct.start(),{f:et,g:bt}};s.wind=Ne("bandpass",500,.6),s.hiss=Ne("highpass",2600,.5),s.engF=j.createBiquadFilter(),s.engF.type="lowpass",s.engF.frequency.value=300,s.engG=j.createGain(),s.engG.gain.value=0,s.engF.connect(s.engG),s.engG.connect(s.world),s.osc=F.map((ye,nt)=>{const Xe=j.createOscillator();return Xe.type=nt<2?"sawtooth":"triangle",Xe.frequency.value=ye,Xe.connect(s.engF),Xe.start(),Xe}),s.music=j.createGain(),s.music.gain.value=M.music?1:0,s.music.connect(s.world),s.music.connect(s.rev),s.mi=0,Ie(),V||(V=setInterval(Ie,6e3)),j.onstatechange=()=>{s.mi||Ie()}};function Ie(){if(!s.ctx||s.ctx.state!=="running"||lt||!M.music)return;const C=s.ctx,j=C.currentTime+.1;G[s.mi++%4].forEach((I,ae)=>{const we=C.createOscillator(),ze=C.createGain(),Le=C.createBiquadFilter();we.type=ae<2?"sawtooth":"triangle",we.frequency.value=I,we.detune.value=ae%2?6:-6,Le.type="lowpass",Le.frequency.value=600+ae*240,ze.gain.setValueAtTime(0,j),ze.gain.linearRampToValueAtTime(.03,j+2.8),ze.gain.linearRampToValueAtTime(.02,j+5.6),ze.gain.linearRampToValueAtTime(0,j+9),we.connect(Le),Le.connect(ze),ze.connect(s.music),we.start(j),we.stop(j+9.2)})}s.tick=function(C,j,$){if(!s.ctx||lt)return;const I=s.ctx.currentTime;s.wind.g.gain.setTargetAtTime((.05+.15*C)*$,I,.1),s.wind.f.frequency.setTargetAtTime(350+900*C,I,.1),s.engG.gain.setTargetAtTime((.05+.05*C)*$,I,.1),s.engF.frequency.setTargetAtTime(170+450*C+500*j,I,.1);for(let ae=0;ae<3;ae++)s.osc[ae].frequency.setTargetAtTime(F[ae]*(.8+.5*C),I,.15);s.hiss.g.gain.setTargetAtTime(.1*j*$,I,.08)};function fe(C,j,$,I){s.voices++,C.onended=()=>{s.voices--;for(const ae of j)ae.disconnect()},C.start($),C.stop($+I+.05)}const l=C=>s.ctx&&s.voices<(s.ctx.state!=="running"?4:C?e:Fe),L=C=>1+(Math.random()*2-1)*C;function D(C,j,$,I,ae,we,ze,Le){if(!l(ze))return;const Ye=s.ctx,me=Ye.currentTime+j,Ne=Ye.createOscillator(),ye=Ye.createGain();Ne.type=I,Ne.frequency.setValueAtTime(C,me),we&&Ne.frequency.exponentialRampToValueAtTime(we,me+$),ye.gain.setValueAtTime(0,me),ye.gain.linearRampToValueAtTime(ae,me+.008),ye.gain.exponentialRampToValueAtTime(1e-4,me+$),Ne.connect(ye),ye.connect(Le||s.world),Le||ye.connect(s.rev),fe(Ne,[Ne,ye],me,$)}function W(C,j,$,I,ae,we){if(!l(we))return;const ze=s.ctx,Le=ze.currentTime,Ye=L(.09),me=ze.createBufferSource(),Ne=ze.createBiquadFilter(),ye=ze.createGain();me.buffer=s.noise,me.loop=!0,Ne.type=ae||"lowpass",Ne.frequency.setValueAtTime(j*Ye,Le),Ne.frequency.exponentialRampToValueAtTime($*Ye,Le+C),ye.gain.setValueAtTime(I*L(.08),Le),ye.gain.exponentialRampToValueAtTime(1e-4,Le+C),me.connect(Ne),Ne.connect(ye),ye.connect(s.world),ye.connect(s.rev),fe(me,[me,Ne,ye],Le,C)}s.gate=(C,j)=>{const $=587.33*Math.pow(2,Ue[Math.min(C-1,Ue.length-1)]/12);D($,0,1.1,"sine",.2),D($*2,0,.6,"sine",.06),D($*1.5,.07,.9,"sine",.09),j&&D($*2,.14,1.3,"triangle",.09)},s.miss=()=>D(196,0,.4,"triangle",.14,120),s.crash=()=>{W(1.5,2600,60,.9,"lowpass",!0),D(140*L(.06),0,1,"sine",.55,32,!0)},s.begin=()=>{W(1.2,300,5e3,.16,"bandpass"),D(293.66,0,1.4,"sine",.12),D(440,.12,1.4,"sine",.1),D(587.33,.24,1.8,"sine",.1)},s.mine=()=>{W(.7,4e3,120,.7,"lowpass",!0),D(92*L(.06),0,.6,"sawtooth",.3,40,!0)},s.shard=()=>{D(1318.5,0,.5,"sine",.12),D(1975.5,.06,.7,"sine",.1),D(2637,.12,.9,"triangle",.06)},s.whoosh=C=>W(.9*C+.3,500,2600,.11,"bandpass"),s.boost=()=>W(.55,420,1900,.13,"bandpass"),s.pass=()=>W(.45,1700,380,.16,"bandpass"),s.stunt=()=>{D(880,0,.5,"sine",.09),D(1318.5,.07,.7,"sine",.08)},s.low=C=>D(C?392:329.63,0,.16,"sine",C?.1:.06),s.over=()=>{D(293.66,0,3,"sine",.12),D(220,.4,3.2,"sine",.12),D(146.83,.8,4,"sine",.14)},s.click=()=>{s.ctx&&D(660,0,.09,"sine",.12,0,!0,s.master)}})();(function(){const s={A:0,B:1,X:2,Y:3,LB:4,RB:5,LT:6,RT:7,BACK:8,START:9,L3:10,R3:11,UP:12,DOWN:13,LEFT:14,RIGHT:15,HOME:16,TOUCH:17},Ue=18,F=(W,C,j)=>Math.min(j,Math.max(C,W)),G=[],M=co.Pad={PB:s,on:!1,lost:!1,idx:-1,id:"",ps:!0,name:"Controller",freeBtn:8,lx:0,ly:0,rx:0,ry:0,lt:0,rt:0,down:new Array(Ue).fill(!1),hit:new Array(Ue).fill(!1),lookX:0,lookY:0,away:!1,knock:!1,rumbles:!0,always:!1,hooks:{found(){},lost(){},away(){},used(){},press(){}}},lt=()=>{try{return navigator.getGamepads?navigator.getGamepads():G}catch{return G}},V=W=>W&&W.connected&&W.buttons.length>=8&&W.axes.length>=2,Fe=W=>W?W.value>0?W.value:W.pressed?1:0:0,e=W=>{let C=0;for(let j=0;j<Ue&&j<W.buttons.length;j++)Fe(W.buttons[j])>.5&&(C|=1<<j);return C};let Te=[],ce=[];const Ie=()=>{M.lx=M.ly=M.rx=M.ry=M.lt=M.rt=0,M.down.fill(!1),M.hit.fill(!1)},fe=W=>W<.14?0:Math.pow(Math.min(1,(W-.14)/.8),1.3)/W*1.15;function l(W,C){M.on=!0,M.lost=!1,M.idx=W.index,M.id=W.id||"";const j=M.id.toLowerCase(),$=/xbox|45e/.test(j),I=!$&&/54c|dualshock|dualsense|playstation|wireless controller/.test(j);M.ps=I,M.name=I?/0ce6|0df2|dualsense/.test(j)?"PS5 controller":"PS4 controller":$?"Xbox controller":"Controller",M.freeBtn=I&&W.buttons.length>17?s.TOUCH:s.BACK;for(let ae=0;ae<Ue;ae++)M.down[ae]=!!C&&Fe(W.buttons[ae])>.5;M.hooks.found()}M.poll=function(W){const C=M.always||!document.hasFocus||document.hasFocus(),j=lt();let $=null,I=0,ae=null,we=!1,ze=!1;ce.length=0;for(let Oe=0;Oe<j.length;Oe++){const a=j[Oe];if(!V(a))continue;const Pe=e(a),We=Te[a.index],De=We>=0,Ze=De?Pe&~We:Pe;for(;ce.length<=a.index;)ce.push(-1);ce[a.index]=Pe,Ze&&(ze=!0),M.on&&a.index===M.idx?($=a,I=Ze):Ze&&!ae&&(ae=a,we=!De)}const Le=Te;if(Te=ce,ce=Le,M.on&&!$&&(M.on=!1,M.idx=-1,Ie(),M.hooks.lost()),!C){(!M.away||ze&&!M.knock)&&(M.away=!0,M.knock=M.knock||ze,Ie(),M.hooks.away());return}if(M.away){if(M.away=M.knock=!1,$)for(let Oe=0;Oe<Ue;Oe++)M.down[Oe]=!!(Te[$.index]>>Oe&1);M.hooks.away()}if(ae&&!I&&(!$||W)&&($=ae,l($,we)),!$)return;const Ye=$.buttons,me=$.axes,Ne=me[0]||0,ye=me[1]||0,nt=me[2]||0,Xe=me[3]||0,ct=fe(Math.hypot(Ne,ye)),et=fe(Math.hypot(nt,Xe));M.lx=F(Ne*ct,-1,1),M.ly=F(ye*ct,-1,1),M.rx=F(nt*et,-1,1),M.ry=F(Xe*et,-1,1),M.lt=Fe(Ye[s.LT]),M.rt=Fe(Ye[s.RT]);let bt=Math.max(Math.abs(M.lx),Math.abs(M.ly),Math.abs(M.rx),Math.abs(M.ry))>.25,Gt=!1;for(let Oe=0;Oe<Ue;Oe++){const a=Fe(Ye[Oe])>.5;M.hit[Oe]=a&&!M.down[Oe],M.down[Oe]=a,a&&(bt=!0),M.hit[Oe]&&(Gt=!0)}bt&&M.hooks.used(),M.hooks.press(Gt)};let L=0,D=0;M.count=0,M.rumble=function(W,C,j){if(!M.on||!M.rumbles)return;const $=Math.max(W,C),I=performance.now();if(I<L&&$<D)return;const ae=lt()[M.idx],we=ae&&ae.vibrationActuator;if(!(!we||!we.playEffect)){L=I+j,D=$,M.count++;try{const ze=we.playEffect("dual-rumble",{startDelay:0,duration:j,strongMagnitude:W,weakMagnitude:C});ze&&ze.catch&&ze.catch(()=>{})}catch{}}}})();(function(){const s=co.Engine,Ue=co.Save,F=co.Sound,G=co.Pad,M=G.PB,lt={},V=t=>lt[t]||(lt[t]=document.getElementById(t)),Fe=(t,o,n)=>Math.min(n,Math.max(o,t)),e=(t,o,n)=>t+(o-t)*n,Te=t=>t*Math.PI/180,ce=(t,o,n=0)=>Math.sqrt(t*t+o*o+n*n),Ie=(t,o)=>[t[1]*o[2]-t[2]*o[1],t[2]*o[0]-t[0]*o[2],t[0]*o[1]-t[1]*o[0]],fe=t=>{const o=ce(t[0],t[1],t[2])||1;return[t[0]/o,t[1]/o,t[2]/o]},l=(t,o)=>{let n=(t-o)%(Math.PI*2);return n>Math.PI&&(n-=Math.PI*2),n<-Math.PI&&(n+=Math.PI*2),n};let L=20261224;const D=()=>(L=L*1664525+1013904223>>>0,L/4294967296),W=(t,o)=>s.heightAt(t,o),C=t=>Math.max(t,0),j=(t,o)=>C(W(t,o))+(s.forestAt(t,o)>.55?9:0),$=Object.create(null);let I="loading",ae=!1,we=!1,ze=!1,Le=!1;const Ye=1/60;let me=0,Ne=0,ye=1/60,nt=0,Xe=0,ct=5,et=.8,bt=0,Gt=0,Oe=60;const a={x:0,y:160,z:0,yaw:0,pitch:0,roll:0,f:[0,0,1],u:[0,1,0],r:[1,0,0],speed:118,boost:1,cr:0,fovK:0,dead:0,safe:0,boosting:!1,stunt:null,free:!1,pr:0,pq:0,g:0,rr:0,pull:0,empty:!1};let Pe=[],We=[],De=[],Ze=0,Jt=null,Ct=null;const zt=[{id:"gold",name:"Golden Hour",tag:"Outfly the sunset",info:"Open fjords · the classic run",style:"open",night:0,cloudy:.5,haze:1,light:"daylight",over:"THE SUN HAS SET",shard:"Sun shard",seed:20261224,mines:6,shards:2,drift:12},{id:"narrows",name:"The Narrows",tag:"Thread the fjord",info:"Low between the cliffs · tight rings",style:"canyon",night:0,cloudy:.64,haze:1.2,light:"daylight",over:"THE SUN HAS SET",shard:"Sun shard",seed:777013,mines:4,shards:1,drift:9},{id:"moon",name:"Moonlight",tag:"Outfly the moonset",info:"Night flight · stars and northern lights",style:"open",night:1,cloudy:.4,haze:.8,light:"moonlight",over:"THE MOON HAS SET",shard:"Moon shard",seed:4242,mines:5,shards:2,drift:11}];let ge=zt[0],wt=0;const _t=Ue.bests,ke=Ue.set,dt=[0,.35,1];let pt=0,ut=0,uo=0,Ge=45,Ke=Te(6.5),Se=0,z=0,He=0,st=0,xe=!0,Ve=0,wo=!1,Me=null,Tt=8,To=-9,Pt=!1,Oo=!1;const Qe={P:a,E:s,freeCam:null,sunOverride:null,haze:1,cloudy:.5,auto:!1,noPerf:!1,FLIGHTS:zt,god:!1,count:{crash:0,mine:0,shard:0,stunt:0,near:0}};function Xo(t,o,n){const i=Math.cos(t),x=Math.sin(t),E=Math.cos(o),g=Math.sin(o),O=[E*x,g,E*i],_=[i,0,-x],Y=[-g*x,E,-g*i],pe=Math.cos(n),he=Math.sin(n);return{f:O,r:[_[0]*pe-Y[0]*he,_[1]*pe-Y[1]*he,_[2]*pe-Y[2]*he],u:[Y[0]*pe+_[0]*he,Y[1]*pe+_[1]*he,Y[2]*pe+_[2]*he]}}function So(t,o,n,i){const x=C(W(t[0],t[2]))+3.5;t[1]<x&&(t[1]=x);const E=fe([o[0]-t[0],o[1]-t[1],o[2]-t[2]]),g=fe([E[2],0,-E[0]]),O=Ie(E,g),_=Math.cos(n),Y=Math.sin(n);return{pos:t,f:E,r:[g[0]*_-O[0]*Y,g[1]*_-O[1]*Y,g[2]*_-O[2]*Y],u:[O[0]*_+g[0]*Y,O[1]*_+g[1]*Y,O[2]*_+g[2]*Y],tan:i}}const Mo=t=>Te(-1.2+15.5*Math.pow(Fe(t/75,0,1),.85));function Go(){let t=null,o=-1e9;for(let n=0;n<500;n++){const i=D()*s.W,x=D()*s.W;if(!(W(i,x)>-15))for(let E=0;E<5;E++){const g=s.SUN_AZ+(E-2)*.4,O=Math.sin(g),_=Math.cos(g);let Y=0;for(let Ae=100;Ae<=5e3&&!(W(i+O*Ae,x+_*Ae)>-2);Ae+=100)Y=Ae;if(Y<1600)continue;let pe=0;for(let Ae=-1;Ae<=1;Ae+=.5)for(let Re=2500;Re<=7e3;Re+=500)pe=Math.max(pe,W(i+Math.sin(g+Ae*.6)*Re,x+Math.cos(g+Ae*.6)*Re));const he=Math.min(Y,3200)*.3+pe-Math.abs(E-2)*160;he>o&&(o=he,t={x:i,z:x,yaw:g})}}return t||{x:0,z:0,yaw:s.SUN_AZ}}function ko(){let t=null,o=-1e9;for(let n=0;n<5e3;n++){const i=D()*s.W,x=D()*s.W,E=D()*Math.PI*2,g=Math.sin(E),O=Math.cos(E);if(W(i,x)>-10)continue;let _=0;for(let he=60;he<=2400&&!(W(i+g*he,x+O*he)>-3);he+=60)_=he;if(_<900)continue;let Y=1e9;for(let he=0;he<=900;he+=300){let Ae=0,Re=0;for(let re=120;re<=520;re+=80)Ae=Math.max(Ae,W(i+g*he-O*re,x+O*he+g*re)),Re=Math.max(Re,W(i+g*he+O*re,x+O*he-g*re));Y=Math.min(Y,Ae,Re)}const pe=Math.min(Y,700)+Math.min(_,2e3)*.1;pe>o&&(o=pe,t={x:i,z:x,yaw:E})}return t}function $t(t,o){const n=ge.style==="canyon",i=n?430+D()*230+Math.min(o,30)*3:620+D()*340+Math.min(o,40)*4,x=n?Math.max(23,33-o*.2):Math.max(27,40-o*.22),E=110+460*(.5-.5*Math.cos(o*.37))*(.55+.45*Math.sin(o*.11+1)),g=n?13:11,O=n?1.9:1.5,_=n?34:50;let Y=null,pe=1e18;for(let he=0;he<g;he++){const Ae=(he/(g-1)-.5)*O+(D()-.5)*.12,Re=t.hd+Ae,re=Math.sin(Re),ot=Math.cos(Re),at=t.x+re*i,ft=t.z+ot*i;let ht=C(W(at,ft))+x+(n?12+D()*26:18+D()*55)+14*s.forestAt(at,ft);for(let mt=.15;mt<=1.4;mt+=.05){const Ft=C(W(t.x+re*i*mt,t.z+ot*i*mt))+_,vt=mt<=1?(Ft-t.y*(1-mt))/mt:Ft-(mt-1)*i*.3;vt>ht&&(ht=vt)}ht=Math.max(ht,t.y-.4*i);const yt=(ht-t.y)/i;let At;if(n){let mt=0,Ft=0;for(let vt=110;vt<=430;vt+=80)mt=Math.max(mt,W(at-ot*vt,ft+re*vt)),Ft=Math.max(Ft,W(at+ot*vt,ft-re*vt));At=ht*1.1+Math.abs(Ae)*60-.22*Math.min(mt,Ft,600)+D()*50}else At=Math.abs(ht-E)+Math.abs(Ae)*140+D()*120;yt>.36&&(At+=600+1e4*(yt-.36)),ht>2050&&(At+=1e6),At<pe&&(pe=At,Y={x:at,y:ht,z:ft,hd:Re,R:x})}if(o>=ge.drift){const he=Math.min(22,8+(o-ge.drift)*1.1),Ae=Math.cos(Y.hd),Re=-Math.sin(Y.hd),re=Math.max(C(W(Y.x+Ae*he,Y.z+Re*he)),C(W(Y.x-Ae*he,Y.z-Re*he)))+Y.R+12;Y.y=Math.max(Y.y,re)+he*.5,Y.c=[Y.x,Y.y,Y.z],Y.mv={A:he,w:.8+D()*.5,ph:D()*6.283,ex:Ae,ez:Re}}return Y.n=fe([Y.x-t.x,Y.y-t.y,Y.z-t.z]),Y.p=[Y.x,Y.y,Y.z],Y.i=o,fo(t,Y,o),Y}function fo(t,o,n){const i=o.x-t.x,x=o.y-t.y,E=o.z-t.z,g=ce(i,E)||1,O=E/g,_=-i/g,Y=(pe,he,Ae,Re,re)=>{const ot=t.x+i*pe+O*he,at=t.z+E*pe+_*he,ft=Math.max(t.y+x*pe+Ae,C(W(ot,at))+(Re?14:24));De.push({x:ot,y:ft,z:at,y0:ft,r:re,kind:Re,i:n,ph:D(),a:1,gone:!1,near:1e9})};if(n>=ge.mines){const pe=1+(D()<Math.min(.75,(n-ge.mines)*.06)?1:0)+(n>ge.mines+14&&D()<.4?1:0);for(let he=0;he<pe;he++){const Ae=D()<.45;Y(.32+.5*D(),Ae?(D()-.5)*14:(D()<.5?-1:1)*(16+D()*26),(D()-.5)*16,0,6.5)}}n>=ge.shards&&D()<.62&&Y(.3+.45*D(),(D()<.5?-1:1)*(38+D()*46),-10-D()*30,1,4.2)}function Lo(t){let o=Pe.length?Pe[Pe.length-1]:t;for(;Pe.length<5;){const n=$t(o,Ze++);Pe.push(n),o=n}}function Co(){Pe=[],De=[],Ze=0,Lo({x:a.x,y:a.y,z:a.z,hd:a.yaw})}function Ho(){for(const t of Pe){if(!t.mv)continue;const o=me*t.mv.w+t.mv.ph,n=Math.cos(o)*t.mv.A;t.x=t.c[0]+t.mv.ex*n,t.z=t.c[2]+t.mv.ez*n,t.y=t.c[1]+Math.sin(o)*t.mv.A*.5,t.p[0]=t.x,t.p[1]=t.y,t.p[2]=t.z}}function Uo(t,o){const n=Pe[0]?Pe[0].i:0;for(const i of De){if(i.kind===0&&(i.y=i.y0+Math.sin(me*.9+i.ph*6.283)*3),i.gone){i.a-=t*6;continue}if(!o)continue;const x=(a.x-i.x)**2+(a.y-i.y)**2+(a.z-i.z)**2;i.kind===0&&x<(i.r+4.5)**2?(i.gone=!0,Ro(i)):i.kind===1&&x<289?(i.gone=!0,No(i)):i.kind===0&&(x>i.near&&i.near<576?(F.pass(),Nt(0,.3,60),Qe.count.near++,i.near=-1):i.near>=0&&(i.near=x))}De=De.filter(i=>i.a>0&&i.i>=n)}function Ro(t){ut=0,Ge=Math.max(.01,Ge-4),Ve=.9,Se=.55,a.speed*=.8,a.boost=Math.max(0,a.boost-.15),We.push({p:[t.x,t.y,t.z],n:a.f.slice(),R:9,t:0,col:[60,5,2]}),Nt(.9,.6,320),F.mine(),f("Mine","−4 s "+ge.light),Qe.count.mine++}function No(t){const o=150*Math.max(1,Math.min(ut,8));pt+=o,Ge=Math.min(75,Ge+2.5),a.boost=Math.min(1,a.boost+.2),z=.6,We.push({p:[t.x,t.y,t.z],n:a.f.slice(),R:6,t:0,col:[50,30,7]}),Nt(0,.4,70),F.shard(),f("+"+o,ge.shard+" · +2.5 s"),Qe.count.shard++}const Ut=Math.PI*2,eo=(t,o)=>t[0]*o[0]+t[1]*o[1]+t[2]*o[2];function Bo(){const t=a.f;a.pitch=Math.asin(Fe(t[1],-1,1)),ce(t[0],t[2])>.02&&(a.yaw=Math.atan2(t[0],t[2])),a.roll=Math.atan2(-a.r[1],a.u[1])}function Kt(t,o,n){const i=Xo(t,o,n);a.f=i.f,a.u=i.u,a.r=i.r,a.stunt=null,a.pr=a.pq=a.g=a.rr=a.pull=0,Bo()}function xt(t,o,n){const i=Math.cos(n),x=Math.sin(n);for(let E=0;E<3;E++){const g=t[E],O=o[E];t[E]=g*i+O*x,o[E]=O*i-g*x}}function qo(t){const o=Math.cos(t),n=Math.sin(t);for(const i of[a.f,a.u,a.r]){const x=i[0],E=i[2];i[0]=x*o+E*n,i[2]=E*o-x*n}}function ho(t){const o=a.f[2],n=-a.f[0],i=ce(o,n);if(i<.05)return;const x=[o/i,0,n/i],E=Math.cos(t),g=-Math.sin(t);for(const O of[a.f,a.u,a.r]){const _=eo(x,O),Y=Ie(x,O);for(let pe=0;pe<3;pe++)O[pe]=O[pe]*E+Y[pe]*g+x[pe]*_*(1-E)}}const _o=.4;let Dt=null,_e=1,mo=-9;function Ht(t,o){if(!(a.dead>0)){if(a.stunt){a.stunt.kind===t&&t!=="roll"?(a.stunt=null,Dt=null):(Dt=t,_e=o||1,mo=me);return}Dt=null,a.stunt={kind:t,dir:o||1,done:0,phase:0,off:[0,0,0],r0:a.r.slice(),u0:a.u.slice()},I==="playing"&&F.whoosh(t==="roll"?.6:1)}}function qt(t,o){if(I!=="playing")return;if(o<=50){if(me-To<2.5)return;To=me}const n=Math.max(1,Math.min(ut,8));pt+=o*n,a.boost=Math.min(1,a.boost+.1),z=.4,f(t,"+"+(o*n).toLocaleString()),Nt(.25,.5,140),F.stunt(),Qe.count.stunt++}function to(){a.free=!a.free,a.pr=a.pq=0,V("mode").style.opacity=a.free?"1":"0",f(a.free?"Free flight":"Assisted flight",a.free?"No auto-level · roll and loop by hand":"Auto-level on")}function St(t,o){const n=a.f,i=a.u,x=a.r,E=[n[0],n[1],n[2]],g=ce(n[0],n[2]),O=a.free&&!o.auto;let _=a.stunt,Y=0;if(!_&&Dt&&(me-mo<_o&&Ht(Dt,_e),Dt=null,_=a.stunt),!_&&o.rollKey&&(Ht("roll",o.rollKey),_=a.stunt),_&&_.kind==="roll"){const re=Math.min((.3+.7*Math.sin(Math.PI*_.done/Ut))*5.4*t,Ut-_.done);_.done+=re,Y=_.dir*re/t,xt(i,x,_.dir*re);const ot=Math.sin(Math.PI*_.done/Ut),at=6.5*ot*ot,ft=Math.sin(_.done)*_.dir*at,ht=(1-Math.cos(_.done))*at,yt=_.off,At=[_.r0[0]*ft+_.u0[0]*ht,_.r0[1]*ft+_.u0[1]*ht,_.r0[2]*ft+_.u0[2]*ht];a.x+=At[0]-yt[0],a.y+=At[1]-yt[1],a.z+=At[2]-yt[2],_.off=At,_.done>=Ut-1e-6&&(a.stunt=null,qt("Barrel roll",50))}else if(_&&_.kind==="loop"){const re=Math.min(a.speed/88*t,Ut-_.done);_.done+=re,xt(n,i,re),xt(i,x,(o.roll||0)*.8*t),_.done>=Ut-1e-6&&(a.stunt=null,qt("Loop",400))}else if(_)if(_.phase===0){const re=Math.min(a.speed/80*t,Math.PI-_.done);_.done+=re,xt(n,i,re),_.done>=Math.PI-1e-6&&(_.phase=1,_.done=0)}else{const re=Math.min((.3+.7*Math.sin(_.done))*4.8*t,Math.PI-_.done);_.done+=re,Y=_.dir*re/t,xt(i,x,_.dir*re),_.done>=Math.PI-1e-6&&(a.stunt=null,qt("Turn-back",250))}else if(O)a.pr+=(o.roll*3.2-a.pr)*Math.min(1,t*9),a.pq+=(o.pitch*1.3-a.pq)*Math.min(1,t*9),xt(i,x,a.pr*t),xt(n,i,a.pq*t),Y=a.pr,ho(-.16*(1-Math.abs(i[1]))*g*t);else{const re=a.roll,ot=Fe(l(o.roll*1.15,re)*4.2,-5,5)*Math.min(1,g*3);xt(i,x,ot*t),Y=ot,qo(Math.sin(re+ot*t)*.98*t*Math.min(1,g*2)),ho(o.pitch*.95*t),Bo(),Math.abs(o.pitch)<.05&&ho(-a.pitch*Math.min(1,t*.45));const at=Math.abs(a.pitch)-1.05;at>0&&ho(-Math.sign(a.pitch)*Math.min(at,1.8*t)),g<.06&&xt(n,i,-Math.sign(n[1])*1.2*t)}a.y>2300&&n[1]>-.15&&ho(-1.2*t);const pe=fe(n),he=fe(Ie(i,pe)),Ae=Ie(pe,he);for(let re=0;re<3;re++)n[re]=pe[re],x[re]=he[re],i[re]=Ae[re];Bo(),a.g=ce(n[0]-E[0],n[1]-E[1],n[2]-E[2])/t,a.rr=Y,a.pull+=((O&&!a.stunt?Math.abs(o.pitch):0)-a.pull)*Math.min(1,t*6);let Re=118;a.boosting=!1,a.boost<=.01?a.empty=!0:a.empty&&(!o.boost||a.boost>.12)&&(a.empty=!1),o.boost&&!a.empty?(Re=208,a.boost=Math.max(0,a.boost-t*.22),a.boosting=!0):o.brake&&(Re=74),Re-=n[1]*36,a.speed+=(Re-a.speed)*Math.min(1,t*(Re>a.speed?1.1:.7)),a.x+=n[0]*a.speed*t,a.y+=n[1]*a.speed*t,a.z+=n[2]*a.speed*t,a.fovK+=((a.boosting?1:0)-a.fovK)*Math.min(1,t*3),a.safe>0&&(a.safe-=t)}let vo=0,po=0,xo=!1;const Nt=(t,o,n)=>{Pt&&G.rumble(t,o,n)};G.hooks.found=()=>{vo=po=0,S(),Pt=!0,Mt()},G.hooks.lost=()=>{const t=Pt;Pt=!1,t&&I==="playing"&&!ae&&(G.lost=!0,It()),Wt()},G.hooks.away=()=>Wt(),G.hooks.used=()=>{S(),Pt||(Pt=!0,Mt())},G.hooks.press=t=>{const o=G.hit,n=G.down,i=we||ae,x=i||I==="title"?(n[M.RIGHT]||G.lx>.6?1:0)-(n[M.LEFT]||G.lx<-.6?1:0):0,E=i?(n[M.DOWN]||G.ly>.6?1:0)-(n[M.UP]||G.ly<-.6?1:0):0;x&&x!==vo&&(i?m(x):so(wt+x)),E&&E!==po&&u(E),vo=x,po=E,t&&(F.wake(),i&&(xo=!0),we?o[M.A]||o[M.B]||o[M.X]||o[M.START]?p(!1):o[M.Y]&&oo():I==="playing"&&!ae?o[M.START]?It():(o[M.Y]&&Ht("loop"),o[M.X]&&Ht("turn",G.lx<-.3?-1:1),o[G.freeBtn]&&to()):I==="playing"?o[M.START]||o[M.A]?It():o[M.B]?lo():o[M.RB]?io():o[M.Y]?oo():o[M.X]?(v("rumble",1),Nt(.5,.6,180)):o[M.LB]&&v("pull",1):(I==="title"||I==="gameover"&&He>1.5)&&(o[M.A]||o[M.START])?Fo():I==="gameover"&&He>1.5&&o[M.B]?Io():I==="title"&&o[M.Y]?oo():I==="title"&&o[M.X]&&p(!0))};function oo(){if(document.fullscreenElement)document.exitFullscreen();else if(document.documentElement.requestFullscreen){const t=document.documentElement.requestFullscreen();t&&t.catch&&t.catch(()=>{})}}const kt={},Je=["pauseH","keys","press0","padMsg","hint","boostLbl","mode","press1","esc1","press2","esc2","padLine"];function Wt(){if(!kt.keys)for(const i of Je)kt[i]=V(i).innerHTML;const t=Pt&&G.on,o=" &nbsp;·&nbsp; ",n={};for(const i of Je)n[i]=kt[i];if(G.on&&(n.padMsg=G.name+" connected"),we&&(n.pauseH="SETTINGS",n.press2="Press Esc when done",n.esc2=n.padLine=""),G.lost&&(n.padLine="Controller disconnected · plug it back in and press a button"),t){const i=G.ps?{a:"✕",b:"◯",x:"▢",y:"△",lb:"L1",rb:"R1",lt:"L2",rt:"R2",st:"OPTIONS"}:{a:"A",b:"B",x:"X",y:"Y",lb:"LB",rb:"RB",lt:"LT",rt:"RT",st:"Start"},x=G.freeBtn===M.TOUCH?"Touchpad":G.ps?"SHARE":"Back",E=g=>"<b>"+g+"</b>";n.keys=E("Left stick")+" fly"+o+E(i.rt)+" boost"+o+E(i.lt)+" brake"+o+E("Right stick")+" look around<br>"+E(i.lb+" "+i.rb)+" barrel roll"+o+E(i.y)+" loop"+o+E(i.x)+" turn back"+o+E(x)+" free flight, no auto-level",n.press0="← → choose a flight"+o+i.a+" to fly"+o+i.x+" settings",n.padMsg=G.name+" connected"+o+i.y+" full screen",n.hint=E("Left stick")+" fly &nbsp; "+E("Right stick")+" look<br>"+E(i.lb+" "+i.rb)+" barrel roll &nbsp; "+E(i.y)+" loop &nbsp; "+E(i.x)+" turn back<br>"+E(x)+" free flight &nbsp; "+E(i.rt)+" boost &nbsp; "+E(i.lt)+" brake<br>"+E(i.st)+" pause and settings",n.boostLbl="Boost · "+i.rt,n.mode="Free flight · "+x,n.press1="Press "+i.a+" to fly again",n.esc1=i.b+" · choose another flight",n.press2="Press "+i.st+" to resume",n.esc2=i.rb+" · start again"+o+i.b+" · choose another flight",we?(n.press2="Press "+i.a+" when done",n.esc2="",n.padLine=i.y+" full screen"):n.padLine=i.y+" full screen"+o+i.x+" rumble "+E(ke.rumble?"on":"off")+o+i.lb+" stick "+E(ke.pull?"pull back to climb":"push up to climb")}G.away&&G.knock&&(n.padMsg=n.padLine="Click the game once to use the controller");for(const i of Je)V(i).innerHTML=n[i];V("padMsg").classList.toggle("on",G.on)}function Mt(){Wt(),I==="playing"&&(st=0,V("hint").style.opacity="1")}function Vt(){let t=($.ArrowRight||$.KeyD?1:0)-($.ArrowLeft||$.KeyA?1:0),o=($.ArrowUp||$.KeyW?1:0)-($.ArrowDown||$.KeyS?1:0);ke.invert&&(o=-o);let n=!!$.Space,i=!!($.ShiftLeft||$.ShiftRight),x=($.KeyE?1:0)-($.KeyQ?1:0);return G.on&&(G.lx&&(t=G.lx),G.ly&&(o=ke.pull?G.ly:-G.ly),(G.rt>.25||G.down[M.A])&&(n=!0),(G.lt>.25||G.down[M.B])&&(i=!0),!G.down[M.RB]&&!G.down[M.LB]&&(xo=!1),xo||(G.down[M.RB]?x=1:G.down[M.LB]&&(x=-1))),{roll:Fe(t,-1,1),pitch:Fe(o,-1,1),boost:n,brake:i,rollKey:x}}function Rt(){const t=Pe[0];if(!t)return{roll:0,pitch:0,auto:!0};const o=t.x-a.x,n=t.y-a.y,i=t.z-a.z;let x=Math.atan2(n,ce(o,i));for(const g of[150,300,500]){const O=Math.atan2(C(W(a.x+Math.sin(a.yaw)*g,a.z+Math.cos(a.yaw)*g))+60-a.y,g);O>x&&(x=O)}let E=0;for(const g of De){if(g.kind||g.gone)continue;const O=g.x-a.x,_=g.z-a.z,Y=O*Math.sin(a.yaw)+_*Math.cos(a.yaw);if(Y<0||Y>320)continue;const pe=O*Math.cos(a.yaw)-_*Math.sin(a.yaw);Math.abs(pe)<22&&Math.abs(g.y-a.y-Math.sin(a.pitch)*Y)<22&&(E+=(pe>0?-1:1)*(1-Y/320)*1.8)}return{roll:Fe(l(Math.atan2(o,i),a.yaw)*2.2+E,-1,1),pitch:Fe((x-a.pitch)*4,-1,1),auto:!0}}function ao(){if(a.safe>0)return!1;if(a.y-2.4<j(a.x,a.z)||a.y+a.f[1]*5-1.4<j(a.x+a.f[0]*5,a.z+a.f[2]*5))return!0;const t=a.r[0]*5.5,o=a.r[1]*5.5,n=a.r[2]*5.5;return a.y+o+3.2<C(W(a.x+t,a.z+n))||a.y-o+3.2<C(W(a.x-t,a.z-n))}function no(t){const o=Jt||{x:Ct.x,y:160,z:Ct.z,hd:Ct.yaw};a.x=o.x,a.y=Math.max(o.y,C(W(o.x,o.z))+60),a.z=o.z,Kt(o.hd,0,0),a.speed=118,a.safe=1.5,a.dead=0,a.cr=0,a.empty=!1,xe=!0,Dt=null,y(),Pe=[],De=[],Lo({x:a.x,y:a.y,z:a.z,hd:a.yaw}),t||f("Back in the air","Last gate")}function Eo(t){const o=Pe[0];if(!o)return;const n=(a.x-o.x)*o.n[0]+(a.y-o.y)*o.n[1]+(a.z-o.z)*o.n[2];if(o.s!==void 0&&o.s<0&&n>=0){const i=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,x=Math.sqrt(Math.max(i-n*n,0)),E=x<o.R-1;Pe.shift(),Lo(),E?(We.push({p:o.p,n:o.n,R:o.R,t:0}),Jt=o,t&&Do(o,x)):t&&(ut=0,f("Missed","Combo lost"),F.miss())}else o.s=n}function Do(t,o){ut++,uo++;const n=a.stunt?a.stunt.kind==="roll"?"Rolled through":"Stunt ring":a.u[1]<-.45?"Inverted":Math.abs(a.u[1])<.3?"Knife edge":"",i=Math.min(ut,8),x=o<t.R*.3,E=(100+(x?50:0)+(n?100:0))*i,g=Math.max(3.6,6.6-t.i*.05)+(x?1:0);pt+=E,Ge=Math.min(75,Ge+g),a.boost=Math.min(1,a.boost+.28),z=1,f("+"+E,n?n+" · ×"+i:x?"Bullseye · ×"+i:i>1?"Combo ×"+i:"+"+g.toFixed(1)+" s "+ge.light),Nt(x?.35:.15,x?.7:.5,x?130:90),F.gate(ut,x);const O=V("flash");O.style.transition="none",O.style.opacity=String(.55*dt[ke.flash]),O.offsetWidth,O.style.transition="opacity .5s",O.style.opacity="0"}const Wo=()=>Te(ge.night?12:6.5);function Ao(){L=ge.seed+17,a.x=Ct.x,a.z=Ct.z,a.y=ge.style==="canyon"?95:150,Kt(Ct.yaw,0,0),a.speed=118,a.dead=0,a.safe=0,a.cr=0,a.empty=!1,Jt=null,We=[],xe=!0,Dt=null,y(),Co()}function so(t){wt=(t+zt.length)%zt.length,ge=zt[wt],Ue.flight!==ge.id&&(Ue.flight=ge.id,Ue.write()),Qe.haze=ge.haze,Qe.cloudy=ge.cloudy,ge.start||(L=ge.seed,ge.start=ge.style==="canyon"&&ko()||Go()),Ct=ge.start,Ao(),Ke=Wo(),s.reset(),s.settleShadows(Ke,20),document.querySelectorAll("#flights .fl").forEach((o,n)=>o.classList.toggle("on",n===wt)),V("tag").textContent=ge.tag,V("lightLbl").textContent=ge.light+" left",V("overH").textContent=ge.over}function ro(){zt.forEach((t,o)=>{const n=V("fb"+o);n&&(n.textContent=_t[t.id]?"Best "+Math.round(_t[t.id]).toLocaleString():"")})}function Io(){I="title",ae=we=!1,F.pause(!1),Yt(),V("over").classList.add("hidden"),V("pause").classList.add("hidden"),V("hud").classList.add("hidden"),V("title").classList.remove("hidden"),ro(),so(wt),Wt()}function Fo(){F.init(),F.pause(!1),Nt(.3,.5,200),F.begin(),I="playing",ae=!1,G.lost=!1,w=0,Yt(),pt=0,ut=0,uo=0,Ge=45,a.boost=1,st=0,He=0,Ao(),V("title").classList.add("hidden"),V("over").classList.add("hidden"),V("pause").classList.add("hidden"),Le||V("hud").classList.remove("hidden"),V("hint").style.opacity="1",To=-9,V("mode").style.opacity=a.free?"1":"0",f("Chase the light","Fly through the rings")}const tt=()=>I==="playing"&&Ue.record(ge.id,pt);function jt(){pt=Math.floor(pt);const t=tt();I="gameover",He=0,Yt(),V("overScore").textContent=pt.toLocaleString(),V("overGates").textContent=uo,V("overBest").textContent=(_t[ge.id]||0).toLocaleString(),V("newbest").textContent=t?"New best":"",V("hud").classList.add("hidden"),Nt(.5,.2,500),F.over(),a.stunt=null,Dt=null}function io(){const t=tt();Fo(),t&&f("New best saved",_t[ge.id].toLocaleString())}function lo(){tt(),Io()}function It(){I==="playing"&&(ae=!ae,ae||(G.lost=!1),F.pause(ae),V("pause").classList.toggle("hidden",!ae),Yt(),r(),Wt())}const Yt=()=>document.body.classList.toggle("fly",I==="playing"&&!ae),Zt=["Off","Low","Full"],go=[["volume","Volume",t=>ke.muted?"Muted":t?"●".repeat(t)+"<s>"+"●".repeat(10-t)+"</s>":"Off"],["music","Music",t=>t?"On":"Off"],["shake","Camera shake",t=>Zt[t]],["flash","Flashes",t=>Zt[t]],["invert","Keyboard ↑",t=>t?"Dives":"Climbs"],["pull","Controller stick",t=>t?"Pull back to climb":"Push up to climb"],["rumble","Controller rumble",t=>t?"On":"Off"],["quality","Picture",t=>["Fast","Balanced","Sharp"][t]]];let Qt=0;function r(){V("set").innerHTML=go.map((t,o)=>'<div class="r'+(o===Qt?" on":"")+'" data-r="'+o+'"><span>'+t[1]+'</span><u data-d="-1">‹</u><b>'+t[2](ke[t[0]])+'</b><u data-d="1">›</u></div>').join("")+(Ue.ok?"":"<p>This browser is not letting the game save</p>")}function u(t){Qt=(Qt+t+go.length)%go.length,r(),F.click()}function m(t){v(go[Qt][0],t)}function v(t,o){t==="volume"&&ke.muted&&(ke.muted=!1,o=0),Ue.turn(t,o),b(),t==="quality"&&Lt(),r(),Wt(),F.click()}const b=()=>{F.options(ke),G.rumbles=ke.rumble};function p(t){I==="title"&&(we=t,t&&(F.init(),r()),V("pause").classList.toggle("hidden",!t),V("title").classList.toggle("hidden",t),Wt())}let c=0;function f(t,o){const n=V("call");if(n.innerHTML="",n.appendChild(document.createTextNode(t)),o){const i=document.createElement("small");i.textContent=o,n.appendChild(i)}n.classList.remove("show"),n.offsetWidth,n.classList.add("show"),c=me}function P(t){const o=Math.max(1,Math.ceil(t/Ye-.05)),n=t/o;for(let i=0;i<o;i++)H(n)}let w=0;function H(t){me+=t;const o=Vt();for(const n of We)n.t+=t;if(We=We.filter(n=>n.t<.7),Se=Math.max(0,Se-t*1.4),z=Math.max(0,z-t*3),Ve=Math.max(0,Ve-t*1.6),Ho(),I==="playing"){st+=t,st>14&&(V("hint").style.opacity="0"),a.dead>0?(a.dead-=t,Uo(t,!1),te(t),a.dead<=0&&no(!1)):(St(t,Qe.auto?Rt():o),Eo(!0),Uo(t,!0),ie(),a.boosting&&!Oo&&(Nt(.35,.3,160),F.boost()),Oo=a.boosting,wo=a.y-C(W(a.x,a.z))<48,wo&&(a.boost=Math.min(1,a.boost+t*.13),pt+=t*30*Math.max(1,Math.min(ut,8))),ao()&&(a.dead=1.1,Se=1,Ve=1,ut=0,Ge=Math.max(.01,Ge-6),Nt(1,1,550),F.crash(),ne(),f("Crashed","−6 s "+ge.light),Qe.count.crash++)),Ge-=t,Qe.god&&(Ge=45);const n=Ge<10?Math.ceil(Ge):0;n&&n!==w&&F.low(n<=3),w=n,Ge<=0&&(Ge=0,jt())}else{if(I==="gameover"&&(He+=t,He>1.4&&V("over").classList.contains("hidden")&&V("over").classList.remove("hidden")),a.dead>0&&no(!0),I==="title"&&!a.stunt&&me>Tt){Tt=me+6+Math.random()*7;const n=a.y-Math.max(C(W(a.x,a.z)),C(W(a.x+a.f[0]*300,a.z+a.f[2]*300)),C(W(a.x+a.f[0]*600,a.z+a.f[2]*600)));n>70&&Math.abs(a.roll)<.5&&Ht(n>260&&Math.random()<.3?"loop":"roll",Math.random()<.5?-1:1)}St(t,Rt()),Eo(!1),Uo(t,!1),ie(),ao()&&no(!0)}}const R={f:[0,0,1],u:[0,1,0]};function q(t){const o=a.f,n=a.stunt;xe&&(R.f=o.slice(),R.u=[0,1,0],a.cr=0);const i=fe([o[0],o[1]*.8,o[2]]),x=1-Math.exp(-t*5);R.f=fe([R.f[0]+(i[0]-R.f[0])*x,R.f[1]+(i[1]-R.f[1])*x,R.f[2]+(i[2]-R.f[2])*x]);const E=Ot=>{const Xt=eo(Ot,R.f);return[Ot[0]-R.f[0]*Xt,Ot[1]-R.f[1]*Xt,Ot[2]-R.f[2]*Xt]};let g=fe(E(R.u)),O=E([0,1,0]);const _=n&&n.kind!=="roll"&&n.phase===0?1:Fe(a.pull*1.6,0,1),Y=ce(O[0],O[1],O[2]);if(Y>.05){if(O=[O[0]/Y,O[1]/Y,O[2]/Y],eo(g,O)<-.85){const Xt=Ie(g,R.f),yo=a.rr<0?-.5:.5,bo=E(a.u);O=fe([bo[0]+Xt[0]*yo,bo[1]+Xt[1]*yo,bo[2]+Xt[2]*yo])}const Ot=Math.min(1,t*3.5*(1-_)*(1-R.f[1]*R.f[1]));g=fe([g[0]+(O[0]-g[0])*Ot,g[1]+(O[1]-g[1])*Ot,g[2]+(O[2]-g[2])*Ot])}R.u=g,a.cr+=(.34*Math.sin(a.roll)*(n||a.free?.3:1)-a.cr)*(1-Math.exp(-t*3.5));const pe=21+a.fovK*5,he=5.2,Ae=Ve*dt[ke.shake]*.6,Re=Math.sin(me*71)*Ae,re=Math.cos(me*83)*Ae,ot=1-Math.exp(-t*7);G.lookX+=((Pt?G.rx:0)-G.lookX)*ot,G.lookY+=((Pt?G.ry:0)-G.lookY)*ot;let at=R.f,ft=16;const ht=ce(G.lookX,G.lookY);if(ht>.003){const Ot=G.lookX*2.7,Xt=-G.lookY*.55,yo=fe(Ie(g,R.f)),bo=Math.cos(Ot),Ko=Math.sin(Ot),jo=Math.cos(Xt),Yo=Math.sin(Xt);at=fe([(R.f[0]*bo+yo[0]*Ko)*jo+g[0]*Yo,(R.f[1]*bo+yo[1]*Ko)*jo+g[1]*Yo,(R.f[2]*bo+yo[2]*Ko)*jo+g[2]*Yo]),ft=16*Math.max(0,1-ht*2.5)}const yt=[a.x-at[0]*pe+g[0]*he+Re,a.y-at[1]*pe+g[1]*he+re,a.z-at[2]*pe+g[2]*he],At=C(W(yt[0],yt[2]))+3.5;yt[1]<At&&(yt[1]=At);const mt=fe([a.x+o[0]*ft+g[0]*2.2-yt[0],a.y+o[1]*ft+g[1]*2.2-yt[1],a.z+o[2]*ft+g[2]*2.2-yt[2]]),Ft=fe(Ie(g,mt)),vt=Ie(mt,Ft),zo=Math.cos(a.cr),Po=Math.sin(a.cr);return{pos:yt,f:mt,r:[Ft[0]*zo-vt[0]*Po,Ft[1]*zo-vt[1]*Po,Ft[2]*zo-vt[2]*Po],u:[vt[0]*zo+Ft[0]*Po,vt[1]*zo+Ft[1]*Po,vt[2]*zo+Ft[2]*Po],tan:Math.tan(Te(27.5+6.5*a.fovK))}}const T=(t,o,n,i)=>({pts:[],life:t,grow:o,flat:n,kind:i,last:-1,on:!1,cur:null,out:new Float32Array(262*5)}),k={smoke:T(9,6.5,!1,0),tipL:T(.5,.55,!1,0),tipR:T(.5,.55,!1,0),wake:T(2.8,7,!0,1)},ee=[];for(let t=0;t<7;t++){const o=k["bit"+t]=T(1.6,13,!1,0);ee.push({tr:o,x:0,y:0,z:0,vx:0,vy:0,vz:0})}function ne(){const t=W(a.x,a.z)<0,o=Math.random()*Ut;ee.forEach((n,i)=>{const x=o+i/ee.length*Ut,E=26+Math.random()*26;n.x=a.x,n.y=Math.max(a.y,C(W(a.x,a.z))+1),n.z=a.z,n.tr.kind=t?1:0,n.vx=Math.cos(x)*E+a.f[0]*a.speed*.34,n.vz=Math.sin(x)*E+a.f[2]*a.speed*.34,n.vy=24+Math.random()*26})}const A=[0,0,0];function te(t){for(const o of ee)o.vy-=48*t,o.x+=o.vx*t,o.y+=o.vy*t,o.z+=o.vz*t,A[0]=o.x,A[1]=o.y,A[2]=o.z,X(o.tr,A,o.y>C(W(o.x,o.z))?.95*Fe(a.dead/.5,0,1):0,1.6,.04)}function y(){for(const t in k)k[t].pts.length=0,k[t].on=!1,k[t].cur=null}function X(t,o,n,i,x){if(n<=.01){t.on&&(t.pts.push([o[0],o[1],o[2],me,0,i]),t.on=!1,t.cur=null);return}t.on?me-t.last>=x&&(t.pts.push([o[0],o[1],o[2],me,n,i]),t.last=me):(t.pts.push([o[0],o[1],o[2],me,0,i]),t.on=!0,t.last=me),t.cur=[o[0],o[1],o[2],n,i]}function ie(){const t=a.f,o=a.u,n=a.r,i=a.dead<=0,x=(g,O,_)=>[a.x+n[0]*g+o[0]*O+t[0]*_,a.y+n[1]*g+o[1]*O+t[1]*_,a.z+n[2]*g+o[2]*O+t[2]*_];X(k.smoke,x(0,0,-5.4),i&&(a.stunt||a.free&&I==="playing")?.9:0,.8,.045);const E=i?Fe((a.g-.5)*1.1,0,1)*.5+Fe((Math.abs(a.rr)-1.6)*.3,0,.45)+a.fovK*.2:0;X(k.tipL,x(-5.55,.12,-2.7),E*.7,.22,0),X(k.tipR,x(5.55,.12,-2.7),E*.7,.22,0),X(k.wake,[a.x-t[0]*6,.3,a.z-t[2]*6],i&&a.y<26&&W(a.x,a.z)<-.6?(1-a.y/26)*.75:0,2.2,.035)}function K(){const t=[];for(const o in k){const n=k[o],i=n.out;let x=0;for(;n.pts.length&&me-n.pts[0][3]>n.life;)n.pts.shift();n.pts.length>260&&n.pts.splice(0,n.pts.length-260);for(const E of n.pts){const g=(me-E[3])/n.life,O=x++*5;i[O]=E[0],i[O+1]=E[1],i[O+2]=E[2],i[O+3]=E[4]*Math.pow(1-g,1.2),i[O+4]=E[5]+n.grow*Math.sqrt(g)}if(n.cur&&a.dead<=0){const E=n.cur,g=x++*5;i[g]=E[0],i[g+1]=E[1],i[g+2]=E[2],i[g+3]=E[3],i[g+4]=E[4]}x>1&&t.push({p:i,n:x,flat:n.flat,kind:n.kind})}return t}function be(){const t=me*.1+s.SUN_AZ+Math.PI+.5,o=30;return So([a.x+Math.sin(t)*o,a.y+6+3*Math.sin(me*.07),a.z+Math.cos(t)*o],[a.x,a.y+1.5,a.z],0,Math.tan(Te(25)))}function B(t){Me=Qe.freeCam||(I==="playing"?q(t):be());let o=I==="playing"?Mo(Ge):I==="gameover"?Te(e(-1.2,-8.5,Fe(He/14,0,1))):Wo();Qe.sunOverride!=null&&(o=Te(Qe.sunOverride));const n=o-Ke;Ke+=n*(1-Math.exp(-t*1.8));const i=[],x=ge.night?.6:1,E=[];I!=="gameover"&&Pe.slice(0,4).forEach((g,O)=>i.push({p:g.p,n:g.n,R:g.R,film:O===0,color:(O===0?[34,120,106]:[5.2-O*1.1,14-O*3.1,17-O*3.7]).map(_=>_*x)}));for(const g of We){const O=(1-g.t/.7)**2,_=g.col||[42,36,22];i.push({p:g.p,n:g.n,R:g.R*(1+g.t*(g.col?4:1.6)),film:!1,color:[_[0]*O,_[1]*O,_[2]*O]})}if(I!=="gameover")for(const g of De)E.push({p:[g.x,g.y,g.z],r:g.r,kind:g.kind,ph:g.ph,a:Math.max(g.a,0)*(g.gone?1.6:1)});s.render({cam:Me,sunEl:Ke,time:me,dt:t,haze:Qe.haze,cloudy:Qe.cloudy,plane:a.dead>0?null:{pos:[a.x,a.y,a.z],r:a.r,u:a.u,f:a.f,boost:a.fovK},trails:K(),gates:i,orbs:E,night:ge.night,stars:Math.max(ge.night,Fe((Te(-1.5)-Ke)/Te(5),0,1)),blur:.3*a.fovK+Se*.4*dt[ke.flash],exposure:1+z*.16*dt[ke.flash],fade:Se*.75*dt[ke.flash],tint:[1,.62,.3],shadowIters:Math.abs(n)>.004?2:1,cut:xe}),xe=!1}let U=0;function h(t){if(I!=="playing")return;if(U+=t,U>.08&&(U=0,V("scoreV").textContent=Math.floor(pt).toLocaleString(),V("combo").textContent=ut>1?"×"+Math.min(ut,8)+" COMBO":"",V("lightV").textContent=Ge.toFixed(1),V("lightFill").style.width=(Fe(Ge/75,0,1)*100).toFixed(1)+"%",V("light").classList.toggle("low",Ge<10),V("spd").textContent=Math.round(a.speed*3.6),V("alt").textContent=Math.round(a.y-C(W(a.x,a.z))),V("boostFill").style.width=(a.boost*100).toFixed(0)+"%",V("skim").style.opacity=wo&&a.dead<=0?"1":"0",V("snd").style.opacity=F.blocked()?"1":"0",ze)){const Re=s.info(),re=s.stats;V("dbg").textContent=Oe.toFixed(0)+` fps
`+Re.iw+"×"+Re.ih+" → "+Re.ow+"×"+Re.oh+`
scale `+Re.scale.toFixed(2)+`
land blocks `+re.tDrawn+" of "+re.tAll+`
  sea `+re.tWater+" · off-screen "+re.tFrustum+" · hidden "+re.tHidden+`
scenery cells `+re.cDrawn+" of "+re.cAll+`
  off-screen `+re.cFrustum+" · hidden "+re.cHidden+`
trees `+re.trees+" · rocks "+re.rocks+`
instanced triangles `+Math.round(re.tris/1e3)+`k in 6 draws
tree shadows `+re.shTrees}const o=Pe[0],n=V("marker");if(!o||!Me||a.dead>0){n.style.opacity="0";return}const i=[o.x-Me.pos[0],o.y-Me.pos[1],o.z-Me.pos[2]],x=i[0]*Me.f[0]+i[1]*Me.f[1]+i[2]*Me.f[2],E=i[0]*Me.r[0]+i[1]*Me.r[1]+i[2]*Me.r[2],g=i[0]*Me.u[0]+i[1]*Me.u[1]+i[2]*Me.u[2],O=window.innerWidth,_=window.innerHeight,Y=O/_,pe=E/(x*Y*Me.tan),he=g/(x*Me.tan),Ae=ce(i[0],i[1],i[2]);if(n.style.opacity="1",x>0&&Math.abs(pe)<.9&&Math.abs(he)<.84)n.classList.remove("off"),n.style.transform="translate("+((pe*.5+.5)*O).toFixed(1)+"px,"+((.5-he*.5)*_).toFixed(1)+"px)",n.firstElementChild.style.opacity="0",V("markerD").textContent=Ae<260?"":Math.round(Ae)+" M",V("markerD").style.top=(o.R/(x*Me.tan)*_*.5+10).toFixed(0)+"px";else{const Re=Math.atan2(E,g),re=Fe(Math.sin(Re)*.62*(_/O)*1.4,-.46,.46),ot=Fe(Math.cos(Re)*.4,-.4,.4);n.classList.add("off"),n.style.transform="translate("+((.5+re)*O).toFixed(1)+"px,"+((.5-ot)*_).toFixed(1)+"px)",n.children[1].style.transform="rotate("+Re.toFixed(3)+"rad)"}}let J=0,Z=0;const N={max:.8,mul:1.5};function le(t){if(bt++,Gt+=t,Gt>.5&&(Oe=bt/Gt,bt=0,Gt=0),t>.12||ae||document.hidden||Qe.noPerf)return;ye=ye*.94+t*.06;const o=J?J*1.15:1/50,n=J?J*1.05:1/57,i=.45;ye>o?(nt+=t,Xe=0):ye<n?(Xe+=t,nt=0):(nt=0,Xe=0);const x=s.getScale();nt>.8&&x>i+.005?(Z||(Z=ye),s.setScale(Math.max(i,x*(ye>o*1.4?.8:.9))),nt=0,Xe=0,ct=Math.min(ct*1.6,60),ye=o*.92):nt>2.5&&x<=i+.005?s.getOutMul()>1?(s.setOutMul(1),et=Math.min(et,.6),nt=0,ye=o*.92):!J&&Z&&ye>Z*.9?(J=ye,Z=0,et=N.max,s.setOutMul(N.mul),s.setScale(Math.min(N.max,.7)),nt=0,Xe=0):nt=0:Xe>ct&&x<et&&(s.setScale(Math.min(et,x*1.08)),Xe=0,Z=0)}const oe=()=>F.tick(Fe((a.speed-60)/150,0,1),a.fovK,I==="playing"&&a.dead<=0?1:.3);let ue=0,se=0,de=!1;const S=()=>{ue=performance.now()},Q=()=>G.poll(I!=="playing"||ae);let ve=0,Ee=0,Ce=0,qe=0;function $e(t){const o=innerWidth,n=innerHeight,i=devicePixelRatio;o!==ve||n!==Ee||i!==Ce?(ve&&(qe=t),ve=o,Ee=n,Ce=i):qe&&t-qe>120&&(qe=0,s.resize())}let rt=0;function Be(t){if(requestAnimationFrame(Be),!s.isReady()||rt>5){Ne=t;return}try{it(t),rt=0}catch{if(s.gl.isContextLost())return;++rt>5&&(I==="playing"&&!ae&&It(),tt(),je("Something went wrong. Reload the page to fly on. Your best scores are safe.",!0))}}function it(t){if(se++,Q(),de=!Qe.noRest&&(ae||I!=="playing"&&t-ue>45e3),de&&se%(ae?6:3))return;$e(t);let o=(t-Ne)/1e3;Ne=t,o>0||(o=1/60),de||le(o),o=Math.min(o,.1),!ae&&!Qe.freeze&&P(o),B(ae||Qe.freeze?1e-4:o),h(o),oe()}function je(t,o){V("load").classList.remove("hidden"),V("loadMsg").textContent=t,V("loadMsg").style.color=o?"#ff8a6a":""}s.onLost=()=>{I==="playing"&&!ae&&It(),je("The graphics were interrupted. Rebuilding the world")},s.onRestored=async()=>{try{await s.init(V("gl"),Et)}catch(t){!t.stale&&!s.gl.isContextLost()&&je(t.message,!0);return}if(I==="loading"){Vo();return}Lt(),s.reset(),s.settleShadows(Ke,20),xe=!0,rt=0,V("load").classList.add("hidden")};const Et=(t,o)=>{V("loadFill").style.width=(t*100).toFixed(0)+"%",V("loadMsg").textContent=o};function Lt(){const t=ke.quality;N.max=et=[.6,.8,1][t],N.mul=[1,1.5,2][t],J=Z=0,ct=t?3:ct,s.opts.treeRange=[800,1500,2200][t],s.setOutMul(N.mul),t||s.setScale(Math.min(s.getScale(),.6))}const Bt=()=>{for(const t in $)$[t]=!1};addEventListener("keydown",t=>{if(t.metaKey||t.ctrlKey||t.altKey){Bt();return}S();const o=t.code,n=I==="playing"&&!ae,i=I==="gameover"&&He>1.5;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(o)&&t.preventDefault(),!(I==="loading"||!s.isReady()||t.repeat)){if($[o]=!0,F.wake(),Pt&&(Pt=!1,Mt()),we||ae){if(o==="ArrowUp"||o==="ArrowDown"){u(o==="ArrowUp"?-1:1);return}if(o==="ArrowLeft"||o==="ArrowRight"){m(o==="ArrowLeft"?-1:1);return}}we&&(o==="Escape"||o==="Enter"||o==="Space"||o==="KeyO")?p(!1):o==="Space"||o==="Enter"?(I==="title"||i)&&Fo():I==="title"&&!we&&(o==="ArrowLeft"||o==="KeyA")?so(wt-1):I==="title"&&!we&&(o==="ArrowRight"||o==="KeyD")?so(wt+1):I==="title"&&o==="KeyO"?p(!0):I==="gameover"&&o==="Escape"?i&&Io():ae&&o==="KeyQ"?lo():n&&(o==="KeyQ"||o==="KeyE")?Ht("roll",o==="KeyE"?1:-1):n&&o==="KeyZ"?Ht("loop"):n&&o==="KeyC"?Ht("turn",$.ArrowLeft||$.KeyA?-1:1):n&&o==="KeyX"?to():o==="KeyP"||o==="Escape"?It():o==="KeyM"?(ke.muted=!ke.muted,Ue.write(),b(),r(),f(ke.muted?"Sound off":"Sound on")):o==="KeyI"?(v("invert",1),f(ke.invert?"Pitch inverted":"Pitch normal")):o==="KeyH"?(Le=!Le,V("hud").classList.toggle("hidden",Le||I!=="playing")):o==="KeyR"&&I==="playing"?io():o==="KeyF"?oo():(o==="Digit1"||o==="Digit2"||o==="Digit3")&&(ke.quality=+o[5]-1,Ue.write(),Lt(),r(),f("Quality",["Fast","Balanced","Sharp"][ke.quality]))}}),addEventListener("keyup",t=>{t.key==="Meta"?Bt():$[t.code]=!1});const gt=()=>{Bt(),I==="playing"&&!ae&&It()};addEventListener("blur",gt),document.addEventListener("visibilitychange",()=>{document.hidden?(gt(),F.sleep()):F.wake()}),addEventListener("pagehide",()=>{tt()}),addEventListener("pointermove",S),addEventListener("gamepadconnected",S),addEventListener("gamepaddisconnected",S),addEventListener("pointerdown",t=>{if(S(),I==="loading"||!s.isReady())return;F.wake();const o=i=>t.target&&t.target.closest?t.target.closest(i):null;if(we||ae){const i=o(".r"),x=o("u");i?(Qt=+i.dataset.r,x?m(+x.dataset.d):r()):o("#press2")&&(we?p(!1):It());return}const n=o(".fl");if(n&&I==="title"&&+n.dataset.i!==wt){so(+n.dataset.i);return}(I==="title"||I==="gameover"&&He>1.5)&&Fo()}),(async function(){Ue.load(),b(),Lt();try{await s.init(V("gl"),Et)}catch(o){if(o.stale||s.gl&&s.gl.isContextLost())return;je(o.message,!0);return}Vo()})();function Vo(){const t=Math.max(0,zt.findIndex(o=>o.id===Ue.flight));V("flights").innerHTML=zt.map((o,n)=>'<div class="fl" data-i="'+n+'"><b>'+o.name+"</b><span>"+o.info+'</span><i id="fb'+n+'"></i></div>').join(""),ro(),Wt(),s.setScale(Math.min(.7,N.max)),ct=5,so(t),I="title",V("load").classList.add("hidden"),V("title").classList.remove("hidden"),Ne=performance.now(),S(),requestAnimationFrame(Be)}})();})();
