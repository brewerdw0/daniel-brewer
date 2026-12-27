/* A busy day in the park: picnics, frisbee, dogs, sunbathers, swimmers, people on the trails, bikes, and paddlers on the water.
   Where they gather follows the map (lawn, pool, trails, courts, playground, lake, creek). They are ordinary visitors: nobody here
   carries a camera or wears the photographer's shirt, so they never count as lookalikes. */
import * as THREE from "three";
import { F, world, rng, pip, lerp, LAKE_Y, POOL_Y, POOL_LAWN, LM } from "./data.js";
import { mat, U } from "./common.js"; import { ITEMS } from "./items.js";
import { DAY, treeUp } from "./clock.js";
import { randomPerson, P, FLAG, LOOKS, bit } from "./people.js";
const PI = Math.PI;
/* ---------- things they bring ---------- */
export class Bag { constructor() { this.p = []; this.n = []; this.c = []; this.i = []; this.t = []; this.layer = -1; this.uv = null; this.how = 0; }
  /* the surface for what is added next: a square of items.webp, how a point finds its place on it, how it takes color. No arguments: plain color again */
  tx(layer = -1, uv = null, how = 0) { this.layer = layer; this.uv = uv; this.how = how; return this; }
  map(uv) { this.uv = uv; return this; }
  add(g, col, part = 0) { const b = this.p.length / 3, P2 = g.attributes.position, N = g.attributes.normal; for (let i = 0; i < P2.count; i++) { this.p.push(P2.getX(i), P2.getY(i), P2.getZ(i)); this.n.push(N.getX(i), N.getY(i), N.getZ(i)); this.c.push(...(col || [-1, 0, 0]), part); const q = this.uv && this.uv(P2.getX(i), P2.getY(i), P2.getZ(i), N.getX(i), N.getY(i), N.getZ(i)); this.t.push(q ? q[0] : 0, q ? q[1] : 0, this.layer, this.how); } const I = g.index; for (let i = 0; i < I.count; i++) this.i.push(b + I.getX(i)); return this; }
  box(x, y, z, a, b, c, col, part, rx = 0, rz = 0) { return this.add(new THREE.BoxGeometry(a, b, c).rotateX(rx).rotateZ(rz).translate(x, y, z), col, part); }
  /* a tapering tube along a path in the yz plane: [y, z, half width, half thickness, x offset] */
  path(x, pts, seg, col, part) { if (this.sub > 1) { /* round the tube: more rings along it, more sides around it */ const o = [], S = this.sub, n = pts.length; for (let i = 0; i < n - 1; i++) { const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], d = pts[Math.min(n - 1, i + 2)]; for (let k = 0; k < S; k++) { const t = k / S; o.push([0, 1, 2, 3, 4].map(j => { const A = a[j] || 0, B = b[j] || 0, C = c[j] || 0, D = d[j] || 0, q = .5 * (2 * B + (C - A) * t + (2 * A - 5 * B + 4 * C - D) * t * t + (3 * B - A - 3 * C + D) * t * t * t); return j === 2 || j === 3 ? Math.max(.002, q) : q; })); } } o.push(pts[n - 1].slice()); pts = o; seg = Math.round(seg * 1.6); }
    const v = [], ix = [], N = pts.length; pts.forEach((p, i) => { const a = pts[Math.max(0, i - 1)], c = pts[Math.min(N - 1, i + 1)], ty = c[0] - a[0], tz = c[1] - a[1], l = Math.hypot(ty, tz) || 1; for (let s = 0; s < seg; s++) { const q = s / seg * 2 * PI; v.push(x + (p[4] || 0) + Math.cos(q) * p[2], p[0] + Math.sin(q) * p[3] * tz / l, p[1] - Math.sin(q) * p[3] * ty / l); } }); for (let i = 0; i < N - 1; i++) for (let s = 0; s < seg; s++) { const a = i * seg + s, d = i * seg + (s + 1) % seg; ix.push(a, d, a + seg, d, d + seg, a + seg); } for (const e of [0, N - 1]) for (let s = 1; s < seg - 1; s++) ix.push(e * seg, e * seg + s, e * seg + s + 1); const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3)); g.setIndex(ix); g.computeVertexNormals(); return this.add(g, col, part); }
  ell(x, y, z, a, b, c, col, part, n = 14, m = 9) { return this.add(new THREE.SphereGeometry(1, n, m).scale(a, b, c).translate(x, y, z), col, part); }
  bar(a, b, r, col, part, s = 5) { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), g = new THREE.CylinderGeometry(r, r, d.length(), s, 1); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())).translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); return this.add(g, col, part); } }
