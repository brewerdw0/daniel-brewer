/* Everyone in the park is one mesh drawn many times. Limbs bend in the vertex shader; hair, hats, bags and cameras are parts that switch on per person. */
import * as THREE from "three";
import { rng, world, clamp } from "./data.js";
import { mat, U } from "./common.js";
const PI = Math.PI;
/* color slots */ const SKIN = 0, SHIRT = 1, PANTS = 2, SHOE = 3, HAIR = 4, DARK = 5, WHITE = 6, CAM = 7, SLEEVE = 8, LOWLEG = 9, GLASS = 10, BAG = 11, LIP = 12;
/* bones */ const BODY = 0, ARML = 1, ARMR = 2, LEGL = 3, LEGR = 4, HEAD = 5, GEAR = 6;
/* parts */ export const P = { CAMERA: 1, CAP: 2, SUNHAT: 3, SHORT: 4, TOUSLED: 5, LONG: 6, BUN: 7, BEARD: 8, PACK: 9, SKIRT: 10, TOTE: 11, PADDLE: 12, PADDLE1: 13, WEST: 14, BEANIE: 15 };
export const FLAG = { PLAID: 1 << 16, SHORTS: 1 << 17, LONGSLEEVE: 1 << 18, OPEN: 1 << 19 };
const bit = (...a) => a.reduce((s, p) => s | (1 << p), 0);
/* far = 1: the lighter copy used beyond a few steps away; 2: the very light one for people across the lawn */
function build(far) {
  const pos = [], nor = [], dat = [], idx = [];
  const put = (g, slot, bone, w, part) => { if (!g || (far > 1 && (part === P.BEARD || part === P.LONG || part === P.BUN ||  part === P.TOTE || part === P.TOUSLED || (part === P.PACK && slot === DARK) ||(part === P.CAMERA && slot !== CAM) || slot === LIP || slot === GLASS))) return; if (bone === HEAD) g.translate(0, -1.56, 0).scale(1.16, 1.13, 1.16).translate(0, 1.527, 0); const n = g.attributes.position.count, b = pos.length / 3; g.computeVertexNormals(); const p = g.attributes.position, m = g.attributes.normal; for (let i = 0; i < n; i++) { pos.push(p.getX(i), p.getY(i), p.getZ(i)); nor.push(m.getX(i), m.getY(i), m.getZ(i)); dat.push(typeof slot === "function" ? slot(p.getX(i), p.getY(i), p.getZ(i)) : slot, bone, typeof w === "function" ? w(p.getY(i)) : w, part || 0); } const I = g.index; for (let i = 0; i < I.count; i++) idx.push(b + I.getX(i)); };
  /* rings: [y, rx, rz, cx, cz] top to bottom or bottom to top */
  const loft = (R, seg, pow = 2) => { if (far) seg = far > 1 ? 4 : Math.max(6, Math.round(seg * .5)); if (far > 1 && R.length > 3) R = R.filter((q, i) => i === 0 || i === R.length - 1 || i % 3 === 1); const v = [], ix = []; const E = (c, e) => Math.sign(c) * Math.pow(Math.abs(c), 2 / e); R.forEach(r => { for (let s = 0; s < seg; s++) { const a = s / seg * 6.2832; v.push((r[3] || 0) + E(Math.cos(a), pow) * r[1], r[0], (r[4] || 0) + E(Math.sin(a), pow) * r[2]); } }); for (let i = 0; i < R.length - 1; i++) for (let s = 0; s < seg; s++) { const a = i * seg + s, b = i * seg + (s + 1) % seg, c = a + seg, d = b + seg; ix.push(a, c, b, b, c, d); } const cap = (i, up) => { const o = v.length / 3, r = R[i]; v.push(r[3] || 0, r[0], r[4] || 0); for (let s = 0; s < seg; s++) { const a = i * seg + s, b = i * seg + (s + 1) % seg; up ? ix.push(o, b, a) : ix.push(o, a, b); } }; cap(0, false); cap(R.length - 1, true); const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3)); g.setIndex(ix); return g; };
  const ball = (x, y, z, a, b, c, n = 12, m = 9) => far && Math.max(a, b, c) < (far > 1 ? .056 : .032) ? null : new THREE.SphereGeometry(1, far > 1 ? 4 : far ? 5 : n, far > 1 ? 2 : far ? 4 : m).scale(a, b, c).translate(x, y, z);
  const box = (x, y, z, a, b, c) => new THREE.BoxGeometry(a, b, c, far ? 1 : 2, far ? 1 : 2, far ? 1 : 2).translate(x, y, z);
  /* front is +z */
  /* legs: thigh, knee, calf */
  for (const s of [-1, 1]) { const b = s < 0 ? LEGL : LEGR, x = s * .092; const knee = y => 1 - clamp((y - .44) / .12, 0, 1);
    put(loft([[.075, .046, .050], [.20, .054, .058], [.34, .066, .070, 0, -.008], [.44, .064, .066, 0, .004], [.52, .072, .074, 0, .004], [.66, .088, .090], [.82, .098, .104], [.93, .090, .100]].map(r => [r[0], r[1], r[2], x + (r[3] || 0), r[4] || 0]), 12), (px, py) => py < .47 ? LOWLEG : PANTS, b, knee);
    if (far > 1) put(box(x, .05, .03, .09, .10, .22), SHOE, b, 1); else put(loft([[.0, .044, .105, x, .038], [.022, .052, .125, x, .040], [.055, .052, .118, x, .034], [.085, .046, .075, x, .008], [.115, .048, .056, x, -.002]], 12), (px, py) => py < .02 ? WHITE : SHOE, b, 1); }
  /* torso */
  put(loft([[.86, .128, .098], [.93, .160, .116], [1.02, .152, .108], [1.12, .146, .102], [1.24, .164, .112], [1.35, .182, .112], [1.42, .176, .100], [1.465, .140, .084], [1.500, .074, .066]], 20, 2.35), (x, y) => y < .945 ? PANTS : SHIRT, BODY, 0);
  if (far < 2) put(loft([[.90, .172, .124], [.935, .176, .128], [.99, .166, .118], [1.05, .154, .110]], 20, 2.35), SHIRT, BODY, 0);
  if (far < 2) put(loft([[1.47, .052, .054, 0, -.004], [1.54, .048, .050, 0, .004], [1.60, .050, .052, 0, .008]], 10), SKIN, BODY, 0);
  /* arms */
  for (const s of [-1, 1]) { const b = s < 0 ? ARML : ARMR, x = s * .188; const elb = y => 1 - clamp((y - 1.10) / .10, 0, 1);
    put(loft([[.86, .030, .034], [.95, .034, .036], [1.08, .042, .043], [1.15, .043, .045], [1.28, .050, .052], [1.36, .060, .062], [1.42, .060, .060], [1.462, .040, .044]].map(r => [r[0], r[1], r[2], x + s * .008 - s * Math.max(0, r[0] - 1.38) * .5, 0]), 10), (px, py) => py > 1.19 ? SHIRT : SLEEVE, b, elb);
    put(ball(x + s * .008, .815, .008, .034, .058, .040, 9, 7), SKIN, b, 1); put(ball(x - s * .012, .835, .040, .014, .034, .016, 6, 5), SKIN, b, 1); }
  /* head */
  const hy = 1.685; put(loft([[1.560, .045, .050, 0, .030], [1.580, .070, .078, 0, .022], [1.62, .092, .102, 0, .012], [1.67, .104, .116, 0, .004], [1.72, .108, .122], [1.77, .104, .118, 0, -.004], [1.81, .088, .100, 0, -.006], [1.838, .054, .062, 0, -.008]], 18, 2.15), SKIN, HEAD, 0);
  put(ball(0, 1.672, .120, .015, .022, .020, 8, 6), SKIN, HEAD, 0); for (const s of [-1, 1]) { put(ball(s * .106, 1.68, -.004, .014, .030, .020, 7, 6), SKIN, HEAD, 0); put(ball(s * .040, 1.703, .103, .0150, .0205, .010, 8, 6), DARK, HEAD, 0); put(ball(s * .040 + .005, 1.710, .1120, .0045, .0055, .003, 5, 4), WHITE, HEAD, 0); put(box(s * .041, 1.735, .108, .036, .008, .012), HAIR, HEAD, 0); } put(box(0, 1.628, .108, .040, .006, .010), LIP, HEAD, 0);
  /* hair: a shell plus clumps */
  const shell = (top, back, part) => put(loft([[back, .098, .070, 0, -.052], [1.66, .114, .090, 0, -.040], [1.735, .117, .104, 0, -.030], [1.775, .114, .124, 0, -.008], [1.82, .102, .114, 0, -.004], [top, .058, .064, 0, -.006]], 16, 2.1), HAIR, HEAD, 0, part);
  if (far > 1) shell(1.86, 1.59, 0); else {
  shell(1.858, 1.60, P.SHORT); shell(1.862, 1.60, P.TOUSLED); shell(1.862, 1.58, P.LONG); shell(1.862, 1.58, P.BUN); }
  [[-.072, 1.808, .078, .046], [-.030, 1.832, .092, .046], [.022, 1.840, .090, .050], [.070, 1.815, .074, .044], [-.100, 1.790, .010, .042], [.100, 1.792, .006, .042], [-.050, 1.850, .030, .052], [.034, 1.858, .030, .054], [0, 1.846, -.050, .062], [-.070, 1.815, -.050, .052], [.070, 1.818, -.052, .052], [0, 1.770, -.108, .054]].forEach(([x, y, z, r]) => put(ball(x, y, z, r, r * .74, r * .95, 8, 6), HAIR, HEAD, 0, P.TOUSLED));
  put(loft([[1.40, .070, .030, 0, -.110], [1.50, .104, .048, 0, -.094], [1.62, .116, .066, 0, -.074], [1.76, .110, .080, 0, -.040]], 12), HAIR, HEAD, 0, P.LONG); put(ball(0, 1.80, -.135, .052, .050, .050, 9, 7), HAIR, HEAD, 0, P.BUN);
  put(loft([[1.545, .040, .044, 0, .042], [1.570, .076, .084, 0, .026], [1.61, .097, .107, 0, .013], [1.648, .104, .100, 0, -.002]], 16, 2.15), HAIR, HEAD, 0, P.BEARD);
  /* hats */
  put(loft([[1.755, .120, .134, 0, -.004], [1.80, .118, .130, 0, -.006], [1.85, .092, .100, 0, -.008], [1.873, .040, .044, 0, -.008]], 16), BAG, HEAD, 0, P.CAP); put(loft([[1.755, .082, .090, 0, .140], [1.768, .078, .084, 0, .134]], 12), BAG, HEAD, 0, P.CAP);
  put(loft([[1.775, .225, .235], [1.790, .215, .225], [1.795, .125, .138], [1.86, .108, .120], [1.885, .060, .066]], 18), BAG, HEAD, 0, P.SUNHAT);
  put(loft([[1.785, .200, .275], [1.796, .196, .268], [1.802, .122, .140], [1.86, .112, .132], [1.925, .088, .112], [1.905, .040, .070]], 20), BAG, HEAD, 0, P.WEST); for (const s of [-1, 1]) put(loft([[1.788, .030, .200, s * .188], [1.835, .012, .170, s * .214]], 10), BAG, HEAD, 0, P.WEST); put(loft([[1.803, .125, .144], [1.822, .122, .141]], 20), DARK, HEAD, 0, P.WEST);
  put(loft([[1.735, .124, .134, 0, -.010], [1.775, .124, .133, 0, -.010]], 16), WHITE, HEAD, 0, P.BEANIE); put(loft([[1.775, .119, .129, 0, -.010], [1.83, .108, .116, 0, -.010], [1.885, .066, .070, 0, -.014], [1.905, .022, .024, 0, -.014]], 16), BAG, HEAD, 0, P.BEANIE); put(ball(0, 1.925, -.014, .040, .038, .040, 8, 6), WHITE, HEAD, 0, P.BEANIE);
  /* camera at the chest, with strap */
  put(box(0, 1.235, .185, .200, .130, .085), CAM, GEAR, 0, P.CAMERA); put(box(0, 1.312, .185, .075, .036, .060), CAM, GEAR, 0, P.CAMERA); put(new THREE.CylinderGeometry(.050, .054, .085, 14).rotateX(Math.PI / 2).translate(0, 1.232, .262), DARK, GEAR, 0, P.CAMERA); put(new THREE.CylinderGeometry(.036, .036, .006, 12).rotateX(Math.PI / 2).translate(0, 1.232, .306), GLASS, GEAR, 0, P.CAMERA); put(box(.070, 1.306, .185, .024, .016, .024), DARK, GEAR, 0, P.CAMERA);
  /* paddles: two blades for a kayak, one for a board */
  put(new THREE.CylinderGeometry(.014, .014, 2.1, far ? 3 : 6).rotateZ(PI / 2).translate(0, 1.16, .46), DARK, GEAR, 1, P.PADDLE); for (const s of [-1, 1]) put(box(s * 1.05, 1.16, .46, .36, .15, .02), CAM, GEAR, 1, P.PADDLE); put(new THREE.CylinderGeometry(.014, .014, 1.9, far ? 3 : 6).translate(.30, .78, .42), DARK, GEAR, 2, P.PADDLE1); put(box(.30, -.22, .42, .19, .40, .025), CAM, GEAR, 2, P.PADDLE1);
  for (const s of [-1, 1]) { const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[s * .095, 1.29, .180], [s * .110, 1.40, .118], [s * .088, 1.485, .030], [s * .040, 1.515, -.056]].map(a => new THREE.Vector3(...a))), far ? 5 : 10, .009, far ? 3 : 5); put(g, DARK, BODY, 0, P.CAMERA); }
  /* backpack, tote */
  put(loft([[1.02, .118, .060, 0, -.185], [1.08, .135, .078, 0, -.190], [1.30, .130, .076, 0, -.186], [1.42, .095, .052, 0, -.168]], 14, 3), BAG, BODY, 0, P.PACK); put(loft([[1.06, .085, .024, 0, -.268], [1.20, .080, .024, 0, -.262]], 10, 3), BAG, BODY, 0, P.PACK); for (const s of [-1, 1]) put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[s * .10, 1.40, -.13], [s * .108, 1.475, -.01], [s * .112, 1.38, .108], [s * .118, 1.14, .100], [s * .13, 1.06, -.08]].map(a => new THREE.Vector3(...a))), far ? 5 : 12, .014, far ? 3 : 5), BAG, BODY, 0, P.PACK);
  put(box(.27, .96, .0, .055, .22, .20), BAG, BODY, 0, P.TOTE);
  put(loft([[.52, .235, .215], [.70, .205, .180], [.90, .166, .126], [.98, .156, .112]], 18), PANTS, BODY, 0, P.SKIRT);
  void hy; const g = new THREE.InstancedBufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("aDat", new THREE.Float32BufferAttribute(dat, 4)); g.setIndex(idx); return g;
}
/* poses: 0 stand, 1 walk/run, 2 camera at the eye, 3 wave, 4 sit on the grass, 5 chat, 6 ride a bike, 7 paddle a kayak, 8 paddle standing up, 9 lie on a towel, 10 frisbee, 11 swim, 12 stand in deep water */
const VS = /* glsl */`attribute vec4 aDat,iA,iB,iC;attribute vec3 iShirt,iPants,iSkin,iHair,iGear;varying vec3 vW,vN,vO;varying vec3 vCol;varying vec2 vF;varying float vAO;
mat3 rx(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}mat3 ry(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}mat3 rz(float a){float c=cos(a),s=sin(a);return mat3(c,s,0.,-s,c,0.,0.,0.,1.);}
void rot(inout vec3 p,inout vec3 n,vec3 o,mat3 m){p=m*(p-o)+o;n=m*n;}
void main(){int bits=int(iC.x+.5);int part=int(aDat.w+.5);int bone=int(aDat.y+.5);int slot=int(aDat.x+.5);vec3 p=position,n=normal;
 bool on=part==0||((bits>>part)&1)==1;int pose=int(iC.y+.5);float ph=iB.y,mv=iB.z,run=iB.w,w=aDat.z;float sd=(bone==1||bone==3)?-1.:1.;
 float t=uTime,br=sin(t*1.6+ph*3.);float cyc=ph;float drop=0.;
 float sw=mix(.42,.86,run)*mv;float leg=sin(cyc+(sd<0.?0.:PI)),legV=cos(cyc+(sd<0.?0.:PI));
 float raise=pose==2?1.:0.;float sit=pose==4?1.:0.;float ride=pose==6?1.:0.,kay=pose==7?1.:0.,sup=pose==8?1.:0.,lie=pose==9?1.:0.,fri=pose==10?1.:0.,swim=pose==11?1.:0.;float st=sin(ph);float wave=pose==3?1.:0.;float chat=pose==5?1.:0.;raise=max(raise,iC.z);
 if(bone==3||bone==4){float hip=leg*sw,knee=mv*(max(0.,legV)*mix(.75,1.75,run)+.10+run*.22*max(0.,-leg));if(sit>.5){hip=1.52+sd*.05;knee=sd<0.?1.25:1.45;}
   if(ride>.5){hip=1.05+.36*sin(ph+(sd<0.?0.:PI));knee=1.28-.46*sin(ph+(sd<0.?0.:PI)+.7);}if(kay>.5){hip=1.42;knee=.34;}if(sup>.5){hip=.16;knee=.26;}if(lie>.5){hip=sd<0.?.0:.62;knee=sd<0.?0.:1.25;}if(swim>.5){hip=.28*sin(ph*5.+(sd<0.?0.:PI));knee=.2;}if(fri>.5){hip=sd*.24;knee=.22;}
   if(mv<.02&&sit+ride+kay+sup+lie+swim+fri<.5)hip=sd*.02;rot(p,n,vec3(p.x,.48,-.005),rx(knee*w));rot(p,n,vec3(p.x,.90,0.),rx(-hip));if(sit>.5)rot(p,n,vec3(0.,.90,0.),ry(-sd*.42));else rot(p,n,vec3(sd*.09,.9,0.),rz(sd*.035*(1.-mv)));}
 if(bone==1||bone==2){float sho=-leg*sw*mix(.85,1.0,run),el=mv*mix(.28,1.65,run)+.16;float out_=.10+.03*br*(1.-mv);
   if(raise>0.){sho=mix(sho,1.18,raise);el=mix(el,1.95,raise);out_=mix(out_,.02,raise);} if(wave>.5&&sd>0.){sho=.25;out_=2.45+.22*sin(t*6.);el=.55;} if(chat>.5){sho=sd>0.?.35+.18*sin(t*2.3+ph):.05;el=sd>0.?1.35+.25*sin(t*3.1+ph):.35;} if(sit>.5){sho=sd<0.?-.55:.75;el=sd<0.?.05:.7;out_=.22;}
   if(ride>.5){sho=1.46;el=.22;out_=.04;}if(kay>.5){sho=1.0+.30*st*sd;el=.75-.35*st*sd;out_=.16;}if(sup>.5){sho=sd>0.?.70+.34*st:1.25+.34*st;el=sd>0.?.35:1.0;out_=sd>0.?.16:-.30;}if(lie>.5){sho=sd<0.?2.75:.1;el=sd<0.?1.1:.2;out_=sd<0.?.25:.12;}if(fri>.5){float w=.5+.5*sin(ph*2.6);sho=sd>0.?.55+1.0*w:.25;el=sd>0.?1.3-1.0*w:.6;out_=sd>0.?.5:.3;}if(swim>.5){sho=ph*2.4+(sd>0.?PI:0.);el=.35;out_=.10;}if(pose==12){sho=.35+.25*sin(t*1.7+ph+sd);el=.45;out_=1.05;}
   vec3 so=vec3(sd*.178,1.41,0.),eo=vec3(sd*.196,1.15,0.);rot(p,n,eo,rx(-el*w));rot(p,n,so,rx(-sho));if(raise>0.)rot(p,n,so,ry(-sd*.52*raise));rot(p,n,so,rz(sd*out_));}
 if(bone==5){float yaw=((pose==1||ride+swim+lie>.5)?.0:.30*sin(t*.43+ph*5.)*sin(t*.27+ph))*(1.-raise);rot(p,n,vec3(0.,1.54,0.),ry(yaw)*rx(run*mv*-.12+.02*br-ride*.5-swim*.35));}
 if(bone==6){if(w<.5)p=mix(p,p+vec3(0.,.452,.045),raise);else if(w<1.5)rot(p,n,vec3(0.,1.16,.40),rz(-.42*st)*ry(.34*st));else rot(p,n,vec3(.30,1.3,.42),rx(-.42*st));}
 float lean=mv*mix(.05,.20,run);if(bone!=3&&bone!=4){float ty=sin(cyc)*.10*mv*mix(.6,1.,run);rot(p,n,vec3(0.,1.,0.),ry((bone==5?0.:1.)*ty));rot(p,n,vec3(0.,.92,0.),rx(lean+sit*-.16+ride*.72+kay*.06+sup*.16+fri*.10));if(p.y>1.)p.z+=.004*br;}
 p.y+=mv*(abs(cos(cyc))*mix(.028,.085,run)-mix(.02,.05,run));if(sit>.5)p.y-=.80;if(ride>.5){p.y+=.07;p.z-=.20;}if(kay>.5){p.y-=.70;p.z-=.22;}if(sup>.5)p.y+=.08;if(pose==12)p.y-=1.36-.04*sin(t*1.3+ph);
 if(lie>.5){p=vec3(p.x,.13+p.z,-p.y+.9);n=vec3(n.x,n.z,-n.y);}if(swim>.5){p=vec3(p.x,-.10-p.z+.03*sin(ph*2.),p.y-.9);n=vec3(n.x,-n.z,n.y);}
 vO=position;float s=iB.x;p*=s;float c=cos(iA.w),q=sin(iA.w);p.xz=mat2(c,-q,q,c)*p.xz;n.xz=mat2(c,-q,q,c)*n.xz;if(!on)p=vec3(0.,-50.,0.);vec3 W=p+iA.xyz;
 vec3 col=iSkin;float mt=0.;bool shorts=((bits>>17)&1)==1,lng=((bits>>18)&1)==1;
 if(slot==1)col=iShirt;else if(slot==2)col=iPants;else if(slot==3)col=iGear.x>.5?vec3(.30,.30,.31):vec3(.09,.075,.065);else if(slot==4)col=iHair;else if(slot==5)col=vec3(.018,.017,.018);else if(slot==6)col=vec3(.72,.70,.66);else if(slot==7){col=vec3(.86,.52,.02);if(iGear.y<.5)col=vec3(.045,.045,.05);}else if(slot==8)col=lng?iShirt:iSkin;else if(slot==9)col=(shorts||((bits>>10)&1)==1)?iSkin:iPants;else if(slot==10){col=vec3(.10,.20,.30);mt=2.;}else if(slot==11)col=part==15?vec3(.48,.03,.035):part==14?vec3(.30,.19,.10):mix(vec3(.50,.36,.18),vec3(.10,.17,.24),step(.5,iGear.z));else if(slot==12)col=iSkin*vec3(.72,.45,.42);
 vF=vec2(mt,((slot==1||(slot==8&&lng))&&((bits>>16)&1)==1)?(((bits>>19)&1)==1?2.:1.):0.);vCol=col;vN=n;vW=W;vAO=clamp(.45+position.y*.55,0.,1.);if(bone==1||bone==2)vAO=min(vAO,.92);
 gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);}`;