/* front is +z; a color of null takes the owner's color. part: 1 to 4 legs, 5 tail, 6 head */
const DARK = [.03, .03, .035], STEEL = [.3, .31, .32];
export const MODELS = {
  bike() { const b = new Bag(); for (const z of [-.52, .53]) { b.add(new THREE.TorusGeometry(.33, .018, 5, 18).rotateY(PI / 2).translate(0, .35, z), DARK); for (let k = 0; k < 3; k++) { const a = k * PI / 3; b.bar([0, .35 - Math.sin(a) * .32, z - Math.cos(a) * .32], [0, .35 + Math.sin(a) * .32, z + Math.cos(a) * .32], .004, STEEL, 0, 3); } } const T = [[[0, .35, -.52], [0, .33, -.05]], [[0, .33, -.05], [0, .86, -.20]], [[0, .33, -.05], [0, .80, .34]], [[0, .78, -.18], [0, .82, .33]], [[0, .35, -.52], [0, .80, -.18]], [[0, .92, .32], [0, .35, .53]]]; T.forEach(([p, q]) => b.bar(p, q, .019, null)); b.bar([-.23, .98, .38], [.23, .98, .38], .014, DARK).bar([0, .90, .33], [0, .98, .38], .016, STEEL).box(0, .89, -.21, .13, .05, .24, DARK).bar([-.09, .30, -.05], [.09, .30, -.05], .02, STEEL); return b; },
  kayak() { const b = new Bag(), g = new THREE.SphereGeometry(1, 14, 8), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const z = p.getZ(i), y = p.getY(i); p.setXYZ(i, p.getX(i) * .37, y > 0 ? y * .17 + Math.pow(Math.abs(z), 4) * .10 : y * .16, z * 1.62); } g.computeVertexNormals(); b.add(g.translate(0, .10, 0), null).ell(0, .24, -.06, .23, .05, .46, DARK); b.box(0, .36, -.44, .36, .30, .05, DARK, 0, -.2); return b; },
  sup() { const b = new Bag(), g = new THREE.SphereGeometry(1, 16, 6), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const z = p.getZ(i); p.setXYZ(i, p.getX(i) * .40, p.getY(i) * .055 + Math.max(0, z - .6) * .25, z * 1.6); } g.computeVertexNormals(); return b.add(g.translate(0, .05, 0), null).box(0, .105, -.05, .5, .012, 1.0, [.16, .17, .18]); },
  /* a sturdy, friendly dog: big head, drop ears, thick legs, a bandana. part: 1 to 4 legs, 5 tail, 6 head, 7 ears, 8 tongue */
  dog() { const b = new Bag(); b.sub = 3; const L = (part, x, pts, seg = 10, col = null) => b.path(x, pts, seg, col, part), PINK = [.62, .16, .20], RED = [-2, 0, 0];
    L(0, 0, [[.490, -.325, .034, .044], [.482, -.295, .100, .104], [.468, -.215, .138, .142], [.460, -.100, .134, .140], [.450, 0, .138, .152], [.445, .100, .146, .172], [.452, .190, .144, .172], [.482, .252, .112, .136], [.520, .300, .066, .084]], 16);
    L(6, 0, [[.500, .215, .096, .112], [.560, .270, .087, .100], [.630, .315, .077, .086], [.700, .355, .066, .072]], 12); L(6, 0, [[.715, .312, .030, .030], [.735, .342, .086, .080], [.750, .400, .099, .092], [.743, .450, .089, .080], [.716, .487, .061, .058], [.702, .530, .051, .044], [.698, .575, .045, .038], [.698, .604, .020, .017]], 14);
    L(6, 0, [[.664, .455, .040, .014], [.654, .525, .037, .013], [.652, .580, .024, .010]], 8); b.box(0, .667, .525, .052, .010, .105, DARK, 6).ell(0, .714, .603, .025, .019, .019, DARK, 6, 8, 6); L(8, 0, [[.664, .560, .018, .005], [.650, .606, .021, .005], [.618, .630, .018, .005], [.596, .634, .008, .004]], 7, PINK);
    for (const s of [-1, 1]) { L(7, s * .088, [[.800, .372, .012, .020], [.778, .384, .028, .046, s * .020], [.722, .392, .034, .052, s * .040], [.662, .397, .029, .044, s * .047], [.622, .399, .012, .020, s * .044]], 8);
      b.ell(s * .057, .765, .466, .021, .025, .016, DARK, 6, 9, 7).ell(s * .063, .775, .481, .0066, .0066, .005, [.9, .9, .86], 6, 5, 4);
      const f = s > 0 ? 2 : 1, h = s > 0 ? 4 : 3; L(f, s * .080, [[.520, .180, .020, .030], [.470, .182, .046, .064], [.400, .187, .046, .054], [.310, .194, .040, .044], [.225, .197, .035, .038], [.110, .200, .031, .033], [.040, .204, .034, .038]], 9); b.ell(s * .080, .026, .232, .046, .028, .062, null, f, 9, 6);
      L(h, s * .082, [[.530, -.190, .020, .040], [.480, -.193, .048, .088], [.410, -.198, .052, .086], [.325, -.192, .045, .060], [.245, -.222, .035, .042], [.190, -.252, .030, .033], [.105, -.244, .028, .030], [.040, -.238, .032, .036]], 9); b.ell(s * .082, .026, -.212, .044, .028, .062, null, h, 9, 6); }
    L(5, 0, [[.528, -.285, .028, .028], [.570, -.345, .033, .037], [.640, -.412, .031, .039], [.722, -.447, .024, .032], [.782, -.442, .006, .010]], 8);
    b.add(new THREE.TorusGeometry(.086, .012, 6, 18).scale(1, 1.22, 1).rotateX(.95).translate(0, .602, .300), RED, 6); { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute([-.105, .600, .322, .105, .600, .322, 0, .430, .365], 3)); g.setIndex([0, 2, 1]); g.computeVertexNormals(); b.add(g, RED, 6); } return b; },
  blanket() { const b = new Bag(); b.box(0, .02, 0, 2.1, .035, 1.7, null); for (const [x, z] of [[-.6, .4], [.5, -.45]]) b.box(x, .045, z, .42, .02, .34, [.55, .52, .44]); return b; },
  towel() { return new Bag().box(0, .02, 0, .82, .03, 1.9, null).box(0, .038, -.72, .70, .02, .16, [.6, .57, .5]); },
  cooler() { return new Bag().box(0, .19, 0, .58, .36, .36, null).box(0, .405, 0, .62, .07, .40, [.66, .65, .62]).bar([-.31, .30, -.12], [-.31, .30, .12], .014, STEEL); },
  disc() { return new Bag().add(new THREE.CylinderGeometry(.135, .150, .028, 14), null); },
};
const VS = `attribute vec4 aC;attribute vec4 iA;attribute vec4 iC;varying vec3 vW,vN,vC,vL;varying float vA;void rx(inout vec3 p,inout vec3 n,vec3 o,float a){float c=cos(a),s=sin(a);mat3 m=mat3(1.,0.,0.,0.,c,s,0.,-s,c);p=m*(p-o)+o;n=m*n;}
void main(){vec3 p=position,n=normal;float part=aC.w,ph=iC.w;
#ifdef DOG
 float run=smoothstep(.0,.6,iA2.x),sit=iA2.y,sn=iA2.z,lean=iA3.x,air=iA3.y;float bid=floor(mod(iA3.w,16.)+.5),legK=1.,bodyK=1.,earUp=0.,furK=1.,snK=1.,snW=1.,hdK=1.,tlA=0.,tlS=1.;if(bid==1.){legK=.55;bodyK=1.08;earUp=1.;snK=.88;hdK=1.06;tlS=.35;}else if(bid==2.){legK=.50;bodyK=1.26;furK=.5;snK=1.28;snW=.8;tlA=-.75;}else if(bid==3.){legK=1.05;earUp=1.;furK=1.7;snK=1.05;tlA=.95;tlS=1.1;}else if(bid==4.){furK=.4;snK=1.12;tlA=-.5;}else if(bid==5.){furK=1.9;snK=1.2;snW=.8;tlA=-.6;tlS=1.15;}else if(bid==6.){earUp=1.;furK=1.2;legK=1.05;snK=1.26;snW=.9;tlA=-.95;tlS=1.15;}else if(bid==7.){furK=2.8;snK=.92;hdK=1.08;tlA=.5;}else if(bid==8.){earUp=1.35;furK=.4;legK=.9;snK=.58;snW=.85;hdK=1.2;tlA=.8;tlS=.8;}else if(bid==9.){legK=1.16;furK=.3;snK=1.18;snW=1.18;hdK=1.05;tlA=-.85;tlS=1.1;}if(earUp>.5&&part>6.5&&part<7.5){p.y=.770+(.80-p.y)*.85*earUp;p.x*=.80;p.z-=.035;}if(part>5.5){/* muzzle length and width, head size */if(p.z>.46){p.z=.46+(p.z-.46)*snK;p.x*=mix(1.,snW,sat((p.z-.46)*12.));}float hw=smoothstep(.62,.72,p.y);p=mix(p,vec3(0.,.74,.40)+(p-vec3(0.,.74,.40))*hdK,hw);}if(part>4.5&&part<5.5){/* tail: carried high, low, long or a nub */vec3 tb=vec3(0.,.53,-.29);p=tb+(p-tb)*tlS;rx(p,n,tb,tlA);}if(part>.5&&part<4.5){float k=(part<1.5||part>3.5)?0.:PI;float a=sin(ph+k)*.62*run;bool back=part>2.5;a=mix(a,back?.95:-1.05,air);if(back)a-=sit*1.2;rx(p,n,vec3(0.,.43,back?-.21:.19),a*(p.y<.44?1.:0.));if(back){p.y-=sit*.215;p.z+=sit*.04;}}
 if(part>4.5&&part<5.5){float w=sin(uTime*(9.+run*5.)+ph)*(.55);p.x+=w*(-p.z-.28)*1.0;} if(part>6.5&&part<7.5){/* ears lift and flap */float w=sat((.80-p.y)/.17),fl=run*(.5+.5*sin(ph*2.+.8))+air*1.3+.06*sin(uTime*1.7+ph);p.x+=sign(p.x)*w*w*(.010+.075*fl);p.y+=w*w*.075*fl;} if(part>7.5){/* tongue: out when running hard */float t=smoothstep(.45,.8,iA2.x);p=mix(vec3(0.,.664,.56),p,t);p.x+=sin(ph*2.)*.012*t*sat((p.z-.57)*18.);} if(part>5.5){rx(p,n,vec3(0.,.52,.28),sn*1.15+.05*sin(ph)*run-air*.18);p.y-=sn*.06;}
 p.y+=abs(sin(ph))*.045*run;if(part<.5||part>4.5){rx(p,n,vec3(0.,.42,.19),-sit*.62);} p.z*=bodyK;p.y=p.y<.44?p.y*legK:p.y-.44*(1.-legK); {/* squash on landing, stretch on take-off */float q=iA3.z;p.y*=1.-q;p.xz*=1.+q*.55;} p*=iA2.w;{float c=cos(lean),s=sin(lean);mat2 M=mat2(c,s,-s,c);p.xy=M*p.xy;n.xy=M*n.xy;}
#endif
#ifdef BIRD
 if(part>.5&&part<2.5){float o=abs(p.x);if(ph>.01){p.y+=o*sin(ph)*.8;p.x*=1.12;p.z*=1.25;}else{p.x*=.30;p.y-=.03;p.z-=.03;}}p*=1.5;
#endif
#ifdef LOOT
 p*=ph>.5?.62:.74+2.3*sat((distance(iA.xyz,uEye)-9.)/50.);
#endif
#ifdef SHELL
 /* fur: the coat drawn again and again, each layer a little farther out and a little thinner */
 {float len=.015*furK*iA2.w*(1.-.55*smoothstep(.30,.05,position.y))*((part>5.5&&part<6.5)?mix(.5,.08,smoothstep(.36,.44,position.z)):1.)*(part>4.5&&part<5.5?1.5:1.);p+=n*uSh*len;p.y-=uSh*uSh*len*.45;p.z-=uSh*uSh*len*.5*smoothstep(.0,.6,iA2.x);}
#endif
 float c=cos(iA.w),s=sin(iA.w);mat2 R=mat2(c,-s,s,c);p.xz=R*p.xz;n.xz=R*n.xz;vW=p+iA.xyz;vN=n;
#ifdef DRAPE
 {/* cloth lies on the slope under it, not level over it */float g0=hAt(iA.xz),e=.25,gx=hAt(vW.xz+vec2(e,0.))-hAt(vW.xz-vec2(e,0.)),gz=hAt(vW.xz+vec2(0.,e))-hAt(vW.xz-vec2(0.,e));if(abs(g0-iA.y)<.3){vW.y+=hAt(vW.xz)-g0;vN=normalize(vN-vec3(gx,0.,gz)*(.5/e)*vN.y);}}
#endif
vL=vec3(position.yz,(aC.x<0.&&aC.x>-1.5)?1.:0.);
#ifdef DOG
 vX=position.x;vB=bid;
#endif
vC=aC.x<0.?iC.rgb:aC.rgb;
#ifdef TEX
 vT=aT;{float m=floor(aT.w),k;
#ifdef DRAPE
 k=fract(iA.x*.731+iA.z*.377);
#else
 k=fract(dot(iC.rgb,vec3(3.1,34.6,11.7)));
#endif
 if(m>1.5&&m<2.5)vT.z+=floor(k*3.999);else if(m>2.5)vT.z+=floor(k*1.999);}
#endif
vA=sat(.55+position.y*.6);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
#ifdef DOG
 if(aC.x<-1.5){float bi=floor(iA3.w/16.+.01);vC=bi<.5?vec3(.55,.05,.04):bi<1.5?vec3(.04,.14,.50):bi<2.5?vec3(.05,.32,.10):bi<3.5?vec3(.62,.42,.03):bi<4.5?vec3(.60,.10,.30):vec3(.03,.03,.035);if(bi>5.5)gl_Position=vec4(2.,2.,2.,1.);}
#endif
#ifdef SHELL
 if(aC.x>=0.||aC.x<-1.5||distance(iA.xyz,uEye)>26.)gl_Position=vec4(2.,2.,2.,1.);
#endif
}`;
const FS = `varying vec3 vW,vN,vC,vL;varying float vA;void main(){
#ifdef SHADOW
gl_FragColor=vec4(1.);
#else
if(vW.y<uClipY)discard;vec3 n=normalize(vN);vec3 I=normalize(vW-cameraPosition);if(dot(n,I)>0.)n=-n;vec3 a=vC;float gl=0.;
#ifdef TEX
{/* the real surface: its color, and small relief read from its light and dark */vec3 t=texture(tItem,vec3(vT.xy,floor(max(vT.z,0.)+.5))).rgb;float hh=dot(t,vec3(.333)),m=floor(vT.w);gl=fract(vT.w);vec3 dx=dFdx(vW),dy=dFdy(vW),r1=cross(dy,n),r2=cross(n,dx);float det=dot(dx,r1),hx=dFdx(hh),hy=dFdy(hh),nr=1.-smoothstep(4.,16.,distance(vW,cameraPosition));
if(vT.z>-.5){float wh=min(t.r,min(t.g,t.b))/max(max(t.r,max(t.g,t.b)),.01);a=m>.5&&m<1.5?mix(vC*hh*2.6,t*.8,smoothstep(.45,.8,wh)):t*vC*.88;vec3 b=abs(det)*n-sign(det)*(hx*r1+hy*r2)*.006*nr*(m>1.5?.5:1.);if(dot(b,b)>0.)n=normalize(b);}}
#endif
#ifdef SHELL
 {vec2 fu=vec2(vL.y+vX*.37,vL.x+vX*.71)*9.;float st=texture(tNoise,fu).r*.55+texture(tNoise,fu*2.7+.4).g*.45;if(st<.26+uSh*.46)discard;a*=.70+.42*uSh;}
#endif
#ifdef DOG
if(vL.z>.5){{/* markings by breed */float pb=floor(vB+.5),py=vL.x,pz=vL.y;vec3 wh=vec3(.60,.58,.54),bk=vec3(.035,.03,.03);if(pb==4.){float sp=smoothstep(.66,.70,texture(tNoise,vec2(pz+vX*.8,py)*2.6).r)+smoothstep(.70,.74,texture(tNoise,vec2(pz*1.3-vX,py+.3)*4.3).g);a=mix(wh,a,sat(sp));}else if(pb==1.||pb==5.){float w=smoothstep(.20,.12,py)+smoothstep(.12,.22,pz)*smoothstep(.56,.44,py)+smoothstep(.040,.018,abs(vX))*smoothstep(.40,.47,pz)+smoothstep(.70,.76,py)*step(pz,-.3);a=mix(a,wh,sat(w));}else if(pb==3.){float w=smoothstep(.50,.40,py)+smoothstep(.44,.50,pz)*smoothstep(.79,.72,py)+smoothstep(.030,.012,abs(vX))*smoothstep(.40,.46,pz);a=mix(a,wh,sat(w));}else if(pb==6.){float sd=smoothstep(.42,.50,py)*smoothstep(.26,.12,pz)+smoothstep(.50,.56,pz)*smoothstep(.72,.64,py)*.8;a=mix(a,bk,sat(sd)*.9);}}/* coat: strands, a paler chest and muzzle, darker ears and back */float f=texture(tNoise,vL.yx*vec2(1.6,4.5)).b*.55+texture(tNoise,vL.yx*vec2(.9,2.6)).g*.9;a*=.36+.92*f;a*=.90+.22*texture(tNoise,vL.yx*vec2(7.,19.)).r;a=mix(a,min(a*1.7+.02,vec3(.62)),smoothstep(.44,.36,vL.x)*.45+smoothstep(.50,.56,vL.y)*.35);a*=1.-.22*smoothstep(.50,.58,vL.x)*step(vL.y,.24);n=normalize(n+(f-.7)*vec3(.35,.2,.35));}
#endif
float k,sv=liveShadow(vW+n*.03+uSun*.03,gl_FragCoord.xy,k);sv=mix(bakedSun(vW),sv,k);vec3 c=a*(uSunCol*sat(dot(n,uSun)*.9+.1)*sv+ambient(n,skyOcc(vW)*vA));vec3 H=normalize(uSun-I);c+=uSunCol*pow(max(dot(n,H),0.),50.)*.12*sv;if(gl>0.){float F=.04+.96*pow(1.-max(dot(n,-I),0.),5.);vec3 rr=reflect(I,n);rr.y=abs(rr.y);c+=gl*(uSunCol*pow(max(dot(n,H),0.),160.)*.55*sv+skyGrad(rr)*F*.8*skyOcc(vW));}
{/* edge light: sky on every rim, sun through the fur when it is behind */float fr=pow(1.-max(dot(n,-I),0.),3.);c+=fr*(ambient(n,1.)*.6+uSunCol*(.04+.42*pow(sat(dot(I,uSun)),3.))*sv)*(a*2.6+.05);}
#ifdef LOOT
{float lf=sat((distance(vW,cameraPosition)-9.)/30.);c=max(c,a*mix(.40,1.1,lf))+a*mix(.05,.35,lf);}
#endif
#ifdef SHEER
/* thin nylon: the sun glows through from the other side */c+=a*(uSunCol*(.16+.42*abs(dot(n,uSun)))+uSkyAmb*.35)*sv;
#endif
gl_FragColor=vec4(haze(c,vW),1.);
#endif
}`;
export function makeThing(kind, MAX) {
  const b = (ITEMS[kind] || MODELS[kind])(), g = new THREE.InstancedBufferGeometry(), tex = !!ITEMS[kind]; if (tex) g.setAttribute("aT", new THREE.Float32BufferAttribute(b.t, 4)); g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute("aC", new THREE.Float32BufferAttribute(b.c, 4)); g.setIndex(b.i); const dog = kind === "dog", fur = dog ? makeThing.fur | 0 : 0, at = dog ? ["iA", "iC", "iA2", "iA3"] : ["iA", "iC"]; at.forEach(n => g.setAttribute(n, new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4).setUsage(THREE.DynamicDrawUsage))); g.instanceCount = 0;
  const defs = dog ? "#define DOG\n" : /bird|goose|bat/.test(kind) ? "#define BIRD\n" : (/taco|hotdog|melon|disc/.test(kind) ? "#define LOOT\n" : "") + (tex ? "#define TEX\n" : "") + (/blanket|towel/.test(kind) ? "#define DRAPE\n" : "") + (/kite/.test(kind) ? "#define SHEER\n" : ""), vs = (dog ? "attribute vec4 iA2;attribute vec4 iA3;varying float vX,vB;" : tex ? "attribute vec4 aT;varying vec4 vT;" : "") + VS, fs0 = (dog ? "varying float vX,vB;" : tex ? "uniform mediump sampler2DArray tItem;varying vec4 vT;" : "") + FS, m = new THREE.Mesh(g, mat({ defs, vs, fs: fs0, side: THREE.DoubleSide })); m.userData.depth = mat({ defs: defs + "#define SHADOW\n", vs, fs: fs0, side: THREE.DoubleSide }); m.frustumCulled = false; m.layers.enable(2); if (!/blanket|towel/.test(kind)) m.layers.enable(1); m.name = kind; for (let i = 1; i <= fur; i++) { const s = new THREE.Mesh(g, mat({ defs: defs + "#define SHELL\n", vs: "uniform float uSh;" + vs, fs: "uniform float uSh;" + fs0, uniforms: { uSh: { value: i / fur } } })); s.frustumCulled = false; s.renderOrder = 1; m.add(s); }
  return { m, list: [], MAX, fill(cam, fw, R) { let n = 0; const A = g.attributes.iA.array, C = g.attributes.iC.array, D = dog && g.attributes.iA2.array; for (const t of this.list) { if (n >= MAX || t.hide) continue; const dx = t.x - cam.position.x, dz = t.z - cam.position.z, d = Math.hypot(dx, dz); if (d > R || (d > 12 && dx * fw.x + dz * fw.z < d * .3)) continue; const o = n++ * 4; A[o] = t.x; A[o + 1] = t.y; A[o + 2] = t.z; A[o + 3] = t.yaw; C[o] = t.c[0]; C[o + 1] = t.c[1]; C[o + 2] = t.c[2]; C[o + 3] = t.phase || 0; if (D) { D[o] = t.move || 0; D[o + 1] = t.sit || 0; D[o + 2] = t.sniff || 0; D[o + 3] = (t.scale || 1) * (t.size || 1); const D3 = g.attributes.iA3.array; D3[o] = t.lean || 0; D3[o + 1] = t.air || 0; D3[o + 2] = t.sq || 0; D3[o + 3] = (t.breed | 0) + 16 * (t.band | 0); } } g.instanceCount = n; m.visible = n > 0; at.forEach(k => { g.attributes[k].needsUpdate = true; }); } };
}
/* one of these on its own, moved like any other object */
export function soloThing(kind, col) { const t = makeThing(kind, 1), g = t.m.geometry; g.attributes.iA.array.set([0, 0, 0, 0]); g.attributes.iC.array.set([...col, 0]); g.instanceCount = 1; const mv = m => { m.vertexShader = m.vertexShader.replace("vW=p+iA.xyz;vN=n;", "vW=(modelMatrix*vec4(p,1.)).xyz;vN=mat3(modelMatrix)*n;"); }; mv(t.m.material); mv(t.m.userData.depth); return t.m; }
const CLOTHC = [[.45, .06, .05], [.06, .16, .34], [.10, .28, .20], [.55, .42, .14], [.42, .40, .36], [.35, .10, .26]], GEARC = [[.62, .16, .03], [.04, .30, .34], [.60, .42, .03], [.45, .05, .06], [.10, .26, .08], [.66, .64, .58]], COAT = [[.30, .17, .07], [.045, .04, .04], [.50, .36, .18], [.55, .52, .46], [.18, .10, .06], [.22, .21, .20]];
/* a way to follow: points with running length */
const way = (P2, w, o) => { const L = [0]; for (let i = 1; i < P2.length; i++) L.push(L[i - 1] + Math.hypot(P2[i][0] - P2[i - 1][0], P2[i][1] - P2[i - 1][1])); return { P: P2, L, len: L[L.length - 1], w, o }; };
function at(W, u, out) { const L = W.L; let a = 0, b = L.length - 1; while (b - a > 1) { const m = (a + b) >> 1; L[m] <= u ? a = m : b = m; } const k = (u - L[a]) / (L[b] - L[a] || 1), p = W.P[a], q = W.P[b], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; out.x = lerp(p[0], q[0], k); out.z = lerp(p[1], q[1], k); out.dx = (q[0] - p[0]) / l; out.dz = (q[1] - p[1]) / l; return out; }
export class Life {
  constructor(engine) {
    this.e = engine; const k = this.k = { low: .72, mid: .85, high: 1 }[engine.q.name]; this.group = new THREE.Group(); this.things = {}; makeThing.fur = { low: 0, mid: 7, high: 14 }[engine.q.name]; for (const [n, m] of [["bike", 26], ["kayak", 26], ["sup", 16], ["dog", 41], ["blanket", 70], ["towel", 50], ["cooler", 50], ["disc", 12], ["bench", Math.max(1, (world.benches || []).length)], ["table", Math.max(1, (world.tables || []).length)]]) { const t = this.things[n] = makeThing(n, m); this.group.add(t.m); } this.people = []; this.fly = []; this.dogs = []; this.pt = {};
  }
  /* free(x,z,pad) says whether ground is open. avoid: the hiding place, kept clear so his photo and the search stay fair */
  build(r, free, avoid, near) {
    const T = this.things; Object.values(T).forEach(t => { t.list.length = 0; }); T.bench.list.push(...(world.benches || [])); T.table.list.push(...(world.tables || [])); this.people = []; this.fly = []; this.dogs = []; const out = this.people, pick = a => a[r() * a.length | 0], dark = DAY.night > .5, N = n => Math.max(1, Math.round(n * (this.fixK || this.k) * (dark ? .42 : 1))), clear = (x, z, d = 17) => !avoid || Math.hypot(x - avoid.x, z - avoid.z) > d;
    const man = (x, z, pose, yaw, y) => { const p = randomPerson(r); p.x = x; p.z = z; p.y = y === undefined ? world.h(x, z) : y; p.pose = pose; p.yaw = yaw; p.life = 1; out.push(p); return p; };
    const find = (test, x0, x1, z0, z1, pad = 1.2) => { for (let i = 0; i < 60; i++) { const x = lerp(x0, x1, r()), z = lerp(z0, z1, r()); if (test(x, z) && clear(x, z) && free(x, z, pad)) return [x, z]; } return null; };
    const lawn = F.lawn[0], onLawn = (x, z) => pip(lawn, x, z), swim = p => { p.bits &= ~((1 << P.PACK) | (1 << P.TOTE) | (1 << P.SKIRT) | (1 << P.BEARD) | FLAG.LONGSLEEVE); p.bits |= FLAG.SHORTS; if (r() < .55) p.shirt = p.skin; p.pants = pick(GEARC); return p; };
    const taken = [], apart = (x, z, d) => { if (taken.some(t => Math.hypot(t[0] - x, t[1] - z) < d)) return false; taken.push([x, z]); return true; };
    const dog = (x, z, kind, owner) => { const hb = Math.abs(Math.sin(x * 12.9898 + z * 78.233) * 43758.5453) % 1, d = { x, z, y: world.h(x, z), breed: hb * 10 | 0, band: hb * 70 % 7 | 0, size: [1, .92, .86, 1.05, 1, 1, 1.1, 1, .64, 1.26][hb * 10 | 0], yaw: r() * 6.28, c: pick(COAT), phase: 0, move: 0, scale: .72 + r() * .4, home: [x, z], ow: owner, t: r() * 5, kind, aim: [x, z], life: 1 }; T.dog.list.push(d); this.dogs.push(d); return d; };
    /* picnics: on the Great Lawn, then under the oaks around the playground and the tower */
    const picnic = (x, z) => { const a = r() * 6.28, c = pick(CLOTHC); T.blanket.list.push({ x, z, y: world.h(x, z) + .02, yaw: a, c }); const n = 2 + (r() * 3 | 0); for (let i = 0; i < n; i++) { const b = a + i / n * 6.28 + .4, px = x + Math.sin(b) * .75, pz = z + Math.cos(b) * .75; man(px, pz, r() < .22 && n < 4 ? 9 : 4, r() < .8 ? b + PI + (r() - .5) : b); } if (r() < .7) { const b = a + 1.5; T.cooler.list.push({ x: x + Math.sin(b) * 1.5, z: z + Math.cos(b) * 1.5, y: world.h(x + Math.sin(b) * 1.5, z + Math.cos(b) * 1.5), yaw: r() * 6, c: pick([[.05, .15, .35], [.42, .04, .04], [.08, .22, .14]]) }); } if (r() < .3) dog(x + 2.2, z + 1, "lie"); };
    for (let i = 0; i < N(56); i++) { const s = i % 3 ? [40, 340, -200, 20] : [90, 300, -130, -10], q = find((x, z) => onLawn(x, z) && apart(x, z, 9), ...s, 2.5); if (q) picnic(...q); }
    for (let i = 0; i < N(8); i++) { const q = find((x, z) => world.maskAt(x, z, 2) > 40 && world.maskAt(x, z, 0) < 30 && world.maskAt(x, z, 1) < 20 && world.waterD(x, z) < -8 && apart(x, z, 12), -330, -20, -60, 240, 1.5); if (q) picnic(...q); }
    /* frisbee and catch */
    if (!dark) for (let i = 0; i < N(this.fixK ? 13 : 6); i++) { const q = find((x, z) => onLawn(x, z) && apart(x, z, this.fixK ? 18 : 26), 30, 360, -190, 10, 3); if (!q) continue; const a = r() * 6.28, D = 7 + r() * 4, dx = Math.sin(a), dz = Math.cos(a), A = man(q[0] - dx * D, q[1] - dz * D, 10, a), B = man(q[0] + dx * D, q[1] + dz * D, 10, a + PI); A.phase = 0; B.phase = PI; const d = { c: pick(GEARC), yaw: 0, x: 0, y: 0, z: 0 }; T.disc.list.push(d); this.fly.push({ A, B, d, t: r() * 4, T: D * .17 + .5 }); if (r() < .5) dog(q[0], q[1], "chase", d); }
    /* dogs and their people */
    for (let i = 0; i < N(12); i++) { const q = i < 9 ? find((x, z) => onLawn(x, z) && apart(x, z, 9), 20, 420, -200, 20) : find(() => true, -330, 0, -40, 230); if (q) dog(q[0] + 1.5, q[1], "roam", man(q[0], q[1], r() < .5 ? 0 : 5, r() * 6.28)); }
    /* people standing about in twos and threes, some with a kite line */
    for (let i = 0; i < N(40); i++) { const q = i < 33 ? find((x, z) => onLawn(x, z) && apart(x, z, 6), 40, 400, -200, 10) : find((x, z) => world.waterD(x, z) < -3, -300, 330, -60, 300); if (!q) continue; const n = 2 + (r() * 2 | 0); for (let k = 0; k < n; k++) { const a = k / n * 6.28 + r(); man(q[0] + Math.sin(a) * .8, q[1] + Math.cos(a) * .8, r() < .5 ? 5 : 0, a + PI); } }
    if (!dark) (this.e.props.kites || []).slice(0, 3).forEach(k => { if (clear(k.hx, k.hz)) man(k.hx - .2, k.hz, 0, 1.4).raise = .55; });
    /* the pool: towels on the grass slopes, people on the edge, swimmers */
    const south = [[-190, 352], [-120, 346], [-46, 332], [-34, 384], [-80, 408], [-116, 386], [-124, 362], [-180, 366]], onSlope = (x, z) => pip(south, x, z) || pip(POOL_LAWN, x, z);
    for (let i = 0; i < N(46); i++) { const s = i % 5 < 3 ? [-186, -36, 334, 406] : [-316, -40, 262, 336], q = find((x, z) => onSlope(x, z) && world.waterD(x, z) < -2.5 && world.maskAt(x, z, 1) < 60 && apart(x, z, 3.4), ...s, .6); if (!q) continue; const up = i % 5 < 3 ? PI : 0, a = up + (r() - .5) * .5; T.towel.list.push({ x: q[0], z: q[1], y: world.h(...q) + .03, yaw: a, c: pick(CLOTHC) }); const p = swim(man(q[0], q[1], r() < .55 ? 9 : 4, a)); if (p.pose === 9) { p.x += Math.sin(a) * .75; p.z += Math.cos(a) * .75; p.y = world.h(p.x, p.z) + .04; } }
    for (let i = 0; i < N(22); i++) { for (let t = 0; t < 40; t++) { const x = lerp(-310, -44, r()), z = lerp(286, 364, r()), d = world.waterD(x, z); if (!pip(F.pool, x, z) || d < 2 || !clear(x, z, 9)) continue; const p = swim(man(x, z, r() < .55 ? 11 : 12, r() * 6.28, POOL_Y)); if (p.pose === 11) { p.drift = 5 + r() * 6; p.at0 = [x, z]; p.yaw = 1.76 + (r() < .5 ? PI : 0); p.sp = .55 + r() * .3; } p.bits &= ~((1 << P.SUNHAT) | (1 << P.CAP)); p.phase = r() * 6; break; } }
    for (let i = 0; i < N(12); i++) { const q = find((x, z) => { const d = world.waterD(x, z); return d < -1 && d > -5; }, -310, -44, 280, 366, .3); if (q) swim(man(q[0], q[1], r() < .4 ? 5 : 0, r() * 6.28)); }
    /* sand courts: four a side for looks */
    if (!dark) F.sand.slice(0, 1).forEach(S => { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; S.forEach(p => { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]); }); for (let i = 0; i < N(13); i++) { const q = find((x, z) => pip(S, x, z) && apart(x, z, 3), x0, x1, z0, z1, .5); if (q) { const p = swim(man(...q, r() < .3 ? 3 : r() < .5 ? 1 : 0, r() * 6.28)); p.move = p.pose === 1 ? .5 : 0; if (p.pose === 1) p.jog = 1; } } });
    /* playground */
    if (!dark) for (let i = 0; i < N(14); i++) { const a = r() * 6.28, d = 4 + r() * 13, x = LM_PLAY[0] + Math.cos(a) * d, z = LM_PLAY[1] + Math.sin(a) * d; if (!clear(x, z) || !free(x, z, .4)) continue; const p = man(x, z, r() < .4 ? 5 : r() < .3 ? 4 : 0, r() * 6.28); if (i % 3) { p.scale = .56 + r() * .16; p.bits &= ~(1 << P.BEARD); if (r() < .5) { p.pose = 1; p.move = 1; p.run = .6; p.jog = 1; p.ring = [x, z, 1.5 + r() * 2]; } } }
    /* families under the holiday tree after dark */
    if (dark && treeUp()) for (let i = 0; i < Math.round(34 * this.k); i++) { const a = r() * 6.28, d = 3 + r() * 19, x = LM.tower[0] + Math.cos(a) * d, z = LM.tower[1] + Math.sin(a) * d; if (!clear(x, z) || !free(x, z, .5)) continue; const p = man(x, z, r() < .4 ? 5 : 0, r() < .6 ? Math.atan2(LM.tower[0] - x, LM.tower[1] - z) : r() * 6.28); if (i % 4 === 0) { p.scale = .58 + r() * .16; p.bits &= ~(1 << P.BEARD); if (i % 8 === 0) { p.pose = 1; p.move = 1; p.run = .6; p.jog = 1; p.ring = [x, z, 1.4 + r()]; } } }
    /* a short line at each food trailer */
    for (const t of this.e.extras ? this.e.extras.trailers : []) for (let i = 0; i < 4; i++) { const x = t.front[0] + Math.sin(t.yaw) * i * .95 + (r() - .5) * .3, z = t.front[2] + Math.cos(t.yaw) * i * .95 + (r() - .5) * .3; if (clear(x, z)) man(x, z, i % 3 === 1 ? 5 : 0, t.yaw + PI + (r() - .5) * .7); }
    /* the trails, bikeways and quiet park roads */
    if (!this.ways) { const W = []; F.paths.forEach(p => { if (p.c > 2) return; const w = way(p.p, p.w, 0); if (w.len > 70 && w.P.some(q => q[0] > -1750 && q[0] < 760 && world.nearD(q[0], q[1]) < 1)) { w.bike = p.c === 0; w.lake = p.n >= 0; W.push(w); } }); F.roads.forEach(p => { if (p.c < 4 || p.w > 7) return; const w = way(p.p, p.w, p.w * .5 - .8); if (w.len > 120 && w.P.every(q => q[0] > -500 && q[0] < 760 && q[1] > -460 && q[1] < 330)) { w.bike = w.road = true; W.push(w); } }); this.ways = W; }
    const W = this.ways, near2 = W.filter(w => near && w.P.some(q => Math.hypot(q[0] - near.x, q[1] - near.z) < 260)), mover = (kind, w) => { const p = man(0, 0, kind === "bike" ? 6 : 1, 0, 0); p.w = w; p.u = r() * w.len; p.dir = r() < .5 ? 1 : -1; p.side = (w.o || w.w * .25) + (r() - .5) * .3; p.sp = kind === "bike" ? 4.2 + r() * 1.8 : kind === "run" ? 2.7 + r() * .8 : 1.15 + r() * .35; p.move = kind === "bike" ? 0 : kind === "run" ? 1 : .85; p.run = kind === "run" ? .55 : 0; if (kind !== "walk") { p.bits &= ~((1 << P.TOTE) | (1 << P.SKIRT) | (1 << P.SUNHAT)); p.bits |= FLAG.SHORTS; } if (kind === "bike") { const b = { x: 0, y: 0, z: 0, yaw: 0, c: pick(GEARC) }; p.bike = b; T.bike.list.push(b); p.bits |= 1 << P.CAP; } if (kind === "walk" && r() < .22) { const d = dog(0, 0, "heel", p); d.off = r() < .5 ? .8 : -.8; } this.step1(p, 0); return p; };
    const total = W.reduce((s, w) => s + w.len, 0), any = f => { let u = r() * total; for (const w of W) { u -= w.len; if (u < 0) return f(w) ? w : any(f); } return W[0]; };
    if (W.length) { for (let i = 0; i < N(30); i++) mover("walk", near2.length && i % 3 ? pick(near2) : any(() => true)); for (let i = 0; i < N(16); i++) mover("run", near2.length && i % 2 ? pick(near2) : any(() => true)); const bw = W.filter(w => w.bike), nb = near2.filter(w => w.bike); for (let i = 0; i < N(16); i++) mover("bike", nb.length && i % 2 ? pick(nb) : pick(bw)); }
    /* on the water: the lake, and the creek below the pool */
    const boat = (x0, x1, z0, z1, y, sup) => { for (let t = 0; t < 60; t++) { const x = lerp(x0, x1, r()), z = lerp(z0, z1, r()); if (world.waterD(x, z) < 6 || world.kindAt(x, z) === 1 || !apart(x, z, 7)) continue; const e = 6, gx = world.waterD(x + e, z) - world.waterD(x - e, z), gz = world.waterD(x, z + e) - world.waterD(x, z - e), a = Math.atan2(-gz, gx) + (r() < .5 ? 0 : PI) || r() * 6; const p = man(x, z, sup ? 8 : 7, a, y); p.at0 = [x, z]; p.drift = 6 + r() * 10; p.sp = .7 + r() * .4; p.boat = { x, y, z, yaw: a, c: pick(GEARC) }; p.bits |= 1 << (sup ? P.PADDLE1 : P.PADDLE); p.bits &= ~((1 << P.PACK) | (1 << P.TOTE) | (1 << P.SKIRT)); p.phase = r() * 6; T[sup ? "sup" : "kayak"].list.push(p.boat); if (sup && r() < .25) { const d = dog(x, z, "deck", p); d.scale = .7; } return; } };
    for (let i = 0; i < N(18); i++) boat(-80, 760, -430, 20, LAKE_Y, i % 5 > 2); for (let i = 0; i < N(13); i++) boat(20, 640, 40, 340, LAKE_Y, i % 5 > 2);
    void LM; return out;
  }
  /* one walker, runner or rider, moved along its way */
  step1(p, dt) { const w = p.w; p.u += p.dir * p.sp * dt; if (p.u > w.len - .5) { p.u = w.len - .5; p.dir = -1; } else if (p.u < .5) { p.u = .5; p.dir = 1; } const q = at(w, p.u, this.pt), dx = q.dx * p.dir, dz = q.dz * p.dir, x = q.x - dz * p.side, z = q.z + dx * p.side; const yaw = Math.atan2(dx, dz); if (!dt) p.yaw = yaw; else { const e = Math.atan2(Math.sin(yaw - p.yaw), Math.cos(yaw - p.yaw)); p.yaw += e * Math.min(1, dt * 5); } p.x = x; p.z = z; p.phase += p.sp * dt * (p.bike ? 1.5 : p.run ? 2.6 : 4.1); if (p.phase > 628) p.phase -= 628.3185; }
  update(dt, t, cam) {
    const cx = cam.position.x, cz = cam.position.z; for (const p of this.people) {
      if (p.w) { this.step1(p, dt); if (Math.hypot(p.x - cx, p.z - cz) < 330) p.y = world.gh(p.x, p.z); if (p.bike) { const b = p.bike; b.x = p.x; b.z = p.z; b.y = p.y; b.yaw = p.yaw; } }
      else if (p.drift) { const s = p.sp / p.drift, a = t * s + p.phase0 || (p.phase0 = p.phase, t * s + p.phase), k = Math.sin(a), v = Math.cos(a); if (p.dirX === undefined) { p.dirX = Math.sin(p.yaw); p.dirZ = Math.cos(p.yaw); p.y0 = p.yaw; } p.x = p.at0[0] + p.dirX * k * p.drift; p.z = p.at0[1] + p.dirZ * k * p.drift; const want = p.y0 + (v < 0 ? PI : 0), e = Math.atan2(Math.sin(want - p.yaw), Math.cos(want - p.yaw)); p.yaw += e * Math.min(1, dt * 1.2); p.phase += dt * 1.7; if (p.boat) { p.y = LAKE_Y + Math.sin(t * 1.1 + p.drift) * .02; Object.assign(p.boat, { x: p.x, y: p.y, z: p.z, yaw: p.yaw }); } }
      else if (p.jog) { if (p.ring) { p.phase += dt * 7; const a = p.phase * .16; p.x = p.ring[0] + Math.cos(a) * p.ring[2]; p.z = p.ring[1] + Math.sin(a) * p.ring[2]; p.y = world.h(p.x, p.z); p.yaw = -a; } else p.phase += dt * 5; }
    }
    for (const f of this.fly) { f.t += dt; const L = f.T + 1.1, k = Math.floor(f.t / L), q = Math.min(1, (f.t - k * L) / f.T), A = k % 2 ? f.B : f.A, B = k % 2 ? f.A : f.B; f.d.x = lerp(A.x, B.x, q); f.d.z = lerp(A.z, B.z, q); f.d.y = lerp(A.y, B.y, q) + 1.15 + Math.sin(q * PI) * 1.4; f.d.yaw = f.t * 14; A.raise = 0; A.phase = f.t; }
    for (const d of this.dogs) this.dogStep(d, dt);
  }
  dogStep(d, dt) {
    const go = (x, z, v) => { const ex = x - d.x, ez = z - d.z, D = Math.hypot(ex, ez); if (D < .35) { d.move += (0 - d.move) * Math.min(1, dt * 6); return D; } const s = Math.min(v, D * 2.2); d.x += ex / D * s * dt; d.z += ez / D * s * dt; const w = Math.atan2(ex, ez), e = Math.atan2(Math.sin(w - d.yaw), Math.cos(w - d.yaw)); d.yaw += e * Math.min(1, dt * 7); d.move += (Math.min(1, s / 2.4) - d.move) * Math.min(1, dt * 6); d.phase += dt * (3 + s * 2.6); return D; };
    d.t -= dt; const o = d.ow;
    if (d.kind === "heel") { const s = Math.sin(o.yaw), c = Math.cos(o.yaw); go(o.x + c * d.off + s * .5, o.z - s * d.off + c * .5, 3.4); if (!d.set) { d.set = 1; d.x = o.x + c * d.off; d.z = o.z - s * d.off; d.yaw = o.yaw; } }
    else if (d.kind === "chase") go(o.x + 1, o.z + .8, 6.5);
    else if (d.kind === "roam") { if (d.t < 0) { d.t = 2 + Math.random() * 5; const a = Math.random() * 6.28, q = 2 + Math.random() * 8; d.aim = [o.x + Math.cos(a) * q, o.z + Math.sin(a) * q]; if (!world.canWalk(...d.aim)) d.aim = [o.x + 1, o.z]; d.sniff = 0; d.nx = Math.random() < .5 ? 1 : 0; } const D = go(d.aim[0], d.aim[1], 3.8); d.sniff = (d.sniff || 0) + ((D < .5 && d.nx ? 1 : 0) - (d.sniff || 0)) * Math.min(1, dt * 5); d.sit = D < .5 && !d.nx ? 1 : 0; }
    else if (d.kind === "deck") { d.x = o.x + Math.sin(o.yaw) * .85; d.z = o.z + Math.cos(o.yaw) * .85; d.y = o.y + .1; d.yaw = o.yaw; d.sit = 1; return; }
    else { d.sit = 1; return; }
    d.y = world.gh(d.x, d.z, d.y + .5);
  }
  sync(cam, fw) { const R = { low: 200, mid: 280, high: 380 }[this.e.q.name]; for (const [n, t] of Object.entries(this.things)) t.fill(cam, fw, n === "disc" ? 120 : R); this.press(cam.position); }
  /* cloth on the ground presses the grass flat: tell the grass where the nearest pieces lie */
  press(e) { const N = [], M = U.uMat.value, S = U.uMatS.value; for (const [n, w, d] of [["blanket", 1.03, .83], ["towel", .40, .93], ["cooler", .30, .19]]) for (const b of this.things[n].list) { if (b.hide) continue; const q = Math.hypot(b.x - e.x, b.z - e.z); if (q < 26) N.push([q, b, w, d]); } N.sort((a, b) => a[0] - b[0]); const n = U.uMatN.value = Math.min(M.length, N.length); for (let i = 0; i < n; i++) { const [, b, w, d] = N[i]; M[i].set(b.x, b.z, Math.cos(b.yaw), Math.sin(b.yaw)); S[i].set(1 / w, 1 / d); } }
}
const LM_PLAY = [-43, 234]; void bit; void LOOKS;