const FS = /* glsl */`varying vec3 vW,vN,vO;varying vec3 vCol;varying vec2 vF;varying float vAO;void main(){
 #ifdef SHADOW
 gl_FragColor=vec4(1.);
 #else
 if(vW.y<uClipY)discard;vec3 a=vCol;vec3 n=normalize(vN);
 if(vF.y>.5){vec3 q=vO*vec3(1.,1.,1.);float u=abs(vO.z)>.09||abs(vO.x)<.15?vO.x:vO.z;vec2 g=abs(fract(vec2(u,vO.y)*11.)-.5);float s1=step(.27,g.x),s2=step(.27,g.y);vec2 f=abs(fract(vec2(u,vO.y)*11.+.25)-.5);a*=mix(1.,.34,(s1+s2)*.5);a+=vec3(.20,.16,.12)*step(.455,max(f.x,f.y))*.6;if(vF.y>1.5&&vO.z>.03&&abs(vO.x)<.050+.03*smoothstep(1.35,.95,vO.y))a=vec3(.70,.69,.66);}
 a*=.94+.12*texture(tNoise,vO.xy*2.3+vO.z).g;vec3 I=normalize(vW-cameraPosition);float k,sv=liveShadow(vW+n*.03+uSun*.03,gl_FragCoord.xy,k);sv=mix(bakedSun(vW),sv,k);float nl=dot(n,uSun);float rim=pow(1.-max(dot(-I,n),0.),3.);
 vec3 c=a*(uSunCol*(sat(nl*.88+.12))*sv+ambient(n,skyOcc(vW)*vAO))+a*uSunCol*sv*sat(.3-nl)*.03;c+=rim*(uSunCol*.10*sv*sat(dot(I,uSun)*.6+.5)+uSkyAmb*.10*vAO);
 if(vF.x>1.5){vec3 H=normalize(uSun-I);c+=uSunCol*pow(max(dot(n,H),0.),60.)*2.*sv+skyGrad(reflect(I,n))*.35;}
 gl_FragColor=vec4(haze(c,vW),1.);
 #endif
}`;
export const LOOKS = {
  skin: [[.62, .40, .28], [.52, .32, .21], [.38, .22, .13], [.24, .135, .08], [.13, .075, .05], [.68, .46, .34]], hair: [[.025, .02, .018], [.06, .035, .02], [.14, .08, .04], [.30, .20, .10], [.36, .34, .32], [.22, .07, .03]],
  shirt: [[.07, .18, .34], [.62, .60, .55], [.10, .26, .20], [.60, .36, .08], [.22, .12, .30], [.05, .055, .065], [.30, .45, .52], [.55, .20, .26], [.40, .42, .20], [.10, .34, .38]], pants: [[.055, .075, .13], [.20, .16, .11], [.05, .05, .055], [.30, .27, .21], [.13, .15, .10]], red: [.50, .022, .026],
};
const ATT = [["iA", 4], ["iB", 4], ["iC", 4], ["iShirt", 3], ["iPants", 3], ["iSkin", 3], ["iHair", 3], ["iGear", 3]];
export function makePeople(q) {
  const MAX = 620, SHOW = q.shadow ? [40, 90, 420] : [24, 50, 320], lodR2 = q.shadow ? 60 : 36, lodR = q.shadow > 1024 ? 24 : q.shadow ? 18 : 13; const group = new THREE.Group(), list = [];
  const make = far => { const g = build(far); ATT.forEach(([n, s]) => g.setAttribute(n, new THREE.InstancedBufferAttribute(new Float32Array(SHOW[far] * s), s).setUsage(THREE.DynamicDrawUsage))); g.instanceCount = 0; const m = new THREE.Mesh(g, mat({ vs: VS, fs: FS })); m.frustumCulled = false; m.layers.enable(2); if (far < 2) m.layers.enable(1); m.userData.depth = mat({ defs: "#define SHADOW\n", vs: VS, fs: FS, side: THREE.DoubleSide }); m.name = ["people near", "people far", "people distant"][far]; group.add(m); return { g, m, A: Object.fromEntries(ATT.map(([n]) => [n, g.attributes[n].array])) }; };
  const near = make(0), far = make(1), dist = make(2);
  /* soft contact patch under each person */
  const bg = new THREE.InstancedBufferGeometry(); bg.setAttribute("position", new THREE.Float32BufferAttribute([-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1], 3)); bg.setIndex([0, 2, 1, 0, 3, 2]); for (const n of ["iA", "iB"]) bg.setAttribute(n, new THREE.InstancedBufferAttribute(new Float32Array(130 * 4), 4).setUsage(THREE.DynamicDrawUsage)); const live = q.shadow > 0;
  const bm = mat({ transparent: true, depthWrite: false, vs: `attribute vec4 iA,iB;varying vec2 vU;varying vec3 vW;void main(){vec2 s=-normalize(uSun.xz);vec2 r=vec2(-s.y,s.x);vec2 p=position.x*r*.42+(position.z*${live ? ".45" : "1.5+1.15"})*s*(${live ? "1." : "1."});vec3 w=vec3(iA.x+p.x,0.,iA.z+p.y);w.y=hAt(w.xz)+.035;vU=position.xz;vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);gl_Position.z-=.0006*gl_Position.w;}`, fs: `varying vec2 vU;varying vec3 vW;void main(){float a=exp(-dot(vU,vU)*3.2)*${live ? ".45" : ".62*bakedSun(vW)+.12"};gl_FragColor=vec4(.02,.03,.03,a);}` }); const blob = new THREE.Mesh(bg, bm); blob.frustumCulled = false; blob.renderOrder = 4;
  group.add(blob);
  const put = (A, i, p) => { const o = i * 4, k = i * 3; A.iA[o] = p.x; A.iA[o + 1] = p.y; A.iA[o + 2] = p.z; A.iA[o + 3] = p.yaw; A.iB[o] = p.scale; A.iB[o + 1] = p.phase; A.iB[o + 2] = p.move; A.iB[o + 3] = p.run; A.iC[o] = p.bits; A.iC[o + 1] = p.pose; A.iC[o + 2] = p.raise || 0; for (let c = 0; c < 3; c++) { A.iShirt[k + c] = p.shirt[c]; A.iPants[k + c] = p.pants[c]; A.iSkin[k + c] = p.skin[c]; A.iHair[k + c] = p.hair[c]; A.iGear[k + c] = p.gear[c]; } };
  /* only the people this camera can see (or whose shadows it can), near ones in full detail */
  const fw = new THREE.Vector3(), bA = bg.attributes.iA.array, bB = bg.attributes.iB.array;
  const sync = cam => {
    let a = 0, b = 0, c = 0, n = 0; if (cam) fw.set(0, 0, -1).applyEuler(cam.rotation); const far2 = q.shadow ? 420 : 320;
    for (const p of list) { if (p.hide) continue; let d = 0; if (cam) { const dx = p.x - cam.position.x, dz = p.z - cam.position.z; d = Math.hypot(dx, dz); if (d > far2 || (d > (q.shadow ? 30 : 6) && (dx * fw.x + dz * fw.z) < d * .3)) continue; if (cam.fov < 24) d *= .45; }
      if (d < lodR2 && n < 130 && !(p.pose > 5 && p.pose !== 10)) { bA.set([p.x, p.y, p.z, p.yaw], n * 4); bB.set([p.scale, p.phase, p.move, p.run], n * 4); n++; }
      if (d < lodR && a < SHOW[0]) put(near.A, a++, p); else if (d < lodR2 && b < SHOW[1]) put(far.A, b++, p); else if (c < SHOW[2]) put(dist.A, c++, p); }
    [[near, a], [far, b], [dist, c]].forEach(([L, k]) => { L.g.instanceCount = k; L.m.visible = k > 0; if (k) ATT.forEach(([t]) => { L.g.attributes[t].needsUpdate = true; }); }); bg.instanceCount = n; bg.attributes.iA.needsUpdate = bg.attributes.iB.needsUpdate = true;
  };
  void U; return { group, list, sync, MAX, tris: [near, far, dist].map(l => l.g.index.count / 3) };
}
export function person(o) { return Object.assign({ x: 0, y: 0, z: 0, yaw: 0, scale: 1, phase: 0, move: 0, run: 0, pose: 0, raise: 0, bits: bit(P.SHORT), shirt: LOOKS.shirt[0], pants: LOOKS.pants[0], skin: LOOKS.skin[0], hair: LOOKS.hair[1], gear: [0, 0, 0], speed: 0 }, o); }
export function randomPerson(r) {
  const pick = a => a[r() * a.length | 0], h = r(), hat = r(), b = []; b.push(h < .42 ? P.SHORT : h < .72 ? P.LONG : h < .86 ? P.BUN : P.TOUSLED); if (hat < .16) b.push(P.CAP); else if (hat < .26) b.push(P.SUNHAT); if (h < .42 && r() < .35) b.push(P.BEARD); if (r() < .20) b.push(P.PACK); else if (r() < .14) b.push(P.TOTE); let bits = bit(...b); if (r() < .5) bits |= FLAG.SHORTS; if (r() < .22) bits |= FLAG.LONGSLEEVE; if (h > .5 && r() < .28) bits |= 1 << P.SKIRT;
  return person({ bits, shirt: pick(LOOKS.shirt), pants: pick(LOOKS.pants), skin: pick(LOOKS.skin), hair: pick(LOOKS.hair), gear: [r() < .5 ? 1 : 0, 0, r()], scale: (r() < .10 ? .70 : .93) + r() * .12, phase: r() * 6.28 });
}
export { bit }; void rng; void world;
