/* Source: play/_src. Includes three.js r188 (MIT), see LICENSES.txt */
(()=>{var Ju=0,O0=1,ju=2;var Do=1,Qu=2,zr=3,Gi=0,pn=1,Ae=2,Ws=0,bs=1,Xs=2,k0=3,B0=4,td=5;var qs=100,ed=101,nd=102,id=103,sd=104,rd=200,od=201,ad=202,ld=203,H0=204,G0=205,cd=206,hd=207,ud=208,dd=209,fd=210,pd=211,md=212,gd=213,xd=214,Va=0,Wa=1,Xa=2,wr=3,qa=4,Ya=5,$a=6,Za=7,V0=0,vd=1,yd=2,ii=0,W0=1,X0=2,q0=3,Y0=4,$0=5,Z0=6,K0=7;var J0=300,rs=301,Ss=302,No=303,Uo=304,is=1e3,Fi=1001,Ka=1002,Fe=1003,Cl=1004;var j0=1005;var ye=1006,_d=1007;var rn=1008;var En=1009,Q0=1010,th=1011,Or=1012,Pl=1013,mn=1014,Pn=1015,In=1016,Il=1017,Ll=1018,Ys=1020,eh=35902,nh=35899,ih=1021,sh=1022,_i=1023,Oi=1026,Vi=1027,Fo=1028,Dl=1029,Wi=1030,Nl=1031;var Ul=1033,zo=33776,Oo=33777,ko=33778,Bo=33779,Fl=35840,zl=35841,Ol=35842,kl=35843,Bl=36196,Hl=37492,Gl=37496,Vl=37488,Wl=37489,Ho=37490,Xl=37491,ql=37808,Yl=37809,$l=37810,Zl=37811,Kl=37812,Jl=37813,jl=37814,Ql=37815,tc=37816,ec=37817,nc=37818,ic=37819,sc=37820,rc=37821,oc=36492,ac=36494,lc=36495,cc=36283,hc=36284,Go=36285,uc=36286;var co=2300,Ja=2301,Ba=2302,C0=2303,P0=2400,I0=2401,L0=2402;var Md=3200;var rh=0,bd=1,Vn="",Bn="srgb",Os="srgb-linear",ho="linear",be="srgb";var Ha=7680;var Sd=519,wd=512,Ed=513,Td=514,$s=515,Ad=516,Rd=517,oh=518,ah=519,Cd=35044,Ln=35048;var lh="300 es",ti=2e3,uo=2001;function ip(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var sp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(sp.Float16Array=Float16Array);function rp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pd(){let i=Er("canvas");return i.style.display="block",i}var gu={},Tr=null;function ch(...i){let t="THREE."+i.shift();Tr?Tr("log",t,...i):console.log(t,...i)}function Id(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Wt(...i){i=Id(i);let t="THREE."+i.shift();if(Tr)Tr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Zt(...i){i=Id(i);let t="THREE."+i.shift();if(Tr)Tr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function zi(...i){let t=i.join(" ");t in gu||(gu[t]=!0,Wt(...i))}function Ld(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Dd={[Va]:Va,[Xa]:$a,[qa]:qa,[wr]:Ya,[Wa]:Wa,[$a]:Xa,[Za]:Za,[Ya]:wr},ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var n0=Math.PI/180,ja=180/Math.PI;function Vo(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function op(i,t){return(i%t+t)%t}function i0(i,t,e){return(1-e)*i+e*t}function dc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function hh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ap(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function lp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var gh=class gh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};gh.prototype.isVector2=!0;var gt=gh,Un=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],p=r[o+2],b=r[o+3];if(d!==b||l!==u||c!==f||h!==p){let v=l*u+c*f+h*p+d*b;v<0&&(u=-u,f=-f,p=-p,b=-b,v=-v);let y=1-a;if(v<.9995){let S=Math.acos(v),w=Math.sin(S);y=Math.sin(y*S)/w,a=Math.sin(a*S)/w,l=l*y+u*a,c=c*y+f*a,h=h*y+p*a,d=d*y+b*a}else{l=l*y+u*a,c=c*y+f*a,h=h*y+p*a,d=d*y+b*a;let S=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=S,c*=S,h*=S,d*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},xh=class xh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return s0.copy(this).projectOnVector(t),this.sub(s0)}reflect(t){return this.sub(s0.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xh.prototype.isVector3=!0;var O=xh,s0=new O,xu=new Un,vh=class vh{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],b=s[0],v=s[3],y=s[6],S=s[1],w=s[4],g=s[7],_=s[2],x=s[5],m=s[8];return r[0]=o*b+a*S+l*_,r[3]=o*v+a*w+l*x,r[6]=o*y+a*g+l*m,r[1]=c*b+h*S+d*_,r[4]=c*v+h*w+d*x,r[7]=c*y+h*g+d*m,r[2]=u*b+f*S+p*_,r[5]=u*v+f*w+p*x,r[8]=u*y+f*g+p*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return t[0]=d*b,t[1]=(s*c-h*n)*b,t[2]=(a*n-s*o)*b,t[3]=u*b,t[4]=(h*e-s*l)*b,t[5]=(s*r-a*e)*b,t[6]=f*b,t[7]=(n*l-c*e)*b,t[8]=(o*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return zi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(r0.makeScale(t,e)),this}rotate(t){return zi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(r0.makeRotation(-t)),this}translate(t,e){return zi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(r0.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};vh.prototype.isMatrix3=!0;var Jt=vh,r0=new Jt,vu=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yu=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cp(){let i={enabled:!0,workingColorSpace:Os,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===be&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===be&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vn?ho:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Os]:{primaries:t,whitePoint:n,transfer:ho,toXYZ:vu,fromXYZ:yu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Bn},outputColorSpaceConfig:{drawingBufferColorSpace:Bn}},[Bn]:{primaries:t,whitePoint:n,transfer:be,toXYZ:vu,fromXYZ:yu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Bn}}}),i}var ue=cp();function ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cr,Qa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{cr===void 0&&(cr=Er("canvas")),cr.width=t.width,cr.height=t.height;let s=cr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=cr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Er("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ns(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ns(e[n]/255)*255):e[n]=ns(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hp=0,Ar=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Vo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(o0(s[o].image)):r.push(o0(s[o]))}else r=o0(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function o0(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var up=0,a0=new O,wn=class i extends ki{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Fi,s=Fi,r=ye,o=rn,a=_i,l=En,c=i.DEFAULT_ANISOTROPY,h=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Vo(),this.name="",this.source=new Ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(a0).x}get height(){return this.source.getSize(a0).y}get depth(){return this.source.getSize(a0).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==J0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case is:t.x=t.x-Math.floor(t.x);break;case Fi:t.x=t.x<0?0:1;break;case Ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case is:t.y=t.y-Math.floor(t.y);break;case Fi:t.y=t.y<0?0:1;break;case Ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=J0;wn.DEFAULT_ANISOTROPY=1;var yh=class yh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],b=l[2],v=l[6],y=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-b)<.01&&Math.abs(p-v)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+b)<.1&&Math.abs(p+v)<.1&&Math.abs(c+f+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,g=(f+1)/2,_=(y+1)/2,x=(h+u)/4,m=(d+b)/4,M=(p+v)/4;return w>g&&w>_?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=x/n,r=m/n):g>_?g<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),n=x/s,r=M/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=m/r,s=M/r),this.set(n,s,r,e),this}let S=Math.sqrt((v-p)*(v-p)+(d-b)*(d-b)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(v-p)/S,this.y=(d-b)/S,this.z=(u-h)/S,this.w=Math.acos((c+f+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yh.prototype.isVector4=!0;var de=yh,tl=class extends ki{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ar(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Le=class extends tl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},fo=class extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var el=class extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Rl=class Rl{constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,p,b,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,b,v)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,b,v){let y=this.elements;return y[0]=t,y[4]=e,y[8]=n,y[12]=s,y[1]=r,y[5]=o,y[9]=a,y[13]=l,y[2]=c,y[6]=h,y[10]=d,y[14]=u,y[3]=f,y[7]=p,y[11]=b,y[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Rl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/hr.setFromMatrixColumn(t,0).length(),r=1/hr.setFromMatrixColumn(t,1).length(),o=1/hr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,b=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-b*c,e[9]=-a*l,e[2]=b-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,b=c*d;e[0]=u+b*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=b+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,b=c*d;e[0]=u-b*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=b-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,b=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+b,e[1]=l*d,e[5]=b*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,p=a*l,b=a*c;e[0]=l*h,e[4]=b-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-b*d}else if(t.order==="XZY"){let u=o*l,f=o*c,p=a*l,b=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+b,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=b*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dp,t,fp)}lookAt(t,e,n){let s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),ds.crossVectors(n,On),ds.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),ds.crossVectors(n,On)),ds.normalize(),ua.crossVectors(On,ds),s[0]=ds.x,s[4]=ua.x,s[8]=On.x,s[1]=ds.y,s[5]=ua.y,s[9]=On.y,s[2]=ds.z,s[6]=ua.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],b=n[6],v=n[10],y=n[14],S=n[3],w=n[7],g=n[11],_=n[15],x=s[0],m=s[4],M=s[8],E=s[12],T=s[1],I=s[5],A=s[9],R=s[13],C=s[2],P=s[6],N=s[10],U=s[14],G=s[3],B=s[7],W=s[11],J=s[15];return r[0]=o*x+a*T+l*C+c*G,r[4]=o*m+a*I+l*P+c*B,r[8]=o*M+a*A+l*N+c*W,r[12]=o*E+a*R+l*U+c*J,r[1]=h*x+d*T+u*C+f*G,r[5]=h*m+d*I+u*P+f*B,r[9]=h*M+d*A+u*N+f*W,r[13]=h*E+d*R+u*U+f*J,r[2]=p*x+b*T+v*C+y*G,r[6]=p*m+b*I+v*P+y*B,r[10]=p*M+b*A+v*N+y*W,r[14]=p*E+b*R+v*U+y*J,r[3]=S*x+w*T+g*C+_*G,r[7]=S*m+w*I+g*P+_*B,r[11]=S*M+w*A+g*N+_*W,r[15]=S*E+w*R+g*U+_*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],b=t[7],v=t[11],y=t[15],S=l*f-c*u,w=a*f-c*d,g=a*u-l*d,_=o*f-c*h,x=o*u-l*h,m=o*d-a*h;return e*(b*S-v*w+y*g)-n*(p*S-v*_+y*x)+s*(p*w-b*_+y*m)-r*(p*g-b*x+v*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],b=t[13],v=t[14],y=t[15],S=e*a-n*o,w=e*l-s*o,g=e*c-r*o,_=n*l-s*a,x=n*c-r*a,m=s*c-r*l,M=h*b-d*p,E=h*v-u*p,T=h*y-f*p,I=d*v-u*b,A=d*y-f*b,R=u*y-f*v,C=S*R-w*A+g*I+_*T-x*E+m*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/C;return t[0]=(a*R-l*A+c*I)*P,t[1]=(s*A-n*R-r*I)*P,t[2]=(b*m-v*x+y*_)*P,t[3]=(u*x-d*m-f*_)*P,t[4]=(l*T-o*R-c*E)*P,t[5]=(e*R-s*T+r*E)*P,t[6]=(v*g-p*m-y*w)*P,t[7]=(h*m-u*g+f*w)*P,t[8]=(o*A-a*T+c*M)*P,t[9]=(n*T-e*A-r*M)*P,t[10]=(p*x-b*g+y*S)*P,t[11]=(d*g-h*x-f*S)*P,t[12]=(a*E-o*I-l*M)*P,t[13]=(e*I-n*E+s*M)*P,t[14]=(b*w-p*_-v*S)*P,t[15]=(h*_-d*w+u*S)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,b=o*h,v=o*d,y=a*d,S=l*c,w=l*h,g=l*d,_=n.x,x=n.y,m=n.z;return s[0]=(1-(b+y))*_,s[1]=(f+g)*_,s[2]=(p-w)*_,s[3]=0,s[4]=(f-g)*x,s[5]=(1-(u+y))*x,s[6]=(v+S)*x,s[7]=0,s[8]=(p+w)*m,s[9]=(v-S)*m,s[10]=(1-(u+b))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=hr.set(s[0],s[1],s[2]).length(),a=hr.set(s[4],s[5],s[6]).length(),l=hr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),fi.copy(this);let c=1/o,h=1/a,d=1/l;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=d,fi.elements[9]*=d,fi.elements[10]*=d,e.setFromRotationMatrix(fi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=ti,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,b;if(l)p=r/(o-r),b=o*r/(o-r);else if(a===ti)p=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===uo)p=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ti,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),p,b;if(l)p=1/(o-r),b=o/(o-r);else if(a===ti)p=-2/(o-r),b=-(o+r)/(o-r);else if(a===uo)p=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Rl.prototype.isMatrix4=!0;var Me=Rl,hr=new O,fi=new Me,dp=new O(0,0,0),fp=new O(1,1,1),ds=new O,ua=new O,On=new O,_u=new Me,Mu=new Un,gs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _u.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_u,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mu.setFromEuler(this),this.setFromQuaternion(Mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gs.DEFAULT_ORDER="XYZ";var po=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pp=0,bu=new O,ur=new Un,Ji=new Me,da=new O,eo=new O,mp=new O,gp=new Un,Su=new O(1,0,0),wu=new O(0,1,0),Eu=new O(0,0,1),Tu={type:"added"},xp={type:"removed"},dr={type:"childadded",child:null},l0={type:"childremoved",child:null},c0=!0,h0=!0,vi=class i extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Vo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new gs,n=new Un,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new Jt}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=c0,this.matrixWorldAutoUpdate=h0,this.matrixWorldNeedsUpdate=!1,this.layers=new po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.multiply(ur),this}rotateOnWorldAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.premultiply(ur),this}rotateX(t){return this.rotateOnAxis(Su,t)}rotateY(t){return this.rotateOnAxis(wu,t)}rotateZ(t){return this.rotateOnAxis(Eu,t)}translateOnAxis(t,e){return bu.copy(t).applyQuaternion(this.quaternion),this.position.add(bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Su,t)}translateY(t){return this.translateOnAxis(wu,t)}translateZ(t){return this.translateOnAxis(Eu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?da.copy(t):da.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(eo,da,this.up):Ji.lookAt(da,eo,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),ur.setFromRotationMatrix(Ji),this.quaternion.premultiply(ur.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tu),dr.child=t,this.dispatchEvent(dr),dr.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xp),l0.child=t,this.dispatchEvent(l0),l0.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tu),dr.child=t,this.dispatchEvent(dr),dr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,t,mp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,gp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),c0}static set DEFAULT_MATRIX_AUTO_UPDATE(t){zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),c0=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),h0}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),h0=t}};vi.DEFAULT_UP=new O(0,1,0);var Ve=class extends vi{constructor(){super(),this.isGroup=!0,this.type="Group"}},vp={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let b of t.hand.values()){let v=e.getJointPose(b,n),y=this._getHandJoint(c,b);v!==null&&(y.matrix.fromArray(v.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=v.radius),y.visible=v!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},Ds={h:0,s:0,l:0};function u0(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var pe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=op(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=u0(o,r,t+1/3),this.g=u0(o,r,t),this.b=u0(o,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Bn){function n(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Bn){let n=Nd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}copyLinearToSRGB(t){return this.r=Sr(t.r),this.g=Sr(t.g),this.b=Sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Bn){return ue.workingToColorSpace(Sn.copy(this),t),Math.round(ae(Sn.r*255,0,255))*65536+Math.round(ae(Sn.g*255,0,255))*256+Math.round(ae(Sn.b*255,0,255))}getHexString(t=Bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(Sn.copy(this),e);let n=Sn.r,s=Sn.g,r=Sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=Bn){ue.workingToColorSpace(Sn.copy(this),t);let e=Sn.r,n=Sn.g,s=Sn.b;return t!==Bn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+e,pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(pi),t.getHSL(Ds),pi.s===0&&(pi.h=Ds.h),Ds.s===0&&(Ds.h=pi.h);let n=i0(pi.h,Ds.h,e),s=i0(pi.s,Ds.s,e),r=i0(pi.l,Ds.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new pe;pe.NAMES=Nd;var ss=class extends vi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gs,this.environmentIntensity=1,this.environmentRotation=new gs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},mi=new O,ji=new O,d0=new O,Qi=new O,fr=new O,pr=new O,Au=new O,f0=new O,p0=new O,m0=new O,g0=new de,x0=new de,v0=new de,mo=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mi.subVectors(t,e),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){mi.subVectors(s,e),ji.subVectors(n,e),d0.subVectors(t,e);let o=mi.dot(mi),a=mi.dot(ji),l=mi.dot(d0),c=ji.dot(ji),h=ji.dot(d0),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qi.x),l.addScaledVector(o,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return g0.setScalar(0),x0.setScalar(0),v0.setScalar(0),g0.fromBufferAttribute(t,e),x0.fromBufferAttribute(t,n),v0.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(g0,r.x),o.addScaledVector(x0,r.y),o.addScaledVector(v0,r.z),o}static isFrontFacing(t,e,n,s){return mi.subVectors(n,e),ji.subVectors(t,e),mi.cross(ji).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),mi.cross(ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;fr.subVectors(s,n),pr.subVectors(r,n),f0.subVectors(t,n);let l=fr.dot(f0),c=pr.dot(f0);if(l<=0&&c<=0)return e.copy(n);p0.subVectors(t,s);let h=fr.dot(p0),d=pr.dot(p0);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(fr,o);m0.subVectors(t,r);let f=fr.dot(m0),p=pr.dot(m0);if(p>=0&&f<=p)return e.copy(r);let b=f*c-l*p;if(b<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(pr,a);let v=h*p-f*d;if(v<=0&&d-h>=0&&f-p>=0)return Au.subVectors(r,s),a=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(Au,a);let y=1/(v+b+u);return o=b*y,a=u*y,e.copy(n).addScaledVector(fr,o).addScaledVector(pr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xs=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gi):gi.fromBufferAttribute(r,o),gi.applyMatrix4(t.matrixWorld),this.expandByPoint(gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)),fa.applyMatrix4(t.matrixWorld),this.union(fa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,gi),gi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(no),pa.subVectors(this.max,no),mr.subVectors(t.a,no),gr.subVectors(t.b,no),xr.subVectors(t.c,no),!y0(yp,mr,gr,xr,pa)))return!1;fs.subVectors(gr,mr),ps.subVectors(xr,gr),Ns.subVectors(mr,xr);let e=[0,-fs.z,fs.y,0,-ps.z,ps.y,0,-Ns.z,Ns.y,fs.z,0,-fs.x,ps.z,0,-ps.x,Ns.z,0,-Ns.x,-fs.y,fs.x,0,-ps.y,ps.x,0,-Ns.y,Ns.x,0];return y0(e,mr,gr,xr,pa)?(ma.crossVectors(fs,ps),e=[ma.x,ma.y,ma.z],y0(e,mr,gr,xr,pa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ts=[new O,new O,new O,new O,new O,new O,new O,new O],gi=new O,fa=new xs,mr=new O,gr=new O,xr=new O,fs=new O,ps=new O,Ns=new O,no=new O,pa=new O,ma=new O,Us=new O,yp=[1,0,0,0,1,0,0,0,1];function y0(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Us.fromArray(i,r);let a=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),l=t.dot(Us),c=e.dot(Us),h=n.dot(Us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qe=new O,ga=new gt,_p=0,fn=class extends ki{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_p++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cd,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=t!==void 0?hh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ga.fromBufferAttribute(this,e),ga.applyMatrix3(t),this.setXY(e,ga.x,ga.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ap(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):lp(t,this.array)}};var go=class extends fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var xo=class extends fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Lt=class extends fn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Mp=new xs,io=new O,_0=new O,ks=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Mp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;io.subVectors(t,this.center);let e=io.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(io,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_0.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(io.copy(t.center).add(_0)),this.expandByPoint(io.copy(t.center).sub(_0))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},bp=0,Qn=new Me,M0=new vi,vr=new O,kn=new xs,so=new xs,Ni=new O,xa=new O,va=new O,me=class i extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Vo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ip(t)?xo:go)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,n){return Qn.makeTranslation(t,e,n),this.applyMatrix4(Qn),this}scale(t,e,n){return Qn.makeScale(t,e,n),this.applyMatrix4(Qn),this}lookAt(t){return M0.lookAt(t),M0.updateMatrix(),this.applyMatrix4(M0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Lt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(xa.addVectors(this.boundingBox.min,kn.min),va.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(xa),this.boundingBox.expandByPoint(va)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ks);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];so.setFromBufferAttribute(a),this.morphTargetsRelative?(xa.addVectors(kn.min,so.min),va.addVectors(kn.max,so.max),kn.expandByPoint(xa),kn.expandByPoint(va)):(kn.expandByPoint(so.min),kn.expandByPoint(so.max))}kn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ni.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ni));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ni.fromBufferAttribute(a,c),l&&(vr.fromBufferAttribute(t,c),Ni.add(vr)),s=Math.max(s,n.distanceToSquared(Ni))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new fn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)a[E]=new O,l[E]=new O;let h=new O,d=new O,u=new O,f=new gt,p=new gt,b=new gt,v=new O,y=new O;function S(E,T,I){c[E]=c[T]=c[I]=1,h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,T),u.fromBufferAttribute(n,I),f.fromBufferAttribute(r,E),p.fromBufferAttribute(r,T),b.fromBufferAttribute(r,I),d.sub(h),u.sub(h),p.sub(f),b.sub(f);let A=1/(p.x*b.y-b.x*p.y);isFinite(A)&&(v.copy(d).multiplyScalar(b.y).addScaledVector(u,-p.y).multiplyScalar(A),y.copy(u).multiplyScalar(p.x).addScaledVector(d,-b.x).multiplyScalar(A),a[E].add(v),a[T].add(v),a[I].add(v),l[E].add(y),l[T].add(y),l[I].add(y))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let E=0,T=w.length;E<T;++E){let I=w[E],A=I.start,R=I.count;for(let C=A,P=Math.min(t.count,A+R);C<P;C+=3)S(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let g=new O,_=new O,x=new O,m=new O;function M(E){x.fromBufferAttribute(s,E),m.copy(x);let T=a[E];g.copy(T),g.sub(x.multiplyScalar(x.dot(T))).normalize(),g.lengthSq()===0&&(Math.abs(m.x)<.9?g.set(1,0,0):g.set(0,1,0),g.crossVectors(m,g).normalize()),_.crossVectors(m,T);let A=_.dot(l[E])<0?-1:1;o.setXYZW(E,g.x,g.y,g.z,A)}for(let E=0,T=n.count;E<T;++E)c[E]&&M(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,d=new O;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),b=t.getX(u+1),v=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,b),o.fromBufferAttribute(e,v),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,v),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ni.fromBufferAttribute(t,e),Ni.normalize(),t.setXYZ(e,Ni.x,Ni.y,Ni.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let b=0,v=l.length;b<v;b++){a.isInterleavedBufferAttribute?f=l[b]*a.data.stride+a.offset:f=l[b]*h;for(let y=0;y<h;y++)u[p++]=c[f++]}return new fn(u,h,d)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var b0=new O,Sp=new O,wp=new Jt,xi=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=b0.subVectors(n,e).cross(Sp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(b0),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||wp.getNormalMatrix(t),s=this.coplanarPoint(b0).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ep=0,vs=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Vo(),this.name="",this.type="Material",this.blending=bs,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=H0,this.blendDst=G0,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ha,this.stencilZFail=Ha,this.stencilZPass=Ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new pe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new xi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var es=new O,S0=new O,ya=new O,_a=new O,vo=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,es)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=es.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(es.copy(this.origin).addScaledVector(this.direction,e),es.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){S0.copy(t).add(e).multiplyScalar(.5),ya.copy(e).sub(t).normalize(),_a.copy(this.origin).sub(S0);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ya),a=_a.dot(this.direction),l=-_a.dot(ya),c=_a.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let b=1/h;d*=b,u*=b,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(S0).addScaledVector(ya,u),f}intersectSphere(t,e){if(t.radius<0)return null;es.subVectors(t.center,this.origin);let n=es.dot(this.direction),s=es.dot(es)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,es)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,b=e.y-o.y,v=e.z-o.z,y=n.x-o.x,S=n.y-o.y,w=n.z-o.z,g=Math.abs(l),_=Math.abs(c),x=Math.abs(h),m,M,E,T,I,A,R,C,P,N,U,G;if(g>=_&&g>=x?(E=l,A=d,P=p,G=y,l>=0?(m=c,M=h,T=u,I=f,R=b,C=v,N=S,U=w):(m=h,M=c,T=f,I=u,R=v,C=b,N=w,U=S)):_>=x?(E=c,A=u,P=b,G=S,c>=0?(m=h,M=l,T=f,I=d,R=v,C=p,N=w,U=y):(m=l,M=h,T=d,I=f,R=p,C=v,N=y,U=w)):(E=h,A=f,P=v,G=w,h>=0?(m=l,M=c,T=d,I=u,R=p,C=b,N=y,U=S):(m=c,M=l,T=u,I=d,R=b,C=p,N=S,U=y)),E===0)return null;let B=m/E,W=M/E,J=1/E,et=T-B*A,Tt=I-W*A,Y=R-B*P,st=C-W*P,ht=N-B*G,Rt=U-W*G,dt=ht*st-Rt*Y,Vt=et*Rt-Tt*ht,le=Y*Tt-st*et;if(s){if(dt<0||Vt<0||le<0)return null}else if((dt<0||Vt<0||le<0)&&(dt>0||Vt>0||le>0))return null;let It=dt+Vt+le;if(It===0)return null;let Ot=J*(dt*A+Vt*P+le*G);return(It>0?Ot<0:Ot>0)?null:this.at(Ot/It,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nl=class extends vs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gs,this.combine=V0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ru=new Me,Fs=new vo,Ma=new ks,Cu=new O,ba=new O,Sa=new O,wa=new O,Pu=new O,Iu=new O,Lu=new O,Ea=new gt,Ta=new gt,Aa=new gt,w0=new de,Ra=new de,Du=new O,Ca=new O,jt=class extends vi{constructor(t=new me,e=new nl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ra.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(w0.fromBufferAttribute(o[c],e),a?Ra.addScaledVector(w0,d):Ra.addScaledVector(w0.sub(n),d))}n.add(Ra)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(r),Fs.copy(t.ray).recast(t.near),!(Ma.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(Ma,Cu)===null||Fs.origin.distanceToSquared(Cu)>(t.far-t.near)**2))&&(Ru.copy(r).invert(),Fs.copy(t.ray).applyMatrix4(Ru),!(n.boundingBox!==null&&Fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,b=u.length;p<b;p++){let v=u[p],y=o[v.materialIndex],S=Math.max(v.start,f.start),w=Math.min(a.count,Math.min(v.start+v.count,f.start+f.count));for(let g=S,_=w;g<_;g+=3){let x=a.getX(g),m=a.getX(g+1),M=a.getX(g+2);s=Pa(this,y,t,n,c,h,d,x,m,M),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),b=Math.min(a.count,f.start+f.count);for(let v=p,y=b;v<y;v+=3){let S=a.getX(v),w=a.getX(v+1),g=a.getX(v+2);s=Pa(this,o,t,n,c,h,d,S,w,g),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,b=u.length;p<b;p++){let v=u[p],y=o[v.materialIndex],S=Math.max(v.start,f.start),w=Math.min(l.count,Math.min(v.start+v.count,f.start+f.count));for(let g=S,_=w;g<_;g+=3){let x=g,m=g+1,M=g+2;s=Pa(this,y,t,n,c,h,d,x,m,M),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let v=p,y=b;v<y;v+=3){let S=v,w=v+1,g=v+2;s=Pa(this,o,t,n,c,h,d,S,w,g),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};function Tp(i,t,e,n,s,r,o,a){let l;if(t.side===pn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Gi,a),l===null)return null;Ca.copy(a),Ca.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ca);return c<e.near||c>e.far?null:{distance:c,point:Ca.clone(),object:i}}function Pa(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ba),i.getVertexAttribute("position",l,Sa),i.getVertexAttribute("position",c,wa);let h=Tp(i,t,e,n,ba,Sa,wa,Du);if(h){let d=new O;mo.getBarycoord(Du,ba,Sa,wa,d),s&&(i.getVertexAttribute("uv",a,Ea),i.getVertexAttribute("uv",l,Ta),i.getVertexAttribute("uv",c,Aa),h.uv=new gt().addScaledVector(Ea,d.x).addScaledVector(Ta,d.y).addScaledVector(Aa,d.z)),r&&(i.getVertexAttribute("uv1",a,Ea),i.getVertexAttribute("uv1",l,Ta),i.getVertexAttribute("uv1",c,Aa),h.uv1=new gt().addScaledVector(Ea,d.x).addScaledVector(Ta,d.y).addScaledVector(Aa,d.z)),o&&(i.getVertexAttribute("normal",a,Pu),i.getVertexAttribute("normal",l,Iu),i.getVertexAttribute("normal",c,Lu),h.normal=new O().addScaledVector(Pu,d.x).addScaledVector(Iu,d.y).addScaledVector(Lu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new O,materialIndex:0};mo.getNormal(ba,Sa,wa,u.normal),h.face=u,h.barycoord=d}return h}var Rn=class extends wn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Fe,h=Fe,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Te=class extends fn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var zs=new ks,Ap=new gt(.5,.5),Ia=new O,Bs=class{constructor(t=new xi,e=new xi,n=new xi,s=new xi,r=new xi,o=new xi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],b=r[9],v=r[10],y=r[11],S=r[12],w=r[13],g=r[14],_=r[15];if(s[0].setComponents(c-o,f-h,y-p,_-S).normalize(),s[1].setComponents(c+o,f+h,y+p,_+S).normalize(),s[2].setComponents(c+a,f+d,y+b,_+w).normalize(),s[3].setComponents(c-a,f-d,y-b,_-w).normalize(),n)s[4].setComponents(l,u,v,g).normalize(),s[5].setComponents(c-l,f-u,y-v,_-g).normalize();else if(s[4].setComponents(c-l,f-u,y-v,_-g).normalize(),e===ti)s[5].setComponents(c+l,f+u,y+v,_+g).normalize();else if(e===uo)s[5].setComponents(l,u,v,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(t){zs.center.set(0,0,0);let e=Ap.distanceTo(t.center);return zs.radius=.7071067811865476+e,zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ia.x=s.normal.x>0?t.max.x:t.min.x,Ia.y=s.normal.y>0?t.max.y:t.min.y,Ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nu=new Me,il=class i{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Nu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bs),n[s].setFromProjectionMatrix(Nu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Bs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Cr=class extends vs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},sl=new O,rl=new O,Uu=new Me,ro=new vo,La=new ks,E0=new O,Fu=new O,Pr=class extends vi{constructor(t=new me,e=new Cr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)sl.fromBufferAttribute(e,s-1),rl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=sl.distanceTo(rl);t.setAttribute("lineDistance",new Lt(n,1))}else Wt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(s),La.radius+=r,t.ray.intersectsSphere(La)===!1)return;Uu.copy(s).invert(),ro.copy(t.ray).applyMatrix4(Uu);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let b=f,v=p-1;b<v;b+=c){let y=h.getX(b),S=h.getX(b+1),w=Da(this,t,ro,l,y,S,b);w&&e.push(w)}if(this.isLineLoop){let b=h.getX(p-1),v=h.getX(f),y=Da(this,t,ro,l,b,v,p-1);y&&e.push(y)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let b=f,v=p-1;b<v;b+=c){let y=Da(this,t,ro,l,b,b+1,b);y&&e.push(y)}if(this.isLineLoop){let b=Da(this,t,ro,l,p-1,f,p-1);b&&e.push(b)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Da(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(sl.fromBufferAttribute(a,s),rl.fromBufferAttribute(a,r),e.distanceSqToSegment(sl,rl,E0,Fu)>n)return;E0.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(E0);if(!(c<t.near||c>t.far))return{distance:c,point:Fu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var zu=new O,Ou=new O,yo=class extends Pr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)zu.fromBufferAttribute(e,s),Ou.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+zu.distanceTo(Ou);t.setAttribute("lineDistance",new Lt(n,1))}else Wt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var _o=class extends wn{constructor(t=[],e=rs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Mo=class extends wn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Cn=class extends wn{constructor(t,e,n=mn,s,r,o,a=Fe,l=Fe,c,h=Oi,d=1){if(h!==Oi&&h!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},bo=class extends Cn{constructor(t,e=mn,n=rs,s,r,o=Fe,a=Fe,l,c=Oi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},So=class extends wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ei=class i extends me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(h,3)),this.setAttribute("uv",new Lt(d,2));function p(b,v,y,S,w,g,_,x,m,M,E){let T=g/m,I=_/M,A=g/2,R=_/2,C=x/2,P=m+1,N=M+1,U=0,G=0,B=new O;for(let W=0;W<N;W++){let J=W*I-R;for(let et=0;et<P;et++){let Tt=et*T-A;B[b]=Tt*S,B[v]=J*w,B[y]=C,c.push(B.x,B.y,B.z),B[b]=0,B[v]=0,B[y]=x>0?1:-1,h.push(B.x,B.y,B.z),d.push(et/m),d.push(1-W/M),U+=1}}for(let W=0;W<M;W++)for(let J=0;J<m;J++){let et=u+J+P*W,Tt=u+J+P*(W+1),Y=u+(J+1)+P*(W+1),st=u+(J+1)+P*W;l.push(et,Tt,st),l.push(Tt,Y,st),G+=6}a.addGroup(f,G,E),f+=G,u+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var cn=class i extends me{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,b=[],v=n/2,y=0;S(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Lt(d,3)),this.setAttribute("normal",new Lt(u,3)),this.setAttribute("uv",new Lt(f,2));function S(){let g=new O,_=new O,x=0,m=(e-t)/n;for(let M=0;M<=r;M++){let E=[],T=M/r,I=T*(e-t)+t;for(let A=0;A<=s;A++){let R=A/s,C=R*l+a,P=Math.sin(C),N=Math.cos(C);_.x=I*P,_.y=-T*n+v,_.z=I*N,d.push(_.x,_.y,_.z),g.set(P,m,N).normalize(),u.push(g.x,g.y,g.z),f.push(R,1-T),E.push(p++)}b.push(E)}for(let M=0;M<s;M++)for(let E=0;E<r;E++){let T=b[E][M],I=b[E+1][M],A=b[E+1][M+1],R=b[E][M+1];(t>0||E!==0)&&(h.push(T,I,R),x+=3),(e>0||E!==r-1)&&(h.push(I,A,R),x+=3)}c.addGroup(y,x,0),y+=x}function w(g){let _=p,x=new gt,m=new O,M=0,E=g===!0?t:e,T=g===!0?1:-1;for(let A=1;A<=s;A++)d.push(0,v*T,0),u.push(0,T,0),f.push(.5,.5),p++;let I=p;for(let A=0;A<=s;A++){let C=A/s*l+a,P=Math.cos(C),N=Math.sin(C);m.x=E*N,m.y=v*T,m.z=E*P,d.push(m.x,m.y,m.z),u.push(0,T,0),x.x=P*.5+.5,x.y=N*.5*T+.5,f.push(x.x,x.y),p++}for(let A=0;A<s;A++){let R=_+A,C=I+A;g===!0?h.push(C,C+1,R):h.push(C+1,C,R),M+=3}c.addGroup(y,M,g===!0?1:2),y+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Hs=class i extends cn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ol=class i extends me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Lt(r,3)),this.setAttribute("normal",new Lt(r.slice(),3)),this.setAttribute("uv",new Lt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let w=new O,g=new O,_=new O;for(let x=0;x<e.length;x+=3)f(e[x+0],w),f(e[x+1],g),f(e[x+2],_),l(w,g,_,S)}function l(S,w,g,_){let x=_+1,m=[];for(let M=0;M<=x;M++){m[M]=[];let E=S.clone().lerp(g,M/x),T=w.clone().lerp(g,M/x),I=x-M;for(let A=0;A<=I;A++)A===0&&M===x?m[M][A]=E:m[M][A]=E.clone().lerp(T,A/I)}for(let M=0;M<x;M++)for(let E=0;E<2*(x-M)-1;E++){let T=Math.floor(E/2);E%2===0?(u(m[M][T+1]),u(m[M+1][T]),u(m[M][T])):(u(m[M][T+1]),u(m[M+1][T+1]),u(m[M+1][T]))}}function c(S){let w=new O;for(let g=0;g<r.length;g+=3)w.x=r[g+0],w.y=r[g+1],w.z=r[g+2],w.normalize().multiplyScalar(S),r[g+0]=w.x,r[g+1]=w.y,r[g+2]=w.z}function h(){let S=new O;for(let w=0;w<r.length;w+=3){S.x=r[w+0],S.y=r[w+1],S.z=r[w+2];let g=v(S)/2/Math.PI+.5,_=y(S)/Math.PI+.5;o.push(g,1-_)}p(),d()}function d(){for(let S=0;S<o.length;S+=6){let w=o[S+0],g=o[S+2],_=o[S+4],x=Math.max(w,g,_),m=Math.min(w,g,_);x>.9&&m<.1&&(w<.2&&(o[S+0]+=1),g<.2&&(o[S+2]+=1),_<.2&&(o[S+4]+=1))}}function u(S){r.push(S.x,S.y,S.z)}function f(S,w){let g=S*3;w.x=t[g+0],w.y=t[g+1],w.z=t[g+2]}function p(){let S=new O,w=new O,g=new O,_=new O,x=new gt,m=new gt,M=new gt;for(let E=0,T=0;E<r.length;E+=9,T+=6){S.set(r[E+0],r[E+1],r[E+2]),w.set(r[E+3],r[E+4],r[E+5]),g.set(r[E+6],r[E+7],r[E+8]),x.set(o[T+0],o[T+1]),m.set(o[T+2],o[T+3]),M.set(o[T+4],o[T+5]),_.copy(S).add(w).add(g).divideScalar(3);let I=v(_);b(x,T+0,S,I),b(m,T+2,w,I),b(M,T+4,g,I)}}function b(S,w,g,_){_<0&&S.x===1&&(o[w]=S.x-1),g.x===0&&g.z===0&&(o[w]=_/2/Math.PI+.5)}function v(S){return Math.atan2(S.z,-S.x)}function y(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new gt:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],o=[],a=new O,l=new Me;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ae(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ae(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},wo=class extends ni{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},al=class extends wo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function uh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ku=new O,Bu=new O,T0=new uh,A0=new uh,R0=new uh,Gs=class extends ni{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Bu.subVectors(s[0],s[1]).add(s[0]),c=Bu);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ku.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ku),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),b=Math.pow(d.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(h),f);b<1e-4&&(b=1),p<1e-4&&(p=b),v<1e-4&&(v=b),T0.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,b,v),A0.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,b,v),R0.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,b,v)}else this.curveType==="catmullrom"&&(T0.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),A0.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),R0.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(T0.calc(l),A0.calc(l),R0.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Hu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Rp(i,t){let e=1-i;return e*e*t}function Cp(i,t){return 2*(1-i)*i*t}function Pp(i,t){return i*i*t}function ao(i,t,e,n){return Rp(i,t)+Cp(i,e)+Pp(i,n)}function Ip(i,t){let e=1-i;return e*e*e*t}function Lp(i,t){let e=1-i;return 3*e*e*i*t}function Dp(i,t){return 3*(1-i)*i*i*t}function Np(i,t){return i*i*i*t}function lo(i,t,e,n,s){return Ip(i,t)+Lp(i,e)+Dp(i,n)+Np(i,s)}var ll=class extends ni{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(lo(t,s.x,r.x,o.x,a.x),lo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cl=class extends ni{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(lo(t,s.x,r.x,o.x,a.x),lo(t,s.y,r.y,o.y,a.y),lo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},hl=class extends ni{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ul=class extends ni{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dl=class extends ni{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ao(t,s.x,r.x,o.x),ao(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eo=class extends ni{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ao(t,s.x,r.x,o.x),ao(t,s.y,r.y,o.y),ao(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fl=class extends ni{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Hu(a,l.x,c.x,h.x,d.x),Hu(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},Up=Object.freeze({__proto__:null,ArcCurve:al,CatmullRomCurve3:Gs,CubicBezierCurve:ll,CubicBezierCurve3:cl,EllipseCurve:wo,LineCurve:hl,LineCurve3:ul,QuadraticBezierCurve:dl,QuadraticBezierCurve3:Eo,SplineCurve:fl});function Fp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ud(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Hp(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,d=l;for(let u=e;u<s;u+=e){let f=i[u],p=i[u+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return To(r,o,e,a,l,c,0),o}function Ud(i,t,e,n,s){let r;if(s===jp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Gu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Gu(o/n|0,i[o],i[o+1],r);return r&&Ir(r,r.next)&&(Ro(r),r=r.next),r}function Vs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ir(e,e.next)||Ge(e.prev,e,e.next)===0)){if(Ro(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function To(i,t,e,n,s,r,o){if(!i)return;!o&&r&&qp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Op(i,n,s,r):zp(i)){t.push(l.i,i.i,c.i),Ro(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=kp(Vs(i),t),To(i,t,e,n,s,r,2)):o===2&&Bp(i,t,e,n,s,r):To(Vs(i),t,e,n,s,r,1);break}}}function zp(i){let t=i.prev,e=i,n=i.next;if(Ge(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&oo(s,a,r,l,o,c,p.x,p.y)&&Ge(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Op(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ge(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),p=Math.min(h,d,u),b=Math.max(a,l,c),v=Math.max(h,d,u),y=D0(f,p,t,e,n),S=D0(b,v,t,e,n),w=i.prevZ,g=i.nextZ;for(;w&&w.z>=y&&g&&g.z<=S;){if(w.x>=f&&w.x<=b&&w.y>=p&&w.y<=v&&w!==s&&w!==o&&oo(a,h,l,d,c,u,w.x,w.y)&&Ge(w.prev,w,w.next)>=0||(w=w.prevZ,g.x>=f&&g.x<=b&&g.y>=p&&g.y<=v&&g!==s&&g!==o&&oo(a,h,l,d,c,u,g.x,g.y)&&Ge(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;w&&w.z>=y;){if(w.x>=f&&w.x<=b&&w.y>=p&&w.y<=v&&w!==s&&w!==o&&oo(a,h,l,d,c,u,w.x,w.y)&&Ge(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;g&&g.z<=S;){if(g.x>=f&&g.x<=b&&g.y>=p&&g.y<=v&&g!==s&&g!==o&&oo(a,h,l,d,c,u,g.x,g.y)&&Ge(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function kp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ir(n,s)&&zd(n,e,e.next,s)&&Ao(n,s)&&Ao(s,n)&&(t.push(n.i,e.i,s.i),Ro(e),Ro(e.next),e=i=s),e=e.next}while(e!==i);return Vs(e)}function Bp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Zp(o,a)){let l=Od(o,a);o=Vs(o,o.next),l=Vs(l,l.next),To(o,t,e,n,s,r,0),To(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Hp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Ud(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push($p(c))}s.sort(Gp);for(let r=0;r<s.length;r++)e=Vp(s[r],e);return e}function Gp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Vp(i,t){let e=Wp(i,t);if(!e)return t;let n=Od(e,i);return Vs(n,n.next),Vs(e,e.next)}function Wp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Ir(i,e))return e;do{if(Ir(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Fd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Ao(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&Xp(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function Xp(i,t){return Ge(i.prev,i,t.prev)<0&&Ge(t.next,i,i.next)<0}function qp(i,t,e,n){let s=i;do s.z===0&&(s.z=D0(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Yp(s)}function Yp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function D0(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function $p(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Fd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function oo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Fd(i,t,e,n,s,r,o,a)}function Zp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Kp(i,t)&&(Ao(i,t)&&Ao(t,i)&&Jp(i,t)&&(Ge(i.prev,i,t.prev)||Ge(i,t.prev,t))||Ir(i,t)&&Ge(i.prev,i,i.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ir(i,t){return i.x===t.x&&i.y===t.y}function zd(i,t,e,n){let s=Ua(Ge(i,t,e)),r=Ua(Ge(i,t,n)),o=Ua(Ge(e,n,i)),a=Ua(Ge(e,n,t));return!!(s!==r&&o!==a||s===0&&Na(i,e,t)||r===0&&Na(i,n,t)||o===0&&Na(e,i,n)||a===0&&Na(e,t,n))}function Na(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ua(i){return i>0?1:i<0?-1:0}function Kp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&zd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ao(i,t){return Ge(i.prev,i,i.next)<0?Ge(i,t,i.next)>=0&&Ge(i,i.prev,t)>=0:Ge(i,t,i.prev)<0||Ge(i,i.next,t)<0}function Jp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Od(i,t){let e=N0(i.i,i.x,i.y),n=N0(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Gu(i,t,e,n){let s=N0(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ro(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function N0(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var U0=class{static triangulate(t,e,n=2){return Fp(t,e,n)}},Bi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Vu(t),Wu(n,t);let o=t.length;e.forEach(Vu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Wu(n,e[l]);let a=U0.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Vu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Wu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Lr=class i extends ol{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Co=class i extends me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],b=[],v=[];for(let y=0;y<h;y++){let S=y*u-o;for(let w=0;w<c;w++){let g=w*d-r;p.push(g,-S,0),b.push(0,0,1),v.push(w/a),v.push(1-y/l)}}for(let y=0;y<l;y++)for(let S=0;S<a;S++){let w=S+c*y,g=S+c*(y+1),_=S+1+c*(y+1),x=S+1+c*y;f.push(w,g,x),f.push(g,_,x)}this.setIndex(f),this.setAttribute("position",new Lt(p,3)),this.setAttribute("normal",new Lt(b,3)),this.setAttribute("uv",new Lt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var yi=class i extends me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new O,u=new O,f=[],p=[],b=[],v=[];for(let y=0;y<=n;y++){let S=[],w=y/n,g=o+w*a,_=t*Math.cos(g),x=Math.sqrt(t*t-_*_),m=0;y===0&&o===0?m=.5/e:y===n&&l===Math.PI&&(m=-.5/e);for(let M=0;M<=e;M++){let E=M/e,T=s+E*r;d.x=-x*Math.cos(T),d.y=_,d.z=x*Math.sin(T),p.push(d.x,d.y,d.z),u.copy(d).normalize(),b.push(u.x,u.y,u.z),v.push(E+m,1-w),S.push(c++)}h.push(S)}for(let y=0;y<n;y++)for(let S=0;S<e;S++){let w=h[y][S+1],g=h[y][S],_=h[y+1][S],x=h[y+1][S+1];(y!==0||o>0)&&f.push(w,g,x),(y!==n-1||l<Math.PI)&&f.push(g,_,x)}this.setIndex(f),this.setAttribute("position",new Lt(p,3)),this.setAttribute("normal",new Lt(b,3)),this.setAttribute("uv",new Lt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Dr=class i extends me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new O,f=new O,p=new O;for(let b=0;b<=n;b++){let v=o+b/n*a;for(let y=0;y<=s;y++){let S=y/s*r;f.x=(t+e*Math.cos(v))*Math.cos(S),f.y=(t+e*Math.cos(v))*Math.sin(S),f.z=e*Math.sin(v),c.push(f.x,f.y,f.z),u.x=t*Math.cos(S),u.y=t*Math.sin(S),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(y/s),d.push(b/n)}}for(let b=1;b<=n;b++)for(let v=1;v<=s;v++){let y=(s+1)*b+v-1,S=(s+1)*(b-1)+v-1,w=(s+1)*(b-1)+v,g=(s+1)*b+v;l.push(y,S,g),l.push(S,w,g)}this.setIndex(l),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(h,3)),this.setAttribute("uv",new Lt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Nr=class i extends me{constructor(t=new Eo(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,l=new O,c=new gt,h=new O,d=[],u=[],f=[],p=[];b(),this.setIndex(p),this.setAttribute("position",new Lt(d,3)),this.setAttribute("normal",new Lt(u,3)),this.setAttribute("uv",new Lt(f,2));function b(){for(let w=0;w<e;w++)v(w);v(r===!1?e:0),S(),y()}function v(w){h=t.getPointAt(w/e,h);let g=o.normals[w],_=o.binormals[w];for(let x=0;x<=s;x++){let m=x/s*Math.PI*2,M=Math.sin(m),E=-Math.cos(m);l.x=E*g.x+M*_.x,l.y=E*g.y+M*_.y,l.z=E*g.z+M*_.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function y(){for(let w=1;w<=e;w++)for(let g=1;g<=s;g++){let _=(s+1)*(w-1)+(g-1),x=(s+1)*w+(g-1),m=(s+1)*w+g,M=(s+1)*(w-1)+g;p.push(_,x,M),p.push(x,m,M)}}function S(){for(let w=0;w<=e;w++)for(let g=0;g<=s;g++)c.x=w/e,c.y=g/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Up[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Zs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Xu(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Xu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Tn(i){let t={};for(let e=0;e<i.length;e++){let n=Zs(i[e]);for(let s in n)t[s]=n[s]}return t}function Xu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Qp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function dh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var kd={clone:Zs,merge:Tn},tm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends vs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tm,this.fragmentShader=em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zs(t.uniforms),this.uniformsGroups=Qp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new pe().setHex(s.value);break;case"v2":this.uniforms[n].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new de().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},pl=class extends Hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ml=class extends vs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gl=class extends vs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function yr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Fa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ys=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xl=class extends ys{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:P0,endingEnd:P0}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case I0:r=t,a=2*e-n;break;case L0:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case I0:o=t,l=2*n-e;break;case L0:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),b=p*p,v=b*p,y=-u*v+2*u*b-u*p,S=(1+u)*v+(-1.5-2*u)*b+(-.5+u)*p+1,w=(-1-f)*v+(1.5+f)*b+.5*p,g=f*v-f*b;for(let _=0;_!==a;++_)r[_]=y*o[h+_]+S*o[c+_]+w*o[l+_]+g*o[d+_];return r}},vl=class extends ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},yl=class extends ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_l=class extends ys{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(s-e),b=1-p;for(let v=0;v!==a;++v)r[v]=o[c+v]*b+o[l+v]*p;return r}let u=a*2,f=t-1;for(let p=0;p!==a;++p){let b=o[c+p],v=o[l+p],y=f*u+p*2,S=d[y],w=d[y+1],g=t*u+p*2,_=h[g],x=h[g+1],m=im(n,e,S,_,s);r[p]=Bd(m,b,w,x,v)}return r}};function Bd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function nm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function im(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Bd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=nm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yr(e,this.TimeBufferType),this.values=yr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:yr(t.times,Array),values:yr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Fa(t.settings)&&(n.settings={inTangents:yr(t.settings.inTangents,Array),outTangents:yr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new _l(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case co:e=this.InterpolantFactoryMethodDiscrete;break;case Ja:e=this.InterpolantFactoryMethodLinear;break;case Ba:e=this.InterpolantFactoryMethodSmooth;break;case C0:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return co;case this.InterpolantFactoryMethodLinear:return Ja;case this.InterpolantFactoryMethodSmooth:return Ba;case this.InterpolantFactoryMethodBezier:return C0}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Fa(this.settings)&&(qu(this.settings.inTangents,t),qu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Fa(this.settings)&&(Yu(this.settings.inTangents,t),Yu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Zt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&rp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ba,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let b=e[d+p];if(b!==e[u+p]||b!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Fa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function qu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Yu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=Ja;var _s=class extends Gn{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=co;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};Ml.prototype.ValueTypeName="color";var bl=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};bl.prototype.ValueTypeName="number";var Sl=class extends ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Un.slerpFlat(r,0,o,c-a,o,c,l);return r}},Po=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}};Po.prototype.ValueTypeName="quaternion";Po.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends Gn{constructor(t,e,n){super(t,e,n)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=co;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};wl.prototype.ValueTypeName="vector";var Ga={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&($u(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!$u(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function $u(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var El=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hd=new El,Ur=class{constructor(t){this.manager=t!==void 0?t:Hd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ur.DEFAULT_MATERIAL_NAME="__DEFAULT";var _r=new WeakMap,Tl=class extends Ur{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ga.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let d=_r.get(o);d===void 0&&(d=[],_r.set(o,d)),d.push({onLoad:e,onError:s})}return o}let a=Er("img");function l(){h(),e&&e(this);let d=_r.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}_r.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),Ga.remove(`image:${t}`);let u=_r.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(d)}_r.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ga.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Io=class extends Ur{constructor(t){super(t)}load(t,e,n,s){let r=new wn,o=new Tl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var za=new O,Oa=new Un,Ui=new O,Lo=class extends vi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(za,Oa,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Oa,Ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(za,Oa,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Oa,Ui.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ms=new O,Zu=new gt,Ku=new gt,tn=class extends Lo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ja*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(n0*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ja*2*Math.atan(Math.tan(n0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ms.x,ms.y).multiplyScalar(-t/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-t/ms.z)}getViewSize(t,e){return this.getViewBounds(t,Zu,Ku),e.subVectors(Ku,Zu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(n0*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Hi=class extends Lo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var qe=class extends me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Mr=-90,br=1,Fr=class extends vi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(Mr,br,t,e);s.layers=this.layers,this.add(s);let r=new tn(Mr,br,t,e);r.layers=this.layers,this.add(r);let o=new tn(Mr,br,t,e);o.layers=this.layers,this.add(o);let a=new tn(Mr,br,t,e);a.layers=this.layers,this.add(a);let l=new tn(Mr,br,t,e);l.layers=this.layers,this.add(l);let c=new tn(Mr,br,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===uo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Al=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var fh="\\[\\]\\.:\\/",sm=new RegExp("["+fh+"]","g"),ph="[^"+fh+"]",rm="[^"+fh.replace("\\.","")+"]",om=/((?:WC+[\/:])*)/.source.replace("WC",ph),am=/(WCOD+)?/.source.replace("WCOD",rm),lm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),cm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),hm=new RegExp("^"+om+am+lm+cm+"$"),um=["material","materials","bones","map"],ka=["__proto__","constructor","prototype"],F0=class{constructor(t,e,n){let s=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sm,"")}static parseTrackName(t){let e=hm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);um.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ka.includes(n)||ka.includes(e.objectIndex)||ka.includes(s)||ka.includes(r)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=F0;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gv=new Float32Array(1);var _h=class _h{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};_h.prototype.isMatrix2=!0;var z0=_h;function mh(i,t,e,n){let s=dm(n);switch(e){case ih:return i*t;case Fo:return i*t/s.components*s.byteLength;case Dl:return i*t/s.components*s.byteLength;case Wi:return i*t*2/s.components*s.byteLength;case Nl:return i*t*2/s.components*s.byteLength;case sh:return i*t*3/s.components*s.byteLength;case _i:return i*t*4/s.components*s.byteLength;case Ul:return i*t*4/s.components*s.byteLength;case zo:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ko:case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zl:case kl:return Math.max(i,16)*Math.max(t,8)/4;case Fl:case Ol:return Math.max(i,8)*Math.max(t,8)/2;case Bl:case Hl:case Vl:case Wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gl:case Ho:case Xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $l:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case jl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case oc:case ac:case lc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case cc:case hc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Go:case uc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dm(i){switch(i){case En:case Q0:return{byteLength:1,components:1};case Or:case th:case In:return{byteLength:2,components:1};case Il:case Ll:return{byteLength:2,components:4};case mn:case Pl:case Pn:return{byteLength:4,components:1};case eh:case nh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function hf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function pm(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let b=u[f],v=u[p];v.start<=b.start+b.count+1?b.count=Math.max(b.count,v.start+v.count-b.start):(++f,u[f]=v)}u.length=f+1;for(let p=0,b=u.length;p<b;p++){let v=u[p];i.bufferSubData(h,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var mm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,xm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ym=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_m=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Am=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Rm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Cm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Om=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,km=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$m=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Km=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e2=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,n2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s2=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r2=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,o2=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,a2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l2=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h2=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u2=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,d2=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,f2=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,p2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,m2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g2=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,x2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,w2=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R2=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,C2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P2=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,I2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,D2=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,N2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,z2=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,O2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V2=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,W2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,J2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,j2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Q2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,t3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e3=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,n3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,i3=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,s3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,r3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a3=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,l3=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,c3=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,h3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,u3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,d3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,f3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,p3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m3=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x3=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_3=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,M3=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,b3=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,S3=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,w3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T3=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,A3=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,R3=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,C3=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,P3=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,I3=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L3=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,D3=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,N3=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,U3=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,F3=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,z3=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,O3=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,k3=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,B3=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,H3=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G3=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,V3=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,W3=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,X3=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,q3=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Y3=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,se={alphahash_fragment:mm,alphahash_pars_fragment:gm,alphamap_fragment:xm,alphamap_pars_fragment:vm,alphatest_fragment:ym,alphatest_pars_fragment:_m,aomap_fragment:Mm,aomap_pars_fragment:bm,batching_pars_vertex:Sm,batching_vertex:wm,begin_vertex:Em,beginnormal_vertex:Tm,bsdfs:Am,iridescence_fragment:Rm,bumpmap_pars_fragment:Cm,clipping_planes_fragment:Pm,clipping_planes_pars_fragment:Im,clipping_planes_pars_vertex:Lm,clipping_planes_vertex:Dm,color_fragment:Nm,color_pars_fragment:Um,color_pars_vertex:Fm,color_vertex:zm,common:Om,defaultnormal_vertex:km,displacementmap_pars_vertex:Bm,displacementmap_vertex:Hm,emissivemap_fragment:Gm,emissivemap_pars_fragment:Vm,colorspace_fragment:Wm,colorspace_pars_fragment:Xm,envmap_fragment:qm,envmap_common_pars_fragment:Ym,envmap_pars_fragment:$m,envmap_pars_vertex:Zm,envmap_physical_pars_fragment:o2,envmap_vertex:Km,fog_vertex:Jm,fog_pars_vertex:jm,fog_fragment:Qm,fog_pars_fragment:t2,gradientmap_pars_fragment:e2,lightmap_pars_fragment:n2,lights_lambert_fragment:i2,lights_lambert_pars_fragment:s2,lights_pars_begin:r2,lights_toon_fragment:a2,lights_toon_pars_fragment:l2,lights_phong_fragment:c2,lights_phong_pars_fragment:h2,lights_physical_fragment:u2,lights_physical_pars_fragment:d2,lights_fragment_begin:f2,lights_fragment_maps:p2,lights_fragment_end:m2,lightprobes_pars_fragment:g2,logdepthbuf_fragment:x2,logdepthbuf_pars_fragment:v2,logdepthbuf_pars_vertex:y2,logdepthbuf_vertex:_2,map_fragment:M2,map_pars_fragment:b2,map_particle_fragment:S2,map_particle_pars_fragment:w2,metalnessmap_fragment:E2,metalnessmap_pars_fragment:T2,morphinstance_vertex:A2,morphcolor_vertex:R2,morphnormal_vertex:C2,morphtarget_pars_vertex:P2,morphtarget_vertex:I2,normal_fragment_begin:L2,normal_fragment_maps:D2,normal_pars_fragment:N2,normal_pars_vertex:U2,normal_vertex:F2,normalmap_pars_fragment:z2,clearcoat_normal_fragment_begin:O2,clearcoat_normal_fragment_maps:k2,clearcoat_pars_fragment:B2,iridescence_pars_fragment:H2,opaque_fragment:G2,packing:V2,premultiplied_alpha_fragment:W2,project_vertex:X2,dithering_fragment:q2,dithering_pars_fragment:Y2,roughnessmap_fragment:$2,roughnessmap_pars_fragment:Z2,shadowmap_pars_fragment:K2,shadowmap_pars_vertex:J2,shadowmap_vertex:j2,shadowmask_pars_fragment:Q2,skinbase_vertex:t3,skinning_pars_vertex:e3,skinning_vertex:n3,skinnormal_vertex:i3,specularmap_fragment:s3,specularmap_pars_fragment:r3,tonemapping_fragment:o3,tonemapping_pars_fragment:a3,transmission_fragment:l3,transmission_pars_fragment:c3,uv_pars_fragment:h3,uv_pars_vertex:u3,uv_vertex:d3,worldpos_vertex:f3,background_vert:p3,background_frag:m3,backgroundCube_vert:g3,backgroundCube_frag:x3,cube_vert:v3,cube_frag:y3,depth_vert:_3,depth_frag:M3,distance_vert:b3,distance_frag:S3,equirect_vert:w3,equirect_frag:E3,linedashed_vert:T3,linedashed_frag:A3,meshbasic_vert:R3,meshbasic_frag:C3,meshlambert_vert:P3,meshlambert_frag:I3,meshmatcap_vert:L3,meshmatcap_frag:D3,meshnormal_vert:N3,meshnormal_frag:U3,meshphong_vert:F3,meshphong_frag:z3,meshphysical_vert:O3,meshphysical_frag:k3,meshtoon_vert:B3,meshtoon_frag:H3,points_vert:G3,points_frag:V3,shadow_vert:W3,shadow_frag:X3,sprite_vert:q3,sprite_frag:Y3},qo=class extends Le{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new _o(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ei(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Ws});r.uniforms.tEquirect.value=e;let o=new jt(s,r),a=e.minFilter;return e.minFilter===rn&&(e.minFilter=ye),new Fr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},mc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Fr(1,10,null),this._boxMesh=new jt(new ei(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===rs||t.mapping===Ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function gc(i,t,e){return new qo(i,{minFilter:rn,generateMipmaps:t,type:In,colorSpace:Os,depthBuffer:e})}function Br(i,t,e){return new Hn({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:pn,blending:Ws,depthTest:!1,depthWrite:!1})}function Gd(i){return Br(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Vd(i){return Br(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $3=256,Wd=256,Z3=512,Sh=class{constructor(t){this._cubeMapGenerator=new mc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(dc(6/r),16),$3),a=Math.min(2*o,Wd),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=gc(o,!1,!1),n.texture.minFilter=ye);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=K3());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===rs||t.mapping===Ss?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(dc(s),Wd),Z3);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=gc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function K3(){return Br("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Et={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},qi={basic:{uniforms:Tn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:Tn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new pe(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:Tn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:Tn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:Tn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new pe(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:Tn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:Tn([Et.points,Et.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:Tn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:Tn([Et.common,Et.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:Tn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:Tn([Et.sprite,Et.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:Tn([Et.common,Et.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:Tn([Et.lights,Et.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};qi.physical={uniforms:Tn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var fc={r:0,b:0,g:0},J3=new Me,uf=new Jt;uf.set(-1,0,0,0,1,0,0,0,1);function j3(i,t,e,n,s,r){let o=new pe(0),a=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function b(_){let x=_.isScene===!0?_.background:null;if(x&&x.isTexture){let m=x.mapping;(m===rs||m===Ss||m===No||m===Uo)&&_.backgroundBlurriness>0&&x.isPMREMTexture===!1?x=v(_):x=t.get(x)}return x}function v(_){let x=_.background,m=f.get(_);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(_,m));let M=_.backgroundBlurriness;if(m.texture!==x||m.version!==x.pmremVersion||m.blurriness!==M){let E=x.image;if(!(E&&(x.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;p===null&&(p=new Sh(i)),m.renderTarget=p.fromTexture(x,M,m.renderTarget),m.texture!==x&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),x.addEventListener("dispose",m.onTextureDispose),m.texture=x),m.version=x.pmremVersion,m.blurriness=M}return m.renderTarget.texture}function y(_){let x=!1,m=b(_);m===null?w(o,a):m&&m.isColor&&(w(m,1),x=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(_,x){let m=b(x);m&&m.isCubeTexture?(c===void 0&&(c=new jt(new ei(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:Zs(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(J3.makeRotationFromEuler(x.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(uf),c.material.toneMapped=ue.getTransfer(m.colorSpace)!==be,(h!==m||d!==m.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new jt(new Co(2,2),new Hn({name:"BackgroundMaterial",uniforms:Zs(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ue.getTransfer(m.colorSpace)!==be,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||d!==m.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function w(_,x){_.getRGB(fc,dh(i)),e.buffers.color.setClear(fc.r,fc.g,fc.b,x,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(_,x=1){o.set(_),a=x,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,w(o,a)},render:y,addToRenderList:S,dispose:g}}function Q3(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(I,A,R,C,P){let N=!1,U=d(I,C,R,A);r!==U&&(r=U,c(r.object)),N=f(I,C,R,P),N&&p(I,C,R,P),P!==null&&t.update(P,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,g(I,A,R,C),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function d(I,A,R,C){let P=C.wireframe===!0,N=n[A.id];N===void 0&&(N={},n[A.id]=N);let U=I.isInstancedMesh===!0?I.id:0,G=N[U];G===void 0&&(G={},N[U]=G);let B=G[R.id];B===void 0&&(B={},G[R.id]=B);let W=B[P];return W===void 0&&(W=u(l()),B[P]=W),W}function u(I){let A=[],R=[],C=[];for(let P=0;P<e;P++)A[P]=0,R[P]=0,C[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:R,attributeDivisors:C,object:I,attributes:{},index:null}}function f(I,A,R,C){let P=r.attributes,N=A.attributes,U=0,G=R.getAttributes();for(let B in G)if(G[B].location>=0){let J=P[B],et=N[B];if(et===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(et=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(et=I.instanceColor)),J===void 0||J.attribute!==et||et&&J.data!==et.data)return!0;U++}return r.attributesNum!==U||r.index!==C}function p(I,A,R,C){let P={},N=A.attributes,U=0,G=R.getAttributes();for(let B in G)if(G[B].location>=0){let J=N[B];J===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(J=I.instanceColor));let et={};et.attribute=J,J&&J.data&&(et.data=J.data),P[B]=et,U++}r.attributes=P,r.attributesNum=U,r.index=C}function b(){let I=r.newAttributes;for(let A=0,R=I.length;A<R;A++)I[A]=0}function v(I){y(I,0)}function y(I,A){let R=r.newAttributes,C=r.enabledAttributes,P=r.attributeDivisors;R[I]=1,C[I]===0&&(i.enableVertexAttribArray(I),C[I]=1),P[I]!==A&&(i.vertexAttribDivisor(I,A),P[I]=A)}function S(){let I=r.newAttributes,A=r.enabledAttributes;for(let R=0,C=A.length;R<C;R++)A[R]!==I[R]&&(i.disableVertexAttribArray(R),A[R]=0)}function w(I,A,R,C,P,N,U){U===!0?i.vertexAttribIPointer(I,A,R,P,N):i.vertexAttribPointer(I,A,R,C,P,N)}function g(I,A,R,C){b();let P=C.attributes,N=R.getAttributes(),U=A.defaultAttributeValues;for(let G in N){let B=N[G];if(B.location>=0){let W=P[G];if(W===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(W=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(W=I.instanceColor)),W!==void 0){let J=W.normalized,et=W.itemSize,Tt=t.get(W);if(Tt===void 0)continue;let Y=Tt.buffer,st=Tt.type,ht=Tt.bytesPerElement,Rt=st===i.INT||st===i.UNSIGNED_INT||W.gpuType===Pl;if(W.isInterleavedBufferAttribute){let dt=W.data,Vt=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,le=W.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let It=0;It<B.locationSize;It++)y(B.location+It,dt.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let It=0;It<B.locationSize;It++)v(B.location+It);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let It=0;It<B.locationSize;It++)w(B.location+It,et/B.locationSize,st,J,Vt*ht,(le+et/B.locationSize*It)*ht,Rt)}else{if(W.isInstancedBufferAttribute){for(let dt=0;dt<B.locationSize;dt++)y(B.location+dt,W.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let dt=0;dt<B.locationSize;dt++)v(B.location+dt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let dt=0;dt<B.locationSize;dt++)w(B.location+dt,et/B.locationSize,st,J,et*ht,et/B.locationSize*dt*ht,Rt)}}else if(U!==void 0){let J=U[G];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(B.location,J);break;case 3:i.vertexAttrib3fv(B.location,J);break;case 4:i.vertexAttrib4fv(B.location,J);break;default:i.vertexAttrib1fv(B.location,J)}}}}S()}function _(){E();for(let I in n){let A=n[I];for(let R in A){let C=A[R];for(let P in C){let N=C[P];for(let U in N)h(N[U].object),delete N[U];delete C[P]}}delete n[I]}}function x(I){if(n[I.id]===void 0)return;let A=n[I.id];for(let R in A){let C=A[R];for(let P in C){let N=C[P];for(let U in N)h(N[U].object),delete N[U];delete C[P]}}delete n[I.id]}function m(I){for(let A in n){let R=n[A];for(let C in R){let P=R[C];if(P[I.id]===void 0)continue;let N=P[I.id];for(let U in N)h(N[U].object),delete N[U];delete P[I.id]}}}function M(I){for(let A in n){let R=n[A],C=I.isInstancedMesh===!0?I.id:0,P=R[C];if(P!==void 0){for(let N in P){let U=P[N];for(let G in U)h(U[G].object),delete U[G];delete P[N]}delete R[C],Object.keys(R).length===0&&delete n[A]}}}function E(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:T,dispose:_,releaseStatesOfGeometry:x,releaseStatesOfObject:M,releaseStatesOfProgram:m,initAttributes:b,enableAttribute:v,disableUnusedAttributes:S}}function tg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function eg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==_i&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let M=m===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==En&&m!==Pn&&!M&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=i.getParameter(i.MAX_SAMPLES),x=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:v,maxAttributes:y,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:g,maxSamples:_,samples:x}}function ng(i){let t=this,e=null,n=0,s=!1,r=!1,o=new xi,a=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,b=d.clipIntersection,v=d.clipShadows,y=i.get(d);if(!s||p===null||p.length===0||r&&!v)r?h(null):c();else{let S=r?0:n,w=S*4,g=y.clippingState||null;l.value=g,g=h(p,u,w,f);for(let _=0;_!==w;++_)g[_]=e[_];y.clippingState=g,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let b=d!==null?d.length:0,v=null;if(b!==0){if(v=l.value,p!==!0||v===null){let y=f+b*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(v===null||v.length<y)&&(v=new Float32Array(y));for(let w=0,g=f;w!==b;++w,g+=4)o.copy(d[w]).applyMatrix4(S,a),o.normal.toArray(v,g),v[g+3]=o.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,v}}var Xd=256,ig=3,sg=20,df=256,ff=16,rg=3,og=new O,ag=new pe,xc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new mc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=og}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(ag));let v=new Fr(n,s,h);return v.position.copy(a),v.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=b,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Xd,dc(t))}_fromTexture(t,e){t.mapping===rs||t.mapping===Ss?this._setSize(t.image.length===0?Xd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=gc(t,!1,!1),n=Math.log2(t)-ig;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=lg(),this._integrationMaterial=cg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ff);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-rg)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(df*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=hg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function lg(){return Br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${df}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function cg(){return Br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ff}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function hg(){return Br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ug(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===No||f===Uo)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let b=new qo(p.height);return b.fromEquirectangularTexture(i,u),t.set(u,b),u.addEventListener("dispose",c),a(b.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===No||f===Uo,b=f===rs||f===Ss;if(p||b){let v=e.get(u),y=v!==void 0?v.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==y)return n===null&&(n=new xc(i)),v=p?n.fromEquirectangular(u,v):n.fromCubemap(u,v),v.texture.pmremVersion=u.pmremVersion,e.set(u,v),v.texture;if(v!==void 0)return v.texture;{let S=u.image;return p&&S&&S.height>0||b&&S&&l(S)?(n===null&&(n=new xc(i)),v=p?n.fromEquirectangular(u):n.fromCubemap(u),v.texture.pmremVersion=u.pmremVersion,e.set(u,v),u.addEventListener("dispose",h),v.texture):null}}}return u}function a(u,f){return f===No?u.mapping=rs:f===Uo&&(u.mapping=Ss),u}function l(u){let f=0,p=6;for(let b=0;b<p;b++)u[b]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function dg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&zi("WebGLRenderer: "+n+" extension not supported."),s}}}function fg(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let v in p.attributes)t.remove(p.attributes[v]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let b=r.get(p);b&&(t.remove(b),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,b){return s[b.id]!==void 0||(b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),e.memory.geometries++),b}function h(p){let b=p.attributes;for(let v in b)t.update(b[v],i.ARRAY_BUFFER)}function d(p){let b=p.index,v=p.attributes.position,y=0;if(v===void 0)return;let S=b!==null?b.count:v.count-1,w=v.count>=65535?xo:go,g=new w(Math.ceil(S/3)*6,1),_=g.array;if(b!==null){let m=b.array;y=b.version;for(let M=0,E=0;M<S;M+=3){let T=m[M+0],I=m[M+1],A=m[M+2];_[E++]=T,_[E++]=I,_[E++]=I,_[E++]=A,_[E++]=A,_[E++]=T}}else{y=v.version;for(let m=0,M=0;m<S;m+=3){let E=m+0,T=m+1,I=m+2;_[M++]=E,_[M++]=T,_[M++]=T,_[M++]=I,_[M++]=I,_[M++]=E}}g.version=y;let x=r.get(p);x&&t.remove(x),r.set(p,g)}function u(p){let b=r.get(p);if(b){let v=p.index;v!==null&&b.version<v.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let b=s[p].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function pg(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let b=0;for(let v=0;v<f;v++)b+=u[v];e.update(b,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function mg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Zt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function gg(i,t,e){let n=new WeakMap,s=new de;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let E=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),b===!0&&(w=3);let g=a.attributes.position.count*w,_=1;g>t.maxTextureSize&&(_=Math.ceil(g/t.maxTextureSize),g=t.maxTextureSize);let x=new Float32Array(g*_*4*d),m=new fo(x,g,_,d);m.type=Pn,m.needsUpdate=!0;let M=w*4;for(let T=0;T<d;T++){let I=v[T],A=y[T],R=S[T],C=g*_*4*T;for(let P=0;P<I.count;P++){let N=P*M;f===!0&&(s.fromBufferAttribute(I,P),x[C+N+0]=s.x,x[C+N+1]=s.y,x[C+N+2]=s.z,x[C+N+3]=0),p===!0&&(s.fromBufferAttribute(A,P),x[C+N+4]=s.x,x[C+N+5]=s.y,x[C+N+6]=s.z,x[C+N+7]=0),b===!0&&(s.fromBufferAttribute(R,P),x[C+N+8]=s.x,x[C+N+9]=s.y,x[C+N+10]=s.z,x[C+N+11]=R.itemSize===4?s.w:1)}}u={count:d,texture:m,size:new gt(g,_)},n.set(a,u),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function xg(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var vg={[W0]:"LINEAR_TONE_MAPPING",[X0]:"REINHARD_TONE_MAPPING",[q0]:"CINEON_TONE_MAPPING",[Y0]:"ACES_FILMIC_TONE_MAPPING",[Z0]:"AGX_TONE_MAPPING",[K0]:"NEUTRAL_TONE_MAPPING",[$0]:"CUSTOM_TONE_MAPPING"};function yg(i,t,e,n,s,r){let o=new Le(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new me;h.setAttribute("position",new Lt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Lt([0,2,0,0,2,0],2));let d=new pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new jt(h,d),f=new Hi(-1,1,1,-1,0,1),p=null,b=null,v=!1,y,S=null,w=[],g=!1,_=performance.now();this.setSize=function(x,m){o.setSize(x,m),a!==null&&a.setSize(x,m),l!==null&&l.setSize(x,m);for(let M=0;M<w.length;M++){let E=w[M];E.setSize&&E.setSize(x,m)}},this.setEffects=function(x){w=x,g=w.length>0&&w[0].isRenderPass===!0;let m=o.width,M=o.height;w.length>0&&a===null&&(a=new Le(m,M,{type:In,depthBuffer:!1,stencilBuffer:!1}),l=new Le(m,M,{type:In,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&w.some(T=>T.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new Cn(m,M),r===!0&&(c.format=Vi,c.type=Ys)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let T=0;T<w.length;T++){let I=w[T];I.setSize&&I.setSize(m,M),E&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(x,m){if(v||x.toneMapping===ii&&w.length===0)return!1;if(S=m,m!==null){let M=m.width,E=m.height;(o.width!==M||o.height!==E)&&this.setSize(M,E)}return g===!1&&x.setRenderTarget(o),y=x.toneMapping,x.toneMapping=ii,!0},this.hasRenderPass=function(){return g},this.end=function(x){x.toneMapping=y,v=!0;let m=performance.now(),M=(m-_)/1e3;_=m;let E=o,T=a;for(let I=0;I<w.length;I++){let A=w[I];A.enabled!==!1&&(A.render(x,T,E,M),A.needsSwap!==!1&&(E=T,T=T===a?l:a))}if(p!==x.outputColorSpace||b!==x.toneMapping){p=x.outputColorSpace,b=x.toneMapping,d.defines={},ue.getTransfer(p)===be&&(d.defines.SRGB_TRANSFER="");let I=vg[b];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=E.texture,x.setRenderTarget(S),x.render(u,f),S=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var pf=new wn,mf=new Cn(1,1),gf=new bo(1),xf=new fo,vf=new el,yf=new _o,qd=[],Yd=[],$d=new Float32Array(16),Zd=new Float32Array(9),Kd=new Float32Array(4);function Hr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=qd[s];if(r===void 0&&(r=new Float32Array(s),qd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function an(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function yc(i,t){let e=Yd[t];e===void 0&&(e=new Int32Array(t),Yd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function _g(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),an(e,t)}}function bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),an(e,t)}}function Sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),an(e,t)}}function wg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;Kd.set(n),i.uniformMatrix2fv(this.addr,!1,Kd),an(e,n)}}function Eg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;Zd.set(n),i.uniformMatrix3fv(this.addr,!1,Zd),an(e,n)}}function Tg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;$d.set(n),i.uniformMatrix4fv(this.addr,!1,$d),an(e,n)}}function Ag(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),an(e,t)}}function Cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),an(e,t)}}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),an(e,t)}}function Ig(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),an(e,t)}}function Dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),an(e,t)}}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),an(e,t)}}function _c(i){return i.version===0&&(i.compareFunction=ah,i.needsUpdate=!0),i}function Ug(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=_c(mf):r=pf,e.setTexture2D(t||r,s)}function Fg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vf,s)}function zg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=_c(gf):r=yf,e.setTextureCube(t||r,s)}function Og(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||xf,s)}function kg(i){switch(i){case 5126:return _g;case 35664:return Mg;case 35665:return bg;case 35666:return Sg;case 35674:return wg;case 35675:return Eg;case 35676:return Tg;case 5124:case 35670:return Ag;case 35667:case 35671:return Rg;case 35668:case 35672:return Cg;case 35669:case 35673:return Pg;case 5125:return Ig;case 36294:return Lg;case 36295:return Dg;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return Og}}function Bg(i,t){i.uniform1fv(this.addr,t)}function Hg(i,t){let e=Hr(t,this.size,2);i.uniform2fv(this.addr,e)}function Gg(i,t){let e=Hr(t,this.size,3);i.uniform3fv(this.addr,e)}function Vg(i,t){let e=Hr(t,this.size,4);i.uniform4fv(this.addr,e)}function Wg(i,t){let e=Hr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Xg(i,t){let e=Hr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function qg(i,t){let e=Hr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Yg(i,t){i.uniform1iv(this.addr,t)}function $g(i,t){i.uniform2iv(this.addr,t)}function Zg(i,t){i.uniform3iv(this.addr,t)}function Kg(i,t){i.uniform4iv(this.addr,t)}function Jg(i,t){i.uniform1uiv(this.addr,t)}function jg(i,t){i.uniform2uiv(this.addr,t)}function Qg(i,t){i.uniform3uiv(this.addr,t)}function tx(i,t){i.uniform4uiv(this.addr,t)}function ex(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=_c(mf):o=pf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function nx(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||vf,r[o])}function ix(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=_c(gf):o=yf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function sx(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||xf,r[o])}function rx(i){switch(i){case 5126:return Bg;case 35664:return Hg;case 35665:return Gg;case 35666:return Vg;case 35674:return Wg;case 35675:return Xg;case 35676:return qg;case 5124:case 35670:return Yg;case 35667:case 35671:return $g;case 35668:case 35672:return Zg;case 35669:case 35673:return Kg;case 5125:return Jg;case 36294:return jg;case 36295:return Qg;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}var wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=kg(e.type)}},Eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rx(e.type)}},Th=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Mh=/(\w+)(\])?(\[|\.)?/g;function Jd(i,t){i.seq.push(t),i.map[t.id]=t}function ox(i,t,e){let n=i.name,s=n.length;for(Mh.lastIndex=0;;){let r=Mh.exec(n),o=Mh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Jd(e,c===void 0?new wh(a,i,t):new Eh(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Th(a),Jd(e,d)),e=d}}}var kr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);ox(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function jd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ax=37297,lx=0;function cx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Qd=new Jt;function hx(i){ue._getMatrix(Qd,ue.workingColorSpace,i);let t=`mat3( ${Qd.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case ho:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function tf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+cx(i.getShaderSource(t),a)}else return r}function ux(i,t){let e=hx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dx={[W0]:"Linear",[X0]:"Reinhard",[q0]:"Cineon",[Y0]:"ACESFilmic",[Z0]:"AgX",[K0]:"Neutral",[$0]:"Custom"};function fx(i,t){let e=dx[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pc=new O;function px(){ue.getLuminanceCoefficients(pc);let i=pc.x.toFixed(4),t=pc.y.toFixed(4),e=pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function gx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function xx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Xo(i){return i!==""}function ef(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function nf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(i){return i.replace(vx,yx)}function yx(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ah(e)}var _x=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sf(i){return i.replace(_x,Mx)}function Mx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var bx={[Do]:"SHADOWMAP_TYPE_PCF",[zr]:"SHADOWMAP_TYPE_VSM"};function Sx(i){return bx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var wx={[Ss]:"ENVMAP_MODE_REFRACTION"};function Ex(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":wx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Tx={[V0]:"ENVMAP_BLENDING_MULTIPLY",[vd]:"ENVMAP_BLENDING_MIX",[yd]:"ENVMAP_BLENDING_ADD"};function Ax(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Tx[i.combine]||"ENVMAP_BLENDING_NONE"}function Rx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Sx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ex(e),d=Ax(e),u=mx(e),f=gx(r),p=s.createProgram(),b,v,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Xo).join(`
`),b.length>0&&(b+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Xo).join(`
`),v.length>0&&(v+=`
`)):(b=[rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),v=[rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?se.tonemapping_pars_fragment:"",e.toneMapping!==ii?fx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,ux("linearToOutputTexel",e.outputColorSpace),px(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xo).join(`
`)),o=Ah(o),o=ef(o,e),o=nf(o,e),a=Ah(a),a=ef(a,e),a=nf(a,e),o=sf(o),a=sf(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,v=["#define varying in",e.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let S=y+b+o,w=y+v+a,g=jd(s,s.VERTEX_SHADER,S),_=jd(s,s.FRAGMENT_SHADER,w);s.attachShader(p,g),s.attachShader(p,_),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function x(T){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",A=s.getShaderInfoLog(g)||"",R=s.getShaderInfoLog(_)||"",C=I.trim(),P=A.trim(),N=R.trim(),U=!0,G=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,g,_);else{let B=tf(s,g,"vertex"),W=tf(s,_,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+C+`
`+B+`
`+W)}else C!==""?Wt("WebGLProgram: Program Info Log:",C):(P===""||N==="")&&(G=!1);G&&(T.diagnostics={runnable:U,programLog:C,vertexShader:{log:P,prefix:b},fragmentShader:{log:N,prefix:v}})}s.deleteShader(g),s.deleteShader(_),m=new kr(s,p),M=xx(s,p)}let m;this.getUniforms=function(){return m===void 0&&x(this),m};let M;this.getAttributes=function(){return M===void 0&&x(this),M};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(p,ax)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=g,this.fragmentShader=_,this}var Cx=0,Rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ch(t),e.set(t,n)),n}},Ch=class{constructor(t){this.id=Cx++,this.code=t,this.usedTimes=0}};function Px(i){return i===Wi||i===Ho||i===Go}function Ix(i,t,e,n,s,r){let o=new po,a=new Rh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function p(m,M,E,T,I,A){let R=T.fog,C=I.geometry,P=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?T.environment:null,N=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,U=t.get(m.envMap||P,N),G=u[m.type],B=n.precision;m.precision!==null&&(B=n.getMaxPrecision(m.precision),B!==m.precision&&Wt("WebGLProgram.getParameters:",m.precision,"not supported, using",B,"instead."));let W=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,J=W!==void 0?W.length:0,et=0;C.morphAttributes.position!==void 0&&(et=1),C.morphAttributes.normal!==void 0&&(et=2),C.morphAttributes.color!==void 0&&(et=3);let Tt,Y,st,ht;if(G){let wt=qi[G];Tt=wt.vertexShader,Y=wt.fragmentShader}else{Tt=m.vertexShader,Y=m.fragmentShader;let wt=a.getVertexShaderStage(m),ie=a.getFragmentShaderStage(m);a.update(m,wt,ie),st=wt.id,ht=ie.id}let Rt=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),Vt=I.isInstancedMesh===!0,le=I.isBatchedMesh===!0,It=!!m.map,Ot=!!m.matcap,we=!!U,ce=we&&U.isPMREMTexture===!0,un=!!m.aoMap,We=!!m.lightMap,Zn=!!m.bumpMap&&m.wireframe===!1,ke=!!m.normalMap,hi=!!m.displacementMap,dn=!!m.emissiveMap,zn=!!m.metalnessMap,Kn=!!m.roughnessMap,Jn=m.anisotropy>0,V=m.clearcoat>0,jn=m.diffuseRoughness>0,Be=m.dispersion>0,He=m.retroreflectivity>0,xt=m.iridescence>0,nn=m.sheen>0,Yt=m.transmission>0,Qt=Jn&&!!m.anisotropyMap,z=V&&!!m.clearcoatMap,L=V&&!!m.clearcoatNormalMap,X=V&&!!m.clearcoatRoughnessMap,ot=jn&&!!m.diffuseRoughnessMap,it=xt&&!!m.iridescenceMap,ft=xt&&!!m.iridescenceThicknessMap,vt=nn&&!!m.sheenColorMap,Q=nn&&!!m.sheenRoughnessMap,tt=!!m.specularMap,pt=!!m.specularColorMap,Dt=!!m.specularIntensityMap,k=Yt&&!!m.transmissionMap,j=Yt&&!!m.thicknessMap,at=!!m.gradientMap,ut=!!m.alphaMap,Mt=m.alphaTest>0,St=!!m.alphaHash,$t=!!m.extensions,lt=ii;m.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(lt=i.toneMapping);let ne=ce?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,zt={shaderID:G,shaderType:m.type,shaderName:m.name,vertexShader:Tt,fragmentShader:Y,defines:m.defines,customVertexShaderID:st,customFragmentShaderID:ht,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:B,batching:le,batchingColor:le&&I._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&I.instanceColor!==null,instancingMorph:Vt&&I.morphTexture!==null,outputColorSpace:Rt===null?i.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:It,matcap:Ot,envMap:we,envMapMode:we&&U.mapping,envMapPMREM:ce,envMapMaxLod:ce?ne.length-1:null,envMapSize:ce?ne[0].width:null,aoMap:un,lightMap:We,bumpMap:Zn,normalMap:ke,displacementMap:hi,emissiveMap:dn,normalMapObjectSpace:ke&&m.normalMapType===bd,normalMapTangentSpace:ke&&m.normalMapType===rh,packedNormalMap:ke&&m.normalMapType===rh&&Px(m.normalMap.format),metalnessMap:zn,roughnessMap:Kn,anisotropy:Jn,anisotropyMap:Qt,clearcoat:V,clearcoatMap:z,clearcoatNormalMap:L,clearcoatRoughnessMap:X,diffuseRoughness:jn,diffuseRoughnessMap:ot,dispersion:Be,retroreflection:He,iridescence:xt,iridescenceMap:it,iridescenceThicknessMap:ft,sheen:nn,sheenColorMap:vt,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:pt,specularIntensityMap:Dt,transmission:Yt,transmissionMap:k,thicknessMap:j,gradientMap:at,opaque:m.transparent===!1&&m.blending===bs&&m.alphaToCoverage===!1,alphaMap:ut,alphaTest:Mt,alphaHash:St,combine:m.combine,mapUv:It&&f(m.map.channel),aoMapUv:un&&f(m.aoMap.channel),lightMapUv:We&&f(m.lightMap.channel),bumpMapUv:Zn&&f(m.bumpMap.channel),normalMapUv:ke&&f(m.normalMap.channel),displacementMapUv:hi&&f(m.displacementMap.channel),emissiveMapUv:dn&&f(m.emissiveMap.channel),metalnessMapUv:zn&&f(m.metalnessMap.channel),roughnessMapUv:Kn&&f(m.roughnessMap.channel),anisotropyMapUv:Qt&&f(m.anisotropyMap.channel),clearcoatMapUv:z&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:L&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:it&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(m.sheenRoughnessMap.channel),specularMapUv:tt&&f(m.specularMap.channel),specularColorMapUv:pt&&f(m.specularColorMap.channel),specularIntensityMapUv:Dt&&f(m.specularIntensityMap.channel),transmissionMapUv:k&&f(m.transmissionMap.channel),thicknessMapUv:j&&f(m.thicknessMap.channel),alphaMapUv:ut&&f(m.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(ke||Jn),vertexNormals:!!C.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!C.attributes.uv&&(It||ut),fog:!!R,useFog:m.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||C.attributes.normal===void 0&&ke===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:dt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:et,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:A.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:It&&m.map.isVideoTexture===!0&&ue.getTransfer(m.map.colorSpace)===be,decodeVideoTextureEmissive:dn&&m.emissiveMap.isVideoTexture===!0&&ue.getTransfer(m.emissiveMap.colorSpace)===be,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ae,flipSided:m.side===pn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:$t&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&m.extensions.multiDraw===!0||le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function b(m){let M=[];if(m.shaderID?M.push(m.shaderID):(M.push(m.customVertexShaderID),M.push(m.customFragmentShaderID)),m.defines!==void 0)for(let E in m.defines)M.push(E),M.push(m.defines[E]);return m.isRawShaderMaterial===!1&&(v(M,m),y(M,m)),M.push(m.customProgramCacheKey),M.join()}function v(m,M){m.push(M.precision),m.push(M.outputColorSpace),m.push(M.envMapMode),m.push(M.envMapPMREM),m.push(M.envMapMaxLod),m.push(M.envMapSize),m.push(M.mapUv),m.push(M.alphaMapUv),m.push(M.lightMapUv),m.push(M.aoMapUv),m.push(M.bumpMapUv),m.push(M.normalMapUv),m.push(M.displacementMapUv),m.push(M.emissiveMapUv),m.push(M.metalnessMapUv),m.push(M.roughnessMapUv),m.push(M.anisotropyMapUv),m.push(M.clearcoatMapUv),m.push(M.clearcoatNormalMapUv),m.push(M.clearcoatRoughnessMapUv),m.push(M.diffuseRoughnessMapUv),m.push(M.iridescenceMapUv),m.push(M.iridescenceThicknessMapUv),m.push(M.sheenColorMapUv),m.push(M.sheenRoughnessMapUv),m.push(M.specularMapUv),m.push(M.specularColorMapUv),m.push(M.specularIntensityMapUv),m.push(M.transmissionMapUv),m.push(M.thicknessMapUv),m.push(M.combine),m.push(M.fogExp2),m.push(M.sizeAttenuation),m.push(M.morphTargetsCount),m.push(M.numSunLights),m.push(M.numDirLights),m.push(M.numPointLights),m.push(M.numSpotLights),m.push(M.numSpotLightMaps),m.push(M.numHemiLights),m.push(M.numRectAreaLights),m.push(M.numSunLightShadows),m.push(M.numDirLightShadows),m.push(M.numPointLightShadows),m.push(M.numSpotLightShadows),m.push(M.numSpotLightShadowsWithMaps),m.push(M.numLightProbeGrids),m.push(M.shadowMapType),m.push(M.toneMapping),m.push(M.numClippingPlanes),m.push(M.numClipIntersection),m.push(M.depthPacking)}function y(m,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function S(m){let M=u[m.type],E;if(M){let T=qi[M];E=kd.clone(T.uniforms)}else E=m.uniforms;return E}function w(m,M){let E=h.get(M);return E!==void 0?++E.usedTimes:(E=new Rx(i,M,m,s),c.push(E),h.set(M,E)),E}function g(m){if(--m.usedTimes===0){let M=c.indexOf(m);c[M]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function _(m){a.remove(m)}function x(){a.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:S,acquireProgram:w,releaseProgram:g,releaseShaderCache:_,programs:c,dispose:x}}function Lx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Dx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function of(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function af(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,b,v,y){let S=i[t];return S===void 0?(S={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:b,renderOrder:u.renderOrder,z:v,group:y},i[t]=S):(S.id=u.id,S.object=u,S.geometry=f,S.material=p,S.materialVariant=o(u),S.groupOrder=b,S.renderOrder=u.renderOrder,S.z=v,S.group=y),t++,S}function l(u,f,p,b,v,y,S){S.reversedDepth===!0&&(v=-v);let w=a(u,f,p,b,v,y);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):e.push(w)}function c(u,f,p,b,v,y){let S=a(u,f,p,b,v,y);p.transmission>0?n.unshift(S):p.transparent===!0?s.unshift(S):e.unshift(S)}function h(u,f){e.length>1&&e.sort(u||Dx),n.length>1&&n.sort(f||of),s.length>1&&s.sort(f||of)}function d(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Nx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new af,i.set(n,[o])):s>=r.length?(o=new af,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ux(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new pe};break;case"SpotLight":e={position:new O,direction:new O,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":e={color:new pe,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Fx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var zx=0;function Ox(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function kx(i){let t=new Ux,e=Fx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new Me,o=new Me;function a(c){let h=0,d=0,u=0,f=0,p=0,b=0,v=0,y=0,S=0,w=0,g=0,_=0,x=0,m=0,M=0,E=0;c.sort(Ox);for(let I=0,A=c.length;I<A;I++){let R=c[I],C=R.color,P=R.intensity,N=R.distance,U=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Wi?U=R.shadow.map.texture:U=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=C.r*P,d+=C.g*P,u+=C.b*P;else if(R.isSunLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let B=R.shadow,W=e.get(R);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[p]=W,n.sunShadowMap[p]=U;let J=B.getViewportCount();for(let et=0;et<J;et++)n.sunShadowMatrix[b+et]=B.getMatrix(et),n.sunShadowCascade[b+et]=B._cascadeData[et];b+=J,p++}n.sun[f]=G,f++}else if(R.isDirectionalLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let B=R.shadow,W=e.get(R);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,n.directionalShadow[v]=W,n.directionalShadowMap[v]=U,n.directionalShadowMatrix[v]=R.shadow.matrix,_++}n.directional[v]=G,v++}else if(R.isSpotLight){let G=t.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(C).multiplyScalar(P),G.distance=N,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,n.spot[S]=G;let B=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,B.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[S]=B.matrix,R.castShadow){let W=e.get(R);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,n.spotShadow[S]=W,n.spotShadowMap[S]=U,m++}S++}else if(R.isRectAreaLight){let G=t.get(R);G.color.copy(C).multiplyScalar(P),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),n.rectArea[w]=G,w++}else if(R.isPointLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let B=R.shadow,W=e.get(R);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,W.shadowCameraNear=B.camera.near,W.shadowCameraFar=B.camera.far,n.pointShadow[y]=W,n.pointShadowMap[y]=U,n.pointShadowMatrix[y]=R.shadow.matrix,x++}n.point[y]=G,y++}else if(R.isHemisphereLight){let G=t.get(R);G.skyColor.copy(R.color).multiplyScalar(P),G.groundColor.copy(R.groundColor).multiplyScalar(P),n.hemi[g]=G,g++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let T=n.hash;(T.sunLength!==f||T.directionalLength!==v||T.pointLength!==y||T.spotLength!==S||T.rectAreaLength!==w||T.hemiLength!==g||T.numSunShadows!==p||T.numDirectionalShadows!==_||T.numPointShadows!==x||T.numSpotShadows!==m||T.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=v,n.spot.length=S,n.rectArea.length=w,n.point.length=y,n.hemi.length=g,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+M-E,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=E,T.sunLength=f,T.directionalLength=v,T.pointLength=y,T.spotLength=S,T.rectAreaLength=w,T.hemiLength=g,T.numSunShadows=p,T.numDirectionalShadows=_,T.numPointShadows=x,T.numSpotShadows=m,T.numSpotMaps=M,n.version=zx++)}function l(c,h){let d=0,u=0,f=0,p=0,b=0,v=0,y=h.matrixWorldInverse;for(let S=0,w=c.length;S<w;S++){let g=c[S];if(g.isSunLight){let _=n.sun[d];_.direction.setFromMatrixPosition(g.matrixWorld),_.direction.transformDirection(y),d++}else if(g.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(y),u++}else if(g.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(y),_.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(y),p++}else if(g.isRectAreaLight){let _=n.rectArea[b];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(y),o.identity(),r.copy(g.matrixWorld),r.premultiply(y),o.extractRotation(r),_.halfWidth.set(g.width*.5,0,0),_.halfHeight.set(0,g.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),b++}else if(g.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(y),f++}else if(g.isHemisphereLight){let _=n.hemi[v];_.direction.setFromMatrixPosition(g.matrixWorld),_.direction.transformDirection(y),v++}}}return{setup:a,setupView:l,state:n}}function lf(i){let t=new kx(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Bx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new lf(i),t.set(s,[a])):r>=o.length?(a=new lf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Vx=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Wx=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],cf=new Me,Wo=new O,bh=new O;function Xx(i,t,e){let n=new Bs,s=new gt,r=new gt,o=new de,a=new ml,l=new gl,c={},h=e.maxTextureSize,d={[Gi]:pn,[pn]:Gi,[Ae]:Ae},u=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:Hx,fragmentShader:Gx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new me;p.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new jt(p,u),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Do;let y=this.type;this.render=function(x,m,M){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||x.length===0)return;this.type===Qu&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Do);let E=i.getRenderTarget(),T=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),A=i.state;A.setBlending(Ws),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let R=y!==this.type;R&&m.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(P=>P.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,P=x.length;C<P;C++){let N=x[C],U=N.shadow;if(U===void 0){Wt("WebGLShadowMap:",N,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let G=U.getFrameExtents();s.multiply(G),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,U.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=B,U.map===null||R===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===zr){if(N.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Le(s.x,s.y,{format:Wi,type:In,minFilter:ye,magFilter:ye,generateMipmaps:!1}),U.map.texture.name=N.name+".shadowMap",U.map.depthTexture=new Cn(s.x,s.y,Pn),U.map.depthTexture.name=N.name+".shadowMapDepth",U.map.depthTexture.format=Oi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Fe,U.map.depthTexture.magFilter=Fe}else N.isPointLight?(U.map=new qo(s.x),U.map.depthTexture=new bo(s.x,mn)):(U.map=new Le(s.x,s.y),U.map.depthTexture=new Cn(s.x,s.y,mn)),U.map.depthTexture.name=N.name+".shadowMap",U.map.depthTexture.format=Oi,this.type===Do?(U.map.depthTexture.compareFunction=B?oh:$s,U.map.depthTexture.minFilter=ye,U.map.depthTexture.magFilter=ye):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Fe,U.map.depthTexture.magFilter=Fe);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let W=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();N.isPointLight!==!0&&U.updateMatrices(N,M);let J=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:M.layers;for(let et=0;et<W;et++){let Tt=U.getCamera(et);if(N.isPointLight){let Y=U.camera,st=U.matrix,ht=N.distance||Y.far;ht!==Y.far&&(Y.far=ht,Y.updateProjectionMatrix()),Wo.setFromMatrixPosition(N.matrixWorld),Y.position.copy(Wo),bh.copy(Y.position),bh.add(Vx[et]),Y.up.copy(Wx[et]),Y.lookAt(bh),Y.updateMatrixWorld(),st.makeTranslation(-Wo.x,-Wo.y,-Wo.z),cf.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),U._frustum.setFromProjectionMatrix(cf,Y.coordinateSystem,Y.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,et),i.clear();else{et===0&&(i.setRenderTarget(U.map),i.clear());let Y=U.getViewport(et);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),A.viewport(o)}n=U.getFrustum(et),g(m,M,Tt,N,J,this.type)}U.isPointLightShadow!==!0&&this.type===zr&&S(U,M),U.needsUpdate=!1}y=this.type,v.needsUpdate=!1,i.setRenderTarget(E,T,I)};function S(x,m){let M=t.update(b);u.defines.VSM_SAMPLES!==x.blurSamples&&(u.defines.VSM_SAMPLES=x.blurSamples,f.defines.VSM_SAMPLES=x.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),x.mapPass===null?x.mapPass=new Le(s.x,s.y,{format:Wi,type:In}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),u.uniforms.shadow_pass.value=x.map.depthTexture,u.uniforms.resolution.value.set(x.map.width,x.map.height),u.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(m,null,M,u,b,null),f.uniforms.shadow_pass.value=x.mapPass.texture,f.uniforms.resolution.value.set(x.map.width,x.map.height),f.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(m,null,M,f,b,null)}function w(x,m,M,E){let T=null,I=M.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(I!==void 0)T=I;else if(T=M.isPointLight===!0?l:a,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let A=T.uuid,R=m.uuid,C=c[A];C===void 0&&(C={},c[A]=C);let P=C[R];P===void 0&&(P=T.clone(),C[R]=P,m.addEventListener("dispose",_)),T=P}if(T.visible=m.visible,T.wireframe=m.wireframe,E===zr?T.side=m.shadowSide!==null?m.shadowSide:m.side:T.side=m.shadowSide!==null?m.shadowSide:d[m.side],T.alphaMap=m.alphaMap,T.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,T.map=m.map,T.clipShadows=m.clipShadows,T.clippingPlanes=m.clippingPlanes,T.clipIntersection=m.clipIntersection,T.displacementMap=m.displacementMap,T.displacementScale=m.displacementScale,T.displacementBias=m.displacementBias,T.wireframeLinewidth=m.wireframeLinewidth,T.linewidth=m.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let A=i.properties.get(T);A.light=M}return T}function g(x,m,M,E,T,I){if(x.visible===!1)return;if(x.layers.test(T)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&I===zr)&&(!x.frustumCulled||x.intersectsFrustum(n))){x.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,x.matrixWorld);let C=t.update(x),P=x.material;if(Array.isArray(P)){let N=C.groups;for(let U=0,G=N.length;U<G;U++){let B=N[U],W=P[B.materialIndex];if(W&&W.visible){let J=w(x,W,E,I);x.onBeforeShadow(i,x,m,M,C,J,B),i.renderBufferDirect(M,null,C,J,x,B),x.onAfterShadow(i,x,m,M,C,J,B)}}}else if(P.visible){let N=w(x,P,E,I);x.onBeforeShadow(i,x,m,M,C,N,null),i.renderBufferDirect(M,null,C,N,x,null),x.onAfterShadow(i,x,m,M,C,N,null)}}let R=x.children;for(let C=0,P=R.length;C<P;C++)g(R[C],m,M,E,T,I)}function _(x){x.target.removeEventListener("dispose",_);for(let M in c){let E=c[M],T=x.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function qx(i,t){function e(){let k=!1,j=new de,at=null,ut=new de(0,0,0,0);return{setMask:function(Mt){at!==Mt&&!k&&(i.colorMask(Mt,Mt,Mt,Mt),at=Mt)},setLocked:function(Mt){k=Mt},setClear:function(Mt,St,$t,lt,ne){ne===!0&&(Mt*=lt,St*=lt,$t*=lt),j.set(Mt,St,$t,lt),ut.equals(j)===!1&&(i.clearColor(Mt,St,$t,lt),ut.copy(j))},reset:function(){k=!1,at=null,ut.set(-1,0,0,0)}}}function n(){let k=!1,j=!1,at=null,ut=null,Mt=null;return{setReversed:function(St){if(j!==St){let $t=t.get("EXT_clip_control");St?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),j=St;let lt=Mt;Mt=null,this.setClear(lt)}},getReversed:function(){return j},setTest:function(St){St?dt(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(St){at!==St&&!k&&(i.depthMask(St),at=St)},setFunc:function(St){if(j&&(St=Dd[St]),ut!==St){switch(St){case Va:i.depthFunc(i.NEVER);break;case Wa:i.depthFunc(i.ALWAYS);break;case Xa:i.depthFunc(i.LESS);break;case wr:i.depthFunc(i.LEQUAL);break;case qa:i.depthFunc(i.EQUAL);break;case Ya:i.depthFunc(i.GEQUAL);break;case $a:i.depthFunc(i.GREATER);break;case Za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=St}},setLocked:function(St){k=St},setClear:function(St){Mt!==St&&(Mt=St,j&&(St=1-St),i.clearDepth(St))},reset:function(){k=!1,at=null,ut=null,Mt=null,j=!1}}}function s(){let k=!1,j=null,at=null,ut=null,Mt=null,St=null,$t=null,lt=null,ne=null;return{setTest:function(zt){k||(zt?dt(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(zt){j!==zt&&!k&&(i.stencilMask(zt),j=zt)},setFunc:function(zt,wt,ie){(at!==zt||ut!==wt||Mt!==ie)&&(i.stencilFunc(zt,wt,ie),at=zt,ut=wt,Mt=ie)},setOp:function(zt,wt,ie){(St!==zt||$t!==wt||lt!==ie)&&(i.stencilOp(zt,wt,ie),St=zt,$t=wt,lt=ie)},setLocked:function(zt){k=zt},setClear:function(zt){ne!==zt&&(i.clearStencil(zt),ne=zt)},reset:function(){k=!1,j=null,at=null,ut=null,Mt=null,St=null,$t=null,lt=null,ne=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],b=null,v=!1,y=null,S=null,w=null,g=null,_=null,x=null,m=null,M=new pe(0,0,0),E=0,T=!1,I=null,A=null,R=null,C=null,P=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,G=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=G>=1):B.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=G>=2);let W=null,J={},et=i.getParameter(i.SCISSOR_BOX),Tt=i.getParameter(i.VIEWPORT),Y=new de().fromArray(et),st=new de().fromArray(Tt);function ht(k,j,at,ut){let Mt=new Uint8Array(4),St=i.createTexture();i.bindTexture(k,St),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<at;$t++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(j+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return St}let Rt={};Rt[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),Rt[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Rt[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(i.DEPTH_TEST),o.setFunc(wr),ke(!1),hi(O0),dt(i.CULL_FACE),We(Ws);function dt(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Vt(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function le(k,j){return k===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===j&&u[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),u[i.DRAW_FRAMEBUFFER]=j,u[i.READ_FRAMEBUFFER]=j,!0):u[k]===j?!1:(i.bindFramebuffer(k,j),u[k]=j,!0)}function It(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),u[k]||null}function Ot(k,j){let at=p,ut=!1;if(k){at=f.get(j),at===void 0&&(at=[],f.set(j,at));let Mt=k.textures;if(at.length!==Mt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let St=0,$t=Mt.length;St<$t;St++)at[St]=i.COLOR_ATTACHMENT0+St;at.length=Mt.length,ut=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,ut=!0);ut&&i.drawBuffers(at)}function we(k){return b!==k?(i.useProgram(k),b=k,!0):!1}let ce={[qs]:i.FUNC_ADD,[ed]:i.FUNC_SUBTRACT,[nd]:i.FUNC_REVERSE_SUBTRACT};ce[id]=i.MIN,ce[sd]=i.MAX;let un={[rd]:i.ZERO,[od]:i.ONE,[ad]:i.SRC_COLOR,[H0]:i.SRC_ALPHA,[fd]:i.SRC_ALPHA_SATURATE,[ud]:i.DST_COLOR,[cd]:i.DST_ALPHA,[ld]:i.ONE_MINUS_SRC_COLOR,[G0]:i.ONE_MINUS_SRC_ALPHA,[dd]:i.ONE_MINUS_DST_COLOR,[hd]:i.ONE_MINUS_DST_ALPHA,[pd]:i.CONSTANT_COLOR,[md]:i.ONE_MINUS_CONSTANT_COLOR,[gd]:i.CONSTANT_ALPHA,[xd]:i.ONE_MINUS_CONSTANT_ALPHA};function We(k,j,at,ut,Mt,St,$t,lt,ne,zt){if(k===Ws){v===!0&&(Vt(i.BLEND),v=!1);return}if(v===!1&&(dt(i.BLEND),v=!0),k!==td){if(k!==y||zt!==T){if((S!==qs||_!==qs)&&(i.blendEquation(i.FUNC_ADD),S=qs,_=qs),zt)switch(k){case bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xs:i.blendFunc(i.ONE,i.ONE);break;case k0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case B0:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",k);break}else switch(k){case bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case k0:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case B0:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",k);break}w=null,g=null,x=null,m=null,M.set(0,0,0),E=0,y=k,T=zt}return}Mt=Mt||j,St=St||at,$t=$t||ut,(j!==S||Mt!==_)&&(i.blendEquationSeparate(ce[j],ce[Mt]),S=j,_=Mt),(at!==w||ut!==g||St!==x||$t!==m)&&(i.blendFuncSeparate(un[at],un[ut],un[St],un[$t]),w=at,g=ut,x=St,m=$t),(lt.equals(M)===!1||ne!==E)&&(i.blendColor(lt.r,lt.g,lt.b,ne),M.copy(lt),E=ne),y=k,T=!1}function Zn(k,j){k.side===Ae?Vt(i.CULL_FACE):dt(i.CULL_FACE);let at=k.side===pn;j&&(at=!at),ke(at),k.blending===bs&&k.transparent===!1?We(Ws):We(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let ut=k.stencilWrite;a.setTest(ut),ut&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),zn(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ke(k){I!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),I=k)}function hi(k){k!==Ju?(dt(i.CULL_FACE),k!==A&&(k===O0?i.cullFace(i.BACK):k===ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),A=k}function dn(k){k!==R&&(U&&i.lineWidth(k),R=k)}function zn(k,j,at){k?(dt(i.POLYGON_OFFSET_FILL),(C!==j||P!==at)&&(C=j,P=at,o.getReversed()&&(j=-j,at=-at),i.polygonOffset(j,at))):Vt(i.POLYGON_OFFSET_FILL)}function Kn(k){k?dt(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function Jn(k){k===void 0&&(k=i.TEXTURE0+N-1),W!==k&&(i.activeTexture(k),W=k)}function V(k,j,at){at===void 0&&(W===null?at=i.TEXTURE0+N-1:at=W);let ut=J[at];ut===void 0&&(ut={type:void 0,texture:void 0},J[at]=ut),(ut.type!==k||ut.texture!==j)&&(W!==at&&(i.activeTexture(at),W=at),i.bindTexture(k,j||Rt[k]),ut.type=k,ut.texture=j)}function jn(){let k=J[W];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Be(){try{i.compressedTexImage2D(...arguments)}catch(k){Zt("WebGLState:",k)}}function He(){try{i.compressedTexImage3D(...arguments)}catch(k){Zt("WebGLState:",k)}}function xt(){try{i.texSubImage2D(...arguments)}catch(k){Zt("WebGLState:",k)}}function nn(){try{i.texSubImage3D(...arguments)}catch(k){Zt("WebGLState:",k)}}function Yt(){try{i.compressedTexSubImage2D(...arguments)}catch(k){Zt("WebGLState:",k)}}function Qt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){Zt("WebGLState:",k)}}function z(){try{i.texStorage2D(...arguments)}catch(k){Zt("WebGLState:",k)}}function L(){try{i.texStorage3D(...arguments)}catch(k){Zt("WebGLState:",k)}}function X(){try{i.texImage2D(...arguments)}catch(k){Zt("WebGLState:",k)}}function ot(){try{i.texImage3D(...arguments)}catch(k){Zt("WebGLState:",k)}}function it(k){return d[k]!==void 0?d[k]:i.getParameter(k)}function ft(k,j){d[k]!==j&&(i.pixelStorei(k,j),d[k]=j)}function vt(k){Y.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Y.copy(k))}function Q(k){st.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),st.copy(k))}function tt(k,j){let at=c.get(j);at===void 0&&(at=new WeakMap,c.set(j,at));let ut=at.get(k);ut===void 0&&(ut=i.getUniformBlockIndex(j,k.name),i.uniformBlockBinding(j,ut,ut),at.set(k,ut))}function pt(k,j,at){let Mt=c.get(j).get(k);l[Mt]!==at&&(i.bindBufferBase(i.UNIFORM_BUFFER,Mt,at),l[Mt]=at)}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},W=null,J={},u={},l={},f=new WeakMap,p=[],b=null,v=!1,y=null,S=null,w=null,g=null,_=null,x=null,m=null,M=new pe(0,0,0),E=0,T=!1,I=null,A=null,R=null,C=null,P=null,Y.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:Vt,bindFramebuffer:le,getBoundFramebuffer:It,drawBuffers:Ot,useProgram:we,setBlending:We,setMaterial:Zn,setFlipSided:ke,setCullFace:hi,setLineWidth:dn,setPolygonOffset:zn,setScissorTest:Kn,activeTexture:Jn,bindTexture:V,unbindTexture:jn,compressedTexImage2D:Be,compressedTexImage3D:He,texImage2D:X,texImage3D:ot,pixelStorei:ft,getParameter:it,updateUBOMapping:tt,uniformBlockBinding:pt,texStorage2D:z,texStorage3D:L,texSubImage2D:xt,texSubImage3D:nn,compressedTexSubImage2D:Yt,compressedTexSubImage3D:Qt,scissor:vt,viewport:Q,reset:Dt}}function Yx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,b=new FinalizationRegistry(z=>p.delete(z)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(z,L){return v?new OffscreenCanvas(z,L):Er("canvas")}function S(z,L,X){let ot=1,it=Qt(z);if((it.width>X||it.height>X)&&(ot=X/Math.max(it.width,it.height)),ot<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let ft=Math.floor(ot*it.width),vt=Math.floor(ot*it.height);u===void 0&&(u=y(ft,vt));let Q=L?y(ft,vt):u;return Q.width=ft,Q.height=vt,Q.getContext("2d").drawImage(z,0,0,ft,vt),Wt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+ft+"x"+vt+")."),Q}else return"data"in z&&Wt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),z;return z}function w(z){return z.type===Pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:z.generateMipmaps}function g(z){i.generateMipmap(z)}function _(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(z,L,X,ot,it,ft=!1){if(z!==null){if(i[z]!==void 0)return i[z];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let vt;ot&&(vt=t.get("EXT_texture_norm16"),vt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=L;if(L===i.RED&&(X===i.FLOAT&&(Q=i.R32F),X===i.HALF_FLOAT&&(Q=i.R16F),X===i.UNSIGNED_BYTE&&(Q=i.R8),X===i.UNSIGNED_SHORT&&vt&&(Q=vt.R16_EXT),X===i.SHORT&&vt&&(Q=vt.R16_SNORM_EXT)),L===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.R8UI),X===i.UNSIGNED_SHORT&&(Q=i.R16UI),X===i.UNSIGNED_INT&&(Q=i.R32UI),X===i.BYTE&&(Q=i.R8I),X===i.SHORT&&(Q=i.R16I),X===i.INT&&(Q=i.R32I)),L===i.RG&&(X===i.FLOAT&&(Q=i.RG32F),X===i.HALF_FLOAT&&(Q=i.RG16F),X===i.UNSIGNED_BYTE&&(Q=i.RG8),X===i.UNSIGNED_SHORT&&vt&&(Q=vt.RG16_EXT),X===i.SHORT&&vt&&(Q=vt.RG16_SNORM_EXT)),L===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RG8UI),X===i.UNSIGNED_SHORT&&(Q=i.RG16UI),X===i.UNSIGNED_INT&&(Q=i.RG32UI),X===i.BYTE&&(Q=i.RG8I),X===i.SHORT&&(Q=i.RG16I),X===i.INT&&(Q=i.RG32I)),L===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),X===i.UNSIGNED_INT&&(Q=i.RGB32UI),X===i.BYTE&&(Q=i.RGB8I),X===i.SHORT&&(Q=i.RGB16I),X===i.INT&&(Q=i.RGB32I)),L===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),X===i.UNSIGNED_INT&&(Q=i.RGBA32UI),X===i.BYTE&&(Q=i.RGBA8I),X===i.SHORT&&(Q=i.RGBA16I),X===i.INT&&(Q=i.RGBA32I)),L===i.RGB&&(X===i.UNSIGNED_SHORT&&vt&&(Q=vt.RGB16_EXT),X===i.SHORT&&vt&&(Q=vt.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),L===i.RGBA){let tt=ft?ho:ue.getTransfer(it);X===i.FLOAT&&(Q=i.RGBA32F),X===i.HALF_FLOAT&&(Q=i.RGBA16F),X===i.UNSIGNED_BYTE&&(Q=tt===be?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&vt&&(Q=vt.RGBA16_EXT),X===i.SHORT&&vt&&(Q=vt.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function m(z,L){let X;return z?L===null||L===mn||L===Ys?X=i.DEPTH24_STENCIL8:L===Pn?X=i.DEPTH32F_STENCIL8:L===Or&&(X=i.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===mn||L===Ys?X=i.DEPTH_COMPONENT24:L===Pn?X=i.DEPTH_COMPONENT32F:L===Or&&(X=i.DEPTH_COMPONENT16),X}function M(z,L){return w(z)===!0||z.isFramebufferTexture&&z.minFilter!==Fe&&z.minFilter!==ye?Math.log2(Math.max(L.width,L.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?L.mipmaps.length:1}function E(z){let L=new WeakRef(z);n.get(z).__ref=L,p.add(L),b.register(z,L,L)}function T(z){let L=n.get(z).__ref;L!==void 0&&(p.delete(L),b.unregister(L))}function I(z){R(z.target)}function A(z){C(z.target)}function R(z){z.removeEventListener("dispose",I),T(z),N(z),z.isVideoTexture&&h.delete(z),z.isHTMLTexture&&d.delete(z)}function C(z){z.removeEventListener("dispose",A),T(z),G(z)}function P(){for(let z of p){let L=z.deref();L!==void 0&&(L.isRenderTarget===!0?C(L):R(L))}p.clear(),d.clear()}function N(z){let L=n.get(z);if(L.__webglInit===void 0)return;let X=z.source,ot=f.get(X);if(ot){let it=ot[L.__cacheKey];it.usedTimes--,it.usedTimes===0&&U(z),Object.keys(ot).length===0&&f.delete(X)}n.remove(z)}function U(z){let L=n.get(z);i.deleteTexture(L.__webglTexture);let X=z.source,ot=f.get(X);delete ot[L.__cacheKey],o.memory.textures--}function G(z){let L=n.get(z);L.__depthDisposeCallback&&L.__depthDisposeCallback();let X=z.depthTexture;if(X&&X.renderTarget===z&&R(X),z.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(L.__webglFramebuffer[it]))for(let ft=0;ft<L.__webglFramebuffer[it].length;ft++)i.deleteFramebuffer(L.__webglFramebuffer[it][ft]);else i.deleteFramebuffer(L.__webglFramebuffer[it]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[it])}else{if(Array.isArray(L.__webglFramebuffer))for(let it=0;it<L.__webglFramebuffer.length;it++)i.deleteFramebuffer(L.__webglFramebuffer[it]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let it=0;it<L.__webglColorRenderbuffer.length;it++)L.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[it]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let ot=z.textures;for(let it=0,ft=ot.length;it<ft;it++){let vt=n.get(ot[it]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),o.memory.textures--),n.remove(ot[it])}n.remove(z)}let B=0;function W(){B=0}function J(){return B}function et(z){B=z}function Tt(){let z=B;return z>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,z}function Y(z){let L=[];return L.push(z.wrapS),L.push(z.wrapT),L.push(z.wrapR||0),L.push(z.magFilter),L.push(z.minFilter),L.push(z.anisotropy),L.push(z.internalFormat),L.push(z.format),L.push(z.type),L.push(z.generateMipmaps),L.push(z.mipmapsAutoUpdate),L.push(z.premultiplyAlpha),L.push(z.flipY),L.push(z.unpackAlignment),L.push(z.colorSpace),L.join()}function st(z,L){let X=n.get(z);if(z.isVideoTexture&&nn(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&X.__version!==z.version){let ot=z.image;if(ot===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{We(X,z,L);return}}else z.isExternalTexture&&(X.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+L)}function ht(z,L){let X=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&X.__version!==z.version){We(X,z,L);return}else z.isExternalTexture&&(X.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+L)}function Rt(z,L){let X=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&X.__version!==z.version){We(X,z,L);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+L)}function dt(z,L){let X=n.get(z);if(z.version>0&&X.__version!==z.version){Zn(X,z,L);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+L)}let Vt={[is]:i.REPEAT,[Fi]:i.CLAMP_TO_EDGE,[Ka]:i.MIRRORED_REPEAT},le={[Fe]:i.NEAREST,[Cl]:i.NEAREST_MIPMAP_NEAREST,[j0]:i.NEAREST_MIPMAP_LINEAR,[ye]:i.LINEAR,[_d]:i.LINEAR_MIPMAP_NEAREST,[rn]:i.LINEAR_MIPMAP_LINEAR},It={[wd]:i.NEVER,[ah]:i.ALWAYS,[Ed]:i.LESS,[$s]:i.LEQUAL,[Td]:i.EQUAL,[oh]:i.GEQUAL,[Ad]:i.GREATER,[Rd]:i.NOTEQUAL};function Ot(z,L){let X=L.magFilter,ot=L.minFilter;if(L.type===Pn&&L.format!==Oi&&L.format!==Vi&&t.has("OES_texture_float_linear")===!1&&((X!==Fe||ot!==Fe&&ot!==Cl)&&zi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Fe,ot=ot!==Fe&&ot!==ye&&L.mipmaps.length>0?Cl:Fe),i.texParameteri(z,i.TEXTURE_WRAP_S,Vt[L.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,Vt[L.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,Vt[L.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,le[X]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,le[ot]),L.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,It[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Fe||L.minFilter!==j0&&L.minFilter!==rn||L.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(z,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function we(z,L){let X=!1;z.__webglInit===void 0&&(z.__webglInit=!0,L.addEventListener("dispose",I),E(L));let ot=L.source,it=f.get(ot);it===void 0&&(it={},f.set(ot,it));let ft=Y(L);if(ft!==z.__cacheKey){it[ft]===void 0&&(it[ft]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),it[ft].usedTimes++;let vt=it[z.__cacheKey];vt!==void 0&&(it[z.__cacheKey].usedTimes--,vt.usedTimes===0&&U(L)),z.__cacheKey=ft,z.__webglTexture=it[ft].texture}return X}function ce(z,L,X){return Math.floor(Math.floor(z/X)/L)}function un(z,L,X,ot){let ft=z.updateRanges;if(ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,L.width,L.height,X,ot,L.data);else{ft.sort((Dt,k)=>Dt.start-k.start);let vt=0;for(let Dt=1;Dt<ft.length;Dt++){let k=ft[vt],j=ft[Dt],at=k.start+k.count,ut=ce(j.start,L.width,4),Mt=ce(k.start,L.width,4);j.start<=at+1&&ut===Mt&&ce(j.start+j.count-1,L.width,4)===ut?k.count=Math.max(k.count,j.start+j.count-k.start):(++vt,ft[vt]=j)}ft.length=vt+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,L.width);for(let Dt=0,k=ft.length;Dt<k;Dt++){let j=ft[Dt],at=Math.floor(j.start/4),ut=Math.ceil(j.count/4),Mt=at%L.width,St=Math.floor(at/L.width),$t=ut,lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St),e.texSubImage2D(i.TEXTURE_2D,0,Mt,St,$t,lt,X,ot,L.data)}z.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function We(z,L,X){let ot=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(ot=i.TEXTURE_3D);let it=we(z,L),ft=L.source;e.bindTexture(ot,z.__webglTexture,i.TEXTURE0+X);let vt=n.get(ft);if(ft.version!==vt.__version||it===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let lt=ue.getPrimaries(ue.workingColorSpace),ne=L.colorSpace===Vn?null:ue.getPrimaries(L.colorSpace),zt=L.colorSpace===Vn||lt===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment);let tt=S(L.image,!1,s.maxTextureSize);tt=Yt(L,tt);let pt=r.convert(L.format,L.colorSpace),Dt=r.convert(L.type),k=x(L.internalFormat,pt,Dt,L.normalized,L.colorSpace,L.isVideoTexture);Ot(ot,L);let j,at=L.mipmaps,ut=L.isVideoTexture!==!0,Mt=vt.__version===void 0||it===!0,St=ft.dataReady,$t=M(L,tt);if(L.isDepthTexture)k=m(L.format===Vi,L.type),Mt&&(ut?e.texStorage2D(i.TEXTURE_2D,1,k,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,k,tt.width,tt.height,0,pt,Dt,null));else if(L.isDataTexture)if(at.length>0){ut&&Mt&&e.texStorage2D(i.TEXTURE_2D,$t,k,at[0].width,at[0].height);for(let lt=0,ne=at.length;lt<ne;lt++)j=at[lt],ut?St&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,j.width,j.height,pt,Dt,j.data):e.texImage2D(i.TEXTURE_2D,lt,k,j.width,j.height,0,pt,Dt,j.data);L.generateMipmaps=!1}else ut?(Mt&&e.texStorage2D(i.TEXTURE_2D,$t,k,tt.width,tt.height),St&&un(L,tt,pt,Dt)):e.texImage2D(i.TEXTURE_2D,0,k,tt.width,tt.height,0,pt,Dt,tt.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){ut&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,k,at[0].width,at[0].height,tt.depth);for(let lt=0,ne=at.length;lt<ne;lt++)if(j=at[lt],L.format!==_i)if(pt!==null)if(ut){if(St)if(L.layerUpdates.size>0){let zt=mh(j.width,j.height,L.format,L.type);for(let wt of L.layerUpdates){let ie=j.data.subarray(wt*zt/j.data.BYTES_PER_ELEMENT,(wt+1)*zt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,wt,j.width,j.height,1,pt,ie)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,j.width,j.height,tt.depth,pt,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,k,j.width,j.height,tt.depth,0,j.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,j.width,j.height,tt.depth,pt,Dt,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,k,j.width,j.height,tt.depth,0,pt,Dt,j.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{ut&&Mt&&e.texStorage2D(i.TEXTURE_2D,$t,k,at[0].width,at[0].height);for(let lt=0,ne=at.length;lt<ne;lt++)j=at[lt],L.format!==_i?pt!==null?ut?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,j.width,j.height,pt,j.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,k,j.width,j.height,0,j.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?St&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,j.width,j.height,pt,Dt,j.data):e.texImage2D(i.TEXTURE_2D,lt,k,j.width,j.height,0,pt,Dt,j.data)}else if(L.isDataArrayTexture)if(ut){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,k,tt.width,tt.height,tt.depth),St)if(L.layerUpdates.size>0){let lt=mh(tt.width,tt.height,L.format,L.type);for(let ne of L.layerUpdates){let zt=tt.data.subarray(ne*lt/tt.data.BYTES_PER_ELEMENT,(ne+1)*lt/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,tt.width,tt.height,1,pt,Dt,zt)}L.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,pt,Dt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,k,tt.width,tt.height,tt.depth,0,pt,Dt,tt.data);else if(L.isData3DTexture)ut?(Mt&&e.texStorage3D(i.TEXTURE_3D,$t,k,tt.width,tt.height,tt.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,pt,Dt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,k,tt.width,tt.height,tt.depth,0,pt,Dt,tt.data);else if(L.isFramebufferTexture){if(Mt)if(ut)e.texStorage2D(i.TEXTURE_2D,$t,k,tt.width,tt.height);else{let lt=tt.width,ne=tt.height;for(let zt=0;zt<$t;zt++)e.texImage2D(i.TEXTURE_2D,zt,k,lt,ne,0,pt,Dt,null),lt>>=1,ne>>=1}}else if(L.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let lt=i.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==lt){lt.appendChild(tt),d.add(L),lt.onpaint=ie=>{let je=ie.changedElements;for(let ui of d)je.includes(ui.image)&&(ui.needsUpdate=!0)},lt.requestPaint();return}let ne;try{ne=lt.getElementImageDefaultSize(tt)}catch(ie){if(ie.name!=="InvalidStateError")throw ie;lt.requestPaint();return}let zt=Math.ceil(ne.width),wt=Math.ceil(ne.height);if(zt===0||wt===0)return;(Mt||z.__width!==zt||z.__height!==wt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,zt,wt,0,i.RGBA,i.UNSIGNED_BYTE,null),z.__width=zt,z.__height=wt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,tt,{width:zt,height:wt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(at.length>0){if(ut&&Mt){let lt=Qt(at[0]);e.texStorage2D(i.TEXTURE_2D,$t,k,lt.width,lt.height)}for(let lt=0,ne=at.length;lt<ne;lt++)j=at[lt],ut?St&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,pt,Dt,j):e.texImage2D(i.TEXTURE_2D,lt,k,pt,Dt,j);L.generateMipmaps=!1}else if(ut){if(Mt){let lt=Qt(tt);e.texStorage2D(i.TEXTURE_2D,$t,k,lt.width,lt.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,Dt,tt)}else e.texImage2D(i.TEXTURE_2D,0,k,pt,Dt,tt);w(L)&&L.mipmapsAutoUpdate===!0&&g(ot),vt.__version=ft.version,L.onUpdate&&L.onUpdate(L)}z.__version=L.version}function Zn(z,L,X){if(L.image.length!==6)return;let ot=we(z,L),it=L.source;e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+X);let ft=n.get(it);if(it.version!==ft.__version||ot===!0){e.activeTexture(i.TEXTURE0+X);let vt=ue.getPrimaries(ue.workingColorSpace),Q=L.colorSpace===Vn?null:ue.getPrimaries(L.colorSpace),tt=L.colorSpace===Vn||vt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let pt=L.isCompressedTexture||L.image[0].isCompressedTexture,Dt=L.image[0]&&L.image[0].isDataTexture,k=[];for(let wt=0;wt<6;wt++)!pt&&!Dt?k[wt]=S(L.image[wt],!0,s.maxCubemapSize):k[wt]=Dt?L.image[wt].image:L.image[wt],k[wt]=Yt(L,k[wt]);let j=k[0],at=r.convert(L.format,L.colorSpace),ut=r.convert(L.type),Mt=x(L.internalFormat,at,ut,L.normalized,L.colorSpace),St=L.isVideoTexture!==!0,$t=ft.__version===void 0||ot===!0,lt=it.dataReady,ne=M(L,j);Ot(i.TEXTURE_CUBE_MAP,L);let zt;if(L.isDepthTexture){if(Mt=m(L.format===Vi,L.type),$t)if(St)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Mt,j.width,j.height);else for(let wt=0;wt<6;wt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,j.width,j.height,0,at,ut,null)}else if(pt){St&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Mt,j.width,j.height);for(let wt=0;wt<6;wt++){zt=k[wt].mipmaps;for(let ie=0;ie<zt.length;ie++){let je=zt[ie];L.format!==_i?at!==null?St?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie,0,0,je.width,je.height,at,je.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie,Mt,je.width,je.height,0,je.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie,0,0,je.width,je.height,at,ut,je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie,Mt,je.width,je.height,0,at,ut,je.data)}}}else{if(zt=L.mipmaps,St&&$t){zt.length>0&&ne++;let wt=Qt(k[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Mt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Dt){St?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,k[wt].width,k[wt].height,at,ut,k[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,k[wt].width,k[wt].height,0,at,ut,k[wt].data);for(let ie=0;ie<zt.length;ie++){let ui=zt[ie].image[wt].image;St?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie+1,0,0,ui.width,ui.height,at,ut,ui.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie+1,Mt,ui.width,ui.height,0,at,ut,ui.data)}}else{St?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,at,ut,k[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,at,ut,k[wt]);for(let ie=0;ie<zt.length;ie++){let je=zt[ie];St?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie+1,0,0,at,ut,je.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie+1,Mt,at,ut,je.image[wt])}}}w(L)&&L.mipmapsAutoUpdate===!0&&g(i.TEXTURE_CUBE_MAP),ft.__version=it.version,L.onUpdate&&L.onUpdate(L)}z.__version=L.version}function ke(z,L,X,ot,it,ft){let vt=r.convert(X.format,X.colorSpace),Q=r.convert(X.type),tt=x(X.internalFormat,vt,Q,X.normalized,X.colorSpace),pt=n.get(L),Dt=n.get(X);if(Dt.__renderTarget=L,!pt.__hasExternalTextures){let k=Math.max(1,L.width>>ft),j=Math.max(1,L.height>>ft);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,ft,tt,k,j,L.depth,0,vt,Q,null):e.texImage2D(it,ft,tt,k,j,0,vt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,z),xt(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,it,Dt.__webglTexture,0,He(L)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,it,Dt.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function hi(z,L,X){if(i.bindRenderbuffer(i.RENDERBUFFER,z),L.depthBuffer){let ot=L.depthTexture,it=ot&&ot.isDepthTexture?ot.type:null,ft=m(L.stencilBuffer,it),vt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xt(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He(L),ft,L.width,L.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,He(L),ft,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,ft,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,z)}else{let ot=L.textures;for(let it=0;it<ot.length;it++){let ft=ot[it],vt=r.convert(ft.format,ft.colorSpace),Q=r.convert(ft.type),tt=x(ft.internalFormat,vt,Q,ft.normalized,ft.colorSpace);xt(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He(L),tt,L.width,L.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,He(L),tt,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,tt,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dn(z,L,X){let ot=L.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,z),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(L.depthTexture);it.__renderTarget=L;let ft=ot?L.depthTexture.image[0]:L.depthTexture.image;(!it.__webglTexture||ft.width!==L.width||ft.height!==L.height)&&(ft.width=L.width,ft.height=L.height,L.depthTexture.needsUpdate=!0),ot?dt(L.depthTexture,0):st(L.depthTexture,0);let vt=it.__webglTexture,Q=He(L),tt=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,pt=L.depthTexture.format===Vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(L.depthTexture.format===Oi)xt(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,tt,vt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,pt,tt,vt,0);else if(L.depthTexture.format===Vi)xt(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,tt,vt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,pt,tt,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function zn(z){let L=n.get(z),X=z.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==z.depthTexture){let ot=z.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),ot){let it=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,ot.removeEventListener("dispose",it)};ot.addEventListener("dispose",it),L.__depthDisposeCallback=it}L.__boundDepthTexture=ot}if(z.depthTexture&&!L.__autoAllocateDepthBuffer)if(X)for(let ot=0;ot<6;ot++)dn(L.__webglFramebuffer[ot],z,ot);else z.texture.mipmaps.length>0?dn(L.__webglFramebuffer[0],z,0):dn(L.__webglFramebuffer,z,0);else if(X){L.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[ot]),L.__webglDepthbuffer[ot]===void 0)L.__webglDepthbuffer[ot]=i.createRenderbuffer(),hi(L.__webglDepthbuffer[ot],z,!1);else{let it=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=L.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,ft)}}else if(z.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),hi(L.__webglDepthbuffer,z,!1);else{let it=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kn(z,L,X){let ot=n.get(z);L!==void 0&&ke(ot.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&zn(z)}function Jn(z){let L=z.texture,X=n.get(z),ot=n.get(L);z.addEventListener("dispose",A),E(z);let it=z.textures,ft=z.isWebGLCubeRenderTarget===!0,vt=it.length>1;if(vt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=L.version,o.memory.textures++),ft){X.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(L.mipmaps.length>0){X.__webglFramebuffer[Q]=[];for(let tt=0;tt<L.mipmaps.length;tt++)X.__webglFramebuffer[Q][tt]=i.createFramebuffer()}else X.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(L.mipmaps.length>0){X.__webglFramebuffer=[];for(let Q=0;Q<L.mipmaps.length;Q++)X.__webglFramebuffer[Q]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(vt)for(let Q=0,tt=it.length;Q<tt;Q++){let pt=n.get(it[Q]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(z.samples>0&&xt(z)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Q=0;Q<it.length;Q++){let tt=it[Q];X.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Q]);let pt=r.convert(tt.format,tt.colorSpace),Dt=r.convert(tt.type),k=x(tt.internalFormat,pt,Dt,tt.normalized,tt.colorSpace,z.isXRRenderTarget===!0),j=He(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,k,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,X.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),hi(X.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),Ot(i.TEXTURE_CUBE_MAP,L);for(let Q=0;Q<6;Q++)if(L.mipmaps.length>0)for(let tt=0;tt<L.mipmaps.length;tt++)ke(X.__webglFramebuffer[Q][tt],z,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else ke(X.__webglFramebuffer[Q],z,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);w(L)?g(i.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let Q=0,tt=it.length;Q<tt;Q++){let pt=it[Q],Dt=n.get(pt),k=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(k=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(k,Dt.__webglTexture),Ot(k,pt),ke(X.__webglFramebuffer,z,pt,i.COLOR_ATTACHMENT0+Q,k,0),w(pt)&&g(k)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Q=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,ot.__webglTexture),Ot(Q,L),L.mipmaps.length>0)for(let tt=0;tt<L.mipmaps.length;tt++)ke(X.__webglFramebuffer[tt],z,L,i.COLOR_ATTACHMENT0,Q,tt);else ke(X.__webglFramebuffer,z,L,i.COLOR_ATTACHMENT0,Q,0);w(L)?g(Q):L.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}z.depthBuffer&&zn(z)}function V(z){let L=z.textures;for(let X=0,ot=L.length;X<ot;X++){let it=L[X];if(w(it)&&it.mipmapsAutoUpdate===!0){let ft=_(z),vt=n.get(it).__webglTexture;e.bindTexture(ft,vt),g(ft),e.unbindTexture()}}}let jn=[];function Be(z){if(z.samples>0){if(xt(z)===!1){let L=z.textures,X=z.width,ot=z.height,it=i.COLOR_BUFFER_BIT,ft=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(z),Q=L.length>1;if(Q)for(let pt=0;pt<L.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let pt=0;pt<L.length;pt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[pt]);let Dt=n.get(L[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Dt,0)}i.blitFramebuffer(0,0,X,ot,0,0,X,ot,it,i.NEAREST),l===!0&&(jn.length=0,jn.push(i.COLOR_ATTACHMENT0+pt),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&jn.push(ft),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,jn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let pt=0;pt<L.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[pt]);let Dt=n.get(L[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&l){let L=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function He(z){return Math.min(s.maxSamples,z.samples)}function xt(z){let L=n.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function nn(z){let L=o.render.frame;h.get(z)!==L&&(h.set(z,L),z.update())}function Yt(z,L){let X=z.colorSpace,ot=z.format,it=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||X!==Os&&X!==Vn&&(ue.getTransfer(X)===be?(ot!==_i||it!==En)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",X)),L}function Qt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=Tt,this.resetTextureUnits=W,this.getTextureUnits=J,this.setTextureUnits=et,this.setTexture2D=st,this.setTexture2DArray=ht,this.setTexture3D=Rt,this.setTextureCube=dt,this.rebindTextures=Kn,this.setupRenderTarget=Jn,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=zn,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=xt,this.dispose=P}function $x(i,t){function e(n,s=Vn){let r,o=ue.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===Il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Q0)return i.BYTE;if(n===th)return i.SHORT;if(n===Or)return i.UNSIGNED_SHORT;if(n===Pl)return i.INT;if(n===mn)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===ih)return i.ALPHA;if(n===sh)return i.RGB;if(n===_i)return i.RGBA;if(n===Oi)return i.DEPTH_COMPONENT;if(n===Vi)return i.DEPTH_STENCIL;if(n===Fo)return i.RED;if(n===Dl)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===Nl)return i.RG_INTEGER;if(n===Ul)return i.RGBA_INTEGER;if(n===zo||n===Oo||n===ko||n===Bo)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fl||n===zl||n===Ol||n===kl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bl||n===Hl||n===Gl||n===Vl||n===Wl||n===Ho||n===Xl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bl||n===Hl)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Vl)return r.COMPRESSED_R11_EAC;if(n===Wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ho)return r.COMPRESSED_RG11_EAC;if(n===Xl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ql||n===Yl||n===$l||n===Zl||n===Kl||n===Jl||n===jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ql)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$l)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ql)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ec)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ic)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oc||n===ac||n===lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===oc)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cc||n===hc||n===Go||n===uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Zx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new So(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Hn({vertexShader:Zx,fragmentShader:Kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new Co(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ih=class extends ki{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,b=typeof XRWebGLBinding<"u",v=new Ph,y={},S=e.getContextAttributes(),w=null,g=null,_=[],x=[],m=new gt,M=null,E=null,T=new tn;T.viewport=new de;let I=new tn;I.viewport=new de;let A=[T,I],R=new Al,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let st=_[Y];return st===void 0&&(st=new Rr,_[Y]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Y){let st=_[Y];return st===void 0&&(st=new Rr,_[Y]=st),st.getGripSpace()},this.getHand=function(Y){let st=_[Y];return st===void 0&&(st=new Rr,_[Y]=st),st.getHandSpace()};function N(Y){let st=x.indexOf(Y.inputSource);if(st===-1)return;let ht=_[st];ht!==void 0&&(ht.update(Y.inputSource,Y.frame,c||o),ht.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",G);for(let Y=0;Y<_.length;Y++){let st=x[Y];st!==null&&(x[Y]=null,_[Y].disconnect(st))}C=null,P=null,v.reset();for(let Y in y)delete y[Y];if(t.setRenderTarget(w),f=null,u=null,d=null,s=null,g=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(m.width,m.height,!1),E!==null){let Y=E.camera;Y.fov=E.fov,Y.zoom=E.zoom,Y.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",U),s.addEventListener("inputsourceschange",G),S.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(m),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,Rt=null,dt=null;S.depth&&(dt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=S.stencil?Vi:Oi,Rt=S.stencil?Ys:mn);let Vt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Vt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),g=new Le(u.textureWidth,u.textureHeight,{format:_i,type:En,depthTexture:new Cn(u.textureWidth,u.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ht={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),g=new Le(f.framebufferWidth,f.framebufferHeight,{format:_i,type:En,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(Y){for(let st=0;st<Y.removed.length;st++){let ht=Y.removed[st],Rt=x.indexOf(ht);Rt>=0&&(x[Rt]=null,_[Rt].disconnect(ht))}for(let st=0;st<Y.added.length;st++){let ht=Y.added[st],Rt=x.indexOf(ht);if(Rt===-1){for(let Vt=0;Vt<_.length;Vt++)if(Vt>=x.length){x.push(ht),Rt=Vt;break}else if(x[Vt]===null){x[Vt]=ht,Rt=Vt;break}if(Rt===-1)break}let dt=_[Rt];dt&&dt.connect(ht)}}function B(Y,st){st===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(st.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let st=Y.near,ht=Y.far;v.texture!==null&&(v.depthNear>0&&(st=v.depthNear),v.depthFar>0&&(ht=v.depthFar)),R.near=I.near=T.near=st,R.far=I.far=T.far=ht,(C!==R.near||P!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),C=R.near,P=R.far),R.layers.mask=Y.layers.mask|6,T.layers.mask=R.layers.mask&-5,I.layers.mask=R.layers.mask&-3;let Rt=Y.parent,dt=R.cameras;B(R,Rt);for(let Vt=0;Vt<dt.length;Vt++)B(dt[Vt],Rt);R.projectionMatrix.copy(T.projectionMatrix),R.projectionMatrixInverse.copy(T.projectionMatrixInverse),E===null&&Y.isPerspectiveCamera&&(E={camera:Y,fov:Y.fov,zoom:Y.zoom}),W(Y,R,Rt)};function W(Y,st,ht){ht===null?Y.matrix.copy(st.matrixWorld):(Y.matrix.copy(ht.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(st.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(st.projectionMatrix),Y.projectionMatrixInverse.copy(st.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ja*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(R)},this.getCameraTexture=function(Y){return y[Y]};let J=null;function et(Y,st){if(h=st.getViewerPose(c||o),p=st,h!==null){let ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(g,f.framebuffer),t.setRenderTarget(g));let Rt=!1;ht.length!==R.cameras.length&&(R.cameras.length=0,Rt=!0);for(let It=0;It<ht.length;It++){let Ot=ht[It],we=null;if(f!==null)we=f.getViewport(Ot);else{let un=d.getViewSubImage(u,Ot);we=un.viewport,It===0&&(t.setRenderTargetTextures(g,un.colorTexture,un.depthStencilTexture),t.setRenderTarget(g))}let ce=A[It];ce===void 0&&(ce=new tn,ce.layers.enable(It),ce.viewport=new de,A[It]=ce),ce.matrix.fromArray(Ot.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(Ot.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(we.x,we.y,we.width,we.height),It===0&&(R.matrix.copy(ce.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Rt===!0&&R.cameras.push(ce)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){d=n.getBinding();let It=d.getDepthInformation(ht[0]);It&&It.isValid&&It.texture&&v.init(It,s.renderState)}if(dt&&dt.includes("camera-access")&&b){t.state.unbindTexture(),d=n.getBinding();for(let It=0;It<ht.length;It++){let Ot=ht[It].camera;if(Ot){let we=y[Ot];we||(we=new So,y[Ot]=we);let ce=d.getCameraImage(Ot);we.sourceTexture=ce}}}}for(let ht=0;ht<_.length;ht++){let Rt=x[ht],dt=_[ht];Rt!==null&&dt!==void 0&&dt.update(Rt,st,c||o)}J&&J(Y,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),p=null}let Tt=new hf;Tt.setAnimationLoop(et),this.setAnimationLoop=function(Y){J=Y},this.dispose=function(){}}},Jx=new Me,_f=new Jt;_f.set(-1,0,0,0,1,0,0,0,1);function jx(i,t){function e(v,y){v.matrixAutoUpdate===!0&&v.updateMatrix(),y.value.copy(v.matrix)}function n(v,y){y.color.getRGB(v.fogColor.value,dh(i)),y.isFog?(v.fogNear.value=y.near,v.fogFar.value=y.far):y.isFogExp2&&(v.fogDensity.value=y.density)}function s(v,y,S,w,g){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?r(v,y):y.isMeshLambertMaterial?(r(v,y),y.envMap&&(v.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(r(v,y),d(v,y)):y.isMeshPhongMaterial?(r(v,y),h(v,y),y.envMap&&(v.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(r(v,y),u(v,y),y.isMeshPhysicalMaterial&&f(v,y,g)):y.isMeshMatcapMaterial?(r(v,y),p(v,y)):y.isMeshDepthMaterial?r(v,y):y.isMeshDistanceMaterial?(r(v,y),b(v,y)):y.isMeshNormalMaterial?r(v,y):y.isLineBasicMaterial?(o(v,y),y.isLineDashedMaterial&&a(v,y)):y.isPointsMaterial?l(v,y,S,w):y.isSpriteMaterial?c(v,y):y.isShadowMaterial?(v.color.value.copy(y.color),v.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function r(v,y){v.opacity.value=y.opacity,y.color&&v.diffuse.value.copy(y.color),y.emissive&&v.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(v.map.value=y.map,e(y.map,v.mapTransform)),y.alphaMap&&(v.alphaMap.value=y.alphaMap,e(y.alphaMap,v.alphaMapTransform)),y.bumpMap&&(v.bumpMap.value=y.bumpMap,e(y.bumpMap,v.bumpMapTransform),v.bumpScale.value=y.bumpScale,y.side===pn&&(v.bumpScale.value*=-1)),y.normalMap&&(v.normalMap.value=y.normalMap,e(y.normalMap,v.normalMapTransform),v.normalScale.value.copy(y.normalScale),y.side===pn&&v.normalScale.value.negate()),y.displacementMap&&(v.displacementMap.value=y.displacementMap,e(y.displacementMap,v.displacementMapTransform),v.displacementScale.value=y.displacementScale,v.displacementBias.value=y.displacementBias),y.emissiveMap&&(v.emissiveMap.value=y.emissiveMap,e(y.emissiveMap,v.emissiveMapTransform)),y.specularMap&&(v.specularMap.value=y.specularMap,e(y.specularMap,v.specularMapTransform)),y.alphaTest>0&&(v.alphaTest.value=y.alphaTest);let S=t.get(y),w=S.envMap,g=S.envMapRotation;w&&(v.envMap.value=w,v.envMapRotation.value.setFromMatrix4(Jx.makeRotationFromEuler(g)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(_f),v.reflectivity.value=y.reflectivity,v.ior.value=y.ior,v.refractionRatio.value=y.refractionRatio),y.lightMap&&(v.lightMap.value=y.lightMap,v.lightMapIntensity.value=y.lightMapIntensity,e(y.lightMap,v.lightMapTransform)),y.aoMap&&(v.aoMap.value=y.aoMap,v.aoMapIntensity.value=y.aoMapIntensity,e(y.aoMap,v.aoMapTransform))}function o(v,y){v.diffuse.value.copy(y.color),v.opacity.value=y.opacity,y.map&&(v.map.value=y.map,e(y.map,v.mapTransform))}function a(v,y){v.dashSize.value=y.dashSize,v.totalSize.value=y.dashSize+y.gapSize,v.scale.value=y.scale}function l(v,y,S,w){v.diffuse.value.copy(y.color),v.opacity.value=y.opacity,v.size.value=y.size*S,v.scale.value=w*.5,y.map&&(v.map.value=y.map,e(y.map,v.uvTransform)),y.alphaMap&&(v.alphaMap.value=y.alphaMap,e(y.alphaMap,v.alphaMapTransform)),y.alphaTest>0&&(v.alphaTest.value=y.alphaTest)}function c(v,y){v.diffuse.value.copy(y.color),v.opacity.value=y.opacity,v.rotation.value=y.rotation,y.map&&(v.map.value=y.map,e(y.map,v.mapTransform)),y.alphaMap&&(v.alphaMap.value=y.alphaMap,e(y.alphaMap,v.alphaMapTransform)),y.alphaTest>0&&(v.alphaTest.value=y.alphaTest)}function h(v,y){v.specular.value.copy(y.specular),v.shininess.value=Math.max(y.shininess,1e-4)}function d(v,y){y.gradientMap&&(v.gradientMap.value=y.gradientMap)}function u(v,y){v.metalness.value=y.metalness,y.metalnessMap&&(v.metalnessMap.value=y.metalnessMap,e(y.metalnessMap,v.metalnessMapTransform)),v.roughness.value=y.roughness,y.roughnessMap&&(v.roughnessMap.value=y.roughnessMap,e(y.roughnessMap,v.roughnessMapTransform)),y.envMap&&(v.envMapIntensity.value=y.envMapIntensity)}function f(v,y,S){v.ior.value=y.ior,y.diffuseRoughness>0&&(v.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=y.diffuseRoughnessMap,e(y.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),y.sheen>0&&(v.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),v.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(v.sheenColorMap.value=y.sheenColorMap,e(y.sheenColorMap,v.sheenColorMapTransform)),y.sheenRoughnessMap&&(v.sheenRoughnessMap.value=y.sheenRoughnessMap,e(y.sheenRoughnessMap,v.sheenRoughnessMapTransform))),y.clearcoat>0&&(v.clearcoat.value=y.clearcoat,v.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(v.clearcoatMap.value=y.clearcoatMap,e(y.clearcoatMap,v.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,e(y.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(v.clearcoatNormalMap.value=y.clearcoatNormalMap,e(y.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===pn&&v.clearcoatNormalScale.value.negate())),y.dispersion>0&&(v.dispersion.value=y.dispersion),y.retroreflectivity>0&&(v.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(v.iridescence.value=y.iridescence,v.iridescenceIOR.value=y.iridescenceIOR,v.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(v.iridescenceMap.value=y.iridescenceMap,e(y.iridescenceMap,v.iridescenceMapTransform)),y.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=y.iridescenceThicknessMap,e(y.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),y.transmission>0&&(v.transmission.value=y.transmission,v.transmissionSamplerMap.value=S.texture,v.transmissionSamplerSize.value.set(S.width,S.height),y.transmissionMap&&(v.transmissionMap.value=y.transmissionMap,e(y.transmissionMap,v.transmissionMapTransform)),v.thickness.value=y.thickness,y.thicknessMap&&(v.thicknessMap.value=y.thicknessMap,e(y.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=y.attenuationDistance,v.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(v.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(v.anisotropyMap.value=y.anisotropyMap,e(y.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=y.specularIntensity,v.specularColor.value.copy(y.specularColor),y.specularColorMap&&(v.specularColorMap.value=y.specularColorMap,e(y.specularColorMap,v.specularColorMapTransform)),y.specularIntensityMap&&(v.specularIntensityMap.value=y.specularIntensityMap,e(y.specularIntensityMap,v.specularIntensityMapTransform))}function p(v,y){y.matcap&&(v.matcap.value=y.matcap)}function b(v,y){let S=t.get(y).light;v.referencePosition.value.setFromMatrixPosition(S.matrixWorld),v.nearDistance.value=S.shadow.camera.near,v.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qx(i,t,e,n){let s={},r={};function o(S,w){let g=w.program;n.uniformBlockBinding(S,g,s[S.id])}function a(S,w){let g=s[S.id];g===void 0&&(p(S),g=l(S),s[S.id]=g,S.addEventListener("dispose",v));let _=w.program;n.updateUBOMapping(S,_);let x=t.render.frame;r[S.id]!==x&&(c(S),r[S.id]=x)}function l(S){let w=i.createBuffer(),g=S.__size,_=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,g,_),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(S){let w=s[S.id],g=S.uniforms,_=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let x=0,m=g.length;x<m;x++){let M=g[x];if(Array.isArray(M))for(let E=0,T=M.length;E<T;E++)h(M[E],x,E,_);else h(M,x,0,_)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,w,g,_){if(u(S,w,g,_)===!0){let x=S.__offset,m=S.value;if(Array.isArray(m)){let M=0;for(let E=0;E<m.length;E++){let T=m[E],I=b(T,!0);d(T,S.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,S.__data)}}function d(S,w,g){typeof S=="number"||typeof S=="boolean"?w[g]=S:S.isMatrix3?(w[g]=S.elements[0],w[g+1]=S.elements[1],w[g+2]=S.elements[2],w[g+3]=0,w[g+4]=S.elements[3],w[g+5]=S.elements[4],w[g+6]=S.elements[5],w[g+7]=0,w[g+8]=S.elements[6],w[g+9]=S.elements[7],w[g+10]=S.elements[8],w[g+11]=0):ArrayBuffer.isView(S)?w.set(S.subarray(0,w.length-g),g):S.toArray(w,g)}function u(S,w,g,_){let x=S.value,m=w+"_"+g;if(Array.isArray(x)){_[m]===void 0&&(_[m]=[]);let M=_[m],E=!1;for(let T=0;T<x.length;T++)f(x[T],M,T)===!0&&(E=!0);return E}return f(x,_,m)}function f(S,w,g){if(w[g]===void 0)return typeof S=="number"||typeof S=="boolean"?w[g]=S:ArrayBuffer.isView(S)?w[g]=S.slice():w[g]=S.clone(),!0;{let _=w[g];if(typeof S=="number"||typeof S=="boolean"){if(_!==S)return w[g]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(_.equals(S)===!1)return _.copy(S),!0}}return!1}function p(S){let w=S.uniforms,g=0,_=16;for(let m=0,M=w.length;m<M;m++){let E=Array.isArray(w[m])?w[m]:[w[m]];for(let T=0,I=E.length;T<I;T++){let A=E[T],R=Array.isArray(A.value)?A.value:[A.value],C=Array.isArray(w[m])||Array.isArray(A.value),P=g;for(let U=0,G=R.length;U<G;U++){let B=R[U],W=b(B,C),J=g%_,et=J%W.boundary,Tt=J+et;g+=et,Tt!==0&&_-Tt<W.storage&&(g+=_-Tt),U===0&&(P=g),g+=W.storage}let N=A.type==="int"?Int32Array:A.type==="uint"?Uint32Array:Float32Array;A.__data=new N((g-P)/Float32Array.BYTES_PER_ELEMENT),A.__offset=P}}let x=g%_;return x>0&&(g+=_-x),S.__size=g,S.__cache={},this}function b(S,w){let g={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(g.boundary=4,g.storage=4):S.isVector2?(g.boundary=8,g.storage=8):S.isVector3||S.isColor?(g.boundary=16,g.storage=12):S.isVector4?(g.boundary=16,g.storage=16):S.isMatrix3?(g.boundary=16,g.storage=48):S.isMatrix4?(g.boundary=16,g.storage=64):S.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(g.boundary=16,g.storage=S.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",S),w===!0&&(g.boundary=16,g.storage=Math.ceil(g.storage/16)*16),g}function v(S){let w=S.target;w.removeEventListener("dispose",v),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function y(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:y}}var t4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;function e4(){return Xi===null&&(Xi=new Rn(t4,16,16,Wi,In),Xi.name="DFG_LUT",Xi.minFilter=ye,Xi.magFilter=ye,Xi.wrapS=Fi,Xi.wrapT=Fi,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var vc=class{constructor(t={}){let{canvas:e=Pd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=En}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let b=f,v=new Set([Ul,Nl,Dl]),y=new Set([En,mn,Or,Ys,Il,Ll]),S=new Uint32Array(4),w=new Int32Array(4),g={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,x=null,m=[],M=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,I=!1,A=null,R=null,C=null,P=null;this._outputColorSpace=Bn;let N=0,U=0,G=null,B=-1,W=null,J=new de,et=new de,Tt=null,Y=new pe(0),st=0,ht=e.width,Rt=e.height,dt=1,Vt=null,le=null,It=new de(0,0,ht,Rt),Ot=new de(0,0,ht,Rt),we=!1,ce=new Bs,un=new il,We=!1,Zn=!1,ke=new Me,hi=new O,dn=new de,zn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Kn=!1;function Jn(){return G===null?dt:1}let V=n;function jn(D,H){return e.getContext(D,H)}let Be,He,xt,nn,Yt,Qt,z,L,X,ot,it,ft,vt,Q,tt,pt,Dt,k,j,at,ut,Mt,St;try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),V===null){let H="webgl2";if(V=jn(H,D),V===null)throw jn(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(D){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Zt("WebGLRenderer: "+D.message),D}function $t(){Be=new dg(V),Be.init(),ut=new $x(V,Be),He=new eg(V,Be,t,ut),xt=new qx(V,Be),He.reversedDepthBuffer&&u&&xt.buffers.depth.setReversed(!0),R=V.createFramebuffer(),C=V.createFramebuffer(),P=V.createFramebuffer(),nn=new mg(V),Yt=new Lx,Qt=new Yx(V,Be,xt,Yt,He,ut,nn),z=new ug(T),L=new pm(V),Mt=new Q3(V,L),X=new fg(V,L,nn,Mt),ot=new xg(V,X,L,Mt,nn),k=new gg(V,He,Qt),tt=new ng(Yt),it=new Ix(T,z,Be,He,Mt,tt),ft=new jx(T,Yt),vt=new Nx,Q=new Bx(Be),Dt=new j3(T,z,xt,ot,p,l),pt=new Xx(T,ot,He),St=new Qx(V,nn,He,xt),j=new tg(V,Be,nn),at=new pg(V,Be,nn),nn.programs=it.programs,T.capabilities=He,T.extensions=Be,T.properties=Yt,T.renderLists=vt,T.shadowMap=pt,T.state=xt,T.info=nn}b!==En&&(E=new yg(b,e.width,e.height,a,s,r));let lt=new Ih(T,V);this.xr=lt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let D=Be.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=Be.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(D){D===void 0||D===dt||(dt=D,this.setSize(ht,Rt,!1))},this.getSize=function(D){return D.set(ht,Rt)},this.setSize=function(D,H,Z=!0){if(lt.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=D,Rt=H,e.width=Math.floor(D*dt),e.height=Math.floor(H*dt),Z===!0&&(e.style.width=D+"px",e.style.height=H+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,D,H)},this.getDrawingBufferSize=function(D){return D.set(ht*dt,Rt*dt).floor()},this.setDrawingBufferSize=function(D,H,Z){ht=D,Rt=H,dt=Z,e.width=Math.floor(D*Z),e.height=Math.floor(H*Z),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,D,H)},this.setEffects=function(D){if(b===En){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let H=0;H<D.length;H++)if(D[H].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(J)},this.getViewport=function(D){return D.copy(It)},this.setViewport=function(D,H,Z,q){D.isVector4?It.set(D.x,D.y,D.z,D.w):It.set(D,H,Z,q),xt.viewport(J.copy(It).multiplyScalar(Jn()).round())},this.getScissor=function(D){return D.copy(Ot)},this.setScissor=function(D,H,Z,q){D.isVector4?Ot.set(D.x,D.y,D.z,D.w):Ot.set(D,H,Z,q),xt.scissor(et.copy(Ot).multiplyScalar(Jn()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(D){xt.setScissorTest(we=D)},this.setOpaqueSort=function(D){Vt=D},this.setTransparentSort=function(D){le=D},this.getClearColor=function(D){return D.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(D=!0,H=!0,Z=!0){let q=0;if(D){let $=!1;if(G!==null){let yt=G.texture.format;$=v.has(yt)}if($){let yt=G.texture.type,Nt=y.has(yt),_t=Dt.getClearColor(),At=Dt.getClearAlpha(),kt=_t.r,Kt=_t.g,he=_t.b;Nt?(S[0]=kt,S[1]=Kt,S[2]=he,S[3]=At,V.clearBufferuiv(V.COLOR,0,S)):(w[0]=kt,w[1]=Kt,w[2]=he,w[3]=At,V.clearBufferiv(V.COLOR,0,w))}else q|=V.COLOR_BUFFER_BIT}H&&(q|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&V.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),A=D},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),E!==null&&E.dispose(),Dt.dispose(),vt.dispose(),Q.dispose(),Qt.dispose(),Yt.dispose(),z.dispose(),ot.dispose(),X.dispose(),Mt.dispose(),St.dispose(),it.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",ou),lt.removeEventListener("sessionend",au),Ps.stop()};function ne(D){D.preventDefault(),ch("WebGLRenderer: Context Lost."),I=!0}function zt(){ch("WebGLRenderer: Context Restored."),I=!1;let D=nn.autoReset,H=pt.enabled,Z=pt.autoUpdate,q=pt.needsUpdate,$=pt.type;$t(),nn.autoReset=D,pt.enabled=H,pt.autoUpdate=Z,pt.needsUpdate=q,pt.type=$}function wt(D){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ie(D){let H=D.target;H.removeEventListener("dispose",ie),je(H)}function je(D){ui(D),Yt.remove(D)}function ui(D){let H=Yt.get(D).programs;H!==void 0&&(H.forEach(function(Z){it.releaseProgram(Z)}),(D.isShaderMaterial||D.isNodeMaterial)&&it.releaseShaderCache(D))}this.renderBufferDirect=function(D,H,Z,q,$,yt){H===null&&(H=zn);let Nt=$.isMesh&&$.matrixWorld.determinantAffine()<0,_t=tp(D,H,Z,q,$);xt.setMaterial(q,Nt);let At=Z.index,kt=1;if(q.wireframe===!0){if(At=X.getWireframeAttribute(Z),At===void 0)return;kt=2}let Kt=Z.drawRange,he=Z.attributes.position,Ft=Kt.start*kt,oe=(Kt.start+Kt.count)*kt;yt!==null&&(Ft=Math.max(Ft,yt.start*kt),oe=Math.min(oe,(yt.start+yt.count)*kt)),At!==null?(Ft=Math.max(Ft,0),oe=Math.min(oe,At.count)):he!=null&&(Ft=Math.max(Ft,0),oe=Math.min(oe,he.count));let Xe=oe-Ft;if(Xe<0||Xe===1/0)return;Mt.setup($,q,_t,Z,At);let Ie,Ee=j;if(At!==null&&(Ie=L.get(At),Ee=at,Ee.setIndex(Ie)),$.isMesh)q.wireframe===!0?(xt.setLineWidth(q.wireframeLinewidth*Jn()),Ee.setMode(V.LINES)):Ee.setMode(V.TRIANGLES);else if($.isLine){let _n=q.linewidth;_n===void 0&&(_n=1),xt.setLineWidth(_n*Jn()),$.isLineSegments?Ee.setMode(V.LINES):$.isLineLoop?Ee.setMode(V.LINE_LOOP):Ee.setMode(V.LINE_STRIP)}else $.isPoints?Ee.setMode(V.POINTS):$.isSprite&&Ee.setMode(V.TRIANGLES);if($.isBatchedMesh)if(Be.get("WEBGL_multi_draw"))Ee.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let _n=$._multiDrawStarts,Ut=$._multiDrawCounts,An=$._multiDrawCount,_e=At?L.get(At).bytesPerElement:1,Is=Yt.get(q).currentProgram.getUniforms();for(let Mn=0;Mn<An;Mn++)Is.setValue(V,"_gl_DrawID",Mn),Ee.render(_n[Mn]/_e,Ut[Mn])}else if($.isInstancedMesh)Ee.renderInstances(Ft,Xe,$.count);else if(Z.isInstancedBufferGeometry){let _n=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ut=Math.min(Z.instanceCount,_n);Ee.renderInstances(Ft,Xe,Ut)}else Ee.render(Ft,Xe)};function ru(D,H,Z,q){A!==null&&D.isNodeMaterial&&A.setObject(q,D),We===!0&&tt.setState(D,Z,!1),D.transparent===!0&&D.side===Ae&&D.forceSinglePass===!1?(D.side=pn,D.needsUpdate=!0,to(D,H,q),D.side=Gi,D.needsUpdate=!0,to(D,H,q),D.side=Ae):to(D,H,q)}this.compile=function(D,H,Z=null){Z===null&&(Z=D),A!==null&&A.renderStart(D,H,Z),x=Q.get(Z),x.init(H),M.push(x),Z.traverseVisible(function($){$.isLight&&$.layers.test(H.layers)&&(x.pushLight($),$.castShadow&&x.pushShadow($))}),D!==Z&&D.traverseVisible(function($){$.isLight&&$.layers.test(H.layers)&&(x.pushLight($),$.castShadow&&x.pushShadow($))}),x.setupLights(),A!==null&&A.updateLights(x.state.lightsArray),Zn=this.localClippingEnabled,We=tt.init(this.clippingPlanes,Zn),We===!0&&tt.setGlobalState(this.clippingPlanes,H),A!==null&&pt.render(x.state.shadowsArray,Z,H);let q=new Set;return D.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let yt=$.material;if(yt)if(Array.isArray(yt))for(let Nt=0;Nt<yt.length;Nt++){let _t=yt[Nt];ru(_t,Z,H,$),q.add(_t)}else ru(yt,Z,H,$),q.add(yt)}),x=M.pop(),A!==null&&A.renderEnd(),q},this.compileAsync=function(D,H,Z=null){let q=this.compile(D,H,Z);return new Promise($=>{function yt(){if(q.forEach(function(Nt){let At=Yt.get(Nt).currentProgram;(At===void 0||At.isReady())&&q.delete(Nt)}),q.size===0){$(D);return}setTimeout(yt,10)}Be.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let t0=null;function j1(D){t0&&t0(D)}function ou(){Ps.stop()}function au(){Ps.start()}let Ps=new hf;Ps.setAnimationLoop(j1),typeof self<"u"&&Ps.setContext(self),this.setAnimationLoop=function(D){t0=D,lt.setAnimationLoop(D),D===null?Ps.stop():Ps.start()},lt.addEventListener("sessionstart",ou),lt.addEventListener("sessionend",au),this.render=function(D,H){if(H!==void 0&&H.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;A!==null&&A.renderStart(D,H);let Z=lt.enabled===!0&&lt.isPresenting===!0,q=E!==null&&(G===null||Z)&&E.begin(T,G);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(H),H=lt.getCamera()),D.isScene===!0&&D.onBeforeRender(T,D,H,G),x=Q.get(D,M.length),x.init(H),x.state.textureUnits=Qt.getTextureUnits(),M.push(x),ke.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?un.setFromArrayCamera(H):ce.setFromProjectionMatrix(ke,ti,H.reversedDepth),Zn=this.localClippingEnabled,We=tt.init(this.clippingPlanes,Zn),_=vt.get(D,m.length),_.init(),m.push(_),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Nt=T.xr.getDepthSensingMesh();Nt!==null&&e0(Nt,H,-1/0,T.sortObjects)}e0(D,H,0,T.sortObjects),_.finish(),A!==null&&A.updateLights(x.state.lightsArray),T.sortObjects===!0&&_.sort(Vt,le),Kn=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Kn&&Dt.addToRenderList(_,D),this.info.autoReset===!0&&this.info.reset(),We===!0&&tt.beginShadows();let $=x.state.shadowsArray;if(pt.render($,D,H),We===!0&&tt.endShadows(),(q&&E.hasRenderPass())===!1){let Nt=_.opaque,_t=_.transmissive;if(x.setupLights(),H.isArrayCamera){let At=H.cameras;if(_t.length>0)for(let kt=0,Kt=At.length;kt<Kt;kt++){let he=At[kt];cu(Nt,_t,D,he)}Kn&&Dt.render(D);for(let kt=0,Kt=At.length;kt<Kt;kt++){let he=At[kt];lu(_,D,he,he.viewport)}}else _t.length>0&&cu(Nt,_t,D,H),Kn&&Dt.render(D),lu(_,D,H)}G!==null&&U===0&&(Qt.updateMultisampleRenderTarget(G),Qt.updateRenderTargetMipmap(G)),q&&E.end(T),D.isScene===!0&&D.onAfterRender(T,D,H),Mt.resetDefaultState(),B=-1,W=null,M.pop(),M.length>0?(x=M[M.length-1],Qt.setTextureUnits(x.state.textureUnits),We===!0&&tt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,m.pop(),m.length>0?_=m[m.length-1]:_=null,A!==null&&A.renderEnd()};function e0(D,H,Z,q){if(D.visible===!1)return;if(D.layers.test(H.layers)){if(D.isGroup)Z=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(H);else if(D.isLight)x.pushLight(D),D.castShadow&&x.pushShadow(D);else if(D.isSprite){let Nt=H.isArrayCamera?un:ce;if(!D.frustumCulled||D.intersectsFrustum(Nt)){q&&dn.setFromMatrixPosition(D.matrixWorld).applyMatrix4(ke);let _t=ot.update(D),At=D.material;At.visible&&_.push(D,_t,At,Z,dn.z,null,H)}}else if(D.isMesh||D.isLine||D.isPoints){let Nt=H.isArrayCamera?un:ce;if(!D.frustumCulled||D.intersectsFrustum(Nt)){let _t=ot.update(D),At=D.material;if(q&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),dn.copy(D.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),dn.copy(_t.boundingSphere.center)),dn.applyMatrix4(D.matrixWorld).applyMatrix4(ke)),Array.isArray(At)){let kt=_t.groups;for(let Kt=0,he=kt.length;Kt<he;Kt++){let Ft=kt[Kt],oe=At[Ft.materialIndex];oe&&oe.visible&&_.push(D,_t,oe,Z,dn.z,Ft,H)}}else At.visible&&_.push(D,_t,At,Z,dn.z,null,H)}}}let yt=D.children;for(let Nt=0,_t=yt.length;Nt<_t;Nt++)e0(yt[Nt],H,Z,q)}function lu(D,H,Z,q){let{opaque:$,transmissive:yt,transparent:Nt}=D;x.setupLightsView(Z),We===!0&&tt.setGlobalState(T.clippingPlanes,Z),q&&xt.viewport(J.copy(q)),$.length>0&&ca($,H,Z),yt.length>0&&ca(yt,H,Z),Nt.length>0&&ca(Nt,H,Z),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function cu(D,H,Z,q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[q.id]===void 0){let Ft=Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[q.id]=new Le(1,1,{generateMipmaps:!0,type:Ft?In:En,minFilter:rn,samples:Math.max(4,He.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let yt=x.state.transmissionRenderTarget[q.id],Nt=q.viewport||J;yt.setSize(Nt.z*T.transmissionResolutionScale,Nt.w*T.transmissionResolutionScale);let _t=T.getRenderTarget(),At=T.getActiveCubeFace(),kt=T.getActiveMipmapLevel();T.setRenderTarget(yt),T.getClearColor(Y),st=T.getClearAlpha(),st<1&&T.setClearColor(16777215,.5),T.clear(),Kn&&Dt.render(Z);let Kt=T.toneMapping;T.toneMapping=ii;let he=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),x.setupLightsView(q),We===!0&&tt.setGlobalState(T.clippingPlanes,q),ca(D,Z,q),Qt.updateMultisampleRenderTarget(yt),Qt.updateRenderTargetMipmap(yt),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let oe=0,Xe=H.length;oe<Xe;oe++){let Ie=H[oe],{object:Ee,geometry:_n,material:Ut,group:An}=Ie;if(Ut.side===Ae&&Ee.layers.test(q.layers)){let _e=Ut.side;Ut.side=pn,Ut.needsUpdate=!0,hu(Ee,Z,q,_n,Ut,An),Ut.side=_e,Ut.needsUpdate=!0,Ft=!0}}Ft===!0&&(Qt.updateMultisampleRenderTarget(yt),Qt.updateRenderTargetMipmap(yt))}T.setRenderTarget(_t,At,kt),T.setClearColor(Y,st),he!==void 0&&(q.viewport=he),T.toneMapping=Kt}function ca(D,H,Z){let q=H.isScene===!0?H.overrideMaterial:null;for(let $=0,yt=D.length;$<yt;$++){let Nt=D[$],{object:_t,geometry:At,group:kt}=Nt,Kt=Nt.material;Kt.allowOverride===!0&&q!==null&&(Kt=q),_t.layers.test(Z.layers)&&hu(_t,H,Z,At,Kt,kt)}}function hu(D,H,Z,q,$,yt){A!==null&&$.isNodeMaterial&&A.setObject(D,$),D.onBeforeRender(T,H,Z,q,$,yt),D.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),$.onBeforeRender(T,H,Z,q,D,yt),$.transparent===!0&&$.side===Ae&&$.forceSinglePass===!1?($.side=pn,$.needsUpdate=!0,T.renderBufferDirect(Z,H,q,$,D,yt),$.side=Gi,$.needsUpdate=!0,T.renderBufferDirect(Z,H,q,$,D,yt),$.side=Ae):T.renderBufferDirect(Z,H,q,$,D,yt),D.onAfterRender(T,H,Z,q,$,yt)}function uu(D){let H=0;for(let Z of D)Z.texture!==null&&H++;return H}function to(D,H,Z){H.isScene!==!0&&(H=zn);let q=Yt.get(D),$=x.state.lights,yt=x.state.shadowsArray,Nt=$.state.version,_t=it.getParameters(D,$.state,yt,H,Z,x.state.lightProbeGridArray),At=it.getProgramCacheKey(_t),kt=q.programs;q.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?H.environment:null,q.fog=H.fog;let Kt=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;q.envMap=z.get(D.envMap||q.environment,Kt),q.envMapRotation=q.environment!==null&&D.envMap===null?H.environmentRotation:D.envMapRotation,kt===void 0&&(D.addEventListener("dispose",ie),kt=new Map,q.programs=kt,q.programVariants=new Map);let he=kt.get(At);if(he!==void 0){if(q.currentProgram===he&&q.lightsStateVersion===Nt)return fu(D,_t),he}else _t.uniforms=it.getUniforms(D),A!==null&&D.isNodeMaterial&&A.build(D,Z,_t),D.onBeforeCompile(_t,T),he=it.acquireProgram(_t,At),kt.set(At,he),q.uniforms=_t.uniforms;let Ft=q.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Ft.clippingPlanes=tt.uniform),fu(D,_t),q.needsLights=np(D),q.lightsStateVersion=Nt,q.needsLights&&(Ft.ambientLightColor.value=$.state.ambient,Ft.sunLights.value=$.state.sun,Ft.sunLightShadows.value=$.state.sunShadow,Ft.directionalLights.value=$.state.directional,Ft.directionalLightShadows.value=$.state.directionalShadow,Ft.spotLights.value=$.state.spot,Ft.spotLightShadows.value=$.state.spotShadow,Ft.rectAreaLights.value=$.state.rectArea,Ft.ltc_1.value=$.state.rectAreaLTC1,Ft.ltc_2.value=$.state.rectAreaLTC2,Ft.pointLights.value=$.state.point,Ft.pointLightShadows.value=$.state.pointShadow,Ft.hemisphereLights.value=$.state.hemi,Ft.sunShadowMatrix.value=$.state.sunShadowMatrix,Ft.sunShadowCascade.value=$.state.sunShadowCascade,Ft.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ft.spotLightMatrix.value=$.state.spotLightMatrix,Ft.spotLightMap.value=$.state.spotLightMap,Ft.pointShadowMatrix.value=$.state.pointShadowMatrix),q.numLightProbeGrids=uu(x.state.lightProbeGridArray),q.currentProgram=he,q.uniformsList=null,he}function Q1(D,H,Z,q,$){let yt=Yt.get(D),Nt=yt.currentProgram.id+","+q+","+$,_t=yt.programVariants.get(Nt);return _t===void 0?(_t=to(D,H,Z),yt.programVariants.set(Nt,_t)):(yt.currentProgram=_t,yt.uniformsList=null,yt.outputColorSpace=q,yt.toneMapping=$),_t}function du(D){if(D.uniformsList===null){let H=D.currentProgram.getUniforms();D.uniformsList=kr.seqWithValue(H.seq,D.uniforms)}return D.uniformsList}function fu(D,H){let Z=Yt.get(D);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.batchingColor=H.batchingColor,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.instancingMorph=H.instancingMorph,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function tp(D,H,Z,q,$){H.isScene!==!0&&(H=zn),Qt.resetTextureUnits();let yt=H.fog,Nt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?H.environment:null,_t=G===null?T.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ue.workingColorSpace,At=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,kt=z.get(q.envMap||Nt,At),Kt=q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,he=!!Z.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ft=!!Z.morphAttributes.position,oe=!!Z.morphAttributes.normal,Xe=!!Z.morphAttributes.color,Ie=ii;q.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Ie=T.toneMapping);let Ee=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,_n=Ee!==void 0?Ee.length:0,Ut=Yt.get(q),An=x.state.lights;if(We===!0&&(Zn===!0||D!==W)){let Ne=D===W&&q.id===B;tt.setState(q,D,Ne)}let _e=!1,Is=!1;q.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==An.state.version||$.isBatchedMesh&&Ut.batching===!1||!$.isBatchedMesh&&Ut.batching===!0||$.isBatchedMesh&&Ut.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ut.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ut.instancing===!1||!$.isInstancedMesh&&Ut.instancing===!0||$.isSkinnedMesh&&Ut.skinning===!1||!$.isSkinnedMesh&&Ut.skinning===!0||$.isInstancedMesh&&Ut.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ut.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ut.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ut.instancingMorph===!1&&$.morphTexture!==null||Ut.envMap!==kt||q.fog===!0&&Ut.fog!==yt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==tt.numPlanes||Ut.numIntersection!==tt.numIntersection)||Ut.vertexAlphas!==Kt||Ut.vertexTangents!==he||Ut.morphTargets!==Ft||Ut.morphNormals!==oe||Ut.morphColors!==Xe||Ut.morphTargetsCount!==_n||Ut.numLightProbeGrids!==uu(x.state.lightProbeGridArray)?_e=!0:(Ut.outputColorSpace!==_t||Ut.toneMapping!==Ie)&&(Is=!0):(_e=!0,Ut.__version=q.version);let Mn=Ut.currentProgram;(_e===!0||Is===!0)&&(Mn=Is===!0?Q1(q,H,$,_t,Ie):to(q,H,$),A&&q.isNodeMaterial&&A.onUpdateProgram(q,Mn,Ut));let ha=!1,us=!1,Ls=!1,xe=Mn.getUniforms(),ln=Ut.uniforms;if(xt.useProgram(Mn.program)&&(ha=!0,us=!0,Ls=!0),q.id!==B&&(B=q.id,us=!0),ha||W!==D){xt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),xe.setValue(V,"projectionMatrix",D.projectionMatrix),xe.setValue(V,"viewMatrix",D.matrixWorldInverse);let sn=xe.map.cameraPosition;sn!==void 0&&sn.setValue(V,hi.setFromMatrixPosition(D.matrixWorld)),He.logarithmicDepthBuffer&&xe.setValue(V,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&xe.setValue(V,"isOrthographic",D.isOrthographicCamera===!0),W!==D&&(W=D,us=!0,Ls=!0)}if(Ut.needsLights&&(An.state.sunShadowMap.length>0&&xe.setValue(V,"sunShadowMap",An.state.sunShadowMap,Qt),An.state.directionalShadowMap.length>0&&xe.setValue(V,"directionalShadowMap",An.state.directionalShadowMap,Qt),An.state.spotShadowMap.length>0&&xe.setValue(V,"spotShadowMap",An.state.spotShadowMap,Qt),An.state.pointShadowMap.length>0&&xe.setValue(V,"pointShadowMap",An.state.pointShadowMap,Qt)),$.isSkinnedMesh){xe.setOptional(V,$,"bindMatrix"),xe.setOptional(V,$,"bindMatrixInverse");let Ne=$.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),xe.setValue(V,"boneTexture",Ne.boneTexture,Qt))}$.isBatchedMesh&&(xe.setOptional(V,$,"batchingTexture"),xe.setValue(V,"batchingTexture",$._matricesTexture,Qt),xe.setOptional(V,$,"batchingIdTexture"),xe.setValue(V,"batchingIdTexture",$._indirectTexture,Qt),xe.setOptional(V,$,"batchingColorTexture"),$._colorsTexture!==null&&xe.setValue(V,"batchingColorTexture",$._colorsTexture,Qt));let di=Z.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&k.update($,Z,Mn),(us||Ut.receiveShadow!==$.receiveShadow)&&(Ut.receiveShadow=$.receiveShadow,xe.setValue(V,"receiveShadow",$.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&H.environment!==null&&(ln.envMapIntensity.value=H.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=e4()),us){if(xe.setValue(V,"toneMappingExposure",T.toneMappingExposure),Ut.needsLights&&ep(ln,Ls),yt&&q.fog===!0&&ft.refreshFogUniforms(ln,yt),ft.refreshMaterialUniforms(ln,q,dt,Rt,x.state.transmissionRenderTarget[D.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let Ne=g,sn=0;for(let Di of x.state.lightProbeGridArray)Di.texture!==null&&(Ne.textures[sn]=Di.texture,Ne.min[sn]=Di.boundingBox.min,Ne.max[sn]=Di.boundingBox.max,Ne.resolution[sn]=Di.resolution,Ne.intensity[sn]=Di.intensity,sn++);for(let Di in Ne)Ne[Di].length=sn;ln.probesSH.value=Ne.textures,ln.probesMin.value=Ne.min,ln.probesMax.value=Ne.max,ln.probesResolution.value=Ne.resolution,ln.probesIntensity.value=Ne.intensity}kr.upload(V,du(Ut),ln,Qt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(kr.upload(V,du(Ut),ln,Qt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&xe.setValue(V,"center",$.center),xe.setValue(V,"modelViewMatrix",$.modelViewMatrix),xe.setValue(V,"normalMatrix",$.normalMatrix),xe.setValue(V,"modelMatrix",$.matrixWorld),q.uniformsGroups!==void 0){let Ne=q.uniformsGroups;for(let sn=0,Di=Ne.length;sn<Di;sn++){let mu=Ne[sn];St.update(mu,Mn),St.bind(mu,Mn)}}return Mn}function ep(D,H){D.ambientLightColor.needsUpdate=H,D.sunLights.needsUpdate=H,D.sunLightShadows.needsUpdate=H,D.directionalLights.needsUpdate=H,D.directionalLightShadows.needsUpdate=H,D.pointLights.needsUpdate=H,D.pointLightShadows.needsUpdate=H,D.spotLights.needsUpdate=H,D.spotLightShadows.needsUpdate=H,D.rectAreaLights.needsUpdate=H,D.hemisphereLights.needsUpdate=H}function np(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(D,H,Z){let q=Yt.get(D);q.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Yt.get(D.texture).__webglTexture=H,Yt.get(D.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Z,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,H){let Z=Yt.get(D);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(D,H=0,Z=0){G=D,N=H,U=Z;let q=null,$=!1,yt=!1;if(D){let _t=Yt.get(D);if(_t.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(V.FRAMEBUFFER,_t.__webglFramebuffer),J.copy(D.viewport),et.copy(D.scissor),Tt=D.scissorTest,xt.viewport(J),xt.scissor(et),xt.setScissorTest(Tt),B=-1;return}else if(_t.__webglFramebuffer===void 0)Qt.setupRenderTarget(D);else if(_t.__hasExternalTextures)Qt.rebindTextures(D,Yt.get(D.texture).__webglTexture,Yt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Kt=D.depthTexture;if(_t.__boundDepthTexture!==Kt){if(Kt!==null&&Yt.has(Kt)&&(D.width!==Kt.image.width||D.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(D)}}let At=D.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(yt=!0);let kt=Yt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(kt[H])?q=kt[H][Z]:q=kt[H],$=!0):D.samples>0&&Qt.useMultisampledRTT(D)===!1?q=Yt.get(D).__webglMultisampledFramebuffer:Array.isArray(kt)?q=kt[Z]:q=kt,J.copy(D.viewport),et.copy(D.scissor),Tt=D.scissorTest}else J.copy(It).multiplyScalar(dt).round(),et.copy(Ot).multiplyScalar(dt).round(),Tt=we;if(Z!==0&&(q=R),xt.bindFramebuffer(V.FRAMEBUFFER,q)&&xt.drawBuffers(D,q),xt.viewport(J),xt.scissor(et),xt.setScissorTest(Tt),$){let _t=Yt.get(D.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+H,_t.__webglTexture,Z)}else if(yt){let _t=H;for(let At=0;At<D.textures.length;At++){let kt=Yt.get(D.textures[At]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+At,kt.__webglTexture,Z,_t)}}else if(D!==null&&Z!==0){let _t=Yt.get(D.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,_t.__webglTexture,Z)}B=-1};function pu(D){let H=Yt.get(D);return(H.__readFormat!==D.format||H.__readType!==D.type)&&(H.__readFormat=D.format,H.__readType=D.type,H.__formatReadable=He.textureFormatReadable(D.format),H.__typeReadable=He.textureTypeReadable(D.type)),H}this.readRenderTargetPixels=function(D,H,Z,q,$,yt,Nt,_t=0){if(!(D&&D.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Yt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Nt!==void 0&&(At=At[Nt]),Array.isArray(At)&&(At=At[0]),At){let kt=xt.getBoundFramebuffer(V.READ_FRAMEBUFFER);xt.bindFramebuffer(V.READ_FRAMEBUFFER,At);try{let Kt=D.textures[_t],he=Kt.format,Ft=Kt.type;D.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+_t);let oe=pu(Kt);if(oe.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(oe.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=D.width-q&&Z>=0&&Z<=D.height-$&&V.readPixels(H,Z,q,$,ut.convert(he),ut.convert(Ft),yt)}finally{xt.bindFramebuffer(V.READ_FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(D,H,Z,q,$,yt,Nt,_t=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Yt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Nt!==void 0&&(At=At[Nt]),Array.isArray(At)&&(At=At[0]),At)if(H>=0&&H<=D.width-q&&Z>=0&&Z<=D.height-$){let kt=xt.getBoundFramebuffer(V.READ_FRAMEBUFFER);xt.bindFramebuffer(V.READ_FRAMEBUFFER,At);let Kt=D.textures[_t],he=Kt.format,Ft=Kt.type;D.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+_t);let oe=pu(Kt);if(oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Xe),V.bufferData(V.PIXEL_PACK_BUFFER,yt.byteLength,V.STREAM_READ),V.readPixels(H,Z,q,$,ut.convert(he),ut.convert(Ft),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(V.READ_FRAMEBUFFER,kt);let Ie=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Ld(V,Ie,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Xe),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,yt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Xe),V.deleteSync(Ie),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,H=null,Z=0){let q=Math.pow(2,-Z),$=Math.floor(D.image.width*q),yt=Math.floor(D.image.height*q),Nt=H!==null?H.x:0,_t=H!==null?H.y:0;Qt.setTexture2D(D,0),xt.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,Z,0,0,Nt,_t,$,yt),xt.unbindTexture()},this.copyTextureToTexture=function(D,H,Z=null,q=null,$=0,yt=0){let Nt,_t,At,kt,Kt,he,Ft,oe,Xe,Ie=D.isCompressedTexture?D.mipmaps[yt]:D.image;if(Z!==null)Nt=Z.max.x-Z.min.x,_t=Z.max.y-Z.min.y,At=Z.isBox3?Z.max.z-Z.min.z:1,kt=Z.min.x,Kt=Z.min.y,he=Z.isBox3?Z.min.z:0;else{let xe=Math.pow(2,-$);Nt=Math.floor(D.width*xe),_t=Math.floor(D.height*xe),D.isDataArrayTexture?At=Ie.depth:D.isData3DTexture?At=Math.floor(Ie.depth*xe):At=1,kt=0,Kt=0,he=0}q!==null?(Ft=q.x,oe=q.y,Xe=q.z):(Ft=0,oe=0,Xe=0);let Ee=ut.convert(H.format),_n=ut.convert(H.type),Ut;H.isData3DTexture?(Qt.setTexture3D(H,0),Ut=V.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Qt.setTexture2DArray(H,0),Ut=V.TEXTURE_2D_ARRAY):(Qt.setTexture2D(H,0),Ut=V.TEXTURE_2D),xt.activeTexture(V.TEXTURE0),xt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,H.flipY),xt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),xt.pixelStorei(V.UNPACK_ALIGNMENT,H.unpackAlignment);let An=xt.getParameter(V.UNPACK_ROW_LENGTH),_e=xt.getParameter(V.UNPACK_IMAGE_HEIGHT),Is=xt.getParameter(V.UNPACK_SKIP_PIXELS),Mn=xt.getParameter(V.UNPACK_SKIP_ROWS),ha=xt.getParameter(V.UNPACK_SKIP_IMAGES);xt.pixelStorei(V.UNPACK_ROW_LENGTH,Ie.width),xt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ie.height),xt.pixelStorei(V.UNPACK_SKIP_PIXELS,kt),xt.pixelStorei(V.UNPACK_SKIP_ROWS,Kt),xt.pixelStorei(V.UNPACK_SKIP_IMAGES,he);let us=D.isDataArrayTexture||D.isData3DTexture,Ls=H.isDataArrayTexture||H.isData3DTexture;if(D.isDepthTexture){let xe=Yt.get(D),ln=Yt.get(H),di=Yt.get(xe.__renderTarget),Ne=Yt.get(ln.__renderTarget);xt.bindFramebuffer(V.READ_FRAMEBUFFER,di.__webglFramebuffer),xt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let sn=0;sn<At;sn++)us&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Yt.get(D).__webglTexture,$,he+sn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Yt.get(H).__webglTexture,yt,Xe+sn)),V.blitFramebuffer(kt,Kt,kt+Nt,Kt+_t,Ft,oe,Ft+Nt,oe+_t,V.DEPTH_BUFFER_BIT,V.NEAREST);xt.bindFramebuffer(V.READ_FRAMEBUFFER,null),xt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if($!==0||D.isRenderTargetTexture||Yt.has(D)){let xe=Yt.get(D),ln=Yt.get(H);xt.bindFramebuffer(V.READ_FRAMEBUFFER,C),xt.bindFramebuffer(V.DRAW_FRAMEBUFFER,P);for(let di=0;di<At;di++)us?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,xe.__webglTexture,$,he+di):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,xe.__webglTexture,$),Ls?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ln.__webglTexture,yt,Xe+di):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ln.__webglTexture,yt),$!==0?V.blitFramebuffer(kt,Kt,kt+Nt,Kt+_t,Ft,oe,Ft+Nt,oe+_t,V.COLOR_BUFFER_BIT,V.NEAREST):Ls?V.copyTexSubImage3D(Ut,yt,Ft,oe,Xe+di,kt,Kt,Nt,_t):V.copyTexSubImage2D(Ut,yt,Ft,oe,kt,Kt,Nt,_t);xt.bindFramebuffer(V.READ_FRAMEBUFFER,null),xt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Ls?D.isDataTexture||D.isData3DTexture?V.texSubImage3D(Ut,yt,Ft,oe,Xe,Nt,_t,At,Ee,_n,Ie.data):H.isCompressedArrayTexture?V.compressedTexSubImage3D(Ut,yt,Ft,oe,Xe,Ie.width,Ie.height,At,Ee,Ie.data):V.texSubImage3D(Ut,yt,Ft,oe,Xe,Nt,_t,At,Ee,_n,Ie):D.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,yt,Ft,oe,Nt,_t,Ee,_n,Ie.data):D.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,yt,Ft,oe,Ie.width,Ie.height,Ee,Ie.data):V.texSubImage2D(V.TEXTURE_2D,yt,Ft,oe,Nt,_t,Ee,_n,Ie);xt.pixelStorei(V.UNPACK_ROW_LENGTH,An),xt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,_e),xt.pixelStorei(V.UNPACK_SKIP_PIXELS,Is),xt.pixelStorei(V.UNPACK_SKIP_ROWS,Mn),xt.pixelStorei(V.UNPACK_SKIP_IMAGES,ha),yt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&V.generateMipmap(Ut),xt.unbindTexture()},this.initRenderTarget=function(D){Yt.get(D).__webglFramebuffer===void 0&&Qt.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Qt.setTextureCube(D,0):D.isData3DTexture?Qt.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Qt.setTexture2DArray(D,0):Qt.setTexture2D(D,0),xt.unbindTexture()},this.resetState=function(){N=0,U=0,G=null,xt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var Yi=WD.grid,Xt=Yi.x0,Ht=Yi.z0,Ke=(Yi.nx-1)*Yi.cell,hn=(Yi.nz-1)*Yi.cell,Dn=Xt+Ke,qn=Ht+hn,Bt=2,fe=Ke/Bt,Ye=hn/Bt,ee=fe+1,en=Ye+1,Sf=130,Nn=.72,$e=2.2,mt=(i,t,e)=>Math.max(t,Math.min(e,i)),Wn=(i,t,e)=>{let n=mt((e-i)/(t-i),0,1);return n*n*(3-2*n)},Ct=(i,t,e)=>i+(t-i)*e;function Ce(i){let t=i>>>0||1;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var os=i=>{let t=[],e=0,n=0;for(let s=0;s<i.length;s+=2)e+=i[s],n+=i[s+1],t.push([e/2,n/2]);return t},as=()=>new Promise(i=>setTimeout(i,0)),Dh=i=>{let t=1e9,e=1e9,n=-1e9,s=-1e9;for(let[r,o]of i)r<t&&(t=r),o<e&&(e=o),r>n&&(n=r),o>s&&(s=o);return[t,e,n,s]},ve={tower:[-210.7,45.8],theater:[-333.7,259.1],depot:[-121,264],louneff:[697,-46],rocks:[92,-114],eliza:[-107,278],pool:[-190,326],lawn:[150,-100]},ws=WD.names,K={roads:WD.roads.map(i=>({w:i.w,c:i.c,n:i.n,p:os(i.p)})),paths:WD.paths.map(i=>({w:i.w,c:i.c,n:i.n,p:os(i.p)})),bridges:WD.bridges.map(i=>({w:i.w,c:i.c,n:i.n,p:os(i.p)})),brooks:WD.brooks.map(i=>({n:i.n,p:os(i.p)})),bldg:WD.bldg.map(i=>({h:i.h/2,n:i.n,p:os(i.p)})),up:{p:os(WD.up.p),y:WD.up.y.map(i=>i/10-Sf)},pool:os(WD.pool)};for(let i of["lake","creek","ponds","swim","mini","rail","zilker","greenbelt","garden","lawn","parks","wood","grass","wet","rock","pitch","sand","play","parking","resid","commercial","dams"])K[i]=WD[i].map(os);for(let i of["trees","bench","lamp","fount"])K[i]=os(WD[i]);for(let i of["roads","paths","bridges","brooks","bldg"])K[i].forEach(t=>{t.b=Dh(t.p)});var Xn=0;function Re(i,t,e){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let o=i[s],a=i[r];o[1]>e!=a[1]>e&&t<(a[0]-o[0])*(e-o[1])/(a[1]-o[1])+o[0]&&(n=!n)}return n}var Mc=i=>Math.round(i*hn/Ke);function Vr(i,t){let e=Mc(i),n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d",{willReadFrequently:!0});s.fillStyle="#000",s.fillRect(0,0,i,e);let r=i/Ke,o=(h,d)=>{s.beginPath(),h.forEach((u,f)=>f?s.lineTo((u[0]-Xt)*r,(u[1]-Ht)*r):s.moveTo((u[0]-Xt)*r,(u[1]-Ht)*r)),d&&s.closePath()};t({g:s,k:r,W:i,H:e,col(h){s.fillStyle=s.strokeStyle=typeof h=="number"?`rgb(${h},${h},${h})`:h},fill(h){o(h,!0),s.fill()},line(h,d,u){o(h),s.lineCap=u||"round",s.lineJoin="round",s.lineWidth=d*r,s.stroke()},dot(h,d,u){s.beginPath(),s.arc((h-Xt)*r,(d-Ht)*r,u*r,0,7),s.fill()}});let l=s.getImageData(0,0,i,e).data,c=new Uint8Array(i*e);for(let h=0;h<c.length;h++)c[h]=l[h*4];return n.width=n.height=0,c}function Mf(i,t,e,n,s,r,o){let a=!1;for(let l=0;l<n;l++)s[l]=i[t+l*e],s[l]<1e9&&(a=!0);if(a){r[0]=0,o[0]=-1e20,o[1]=1e20;for(let l=1,c=0;l<n;l++){let h;do{let d=r[c];h=(s[l]-s[d]+l*l-d*d)/(l-d)/2}while(h<=o[c]&&--c>-1);c++,r[c]=l,o[c]=h,o[c+1]=1e20}for(let l=0,c=0;l<n;l++){for(;o[c+1]<l;)c++;let h=r[c];i[t+l*e]=s[h]+(l-h)*(l-h)}}}function wf(i,t,e){let n=Mc(t),s=t*n,r=new Float32Array(s),o=new Float32Array(s),a=Ke/t;for(let u=0;u<s;u++){let f=i[u]/255;if(f>=1)r[u]=0,o[u]=1e10;else if(f<=0)r[u]=1e10,o[u]=0;else{let p=.5-f;r[u]=p>0?p*p:0,o[u]=p<0?p*p:0}}let l=Math.max(t,n),c=new Float64Array(l),h=new Uint16Array(l),d=new Float64Array(l+1);for(let u of[r,o]){for(let f=0;f<t;f++)Mf(u,f,t,n,c,h,d);for(let f=0;f<n;f++)Mf(u,f*t,1,t,c,h,d)}for(let u=0;u<s;u++)r[u]=mt((Math.sqrt(o[u])-Math.sqrt(r[u]))*a,-e,e);return r}function $o(i,t){let e=Mc(t),n=t/Ke,s=e/hn;return(r,o)=>{let a=mt((r-Xt)*n-.5,0,t-1.001),l=mt((o-Ht)*s-.5,0,e-1.001),c=a|0,h=l|0,d=a-c,u=l-h,f=h*t+c;return(i[f]*(1-d)+i[f+1]*d)*(1-u)+(i[f+t]*(1-d)+i[f+t+1]*d)*u}}var F={},Lh=(i,t)=>{let e=Math.floor(i),n=i-e,s=r=>{let o=Math.sin((r+t)*127.1)*43758.5453;return o-Math.floor(o)};return Ct(s(e),s(e+1),n*n*(3-2*n))},Gr=(i,t,e)=>{let n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=(h,d)=>{let u=Math.imul(h,374761393)+Math.imul(d,668265263)+e;return u=Math.imul(u^u>>>13,1274126177),((u^u>>>16)>>>0)/4294967296},l=r*r*(3-2*r),c=o*o*(3-2*o);return Ct(Ct(a(n,s),a(n+1,s),l),Ct(a(n,s+1),a(n+1,s+1),l),c)};F.noise=Gr;function n4(){let i=Yi.nx,t=Yi.nz,e=WD.al,n=e.length>>1,s=new Int32Array(128),r=WD.dem,o=new Int32Array(i*t);for(let d=0;d<e.length;d++)s[e.charCodeAt(d)]=d;let a=0;for(let d=0;d<t;d++)for(let u=0;u<i;u++){let f;r.charCodeAt(a)===126?(f=s[r.charCodeAt(a+1)]*6400+s[r.charCodeAt(a+2)]*80+s[r.charCodeAt(a+3)]-1e5,a+=4):f=s[r.charCodeAt(a++)]-n;let p=d*i+u,b=d?u?o[p-i]+o[p-1]-o[p-i-1]:o[p-i]:u?o[p-1]:0;o[p]=b+f}let l=new Float32Array(i*t);for(let d=0;d<l.length;d++)l[d]=o[d]/10+Yi.base-Sf;for(let d=0;d<2;d++){let u=new Float32Array(i*t),f=new Float32Array(i*t);for(let p=0;p<t;p++)for(let b=0;b<i;b++){let v=p*i+b;f[v]=(l[v-(b?1:0)]+2*l[v]+l[v+(b<i-1?1:0)])/4}for(let p=0;p<t;p++)for(let b=0;b<i;b++){let v=p*i+b;u[v]=(f[v-(p?i:0)]+2*f[v]+f[v+(p<t-1?i:0)])/4}l=u}let c=new Float32Array(ee*en),h=Yi.cell/Bt;for(let d=0;d<en;d++){let u=Math.min(t-2,d/h|0),f=d/h-u;for(let p=0;p<ee;p++){let b=Math.min(i-2,p/h|0),v=p/h-b,y=u*i+b;c[d*ee+p]=(l[y]*(1-v)+l[y+1]*v)*(1-f)+(l[y+i]*(1-v)+l[y+i+1]*v)*f}}return WD.dem=null,c}var Yo=(i,t,e)=>{let n=0;for(let r=1;r<i.length;r++){let o=i[r-1],a=i[r],l=Math.hypot(a[0]-o[0],a[1]-o[1]);for(let c=0;c<l;c+=t)e(o[0]+(a[0]-o[0])*c/l,o[1]+(a[1]-o[1])*c/l,n+c,(a[0]-o[0])/l,(a[1]-o[1])/l);n+=l}let s=i[i.length-1];return e(s[0],s[1],n,0,0),n};var Nh=(i,t,e,n)=>{let s=Math.max(0,Math.ceil((i-e-Xt)/Bt)),r=Math.min(fe,Math.floor((i+e-Xt)/Bt)),o=Math.max(0,Math.ceil((t-e-Ht)/Bt)),a=Math.min(Ye,Math.floor((t+e-Ht)/Bt));for(let l=o;l<=a;l++)for(let c=s;c<=r;c++){let h=Math.hypot(Xt+c*Bt-i,Ht+l*Bt-t);h<=e&&n(l*ee+c,h)}};async function Ef(){let i=n4();await as();let t=fe,e=K.pool,n=K.up,s=S=>12+6*Lh(S/70,3)+3*Lh(S/23,9);F.upW=s;let r=[];Yo(n.p,3,(S,w,g,_,x)=>{let m=Math.min(n.y.length-1,g/12|0),M=Math.min(n.y.length-1,m+1);r.push([S,w,g,_,x,Ct(n.y[m],n.y[M],mt(g/12-m,0,1))])}),F.up=r;let o=Vr(t,S=>{S.col(255),K.lake.forEach(S.fill),K.creek.forEach(S.fill),S.fill(e),K.ponds.forEach(S.fill);for(let w=4;w<r.length;w++)S.line([r[w-1],r[w]],s(r[w][2]))});F.SW=t,F.wsdf=wf(o,t,60),await as();let a=F.waterD=$o(F.wsdf,t),l=new Float32Array(ee*en).fill(Nn),c=new Float32Array(ee*en).fill(99),h=new Uint8Array(ee*en),d=new Float32Array(ee*en);for(let S=0;S<r.length;S++){let w=r[S];Nh(w[0],w[1],44,(g,_)=>{_<c[g]&&(c[g]=_,l[g]=w[5],h[g]=1,d[g]=w[2])})}{let S=Dh(e);for(let w=S[1]-16;w<=S[3]+16;w+=Bt)for(let g=S[0]-14;g<=S[2]+9;g+=Bt){let _=Math.round((g-Xt)/Bt),x=Math.round((w-Ht)/Bt),m=Re(e,g,w)?0:99;if(m)for(let M=0,E=e.length-1;M<e.length;E=M++){let T=e[E],I=e[M],A=I[0]-T[0],R=I[1]-T[1],C=mt(((g-T[0])*A+(w-T[1])*R)/(A*A+R*R||1),0,1);m=Math.min(m,Math.hypot(T[0]+A*C-g,T[1]+R*C-w))}m<13&&g<S[2]+2&&(l[x*ee+_]=$e,h[x*ee+_]=2)}}K.ponds.forEach(S=>{let w=Dh(S),g=1e9;for(let[_,x]of S)g=Math.min(g,i[Math.round((x-Ht)/Bt)*ee+Math.round((_-Xt)/Bt)]||9);g-=.15,S.y=g;for(let _=w[1]-9;_<=w[3]+9;_+=Bt)for(let x=w[0]-9;x<=w[2]+9;x+=Bt){let m=Math.round((_-Ht)/Bt)*ee+Math.round((x-Xt)/Bt);h[m]!==2&&(l[m]=g,h[m]=3)}}),F.level=(S,w)=>l[mt(Math.round((w-Ht)/Bt),0,Ye)*ee+mt(Math.round((S-Xt)/Bt),0,fe)],F.kindAt=(S,w)=>h[mt(Math.round((w-Ht)/Bt),0,Ye)*ee+mt(Math.round((S-Xt)/Bt),0,fe)],await as();let u=new Uint8Array(ee*en),f=new Uint8Array(ee*en);for(let S=0;S<en;S++)for(let w=0;w<ee;w++){let g=S*ee+w,_=Xt+w*Bt,x=Ht+S*Bt,m=a(_,x),M=h[g];if(f[g]=mt(Math.round((m+32)*4),0,255),M===1&&c[g]<44){let T=i[g]+(Gr(_/9,x/9,5)-.5)*.5,I=T-l[g],A=1.15,R=Wn(1.2,3,I)*Wn(44,30,c[g])*Wn(.12,.3,Math.abs(i[Math.min(i.length-1,g+3)]-i[Math.max(0,g-3)])/12+Math.abs(i[Math.min(i.length-1,g+3*ee)]-i[Math.max(0,g-3*ee)])/12),C=T/A+(Gr(_/31,x/31,8)-.5)*1.4,P=C-Math.floor(C);i[g]=Ct(i[g],(Math.floor(C)+Wn(.62,.98,P)-(Gr(_/31,x/31,8)-.5)*1.4)*A,R*.85),u[g]=255*Math.max(Wn(-15,-1.5,m)*(.55+.45*Gr(_/7,x/7,2)),R*.5)}else m>-9&&(u[g]=255*Wn(M===2?-3:-5,-.5,m)*(M===2?.7:.62));if(m<-26)continue;let E=l[g];if(m>0){let T;if(M===2)T=Math.min(1.2+m*.12,2.6);else if(M===1){let I=d[g],A=Wn(.52,.8,Lh(I/60,21));T=Math.min(.06+m*.16,Ct(.3+.16*Gr(_/5,x/5,4),1.5,A))}else M===3?T=Math.min(.1+m*.2,.8):T=Math.min(.12+m*.34,3.6);i[g]=M===1?E-T:Math.min(i[g],E-T)}else{let T=-m,I=M===1?26:14,A=Wn(M===1?2:0,I,T),R=E+(M===2?Math.min(.35+T*.1,.8):M===1?Math.min(.06+T*.13,1.3):Math.min(T*.22,1.4));i[g]=Math.max(Ct(Math.min(i[g],R+.45),i[g],A),Ct(R,i[g],Wn(8,I,T)*(i[g]>E+.3?1:0)))}}await as();{let S=new Float32Array(ee*en),w=new Float32Array(ee*en),g=(x,m)=>i[mt(Math.round((m-Ht)/Bt),0,Ye)*ee+mt(Math.round((x-Xt)/Bt),0,fe)],_=(x,m)=>{let M=[];Yo(x.p,2,(E,T)=>M.push([E,T,g(E,T)]));for(let E=0;E<M.length;E++){if(a(M[E][0],M[E][1])>-.5)continue;let T=0,I=0;for(let R=Math.max(0,E-6);R<=Math.min(M.length-1,E+6);R++)a(M[R][0],M[R][1])>-.5||(T+=M[R][2],I++);let A=T/I;Nh(M[E][0],M[E][1],m+2.4,(R,C)=>{let P=1-Wn(m*.5,m+2.4,C);S[R]+=A*P,w[R]=w[R]+P})}};K.paths.forEach(x=>_(x,x.w)),K.roads.forEach(x=>{x.c!==Xn&&_(x,x.w*.62)});for(let x=0;x<en;x++)for(let m=0;m<ee;m++){let M=x*ee+m;if(w[M]>0&&f[M]<126){let E=Math.min(1,w[M]);i[M]=Math.max(Ct(i[M],S[M]/w[M],E),l[M]+.12)}}}F.H=i,F.bank=u,F.shore=f,F.lev=l,F.h=(S,w)=>{let g=mt((S-Xt)/Bt,0,fe-.001),_=mt((w-Ht)/Bt,0,Ye-.001),x=g|0,m=_|0,M=g-x,E=_-m,T=m*ee+x,I=i[T],A=i[T+1],R=i[T+ee],C=i[T+ee+1];return M+E<1?I+(A-I)*M+(R-I)*E:C+(R-C)*(1-M)+(A-C)*(1-E)},F.normal=(S,w)=>{let _=F.h(S+2,w)-F.h(S-2,w),x=F.h(S,w+2)-F.h(S,w-2),m=Math.hypot(_,4,x);return[-_/m,4/m,-x/m]},F.depth=(S,w)=>a(S,w)>0?F.level(S,w)-F.h(S,w):0,await as();let p=3096,b=Mc(p),v=new Uint8Array(p*b*4),y=async(S,w)=>{let g=Vr(p,w);for(let _=0,x=S;_<g.length;_++,x+=4)v[x]=g[_];await as()};return await y(0,S=>{S.col(150),K.paths.forEach(w=>S.line(w.p,w.w+1.7)),S.col(255),K.paths.forEach(w=>S.line(w.p,w.w+.2)),S.col(230),K.play.forEach(S.fill),K.sand.forEach(S.fill),S.col(200),K.mini.forEach(w=>S.line(w,2.6)),K.bldg.forEach(w=>{i4(w)&&S.line([...w.p,w.p[0]],1.6)})}),await y(1,S=>{S.col(255),K.parking.forEach(S.fill),K.roads.forEach(w=>S.line(w.p,w.w))}),await y(2,S=>{S.col(70),K.zilker.forEach(S.fill),S.col(170),K.garden.forEach(S.fill),S.col(215),K.grass.forEach(S.fill),S.col(255),K.lawn.forEach(S.fill),K.pitch.forEach(S.fill),S.col(200),S.fill(Wr),S.col(0),K.greenbelt.forEach(S.fill)}),await y(3,S=>{S.col(60),K.resid.forEach(S.fill),S.col(180),K.greenbelt.forEach(S.fill),S.col(255),K.wood.forEach(S.fill),S.col(110),K.garden.forEach(S.fill),S.col(0),K.lawn.forEach(S.fill),K.pitch.forEach(S.fill)}),F.mask=v,F.MW=p,F.MH=b,F.maskAt=(S,w,g)=>{let _=mt((S-Xt)/Ke*p|0,0,p-1),x=mt((w-Ht)/hn*b|0,0,b-1);return v[(x*p+_)*4+g]},K.bldg.forEach(S=>{let w=0,g=0;S.p.forEach(_=>{w+=_[0],g+=_[1]}),S.c=[w/S.p.length,g/S.p.length],S.r=Math.max(S.b[2]-S.b[0],S.b[3]-S.b[1])*.72}),s4(),r4(),await as(),F}var i4=i=>i.b[0]>-700&&i.b[0]<760&&i.b[1]>-420&&i.b[1]<460,Wr=[[-322,294],[-268,286],[-184,284],[-40,262],[-36,288],[-120,296],[-316,336]];function s4(){let i=F.deck=new Float32Array(ee*en);K.bridges.forEach(t=>{let e=t.p,n=e[0],s=e[e.length-1],r=0;for(let a=1;a<e.length;a++)r+=Math.hypot(e[a][0]-e[a-1][0],e[a][1]-e[a-1][1]);t.len=r;let o=(a,l)=>{let c=Math.hypot(a[0]-l[0],a[1]-l[1])||1,h=(a[0]-l[0])/c,d=(a[1]-l[1])/c,u=-9;for(let f=0;f<=(t.c===Xn?14:5);f++)u=Math.max(u,F.h(a[0]+h*f,a[1]+d*f));return u};t.ya=o(n,e[1])+.06,t.yb=o(s,e[e.length-2])+.06,t.c!==Xn&&(t.arch=r>14?Math.min(.6,r*.012):0,t.y=a=>Ct(t.ya,t.yb,a/r)+t.arch*Math.sin(Math.PI*mt(a/r,0,1)),Yo(e,1,(a,l,c)=>Nh(a,l,t.w/2+1.1,(h,d)=>{(!i[h]||d<1.1)&&(i[h]=t.y(c))})))}),F.deckAt=(t,e)=>{let n=mt(Math.floor((t-Xt)/Bt),0,fe-1),s=mt(Math.floor((e-Ht)/Bt),0,Ye-1),r=0,o=0;for(let a=0;a<2;a++)for(let l=0;l<2;l++){let c=i[(s+a)*ee+n+l];if(c){let h=1.001-Math.min(1,Math.hypot(Xt+(n+l)*Bt-t,Ht+(s+a)*Bt-e)/2.83);r+=c*h,o+=h}}return o?r/o:0},F.gh=(t,e,n)=>{let s=F.h(t,e),r=F.deckAt(t,e);return r&&(n===void 0?r>s-.2:n>r-1.1)?Math.max(r,s):s}}function r4(){let i=Vr(fe,r=>{r.col(255),K.zilker.forEach(r.fill),K.greenbelt.forEach(r.fill),K.paths.forEach(a=>{if(a.b[0]>760||!bf(a.b))return;let l=ws[a.n]||"";(/Butler Hike|Greenbelt/.test(l)||a.p.filter(c=>o4(c[0],c[1])).length>a.p.length*.5)&&r.line(a.p,9)}),K.bridges.forEach(a=>{a.c<0&&a.b[0]<760&&bf(a.b)&&r.line(a.p,9)}),r.col(0),r.fill([[-2400,-900],[1040,-900],[1040,1500],[780,1500],[780,160],[760,-30],[720,-90],[560,-200],[330,-330],[60,-420],[-60,-505],[-395,-560],[-640,-330],[-900,-110],[-1060,40],[-1100,260],[-1450,430],[-1700,640],[-1850,900],[-2400,1080]]),K.roads.forEach(a=>{a.c===Xn&&r.line(a.p,20)}),K.bridges.forEach(a=>{a.c===Xn&&r.line(a.p,20)}),K.bldg.forEach(a=>{r.fill(a.p),r.line([...a.p,a.p[0]],2.2)}),K.ponds.forEach(r.fill)}),t=new Uint8Array(fe*Ye);for(let r=0;r<Ye;r++)for(let o=0;o<fe;o++){let a=r*fe+o;if(i[a]<128)continue;let l=Xt+(o+.5)*Bt,c=Ht+(r+.5)*Bt,h=0;(F.waterD(l,c)<-.6||F.kindAt(l,c)===1&&F.depth(l,c)<.62)&&(h|=1),F.deckAt(l,c)&&(h|=2),t[a]=h}for(let r=1;r<Ye-1;r++)for(let o=1;o<fe-1;o++){let a=r*fe+o;if(!(t[a]&1))continue;let l=r*ee+o,c=F.H;Math.hypot(c[l+1]-c[l],c[l+ee]-c[l])/Bt>1.15&&!(F.mask&&F.maskAt(Xt+(o+.5)*Bt,Ht+(r+.5)*Bt,0)>100)&&(t[a]&=2)}let e=new Uint8Array(fe*Ye),n=(r,o)=>((o-Ht)/Bt|0)*fe+((r-Xt)/Bt|0),s=[n(...ve.lawn)];for(e[s[0]]=t[s[0]]||1;s.length;){let r=s.pop();for(let o of[r+1,r-1,r+fe,r-fe])o>=0&&o<t.length&&t[o]&&!e[o]&&(e[o]=t[o],s.push(o))}F.nearFree=(r,o,a=-1e9,l=-2)=>{for(let c=0;c<60;c+=2)for(let h=0;h<6.28;h+=.4){let d=r+Math.cos(h)*c,u=o+Math.sin(h)*c,f=F.waterD(d,u);if(f>a&&f<l&&F.maskAt(d,u,1)<60&&F.canWalk(d,u)&&F.canWalk(d+2,u)&&F.canWalk(d-2,u)&&F.canWalk(d,u+2)&&!F.trees.some(p=>Math.hypot(p.x-d,p.z-u)<p.tr+1.6)&&!F.nearBldg.some(p=>Math.hypot(p.c[0]-d,p.c[1]-u)<p.r+1))return[d,u];if(!c)break}return null},F.walk=e,F.canWalk=(r,o,a)=>{let l=Math.floor((r-Xt)/Bt),c=Math.floor((o-Ht)/Bt);if(l<0||c<0||l>=fe||c>=Ye)return!1;let h=e[c*fe+l];if(!h)return!1;if(a===void 0||h===1)return!0;let d=F.deckAt(r,o);return h&2&&a>d-1.1?!0:(h&1)!==0&&!(d&&a<d-1.1&&d-F.h(r,o)<2)};{let r=fe>>2,o=Ye>>2,a=new Uint8Array(r*o);for(let c=0;c<Ye;c++)for(let h=0;h<fe;h++)e[c*fe+h]&&(a[Math.min(o-1,c>>2)*r+Math.min(r-1,h>>2)]=255);let l=$o(wf(a,r,400),r);F.nearD=(c,h)=>-l(c,h)}F.nearBldg=K.bldg.filter(r=>F.nearD(r.c[0],r.c[1])<r.r*.5+26),F.WALK={WK:fe,WC:Bt,WX:Xt,WZ:Ht,N:Ye}}var o4=(i,t)=>K.zilker.some(e=>Re(e,i,t))||K.greenbelt.some(e=>Re(e,i,t)),bf=i=>i[2]>-2400&&i[0]<780&&i[3]>-420&&i[1]<1500;function Tf(i,t){let e=fe>>1,n=Ye>>1,s=new Float32Array(e*n).fill(1e9),r=F.walk,o=(h,d)=>r[2*d*fe+2*h]|r[2*d*fe+2*h+1]|r[(2*d+1)*fe+2*h]|r[(2*d+1)*fe+2*h+1],a=Math.floor((t-Ht)/4)*e+Math.floor((i-Xt)/4);s[a]=0;let l=[],c=(h,d)=>{let u=d|0;(l[u]||(l[u]=[])).push(h)};c(a,0);for(let h=0;h<l.length;h++){let d=l[h];if(d){for(let u=0;u<d.length;u++){let f=d[u],p=s[f];if((p|0)!==h)continue;let b=f%e,v=f/e|0;for(let y=-1;y<=1;y++)for(let S=-1;S<=1;S++){if(!S&&!y)continue;let w=b+S,g=v+y;if(w<0||g<0||w>=e||g>=n||!o(w,g))continue;let _=g*e+w,x=p+(S&&y?5.66:4);x<s[_]&&(s[_]=x,c(_,x))}}l[h]=null}}return(h,d)=>s[mt(Math.floor((d-Ht)/4),0,n-1)*e+mt(Math.floor((h-Xt)/4),0,e-1)]}var Af=258*Math.PI/180,Uh=14*Math.PI/180,Je=new O(Math.sin(Af)*Math.cos(Uh),Math.sin(Uh),-Math.cos(Af)*Math.cos(Uh)).normalize(),Zo=(i,t,e)=>new O(i,t,e),qt={uTime:{value:0},uSun:{value:Je},uSunCol:{value:Zo(6.6,3.75,1.75)},uSunSky:{value:Je.clone()},uSky:{value:Array.from({length:14},()=>Zo(1,1,1))},uNight:{value:0},uUnder:{value:0},uFlash:{value:new de(0,0,0,0)},uSkyAmb:{value:Zo(.4,.53,.86)},uGndAmb:{value:Zo(.24,.19,.12)},uHaze:{value:1},uClipY:{value:-1e4},uPlayer:{value:new de(0,0,0,0)},uEye:{value:Zo(0,0,0)},uWind:{value:1},tBake:{value:null},tNoise:{value:null},tCloud:{value:null},tMask:{value:null},tGrass:{value:null},tHeight:{value:null},tGround:{value:null},tPhoto:{value:null},tShadow:{value:null},uShM:{value:new Me},uShC:{value:new de(0,0,0,0)},uShTexel:{value:1/2048}},Rf=`
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DShadow;
#define PI 3.14159265
#define WO vec2(${Xt.toFixed(1)},${Ht.toFixed(1)})
#define WS vec2(${Ke.toFixed(1)},${hn.toFixed(1)})
uniform float uTime,uHaze,uClipY,uShTexel,uWind; uniform float uNight,uUnder; uniform vec3 uSky[14]; uniform vec3 uSunSky,uSun,uSunCol,uSkyAmb,uGndAmb,uEye; uniform vec4 uPlayer,uShC,uFlash;
uniform sampler2D tBake,tNoise,tMask,tHeight,tGrass,tGround,tPhoto; uniform sampler2DShadow tShadow; uniform mat4 uShM;
float sat(float x){return clamp(x,0.,1.);} float sq(float x){return x*x;}
float h12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 wuv(vec2 xz){return (xz-WO)/WS;}
/* per-point ground data: normal x and z, bare limestone, distance to the water edge in meters (positive = wet) */
vec4 groundAt(vec2 xz){vec4 g=texture(tGround,(xz-WO+${(Bt/2).toFixed(1)})/(WS+${Bt.toFixed(1)}));return vec4(g.xy*2.-1.,g.z,g.w*63.75-32.);}
/* ---- sky gradient. Haze uses the same function, so distant ground melts into the sky behind it ---- */
vec3 skyGrad(vec3 d){
  float y=max(d.y,0.),s=dot(normalize(d.xz+1e-5),normalize(uSunSky.xz))*.5+.5,m=max(dot(d,uSunSky),0.);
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
vec3 ambient(vec3 n,float occ){vec3 a=mix(uGndAmb,uSkyAmb,n.y*.5+.5);float s=dot(n,normalize(vec3(uSun.x,.25,uSun.z)))*.5+.5;return (a+uSky[13]*s*s*.42)*(.14+1.02*occ)+vec3(1.,.66,.36)*gLamp*(.30+.70*occ)*(.75+.25*n.y);}
/* ground height that matches the terrain triangles exactly */
float hAt(vec2 xz){vec2 f=clamp((xz-WO)/${Bt.toFixed(1)},vec2(0.),vec2(${(ee-1.01).toFixed(2)},${(en-1.01).toFixed(2)}));ivec2 i=ivec2(f);vec2 u=fract(f);float a=texelFetch(tHeight,i,0).r,b=texelFetch(tHeight,i+ivec2(1,0),0).r,c=texelFetch(tHeight,i+ivec2(0,1),0).r,d=texelFetch(tHeight,i+ivec2(1,1),0).r;return u.x+u.y<1.?a+(b-a)*u.x+(c-a)*u.y:d+(c-d)*(1.-u.x)+(b-d)*(1.-u.y);}
vec3 windAt(vec3 w,float amt){float t=uTime;float g=texture(tNoise,w.xz*.004-vec2(t*.022,t*.006)).r;g=smoothstep(.25,.8,g);return vec3(1.,.0,-.28)*amt*uWind*(g*1.1+.18*sin(t*2.1+w.x*.35+w.z*.21)*g+.1*sin(t*4.7+w.x*1.3+w.z));}
/* ---- ground color, shared by the terrain and the grass that grows out of it ---- */
vec4 coverAt(vec2 xz){return texture(tMask,wuv(xz));}
vec3 grassTone(vec2 xz,float lawn,float shade){
  float m=texture(tNoise,xz*.0042).r,n=texture(tNoise,xz*.031).g,f=texture(tNoise,xz*.13).r;
  vec3 a=mix(vec3(.050,.098,.026),vec3(.092,.128,.036),smoothstep(.25,.75,m)); a=mix(a,vec3(.185,.150,.066),smoothstep(.50,.86,n)*(.70-.45*lawn)); a=mix(a,mix(vec3(.135,.108,.048),vec3(.190,.142,.066),n),texture(tPhoto,wuv(xz)).r*.74); a*=.74+.52*f;
  float st=sin(dot(xz,vec2(.55,.835))*1.05);a*=1.+.05*smoothstep(-.25,.25,st)*lawn-.025*lawn; return mix(a,a*vec3(.72,.80,.80),shade*.6);}
`;function ge(i){let t=new Hn({uniforms:Object.assign({},qt,i.uniforms||{}),vertexShader:(i.defs||"")+Rf+i.vs,fragmentShader:(i.defs||"")+Rf+i.fs,side:i.side??Gi,transparent:!!i.transparent,depthWrite:i.depthWrite??!0,depthTest:i.depthTest??!0,blending:i.blending??bs});return t.alphaToCoverage=!!i.a2c,i.extra&&Object.assign(t,i.extra),t}var Cf=new ss,a4=new Hi(-1,1,1,-1,0,1),Pf=new me;Pf.setAttribute("position",new fn(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var Fh=new jt(Pf);Fh.frustumCulled=!1;Cf.add(Fh);function si(i,t,e){return new Hn({uniforms:t,vertexShader:"varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:(e||"")+`precision highp float;precision highp sampler2D;varying vec2 vUv;
`+i,depthTest:!1,depthWrite:!1})}function Yn(i,t,e){Fh.material=t,i.setRenderTarget(e||null),i.render(Cf,a4)}function If(i){let e=Ce(5),n=new Uint8Array(512*512*4),s=(h,d)=>{let u=Ce(d),f=new Float32Array(h*h);for(let v=0;v<f.length;v++)f[v]=u();let p=new Float32Array(512*512),b=h/512;for(let v=0;v<512;v++){let y=v*b,S=y|0,w=y-S,g=w*w*(3-2*w),_=(S+1)%h;for(let x=0;x<512;x++){let m=x*b,M=m|0,E=m-M,T=E*E*(3-2*E),I=(M+1)%h,A=f[S*h+M],R=f[S*h+I],C=f[_*h+M],P=f[_*h+I];p[v*512+x]=(A+(R-A)*T)*(1-g)+(C+(P-C)*T)*g}}return p},r=(h,d,u)=>{let f=new Float32Array(262144),p=1,b=0;for(let S=0;S<d;S++){let w=s(h<<S,u+S);for(let g=0;g<f.length;g++)f[g]+=w[g]*p;b+=p,p*=.55}let v=9,y=-9;for(let S=0;S<f.length;S++)f[S]/=b,v=Math.min(v,f[S]),y=Math.max(y,f[S]);for(let S=0;S<f.length;S++)f[S]=(f[S]-v)/(y-v);return f},o=r(4,6,10),a=r(8,6,30),l=r(16,4,60);for(let h=0;h<512*512;h++)n[h*4]=o[h]*255,n[h*4+1]=a[h]*255,n[h*4+2]=mt(.5+(e()-.5)*.9,0,1)*255,n[h*4+3]=l[h]*255;let c=new Rn(n,512,512);return c.wrapS=c.wrapT=is,c.minFilter=rn,c.magFilter=ye,c.generateMipmaps=!0,c.anisotropy=i,c.needsUpdate=!0,c}function Lf(i,t=1024){let e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d"),s=Ce(17);n.fillStyle="rgb(46,40,0)",n.fillRect(0,0,t,t);for(let o=0;o<26e3;o++){let a=s()*t,l=s()*t,c=s()*6.283,h=t*(.01+s()*.016),d=o/26e3,u=50+d*95+s()*70|0;n.strokeStyle=`rgb(${u},${60+d*180|0},0)`,n.lineWidth=t/1024*(1.4+s()*1.6);for(let f of[0,a<40?t:a>t-40?-t:0])for(let p of[0,l<40?t:l>t-40?-t:0])n.beginPath(),n.moveTo(a+f,l+p),n.quadraticCurveTo(a+f+Math.cos(c)*h*.6,l+p+Math.sin(c)*h*.6,a+f+Math.cos(c+.5)*h,l+p+Math.sin(c+.5)*h),n.stroke()}let r=new Mo(e);return r.wrapS=r.wrapT=is,r.colorSpace=Vn,r.anisotropy=i,r.generateMipmaps=!0,r.minFilter=rn,r}function Df(i=1024){let t=document.createElement("canvas");t.width=t.height=i;let e=t.getContext("2d"),n=i/2,s=Ce(91),r=(c,h,d,u,f,p)=>{e.save(),e.translate(c,h),e.rotate(d),e.fillStyle=p,e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(u*.25,-f,u*.75,-f*.8,u,0),e.bezierCurveTo(u*.75,f*.8,u*.25,f,0,0),e.fill(),e.restore()};for(let c=0;c<4;c++){let h=c%2*n,d=(c>>1)*n,u=h+n/2,f=d+n/2;e.save(),e.beginPath(),e.rect(h+4,d+4,n-8,n-8),e.clip();let p=15+c*2,b=c===2;for(let v=0;v<3;v++)for(let y=0;y<p;y++){let S=(y+s())/p*6.283,w=n*(.26+s()*.2),g=u+(s()-.5)*n*.18,_=f+(s()-.5)*n*.18,x=S,m=13;e.strokeStyle="rgb(60,90,0)",e.lineWidth=i/560,e.beginPath(),e.moveTo(g,_);let M=[];for(let E=0;E<m;E++)x+=(s()-.5)*.35,g+=Math.cos(x)*w/m,_+=Math.sin(x)*w/m,e.lineTo(g,_),M.push([g,_,x]);e.stroke(),M.forEach(([E,T,I],A)=>{for(let R of[-1,1]){if(s()<.12)continue;let C=80+v*52+s()*70|0,P=60+s()*150|0,N=n*(b?.062:.041)*(.75+s()*.5)*(1-A/m*.3);r(E,T,I+R*(.75+s()*.5),N,N*(b?.2:.34),`rgb(${C},${P},0)`)}})}e.restore()}let o=e.getImageData(0,0,i,i),a=o.data;for(let c=0;c<a.length;c+=4)if(a[c+3]<250){let h=a[c+3]/255;a[c]=a[c]*h+150*(1-h),a[c+1]=a[c+1]*h+130*(1-h)}let l=new Rn(new Uint8Array(a.buffer.slice(0)),i,i);return l.minFilter=rn,l.magFilter=ye,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,l}function Nf(){let i=new Rn(F.H,ee,en,Fo,Pn);i.minFilter=i.magFilter=Fe,i.needsUpdate=!0,qt.tHeight.value=i;let t=new Rn(F.mask,F.MW,F.MH);t.minFilter=rn,t.magFilter=ye,t.generateMipmaps=!0,t.anisotropy=8,t.needsUpdate=!0,qt.tMask.value=t;let e=new Uint8Array(ee*en*4),n=F.H;for(let r=0;r<en;r++)for(let o=0;o<ee;o++){let a=r*ee+o,l=(n[o<fe?a+1:a]-n[o?a-1:a])/(2*Bt),c=(n[r<Ye?a+ee:a]-n[r?a-ee:a])/(2*Bt),h=1/Math.sqrt(l*l+1+c*c);e[a*4]=(-l*h*.5+.5)*255,e[a*4+1]=(-c*h*.5+.5)*255,e[a*4+2]=F.bank[a],e[a*4+3]=F.shore[a]}let s=new Rn(e,ee,en);s.minFilter=rn,s.magFilter=ye,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,qt.tGround.value=s}function Uf(i,t,e,n,s){let o=Ke/2,a=hn/2,l=new Float32Array(o*a),c=new Float32Array(o*a),h=(_,x,m,M,E)=>{let T=Math.max(0,Math.floor((_-Xt)/2)),I=Math.min(o-1,Math.ceil((x-Xt)/2)),A=Math.max(0,Math.floor((m-Ht)/2)),R=Math.min(a-1,Math.ceil((M-Ht)/2));for(let C=A;C<=R;C++)for(let P=T;P<=I;P++)E(C*o+P,Xt+(P+.5)*2,Ht+(C+.5)*2)};t.forEach(_=>{let x=_.r;h(_.x-x,_.x+x,_.z-x,_.z+x,(m,M,E)=>{let T=Math.hypot(M-_.x,E-_.z)/x;if(T>1.05)return;let I=_.y+_.h*(.55+.45*Math.sqrt(Math.max(0,1-T*T)));I>l[m]&&(l[m]=I),c[m]=Math.min(1,Math.max(c[m],1.25-T))})}),K.bldg.forEach(_=>{let x=F.h(_.c[0],_.c[1])+_.h;h(_.b[0],_.b[2],_.b[1],_.b[3],(m,M,E)=>{Re(_.p,M,E)&&(l[m]=Math.max(l[m],x),c[m]=2)})});let d=new Float32Array(o*a*2);for(let _=0;_<o*a;_++)d[_*2]=l[_],d[_*2+1]=c[_];let u=new Rn(d,o,a,Wi,Pn);u.needsUpdate=!0;let f=Math.round(e*hn/Ke),p=_=>new Le(e,f,{depthBuffer:!1,generateMipmaps:_,minFilter:_?rn:ye}),b=p(!1),v=p(!0),y=`precision highp float;precision highp sampler2D;uniform sampler2D tC;uniform sampler2D tHeight;uniform vec3 uSun;
#define LN ${n.length}
uniform vec4 uL[LN];const vec2 WO=vec2(${Xt}.,${Ht}.),WS=vec2(${Ke}.,${hn}.);
  float H(vec2 xz){vec2 f=clamp((xz-WO)/${Bt}.,vec2(0.),vec2(${fe-1}.,${Ye-1}.));ivec2 i=ivec2(f);vec2 u=fract(f);float a=texelFetch(tHeight,i,0).r,b=texelFetch(tHeight,i+ivec2(1,0),0).r,c=texelFetch(tHeight,i+ivec2(0,1),0).r,d=texelFetch(tHeight,i+ivec2(1,1),0).r;return mix(mix(a,b,u.x),mix(c,d,u.x),u.y);}
  vec2 C(vec2 xz){vec2 f=(xz-WO)/2.-.5;ivec2 i=ivec2(floor(f));vec2 u=fract(f);ivec2 z=ivec2(0),m=ivec2(${o-1},${a-1});vec2 a=texelFetch(tC,clamp(i,z,m),0).rg,b=texelFetch(tC,clamp(i+ivec2(1,0),z,m),0).rg,c=texelFetch(tC,clamp(i+ivec2(0,1),z,m),0).rg,d=texelFetch(tC,clamp(i+ivec2(1,1),z,m),0).rg;return mix(mix(a,b,u.x),mix(c,d,u.x),u.y);}`,S=si(y+`void main(){vec2 xz=vUv*WS+WO;float y=H(xz)+.3;vec2 dir=normalize(uSun.xz);float sl=uSun.y/length(uSun.xz);float T=1.,t=1.5;float g=1.;
   for(int i=0;i<64;i++){vec2 p=xz+dir*t;float ry=y+sl*t;float h=H(p);g=min(g,clamp((ry-h)/(t*.03)+.6,0.,1.));vec2 c=C(p);if(c.y>0.){float base=h+(c.x-h)*(c.y>1.5?0.:.22);float in_=clamp((c.x-ry)/(1.+t*.02),0.,1.)*clamp((ry-base)/1.2+.5,0.,1.);T*=exp(-in_*min(c.y,1.6)*(1.1+t*.035)*.42);}t+=1.3+t*.045;}
   float occ=0.,cov=0.;for(int i=0;i<20;i++){float fi=float(i);float r=1.2+fi*1.05;float a=fi*2.399;vec2 p=xz+vec2(cos(a),sin(a))*r;vec2 c=C(p);float el=max(c.x-y,0.)/(r+3.);occ+=clamp(min(c.y,1.)*clamp(el,0.,1.4)*.8,0.,1.);float th=max(H(p)-y,0.)/r;occ+=th*.5;cov+=clamp(c.y,0.,1.)*step(r,9.);}
   gl_FragColor=vec4(T*g,exp(-occ/20.*2.1),clamp(cov/7.,0.,1.),1.);
   float lm=0.;for(int i=0;i<LN;i++){vec4 l=uL[i];vec2 q=xz-l.xy;lm+=l.w*exp(-dot(q,q)/(l.z*l.z)*2.2);}gl_FragColor.a=sqrt(clamp(lm/2.4,0.,1.));}`,{tC:{value:u},tHeight:qt.tHeight,uSun:{value:Je},uL:{value:n}});b.scissorTest=!0;let w=12;for(let _=0;_<w;_++){let x=Math.floor(f*_/w),m=Math.floor(f*(_+1)/w);b.scissor.set(0,x,e,m-x),Yn(i,S,b),i.getContext().flush()}b.scissorTest=!1;let g=si("uniform sampler2D t;uniform vec2 p;void main(){vec4 c=vec4(0.);float w=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){float k=(x==0?2.:1.)*(y==0?2.:1.);c+=texture(t,vUv+vec2(x,y)*p)*k;w+=k;}gl_FragColor=c/w;}",{t:{value:b.texture},p:{value:new gt(.8/e,.8/f)}});return Yn(i,g,v),b.dispose(),u.dispose(),v.texture.anisotropy=4,qt.tBake.value=v.texture,S.dispose(),g.dispose(),s&&s.dispose(),v}var ri=64,Xr=ri*Bt;function Ff(i){let t=new Ve,e=[1,2,4,8],n=Math.ceil(fe/ri),s=Math.ceil(Ye/ri),r=l4(),o=[];e.forEach(w=>{let g=ri/w,_=[],x=[];for(let A=0;A<=g;A++)for(let R=0;R<=g;R++)_.push(R*w,0,A*w);for(let A=0;A<g;A++)for(let R=0;R<g;R++){let C=A*(g+1)+R,P=C+1,N=C+g+1,U=N+1;x.push(C,N,P,P,N,U)}let m=A=>{let R=_.length/3;A.forEach(([C,P])=>_.push(C,0,P,C,1,P));for(let C=1;C<A.length;C++){let P=R+C*2;x.push(P-2,P-1,P,P,P-1,P+1)}},M=Array.from({length:g+1},(A,R)=>R*w);m(M.map(A=>[A,0])),m(M.map(A=>[A,ri])),m(M.map(A=>[0,A])),m(M.map(A=>[ri,A]));let E=new qe;E.setAttribute("position",new Lt(_,3)),E.setIndex(x);let T=new Te(new Float32Array(n*s*2),2).setUsage(Ln);E.setAttribute("iC",T),E.instanceCount=0;let I=new jt(E,r);I.frustumCulled=!1,I.layers.enable(2),I.matrixAutoUpdate=!1,t.add(I),o.push(E)});let a=i.name==="low"?.75:i.name==="mid"?1:1.35,l=[90*a,250*a,620*a],c=new O,h=[];for(let w=0;w<s;w++)for(let g=0;g<n;g++){let _=1e9,x=-1e9;for(let m=0;m<=ri;m+=8)for(let M=0;M<=ri;M+=8){let E=F.H[Math.min(Ye,w*ri+m)*ee+Math.min(fe,g*ri+M)];_=Math.min(_,E),x=Math.max(x,E)}h.push([g,w,_,x])}t.userData.update=w=>{let g=w.position,_=[0,0,0,0];c.set(0,0,-1).applyQuaternion(w.quaternion);let x=Math.hypot(c.x,c.z)||1,m=c.x/x,M=c.z/x,E=Math.tan(w.fov*Math.PI/360)*w.aspect,T=Math.min(3,E/Math.max(.25,x)+.25);for(let[I,A]of h){let R=Xt+I*Xr,C=Ht+A*Xr,P=Math.max(R-g.x,0,g.x-R-Xr),N=Math.max(C-g.z,0,g.z-C-Xr),U=Math.hypot(P,N);if(U>60){let W=R+Xr/2-g.x,J=C+Xr/2-g.z,et=W*m+J*M,Tt=Math.abs(W*M-J*m);if(et<-95||Tt>Math.max(0,et)*T+130)continue}let G=U<l[0]?0:U<l[1]?1:U<l[2]?2:3,B=o[G].attributes.iC.array;B[_[G]*2]=I*ri,B[_[G]*2+1]=A*ri,_[G]++}o.forEach((I,A)=>{I.instanceCount=_[A],I.attributes.iC.needsUpdate=!0})};let d=new me,u=[],f=[],p=160,b=(Xt+Dn)/2,v=(Ht+qn)/2,y=[0,.12,.5,1.4,3.4];y.forEach((w,g)=>{for(let _=0;_<=p;_++){let x=_/p*6.28318,m=Math.cos(x),M=Math.sin(x),E=Math.min(Ke/2/Math.max(1e-6,Math.abs(m)),hn/2/Math.max(1e-6,Math.abs(M))),T=b+m*(E+w*1700),I=v+M*(E+w*1700),A=F.h(mt(T,Xt,Dn),mt(I,Ht,qn)),R=T>Dn&&I>-140-(T-Dn)*-.42&&I<60+(T-Dn)*.42;u.push(T,g?R?-1:Math.max(A*.85,4)+5*Wn(0,2,g):A-.4,I)}});for(let w=0;w<y.length-1;w++)for(let g=0;g<p;g++){let _=w*(p+1)+g,x=_+1,m=_+p+1,M=m+1;f.push(_,x,m,x,M,m)}d.setAttribute("position",new Lt(u,3)),d.setIndex(f);let S=new jt(d,ge({side:Ae,vs:"varying vec3 vW;void main(){vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fs:"varying vec3 vW;void main(){if(vW.y<uClipY)discard;float n=texture(tNoise,vW.xz*.002).r;gl_FragColor=vec4(haze(mix(vec3(.05,.07,.03),vec3(.12,.13,.06),n)*3.,vW),1.);}"}));return S.layers.enable(2),S.frustumCulled=!1,t.add(S),t}function l4(){return ge({vs:`attribute vec2 iC;varying vec3 vW;void main(){ivec2 g=ivec2(iC+position.xz+.5);g=min(g,ivec2(${fe},${Ye}));float h=texelFetch(tHeight,g,0).r-position.y*5.;vW=vec3(WO.x+float(g.x)*${Bt}.,h,WO.y+float(g.y)*${Bt}.);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,fs:`varying vec3 vW;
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
      /* small-scale relief */
      float e=.035;vec2 q=xz*.83;float hx=texture(tNoise,q+vec2(e,0.)).r-n2.r,hz=texture(tNoise,q+vec2(0.,e)).r-n2.r;float hx1=texture(tNoise,xz*.17+vec2(.02,0.)).r-n1.r,hz1=texture(tNoise,xz*.17+vec2(0.,.02)).r-n1.r;
      float rough=mix(1.,.28,road)*mix(1.,.40,path)*mix(1.,1.9,rock);vec3 Nn=normalize(N+rough*vec3(-(hx*near*1.1+hx1*.9),0.,-(hz*near*1.1+hz1*.9)));
      float sv=sunVis(vW+N*.05,gl_FragCoord.xy);float nl=dot(Nn,uSun);
      /* grass is a volume, not a plate: it keeps catching low sun and glows when the sun is behind it */
      float wrap=mix(max(nl,0.),sat(nl*.75+.24),grassy);float back=pow(max(dot(I,uSun),0.),3.);float graze=pow(1.-max(dot(-I,N),0.),2.5);
      vec3 c=alb*(uSunCol*wrap*sv+ambient(Nn,bk.g));
      c+=grassy*alb*uSunCol*sv*vec3(1.25,1.15,.45)*(back*1.15+graze*.10)*graze;
      vec3 Hf=normalize(uSun-I);float wet=road*.35+path*.05+wl*rock*.5;c+=uSunCol*sv*wet*pow(max(dot(Nn,Hf),0.),46.)*.9;c+=(road+wl*rock*.6)*skyGrad(reflect(I,vec3(0.,1.,0.)))*pow(1.-max(dot(-I,N),0.),5.)*.35*bk.g;
      gl_FragColor=vec4(haze(c,vW),1.);}`})}var Pe=O,Mi=[{seed:3,H:11.5,R:8.4,trunk:.38,clumps:30,flat:.52,tr:.46,tint:[.9,1,.85],crs:1},{seed:8,H:13.5,R:7.6,trunk:.39,clumps:28,flat:.68,tr:.42,tint:[.95,1.02,.8],crs:1.05},{seed:14,H:17,R:6.6,trunk:.36,clumps:30,flat:1,tr:.36,tint:[1.08,1.05,.72],crs:1.1},{seed:21,H:21,R:5.4,trunk:.26,clumps:30,flat:1.65,tr:.46,tint:[1,.92,.62],crs:1,cone:1},{seed:33,H:6.2,R:3.5,trunk:.1,clumps:15,flat:.85,tr:.16,tint:[.78,.92,.86],crs:.85}];function c4(i,t){let e=Ce(i.seed),n=[],s=[],r=[],o=[],a=[],l=(w,g,_,x=7)=>{let m=n.length/3;w.forEach((M,E)=>{let T=E/(w.length-1),I=new Pe().subVectors(w[Math.min(E+1,w.length-1)],w[Math.max(E-1,0)]).normalize(),A=new Pe(1,0,.01).cross(I).normalize(),R=new Pe().crossVectors(I,A),C=Ct(g,_,Math.pow(T,.8))*(E===0&&g>.2?1.5:1);for(let P=0;P<=x;P++){let N=P/x*6.2832,U=A.clone().multiplyScalar(Math.cos(N)).addScaledVector(R,Math.sin(N));n.push(M.x+U.x*C,M.y+U.y*C,M.z+U.z*C),s.push(U.x,U.y,U.z),r.push(P/x*2,M.y*.5+M.x*.3),o.push(mt(.95-Math.max(0,M.y/i.H-i.trunk*.75)*2.4,.3,1),mt((M.y/i.H-.2)*.5,0,.4),0,0)}if(E)for(let P=0;P<x;P++){let N=m+(E-1)*(x+1)+P;a.push(N,N+1,N+x+1,N+1,N+x+2,N+x+1)}})},c=i.H*i.trunk,h=c+(i.H-c)*.46,d=(i.H-c)*.5,u=new Pe((e()-.5)*1.2,0,(e()-.5)*1.2),f=new Pe(u.x*.7,c*1.15,u.z*.7),p=new Pe(u.x,i.cone?i.H*.93:h+d*.25,u.z);l([new Pe(0,-.6,0),new Pe(u.x*.02,.35,u.z*.02),new Pe(u.x*.1,c*.4,u.z*.1),new Pe(u.x*.45,c*.85,u.z*.45),f,f.clone().lerp(p,.5).add(new Pe((e()-.5)*.5,0,(e()-.5)*.5)),p],i.tr,i.tr*(i.cone?.12:.16),9);let b=[];for(let w=0;w<i.clumps;w++){let g=w*2.39996,x=1-1.72*((w+.5)/i.clumps),m=Math.sqrt(Math.max(0,1-x*x)),M=.58+e()*.34,E=i.R*M*(i.cone?Ct(1.12,.42,(x+1)/2):1),T=new Pe(Math.cos(g+(e()-.5)*.7)*m*E+u.x,h+x*d*.84+(e()-.5)*d*.34,Math.sin(g)*m*E+u.z);b.push({c:T,s:i.R*(i.cone?.34:.335)*(.72+e()*.62)*i.crs})}if(b.push({c:new Pe(u.x,h+d*.2,u.z),s:i.R*.55}),i.cone)b.forEach((w,g)=>{if(g%2)return;let _=mt(w.c.y-i.R*.25,c,i.H*.85),x=new Pe(u.x,_,u.z);l([x,x.clone().lerp(w.c,.5).add(new Pe(0,.3,0)),w.c],i.tr*.22,i.tr*.05,4)});else{let w=i.R>5?5:4,g=Array.from({length:w},()=>[]);b.forEach(_=>{let x=(Math.atan2(_.c.z-f.z,_.c.x-f.x)+6.2832)%6.2832;g[Math.floor(x/6.2832*w)%w].push(_.c)}),g.forEach((_,x)=>{if(!_.length)return;let m=_.reduce((I,A)=>I.add(A),new Pe).multiplyScalar(1/_.length),M=f.clone().add(new Pe(0,-c*(.05+.16*(x%3)),0)),E=M.clone().lerp(m,.62),T=M.clone().lerp(E,.5).add(new Pe((e()-.5)*i.R*.12,-i.R*.03+e()*i.R*.05,(e()-.5)*i.R*.12));l([M,T,E],i.tr*.56,i.tr*.15,7),_.forEach((I,A)=>{A%2&&_.length>4||l([E,E.clone().lerp(I,.55).add(new Pe((e()-.5)*.8,(e()-.2)*.7,(e()-.5)*.8)),I],i.tr*.16,i.tr*.04,4)})})}let v=new Pe(u.x,h-d*.25,u.z),y=Math.round(t/b.length);b.forEach(w=>{for(let g=0;g<y;g++){let _=e()*2-1,x=e()*6.2832,m=Math.sqrt(1-_*_),M=new Pe(Math.cos(x)*m,_*.82,Math.sin(x)*m),E=w.s*(.45+.5*Math.sqrt(e())),T=w.c.clone().addScaledVector(M,E);{let Tt=c*(i.H>8?.82:.62);T.y<Tt&&(T.y=Tt+e())}let I=i.R*(.25+e()*.13)*Math.sqrt(420/t)*1.05,A=M.clone().multiplyScalar(.8).add(T.clone().sub(v).normalize().multiplyScalar(.45)).normalize(),R=M.clone().add(new Pe(e()-.5,e()-.5,e()-.5).multiplyScalar(1.5)).normalize(),C=new Pe(e()-.5,e()-.5,e()-.5).cross(R).normalize(),P=new Pe().crossVectors(R,C),N=e()*4|0,U=N%2*.5,G=(N>>1)*.5,B=n.length/3,W=mt((T.y-c)/(i.H-c),0,1),J=mt(T.distanceTo(new Pe(v.x,h,v.z))/i.R,0,1),et=mt((.22+.38*W+.4*J)*(.42+.58*(_*.5+.5))*(.45+.55*(E/w.s-.45)/.5)*1.35,.06,1);[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([Tt,Y])=>{let st=T.clone().addScaledVector(C,Tt*I).addScaledVector(P,Y*I),ht=A.clone().addScaledVector(C,Tt*.35).addScaledVector(P,Y*.35).normalize();n.push(st.x,st.y,st.z),s.push(ht.x,ht.y,ht.z),r.push(U+(Tt+1)*.25,G+(Y+1)*.25),o.push(et,.35+.65*J,1,e())}),a.push(B,B+1,B+2,B,B+2,B+3)}});let S=new me;return S.setAttribute("position",new Lt(n,3)),S.setAttribute("normal",new Lt(s,3)),S.setAttribute("uv",new Lt(r,2)),S.setAttribute("aDat",new Lt(o,4)),S.setIndex(a),S}var Of=`uniform vec3 uTint;
vec3 leafAlb(vec4 t,float seed,float inst){vec3 a=mix(vec3(.030,.068,.020),vec3(.088,.122,.030),t.g*1.1);a*=.30+1.25*t.r;a=mix(a,a*vec3(1.75,1.05,.6),smoothstep(.80,1.,inst)*.75);a=mix(a,a*vec3(.80,.94,.98),smoothstep(.38,0.,inst)*.7);return a*uTint*(.85+.3*seed);}
vec3 barkAlb(vec2 uv){float n=texture(tNoise,uv*vec2(.5,.10)).g,f=texture(tNoise,uv*vec2(1.5,.16)+.3).r;return mix(vec3(.060,.046,.036),vec3(.235,.195,.155),n*.55+.45*smoothstep(.3,.7,f));}`,kf=`vec3 leafLit(vec3 alb,vec3 n,float occ,float sv,vec3 I,vec3 w){float nl=dot(n,uSun);float d=sat(nl*.72+.28);float tr=pow(max(dot(I,uSun),0.),2.5);
  float so=mix(occ*occ,1.,.17);vec3 c=alb*uSunCol*d*sv*so*1.25;c+=alb*vec3(1.6,1.35,.42)*uSunCol*sv*(tr*1.0*(.12+.88*occ*occ)+sat(-nl)*.14*occ);c+=alb*ambient(n,occ*.60+.36)*1.15;return c;}`,Bf="float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}";function h4(i){return(e,n,s)=>ge({defs:(n?`#define SHADOW
`:"")+(s?`#define BAKE ${s}
`:""),a2c:!n&&!s,side:Ae,uniforms:{tLeaf:{value:i},uTint:{value:new Pe(...e.tint)},uNear:bc,uFade:qr},vs:`attribute vec4 aDat;attribute vec4 iPos;attribute vec4 iMisc;varying vec2 vU;varying vec4 vD;varying vec3 vW,vN;varying vec2 vI;uniform vec2 uNear;
    void main(){float c=cos(iMisc.x),s=sin(iMisc.x);vec3 S=vec3(iPos.w,iMisc.z,iPos.w);vec3 p=position*S;p.xz=mat2(c,-s,s,c)*p.xz;vec3 n=normalize(normal/S);n.xz=mat2(c,-s,s,c)*n.xz;vec3 w=p+iPos.xyz;
    #ifndef BAKE
      float sw=aDat.y;w+=windAt(iPos.xyz,sw*sw*.55);if(aDat.z>.5){float t=uTime*3.1+aDat.w*40.+w.x*.7;w+=vec3(sin(t),cos(t*1.27)*.7,sin(t*.83))*.045*uWind*(.4+sw);}
    #endif
      vU=uv;vD=aDat;vW=w;vN=n;vI=vec2(iMisc.y,distance(iPos.xz,uEye.xz));gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fs:"uniform sampler2D tLeaf;uniform vec2 uNear;uniform float uFade;varying vec2 vU;varying vec4 vD;varying vec3 vW,vN;varying vec2 vI;"+Of+kf+Bf+`
    void main(){
    #ifndef BAKE
      #ifndef SHADOW
        if(vW.y<uClipY)discard; float fd=smoothstep(uNear.x,uNear.x-uNear.y,vI.y); if(vD.z>.5)fd*=smoothstep(uFade*.28,uFade,distance(vW,cameraPosition));if(fd<ign(gl_FragCoord.xy))discard;
      #endif
    #endif
      bool leaf=vD.z>.5;vec4 t=vec4(1.);float a=1.;
      if(leaf){t=texture(tLeaf,vU);vec2 dx=dFdx(vU*1024.),dy=dFdy(vU*1024.);float mip=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy))));a=t.a*(1.+mip*.32);
        vec3 gn=normalize(cross(dFdx(vW),dFdy(vW)));float ed=abs(dot(gn,normalize(vW-cameraPosition)));
        #ifndef SHADOW
          a*=smoothstep(.02,.30,ed);
        #endif
      }
      #if defined(SHADOW)
        if(a<.42)discard;gl_FragColor=vec4(1.);
      #else
        #ifdef BAKE
          if(a<.40)discard;a=1.;
        #else
          a=sat((a-.42)/max(fwidth(a),.001)+.5);if(a<.02)discard;
        #endif
        vec3 n=normalize(vN);vec3 alb=leaf?leafAlb(t,vD.w,vI.x):barkAlb(vU);
        #if defined(BAKE)
          #if BAKE==1
            gl_FragColor=vec4(sqrt(alb*2.),1.);
          #else
            gl_FragColor=vec4(n*.5+.5,vD.x*.5+(leaf?.5:0.));
          #endif
        #else
          vec3 I=normalize(vW-cameraPosition);float k,sv=liveShadow(vW+uSun*.25,gl_FragCoord.xy,k);float gb=mix(1.,bakedSun(vW),sat(1.1-vD.x)*.8);sv=mix(gb,sv,k*.8);
          vec3 c=leaf?leafLit(alb,n,vD.x,sv,I,vW):alb*(uSunCol*max(dot(n,uSun),0.)*sv*smoothstep(.38,.72,vD.x)+ambient(n,skyOcc(vW)*.6+.25)*mix(.35,1.,smoothstep(.35,.85,vD.x)));
          gl_FragColor=vec4(haze(c,vW),a);
        #endif
      #endif
    }`})}var bc={value:new gt(90,14)},qr={value:5},u4=(i,t)=>F.nearD(i,t)<60;function d4(i,t,e){let[n,s,r,o]=WD.canopy,a=(d,u)=>{let f=d.charCodeAt(u);return f>91?f-36:f-35},l=0,c=0,h=0;for(let d=0;d<n.length;d++){if(n[d]==="~"){l++,c=0;continue}if(n[d]==="}"){c+=80;continue}c+=a(n,d);let u=Xt+c/2,f=Ht+l*8+a(s,h)/2,p=a(r,h)/2,b=a(o,h)/4;h++;let v=e()*6.283,y=e(),S=(T,I)=>F.waterD(T,I)<-.7&&i(T,I)<40,w=u,g=f,_=S(w,g);for(let T=.8;!_&&T<Math.max(2.4,b*.85);T+=.8)for(let I=0;I<6.2&&(w=u+Math.cos(I)*T,g=f+Math.sin(I)*T,!(_=S(w,g)));I+=.524);if(!_)continue;let x=F.waterD(u,f),m=p/b,M=p<7?4:p>13.5&&x>-24&&m>2?3:m<1.65?0:m<2.2?1:2,E=Mi[M];t.push({x:w,z:g,y:F.h(w,g)-.15,kind:M,s:b/E.R,v:p/E.H,r:b,h:p,yaw:v,tint:y,tr:mt(E.tr*Math.sqrt(b/E.R*p/E.H),.1,.75)})}F.mapped=h}function Hf(i){let e=Vr(1720,u=>{let{col:f,fill:p,line:b}=u;f(24),u.g.fillRect(0,0,1720,u.H),f(74),K.resid.forEach(p),f(30),K.commercial.forEach(p),f(46),K.zilker.forEach(p),K.parks.forEach(p),f(195),K.greenbelt.forEach(p),f(38),K.grass.forEach(p),f(135),K.garden.forEach(p),f(255),K.wood.forEach(p),f(5),K.lawn.forEach(p),p(Wr),f(0),u.dot(ve.tower[0],ve.tower[1],34),u.dot(-318,228,30)}),n=Vr(1720,u=>{let{col:f,fill:p,line:b}=u;f(255),K.pitch.forEach(p),K.sand.forEach(p),K.play.forEach(p),K.parking.forEach(p),K.roads.forEach(v=>b(v.p,v.w+4)),K.bridges.forEach(v=>b(v.p,v.w+6)),K.paths.forEach(v=>b(v.p,v.w+2)),K.mini.forEach(v=>b(v,6)),K.rail.forEach(v=>b(v,9)),K.swim.forEach(v=>{p(v),b([...v,v[0]],5)}),K.bldg.forEach(v=>{p(v.p),b([...v.p,v.p[0]],5)}),p(K.pool),b([...K.pool,K.pool[0]],8)}),s=$o(e,1720),r=$o(n,1720),o=Ce(77),a=[],l=new Map,c=(u,f)=>((u+4e3)/8|0)*2e3+((f+4e3)/8|0),h=(u,f,p)=>{for(let b=-2;b<=2;b++)for(let v=-2;v<=2;v++){let y=l.get(((u+4e3)/8+b|0)*2e3+((f+4e3)/8+v|0));if(y){for(let S of y)if(Math.hypot(S.x-u,S.z-f)<(S.r+p)*.6)return!0}}return!1},d=(u,f,p,b,v)=>{let y=Mi[p],S={x:u,z:f,y:F.h(u,f)-.15,kind:p,s:b,v:b,r:y.R*b,h:y.H*b,yaw:v*6.283,tint:v*37.7%1,tr:y.tr*b};a.push(S);let w=c(u,f);(l.get(w)||l.set(w,[]).get(w)).push(S)};if(WD.canopy)d4(r,a,o);else{K.trees.forEach(([p,b])=>{F.waterD(p,b)>-2||d(p,b,o()<.45?0:o()<.6?1:2,.78+o()*.35,o())}),F.mapped=a.length;let u=7.2,f=u4;for(let p=Ht+4;p<qn;p+=u)for(let b=Xt+4;b<Dn;b+=u){let v=b+(o()-.5)*u*.95,y=p+(o()-.5)*u*.95,S=o(),w=o(),g=o(),_=o(),x=F.waterD(v,y);if(x>-2.2||r(v,y)>40)continue;let m=F.kindAt(v,y)===1,M=s(v,y)/255*.62,E=Re(Wr,v,y);if(x>-20&&!E&&!(v>640&&Math.abs(y+40)<26)&&(M=Math.max(M,m?.46:.3)),f(v,y)||(M*=i.far),S>M)continue;let T=x>-16?w<.42?3:w<.75?2:w<.9?0:4:w<.3?0:w<.56?1:w<.8?2:w<.84?3:4;m&&x<-16&&(T=w<.28?0:w<.42?1:w<.52?2:4);let I=(.7+g*.45)*(T===3&&m?1.12:1);h(v,y,Mi[T].R*I)||d(v,y,T,I,_)}}for(let u=0;u<1500*i.far;u++){let f=o()*6.283,p=Math.cos(f),b=Math.sin(f),v=Math.min((Dn-Xt)/2/Math.max(1e-6,Math.abs(p)),(qn-Ht)/2/Math.max(1e-6,Math.abs(b)))+20+o()*o()*900,y=(Xt+Dn)/2+p*v,S=(Ht+qn)/2+b*v;if(y>Dn&&S>-300&&S<420)continue;let w=Mi[2],g=1+o()*.5;a.push({x:y,z:S,y:Math.max(3,F.h(y,S)*.85),kind:2,s:g,v:g,r:w.R*g,h:w.H*g,yaw:o()*6.283,tint:o(),tr:.4,far:1})}return a}function Gf(i,t,e,n){let s=new Ve,r=Mi.map(x=>c4(x,n.cards)),o=h4(t),a=n.atlas,l=[],c=new Hi(-1,1,1,-1,.1,200),h=new ss,d=Mi.length;for(let x=1;x<=2;x++){let m=new Le(a*d,a*2,{generateMipmaps:!0,minFilter:rn,magFilter:ye,depthBuffer:!0});m.texture.anisotropy=4,i.setRenderTarget(m),i.setClearColor(x===1?7043644:8421631,0),i.clear();let M=i.autoClear;i.autoClear=!1,Mi.forEach((E,T)=>{for(let I=0;I<2;I++){let A=new qe;Object.entries(r[T].attributes).forEach(([P,N])=>A.setAttribute(P,N)),A.setIndex(r[T].index),A.setAttribute("iPos",new Te(new Float32Array([0,0,0,1]),4)),A.setAttribute("iMisc",new Te(new Float32Array([I*1.7,.5,1,0]),4)),A.instanceCount=1;let R=new jt(A,o(E,!1,x));R.frustumCulled=!1,h.add(R);let C=zf(E);c.left=-C,c.right=C,c.bottom=-C*.06,c.top=C*1.94,c.position.set(0,0,60),c.lookAt(0,0,0),c.updateProjectionMatrix(),c.updateMatrixWorld(),m.viewport.set(T*a,I*a,a,a),m.scissor.set(T*a,I*a,a,a),m.scissorTest=!0,i.setRenderTarget(m),i.render(h,c),h.remove(R),R.material.dispose()}}),i.autoClear=M,l.push(m)}i.setRenderTarget(null);let u=n.nearTrees,f=Mi.map((x,m)=>{let M=new qe;Object.entries(r[m].attributes).forEach(([T,I])=>M.setAttribute(T,I)),M.setIndex(r[m].index),M.setAttribute("iPos",new Te(new Float32Array(u*4),4).setUsage(Ln)),M.setAttribute("iMisc",new Te(new Float32Array(u*4),4).setUsage(Ln)),M.instanceCount=0;let E=new jt(M,o(x,!1,0));return E.frustumCulled=!1,E.renderOrder=2,E.layers.enable(1),E.layers.enable(2),E.userData.depth=o(x,!0,0),s.add(E),M}),p=new qe;p.setAttribute("position",new Lt([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),p.setIndex([0,1,2,0,2,3]);let b=new Float32Array(e.length*4),v=new Float32Array(e.length*4);p.setAttribute("iPos",new Te(b,4).setUsage(Ln)),p.setAttribute("iMisc",new Te(v,4).setUsage(Ln));let y=ge({a2c:!0,side:Ae,uniforms:{tA:{value:l[0].texture},tN:{value:l[1].texture},uNear:bc,uTint:{value:new Pe(1,1,1)}},vs:`attribute vec4 iPos,iMisc;varying vec2 vU;varying vec3 vW,vR;varying vec3 vI;uniform vec2 uNear;void main(){float side=mod(iMisc.w,2.),only=step(1.5,iMisc.w),V=abs(iMisc.x);vec3 to=cameraPosition-iPos.xyz;to.y=0.;to=normalize(to);vec3 rt=vec3(to.z,0.,-to.x);float fl=sign(iMisc.x);float S=iPos.w;vec3 w=iPos.xyz+rt*position.x*S+vec3(0.,(position.y*2.-.06)*V,0.);w+=windAt(iPos.xyz,position.y*position.y*.4);w+=to*S*.15;
      vU=vec2((iMisc.z+(position.x*fl*.5+.5)*.992+.004)/${Mi.length}.,(side+position.y*.992+.004)*.5);vW=w;vR=rt*fl;vI=vec3(iMisc.y,only>.5?9999.:distance(iPos.xz,uEye.xz),position.y);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fs:"uniform sampler2D tA,tN;uniform vec2 uNear;varying vec2 vU;varying vec3 vW,vR,vI;"+Of+kf+Bf+`
    void main(){if(vW.y<uClipY)discard;float fd=smoothstep(uNear.x,uNear.x-uNear.y,vI.y);if(fd>=ign(gl_FragCoord.xy))discard;vec4 t=texture(tA,vU);vec2 sz=vec2(textureSize(tA,0));vec2 dx=dFdx(vU*sz),dy=dFdy(vU*sz);float mip=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy))));float a=t.a*(1.+mip*.22);a=sat((a-.45)/max(fwidth(a),.001)+.5);if(a<.02)discard;
      t.rgb/=max(t.a,.02);vec3 alb=t.rgb*t.rgb*.5;float inst=vI.x;alb=mix(alb,alb*vec3(1.75,1.05,.6),smoothstep(.62,1.,inst)*.85);alb=mix(alb,alb*vec3(.80,.94,.98),smoothstep(.38,0.,inst)*.7);vec4 nn=texture(tN,vU)/max(t.a,.02);vec3 n=nn.xyz*2.-1.;vec3 F=normalize(cross(vR,vec3(0.,1.,0.)));vec3 fw=normalize(vec3(cameraPosition.x-vW.x,0.,cameraPosition.z-vW.z));n=normalize(vR*n.x+vec3(0.,n.y,0.)+fw*n.z);float occ=sat((nn.a-.5)*2.);
      vec3 I=normalize(vW-cameraPosition);float sv=mix(1.,bakedSun(vW),sat(1.-vI.z*1.6)*.9);vec3 c=leafLit(alb,n,max(occ,.15),sv,I,vW);gl_FragColor=vec4(haze(c,vW),a);}`}),S=new jt(p,y);S.frustumCulled=!1,S.layers.enable(2),S.renderOrder=3,s.add(S);let w=1e9,g=1e9;return{group:s,update:(x,m,M)=>{if(bc.value.x=n.nearR,!M&&Math.hypot(x-w,m-g)<5)return;w=x,g=m;let E=Mi.map(()=>0),T=0,I=n.nearR,A=bc.value.y,R=[],C=(P,N)=>{let U=zf(Mi[P.kind]),G=T*4;b[G]=P.x,b[G+1]=P.y,b[G+2]=P.z,b[G+3]=U*P.s,v[G]=(P.tint*97%1<.5?-1:1)*U*P.v,v[G+1]=P.tint,v[G+2]=P.kind,v[G+3]=(P.yaw>3.14?1:0)+(N?2:0),T++};for(let P of e){let N=Math.hypot(P.x-x,P.z-m);N>n.view&&(N>n.view*1.9||P.tint>.5||P.r<4)||(N<I+6?R.push([N,P]):C(P))}R.sort((P,N)=>P[0]-N[0]);for(let[P,N]of R){let U=f[N.kind],G=E[N.kind];if(G>=u){C(N,1);continue}P>I-A-6&&C(N);let B=U.attributes.iPos.array,W=U.attributes.iMisc.array,J=G*4;B[J]=N.x,B[J+1]=N.y,B[J+2]=N.z,B[J+3]=N.s,W[J]=N.yaw,W[J+1]=N.tint,W[J+2]=N.v,E[N.kind]++}f.forEach((P,N)=>{P.instanceCount=E[N],P.attributes.iPos.needsUpdate=P.attributes.iMisc.needsUpdate=!0}),p.instanceCount=T,p.attributes.iPos.needsUpdate=p.attributes.iMisc.needsUpdate=!0},atlas:l,near:f,far:S}}var zf=i=>Math.max(i.R*1.22,i.H*.56);function Vf(i){let t=i.grass,e=Ce(4),n=new qe,s=[],r=[],o=[],a=i.blades;for(let d=0;d<a;d++){let u=e()*6.283,f=Math.sqrt(e())*.13,p=Math.cos(u)*f,b=Math.sin(u)*f,v=e()*6.283,y=.62+e()*.5,S=s.length/3;[[-1,0],[1,0],[-.8,.45],[.8,.45],[0,1]].forEach(([w,g])=>{s.push(p,g,b),r.push(w,v,y,e())});for(let w=1;w<5;w++)r[(S+w)*4+3]=r[S*4+3];o.push(S,S+1,S+2,S+1,S+3,S+2,S+2,S+3,S+4)}n.setAttribute("position",new Lt(s,3)),n.setAttribute("aB",new Lt(r,4)),n.setIndex(o);let l=new Float32Array(t*4);for(let d=0;d<t;d++){let u=d>t*.58;l[d*4]=e(),l[d*4+1]=e(),l[d*4+2]=u?1:0,l[d*4+3]=e()}n.setAttribute("iG",new Te(l,4)),n.instanceCount=t;let c=ge({side:Ae,uniforms:{uR:{value:new gt(i.grassR*.34,i.grassR)}},vs:`attribute vec4 aB,iG;uniform vec2 uR;varying vec3 vW,vC,vN;varying vec3 vT;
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
      vec3 base=grassTone(xz,mk.b,wood);vC=base*mix(.55,1.75,t)*(.72+.6*aB.w);if(aB.w>.93&&mk.b<.7)vC=mix(vC,vec3(.26,.20,.09),t);vT=vec3(t,bk.g,h);vN=normalize(vec3(0.,1.,0.)+lean*.35);vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);if(h<=0.)gl_Position=vec4(2.,2.,2.,0.);}`,fs:`varying vec3 vW,vC,vN;varying vec3 vT;void main(){vec3 I=normalize(vW-cameraPosition);float sv=sunVis(vW,gl_FragCoord.xy);float nl=sat(dot(normalize(vN),uSun)*.75+.30);float tr=pow(max(dot(I,uSun),0.),3.);
      vec3 c=vC*(uSunCol*sv*nl+ambient(vec3(0.,1.,0.),vT.y*mix(.5,1.,vT.x)));c+=vC*vec3(1.45,1.3,.42)*uSunCol*sv*tr*vT.x*.95;gl_FragColor=vec4(haze(c,vW),1.);}`}),h=new jt(n,c);return h.frustumCulled=!1,h.renderOrder=1,h}var zh=`uniform sampler2D tCloud;
vec4 cloud(vec3 d,float drift){float e=asin(clamp(d.y,0.,1.))/1.5707963;float v=pow(e,.625);float u=fract(atan(d.x,-d.z)/6.2831853+drift);v=clamp(v,.004,.996)/3.;vec2 gx=vec2(dFdx(d.x),0.);
 float L=textureLod(tCloud,vec2(u,v+.66667),0.).r,A=textureLod(tCloud,vec2(u,v+.33333),0.).r,O=textureLod(tCloud,vec2(u,v),0.).r;return vec4(L,A,O,e);}
vec3 skyFull(vec3 d,float disc){vec3 b=skyGrad(d);vec4 c=cloud(d,uTime*.00006);float m=max(dot(d,uSunSky),0.);float hz=smoothstep(0.,.16,d.y);
 vec3 lit=mix(uSky[7],uSky[8],smoothstep(.05,.6,d.y))*(1.+2.2*pow(m,10.));vec3 amb=mix(uSky[9],uSky[10],smoothstep(.0,.5,d.y));
 vec3 cc=c.r*lit+c.g*amb;vec3 o=b*(1.-c.b*mix(.55,1.,hz))+cc*mix(.55,1.,hz);
 o+=disc*(1.-c.b*.9)*(uSky[11]*smoothstep(.99985,.99994,dot(d,uSun))+uSky[12]*pow(max(dot(d,uSun),0.),900.));
 if(disc>.5&&uNight>.3){vec3 q=d*170.,id=floor(q),f=fract(q)-.5;float r=h12(id.xy+id.z*17.);if(r>.9945)o+=vec3(.8,.88,1.)*exp(-dot(f,f)*26.)*(.10+.9*fract(r*997.))*smoothstep(.3,1.,uNight)*(1.-c.b)*smoothstep(.02,.25,d.y)*.8;}return o;}`;function Wf(){let i=ge({defs:"",vs:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fs:"varying vec3 vD;"+zh+"void main(){vec3 d=normalize(vD);d.y=max(d.y,-.02);if(uUnder>.5){gl_FragColor=vec4(vec3(.05,.36,.36)*(uSunCol*.10+uSkyAmb*.5),1.);return;}gl_FragColor=vec4(skyFull(d,1.),1.);}",side:pn,depthWrite:!1}),t=new jt(new yi(10,48,32),i);return t.frustumCulled=!1,t.renderOrder=5,t}async function Xf(i){let t=await new Io().loadAsync(i);t.wrapS=is,t.colorSpace=Vn,t.generateMipmaps=!1,t.minFilter=t.magFilter=ye,qt.tCloud.value=t}var f4="varying vec3 vW;uniform vec3 uDeep,uShal;uniform sampler2D tRefl;uniform mat4 uReflM;uniform float uUse,uCalm,uCreek,uClear;"+zh+`
float wv(vec2 p){return texture(tNoise,p).g;}
vec2 rip(vec2 xz,float s,vec2 v){vec2 p=xz*s+v*uTime;float e=.004;float a=wv(p);return vec2(wv(p+vec2(e,0.))-a,wv(p+vec2(0.,e))-a)/e;}
void main(){ float depth=vW.y-hAt(vW.xz);if(depth<.004)discard; vec3 V=vW-cameraPosition;float dist=length(V);vec3 I=V/dist;
  if(uUnder>.5){float r=texture(tNoise,vW.xz*.42+uTime*.03).g*texture(tNoise,vW.xz*.9-uTime*.04).r;gl_FragColor=vec4(under(vec3(.45,.95,1.)*(uSunCol*.16+uSkyAmb*1.3)*(.30+1.25*smoothstep(.18,.5,r)),vW),1.);return;}
  vec4 gd=groundAt(vW.xz);float gust=texture(tNoise,vW.xz*.0035+uTime*.004).r;float amp=mix(.35,1.,smoothstep(.3,.75,gust))*uCalm;
  vec2 g=rip(vW.xz,.055,vec2(.010,.004))*.010+rip(vW.xz,.17,vec2(-.016,.021))*.0062*(1.-smoothstep(80.,260.,dist))+rip(vW.xz,.61,vec2(.05,-.034))*.0034*(1.-smoothstep(14.,70.,dist));g*=amp;if(uCreek>.5){float rf_=1.-smoothstep(.12,.42,depth);g+=rip(vW.xz,.9,vec2(.16,.05))*.006*rf_*(1.-smoothstep(20.,90.,dist));}
  vec3 N=normalize(vec3(-g.x,1.,-g.y));float c=max(dot(-I,N),0.);float fr=.02+.98*pow(1.-c,5.);fr=min(fr,.92);
  vec3 R=reflect(I,N);R.y=abs(R.y)+.004;vec3 rf;
  if(uUse>.5){vec4 q=uReflM*vec4(vW,1.);vec2 uv=q.xy/q.w+g*vec2(.55,1.6)*min(1.,18./dist+.22);rf=texture(tRefl,clamp(uv,.002,.998)).rgb;}
  else{rf=skyFull(normalize(R),0.);float bank=1.-smoothstep(.10,.24,R.y+(texture(tNoise,vec2(atan(R.x,R.z)*3.,.3)).r-.5)*.12);rf=mix(rf,haze(vec3(.055,.065,.028)*2.2,vW+R*180.),bank*.8);}
  float sv=bakedSun(vW),oc=skyOcc(vW);float thick=depth*mix(1.,.62/max(-I.y,.22),uClear);float dd=1.-exp(-thick*mix(mix(.95,1.35,uCreek),.36,uClear));vec2 bx=vW.xz+uClear*(I.xz/max(-I.y,.35)*depth*.72+g*depth*1.5);vec4 bn=texture(tNoise,bx*.55+g*.5);vec3 bed=mix(vec3(.30,.25,.15),uShal,.45);if(uCreek>.5){bed=mix(vec3(.22,.215,.14),vec3(.58,.57,.44),bn.r)*(.65+.6*texture(tNoise,vW.xz*1.9).b);bed=mix(bed,vec3(.10,.15,.05),smoothstep(.55,.8,texture(tNoise,vW.xz*.13).r)*.6);}if(uClear>.5){float a1=texture(tNoise,bx*.075).g,a2=texture(tNoise,bx*.31).r,a3=texture(tNoise,bx*1.3).b;bed=mix(vec3(.30,.31,.22),vec3(.66,.64,.50),smoothstep(.25,.75,a1*.6+a2*.4))*(.72+.5*a3);float cr=abs(texture(tNoise,bx*.11+.3).r-.5);bed*=mix(.42,1.,smoothstep(.0,.035,cr));bed=mix(bed,vec3(.10,.20,.07),smoothstep(.60,.80,texture(tNoise,bx*.052+.6).r)*.65);}
  vec2 cu=bx*.32;float ca=pow(1.-abs(texture(tNoise,cu+uTime*.013).g-texture(tNoise,cu*1.13-uTime*.011).a),9.);
  bed*=.75+1.1*ca*(1.-dd);vec3 body=mix(bed,uShal,smoothstep(0.,.6,dd));body=mix(body,uDeep,smoothstep(.45,1.,dd));body*=uSunCol*.30*mix(.45,1.,sv)+uSkyAmb*.75*oc;
  body+=uShal*pow(max(dot(I,uSun),0.),4.)*.5*sv;vec3 col=mix(body,rf,fr);
  vec3 H=normalize(uSun-I);vec3 Ns=normalize(vec3(-g.x*3.2,1.,-g.y*3.2));float sp=pow(max(dot(Ns,H),0.),420.);col+=uSunCol*sp*7.*sv;
  float foam=smoothstep(.16,.02,depth+(texture(tNoise,vW.xz*.6+uTime*.02).r-.5)*.12);col=mix(col,vec3(.62,.60,.52)*(uSunCol*.18*sv+uSkyAmb*.6),foam*.35);if(uCreek>.5){float w1=texture(tNoise,vW.xz*.42+vec2(uTime*.10,uTime*.03)).g*texture(tNoise,vW.xz*.93-vec2(uTime*.07,-uTime*.09)).r;float ww=smoothstep(.30,.46,w1)*(1.-smoothstep(.10,.34,depth))*smoothstep(.03,.12,depth);col=mix(col,vec3(.80,.80,.78)*(uSunCol*.20*sv+uSkyAmb*.75),ww*.6);}
  float a=smoothstep(.004,.16,depth);gl_FragColor=vec4(haze(col,vW),a);}`;function Yf(i){let t=new Ve,e=i.refl?new Le(4,4,{type:In,generateMipmaps:!1}):null,n=new Me,s=[],r=(g,_,x,m,M,E,T=0)=>{let I=ge({transparent:!0,vs:"varying vec3 vW;void main(){vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fs:f4,side:Ae,uniforms:{uDeep:{value:new O(...x)},uShal:{value:new O(...m)},tRefl:{value:e?e.texture:null},uReflM:{value:n},uUse:{value:0},uCalm:{value:M},uCreek:{value:T},uClear:{value:0}}});I.depthWrite=!0;let A=new jt(g,I);return A.renderOrder=6+E,A.userData.y=_,t.add(A),s.push(A),A},o=(g,_)=>{let x=[];g.forEach(M=>x.push(M[0],typeof _=="function"?_(M):_,M[1]));let m=new me;return m.setAttribute("position",new Lt(x,3)),m.computeBoundingSphere(),m},a=g=>{let _=g.map(x=>new gt(x[0],x[1]));return Bi.triangulateShape(_,[]).flatMap(x=>x.map(m=>g[m]))},l=(g,_)=>{let x=g.length,m=0;for(let E=0;E<x;E++){let T=g[E],I=g[(E+1)%x];m+=T[0]*I[1]-I[0]*T[1]}let M=m>0?1:-1;return g.map((E,T)=>{let I=g[(T+x-1)%x],A=g[(T+1)%x],R=qf(E[0]-I[0],E[1]-I[1]),C=qf(A[0]-E[0],A[1]-E[1]),P=(R[1]+C[1])*M,N=-(R[0]+C[0])*M,U=Math.hypot(P,N)||1;return[E[0]+P/U*_,E[1]+N/U*_]})},c=Dn+1500,d=r(o([[-900,Ht],[c,Ht],[c,qn],[-900,Ht],[c,qn],[-900,qn],[Xt,Ht],[-900,Ht],[-900,-300],[Xt,Ht],[-900,-300],[Xt,-300]],Nn),Nn,[.016,.046,.038],[.075,.105,.055],1,0),u=r(o(a(l(K.pool,.7).map(g=>[Math.min(g[0],-35.6+(g[1]-288)*.055),g[1]])),$e),$e,[.012,.15,.145],[.11,.33,.265],.55,1);u.material.uniforms.uClear.value=1;let f=F.up,p=[],b=null;for(let g=4;g<f.length;g++){let _=f[g],x=f[Math.min(f.length-1,g+2)],m=f[g-2],M=Math.hypot(x[0]-m[0],x[1]-m[1])||1,E=(x[0]-m[0])/M,T=(x[1]-m[1])/M,I=F.upW(_[2])/2+3.5,A=_[5],R=[_[0]-T*I,_[1]+E*I,A],C=[_[0]+T*I,_[1]-E*I,A];b&&p.push(b[0],b[1],R,R,b[1],C),b=[R,C]}let v=r(o(p,g=>g[2]),3,[.01,.07,.062],[.07,.19,.135],.62,2,1);K.ponds.forEach(g=>r(o(a(l(g,.6)),g.y),g.y,[.02,.05,.035],[.08,.11,.06],.4,3));let y=new tn;return{group:t,reflect:(g,_,x,m,M)=>{if(!e)return;let E=x.position,T=d,I=Nn;if(E.x>-335&&E.x<-28&&E.z>235&&E.z<420)T=u,I=$e;else if(E.x<-310){let U=110;for(let G=4;G<f.length;G+=3){let B=Math.hypot(f[G][0]-E.x,f[G][1]-E.z);B<U&&(U=B,T=v,I=f[G][5])}}if(E.y<I+.05)return;s.forEach(U=>{U.material.uniforms.uUse.value=U===T?1:0});let A=Math.max(64,m*i.refl|0),R=Math.max(64,M*i.refl|0);(e.width!==A||e.height!==R)&&e.setSize(A,R);let C=new O(0,0,-1).applyQuaternion(x.quaternion),P=new O(0,1,0).applyQuaternion(x.quaternion);y.position.set(E.x,2*I-E.y,E.z),y.up.set(P.x,-P.y,P.z);let N=new O(E.x+C.x,2*I-(E.y+C.y),E.z+C.z);y.lookAt(N),y.projectionMatrix.copy(x.projectionMatrix),y.projectionMatrixInverse.copy(x.projectionMatrixInverse),y.updateMatrixWorld(),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(y.projectionMatrix).multiply(y.matrixWorldInverse),y.layers.set(2),qt.uClipY.value=I-.05,g.setRenderTarget(e),g.setClearColor(0,1),g.clear(),g.render(_,y),qt.uClipY.value=-1e4},plain:()=>s.forEach(g=>{g.material.uniforms.uUse.value=0}),lake:d,pool:u,creek:v}}var qf=(i,t)=>{let e=Math.hypot(i,t)||1;return[i/e,t/e]};var re=0,bi=1,Fn=2,Pt=3,Js=4,$f=5,Zf=6,Kf=7,Jf={PLAIN:re,STONE:bi,WOOD:Fn,METAL:Pt,GLOW:Js,TIN:$f,ROCK:Zf,LAMP:Kf},Si=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[]}add(t,e,n=0){let s=this.p.length/3,r=t.attributes.position,o=t.attributes.normal;for(let a=0;a<r.count;a++)this.p.push(r.getX(a),r.getY(a),r.getZ(a)),this.n.push(o.getX(a),o.getY(a),o.getZ(a)),this.c.push(e[0],e[1],e[2],n);if(t.index)for(let a=0;a<t.index.count;a++)this.i.push(s+t.index.getX(a));else for(let a=0;a<r.count;a++)this.i.push(s+a);return this}box(t,e,n,s,r,o,a,l,c=0,h=0){let d=new ei(s,r,o);return h&&d.rotateX(h),c&&d.rotateY(c),d.translate(t,e,n),this.add(d,a,l)}cyl(t,e,n,s,r,o,a,l,c=10){return this.add(new cn(r,s,o,c).translate(t,e+o/2,n),a,l)}beam(t,e,n,s,r,o=5){let a=new O(...t),l=new O(...e),c=l.clone().sub(a),h=c.length(),d=new cn(n,n,h,o,1);return d.applyQuaternion(new Un().setFromUnitVectors(new O(0,1,0),c.normalize())),d.translate((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2),this.add(d,s,r)}quad(t,e,n,s,r,o){let a=new O(...t),l=new O(...e).sub(a).cross(new O(...s).sub(a)).normalize(),c=this.p.length/3;return[t,e,n,s].forEach(h=>{this.p.push(...h),this.n.push(l.x,l.y,l.z),this.c.push(...r,o)}),this.i.push(c,c+1,c+2,c,c+2,c+3),this}tri(t,e,n,s,r){let o=new O(...t),a=new O(...e).sub(o).cross(new O(...n).sub(o)).normalize(),l=this.p.length/3;return[t,e,n].forEach(c=>{this.p.push(...c),this.n.push(a.x,a.y,a.z),this.c.push(...s,r)}),this.i.push(l,l+1,l+2),this}geo(){let t=new me;return t.setAttribute("position",new Lt(this.p,3)),t.setAttribute("normal",new Lt(this.n,3)),t.setAttribute("aC",new Lt(this.c,4)),t.setIndex(this.i),t.computeBoundingSphere(),t}},jf="attribute vec4 aC;varying vec3 vW,vN,vL;varying vec4 vC;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=mat3(modelMatrix)*normal;vC=aC;vL=position;gl_Position=projectionMatrix*viewMatrix*w;}",wc=`varying vec3 vW,vN,vL;varying vec4 vC;
float block(vec2 p,out float id){p.y*=2.6;float r=floor(p.y);p.x=p.x*1.15+h12(vec2(r,3.))*3.;float c=floor(p.x+.35*sin(r*7.));id=h12(vec2(c,r));vec2 f=vec2(fract(p.x+.35*sin(r*7.)),fract(p.y));return smoothstep(0.,.05,f.x)*smoothstep(1.,.95,f.x)*smoothstep(0.,.10,f.y)*smoothstep(1.,.90,f.y);}
void main(){
#ifdef SHADOW
gl_FragColor=vec4(1.);
#else
if(vW.y<uClipY)discard;vec3 n=normalize(vN);float k=vC.a+.5;vec3 a=vC.rgb;vec3 an=abs(n);vec2 uv=an.y>.7?vW.xz:(an.x>an.z?vW.zy:vW.xy);float nz=texture(tNoise,uv*.23).g,nf=texture(tNoise,uv*1.1).r;float gloss=0.;vec3 em=vec3(0.);
if(k>7.){em=a*(.25+13.*uNight);a*=.5;}else if(k<1.){a*=.88+.22*nz;}else if(k<2.){float id,b=block(uv*1.7,id);a*=mix(.55,1.,b)*(.74+.42*id)*(.75+.45*nf);n=normalize(n+(nf-.5)*.35*(1.-an));}
else if(k<3.){float pl=fract(uv.x*4.);a*=(.70+.5*texture(tNoise,uv*vec2(3.,.25)).g)*smoothstep(0.,.06,pl);}else if(k<4.){gloss=.6;a*=.8+.3*nf;}else if(k<5.){em=a*mix(4.5,3.4,uNight);}
else if(k<6.){float r=fract(uv.x*2.2);a*=mix(.72,1.05,smoothstep(0.,.12,r)*smoothstep(.24,.12,r)+.4)*(.85+.25*nz);gloss=.28;}else{float ly=texture(tNoise,vec2((vW.x+vW.z)*.07,vW.y*.42+vW.x*.06)).g,nm=texture(tNoise,uv*2.7).b;a*=(.50+.86*nf)*(.8+.4*nz)*(.86+.28*ly)*(.86+.28*nm);a=mix(a,a*vec3(.55,.52,.48),smoothstep(.60,.78,texture(tNoise,uv*.31+.4).g)*.7);a=mix(a,vec3(.10,.13,.05),smoothstep(.55,.8,texture(tNoise,vW.xz*.4).r)*smoothstep(.5,1.,n.y)*.5);n=normalize(n+vec3(nf-.5,(ly-.5)*.6,nz-.5)*.9);}
vec3 I=normalize(vW-cameraPosition);float q,sv=liveShadow(vW+n*.04+uSun*.04,gl_FragCoord.xy,q);sv=mix(1.-(1.-bakedSun(vW+uSun*3.))*.75,sv,q);float occ=mix(.62,1.,sat((vW.y-hAt(vW.xz))/2.5))*mix(1.,skyOcc(vW),.5);
vec3 c=a*(uSunCol*max(dot(n,uSun),0.)*sv+ambient(n,occ))+em;vec3 H=normalize(uSun-I);c+=gloss*(uSunCol*pow(max(dot(n,H),0.),40.)*sv*.8+skyGrad(reflect(I,n))*.25*pow(1.-max(dot(-I,n),0.),2.));gl_FragColor=vec4(haze(c,vW),1.);
#endif
}`,Sc=()=>ge({vs:jf,fs:wc,side:Ae}),Gh=()=>ge({defs:`#define SHADOW
`,vs:jf,fs:wc,side:Ae}),Qf=()=>[Sc,Gh],Ks=[.44,.38,.28],Ko=[.4,.32,.22],p4=[.2,.22,.22],Oh=[.16,.095,.055],xn=[.23,.24,.25],t1=[.55,.53,.48],kh=[1,.56,.22];function Wh(i){let t=null;for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length],r=Math.hypot(s[0]-n[0],s[1]-n[1]);if(r<.5)continue;let o=[(s[0]-n[0])/r,(s[1]-n[1])/r],a=[-o[1],o[0]],l=1e9,c=-1e9,h=1e9,d=-1e9;i.forEach(f=>{let p=f[0]*o[0]+f[1]*o[1],b=f[0]*a[0]+f[1]*a[1];l=Math.min(l,p),c=Math.max(c,p),h=Math.min(h,b),d=Math.max(d,b)});let u=(c-l)*(d-h);(!t||u<t.A)&&(t={A:u,u:o,v:a,x0:l,x1:c,y0:h,y1:d})}if(t.x1-t.x0<t.y1-t.y0){let e=t;t={A:e.A,u:e.v,v:[-e.u[0],-e.u[1]],x0:e.y0,x1:e.y1,y0:-e.x1,y1:-e.x0}}return t}function m4(i,t,e){let n=Wh(t.p),s=(M,E,T)=>[n.u[0]*M+n.v[0]*E,T,n.u[1]*M+n.v[1]*E],r=1e9,o=-1e9;t.p.forEach(M=>{let E=F.h(M[0],M[1]);r=Math.min(r,E),o=Math.max(o,E)});let a=r-.6,l=Math.min(t.h,5.2)*(e?.72:1),c=o+l,h=n.x1-n.x0,d=n.y1-n.y0,u=e?Ks:[.42,.38,.33],f=[[n.x0,n.y0],[n.x1,n.y0],[n.x1,n.y1],[n.x0,n.y1]],p=e&&t.p.length>6?t.p:f.map(([M,E])=>{let T=s(M,E,0);return[T[0],T[2]]});for(let M=0;M<p.length;M++){let E=p[M],T=p[(M+1)%p.length];i.quad([E[0],a,E[1]],[T[0],a,T[1]],[T[0],c,T[1]],[E[0],c,E[1]],u,e?bi:re)}let b=e?.8:.4,v=Math.min(d*.3,3.4),y=Math.min(d*.5,h*.3),S=[s(n.x0-b,n.y0-b,c-.1),s(n.x1+b,n.y0-b,c-.1),s(n.x1+b,n.y1+b,c-.1),s(n.x0-b,n.y1+b,c-.1)],w=(n.y0+n.y1)/2,g=s(n.x0+y,w,c+v),_=s(n.x1-y,w,c+v),x=e?p4:[.2,.185,.17],m=e?$f:re;if(i.quad(S[0],S[1],_,g,x,m).quad(S[2],S[3],g,_,x,m).tri(S[1],S[2],_,x,m).tri(S[3],S[0],g,x,m),!!e){i.quad(S[0],S[1],S[2],S[3],[.24,.18,.12],Fn);for(let[M,E]of[[n.y0,-1],[n.y1,1]]){let T=Math.max(1,Math.floor(h/4.2));for(let I=0;I<T;I++){let A=Ct(n.x0,n.x1,(I+.5)/T),R=o+1.05,C=Math.min(1.35,l-1.7),P=.55,N=M+E*.04;if(C<.4)continue;i.quad(s(A-P,N,R),s(A+P,N,R),s(A+P,N,R+C),s(A-P,N,R+C),I%3?[.05,.07,.085]:[.55,.3,.11],I%3?Pt:Js);let U=M+E*.07;i.quad(s(A-P-.1,U,R-.14),s(A+P+.1,U,R-.14),s(A+P+.1,U,R),s(A-P-.1,U,R),t1,re)}}}}var Vh=i=>{let t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+Math.hypot(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]));return{L:t,len:t[t.length-1],at(e){e=mt(e,0,t[t.length-1]-.001);let n=1;for(;t[n]<e;)n++;let s=(e-t[n-1])/(t[n]-t[n-1]||1),r=i[n-1],o=i[n],a=Math.hypot(o[0]-r[0],o[1]-r[1])||1;return{x:Ct(r[0],o[0],s),z:Ct(r[1],o[1],s),dx:(o[0]-r[0])/a,dz:(o[1]-r[1])/a}}}};function g4(i,t,e,n){let s=t.p,r=e-1.5,o=e+t.h,a=t.c[0]*7.3%1,l=a>.5?[.4,.36,.3]:a>0?[.34,.33,.32]:a>-.5?[.42,.33,.25]:[.3,.32,.34],c=Math.max(1,Math.round(t.h/3.7));for(let h=0;h<s.length;h++){let d=s[h],u=s[(h+1)%s.length],f=Math.hypot(u[0]-d[0],u[1]-d[1]);if(f<.3||(i.quad([d[0],r,d[1]],[u[0],r,u[1]],[u[0],o,u[1]],[d[0],o,d[1]],l,re),f<3.5))continue;let p=-(u[1]-d[1])/f*.07*t.sg,b=(u[0]-d[0])/f*.07*t.sg;for(let v=0;v<c;v++){let y=e+(v+.32)*t.h/c,S=t.h/c*.48,w=n?1:Math.max(1,Math.round(f/5));for(let g=0;g<w;g++){let _=(g+.1)/w,x=(g+.9)/w,m=Math.abs(Math.sin((t.c[0]+h*7+v*3+g*5)*12.9))*97%1>.8,M=[.06,.085,.11],E=[Ct(d[0],u[0],_)+p,y,Ct(d[1],u[1],_)+b],T=[Ct(d[0],u[0],x)+p,y,Ct(d[1],u[1],x)+b];i.quad(E,T,[T[0],y+S,T[2]],[E[0],y+S,E[2]],m?[.42,.25,.1]:M,m?Js:Pt)}}}Bi.triangulateShape(s.map(h=>new gt(h[0],h[1])),[]).forEach(h=>i.tri(...h.map(d=>[s[d][0],o,s[d][1]]),[.36,.35,.33],re))}var x4=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return t/2},oi=Vh(K.mini[0]);function v4(i,t){let e=t.p,n=1e9,s=-1e9;e.forEach(a=>{let l=F.h(a[0],a[1]);n=Math.min(n,l),s=Math.max(s,l)});let r=s+3.5,o=t.sg;for(let a=0;a<e.length;a++){let l=e[a],c=e[(a+1)%e.length],h=Math.hypot(c[0]-l[0],c[1]-l[1]);if(h<.2)continue;i.quad([l[0],n-.6,l[1]],[c[0],n-.6,c[1]],[c[0],r,c[1]],[l[0],r,l[1]],[.5,.44,.33],bi);let d=-(c[1]-l[1])/h*o,u=(c[0]-l[0])/h*o,f=.7,p=[l[0]+d*f,l[1]+u*f],b=[c[0]+d*f,c[1]+u*f];i.quad([p[0],r-.05,p[1]],[b[0],r-.05,b[1]],[b[0],r+.32,b[1]],[p[0],r+.32,p[1]],[.33,.3,.25],re).quad([l[0],r-.05,l[1]],[c[0],r-.05,c[1]],[b[0],r-.05,b[1]],[p[0],r-.05,p[1]],[.24,.18,.12],Fn).quad([l[0],r+.32,l[1]],[c[0],r+.32,c[1]],[b[0],r+.32,b[1]],[p[0],r+.32,p[1]],[.36,.35,.33],re);let v=Math.floor(h/4.5);for(let y=0;y<v;y++){let S=(y+.32)/v,w=(y+.68)/v,g=s+1.5;i.quad([Ct(l[0],c[0],S)+d*.05,g,Ct(l[1],c[1],S)+u*.05],[Ct(l[0],c[0],w)+d*.05,g,Ct(l[1],c[1],w)+u*.05],[Ct(l[0],c[0],w)+d*.05,g+1.1,Ct(l[1],c[1],w)+u*.05],[Ct(l[0],c[0],S)+d*.05,g+1.1,Ct(l[1],c[1],S)+u*.05],[.05,.07,.085],Pt)}}Bi.triangulateShape(e.map(a=>new gt(a[0],a[1])),[]).forEach(a=>i.tri(...a.map(l=>[e[l][0],r+.32,e[l][1]]),[.36,.35,.33],re))}function y4(i,t,e,n,s,r,o,a){let l=-Math.atan2(r,s),c=(v,y,S)=>[t+s*v+o*y,n+S,e+r*v+a*y],h=(v,y,S,w,g,_,x,m)=>{let M=c(v,y,S);i.box(M[0],M[1],M[2],w,g,_,x,m,l)};h(0,0,1.25,5.2,2.7,2.6,[.5,.53,.56],re),h(-1.3,1.31,1.65,1.9,.95,.06,[.05,.07,.09],Pt),h(.55,1.31,1.65,1.2,.95,.06,[.4,.24,.12],Js),h(1.9,1.31,1.55,.85,1.2,.06,[.05,.07,.09],Pt),h(-.4,1.5,1.08,4,.08,.5,[.16,.24,.36],re);for(let v of[-2.3,-.4,1.5,2.4])h(v,1.55,.55,.1,1.1,.1,[.16,.24,.36],re);let d=c(-3.3,2.1,3.15),u=c(3.3,2.1,3.15),f=c(3.3,-1.7,2.6),p=c(-3.3,-1.7,2.6),b=v=>[v[0],v[1]+.16,v[2]];i.quad(b(d),b(u),b(f),b(p),[.3,.31,.32],re).quad(d,u,f,p,[.22,.23,.24],Fn).quad(d,u,b(u),b(d),[.25,.27,.3],re).quad(u,f,b(f),b(u),[.25,.27,.3],re).quad(d,p,b(p),b(d),[.25,.27,.3],re),h(-.5,1.95,3.68,3.4,.72,.08,[.03,.13,.5],re),h(-1.75,1.97,3.68,.9,.7,.08,[.6,.03,.22],re)}function _4(i,t,e){let n=Wh(t.p),s=n.u,r=n.v,o=n.x0,a=n.x1,l=n.y0,c=n.y1;r[1]>0&&(r=[-r[0],-r[1]],[l,c]=[-c,-l]);let h=(_,x)=>[s[0]*_+r[0]*x,s[1]*_+r[1]*x],d=(o+a)/2,u=-Math.atan2(s[1],s[0]),f=h(d,c+4),p=F.h(...f)+.55,b=Math.max(22,a-o),v=[.035,.037,.04],y=[.42,.43,.44],S=(_,x,m,M,E,T,I,A)=>{let R=h(_,x);i.box(R[0],p+m,R[1],M,E,T,I,A,u)};S(d,(l+c)/2,1.7,b,4.4,c-l,v,re),S(d,(l+c)/2,3.95,b+.8,.16,c-l+.8,[.33,.33,.33],re),S(d,c+3.7,-.45,17,.9,7.6,[.4,.36,.3],bi),S(d,c+3.6,.02,14,.06,6.6,[.2,.2,.2],re);for(let _=0;_<8;_++)S(d-5.9+_*1.69,c+.32,2,1.6,4.1,.12,_%2?[.03,.2,.27]:[.05,.3,.36],re);for(let _ of[-1,1])S(d+_*(b/2+.6),c+1.4,1.3,1.1,3.4,2.6,[.4,.5,.2],re);let w=(_,x,m)=>{let M=h(_,x);return[M[0],p+m,M[1]]},g=8.4;for(let _ of[-1,1]){let x=d+_*11.5;for(let[M,E]of[[-.25,5.6],[.25,5.6],[0,6.1]])i.beam(w(x+M,c+E,-1),w(x+M,c+E,g+1.6),.06,v,Pt,4);let m=h(x,c+5.8);e(m[0],m[1],.6)}for(let[_,x]of[[5.6,g],[6.1,g],[5.85,g-.5],[1.2,g-1],[1.6,g-1]])i.beam(w(d-11.6,c+_,x),w(d+11.6,c+_,x),.05,y,Pt,4);for(let _=0;_<24;_++){let x=d-11.5+_*.96;i.beam(w(x,c+5.85,g-.5),w(x+.48,c+5.6,g),.02,y,Pt,3).beam(w(x+.48,c+6.1,g),w(x+.96,c+5.85,g-.5),.02,y,Pt,3),_%3===1&&i.box(...w(x,c+5.9,g+.28),.28,.34,.4,v,Pt,u)}for(let _=0;_<=34;_++){let x=d-11+_*.647;i.beam(w(x,c+8.2,-.7),w(x,c+8.2,.75),.018,[.3,.31,.32],Pt,3)}i.beam(w(d-11,c+8.2,.68),w(d+11,c+8.2,.68),.022,[.3,.31,.32],Pt,3);for(let _=o+2;_<a;_+=4)for(let x=l+2;x<c;x+=4)e(...h(_,x),2.4);for(let _=-8;_<=8;_+=3)e(...h(d+_,c+5),2.2)}function M4(i,t){let e=K.pool,n=[.6,.6,.57],s=(r,o)=>{let a=null,l=1e9;for(let d=0;d<e.length;d++){let u=e[d],f=e[(d+1)%e.length],p=(f[0]-u[0])**2+(f[1]-u[1])**2||1,b=mt(((r-u[0])*(f[0]-u[0])+(o-u[1])*(f[1]-u[1]))/p,0,1),v=Ct(u[0],f[0],b),y=Ct(u[1],f[1],b),S=Math.hypot(v-r,y-o);if(S<l){l=S;let w=Math.sqrt(p);a=[v,y,(f[0]-u[0])/w,(f[1]-u[1])/w]}}let c=-a[3],h=a[2];return Re(e,a[0]+c*1.2,a[1]+h*1.2)&&(c=-c,h=-h),[a[0],a[1],c,h,a[2],a[3]]};for(let[r,o]of[[-230,303],[-150,292],[-86,280],[-120,343],[-62,333]]){let[a,l,c,h]=s(r,o),d=a+c*1.1,u=l+h*1.1,f=Math.max($e+.25,F.h(d,u)),p=-Math.atan2(c,-h);for(let[b,v]of[[-.42,-.42],[.42,-.42],[.42,.42],[-.42,.42]])i.beam([d+b,f-.3,u+v],[d+b*.85,f+2,u+v*.85],.035,n,Pt,5);for(let b of[.45,.9,1.35])for(let v of[-.4,.4])i.box(d+v,f+b,u,.04,.04,.8,n,Pt).box(d,f+b,u+v,.8,.04,.04,n,Pt);i.box(d,f+1.95,u,.85,.07,.85,n,re).box(d+c*.38,f+2.35,u+h*.38,.8,.7,.07,n,re,p),i.cyl(d+c*.45,f+1.9,u+h*.45,.025,.025,1.75,n,Pt,5),i.add(new Hs(1.15,.42,8).translate(d+c*.2,f+3.75,u+h*.2),[.68,.66,.6],re),t(d,u,.75)}for(let[r,o]of[[-260,308],[-190,299],[-118,286],[-60,276],[-90,338],[-48,330],[-300,312]]){let[a,l,c,h,d,u]=s(r,o),f=$e;for(let p of[-.3,.3]){let b=[a+d*p-c*.25,f-.5,l+u*p-h*.25],v=[b[0],f+1.15,b[2]],y=[a+d*p+c*.75,f+1.15,l+u*p+h*.75],S=[y[0],f+.1,y[2]];i.beam(b,v,.025,xn,Pt).beam(v,y,.025,xn,Pt).beam(y,S,.025,xn,Pt)}}{let[r,o,a,l]=s(-171,344),c=Math.max($e+.3,F.h(r+a*2,o+l*2)),h=-Math.atan2(l,a),d=p=>[r+a*p,o+l*p];for(let p of[.6,2.6])for(let b of[-.45,.45]){let v=d(p);i.beam([v[0]-l*b,c-.4,v[1]+a*b],[v[0]-l*b,c+1.75,v[1]+a*b],.035,xn,Pt),i.beam([v[0]-l*b,c+1,v[1]+a*b],[v[0]-l*b,c+1.75,v[1]+a*b],.03,xn,Pt)}let u=d(.3);i.box(u[0],c+.98,u[1],4.8,.07,.5,[.55,.6,.62],re,h);let f=d(1.6);for(let p of[-.45,.45])i.box(f[0]-l*p,c+1.75,f[1]+a*p,2,.05,.05,xn,Pt,h);t(...d(1.6),1.1)}}var Bh=(i,t,e,n)=>Math.hypot(i.c[0]-t,i.c[1]-e)<n;function e1(i){let t=new Ve,e=new Si,n=Ce(41),s=[],r=(g,_,x)=>s.push([g,_,x]),o=null,a=new Set(F.nearBldg),l=new Map,c=g=>{let _=Math.floor(g.c[0]/420)+","+Math.floor(g.c[1]/420);return l.has(_)||l.set(_,new Si),l.get(_)};K.bldg.forEach(g=>{let _=a.has(g),x=x4(g.p),m=F.nearD(g.c[0],g.c[1]);if(g.sg=x>0?-1:1,!_&&m>(i.name==="low"?420:900)&&g.h<12)return;let M=1e9;g.p.forEach(I=>{M=Math.min(M,F.h(I[0],I[1]))});let E=_&&m<14?e:c(g),T=b4(g);T&&g.h>7&&(g.h=7),g.h>8.5||Math.abs(x)>900&&!T?g4(E,g,M,!_):_&&g.c[0]>684&&g.c[0]<712&&g.c[1]<-20&&g.p.length>6?E4(e,g.c):T&&Bh(g,...ve.depot,14)&&Math.abs(x)<160?o=g:T&&Bh(g,-224,302,26)?v4(E,g):T&&Bh(g,ve.theater[0],ve.theater[1],22)&&Math.abs(x)>150?_4(E,g,r):m4(E,g,_&&T)});{let[g,_]=ve.tower,x=F.h(g,_),m=47,M=5.2,E=.62,T=[.27,.28,.28],I=(A,R)=>{let C=A/3*6.2832+.3;return[g+Math.cos(C)*E,x+R,_+Math.sin(C)*E]};e.cyl(g,x-.4,_,.75,.7,.7,Ks,bi,12).cyl(g,x,_,.22,.2,M,T,Pt,9);for(let A=0;A<3;A++)e.beam([g,x+M-1.1,_],I(A,M+.3),.05,T,Pt).beam(I(A,M+.3),I(A,m),.055,T,Pt);for(let A=M+.3,R=0;A<m-1;A+=1.55,R++)for(let C=0;C<3;C++)e.beam(I(C,A),I(C+1,A),.022,T,Pt,3),R%2?e.beam(I(C,A),I(C+1,A+1.55),.022,T,Pt,3):e.beam(I(C+1,A),I(C,A+1.55),.022,T,Pt,3);for(let[A,R]of[[M+1.2,1.25],[M+2.3,1.25]])for(let C=0;C<10;C++){let P=C/10*6.2832,N=(C+1)/10*6.2832;e.beam([g+Math.cos(P)*R,x+A,_+Math.sin(P)*R],[g+Math.cos(N)*R,x+A,_+Math.sin(N)*R],.03,T,Pt,3),A<M+2&&e.beam([g+Math.cos(P)*R,x+A,_+Math.sin(P)*R],[g+Math.cos(P)*R,x+A+1.1,_+Math.sin(P)*R],.022,T,Pt,3)}e.cyl(g,x+M+1.12,_,1.25,1.25,.06,T,Pt,10);for(let A=0;A<6;A++){let R=A/6*6.2832,C=(A+1)/6*6.2832,P=g+Math.cos(R)*1.9,N=_+Math.sin(R)*1.9;e.beam([g,x+m-.6,_],[P,x+m+.3,N],.045,T,Pt,4).beam([P,x+m+.3,N],[g+Math.cos(C)*1.9,x+m+.3,_+Math.sin(C)*1.9],.04,T,Pt,4).cyl(P,x+m-.55,N,.4,.12,.5,T,Pt,8).cyl(P,x+m-.66,N,.3,.34,.2,[.95,.97,1],Kf,8)}for(let A=0;A<3;A++){let R=A/3*6.2832+.3,C=27,P=g+Math.cos(R)*C,N=_+Math.sin(R)*C,U=F.h(P,N);for(let G of[16,31,m-2])e.beam([P,U,N],I(A,G),.012,T,Pt,3);e.box(P,U+.2,N,.5,.6,.5,Ks,bi),r(P,N,.4)}r(g,_,1)}Hh(e,-183,281,1.9,Ce(12)),Hh(e,-183+1.6,281+.9,.9,Ce(31)),r(-183,281,1.9),K.rock.slice(0,9).forEach(g=>{if(!Re(g,...ve.rocks))return;let _=[Math.min(...g.map(x=>x[0])),Math.min(...g.map(x=>x[1])),Math.max(...g.map(x=>x[0])),Math.max(...g.map(x=>x[1]))];for(let x=0,m=0;x<400&&m<34;x++){let M=Ct(_[0],_[2],n()),E=Ct(_[1],_[3],n());if(!Re(g,M,E))continue;m++;let T=m<6?2.6+n()*1.5:m<16?1.4+n()*.9:.5+n()*.7;Hh(e,M,E,T,n),T>.7&&r(M,E,T*1.02)}});let h=[.17,.1,.075];K.mini.forEach(g=>{let _=Vh(g);for(let x=0;x<_.len;x+=.95){let m=_.at(x);i.name==="low"&&(x/.95|0)%2||e.box(m.x,F.h(m.x,m.z)+.05,m.z,.16,.1,1.35,Oh,Fn,-Math.atan2(m.dz,m.dx))}for(let x=0;x<_.len;x+=3){let m=_.at(x),M=_.at(Math.min(_.len,x+3));for(let E of[-.36,.36])e.beam([m.x-m.dz*E,F.h(m.x,m.z)+.15,m.z+m.dx*E],[M.x-M.dz*E,F.h(M.x,M.z)+.15,M.z+M.dx*E],.028,h,Pt,4)}});{let[g,_]=ve.depot,x=0,m=1e9;for(let B=0;B<oi.len;B+=2){let W=oi.at(B),J=Math.hypot(W.x-g,W.z-_);J<m&&(m=J,x=B)}let M=oi.at(x),E=-Math.atan2(M.dz,M.dx),T=-M.dz,I=M.dx,A=(g-M.x)*T+(_-M.z)*I>0?1:-1,R=M.x+T*A*3.1,C=M.z+I*A*3.1,P=F.h(R,C),N=R+T*A*3,U=C+I*A*3;o&&([N,U]=o.c);let G=(N-M.x)*T+(U-M.z)*I>0?-1:1;y4(e,N,U,F.h(N,U),M.dx,M.dz,T*G,I*G);for(let B of[-1.6,1.6])r(N+M.dx*B,U+M.dz*B,1.8);e.box(R,P-.38,C,11,1,3.6,[.4,.39,.36],re,E);for(let B of[-7.5,7.5])e.box(R+M.dx*B,P+.35,C+M.dz*B,1.5,.75,.7,Ks,bi,E),r(R+M.dx*B,C+M.dz*B,.9);F.depot=[R,C,x]}K.bridges.forEach(g=>{let _=g.p,x=g.c===Xn,m=g.c<0;if(F.nearD(_[0][0],_[0][1])>700)return;let M=Vh(_),E=x?P=>Ct(g.ya,g.yb,P/M.len)+.35+Math.sin(Math.PI*P/M.len)*.8:g.y,T=m?2.4:5,I=g.w+(m?.5:2.2),A=[.4,.375,.325],R=e,C=0;for(let P=0;P<M.len;P+=T){let N=Math.min(M.len,P+T),U=M.at(P),G=M.at(N),B=E(P),W=E(N),J=(B+W)/2,et=G.x-U.x,Tt=G.z-U.z,Y=Math.hypot(et,Tt)+.12,st=-Math.atan2(Tt,et),ht=(U.x+G.x)/2,Rt=(U.z+G.z)/2,dt=-Tt/Y,Vt=et/Y;if(m){R.box(ht,J-.1,Rt,Y,.16,I,[.3,.21,.13],Fn,st).box(ht,J-.42,Rt,Y,.42,I*.5,xn,Pt,st);for(let le of[-1,1]){let It=ht+dt*le*I/2,Ot=Rt+Vt*le*I/2;R.box(It,J+1.05,Ot,Y,.07,.07,Oh,Fn,st).box(It,J+.62,Ot,Y,.04,.04,xn,Pt,st).box(It,J+.28,Ot,Y,.04,.04,xn,Pt,st).box(It,J+.5,Ot,.09,1.1,.09,Oh,Fn,st)}}else{R.box(ht,J-.55,Rt,Y,1.05,I,A,re,st).box(ht,J+0,Rt,Y,.06,g.w,[.11,.11,.11],re,st);for(let le of[-1,1]){let It=ht+dt*le*I/2,Ot=Rt+Vt*le*I/2;R.box(It,J+.42,Ot,Y,.95,.3,A,re,st),x||R.box(It,J+1.02,Ot,Y,.1,.16,xn,Pt,st)}}if(P-C>=(m?12:22)&&P<M.len-6){C=P;let le=F.h(ht,Rt);if(J-le>1.6)for(let It of m?[0]:[-.3,.3])R.box(ht+dt*I*It,(J+le)/2-1.2,Rt+Vt*I*It,m?.5:1.3,J-le+1.4,m?I*.7:2,A,re,st)}}}),K.dams.forEach(g=>{let _=g[0],x=g[g.length-1],m=(_[0]+x[0])/2,M=(_[1]+x[1])/2,E=Math.hypot(x[0]-_[0],x[1]-_[1]),T=-Math.atan2(x[1]-_[1],x[0]-_[0]),I=Math.max(F.level(m-4,M),F.level(m+4,M));e.box(m,I-1.15,M,E+2.5,2.7,1.5,[.42,.4,.34],bi,T)});{let g=K.pool;for(let _=0;_<g.length;_++){let x=g[_],m=g[(_+1)%g.length];if(x[0]>-45&&m[0]>-45)continue;let M=Math.hypot(m[0]-x[0],m[1]-x[1]),E=Math.ceil(M/9);for(let T=0;T<E;T++){let I=Ct(x[0],m[0],(T+.5)/E),A=Ct(x[1],m[1],(T+.5)/E),R=-(m[1]-x[1])/M,C=(m[0]-x[0])/M;Re(g,I+R,A+C)&&(R=-R,C=-C),e.box(I+R*.8,$e-.28,A+C*.8,M/E+.5,1,2.9,[.52,.5,.45],re,-Math.atan2(m[1]-x[1],m[0]-x[0]))}}}M4(e,r),K.bench.forEach(([g,_])=>{if(F.nearD(g,_)>3||F.waterD(g,_)>-.5)return;let x=F.gh(g,_),m=S4(g,_);e.box(g,x+.46,_,1.6,.07,.44,Ko,Fn,m).box(g-Math.sin(m)*.24,x+.76,_-Math.cos(m)*.24,1.6,.42,.06,Ko,Fn,m,-.18);for(let M of[-1,1])e.box(g+Math.cos(m)*M*.6,x+.23,_-Math.sin(m)*M*.6,.07,.46,.42,xn,Pt,m);r(g,_,.8)}),K.lamp.forEach(([g,_])=>{if(F.nearD(g,_)>40)return;let x=F.h(g,_);e.cyl(g,x-.2,_,.09,.06,4.4,xn,Pt,7).cyl(g,x+4.15,_,.1,.2,.42,kh,Js,8).cyl(g,x+4.57,_,.24,.05,.14,xn,Pt,8),r(g,_,.25)}),K.fount.forEach(([g,_])=>{if(F.nearD(g,_)>3)return;let x=F.h(g,_);e.cyl(g,x-.1,_,.2,.16,1,Ks,bi,9).cyl(g,x+.88,_,.24,.27,.1,xn,Pt,12),r(g,_,.4)}),K.sand.forEach(g=>{let _=Wh(g),x=_.x1-_.x0,m=Math.max(1,Math.round(x/12));for(let M=0;M<m;M++){let E=_.x0+x*(M+.5)/m,T=(_.y0+_.y1)/2,I=N=>[_.u[0]*(E+N)+_.v[0]*T,_.u[1]*(E+N)+_.v[1]*T],A=I(-4.4),R=I(4.4),C=F.h(...A),P=F.h(...R);e.cyl(A[0],C,A[1],.06,.06,2.5,xn,Pt,6).cyl(R[0],P,R[1],.06,.06,2.5,xn,Pt,6);for(let N of[1.5,1.75,2,2.25,2.43])e.beam([A[0],C+N,A[1]],[R[0],P+N,R[1]],N>2.4?.035:.01,N>2.4?t1:[.12,.12,.12],re,4);r(...A,.3),r(...R,.3)}}),K.play.slice(0,1).concat(K.play.filter(g=>g[0][0]>-90&&g[0][0]<0)).forEach(g=>{let _=0,x=0;g.forEach(M=>{_+=M[0]/g.length,x+=M[1]/g.length});let m=F.h(_,x);for(let[M,E,T,I]of[[-4,-3,1.6,[.55,.1,.05]],[3,-1,2.1,[.06,.24,.42]],[0,5,1.3,[.55,.36,.05]]]){for(let[A,R]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.cyl(_+M+A,m,x+E+R,.07,.07,T+1.7,I,Pt,6);e.box(_+M,m+T,x+E,2.2,.1,2.2,Ko,Fn).add(new Hs(1.9,1.1,4).rotateY(.785).translate(_+M,m+T+2.2,x+E),I,Pt),e.box(_+M+2.3,m+T*.5,x+E,T*2,.08,.7,[.6,.46,.06],Pt,0),r(_+M,x+E,1.7)}});let d=0;for(let g=0;g<1500&&d<20;g++){let _=-640+n()*1300,x=-240+n()*520;if(!F.canWalk(_,x)||F.maskAt(_,x,0)>40||F.maskAt(_,x,1)>20||F.waterD(_,x)>-6||F.maskAt(_,x,2)<40||!((F.trees||[]).some(T=>Math.hypot(T.x-_,T.z-x)<7)&&!(F.trees||[]).some(T=>Math.hypot(T.x-_,T.z-x)<2.6)))continue;d++;let M=F.h(_,x),E=n()*3.14;e.box(_,M+.76,x,1.9,.06,.78,Ko,Fn,E);for(let T of[-1,1])e.box(_+Math.sin(E)*T*.66,M+.45,x+Math.cos(E)*T*.66,1.9,.05,.28,Ko,Fn,E),e.box(_+Math.cos(E)*T*.6,M+.38,x-Math.sin(E)*T*.6,.09,.76,1.3,xn,Pt,E);r(_,x,1.25)}let u=(g,_)=>{let x=new jt(g.geo(),Sc());return x.layers.enable(2),_&&(x.layers.enable(1),x.userData.depth=Gh()),x.matrixAutoUpdate=!1,t.add(x),x};u(e,!0),l.forEach(g=>u(g,!1));let f=w4(i,n,s);t.add(f.group);let p=[];{let g=[.02,.1,.46],_=[.6,.02,.13],x=[.03,.32,.4],m=[.62,.62,.6],M=[.03,.03,.035],E=[.06,.09,.11];for(let T=0;T<4;T++){let I=new Si,A=1.16;if(T===0){I.box(0,.6,0,4.4,.34,A,g,Pt).box(-.55,1.12,0,2.7,.75,A*.82,g,Pt).box(-.55,1,0,2.72,.26,A*.84,_,Pt).box(-1.2,1,0,1.2,.262,A*.842,x,Pt).box(1.42,1,0,.85,.5,A*.8,g,Pt).box(.62,1.42,0,1,1.5,A,g,Pt).box(.62,1.78,0,.72,.46,A+.02,E,Pt).box(.62,1.78,0,1.02,.42,A*.8,E,Pt).box(.62,2.2,0,1.12,.07,A+.06,g,Pt).box(2.16,.42,0,.1,.55,A,g,Pt);for(let C of[-.22,.22])I.cyl(1.14,2.02,C,.07,.07,.1,kh,Js,8);for(let C of[-.34,.34])I.cyl(1.855,1.02,C,.06,.06,.05,kh,Js,8);for(let C of[-.5,.5])I.beam([2.1,.7,C],[2.1,1.35,C],.022,m,Pt).beam([2.1,1.35,C],[2.1,1.35,C*.3],.022,m,Pt).beam([1.2,.75,C*1.1],[1.2,1.5,C*1.1],.02,m,Pt)}else{I.box(0,.46,0,3.7,.14,A,M,Pt);for(let C of[-A/2,A/2])I.box(0,.84,C,3.6,.56,.05,T===1?_:[.52,.03,.03],Pt);for(let C of[-1.78,1.78])I.box(C,.84,0,.05,.56,A,_,Pt);for(let C of[-1.2,-.35,.5,1.35])I.box(C,.74,0,.4,.08,A*.9,[.36,.02,.05],Pt).box(C-.22,1.02,0,.06,.52,A*.9,[.36,.02,.05],Pt)}for(let C of[-1.45,-.95,.95,1.45])for(let P of[-.36,.36])I.add(new cn(.18,.18,.08,12).rotateX(Math.PI/2).translate(C,.3,P),M,Pt);I.box(0,.32,0,3,.14,.5,M,Pt);let R=new jt(I.geo(),Sc());R.layers.enable(1),R.layers.enable(2),R.userData.depth=Gh(),R.frustumCulled=!1,t.add(R),p.push(R)}}let b=[],v=[[.62,.05,.04],[.05,.22,.5],[.7,.4,.03],[.12,.36,.16],[.45,.08,.32]];for(let g=0;g<5;g++){let _=new Si,x=v[g],m=v[(g+2)%5];_.tri([0,1.7,0],[-1.15,.4,0],[0,.4,.16],x,re).tri([0,1.7,0],[0,.4,.16],[1.15,.4,0],m,re).tri([-1.15,.4,0],[0,-1.8,0],[0,.4,.16],m,re).tri([1.15,.4,0],[0,.4,.16],[0,-1.8,0],x,re);for(let R=0;R<9;R++)_.tri([Math.sin(R)*.25,-1.8-R*.62,0],[Math.sin(R+1)*.25-.13,-2.35-R*.62,0],[Math.sin(R+1)*.25+.13,-2.35-R*.62,0],R%2?x:m,re);let M=new jt(_.geo(),Sc());M.layers.enable(2),M.frustumCulled=!1,t.add(M);let E=ve.lawn[0]-100+g*62+n()*20,T=ve.lawn[1]+40-n()*60,I=new me;I.setAttribute("position",new fn(new Float32Array(6),3));let A=new Pr(I,new Cr({color:7829367,transparent:!0,opacity:.35}));A.frustumCulled=!1,t.add(A),b.push({e:M,line:A,hx:E,hz:T,hy:F.h(E,T)+1.3,H:26+n()*26,D:30+n()*20,ph:n()*9})}let y=F.trainRun={u:F.depot?mt(F.depot[2]+12,12,oi.len-12):12,dir:1,fast:0,v:2.6},S=0,w=g=>{let _=mt(g-S,0,.1);S=g,y.v+=((y.fast?6.2:2.6)-y.v)*Math.min(1,_*.8),y.u+=y.dir*y.v*_,y.u>oi.len-13?(y.u=oi.len-13,y.dir=-1):y.u<13&&(y.u=13,y.dir=1);let x=y.u,m=y.dir<0;p.forEach((M,E)=>{let T=oi.at(x+(m?1:-1)*(E&&E*3.95+.35)),I=oi.at(x+(m?1:-1)*(E&&E*3.95+.35)+(m?-1.2:1.2));M.position.set(T.x,F.h(T.x,T.z)+.06,T.z);let A=I.x-T.x,R=I.z-T.z;M.rotation.set(0,-Math.atan2(R,A),Math.atan2(F.h(I.x,I.z)-F.h(T.x,T.z),Math.hypot(A,R)||1),"YXZ")}),F.train=p[0].position,F.trainCar=p[1],F.depot===void 0&&(F.depot=null),b.forEach(M=>{let E=Math.sin(g*.35+M.ph)*.25,T=M.hx+M.D*Math.cos(E),I=M.hz-M.D*.28+M.D*Math.sin(E),A=M.hy+M.H+Math.sin(g*.8+M.ph)*1.8;M.e.position.set(T,A,I),M.e.rotation.set(-.55,1.2+E,Math.sin(g*1.3+M.ph)*.16,"YXZ"),M.e.scale.setScalar(1.25);let R=M.line.geometry.attributes.position;R.setXYZ(0,M.hx,M.hy,M.hz),R.setXYZ(1,T,A,I),R.needsUpdate=!0})};return w(0),{group:t,update:w,solids:s,kites:b,boulders:f,kitesUp(g){b.forEach(_=>{_.e.visible=_.line.visible=g})}}}var b4=i=>i.c[1]<470&&i.c[0]>-700;function S4(i,t){let e=1e9,n=0;for(let s of K.paths)if(!(i<s.b[0]-12||i>s.b[2]+12||t<s.b[1]-12||t>s.b[3]+12))for(let[r,o]of s.p){let a=Math.hypot(r-i,o-t);a<e&&(e=a,n=Math.atan2(r-i,o-t))}return n}function w4(i,t,e){let n=[],s=(f,p,b,v,y)=>{let S=b>.62;n.push([f,F.h(f,p)+b*v*(.45-y),p,b,t()*6.283,v,t()]),S&&e.push([f,p,b*1.02])},r=F.up;for(let f=6;f<r.length;f++){let[p,b,v,y,S]=r[f],w=F.upW(v)/2,g=t()<.5?2:3;for(let _=0;_<g;_++){let x=t()<.5?-1:1,m=w+(t()-.32)*6.5,M=p-S*x*m+y*t()*3,E=b+y*x*m+S*t()*3;if(F.maskAt(M,E,0)>90||F.deckAt(M,E))continue;let T=t();s(M,E,T<.12?1.1+t()*1.1:.22+t()*.55,T>.82?.34:.62+t()*.3,t()*.25)}t()<.1&&s(p+(t()-.5)*w,b+(t()-.5)*w,.5+t()*.7,.5,.1)}let o=[0,1].map(f=>{let p=new Lr(1,2);p.userData.R=1,i1(p,f*13+3,11);let b=p.attributes.position;for(let v=0;v<b.count;v++){let y=b.getX(v),S=b.getY(v),w=b.getZ(v),g=1+.1*Math.sin(y*2.7+f*9)*Math.cos(w*3.1+f*4)+.03*Math.sin(S*6+y*4+f);y*=g,w*=g,S=Math.sign(S)*Math.pow(Math.abs(S),.72)*g,b.setXYZ(v,y*1.12,S,w*.92)}return n1(p),p}),a=new Ve,l=i.name==="low"?130:i.name==="mid"?260:420,c=o.map(f=>{let p=new qe;p.setAttribute("position",f.attributes.position),p.setAttribute("normal",f.attributes.normal),f.index&&p.setIndex(f.index);for(let y of["iA","iB"])p.setAttribute(y,new Te(new Float32Array(l*4),4).setUsage(Ln));p.instanceCount=0;let b="attribute vec4 iA,iB;varying vec3 vW,vN;varying vec4 vC;void main(){float c=cos(iB.x),s=sin(iB.x);mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c);vec3 S=vec3(iA.w,iA.w*iB.y,iA.w);vW=iA.xyz+R*(position*S);vN=normalize(R*(normal/S));float t=iB.z;vC=vec4(mix(vec3(.58,.49,.36),vec3(.76,.67,.51),t),6.);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",v=new jt(p,ge({vs:b,fs:wc}));return v.userData.depth=ge({defs:`#define SHADOW
`,vs:b,fs:wc}),v.frustumCulled=!1,v.layers.enable(1),v.layers.enable(2),a.add(v),p}),h=1e9,d=1e9;return{group:a,near:(f,p,b)=>{if(!b&&Math.hypot(f-h,p-d)<6)return;h=f,d=p;let v=[];for(let S of n){let w=Math.hypot(S[0]-f,S[2]-p);w<190&&v.push([w-S[3]*14,S])}v.sort((S,w)=>S[0]-w[0]);let y=[0,0];for(let[,S]of v){let w=S[6]<.5?0:1;if(y[w]>=l)continue;let g=c[w].attributes.iA.array,_=c[w].attributes.iB.array,x=y[w]++*4;g[x]=S[0],g[x+1]=S[1],g[x+2]=S[2],g[x+3]=S[3],_[x]=S[4],_[x+1]=S[5],_[x+2]=S[6]*7%1}c.forEach((S,w)=>{S.instanceCount=y[w],S.attributes.iA.needsUpdate=S.attributes.iB.needsUpdate=!0})}}}function n1(i,t=.25){let e=i.attributes.position,n=new Map,s=o=>`${e.getX(o).toFixed(3)},${e.getY(o).toFixed(3)},${e.getZ(o).toFixed(3)}`;i.computeVertexNormals();let r=i.attributes.normal;for(let o=0;o<e.count;o++){let a=s(o),l=n.get(a)||n.set(a,[0,0,0]).get(a);l[0]+=r.getX(o),l[1]+=r.getY(o),l[2]+=r.getZ(o)}for(let o=0;o<e.count;o++){let a=n.get(s(o)),l=Math.hypot(...a)||1,c=a[0]/l+r.getX(o)*t,h=a[1]/l+r.getY(o)*t,d=a[2]/l+r.getZ(o)*t,u=Math.hypot(c,h,d);r.setXYZ(o,c/u,h/u,d/u)}return i}function i1(i,t,e=9){let n=Ce(t*977+5),s=i.attributes.position,r=new O,o=[];for(let a=0;a<e;a++)o.push([new O(n()-.5,(n()-.38)*.9,n()-.5).normalize(),.6+n()*.24]);for(let a=0;a<s.count;a++){r.fromBufferAttribute(s,a);let l=r.length();for(let[c,h]of o){let d=r.dot(c)-h*l/Math.max(l,1e-4)*i.userData.R;d>0&&r.addScaledVector(c,-d)}s.setXYZ(a,r.x,r.y,r.z)}return i}function Hh(i,t,e,n,s){let r=new Lr(n,3);r.userData.R=n;let o=s()*50;i1(r,o);let a=r.attributes.position;for(let l=0;l<a.count;l++){let c=a.getX(l),h=a.getY(l),d=a.getZ(l),u=1+.1*Math.sin(c*2.3/n+o)*Math.cos(d*2.7/n+o*2)+.03*Math.sin(h*7/n+o);a.setXYZ(l,c*u*1.3,h*u*.74,d*u)}n1(r),i.add(r.translate(t,F.h(t,e)+n*.22,e),[.6,.52,.39],Zf)}function E4(i,t){let[e,n]=t,s=F.h(e,n),r=8,o=4.6;i.cyl(e,s-.5,n,o+.3,o+.3,.75,Ks,bi,20);for(let a=0;a<r;a++){let l=a/r*6.2832;i.box(e+Math.cos(l)*(o-.5),s+1.6,n+Math.sin(l)*(o-.5),.3,2.8,.3,Ks,bi,-l)}i.add(new Hs(o+1,2.3,r).translate(e,s+4.1,n),[.22,.15,.1],Fn)}var T4=Math.PI,Yr=0,Xh=1,qh=2,s1=3,$r=4,Es=5,Ec=6,Jo=7,A4=8,R4=9,r1=10,$i=11,o1=12,ls=0,C4=1,P4=2,I4=3,L4=4,Ze=5,cs=6,nt={CAMERA:1,CAP:2,SUNHAT:3,SHORT:4,TOUSLED:5,LONG:6,BUN:7,BEARD:8,PACK:9,SKIRT:10,TOTE:11,PADDLE:12,PADDLE1:13,WEST:14,BEANIE:15},vn={PLAID:65536,SHORTS:1<<17,LONGSLEEVE:1<<18,OPEN:1<<19},Zi=(...i)=>i.reduce((t,e)=>t|1<<e,0);function D4(i){let t=[],e=[],n=[],s=[],r=(u,f,p,b,v)=>{if(!u||i>1&&(v===nt.BEARD||v===nt.LONG||v===nt.BUN||v===nt.TOTE||v===nt.TOUSLED||v===nt.PACK&&f===Es||v===nt.CAMERA&&f!==Jo||f===o1||f===r1))return;p===Ze&&u.translate(0,-1.56,0).scale(1.16,1.13,1.16).translate(0,1.527,0);let y=u.attributes.position.count,S=t.length/3;u.computeVertexNormals();let w=u.attributes.position,g=u.attributes.normal;for(let x=0;x<y;x++)t.push(w.getX(x),w.getY(x),w.getZ(x)),e.push(g.getX(x),g.getY(x),g.getZ(x)),n.push(typeof f=="function"?f(w.getX(x),w.getY(x),w.getZ(x)):f,p,typeof b=="function"?b(w.getY(x)):b,v||0);let _=u.index;for(let x=0;x<_.count;x++)s.push(S+_.getX(x))},o=(u,f,p=2)=>{i&&(f=i>1?4:Math.max(6,Math.round(f*.5))),i>1&&u.length>3&&(u=u.filter((g,_)=>_===0||_===u.length-1||_%3===1));let b=[],v=[],y=(g,_)=>Math.sign(g)*Math.pow(Math.abs(g),2/_);u.forEach(g=>{for(let _=0;_<f;_++){let x=_/f*6.2832;b.push((g[3]||0)+y(Math.cos(x),p)*g[1],g[0],(g[4]||0)+y(Math.sin(x),p)*g[2])}});for(let g=0;g<u.length-1;g++)for(let _=0;_<f;_++){let x=g*f+_,m=g*f+(_+1)%f,M=x+f,E=m+f;v.push(x,M,m,m,M,E)}let S=(g,_)=>{let x=b.length/3,m=u[g];b.push(m[3]||0,m[0],m[4]||0);for(let M=0;M<f;M++){let E=g*f+M,T=g*f+(M+1)%f;_?v.push(x,T,E):v.push(x,E,T)}};S(0,!1),S(u.length-1,!0);let w=new me;return w.setAttribute("position",new Lt(b,3)),w.setIndex(v),w},a=(u,f,p,b,v,y,S=12,w=9)=>i&&Math.max(b,v,y)<(i>1?.056:.032)?null:new yi(1,i>1?4:i?5:S,i>1?2:i?4:w).scale(b,v,y).translate(u,f,p),l=(u,f,p,b,v,y)=>new ei(b,v,y,i?1:2,i?1:2,i?1:2).translate(u,f,p);for(let u of[-1,1]){let f=u<0?I4:L4,p=u*.092,b=v=>1-mt((v-.44)/.12,0,1);r(o([[.075,.046,.05],[.2,.054,.058],[.34,.066,.07,0,-.008],[.44,.064,.066,0,.004],[.52,.072,.074,0,.004],[.66,.088,.09],[.82,.098,.104],[.93,.09,.1]].map(v=>[v[0],v[1],v[2],p+(v[3]||0),v[4]||0]),12),(v,y)=>y<.47?R4:qh,f,b),i>1?r(l(p,.05,.03,.09,.1,.22),s1,f,1):r(o([[0,.044,.105,p,.038],[.022,.052,.125,p,.04],[.055,.052,.118,p,.034],[.085,.046,.075,p,.008],[.115,.048,.056,p,-.002]],12),(v,y)=>y<.02?Ec:s1,f,1)}r(o([[.86,.128,.098],[.93,.16,.116],[1.02,.152,.108],[1.12,.146,.102],[1.24,.164,.112],[1.35,.182,.112],[1.42,.176,.1],[1.465,.14,.084],[1.5,.074,.066]],20,2.35),(u,f)=>f<.945?qh:Xh,ls,0),i<2&&r(o([[.9,.172,.124],[.935,.176,.128],[.99,.166,.118],[1.05,.154,.11]],20,2.35),Xh,ls,0),i<2&&r(o([[1.47,.052,.054,0,-.004],[1.54,.048,.05,0,.004],[1.6,.05,.052,0,.008]],10),Yr,ls,0);for(let u of[-1,1]){let f=u<0?C4:P4,p=u*.188,b=v=>1-mt((v-1.1)/.1,0,1);r(o([[.86,.03,.034],[.95,.034,.036],[1.08,.042,.043],[1.15,.043,.045],[1.28,.05,.052],[1.36,.06,.062],[1.42,.06,.06],[1.462,.04,.044]].map(v=>[v[0],v[1],v[2],p+u*.008-u*Math.max(0,v[0]-1.38)*.5,0]),10),(v,y)=>y>1.19?Xh:A4,f,b),r(a(p+u*.008,.815,.008,.034,.058,.04,9,7),Yr,f,1),r(a(p-u*.012,.835,.04,.014,.034,.016,6,5),Yr,f,1)}let c=1.685;r(o([[1.56,.045,.05,0,.03],[1.58,.07,.078,0,.022],[1.62,.092,.102,0,.012],[1.67,.104,.116,0,.004],[1.72,.108,.122],[1.77,.104,.118,0,-.004],[1.81,.088,.1,0,-.006],[1.838,.054,.062,0,-.008]],18,2.15),Yr,Ze,0),r(a(0,1.672,.12,.015,.022,.02,8,6),Yr,Ze,0);for(let u of[-1,1])r(a(u*.106,1.68,-.004,.014,.03,.02,7,6),Yr,Ze,0),r(a(u*.04,1.703,.103,.015,.0205,.01,8,6),Es,Ze,0),r(a(u*.04+.005,1.71,.112,.0045,.0055,.003,5,4),Ec,Ze,0),r(l(u*.041,1.735,.108,.036,.008,.012),$r,Ze,0);r(l(0,1.628,.108,.04,.006,.01),o1,Ze,0);let h=(u,f,p)=>r(o([[f,.098,.07,0,-.052],[1.66,.114,.09,0,-.04],[1.735,.117,.104,0,-.03],[1.775,.114,.124,0,-.008],[1.82,.102,.114,0,-.004],[u,.058,.064,0,-.006]],16,2.1),$r,Ze,0,p);i>1?h(1.86,1.59,0):(h(1.858,1.6,nt.SHORT),h(1.862,1.6,nt.TOUSLED),h(1.862,1.58,nt.LONG),h(1.862,1.58,nt.BUN)),[[-.072,1.808,.078,.046],[-.03,1.832,.092,.046],[.022,1.84,.09,.05],[.07,1.815,.074,.044],[-.1,1.79,.01,.042],[.1,1.792,.006,.042],[-.05,1.85,.03,.052],[.034,1.858,.03,.054],[0,1.846,-.05,.062],[-.07,1.815,-.05,.052],[.07,1.818,-.052,.052],[0,1.77,-.108,.054]].forEach(([u,f,p,b])=>r(a(u,f,p,b,b*.74,b*.95,8,6),$r,Ze,0,nt.TOUSLED)),r(o([[1.4,.07,.03,0,-.11],[1.5,.104,.048,0,-.094],[1.62,.116,.066,0,-.074],[1.76,.11,.08,0,-.04]],12),$r,Ze,0,nt.LONG),r(a(0,1.8,-.135,.052,.05,.05,9,7),$r,Ze,0,nt.BUN),r(o([[1.545,.04,.044,0,.042],[1.57,.076,.084,0,.026],[1.61,.097,.107,0,.013],[1.648,.104,.1,0,-.002]],16,2.15),$r,Ze,0,nt.BEARD),r(o([[1.755,.12,.134,0,-.004],[1.8,.118,.13,0,-.006],[1.85,.092,.1,0,-.008],[1.873,.04,.044,0,-.008]],16),$i,Ze,0,nt.CAP),r(o([[1.755,.082,.09,0,.14],[1.768,.078,.084,0,.134]],12),$i,Ze,0,nt.CAP),r(o([[1.775,.225,.235],[1.79,.215,.225],[1.795,.125,.138],[1.86,.108,.12],[1.885,.06,.066]],18),$i,Ze,0,nt.SUNHAT),r(o([[1.785,.2,.275],[1.796,.196,.268],[1.802,.122,.14],[1.86,.112,.132],[1.925,.088,.112],[1.905,.04,.07]],20),$i,Ze,0,nt.WEST);for(let u of[-1,1])r(o([[1.788,.03,.2,u*.188],[1.835,.012,.17,u*.214]],10),$i,Ze,0,nt.WEST);r(o([[1.803,.125,.144],[1.822,.122,.141]],20),Es,Ze,0,nt.WEST),r(o([[1.735,.124,.134,0,-.01],[1.775,.124,.133,0,-.01]],16),Ec,Ze,0,nt.BEANIE),r(o([[1.775,.119,.129,0,-.01],[1.83,.108,.116,0,-.01],[1.885,.066,.07,0,-.014],[1.905,.022,.024,0,-.014]],16),$i,Ze,0,nt.BEANIE),r(a(0,1.925,-.014,.04,.038,.04,8,6),Ec,Ze,0,nt.BEANIE),r(l(0,1.235,.185,.2,.13,.085),Jo,cs,0,nt.CAMERA),r(l(0,1.312,.185,.075,.036,.06),Jo,cs,0,nt.CAMERA),r(new cn(.05,.054,.085,14).rotateX(Math.PI/2).translate(0,1.232,.262),Es,cs,0,nt.CAMERA),r(new cn(.036,.036,.006,12).rotateX(Math.PI/2).translate(0,1.232,.306),r1,cs,0,nt.CAMERA),r(l(.07,1.306,.185,.024,.016,.024),Es,cs,0,nt.CAMERA),r(new cn(.014,.014,2.1,i?3:6).rotateZ(T4/2).translate(0,1.16,.46),Es,cs,1,nt.PADDLE);for(let u of[-1,1])r(l(u*1.05,1.16,.46,.36,.15,.02),Jo,cs,1,nt.PADDLE);r(new cn(.014,.014,1.9,i?3:6).translate(.3,.78,.42),Es,cs,2,nt.PADDLE1),r(l(.3,-.22,.42,.19,.4,.025),Jo,cs,2,nt.PADDLE1);for(let u of[-1,1]){let f=new Nr(new Gs([[u*.095,1.29,.18],[u*.11,1.4,.118],[u*.088,1.485,.03],[u*.04,1.515,-.056]].map(p=>new O(...p))),i?5:10,.009,i?3:5);r(f,Es,ls,0,nt.CAMERA)}r(o([[1.02,.118,.06,0,-.185],[1.08,.135,.078,0,-.19],[1.3,.13,.076,0,-.186],[1.42,.095,.052,0,-.168]],14,3),$i,ls,0,nt.PACK),r(o([[1.06,.085,.024,0,-.268],[1.2,.08,.024,0,-.262]],10,3),$i,ls,0,nt.PACK);for(let u of[-1,1])r(new Nr(new Gs([[u*.1,1.4,-.13],[u*.108,1.475,-.01],[u*.112,1.38,.108],[u*.118,1.14,.1],[u*.13,1.06,-.08]].map(f=>new O(...f))),i?5:12,.014,i?3:5),$i,ls,0,nt.PACK);r(l(.27,.96,0,.055,.22,.2),$i,ls,0,nt.TOTE),r(o([[.52,.235,.215],[.7,.205,.18],[.9,.166,.126],[.98,.156,.112]],18),qh,ls,0,nt.SKIRT);let d=new qe;return d.setAttribute("position",new Lt(t,3)),d.setAttribute("normal",new Lt(e,3)),d.setAttribute("aDat",new Lt(n,4)),d.setIndex(s),d}var a1=`attribute vec4 aDat,iA,iB,iC;attribute vec3 iShirt,iPants,iSkin,iHair,iGear;varying vec3 vW,vN,vO;varying vec3 vCol;varying vec2 vF;varying float vAO;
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
 gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);}`,l1=`varying vec3 vW,vN,vO;varying vec3 vCol;varying vec2 vF;varying float vAO;void main(){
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
}`,wi={skin:[[.62,.4,.28],[.52,.32,.21],[.38,.22,.13],[.24,.135,.08],[.13,.075,.05],[.68,.46,.34]],hair:[[.025,.02,.018],[.06,.035,.02],[.14,.08,.04],[.3,.2,.1],[.36,.34,.32],[.22,.07,.03]],shirt:[[.07,.18,.34],[.62,.6,.55],[.1,.26,.2],[.6,.36,.08],[.22,.12,.3],[.05,.055,.065],[.3,.45,.52],[.55,.2,.26],[.4,.42,.2],[.1,.34,.38]],pants:[[.055,.075,.13],[.2,.16,.11],[.05,.05,.055],[.3,.27,.21],[.13,.15,.1]],red:[.5,.022,.026]},Yh=[["iA",4],["iB",4],["iC",4],["iShirt",3],["iPants",3],["iSkin",3],["iHair",3],["iGear",3]];function c1(i){let e=i.shadow?[40,90,420]:[24,50,320],n=i.shadow?60:36,s=i.shadow>1024?24:i.shadow?18:13,r=new Ve,o=[],a=g=>{let _=D4(g);Yh.forEach(([m,M])=>_.setAttribute(m,new Te(new Float32Array(e[g]*M),M).setUsage(Ln))),_.instanceCount=0;let x=new jt(_,ge({vs:a1,fs:l1}));return x.frustumCulled=!1,x.layers.enable(2),g<2&&x.layers.enable(1),x.userData.depth=ge({defs:`#define SHADOW
`,vs:a1,fs:l1,side:Ae}),x.name=["people near","people far","people distant"][g],r.add(x),{g:_,m:x,A:Object.fromEntries(Yh.map(([m])=>[m,_.attributes[m].array]))}},l=a(0),c=a(1),h=a(2),d=new qe;d.setAttribute("position",new Lt([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),d.setIndex([0,2,1,0,3,2]);for(let g of["iA","iB"])d.setAttribute(g,new Te(new Float32Array(520),4).setUsage(Ln));let u=i.shadow>0,f=ge({transparent:!0,depthWrite:!1,vs:`attribute vec4 iA,iB;varying vec2 vU;varying vec3 vW;void main(){vec2 s=-normalize(uSun.xz);vec2 r=vec2(-s.y,s.x);vec2 p=position.x*r*.42+(position.z*${u?".45":"1.5+1.15"})*s*(1.);vec3 w=vec3(iA.x+p.x,0.,iA.z+p.y);w.y=hAt(w.xz)+.035;vU=position.xz;vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);gl_Position.z-=.0006*gl_Position.w;}`,fs:`varying vec2 vU;varying vec3 vW;void main(){float a=exp(-dot(vU,vU)*3.2)*${u?".45":".62*bakedSun(vW)+.12"};gl_FragColor=vec4(.02,.03,.03,a);}`}),p=new jt(d,f);p.frustumCulled=!1,p.renderOrder=4,r.add(p);let b=(g,_,x)=>{let m=_*4,M=_*3;g.iA[m]=x.x,g.iA[m+1]=x.y,g.iA[m+2]=x.z,g.iA[m+3]=x.yaw,g.iB[m]=x.scale,g.iB[m+1]=x.phase,g.iB[m+2]=x.move,g.iB[m+3]=x.run,g.iC[m]=x.bits,g.iC[m+1]=x.pose,g.iC[m+2]=x.raise||0;for(let E=0;E<3;E++)g.iShirt[M+E]=x.shirt[E],g.iPants[M+E]=x.pants[E],g.iSkin[M+E]=x.skin[E],g.iHair[M+E]=x.hair[E],g.iGear[M+E]=x.gear[E]},v=new O,y=d.attributes.iA.array,S=d.attributes.iB.array;return{group:r,list:o,sync:g=>{let _=0,x=0,m=0,M=0;g&&v.set(0,0,-1).applyEuler(g.rotation);let E=i.shadow?420:320;for(let T of o){if(T.hide)continue;let I=0;if(g){let A=T.x-g.position.x,R=T.z-g.position.z;if(I=Math.hypot(A,R),I>E||I>(i.shadow?30:6)&&A*v.x+R*v.z<I*.3)continue;g.fov<24&&(I*=.45)}I<n&&M<130&&!(T.pose>5&&T.pose!==10)&&(y.set([T.x,T.y,T.z,T.yaw],M*4),S.set([T.scale,T.phase,T.move,T.run],M*4),M++),I<s&&_<e[0]?b(l.A,_++,T):I<n&&x<e[1]?b(c.A,x++,T):m<e[2]&&b(h.A,m++,T)}[[l,_],[c,x],[h,m]].forEach(([T,I])=>{T.g.instanceCount=I,T.m.visible=I>0,I&&Yh.forEach(([A])=>{T.g.attributes[A].needsUpdate=!0})}),d.instanceCount=M,d.attributes.iA.needsUpdate=d.attributes.iB.needsUpdate=!0},MAX:620,tris:[l,c,h].map(g=>g.g.index.count/3)}}function jo(i){return Object.assign({x:0,y:0,z:0,yaw:0,scale:1,phase:0,move:0,run:0,pose:0,raise:0,bits:Zi(nt.SHORT),shirt:wi.shirt[0],pants:wi.pants[0],skin:wi.skin[0],hair:wi.hair[1],gear:[0,0,0],speed:0},i)}function js(i){let t=o=>o[i()*o.length|0],e=i(),n=i(),s=[];s.push(e<.42?nt.SHORT:e<.72?nt.LONG:e<.86?nt.BUN:nt.TOUSLED),n<.16?s.push(nt.CAP):n<.26&&s.push(nt.SUNHAT),e<.42&&i()<.35&&s.push(nt.BEARD),i()<.2?s.push(nt.PACK):i()<.14&&s.push(nt.TOTE);let r=Zi(...s);return i()<.5&&(r|=vn.SHORTS),i()<.22&&(r|=vn.LONGSLEEVE),e>.5&&i()<.28&&(r|=1<<nt.SKIRT),jo({bits:r,shirt:t(wi.shirt),pants:t(wi.pants),skin:t(wi.skin),hair:t(wi.hair),gear:[i()<.5?1:0,0,i()],scale:(i()<.1?.7:.93)+i()*.12,phase:i()*6.28})}var N4=30.2668,U4=-97.769,ai=Math.PI/180,Zh={auto:"Austin time now",morning:"Morning",noon:"Midday",golden:"Golden hour",dusk:"Dusk",night:"Night"};function F4(i=new Date){let t=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric"}).formatToParts(i).map(e=>[e.type,+e.value]));return{month:t.month,day:t.day,hour:t.hour+t.minute/60}}function z4(i){let t=i.getTime()/864e5-10957.5,e=(357.528+.9856003*t)*ai,n=280.46+.9856474*t,s=(n+1.915*Math.sin(e)+.02*Math.sin(2*e))*ai,r=23.439*ai,o=Math.asin(Math.sin(r)*Math.sin(s)),a=Math.atan2(Math.cos(r)*Math.sin(s),Math.cos(s)),l=(280.46062+360.98564737*t+U4)*ai-a,c=N4*ai,h=Math.asin(Math.sin(c)*Math.sin(o)+Math.cos(c)*Math.cos(o)*Math.cos(l)),d=Math.atan2(-Math.sin(l),Math.tan(o)*Math.cos(c)-Math.sin(c)*Math.cos(l));return{el:h/ai,az:(d/ai+360)%360}}var Tc=[{el:-11,sun:[.3,.4,.66],sky:[.115,.158,.27],gnd:[.06,.068,.088],ex:2,night:1,s:[[.034,.046,.088],[.06,.062,.09],[.014,.022,.05],[.018,.024,.052],[.004,.007,.02],[.02,.025,.04],[.03,.04,.06],[.06,.075,.115],[.05,.064,.105],[.018,.022,.036],[.014,.018,.032],[7,7.4,8],[.2,.24,.34],[.05,.06,.09]]},{el:-4.5,sun:[.36,.38,.56],sky:[.17,.2,.36],gnd:[.075,.07,.085],ex:1.28,night:.85,s:[[.13,.15,.3],[.95,.36,.16],[.07,.1,.25],[.3,.18,.27],[.018,.038,.13],[.62,.22,.1],[.5,.18,.08],[.85,.36,.3],[.42,.28,.4],[.12,.12,.2],[.08,.1,.19],[0,0,0],[0,0,0],[.3,.15,.12]]},{el:2,sun:[3.3,1.45,.55],sky:[.32,.38,.62],gnd:[.17,.13,.1],ex:1.12,night:.3,s:[[.4,.33,.47],[1.75,.7,.26],[.17,.23,.45],[.6,.38,.38],[.04,.095,.27],[1.4,.52,.15],[2.4,1,.32],[2.4,1.05,.52],[1.7,.98,.72],[.34,.28,.4],[.24,.29,.46],[50,24,8],[4.5,2.1,.7],[.75,.36,.16]]},{el:14,sun:[6.6,3.75,1.75],sky:[.4,.53,.86],gnd:[.24,.19,.12],ex:1,night:0,s:[[.52,.47,.58],[1.55,.82,.36],[.22,.33,.58],[.52,.47,.46],[.055,.14,.36],[1.35,.62,.2],[2.6,1.3,.48],[2.5,1.42,.8],[2.35,1.75,1.25],[.42,.38,.5],[.36,.44,.64],[60,36,15],[5,2.9,1.2],[.85,.48,.22]]},{el:34,sun:[6,5,3.75],sky:[.5,.68,1.02],gnd:[.3,.27,.19],ex:.72,night:0,s:[[.62,.74,.92],[.95,.95,.92],[.25,.43,.8],[.42,.56,.82],[.075,.2,.54],[.8,.7,.5],[1.6,1.35,1],[2.5,2.25,1.95],[2.6,2.45,2.2],[.55,.6,.72],[.5,.6,.82],[70,60,45],[4.2,3.6,2.7],[.45,.38,.27]]}],Ac=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),$h=(i,t,e)=>i.set(Math.sin(t*ai)*Math.cos(e*ai),Math.sin(e*ai),-Math.cos(t*ai)*Math.cos(e*ai)).normalize(),Gt={mode:"auto",el:14,az:258,night:0,ex:1,month:6,day:1,hour:18,key:""};function h1(i,t=new Date){let e=F4(t),n=i==="auto"?z4(t):{morning:{el:17,az:112},noon:{el:52,az:176},golden:{el:14,az:258},dusk:{el:-3.6,az:249},night:{el:-30,az:280}}[i]||{el:14,az:258};Object.assign(Gt,{mode:i,el:n.el,az:n.az,month:e.month,day:e.day,hour:i==="auto"?e.hour:{morning:9,noon:13,golden:18,dusk:19.5,night:21}[i]});let s=0;for(;s<Tc.length-2&&n.el>Tc[s+1].el;)s++;let r=Tc[s],o=Tc[s+1],a=Math.max(0,Math.min(1,(n.el-r.el)/(o.el-r.el))),l=i==="morning"||i==="auto"&&n.az<180?.16:0,c=h=>{let d=(h[0]+h[1]+h[2])/3;return h.map(u=>u+(d-u)*l)};return qt.uSunCol.value.set(...c(Ac(r.sun,o.sun,a))),qt.uSkyAmb.value.set(...Ac(r.sky,o.sky,a)),qt.uGndAmb.value.set(...Ac(r.gnd,o.gnd,a)),qt.uSky.value.forEach((h,d)=>h.set(...c(Ac(r.s[d],o.s[d],a)))),Gt.ex=r.ex+(o.ex-r.ex)*a,Gt.night=qt.uNight.value=r.night+(o.night-r.night)*a,$h(qt.uSunSky.value,n.az,Math.max(-8,n.el)),n.el>-2.5?$h(Je,n.az,Math.max(5,n.el)):$h(Je,205,42),Gt.key=[Je.x,Je.y,Je.z].map(h=>h.toFixed(2)).join(),Gt}var Ei=()=>Gt.month===12||Gt.month===11&&Gt.day>=29||Gt.month===1&&Gt.day===1,u1=()=>Gt.month>=3&&Gt.month<=10&&Gt.el<3&&Gt.el>-9,d1=()=>Gt.month>=5&&Gt.month<=10;function f1(){return Gt.el<-7?"night":Gt.el<1?"dusk":Gt.el<20?Gt.az<180?"morning":"evening":Gt.az<170?"morning":"afternoon"}var li=Math.PI,Ki=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[]}add(t,e,n=0){let s=this.p.length/3,r=t.attributes.position,o=t.attributes.normal;for(let l=0;l<r.count;l++)this.p.push(r.getX(l),r.getY(l),r.getZ(l)),this.n.push(o.getX(l),o.getY(l),o.getZ(l)),this.c.push(...e||[-1,0,0],n);let a=t.index;for(let l=0;l<a.count;l++)this.i.push(s+a.getX(l));return this}box(t,e,n,s,r,o,a,l,c=0,h=0){return this.add(new ei(s,r,o).rotateX(c).rotateZ(h).translate(t,e,n),a,l)}ell(t,e,n,s,r,o,a,l,c=9,h=6){return this.add(new yi(1,c,h).scale(s,r,o).translate(t,e,n),a,l)}bar(t,e,n,s,r,o=5){let a=new O(...t),l=new O(...e),c=l.clone().sub(a),h=new cn(n,n,c.length(),o,1);return h.applyQuaternion(new Un().setFromUnitVectors(new O(0,1,0),c.normalize())).translate((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2),this.add(h,s,r)}},Qs=[.03,.03,.035],Rc=[.3,.31,.32],O4={bike(){let i=new Ki;for(let e of[-.52,.53]){i.add(new Dr(.33,.018,5,18).rotateY(li/2).translate(0,.35,e),Qs);for(let n=0;n<3;n++){let s=n*li/3;i.bar([0,.35-Math.sin(s)*.32,e-Math.cos(s)*.32],[0,.35+Math.sin(s)*.32,e+Math.cos(s)*.32],.004,Rc,0,3)}}return[[[0,.35,-.52],[0,.33,-.05]],[[0,.33,-.05],[0,.86,-.2]],[[0,.33,-.05],[0,.8,.34]],[[0,.78,-.18],[0,.82,.33]],[[0,.35,-.52],[0,.8,-.18]],[[0,.92,.32],[0,.35,.53]]].forEach(([e,n])=>i.bar(e,n,.019,null)),i.bar([-.23,.98,.38],[.23,.98,.38],.014,Qs).bar([0,.9,.33],[0,.98,.38],.016,Rc).box(0,.89,-.21,.13,.05,.24,Qs).bar([-.09,.3,-.05],[.09,.3,-.05],.02,Rc),i},kayak(){let i=new Ki,t=new yi(1,14,8),e=t.attributes.position;for(let n=0;n<e.count;n++){let s=e.getZ(n),r=e.getY(n);e.setXYZ(n,e.getX(n)*.37,r>0?r*.17+Math.pow(Math.abs(s),4)*.1:r*.16,s*1.62)}return t.computeVertexNormals(),i.add(t.translate(0,.1,0),null).ell(0,.24,-.06,.23,.05,.46,Qs),i.box(0,.36,-.44,.36,.3,.05,Qs,0,-.2),i},sup(){let i=new Ki,t=new yi(1,16,6),e=t.attributes.position;for(let n=0;n<e.count;n++){let s=e.getZ(n);e.setXYZ(n,e.getX(n)*.4,e.getY(n)*.055+Math.max(0,s-.6)*.25,s*1.6)}return t.computeVertexNormals(),i.add(t.translate(0,.05,0),null).box(0,.105,-.05,.5,.012,1,[.16,.17,.18])},dog(){let i=new Ki;i.ell(0,.46,.02,.115,.125,.3,null).ell(0,.48,.2,.125,.145,.15,null).ell(0,.45,-.2,.11,.12,.12,null),i.bar([0,.5,.27],[0,.64,.37],.068,null,6,7).ell(0,.7,.42,.08,.08,.1,null,6).ell(0,.675,.52,.042,.04,.078,null,6).ell(0,.69,.595,.018,.015,.015,Qs,6,6,4);for(let t of[-1,1])i.ell(t*.07,.705,.395,.02,.062,.04,null,6,6,5).ell(t*.038,.725,.495,.011,.013,.01,Qs,6,5,4),[.19,-.21].forEach((e,n)=>i.bar([t*.068,.42,e],[t*.068,.21,e-.015*(n?2:0)],.034,null,1+n*2+(t>0?1:0)).bar([t*.068,.22,e-.015*(n?2:0)],[t*.068,.035,e],.022,null,1+n*2+(t>0?1:0)).ell(t*.068,.022,e+.018,.027,.022,.042,null,1+n*2+(t>0?1:0),6,4));return i.bar([0,.52,-.28],[0,.66,-.46],.022,null,5).ell(0,.67,-.47,.026,.035,.035,null,5,6,4),i.add(new Dr(.076,.012,5,12).rotateX(1.1).translate(0,.575,.315),[.5,.05,.04],6),i},blanket(){let i=new Ki;i.box(0,.02,0,2.1,.035,1.7,null);for(let[t,e]of[[-.6,.4],[.5,-.45]])i.box(t,.045,e,.42,.02,.34,[.55,.52,.44]);return i},towel(){return new Ki().box(0,.02,0,.82,.03,1.9,null).box(0,.038,-.72,.7,.02,.16,[.6,.57,.5])},cooler(){return new Ki().box(0,.19,0,.58,.36,.36,null).box(0,.405,0,.62,.07,.4,[.66,.65,.62]).bar([-.31,.3,-.12],[-.31,.3,.12],.014,Rc)},disc(){return new Ki().add(new cn(.135,.15,.028,14),null)}},k4=`attribute vec4 aC;attribute vec4 iA;attribute vec4 iC;varying vec3 vW,vN,vC;varying float vA;void rx(inout vec3 p,inout vec3 n,vec3 o,float a){float c=cos(a),s=sin(a);mat3 m=mat3(1.,0.,0.,0.,c,s,0.,-s,c);p=m*(p-o)+o;n=m*n;}
void main(){vec3 p=position,n=normal;float part=aC.w,ph=iC.w;
#ifdef DOG
 float run=smoothstep(.0,.6,iA2.x),sit=iA2.y,sn=iA2.z;if(part>.5&&part<4.5){float k=(part<1.5||part>3.5)?0.:PI;float a=sin(ph+k)*.62*run;bool back=part>2.5;if(back)a-=sit*1.2;rx(p,n,vec3(0.,.43,back?-.21:.19),a*(p.y<.44?1.:0.));if(back){p.y-=sit*.215;p.z+=sit*.04;}}
 if(part>4.5&&part<5.5){float w=sin(uTime*(9.+run*5.)+ph)*(.55);p.x+=w*(-p.z-.28)*1.0;} if(part>5.5){rx(p,n,vec3(0.,.52,.28),sn*1.15+.05*sin(ph)*run);p.y-=sn*.06;}
 p.y+=abs(sin(ph))*.045*run;if(part<.5||part>4.5){rx(p,n,vec3(0.,.42,.19),-sit*.62);} p*=iA2.w;
#endif
 float c=cos(iA.w),s=sin(iA.w);mat2 R=mat2(c,-s,s,c);p.xz=R*p.xz;n.xz=R*n.xz;vW=p+iA.xyz;vN=n;vC=aC.x<0.?iC.rgb:aC.rgb;vA=sat(.55+position.y*.6);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,p1=`varying vec3 vW,vN,vC;varying float vA;void main(){
#ifdef SHADOW
gl_FragColor=vec4(1.);
#else
if(vW.y<uClipY)discard;vec3 n=normalize(vN);vec3 I=normalize(vW-cameraPosition);if(dot(n,I)>0.)n=-n;vec3 a=vC;
#ifdef CLOTH
vec2 q=abs(fract(vW.xz*2.2)-.5);a*=mix(1.,.55,step(.25,q.x)*.5+step(.25,q.y)*.5);
#endif
float k,sv=liveShadow(vW+n*.03+uSun*.03,gl_FragCoord.xy,k);sv=mix(bakedSun(vW),sv,k);vec3 c=a*(uSunCol*sat(dot(n,uSun)*.9+.1)*sv+ambient(n,skyOcc(vW)*vA));vec3 H=normalize(uSun-I);c+=uSunCol*pow(max(dot(n,H),0.),50.)*.12*sv;gl_FragColor=vec4(haze(c,vW),1.);
#endif
}`;function B4(i,t){let e=O4[i](),n=new qe;n.setAttribute("position",new Lt(e.p,3)),n.setAttribute("normal",new Lt(e.n,3)),n.setAttribute("aC",new Lt(e.c,4)),n.setIndex(e.i);let s=i==="dog",r=s?["iA","iC","iA2"]:["iA","iC"];r.forEach(c=>n.setAttribute(c,new Te(new Float32Array(t*4),4).setUsage(Ln))),n.instanceCount=0;let o=s?`#define DOG
`:i==="blanket"?`#define CLOTH
`:"",a=(s?"attribute vec4 iA2;":"")+k4,l=new jt(n,ge({defs:o,vs:a,fs:p1,side:Ae}));return l.userData.depth=ge({defs:o+`#define SHADOW
`,vs:a,fs:p1,side:Ae}),l.frustumCulled=!1,l.layers.enable(2),/blanket|towel/.test(i)||l.layers.enable(1),l.name=i,{m:l,list:[],MAX:t,fill(c,h,d){let u=0,f=n.attributes.iA.array,p=n.attributes.iC.array,b=s&&n.attributes.iA2.array;for(let v of this.list){if(u>=t||v.hide)continue;let y=v.x-c.position.x,S=v.z-c.position.z,w=Math.hypot(y,S);if(w>d||w>12&&y*h.x+S*h.z<w*.3)continue;let g=u++*4;f[g]=v.x,f[g+1]=v.y,f[g+2]=v.z,f[g+3]=v.yaw,p[g]=v.c[0],p[g+1]=v.c[1],p[g+2]=v.c[2],p[g+3]=v.phase||0,b&&(b[g]=v.move||0,b[g+1]=v.sit||0,b[g+2]=v.sniff||0,b[g+3]=v.scale||1)}n.instanceCount=u,l.visible=u>0,r.forEach(v=>{n.attributes[v].needsUpdate=!0})}}}var m1=[[.45,.06,.05],[.06,.16,.34],[.1,.28,.2],[.55,.42,.14],[.42,.4,.36],[.35,.1,.26]],Cc=[[.62,.16,.03],[.04,.3,.34],[.6,.42,.03],[.45,.05,.06],[.1,.26,.08],[.66,.64,.58]],H4=[[.3,.17,.07],[.045,.04,.04],[.5,.36,.18],[.55,.52,.46],[.18,.1,.06],[.22,.21,.2]],g1=(i,t,e)=>{let n=[0];for(let s=1;s<i.length;s++)n.push(n[s-1]+Math.hypot(i[s][0]-i[s-1][0],i[s][1]-i[s-1][1]));return{P:i,L:n,len:n[n.length-1],w:t,o:e}};function G4(i,t,e){let n=i.L,s=0,r=n.length-1;for(;r-s>1;){let h=s+r>>1;n[h]<=t?s=h:r=h}let o=(t-n[s])/(n[r]-n[s]||1),a=i.P[s],l=i.P[r],c=Math.hypot(l[0]-a[0],l[1]-a[1])||1;return e.x=Ct(a[0],l[0],o),e.z=Ct(a[1],l[1],o),e.dx=(l[0]-a[0])/c,e.dz=(l[1]-a[1])/c,e}var Pc=class{constructor(t){this.e=t;let e=this.k={low:.72,mid:.85,high:1}[t.q.name];this.group=new Ve,this.things={};for(let[n,s]of[["bike",26],["kayak",26],["sup",16],["dog",41],["blanket",70],["towel",50],["cooler",50],["disc",12]]){let r=this.things[n]=B4(n,s);this.group.add(r.m)}this.people=[],this.fly=[],this.dogs=[],this.pt={}}build(t,e,n,s){let r=this.things;Object.values(r).forEach(A=>{A.list.length=0}),this.people=[],this.fly=[],this.dogs=[];let o=this.people,a=A=>A[t()*A.length|0],l=Gt.night>.5,c=A=>Math.max(1,Math.round(A*this.k*(l?.42:1))),h=(A,R,C=17)=>!n||Math.hypot(A-n.x,R-n.z)>C,d=(A,R,C,P,N)=>{let U=js(t);return U.x=A,U.z=R,U.y=N===void 0?F.h(A,R):N,U.pose=C,U.yaw=P,U.life=1,o.push(U),U},u=(A,R,C,P,N,U=1.2)=>{for(let G=0;G<60;G++){let B=Ct(R,C,t()),W=Ct(P,N,t());if(A(B,W)&&h(B,W)&&e(B,W,U))return[B,W]}return null},f=K.lawn[0],p=(A,R)=>Re(f,A,R),b=A=>(A.bits&=~(1<<nt.PACK|1<<nt.TOTE|1<<nt.SKIRT|1<<nt.BEARD|vn.LONGSLEEVE),A.bits|=vn.SHORTS,t()<.55&&(A.shirt=A.skin),A.pants=a(Cc),A),v=[],y=(A,R,C)=>v.some(P=>Math.hypot(P[0]-A,P[1]-R)<C)?!1:(v.push([A,R]),!0),S=(A,R,C,P)=>{let N={x:A,z:R,y:F.h(A,R),yaw:t()*6.28,c:a(H4),phase:0,move:0,scale:.72+t()*.4,home:[A,R],ow:P,t:t()*5,kind:C,aim:[A,R],life:1};return r.dog.list.push(N),this.dogs.push(N),N},w=(A,R)=>{let C=t()*6.28,P=a(m1);r.blanket.list.push({x:A,z:R,y:F.h(A,R)+.02,yaw:C,c:P});let N=2+(t()*3|0);for(let U=0;U<N;U++){let G=C+U/N*6.28+.4,B=A+Math.sin(G)*.75,W=R+Math.cos(G)*.75;d(B,W,t()<.22&&N<4?9:4,t()<.8?G+li+(t()-.5):G)}if(t()<.7){let U=C+1.5;r.cooler.list.push({x:A+Math.sin(U)*1.5,z:R+Math.cos(U)*1.5,y:F.h(A+Math.sin(U)*1.5,R+Math.cos(U)*1.5),yaw:t()*6,c:a([[.05,.15,.35],[.42,.04,.04],[.08,.22,.14]])})}t()<.3&&S(A+2.2,R+1,"lie")};for(let A=0;A<c(56);A++){let R=A%3?[40,340,-200,20]:[90,300,-130,-10],C=u((P,N)=>p(P,N)&&y(P,N,9),...R,2.5);C&&w(...C)}for(let A=0;A<c(8);A++){let R=u((C,P)=>F.maskAt(C,P,2)>40&&F.maskAt(C,P,0)<30&&F.maskAt(C,P,1)<20&&F.waterD(C,P)<-8&&y(C,P,12),-330,-20,-60,240,1.5);R&&w(...R)}if(!l)for(let A=0;A<c(6);A++){let R=u((J,et)=>p(J,et)&&y(J,et,26),30,360,-190,10,3);if(!R)continue;let C=t()*6.28,P=7+t()*4,N=Math.sin(C),U=Math.cos(C),G=d(R[0]-N*P,R[1]-U*P,10,C),B=d(R[0]+N*P,R[1]+U*P,10,C+li);G.phase=0,B.phase=li;let W={c:a(Cc),yaw:0,x:0,y:0,z:0};r.disc.list.push(W),this.fly.push({A:G,B,d:W,t:t()*4,T:P*.17+.5}),t()<.5&&S(R[0],R[1],"chase",W)}for(let A=0;A<c(12);A++){let R=A<9?u((C,P)=>p(C,P)&&y(C,P,9),20,420,-200,20):u(()=>!0,-330,0,-40,230);R&&S(R[0]+1.5,R[1],"roam",d(R[0],R[1],t()<.5?0:5,t()*6.28))}for(let A=0;A<c(40);A++){let R=A<33?u((P,N)=>p(P,N)&&y(P,N,6),40,400,-200,10):u((P,N)=>F.waterD(P,N)<-3,-300,330,-60,300);if(!R)continue;let C=2+(t()*2|0);for(let P=0;P<C;P++){let N=P/C*6.28+t();d(R[0]+Math.sin(N)*.8,R[1]+Math.cos(N)*.8,t()<.5?5:0,N+li)}}l||(this.e.props.kites||[]).slice(0,3).forEach(A=>{h(A.hx,A.hz)&&(d(A.hx-.2,A.hz,0,1.4).raise=.55)});let g=[[-190,352],[-120,346],[-46,332],[-34,384],[-80,408],[-116,386],[-124,362],[-180,366]],_=(A,R)=>Re(g,A,R)||Re(Wr,A,R);for(let A=0;A<c(46);A++){let R=A%5<3?[-186,-36,334,406]:[-316,-40,262,336],C=u((G,B)=>_(G,B)&&F.waterD(G,B)<-2.5&&F.maskAt(G,B,1)<60&&y(G,B,3.4),...R,.6);if(!C)continue;let P=A%5<3?li:0,N=P+(t()-.5)*.5;r.towel.list.push({x:C[0],z:C[1],y:F.h(...C)+.03,yaw:N,c:a(m1)});let U=b(d(C[0],C[1],t()<.55?9:4,N));U.pose===9&&(U.x+=Math.sin(N)*.75,U.z+=Math.cos(N)*.75,U.y=F.h(U.x,U.z)+.04)}for(let A=0;A<c(22);A++)for(let R=0;R<40;R++){let C=Ct(-310,-44,t()),P=Ct(286,364,t()),N=F.waterD(C,P);if(!Re(K.pool,C,P)||N<2||!h(C,P,9))continue;let U=b(d(C,P,t()<.55?11:12,t()*6.28,$e));U.pose===11&&(U.drift=5+t()*6,U.at0=[C,P],U.yaw=1.76+(t()<.5?li:0),U.sp=.55+t()*.3),U.bits&=~(1<<nt.SUNHAT|1<<nt.CAP),U.phase=t()*6;break}for(let A=0;A<c(12);A++){let R=u((C,P)=>{let N=F.waterD(C,P);return N<-1&&N>-5},-310,-44,280,366,.3);R&&b(d(R[0],R[1],t()<.4?5:0,t()*6.28))}if(l||K.sand.slice(0,1).forEach(A=>{let R=1e9,C=-1e9,P=1e9,N=-1e9;A.forEach(U=>{R=Math.min(R,U[0]),C=Math.max(C,U[0]),P=Math.min(P,U[1]),N=Math.max(N,U[1])});for(let U=0;U<c(13);U++){let G=u((B,W)=>Re(A,B,W)&&y(B,W,3),R,C,P,N,.5);if(G){let B=b(d(...G,t()<.3?3:t()<.5?1:0,t()*6.28));B.move=B.pose===1?.5:0,B.pose===1&&(B.jog=1)}}}),!l)for(let A=0;A<c(14);A++){let R=t()*6.28,C=4+t()*13,P=x1[0]+Math.cos(R)*C,N=x1[1]+Math.sin(R)*C;if(!h(P,N)||!e(P,N,.4))continue;let U=d(P,N,t()<.4?5:t()<.3?4:0,t()*6.28);A%3&&(U.scale=.56+t()*.16,U.bits&=~(1<<nt.BEARD),t()<.5&&(U.pose=1,U.move=1,U.run=.6,U.jog=1,U.ring=[P,N,1.5+t()*2]))}if(l&&Ei())for(let A=0;A<Math.round(34*this.k);A++){let R=t()*6.28,C=3+t()*19,P=ve.tower[0]+Math.cos(R)*C,N=ve.tower[1]+Math.sin(R)*C;if(!h(P,N)||!e(P,N,.5))continue;let U=d(P,N,t()<.4?5:0,t()<.6?Math.atan2(ve.tower[0]-P,ve.tower[1]-N):t()*6.28);A%4===0&&(U.scale=.58+t()*.16,U.bits&=~(1<<nt.BEARD),A%8===0&&(U.pose=1,U.move=1,U.run=.6,U.jog=1,U.ring=[P,N,1.4+t()]))}for(let A of this.e.extras?this.e.extras.trailers:[])for(let R=0;R<4;R++){let C=A.front[0]+Math.sin(A.yaw)*R*.95+(t()-.5)*.3,P=A.front[2]+Math.cos(A.yaw)*R*.95+(t()-.5)*.3;h(C,P)&&d(C,P,R%3===1?5:0,A.yaw+li+(t()-.5)*.7)}if(!this.ways){let A=[];K.paths.forEach(R=>{if(R.c>2)return;let C=g1(R.p,R.w,0);C.len>70&&C.P.some(P=>P[0]>-1750&&P[0]<760&&F.nearD(P[0],P[1])<1)&&(C.bike=R.c===0,C.lake=R.n>=0,A.push(C))}),K.roads.forEach(R=>{if(R.c<4||R.w>7)return;let C=g1(R.p,R.w,R.w*.5-.8);C.len>120&&C.P.every(P=>P[0]>-500&&P[0]<760&&P[1]>-460&&P[1]<330)&&(C.bike=C.road=!0,A.push(C))}),this.ways=A}let x=this.ways,m=x.filter(A=>s&&A.P.some(R=>Math.hypot(R[0]-s.x,R[1]-s.z)<260)),M=(A,R)=>{let C=d(0,0,A==="bike"?6:1,0,0);if(C.w=R,C.u=t()*R.len,C.dir=t()<.5?1:-1,C.side=(R.o||R.w*.25)+(t()-.5)*.3,C.sp=A==="bike"?4.2+t()*1.8:A==="run"?2.7+t()*.8:1.15+t()*.35,C.move=A==="bike"?0:A==="run"?1:.85,C.run=A==="run"?.55:0,A!=="walk"&&(C.bits&=~(1<<nt.TOTE|1<<nt.SKIRT|1<<nt.SUNHAT),C.bits|=vn.SHORTS),A==="bike"){let P={x:0,y:0,z:0,yaw:0,c:a(Cc)};C.bike=P,r.bike.list.push(P),C.bits|=1<<nt.CAP}if(A==="walk"&&t()<.22){let P=S(0,0,"heel",C);P.off=t()<.5?.8:-.8}return this.step1(C,0),C},E=x.reduce((A,R)=>A+R.len,0),T=A=>{let R=t()*E;for(let C of x)if(R-=C.len,R<0)return A(C)?C:T(A);return x[0]};if(x.length){for(let C=0;C<c(30);C++)M("walk",m.length&&C%3?a(m):T(()=>!0));for(let C=0;C<c(16);C++)M("run",m.length&&C%2?a(m):T(()=>!0));let A=x.filter(C=>C.bike),R=m.filter(C=>C.bike);for(let C=0;C<c(16);C++)M("bike",R.length&&C%2?a(R):a(A))}let I=(A,R,C,P,N,U)=>{for(let G=0;G<60;G++){let B=Ct(A,R,t()),W=Ct(C,P,t());if(F.waterD(B,W)<6||F.kindAt(B,W)===1||!y(B,W,7))continue;let J=6,et=F.waterD(B+J,W)-F.waterD(B-J,W),Tt=F.waterD(B,W+J)-F.waterD(B,W-J),Y=Math.atan2(-Tt,et)+(t()<.5?0:li)||t()*6,st=d(B,W,U?8:7,Y,N);if(st.at0=[B,W],st.drift=6+t()*10,st.sp=.7+t()*.4,st.boat={x:B,y:N,z:W,yaw:Y,c:a(Cc)},st.bits|=1<<(U?nt.PADDLE1:nt.PADDLE),st.bits&=~(1<<nt.PACK|1<<nt.TOTE|1<<nt.SKIRT),st.phase=t()*6,r[U?"sup":"kayak"].list.push(st.boat),U&&t()<.25){let ht=S(B,W,"deck",st);ht.scale=.7}return}};for(let A=0;A<c(18);A++)I(-80,760,-430,20,Nn,A%5>2);for(let A=0;A<c(13);A++)I(20,640,40,340,Nn,A%5>2);return o}step1(t,e){let n=t.w;t.u+=t.dir*t.sp*e,t.u>n.len-.5?(t.u=n.len-.5,t.dir=-1):t.u<.5&&(t.u=.5,t.dir=1);let s=G4(n,t.u,this.pt),r=s.dx*t.dir,o=s.dz*t.dir,a=s.x-o*t.side,l=s.z+r*t.side,c=Math.atan2(r,o);if(!e)t.yaw=c;else{let h=Math.atan2(Math.sin(c-t.yaw),Math.cos(c-t.yaw));t.yaw+=h*Math.min(1,e*5)}t.x=a,t.z=l,t.phase+=t.sp*e*(t.bike?1.5:t.run?2.6:4.1),t.phase>628&&(t.phase-=628.3185)}update(t,e,n){let s=n.position.x,r=n.position.z;for(let o of this.people)if(o.w){if(this.step1(o,t),Math.hypot(o.x-s,o.z-r)<330&&(o.y=F.gh(o.x,o.z)),o.bike){let a=o.bike;a.x=o.x,a.z=o.z,a.y=o.y,a.yaw=o.yaw}}else if(o.drift){let a=o.sp/o.drift,l=e*a+o.phase0||(o.phase0=o.phase,e*a+o.phase),c=Math.sin(l),h=Math.cos(l);o.dirX===void 0&&(o.dirX=Math.sin(o.yaw),o.dirZ=Math.cos(o.yaw),o.y0=o.yaw),o.x=o.at0[0]+o.dirX*c*o.drift,o.z=o.at0[1]+o.dirZ*c*o.drift;let d=o.y0+(h<0?li:0),u=Math.atan2(Math.sin(d-o.yaw),Math.cos(d-o.yaw));o.yaw+=u*Math.min(1,t*1.2),o.phase+=t*1.7,o.boat&&(o.y=Nn+Math.sin(e*1.1+o.drift)*.02,Object.assign(o.boat,{x:o.x,y:o.y,z:o.z,yaw:o.yaw}))}else if(o.jog)if(o.ring){o.phase+=t*7;let a=o.phase*.16;o.x=o.ring[0]+Math.cos(a)*o.ring[2],o.z=o.ring[1]+Math.sin(a)*o.ring[2],o.y=F.h(o.x,o.z),o.yaw=-a}else o.phase+=t*5;for(let o of this.fly){o.t+=t;let a=o.T+1.1,l=Math.floor(o.t/a),c=Math.min(1,(o.t-l*a)/o.T),h=l%2?o.B:o.A,d=l%2?o.A:o.B;o.d.x=Ct(h.x,d.x,c),o.d.z=Ct(h.z,d.z,c),o.d.y=Ct(h.y,d.y,c)+1.15+Math.sin(c*li)*1.4,o.d.yaw=o.t*14,h.raise=0,h.phase=o.t}for(let o of this.dogs)this.dogStep(o,t)}dogStep(t,e){let n=(r,o,a)=>{let l=r-t.x,c=o-t.z,h=Math.hypot(l,c);if(h<.35)return t.move+=(0-t.move)*Math.min(1,e*6),h;let d=Math.min(a,h*2.2);t.x+=l/h*d*e,t.z+=c/h*d*e;let u=Math.atan2(l,c),f=Math.atan2(Math.sin(u-t.yaw),Math.cos(u-t.yaw));return t.yaw+=f*Math.min(1,e*7),t.move+=(Math.min(1,d/2.4)-t.move)*Math.min(1,e*6),t.phase+=e*(3+d*2.6),h};t.t-=e;let s=t.ow;if(t.kind==="heel"){let r=Math.sin(s.yaw),o=Math.cos(s.yaw);n(s.x+o*t.off+r*.5,s.z-r*t.off+o*.5,3.4),t.set||(t.set=1,t.x=s.x+o*t.off,t.z=s.z-r*t.off,t.yaw=s.yaw)}else if(t.kind==="chase")n(s.x+1,s.z+.8,6.5);else if(t.kind==="roam"){if(t.t<0){t.t=2+Math.random()*5;let o=Math.random()*6.28,a=2+Math.random()*8;t.aim=[s.x+Math.cos(o)*a,s.z+Math.sin(o)*a],F.canWalk(...t.aim)||(t.aim=[s.x+1,s.z]),t.sniff=0,t.nx=Math.random()<.5?1:0}let r=n(t.aim[0],t.aim[1],3.8);t.sniff=(t.sniff||0)+((r<.5&&t.nx?1:0)-(t.sniff||0))*Math.min(1,e*5),t.sit=r<.5&&!t.nx?1:0}else if(t.kind==="deck"){t.x=s.x+Math.sin(s.yaw)*.85,t.z=s.z+Math.cos(s.yaw)*.85,t.y=s.y+.1,t.yaw=s.yaw,t.sit=1;return}else{t.sit=1;return}t.y=F.gh(t.x,t.z,t.y+.5)}sync(t,e){let n={low:200,mid:280,high:380}[this.e.q.name];for(let[s,r]of Object.entries(this.things))r.fill(t,e,s==="disc"?120:n)}},x1=[-43,234];function v1(i){let t=i.name==="low"?160:520,e=Ce(9),n=new Float32Array(t*4);for(let a=0;a<n.length;a++)n[a]=e();let s=new qe;s.setAttribute("position",new Lt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]),s.setAttribute("iG",new Te(n,4)),s.instanceCount=t;let r=ge({transparent:!0,depthWrite:!1,blending:Xs,vs:"attribute vec4 iG;varying vec2 vU;varying float vA;void main(){vec3 S=vec3(34.,7.,34.);vec3 p=iG.xyz*S+vec3(uTime*.35+sin(uTime*.31+iG.w*40.)*.6,sin(uTime*.4+iG.w*70.)*.5,cos(uTime*.27+iG.w*50.)*.6);p.xz=mod(p.xz-uEye.xz,S.xz)-S.xz*.5+uEye.xz;float gy=hAt(p.xz);p.y=gy+.3+mod(p.y,S.y);vec4 v=viewMatrix*vec4(p,1.);float d=-v.z;vec3 I=normalize(p-cameraPosition);vA=pow(max(dot(I,uSun),0.),3.)*smoothstep(1.,3.,d)*(1.-smoothstep(10.,17.,d))*texture(tBake,wuv(p.xz)).r*(.5+.5*sin(uTime*(1.+iG.w*2.)+iG.w*90.));v.xy+=position.xy*(.007+.012*iG.w);vU=position.xy;gl_Position=projectionMatrix*v;}",fs:"varying vec2 vU;varying float vA;void main(){float a=exp(-dot(vU,vU)*3.)*vA;gl_FragColor=vec4(uSunCol*a*1.1,1.);}"}),o=new jt(s,r);return o.frustumCulled=!1,o.renderOrder=12,o}var Ti={img:null,W:0,H:0,can:null};async function y1(i){try{let t=new Image;t.decoding="async",t.src=i,await t.decode();let e=Ti.W=t.naturalWidth,n=Ti.H=t.naturalHeight,s=document.createElement("canvas");s.width=e,s.height=n;let r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(t,0,0);let o=r.getImageData(0,0,e,n).data,a=e*n,l=new Uint8Array(a),c=e>>1,h=n>>1,d=new Uint8Array(c*h*4);for(let f=0;f<a;f++){let p=o[f*4],b=o[f*4+1],v=o[f*4+2],y=(p+b+v)/3;l[f]=y<88&&b>=v-1&&b>=p-4?255:0}for(let f=0;f<h;f++)for(let p=0;p<c;p++){let b=0,v=0,y=0,S=0;for(let[_,x]of[[0,0],[1,0],[0,1],[1,1]]){let m=(f*2+x)*e+p*2+_;b+=o[m*4],v+=o[m*4+1],y+=o[m*4+2],S+=l[m]}b/=4,v/=4,y/=4;let w=(b+v+y)/3,g=(f*c+p)*4;d[g]=mt((b-v+5)/20,0,1)*mt((w-95)/35,0,1)*255,d[g+1]=mt((w-132)/38,0,1)*mt(1.4-(b-y)/40,0,1)*255,d[g+2]=w,d[g+3]=S/4}let u=new Rn(d,c,h);u.minFilter=rn,u.magFilter=ye,u.generateMipmaps=!0,u.anisotropy=4,u.needsUpdate=!0,qt.tPhoto.value=u,Ti.img=s,Ti.can=l}catch{Ti.img=null;let e=new Rn(new Uint8Array([0,0,100,0]),1,1);e.needsUpdate=!0,qt.tPhoto.value=e}}var Ic=class{constructor(t,e){this.r=t,this.q=e;let n=In,s=ye,r=l=>new Le(4,4,Object.assign({type:n,minFilter:s,magFilter:s,depthBuffer:!1},l));this.scene=r({depthBuffer:!0,samples:e.msaa,depthTexture:new Cn(4,4,mn)}),this.ao=r({type:En}),this.ao2=r({type:En}),this.sh=r(),this.sh2=r(),this.dof=r(),this.mips=Array.from({length:e.bloom},()=>r()),this.ups=Array.from({length:Math.max(0,e.bloom-1)},()=>r()),this.exposure=1,this.v=new de;let o="uniform sampler2D tD;uniform mat4 uIP;uniform vec2 uNF;float lin(float d){return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x));}vec3 vp(vec2 uv){float d=texture(tD,uv).r;vec4 c=uIP*vec4(uv*2.-1.,d*2.-1.,1.);return c.xyz/c.w;}",a={tD:{value:null},uIP:{value:new Me},uNF:{value:new gt(.1,4e3)},uPx:{value:new gt}};this.mAO=si(o+`uniform vec2 uPx;uniform mat4 uP;float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
      void main(){float d0=texture(tD,vUv).r;if(d0>=.99999){gl_FragColor=vec4(1.);return;}vec3 p=vp(vUv);float z=-p.z;if(z>60.){gl_FragColor=vec4(1.);return;}vec3 dx=vp(vUv+vec2(uPx.x,0.))-p,dx2=p-vp(vUv-vec2(uPx.x,0.)),dy=vp(vUv+vec2(0.,uPx.y))-p,dy2=p-vp(vUv-vec2(0.,uPx.y));dx=abs(dx.z)<abs(dx2.z)?dx:dx2;dy=abs(dy.z)<abs(dy2.z)?dy:dy2;vec3 n=normalize(cross(dx,dy));
      float R=mix(.55,2.2,clamp(z/60.,0.,1.));float o=0.,a0=ign(gl_FragCoord.xy)*6.283;for(int i=0;i<12;i++){float fi=float(i)+.5;float r=sqrt(fi/12.)*R,a=a0+fi*2.39996;vec2 off=vec2(cos(a),sin(a))*r*vec2(uP[0][0],uP[1][1])*.5/z;vec3 s=vp(vUv+off)-p;float l=length(s);o+=max(dot(s/max(l,1e-4),n)-.10-.02*z/20.,0.)*smoothstep(R*1.6,R*.3,l);}
      float ao=1.-clamp(o/12.*2.3,0.,1.);gl_FragColor=vec4(mix(ao,1.,smoothstep(22.,60.,z)),0.,0.,1.);}`,Object.assign({uP:{value:new Me}},a)),this.mAOb=si(o+"uniform sampler2D t;uniform vec2 uPx;void main(){float z=lin(texture(tD,vUv).r),s=0.,w=0.;for(int y=-2;y<=1;y++)for(int x=-2;x<=1;x++){vec2 u=vUv+(vec2(x,y)+.5)*uPx;float k=exp(-abs(lin(texture(tD,u).r)-z)/(z*.03+.05));s+=texture(t,u).r*k;w+=k;}gl_FragColor=vec4(s/max(w,1e-4),0.,0.,1.);}",Object.assign({t:{value:null}},a)),this.mSh=si("uniform sampler2D tS,tD;uniform vec2 uC;uniform float uAsp;void main(){float d=texture(tD,vUv).r;vec3 c=min(texture(tS,vUv).rgb,vec3(9.));vec2 e=(vUv-uC)*vec2(uAsp,1.);gl_FragColor=vec4(c*step(.99999,d)*exp(-dot(e,e)*3.2),1.);}",{tS:{value:null},tD:{value:null},uC:{value:new gt},uAsp:{value:1}}),this.mShB=si("uniform sampler2D t;uniform vec2 uC;uniform float uL;void main(){vec2 d=(uC-vUv)*uL/12.;float j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));vec2 u=vUv+d*j;vec3 s=vec3(0.);float w=1.,W=0.;for(int i=0;i<12;i++){s+=texture(t,clamp(u,0.,1.)).rgb*w;W+=w;w*=.93;u+=d;}gl_FragColor=vec4(s/W,1.);}",{t:{value:null},uC:{value:new gt},uL:{value:1}}),this.mDn=si("uniform sampler2D t;uniform vec2 p;uniform float uF;vec3 s(vec2 o){vec3 c=texture(t,vUv+o*p).rgb;if(uF>.5){c=min(c,vec3(40.));c/=1.+max(c.r,max(c.g,c.b))*.12;}return c;}void main(){vec3 c=s(vec2(0.))*4.+s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.));c=c*.6+(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,-2.))+s(vec2(0.,2.)))*.8;c/=8.;gl_FragColor=vec4(c,1.);}",{t:{value:null},p:{value:new gt},uF:{value:0}}),this.mUp=si("uniform sampler2D a,b;uniform vec2 p;uniform float k;void main(){vec3 c=vec3(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)c+=texture(b,vUv+vec2(x,y)*p).rgb*(x==0?2.:1.)*(y==0?2.:1.);gl_FragColor=vec4(texture(a,vUv).rgb+c/16.*k,1.);}",{a:{value:null},b:{value:null},p:{value:new gt},k:{value:1}}),this.mDof=si(o+"uniform sampler2D tS;uniform vec2 uPx;uniform float uFoc,uAp;float coc(float z){return clamp(abs(z-uFoc)/max(z,.3)*uAp,0.,1.);}void main(){float z=lin(texture(tD,vUv).r);float c0=coc(z);vec3 s=texture(tS,vUv).rgb;float w=1.;for(int i=0;i<42;i++){float fi=float(i)+.5;float r=sqrt(fi/42.);float a=fi*2.39996;vec2 u=vUv+vec2(cos(a),sin(a))*r*uPx*15.;float zz=lin(texture(tD,u).r);float c=coc(zz);if(zz>z)c=min(c,c0*1.2);float k=smoothstep(r-.12,r+.05,c);vec3 q=min(texture(tS,u).rgb,vec3(14.));s+=q*k;w+=k;}gl_FragColor=vec4(s/w,1.);}",Object.assign({tS:{value:null},uFoc:{value:10},uAp:{value:1}},a)),this.mF=si(`uniform sampler2D tS,tAO,tB,tR;uniform vec4 uK;uniform vec2 uC;uniform float uNt,uEx,uT,uVig,uGr,uCA;uniform vec2 uPx;
      vec3 film(vec3 x){ /* filmic curve on a wider working space, so strong color rolls to white instead of clipping */
        mat3 A=mat3(.86,.055,.03,.105,.90,.095,.035,.045,.875);mat3 B=mat3(1.174,-.0705,-.0327,-.1307,1.1295,-.1181,-.0433,-.059,1.1508);x=A*x;x=(x*(2.35*x+.035))/(x*(2.13*x+.62)+.13);return clamp(B*x,0.,1.);}
      void main(){vec2 c=vUv-.5;vec3 s;if(uCA>0.){s.r=texture(tS,vUv+c*uCA).r;s.g=texture(tS,vUv).g;s.b=texture(tS,vUv-c*uCA).b;}else s=texture(tS,vUv).rgb;
        if(uK.x>.5)s*=mix(1.,texture(tAO,vUv).r,.85);vec3 sh=uK.y>0.?texture(tR,vUv).rgb*uK.y:vec3(0.);s+=sh*vec3(1.,.82,.58);if(uK.z>0.)s=mix(s,texture(tB,vUv).rgb,uK.z);s*=uEx;
        s*=1.-uVig*smoothstep(.12,.85,dot(c,c)*2.);vec3 o=film(s);o=pow(o,vec3(1./2.2));float l=dot(o,vec3(.299,.587,.114));
        o+=(vec3(-.012,.004,.030)*(1.-smoothstep(0.,.42,l))+vec3(.020,.006,-.022)*smoothstep(.45,.95,l));o=mix(vec3(dot(o,vec3(.299,.587,.114))),o,1.05);o=mix(o,o*o*(3.-2.*o),.38);{float w=max(o.r,max(o.g,o.b)),lo=dot(o,vec3(.3,.59,.11));o=mix(o,vec3(lo)*vec3(.90,1.,1.14),uNt*.42*(1.-smoothstep(.30,.62,w)));}
        vec2 q=gl_FragCoord.xy+fract(uT*7.13)*311.;vec3 g3=fract(vec3(q.xyx)*.1031);g3+=dot(g3,g3.yzx+33.33);o+=(fract((g3.x+g3.y)*g3.z)-.5)*uGr;gl_FragColor=vec4(o,1.);}`,{tS:{value:null},tAO:{value:null},tB:{value:null},tR:{value:null},uK:{value:new de},uC:{value:new gt},uNt:{value:0},uEx:{value:1},uT:{value:0},uVig:{value:.28},uGr:{value:.028},uCA:{value:0},uPx:{value:new gt}}),this.uD=a}size(t,e){if(this.w===t&&this.h===e)return;this.w=t,this.h=e,this.scene.setSize(t,e);let n=t>>1,s=e>>1;this.ao.setSize(n,s),this.ao2.setSize(n,s),this.sh.setSize(t>>2||1,e>>2||1),this.sh2.setSize(t>>2||1,e>>2||1);let r=n,o=s;this.mips.forEach((a,l)=>{a.setSize(Math.max(1,r),Math.max(1,o)),this.ups[l]&&this.ups[l].setSize(Math.max(1,r),Math.max(1,o)),r>>=1,o>>=1})}finish(t,e,n={}){let s=this.r,r=this.q,o=this.scene.texture,a=this.scene.depthTexture,l=this.w,c=this.h,h=(_,x)=>{for(let m in x)_.uniforms[m].value=x[m]};this.uD.tD.value=a,this.uD.uIP.value.copy(t.projectionMatrixInverse),this.uD.uNF.value.set(t.near,t.far);let d=o;r.ao&&(this.uD.uPx.value.set(1/l,1/c),this.mAO.uniforms.uP.value.copy(t.projectionMatrix),Yn(s,this.mAO,this.ao),this.uD.uPx.value.set(2/l,2/c),h(this.mAOb,{t:this.ao.texture}),Yn(s,this.mAOb,this.ao2)),n.focus&&r.dof&&((this.dof.width!==l||this.dof.height!==c)&&this.dof.setSize(l,c),this.uD.uPx.value.set(c/l/540,1/540),h(this.mDof,{tS:o,uFoc:n.focus,uAp:n.aperture??1}),Yn(s,this.mDof,this.dof),d=this.dof.texture);let u=this.v.set(t.position.x+Je.x*1e3,t.position.y+Je.y*1e3,t.position.z+Je.z*1e3,1).applyMatrix4(t.matrixWorldInverse),f=u.z<0;u.applyMatrix4(t.projectionMatrix);let p=u.x/u.w*.5+.5,b=u.y/u.w*.5+.5,v=-t.matrixWorldInverse.elements[2]*Je.x-t.matrixWorldInverse.elements[6]*Je.y-t.matrixWorldInverse.elements[10]*Je.z,y=0;r.shafts&&f&&(y=Math.max(0,Math.min(1,(v-.35)/.45))*.26*(1-Gt.night),y>0&&(this.mSh.uniforms.uC.value.set(p,b),h(this.mSh,{tS:o,tD:a,uAsp:l/c}),Yn(s,this.mSh,this.sh),this.mShB.uniforms.uC.value.set(p,b),h(this.mShB,{t:this.sh.texture,uL:.3}),Yn(s,this.mShB,this.sh2),h(this.mShB,{t:this.sh2.texture,uL:.85}),Yn(s,this.mShB,this.sh)));let S=null;if(this.mips.length){let _=d,x=l,m=c;this.mips.forEach((M,E)=>{this.mDn.uniforms.p.value.set(1/x,1/m),h(this.mDn,{t:_,uF:E?0:1}),Yn(s,this.mDn,M),_=M.texture,x=M.width,m=M.height});for(let M=this.mips.length-2;M>=0;M--){let E=this.ups[M],T=M===this.mips.length-2?this.mips[M+1]:this.ups[M+1];this.mUp.uniforms.p.value.set(1/T.width,1/T.height),h(this.mUp,{a:this.mips[M].texture,b:T.texture,k:1.05}),Yn(s,this.mUp,E)}S=this.ups[0].texture}let w=(n.exposure??1)*Gt.ex*(.8-.36*(1-Gt.night)*Math.pow(Math.max(0,v),3));this.exposure=n.snap?w:this.exposure+(w-this.exposure)*.06;let g=Math.max(1,this.mips.length);this.mF.uniforms.uK.value.set(r.ao?1:0,y,S?.11/(g*.62)*1:0,0),h(this.mF,{tS:d,tAO:this.ao2.texture,tB:S,tR:this.sh.texture,uNt:Gt.night,uEx:this.exposure,uT:n.still?0:qt.uTime.value%10,uVig:n.vignette??.3,uGr:n.grain??.024,uCA:n.ca??0}),Yn(s,this.mF,e||null)}};var _1=[[178,168,148,41,46,51,2,3,3.6],[133,133,128,36,43,51,2,3,3.6],[117,82,66,33,36,41,2,3,3.6],[199,196,186,43,54,64,2,3,3.6],[107,122,133,33,56,76,0,3,3.6],[41,46,51,18,26,36,0,3,3.6],[184,184,176,36,51,64,1,6,3.3],[143,115,87,36,38,43,2,3,3.6],[219,224,230,76,115,148,1,7,3.4],[204,189,163,107,102,92,3,2.6,30],[204,217,224,69,92,110,1,9,4.2],[230,235,235,204,214,219,5,3,3.6],[61,84,107,33,54,74,0,1.6,3.6],[168,186,199,133,153,168,3,1.6,40],[46,51,59,13,18,26,1,4,3.4],[76,102,122,31,51,69,0,1.6,4.2],[117,135,148,33,51,69,3,5,3.4],[107,138,148,36,71,84,0,1.6,3.5],[122,153,168,38,79,117,1,3,3.6],[214,217,214,61,87,107,3,4.2,3.2],[153,184,199,61,102,128,0,1.6,4],[214,232,237,178,209,219,3,1.8,40],[204,194,168,51,66,76,1,5,3.3],[214,201,168,51,76,87,1,4,3.4],[184,186,184,23,33,43,0,5.5,3.4],[224,230,232,46,92,117,1,6,3.4],[204,214,219,33,61,84,1,9,4.2],[214,219,222,26,48,71,4,3.4,3.5],[214,204,178,26,56,82,3,7,30],[178,140,125,51,64,74,2,3.2,3.3],[107,74,66,23,23,26,2,2.4,3.9],[189,176,153,26,26,28,2,3,3.9],[61,56,51,51,51,51,5,3,3.6],[51,69,84,13,28,46,0,2.4,3.6],[189,204,214,46,82,112,1,4,3.5],[168,112,89,46,38,36,2,4.5,7],[178,128,105,102,69,56,3,2.2,9],[194,178,145,51,48,43,2,3.4,4],[189,168,128,61,51,38,3,2.4,9],[184,189,194,178,178,178,5,3,3.6],[209,204,189,33,36,38,1,9,3.2],[143,153,158,18,31,43,1,6,4.1],[97,84,76,38,41,46,2,3,3.6],[56,82,107,23,41,56,0,1.8,4.2]],M1="0 140 0 232 10 11098 2922 -215 -87 -7 -76 -116 -59 -27 54 -65 -33 -149 258 40 26 -27 42 368 212 6 140 0 241 4 12025 -5469 -437 -190 -200 458 437 191 3 201 0 169 21 13293 -6569 -21 47 -197 -137 -36 79 70 15 -19 41 120 8 94 90 -97 -42 -46 112 -121 -27 -87 -40 45 -27 -55 -97 -146 351 62 28 86 -164 207 58 -43 217 72 31 219 -476 6 201 0 111 16 12860 -7143 69 -160 -143 -61 30 -72 -82 -36 -74 172 37 16 -25 57 49 21 -13 31 -149 -44 -71 205 265 120 73 -199 -42 -18 20 -46 6 157 0 202 4 13106 -4017 -590 -259 -167 382 590 258 6 159 0 101 4 13954 -4557 286 -649 -193 -85 -287 649 0 119 0 113 16 15324 -4731 -309 -123 -160 125 -40 78 86 115 -107 122 -195 499 4 61 197 62 141 129 267 123 420 -831 -69 -72 -41 -176 -110 -55 -29 36 0 119 113 149 21 14829 -4154 40 270 70 0 0 -80 80 40 40 -60 10 80 70 50 -60 10 -100 -70 0 70 150 60 40 0 -10 -60 200 50 260 -590 -140 -160 -410 -140 -120 230 30 100 -100 50 0 119 113 149 5 15189 -3694 50 40 50 0 20 -70 -120 -30 0 119 113 149 5 14839 -4414 -40 120 60 10 30 -30 10 -90 0 119 113 149 4 14799 -3824 0 50 80 -10 10 -70 0 119 113 149 4 14719 -4014 80 -30 -10 -60 -50 10 0 119 113 149 7 14679 -3854 40 30 50 0 0 -70 -20 0 -20 -80 -40 0 0 119 149 414 17 14949 -4404 40 40 180 80 0 90 -100 210 0 80 220 110 70 0 220 -510 40 -40 0 -40 -80 -60 -30 -70 -400 -170 -40 0 -30 30 -90 200 7 82 0 157 11 16163 -4005 109 -249 -69 -30 20 -45 -112 -49 -17 38 -184 -80 -224 511 198 86 144 -68 64 -145 7 82 157 395 17 15696 -3900 110 50 80 0 160 -80 40 -110 30 0 60 -80 0 -70 70 -20 -10 -60 -30 -10 0 -60 -40 -20 -70 0 -10 20 -180 -70 -200 440 7 82 395 438 18 15746 -3990 30 30 0 50 80 40 80 0 110 -60 40 -110 40 -10 50 -140 70 -20 -10 -60 -30 -10 0 -60 -40 -20 -70 0 -10 20 -180 -70 -160 350 7 82 438 480 5 15746 -3990 20 30 40 0 -10 -110 -40 0 7 82 480 646 4 15756 -4060 0 100 50 0 0 -100 6 126 0 207 6 15396 -5677 -134 316 242 103 170 -424 -257 -126 -50 116 6 159 0 197 4 15544 -6502 295 -665 -354 -157 -295 665 7 123 0 187 4 16087 -6549 190 -433 -360 -157 -190 432 6 136 0 163 20 15486 -7375 760 330 100 -60 90 -220 -50 -160 -480 -180 -20 120 50 90 70 -20 0 60 100 10 40 50 -60 10 -50 110 -110 -40 10 -120 -220 -90 130 -230 -150 -50 -100 100 6 136 163 252 12 15886 -7545 60 100 60 -30 10 60 130 60 -60 10 -70 200 270 100 150 -280 -20 -130 -450 -210 -60 0 6 136 252 389 15 16026 -7145 260 100 20 -60 40 0 90 -220 0 -100 -20 -30 -50 -40 -170 -20 -30 70 -50 40 0 50 30 10 -60 0 -50 110 6 136 389 434 15 16136 -7255 20 10 -20 120 20 30 60 0 70 -110 50 -150 40 0 0 -40 -60 -10 -30 20 -30 -30 -40 0 0 50 -60 30 7 140 0 237 24 14751 -11806 -456 -201 -127 317 470 140 122 -37 -101 135 258 0 -42 105 73 29 44 -218 -92 -36 28 -39 119 72 13 -157 -123 -50 -57 142 -175 -66 -80 27 12 52 -54 -21 -43 -77 -154 -28 55 -136 272 100 2 140 0 207 8 15855 -11732 109 -275 -203 -81 -24 59 29 11 -89 226 107 62 11 -26 6 158 0 85 4 19380 -11635 489 158 90 -275 -490 -159 2 271 0 178 12 20304 -9468 -341 -105 -89 239 91 26 26 -43 254 74 -10 34 77 22 29 -99 22 6 26 -166 -75 -22 1 77 0 231 14 17355 -4409 -108 252 370 165 24 -82 -44 -18 13 -41 28 10 136 -496 -113 -36 -22 73 -160 -54 -50 157 -25 -8 -28 86 2 69 0 210 4 17672 -5395 -220 671 329 108 219 -671 1 159 0 189 4 19017 -4010 548 186 121 -356 -548 -186 1 159 189 685 9 19057 -4016 220 90 100 0 280 -160 20 -90 -50 -30 -130 0 -350 -110 -90 240 1 159 685 783 9 19067 -4006 190 70 110 10 290 -160 20 -90 -50 -30 -120 10 -350 -110 -90 230 7 178 0 138 4 19209 -4604 598 191 118 -371 -598 -191 6 129 0 258 4 20487 -2284 -811 -258 -109 344 810 258 6 129 258 561 13 19700 -2383 -80 130 120 90 140 70 280 90 70 -10 30 -90 70 -30 30 -80 -10 -100 -520 -170 -50 0 -30 80 2 124 0 237 4 19039 -2763 -386 -129 -114 341 387 129 0 123 0 96 4 18936 -2412 399 130 120 -365 -399 -130 3 119 0 310 21 18146 -393 110 40 70 0 0 -20 90 10 40 50 70 20 0 20 160 20 210 -650 -10 -100 -60 -10 -20 -30 -170 10 -90 -20 -40 120 -70 70 -10 140 -20 20 -90 -30 -80 10 3 119 310 559 15 18466 -453 0 120 60 60 120 10 70 -70 180 -570 0 -50 -70 -80 -140 0 -50 40 -20 130 -30 30 -20 120 -30 30 0 60 19 119 559 1463 11 18466 -433 10 110 50 50 120 10 70 -70 90 -290 -10 -120 -40 -90 -70 0 -100 80 -50 80 19 119 1463 1473 -4 18682 -224 179 -576 -260 -81 -179 576 0 0 1543 0 0 1468 0 0 1468 0 0 1543 19 119 1263 1540 4 18515 -379 0 80 80 0 0 -80 39 119 1540 1720 -6 18571 -339 -8 -14 -16 0 -8 14 8 14 16 0 -13 0 1720 -6 12 1720 7 12 1720 13 0 1720 7 -11 1720 -6 -11 1720 0 127 0 214 4 19669 111 253 -795 -762 -243 -253 796 3 118 0 122 4 20173 -1598 -517 -167 -169 523 517 166 3 118 122 386 4 20004 -1071 176 -528 -516 -172 -176 528 3 118 386 464 24 19512 -1235 130 30 10 -40 30 0 10 50 80 30 60 0 10 -20 110 10 60 -160 10 -100 50 0 -20 -70 50 -10 0 -40 -150 -20 -10 40 -30 10 -30 -80 -250 -20 -50 110 0 80 -30 20 -40 110 1 138 0 580 14 20181 -326 -53 -13 -174 540 783 256 180 -546 -43 -13 14 -47 -172 -75 -7 26 -98 -33 10 -28 -209 -33 8 -26 -226 -49 15 138 580 2160 13 20128 -339 -70 212 60 184 712 -231 -114 -50 -7 26 -98 -33 10 -28 -209 -33 8 -26 -17 -4 -209 -45 -13 41 1 127 0 136 4 19887 458 -261 783 783 261 261 -783 1 127 136 184 16 19784 827 180 60 -40 110 0 70 40 30 120 20 40 40 170 10 60 -160 200 50 70 -200 -10 -80 40 -20 0 -40 -770 -240 -100 290 1 127 184 663 18 19834 687 90 0 90 60 90 -10 60 20 40 50 120 30 60 50 150 50 70 -20 20 -60 -10 -80 40 -20 -20 -50 -80 -10 -620 -220 -50 0 -10 20 6 102 0 262 10 19807 2448 258 82 160 -500 -117 -37 96 -301 -666 -212 -253 791 263 84 54 -169 262 83 24 87 0 192 4 18502 1159 -251 752 725 242 251 -752 24 87 192 288 17 18451 1371 10 40 140 40 20 30 -50 90 -40 190 -80 90 0 40 20 20 70 -20 270 90 30 40 170 40 200 -600 0 -70 -660 -220 -60 10 24 87 288 452 14 18451 1351 40 30 140 30 30 30 270 70 0 60 -110 280 -20 130 40 40 170 40 200 -600 0 -70 -660 -220 -60 10 24 87 452 891 4 19001 1321 -176 528 231 77 176 -528 24 87 891 1255 6 18911 1711 200 50 100 -300 0 -70 -210 -50 -90 280 43 114 0 1078 4 18584 902 799 254 110 -346 -799 -254 43 114 1078 1230 18 18594 909 530 170 60 0 40 -80 60 -10 30 -80 50 -10 10 20 80 10 20 -110 -60 0 0 -30 -70 -30 -480 -130 -10 60 -60 30 -20 70 -150 -20 41 91 0 1186 4 17901 216 576 182 119 -376 -576 -183 41 -23 0 1210 4 17824 684 524 174 129 -391 -523 -173 10 76 0 120 -4 17788 908 466 145 -275 765 -564 -184 0 0 120 0 0 120 7 -19 120 9 -18 120 10 76 120 240 -4 17788 908 466 145 -268 746 -562 -183 1 0 240 0 0 240 8 -24 240 13 -22 240 10 76 240 360 -4 17789 908 465 145 -260 722 -557 -181 3 1 360 0 0 360 10 -27 360 16 -25 360 10 76 360 480 -4 17792 909 462 144 -250 695 -551 -179 4 2 480 0 0 480 10 -28 480 19 -25 480 10 76 480 600 -4 17796 911 458 142 -240 667 -542 -176 6 2 600 0 0 600 11 -30 600 22 -26 600 10 76 600 720 -4 17802 913 452 140 -229 637 -531 -172 9 2 720 0 0 720 11 -32 720 25 -27 720 10 76 720 840 -4 17811 915 443 138 -218 605 -517 -167 11 4 840 0 0 840 12 -32 840 29 -26 840 10 76 840 960 -4 17822 919 432 134 -206 573 -500 -161 13 4 960 0 0 960 12 -33 960 31 -27 960 10 76 960 1080 -4 17835 923 419 130 -194 540 -481 -155 17 5 1080 0 0 1080 12 -35 1080 35 -27 1080 10 76 1080 1200 -4 17852 928 402 125 -182 505 -458 -147 19 6 1200 0 0 1200 13 -35 1200 38 -26 1200 10 76 1200 1320 -4 17871 934 383 119 -169 470 -433 -138 23 7 1320 0 0 1320 13 -35 1320 42 -26 1320 10 76 1320 1440 -4 17894 941 360 112 -156 435 -404 -129 25 8 1440 0 0 1440 13 -36 1440 45 -26 1440 10 76 1440 1560 -4 17919 949 335 104 -143 399 -372 -119 29 9 1560 0 0 1560 13 -37 1560 49 -25 1560 10 76 1560 1680 -4 17948 958 306 95 -130 362 -336 -107 33 10 1680 0 0 1680 13 -38 1680 52 -25 1680 11 76 0 120 -4 17417 1629 15 5 -10 21 -16 -5 9 -17 120 9 -17 120 9 -18 120 10 -18 120 11 76 120 240 -4 17426 1612 15 5 -10 20 -15 -5 13 -23 240 14 -23 240 13 -22 240 13 -22 240 11 76 240 360 -4 17439 1589 16 5 -11 21 -15 -5 17 -24 360 16 -24 360 16 -25 360 16 -25 360 11 76 360 480 -4 17456 1565 15 5 -11 20 -15 -5 19 -25 480 19 -26 480 19 -25 480 19 -25 480 11 76 480 600 -4 17475 1540 15 4 -11 21 -15 -5 22 -27 600 22 -26 600 22 -26 600 22 -26 600 11 76 600 720 -4 17497 1513 15 5 -11 21 -15 -5 25 -26 720 25 -26 720 26 -27 720 25 -27 720 11 76 720 840 -4 17522 1487 15 5 -10 20 -16 -5 28 -27 840 28 -27 840 28 -26 840 29 -26 840 11 76 840 960 -4 17550 1460 15 5 -10 21 -15 -5 31 -27 960 32 -27 960 31 -27 960 31 -27 960 11 76 960 1080 -4 17581 1433 16 5 -11 21 -15 -5 35 -26 1080 34 -26 1080 35 -27 1080 35 -27 1080 11 76 1080 1200 -4 17616 1407 15 5 -10 20 -15 -5 38 -27 1200 39 -27 1200 39 -26 1200 38 -26 1200 11 76 1200 1320 -4 17654 1380 16 5 -10 21 -16 -5 42 -26 1320 41 -26 1320 41 -26 1320 42 -26 1320 11 76 1320 1440 -4 17696 1354 15 5 -10 21 -15 -5 45 -26 1440 46 -26 1440 46 -26 1440 45 -26 1440 11 76 1440 1560 -4 17741 1328 16 5 -10 21 -16 -5 49 -25 1560 48 -25 1560 49 -25 1560 49 -25 1560 11 76 1560 1680 -4 17790 1303 15 5 -9 21 -16 -5 52 -25 1680 52 -25 1680 52 -25 1680 53 -25 1680 11 76 1680 1810 -4 17981 968 12 4 -148 328 -11 -4 40 12 1720 39 12 1720 61 -26 1810 61 -26 1810 42 68 0 247 10 16874 694 -490 -160 -182 577 99 64 476 135 56 -231 -61 -38 80 -100 54 25 118 -169 42 68 247 365 15 16212 1104 330 70 40 -90 50 -20 0 70 150 30 20 -110 -40 -10 -10 -40 50 -50 110 0 80 -110 10 -70 -220 -120 -400 -110 1 68 0 231 9 16854 1158 -27 -8 20 -65 215 -295 -172 -123 -527 -168 -218 689 426 81 216 93 25 116 0 241 4 16330 -64 228 -679 -366 -123 -228 679 25 116 241 721 14 16074 -255 90 40 0 90 90 40 60 -10 160 -530 40 -40 -10 -100 -210 -70 -70 0 -10 90 -40 50 -10 120 -80 220 25 116 721 1047 14 16074 -255 90 40 0 90 90 40 60 -10 160 -530 40 -60 -10 -80 -210 -70 -70 0 -10 90 -30 30 -20 140 -80 220 7 110 0 56 4 16680 -1092 188 -597 -194 -61 -188 597 5 109 0 140 4 17253 -859 126 -393 -342 -110 -126 393 8 109 140 640 4 17270 -854 126 -393 -342 -109 -126 393 8 109 640 1080 4 17240 -879 126 -393 -342 -110 -126 394 8 109 1100 1660 4 17266 -849 122 -381 -330 -106 -122 382 5 109 1080 1100 4 17231 -902 105 -328 -277 -89 -105 328 8 109 1660 1920 4 17241 -888 116 -363 -311 -100 -116 363 9 109 1920 2090 4 17228 -913 104 -325 -273 -87 -104 324 7 106 0 228 14 17700 -1297 -535 -171 -17 46 -98 -32 -24 73 373 118 -136 424 245 81 -22 68 173 79 61 -192 -94 -32 115 -392 -54 -19 0 87 0 91 6 18525 -1113 -372 -122 -33 101 72 23 -77 232 300 98 2 112 0 127 4 17810 -2246 -142 452 352 110 141 -453 7 96 0 124 20 17567 -2362 610 196 62 -187 -722 -242 -6 25 -67 -19 -43 149 -28 -10 -124 400 30 97 439 297 264 87 38 -116 -300 -93 14 -45 -51 -16 122 -392 -107 -35 -89 310 -155 -97 22 105 0 220 4 17980 -3123 -364 -117 -123 374 369 118 22 105 0 1400 5 17493 -2866 83 26 391 -241 13 -42 -364 -117 4 101 0 178 12 16871 -3430 -100 -33 -47 142 -30 -8 -29 90 -43 -15 -38 109 123 37 6 -19 563 164 78 -244 -505 -156 4 101 178 358 15 16594 -3143 80 30 70 -10 400 140 140 10 60 -240 -110 30 -30 -30 -100 0 -50 -50 -100 0 -60 -50 -200 0 -30 70 -50 0 4 101 358 557 15 16594 -3143 80 30 70 -10 400 140 140 10 60 -240 -50 0 -20 40 -40 0 -40 -30 -130 -20 -200 -80 -170 -10 -30 70 -50 0 7 99 0 168 4 17166 -2690 -650 -142 -122 557 650 142 6 95 0 979 11 16083 -2833 -20 460 10 40 40 0 -30 10 0 60 40 30 170 10 40 -240 -20 -420 -190 -20 0 22 0 278 8 15571 -3737 -170 328 388 179 477 -172 61 -116 -15 -42 -398 -173 -235 80 22 98 0 299 24 15040 -2507 60 0 120 70 40 0 -30 -80 100 30 20 50 40 10 -10 20 -60 -20 0 40 240 100 20 30 80 0 0 -70 40 0 -10 -270 -70 -70 -20 -140 -320 -160 -70 20 -90 190 -30 120 -50 70 22 98 299 1038 22 15040 -2517 60 10 120 70 40 0 -30 -80 100 30 20 50 40 10 -10 20 -60 -20 0 40 260 120 80 0 0 -220 -300 -130 -20 -40 50 -90 0 -60 -140 -70 -80 10 -80 230 -50 70 22 98 1038 1295 19 15040 -2517 60 10 120 70 40 0 -30 -80 100 30 20 50 40 10 -10 20 -60 -20 0 40 260 120 80 0 10 -120 -30 -120 -480 -210 -60 20 -10 60 -50 70 0 94 0 229 15 16046 -976 -553 -226 -73 235 54 20 -60 181 -12 247 64 18 -51 141 161 52 9 -27 51 15 139 -426 144 49 16 -55 32 10 0 127 0 180 6 15385 -1659 211 -465 -41 -18 18 -39 -594 -266 -228 503 3 66 0 195 12 14702 -1295 -75 30 94 491 21 29 70 -9 11 41 -6 45 -58 -5 -18 414 108 15 12 -574 -66 -265 42 64 0 61 14 13804 -825 -84 145 67 18 165 -9 25 78 -73 -22 -41 128 570 165 44 -143 166 48 3 -226 -48 -277 -58 -172 -82 -137 42 64 61 113 19 13770 -684 30 20 150 -10 50 120 210 90 -10 80 240 50 30 -130 170 40 10 -220 -40 -240 -70 -220 -80 -120 -40 0 -110 100 -80 20 -90 80 -230 120 -120 120 42 64 113 624 15 13770 -684 30 20 240 0 230 -120 90 -90 50 -20 110 -130 20 -80 -60 -100 -80 0 -90 80 -80 20 -90 80 -230 120 -120 120 23 131 0 142 17 13836 -2388 350 160 40 0 30 -80 60 -30 -20 50 10 80 150 50 30 60 40 0 70 -70 140 -320 0 -50 -360 -150 40 -140 -340 -130 -240 530 23 131 142 216 11 14296 -2488 -10 70 30 20 -10 190 170 60 10 50 90 -30 80 -180 0 -50 -240 -110 -70 -20 23 131 216 1236 7 14296 -2228 200 100 80 0 60 -220 -130 -90 -140 -30 -50 80 0 149 0 220 4 12967 -3714 451 201 137 -304 -451 -202 1 126 0 189 10 12465 -3007 663 301 199 -471 -376 -165 -154 355 -354 -154 162 -367 -379 -164 -191 433 439 210 2 139 0 151 4 12633 -3574 -190 433 353 155 190 -433 3 63 0 230 11 13468 -2005 -97 -45 -327 954 361 223 947 -559 -119 -157 -25 15 -165 -160 -241 -169 -252 -120 -71 -10 0 140 0 317 16 11919 2947 -384 -134 -146 446 209 76 43 -128 -35 -11 17 -45 -26 -9 41 -122 266 98 -35 99 32 13 -21 60 146 53 169 -349 -259 -90 3 10 0 257 4 15758 1733 -131 -43 -36 110 131 43 3 71 0 133 13 14760 7118 317 333 229 353 229 -306 224 -232 446 -345 285 -164 -475 -466 -282 -462 -222 334 -356 360 -433 300 -242 112 7 74 0 108 12 15534 8602 -609 -241 -75 189 81 33 -33 83 -26 -10 -45 114 40 16 -44 109 434 172 122 -306 79 31 7 74 108 148 20 14833 8901 370 150 60 0 110 -290 40 20 60 -10 50 -180 -600 -220 -50 160 20 40 40 10 0 140 290 100 20 40 -20 10 -270 -110 -10 -30 -70 0 0 100 -40 30 7 74 148 329 13 14893 8571 40 10 10 30 -10 100 360 150 50 0 30 -100 90 20 50 -110 0 -70 -50 -30 -470 -180 -60 20 7 74 329 370 4 15491 8582 -455 -184 -125 308 455 185 7 74 370 414 7 15113 8781 40 20 50 -10 90 -230 -10 -60 -80 0 -90 220 6 54 0 248 4 16577 9362 -788 -303 -118 307 788 304 1 71 0 195 23 16913 6910 -215 374 46 56 -73 57 42 50 -23 22 280 321 90 -80 137 -39 44 102 101 -42 -38 -99 43 -22 50 65 255 -231 60 -168 -109 -35 -84 113 -328 -356 -59 -113 100 -58 -14 -117 -138 46 1 68 0 168 20 17999 7952 -88 89 -267 141 -315 58 -312 -38 -557 -224 -278 -166 -353 -396 -310 263 440 461 253 156 265 116 -7 23 519 185 343 29 383 -56 132 -46 -15 -23 275 -140 165 -142 1 54 0 236 4 20040 7510 367 171 167 -356 -367 -171 3 59 0 87 24 19932 7493 -61 -43 -40 31 -27 -30 -31 23 23 29 -63 51 147 186 313 151 48 71 57 302 82 -8 5 30 34 -3 -4 -32 72 -9 -4 -40 77 -11 -44 -196 -91 -162 -11 -122 -110 -57 -37 56 -312 -145 3 59 87 639 20 19753 7530 0 60 120 150 340 170 40 90 40 260 170 -10 20 -50 60 -10 -30 -210 -60 -70 -40 -130 -70 -80 -70 -10 -20 20 -300 -140 -20 -80 -40 -30 -100 20 0 30 2 53 0 263 12 19824 8084 -165 -257 81 -165 -60 -78 265 -450 -343 -192 -288 502 181 87 -50 87 -168 -109 -180 329 345 549 4 63 0 594 6 19038 8350 -141 -63 -385 755 149 79 710 -170 37 -95 0 78 0 62 11 19220 10283 -93 -206 -149 36 -36 139 -114 31 -82 149 46 231 83 36 77 0 98 -221 103 -36 0 78 62 464 15 18756 10407 30 250 70 40 80 0 110 -220 100 -30 40 -130 30 -10 0 -50 -80 -170 -70 0 -90 40 -30 120 -110 40 -40 40 0 78 464 519 11 18766 10387 70 240 70 10 60 -20 80 -140 100 -30 30 -70 -70 -250 -130 20 -30 100 -120 50 0 78 519 556 6 18886 10417 10 60 80 -20 60 -80 20 -80 -60 -10 1 70 0 241 5 20205 9354 71 -21 -72 -268 -127 22 52 181 3 71 0 210 4 20597 11846 117 -348 -283 -95 -116 349 0 76 0 437 4 19288 11450 338 -658 -469 -241 -338 658 1 108 0 184 9 16656 11325 65 33 -15 27 112 24 54 -105 26 13 26 -121 155 -287 -167 -74 1 126 0 186 4 16238 11254 261 -530 -193 -95 -261 531 1 191 0 125 20 16450 11990 -137 -72 -80 149 137 75 -74 107 -141 -76 28 -79 -104 -57 -135 181 76 56 50 -70 60 32 -40 77 137 74 40 -73 43 23 -39 74 96 38 138 -371 -79 -44 0 140 0 210 4 18050 18516 -373 -109 -55 187 373 109 1 72 0 55 15 27903 11577 147 59 382 -1227 -362 -115 -78 249 194 66 -15 46 -211 -67 -79 219 131 21 31 56 -138 401 -96 13 -50 75 23 102 1 72 55 402 13 27777 11364 0 90 100 110 100 50 80 10 280 -930 -310 -90 -70 10 -50 190 110 20 30 70 -120 380 -110 30 1 72 402 444 7 28007 10714 -10 70 80 40 90 0 50 -70 0 -40 -90 -20 1 72 402 444 4 28027 10974 70 20 -20 -90 -40 0 1 72 402 444 5 27907 11364 -10 70 90 20 10 -50 -40 -40 3 47 0 69 16 30247 14253 -20 52 -52 -20 -205 542 15 32 509 197 114 -291 -53 -21 15 -39 -24 -45 -4 -157 101 -58 -2 -134 -127 2 -92 -96 -122 2 3 47 69 176 20 30000 14869 330 130 60 0 0 -60 130 60 80 -240 -50 20 0 -120 -210 -100 140 -60 50 -80 -50 -170 -150 -40 -100 70 -20 150 100 110 -230 0 -40 170 50 20 -60 10 3 47 176 384 20 30050 14699 390 170 60 0 60 -130 -10 -80 -170 -60 -40 -40 140 -60 50 -80 0 -80 -50 -90 -80 -40 -70 0 -100 70 -20 150 100 110 -80 10 -40 -30 -80 -10 -50 70 3 47 384 431 6 30330 14349 0 60 60 10 20 -20 -10 -80 -40 0 3 47 384 431 4 30280 14549 -60 180 70 10 60 -170 2 67 0 51 17 29227 12824 -44 31 15 218 929 79 34 124 -216 162 104 69 139 -4 -44 -41 48 -114 50 19 -81 -171 3 -38 151 30 26 -270 -136 -23 -98 38 2 67 51 328 7 29187 12984 80 100 520 10 530 90 20 -270 -280 20 -820 -110 2 67 328 399 7 29197 13034 70 50 520 10 530 90 20 -270 -280 20 -820 -110 6 86 0 1091 4 28837 11280 -120 385 363 114 121 -385 4 74 0 280 8 28998 11796 -276 -87 -189 599 281 88 54 -171 40 12 121 -384 -44 -14 4 74 280 1746 7 28722 11709 -115 365 -66 210 392 -127 96 -304 -44 -14 13 -43 0 70 0 248 10 28553 11910 -326 -99 -77 242 47 30 -13 40 41 13 13 -43 160 49 -10 30 76 24 0 70 248 888 10 28170 12061 40 30 70 0 110 40 30 30 60 0 60 -190 0 -70 -310 -80 -60 170 0 70 888 1037 4 28560 11906 -333 -102 -79 261 333 101 0 72 0 260 4 28664 11598 -340 -104 -97 317 340 104 3 72 0 223 4 28664 11598 176 -586 -339 -102 -177 586 0 61 0 54 20 28731 10274 -21 29 -25 -8 -22 72 -17 -5 -24 81 21 7 -56 115 23 7 -21 70 -16 -5 -38 182 219 62 30 -102 21 7 73 -242 17 5 50 -200 -80 -24 7 -25 0 61 54 717 19 28555 10816 90 50 120 0 10 -70 40 -20 -10 -50 20 -60 20 0 30 -120 30 -10 30 -180 -30 0 -50 -50 -150 10 -50 90 0 80 -40 40 0 80 -40 50 0 61 717 801 12 28685 10386 -100 320 30 30 100 0 40 40 60 0 -10 -50 20 -60 20 0 30 -120 30 -20 0 -80 1 53 0 260 4 28955 8910 -346 -115 -197 587 346 115 5 53 260 1236 5 28609 8795 -197 587 27 9 398 -130 118 -351 5 53 1236 1276 5 28617 8810 -190 564 12 4 389 -126 112 -334 4 77 0 96 16 28263 8258 49 78 106 -3 32 90 79 65 57 -62 29 6 181 -566 -396 -127 -9 32 56 17 -26 75 -43 -16 -114 353 -46 -1 12 51 4 77 96 186 19 28267 8279 50 60 100 -10 30 100 40 40 60 10 90 -100 120 -370 0 -70 -60 -50 90 20 0 -50 -260 -70 -30 100 -30 10 30 -130 -50 0 -100 350 -80 80 4 77 186 642 15 28307 8309 20 30 90 -10 30 100 40 40 60 10 90 -100 120 -370 0 -70 -60 -50 -60 0 -20 40 -80 0 -90 210 -110 10 4 77 642 727 12 28347 8149 -40 160 30 30 80 -10 30 100 40 40 60 10 100 -140 90 -290 0 -70 -180 -50 -90 220 4 77 727 777 5 28457 8219 -10 80 80 20 20 -20 0 -80 4 77 727 777 5 28317 8249 0 70 20 20 70 -20 -20 -80 19 94 0 300 4 29075 8580 161 -563 -352 -110 -176 555 19 94 300 1728 4 29236 8017 -352 -110 -172 541 442 -144 17 78 0 240 4 29666 9846 -693 -226 -80 243 692 227 17 78 240 1474 5 28973 9620 -80 243 487 160 255 -83 31 -94 5 78 1474 1524 5 28981 9635 -73 220 472 155 245 -80 25 -76 7 87 0 533 12 29927 9105 -30 -9 23 -72 -36 -11 -6 19 -48 -6 -13 40 -101 -32 -63 218 -131 -41 -69 215 344 115 5 125 0 1340 4 29896 8055 357 114 119 -373 -357 -114 6 106 0 170 4 30034 8715 172 -539 -316 -101 -172 539 7 94 0 585 4 29719 8610 -82 249 339 113 83 -249 3 125 0 216 18 30064 6694 -200 -64 -67 218 91 30 -57 180 -56 -17 -242 767 333 105 34 -101 -76 -49 44 -142 500 164 60 -180 -136 -39 156 -494 114 36 67 -214 -570 -179 1 90 0 387 4 29077 5434 787 252 248 -771 -787 -253 33 90 387 1329 23 29236 4949 140 50 20 40 80 -10 300 100 80 70 70 -20 20 40 -30 0 0 40 40 40 40 0 -10 -70 40 -30 20 -60 -30 -100 30 -30 40 0 10 -100 -520 -170 -90 -10 -20 80 -180 -40 39 90 1329 1760 -6 29712 4960 -7 -12 -14 0 -7 12 7 12 14 0 -11 0 1760 -6 10 1760 5 10 1760 11 0 1760 5 -9 1760 -6 -9 1760 17 127 0 340 6 29480 7251 102 -308 -363 -119 -118 360 341 112 17 -52 17 127 340 1956 5 29582 6943 -363 -119 -118 360 258 85 130 -43 5 127 1956 2006 5 29567 6950 -340 -111 -111 338 243 79 120 -39 5 126 0 1125 4 29030 7151 223 -713 -350 -109 -223 713 4 114 0 144 12 28683 7781 161 51 133 -417 -104 -33 -10 30 -289 -92 -12 38 -78 -24 -45 140 269 86 -52 163 42 13 4 114 144 585 11 28449 7480 260 80 -30 110 20 120 140 30 130 -410 -50 -20 -80 20 -270 -80 -10 30 -90 0 5 83 0 580 4 28488 6878 144 -453 -515 -145 -129 457 5 83 0 300 10 28436 7036 319 -967 -47 -67 80 -75 -274 -289 -230 218 -428 58 179 350 22 124 -128 483 26 83 420 1760 -4 28342 6387 496 -469 -312 -330 -496 469 14 -58 1760 -58 10 1760 -13 58 1760 59 -10 1760 5 83 1760 1840 4 28361 6267 357 -337 -211 -222 -356 336 27 83 1840 2970 4 28360 6302 393 -371 -245 -259 -392 371 28 83 2970 3100 4 28360 6302 393 -371 -245 -259 -392 371 3 83 3100 3115 4 28358 6319 412 -389 -259 -274 -412 389 0 83 0 87 15 26837 5888 -99 -34 -30 90 274 90 -15 53 27 14 514 164 30 -92 -101 -28 11 -31 -380 -96 27 -96 -118 -21 12 -43 -128 -41 0 83 87 446 18 26718 5947 260 80 0 70 20 10 470 150 50 -10 10 -80 -90 -20 0 -40 -150 -50 -80 10 -130 -40 10 -110 -80 0 -100 -50 -70 0 0 20 -100 -20 16 68 0 220 13 27423 7314 -150 465 115 30 5 -14 50 16 8 -23 277 80 242 -746 -301 -37 -4 12 -80 -23 -10 22 -48 -14 16 68 0 1811 4 27585 7074 -89 228 381 120 93 -300 3 100 0 124 19 28139 9055 -150 -55 -151 452 -255 -197 -338 -21 36 142 215 7 164 94 122 250 -61 298 -250 172 35 148 282 -159 60 -73 -42 -73 106 51 81 -251 -45 -13 25 -246 0 116 0 146 4 26665 4928 -546 -168 -244 788 547 169 0 116 146 476 15 26054 5031 100 40 20 30 90 0 40 40 90 0 50 50 140 0 60 -250 -80 -50 -80 0 -20 -30 -130 -20 -30 -30 -190 -30 0 116 476 1205 15 26054 5031 200 60 50 50 100 0 120 50 60 0 60 -250 -160 -50 -50 -40 -310 -70 10 100 60 -10 0 40 -30 60 -100 0 0 94 0 97 17 26070 5677 -991 -345 -65 197 316 100 97 81 124 -12 273 84 -29 83 189 64 -34 101 57 54 119 55 126 -18 117 -354 -190 -103 21 -68 -100 -31 0 94 97 359 10 25034 5532 350 110 30 30 390 100 20 30 70 -10 40 -110 -20 -90 -790 -250 -50 20 0 94 359 407 6 25364 5622 200 60 40 -70 10 -90 -120 -50 -90 -10 3 137 0 82 8 25478 5420 -52 -17 -12 38 181 58 11 -33 -50 -16 73 -152 -125 -40 31 127 0 59 6 25348 4551 -279 -86 -212 763 82 26 39 -122 173 52 31 127 59 808 4 25154 5198 199 -648 -286 -88 -199 648 31 127 808 880 4 25017 4635 -99 297 285 95 99 -297 31 127 887 880 7 25007 4885 120 50 60 0 40 -150 -80 -40 -100 -10 -40 90 32 127 860 970 -4 25250 4719 -172 -43 -145 379 172 42 -143 147 970 12 185 970 143 -148 970 -12 -185 970 6 55 0 234 4 23332 11947 571 -701 -269 -220 -572 700 3 136 0 198 10 20896 15146 165 -87 -264 -500 560 -294 -90 -170 -385 202 23 45 -227 119 59 111 -113 60 1 129 0 174 8 21438 14294 -562 298 165 324 516 -277 -73 -170 114 -51 77 -226 -191 -52 2 101 0 230 4 21198 12865 111 -337 -301 -99 -111 337 0 75 0 278 14 21018 8884 -124 102 -24 97 341 419 40 9 164 -124 5 -64 66 2 47 -355 102 -81 -80 -98 -109 80 -351 -40 -8 61 0 58 0 276 4 21404 7245 -264 808 379 124 264 -808 0 116 0 266 4 21621 2152 -258 801 789 254 257 -801 7 121 0 198 4 21361 2156 -303 -185 -105 327 346 67 2 116 0 117 11 21393 2051 -796 -219 -67 607 157 47 71 -97 148 50 -54 160 90 30 129 -195 130 37 81 -117 1 127 0 199 3 21118 1821 -301 458 167 18 3 126 0 108 4 21051 1949 -437 -133 -52 381 255 82 34 132 0 224 10 20668 1578 450 140 50 0 30 -30 30 -130 270 70 180 -550 0 -60 -770 -230 -240 730 34 132 224 1433 4 20818 1043 619 200 89 -275 -619 -200 2 78 0 347 4 21500 -434 117 -359 -182 -59 -117 359 1 165 0 117 4 21585 -1302 -132 375 264 93 132 -375 1 165 117 459 4 21473 -912 250 60 110 -360 -260 -70 1 165 459 524 4 21753 -1192 -90 340 70 -10 100 -350 3 168 0 94 4 21787 -817 121 -367 -68 -22 -121 367 0 86 0 989 4 22113 -227 120 -372 -616 -198 -119 371 1 121 0 181 3 21994 -11 -529 -182 371 737 1 121 181 291 9 21495 -163 0 40 230 460 30 30 120 20 70 -210 -10 -100 40 -20 10 -70 1 121 291 361 8 21495 -163 0 40 200 400 110 40 100 -50 40 -90 0 -80 -80 -150 1 121 361 414 10 21595 -13 -10 50 40 80 60 20 50 90 70 10 60 -30 0 -50 -90 -160 -90 -30 0 136 0 189 9 21816 628 -209 -387 -219 115 -122 -218 -111 62 -87 246 44 87 551 214 129 -80 0 136 189 246 9 21328 498 20 110 130 70 200 40 130 -70 0 -40 -190 -350 -50 0 -190 100 0 136 189 246 7 21128 428 50 80 50 0 50 -80 0 -40 -70 -110 -60 20 0 136 246 476 9 21328 498 20 110 100 60 230 50 130 -70 0 -40 -190 -350 -50 0 -190 100 0 136 476 551 13 21458 528 -10 50 70 0 40 70 60 0 150 -80 0 -40 -130 -220 -40 0 -130 70 -10 60 40 30 0 40 0 133 0 68 4 22498 2159 252 -787 -789 -246 -237 771 4 167 0 200 4 22373 -1032 -393 -128 -120 368 393 127 4 167 200 1573 4 21980 -1160 -120 368 393 127 120 -367 4 180 0 206 4 22757 -499 510 168 123 -374 -510 -168 4 180 206 455 4 22920 -863 -116 365 475 152 117 -364 4 180 455 736 4 23396 -710 -476 -152 -116 364 475 152 1 142 0 320 6 22925 782 -531 -177 -116 345 458 152 18 -51 73 25 5 142 320 1359 6 22394 605 -116 345 458 152 18 -51 73 25 98 -294 29 126 0 156 10 22421 3198 20 90 240 80 100 -20 130 -400 80 -10 10 -40 40 -20 60 -250 -440 -130 29 126 156 240 10 22481 3088 130 70 210 30 90 -260 40 -10 10 -50 80 10 60 -250 -440 -130 -180 520 29 126 240 1257 4 22659 2481 -86 276 461 145 87 -277 30 131 0 135 22 22934 3390 467 154 28 -84 -46 -15 17 -51 -45 -14 13 -39 -49 -16 16 -49 -34 -11 82 -247 34 11 14 -42 49 16 12 -38 38 12 14 -43 49 16 32 -94 -53 -18 13 -39 -411 -135 30 131 135 637 17 22974 3324 40 70 80 50 70 0 110 -70 140 -420 0 -80 -70 -100 -80 -20 10 40 -10 20 -10 -60 -30 -30 -40 0 -10 50 -60 60 -140 420 30 131 637 760 13 23004 3334 70 100 100 -20 70 -50 140 -420 0 -80 -70 -100 -40 0 0 50 -20 -30 -40 0 -70 40 -140 440 30 131 760 880 12 23034 3344 50 60 70 0 0 -20 60 -20 140 -430 0 -80 -30 0 -10 -50 -100 0 -40 30 -140 430 30 131 880 964 17 23104 3254 -20 120 60 0 100 -300 -10 -50 40 -40 -10 -70 10 -40 30 0 0 -50 -50 0 -20 30 -50 150 0 80 -20 0 -30 70 10 50 3 135 0 301 4 23255 2421 444 145 173 -529 -445 -145 18 135 301 1900 20 23412 2448 65 9 44 -15 38 -36 34 -57 36 -104 26 -107 3 -66 -13 -51 -29 -37 -59 -27 -65 -9 -44 15 -39 36 -33 57 -36 104 -26 107 -3 66 13 51 29 37 18 135 1900 1990 20 23419 2423 59 9 39 -14 35 -32 30 -52 32 -93 24 -96 2 -60 -11 -46 -26 -33 -54 -24 -58 -9 -40 14 -34 32 -30 52 -33 93 -23 96 -3 60 12 46 26 33 13 135 1990 2080 -20 23421 2418 57 9 39 -14 33 -31 30 -51 32 -91 22 -94 3 -59 -11 -44 -26 -33 -52 -23 -57 -9 -39 14 -34 31 -29 51 -32 91 -23 94 -2 59 11 44 26 33 0 0 2080 0 0 2077 0 0 2067 0 0 2053 0 0 2039 0 0 2030 0 0 2039 0 0 2053 0 0 2067 0 0 2077 0 0 2080 0 0 2077 0 0 2067 0 0 2053 0 0 2039 0 0 2030 0 0 2039 0 0 2053 0 0 2067 0 0 2077 6 101 0 147 10 24186 4338 -596 -200 -62 180 285 100 -64 202 191 139 106 10 388 133 159 -504 -386 -121 6 101 147 382 21 23538 4328 260 80 10 30 100 40 80 10 10 -30 0 40 70 30 90 -10 20 40 80 40 -60 150 0 60 40 30 200 50 120 -360 0 -60 -40 -30 -700 -210 -190 -80 -50 10 6 101 382 428 5 24098 4498 120 30 40 -140 -60 -30 -70 0 6 101 382 428 4 23728 4378 70 20 20 -110 -70 -10 4 89 0 96 8 24640 3418 -170 -55 -58 -112 -176 -56 -59 181 303 582 185 60 100 -361 4 89 96 707 11 24187 3405 280 540 140 60 60 0 50 -140 -10 -90 -200 -390 -40 -20 -50 -110 -180 -50 -50 130 4 89 707 944 10 24237 3455 0 50 170 330 130 60 70 0 50 -130 0 -80 -150 -300 -80 -50 -130 -20 4 89 944 1122 9 24297 3615 70 130 110 40 80 0 50 -140 0 -60 -50 -100 -140 -60 -80 10 4 89 1122 1240 8 24327 3675 140 60 60 0 50 -130 0 -70 -110 -50 -90 -10 -50 130 6 124 0 281 4 25735 4362 108 -334 -801 -257 -107 334 3 129 0 311 4 25986 3555 -789 -244 -112 363 789 244 0 131 0 103 4 24718 2937 -435 -144 -17 50 436 144 0 136 0 311 23 24057 2716 370 130 50 0 30 -60 30 10 -10 80 40 0 10 -30 0 50 180 60 40 0 10 -50 30 0 0 30 210 50 240 -730 0 -60 -390 -140 -70 10 -70 200 -440 -140 -70 0 -190 540 0 136 311 791 14 24787 2246 250 100 -150 480 -30 40 0 70 130 50 60 0 220 -670 0 -70 -50 -10 -20 -80 -300 -100 -70 10 -40 110 0 136 791 1229 10 24857 2936 130 50 60 0 220 -670 0 -70 -120 -40 -60 0 -50 40 0 120 -180 500 7 161 0 277 4 24604 977 462 149 43 -133 -462 -149 0 144 0 132 20 24409 1618 20 40 870 280 90 -20 80 -240 0 -50 -40 -10 0 -100 -220 -70 -70 0 -20 80 -170 -70 -110 0 0 -30 -50 -20 -90 10 0 -40 -160 -50 -50 0 -10 20 0 144 132 751 14 24709 1668 60 80 430 140 110 -30 30 -30 -10 -70 50 -30 0 -40 -60 -100 -410 -140 -110 10 -60 40 20 80 -50 20 0 144 751 915 11 24709 1648 550 190 70 0 0 -90 50 -20 0 -40 -40 -30 -520 -170 -80 10 20 80 -50 20 0 153 0 211 4 25274 1045 -121 371 355 116 121 -372 31 163 0 191 6 24924 -53 -210 662 990 311 157 -495 -526 -165 53 -166 31 163 191 324 15 24854 487 40 20 -10 100 70 20 40 40 130 30 80 70 440 140 70 0 140 -490 -510 -150 30 -180 -320 -90 -60 240 -80 20 20 163 324 1040 8 25348 753 51 -25 118 -353 -26 -51 -428 -142 -50 25 -118 353 25 51 20 163 1040 1180 8 25329 715 51 -25 99 -296 -25 -51 -372 -123 -50 25 -99 296 25 51 21 163 1180 1390 -4 25358 709 114 -344 -418 -139 -115 344 -29 -57 1390 -56 29 1390 28 57 1390 57 -29 1390 21 163 1390 1520 -4 25329 652 87 -258 -334 -111 -86 258 -34 -69 1520 -70 35 1520 35 69 1520 70 -35 1520 21 163 1160 1410 -4 25366 726 62 -185 -72 -23 -61 184 -15 -98 1410 -71 69 1410 -6 90 1410 49 -76 1410 21 163 1160 1410 -4 25428 541 61 -184 -71 -23 -62 184 -16 -97 1410 -70 69 1410 -7 90 1410 49 -76 1410 21 163 1160 1410 -4 25489 357 -222 -74 -23 71 221 74 -114 10 1410 86 76 1410 106 12 1410 -92 -54 1410 21 163 1160 1410 -4 25267 283 -221 -74 -24 72 222 73 -114 10 1410 85 76 1410 107 11 1410 -93 -54 1410 21 163 1160 1410 -4 25046 209 -62 185 71 23 62 -184 15 98 1410 70 -69 1410 7 -90 1410 -49 76 1410 21 163 1160 1410 -4 24984 394 -61 184 71 24 61 -185 15 97 1410 70 -69 1410 6 -90 1410 -49 76 1410 21 163 1160 1410 -4 24923 578 221 74 24 -71 -222 -74 114 -10 1410 -85 -76 1410 -107 -12 1410 93 54 1410 21 163 1160 1410 -4 25144 652 222 74 24 -72 -222 -73 114 -10 1410 -85 -76 1410 -107 -11 1410 93 54 1410 21 163 1220 1570 -4 25338 670 48 -143 -71 -23 -48 142 -21 -78 1570 -64 50 1570 0 71 1570 43 -57 1570 21 163 1220 1570 -4 25386 527 47 -142 -71 -24 -47 143 -22 -78 1570 -64 50 1570 0 72 1570 42 -57 1570 21 163 1220 1570 -4 25433 385 -180 -60 -23 71 180 60 -95 16 1570 67 70 1570 88 6 1570 -74 -48 1570 21 163 1220 1570 -4 25253 325 -180 -60 -23 71 180 60 -95 16 1570 67 70 1570 88 6 1570 -74 -48 1570 21 163 1220 1570 -4 25073 265 -47 143 71 23 48 -142 22 78 1570 64 -50 1570 0 -71 1570 -43 57 1570 21 163 1220 1570 -4 25026 408 -48 142 72 24 47 -143 21 78 1570 64 -50 1570 0 -72 1570 -43 57 1570 21 163 1220 1570 -4 24978 550 180 60 24 -71 -180 -60 96 -16 1570 -66 -70 1570 -88 -6 1570 74 48 1570 21 163 1220 1570 -4 25158 610 180 60 24 -71 -180 -60 96 -16 1570 -66 -70 1570 -88 -6 1570 74 48 1570 0 181 0 166 4 25663 -656 -488 -163 -131 395 487 163 1 188 0 251 4 25172 -819 491 163 138 -416 -490 -163 1 188 251 355 4 25173 -814 331 104 132 -423 -331 -104 1 188 355 1009 4 25173 -814 331 104 132 -423 -331 -104 17 174 0 440 4 23646 -629 -152 471 463 150 155 -472 17 174 440 1891 7 23508 -202 18 55 275 89 194 -63 102 -314 -17 -55 -434 -139 5 174 1891 1951 7 23521 -202 15 45 265 86 184 -59 100 -305 -15 -45 -416 -134 4 143 0 454 4 23251 684 -168 528 414 132 167 -528 4 143 454 1202 4 23501 1351 170 -539 -424 -134 -170 539 5 166 0 1106 4 23385 175 465 151 107 -334 -464 -150 30 186 0 134 17 23348 -1713 18 -113 -410 -133 -104 300 10 20 402 130 17 -15 101 33 -49 149 267 86 56 -171 -36 -11 23 -69 35 12 56 -212 -256 -84 -47 107 30 186 134 999 4 22835 -1641 462 149 107 -329 -463 -149 7 210 0 155 4 23484 -2105 106 -326 -422 -138 -106 326 7 269 0 810 4 23476 -3622 -117 351 777 259 117 -351 1 290 0 120 4 24140 -3877 -524 -172 -114 350 524 171 3 278 0 79 4 24296 -3440 118 -360 -255 -83 -117 359 3 278 79 381 10 24052 -3522 190 70 60 0 90 -260 10 -90 -250 -70 -30 160 70 10 10 50 -120 0 3 278 381 425 5 24202 -3612 20 20 50 -10 20 -120 -70 0 1 211 0 122 4 24242 -1842 109 -346 -180 -57 -109 347 4 215 0 480 7 24083 -2765 -493 -163 -53 154 -10 198 86 75 -130 398 344 109 4 215 480 1650 9 23744 -2877 -194 63 -13 40 -10 198 86 75 -130 398 218 69 156 -50 226 -681 6 204 0 223 4 23987 -1665 -152 463 292 96 152 -463 1 196 0 220 10 24038 -1136 -203 -66 -71 218 315 100 46 -136 154 50 174 -533 -177 -57 -136 414 -89 -29 1 194 0 186 4 24972 -1330 -465 -152 -147 447 466 152 1 228 0 622 6 24618 -2447 44 -136 -340 -109 -85 265 261 83 41 -128 7 205 0 233 4 24343 -1784 707 218 201 -654 -706 -218 7 205 233 451 4 24859 -1614 212 -659 -521 -167 -211 659 7 205 451 870 4 24517 -1799 360 120 197 -591 -360 -120 7 205 870 1024 4 24942 -1871 129 -402 -361 -115 -128 402 7 205 1024 1170 9 24663 -2187 260 100 70 0 30 -50 0 -40 -30 -10 50 -10 0 -80 -330 -90 7 202 0 71 4 25757 -1623 -277 -88 -21 66 277 88 2 221 0 158 4 24913 -2750 465 152 114 -349 -465 -152 1 235 0 266 6 25424 -3871 -43 137 326 102 89 -284 -464 -145 -46 147 0 274 0 131 8 24936 -3626 -288 -92 -132 407 392 126 15 -47 -56 -18 74 -226 -48 -15 4 236 0 162 4 24700 -3251 -115 365 275 87 115 -365 4 236 162 202 7 24625 -2870 240 60 60 -220 -230 -70 -20 50 -40 0 20 90 4 236 202 460 4 24625 -2870 240 60 60 -220 -220 -70 4 236 460 504 15 24645 -2910 40 20 10 40 90 20 0 -20 100 -10 20 -100 -40 -40 -90 -10 -10 -20 90 10 0 -40 -90 -20 -10 50 -90 10 4 236 504 569 5 24715 -2890 90 20 30 -110 -90 -20 -30 40 0 255 0 165 4 24394 -2946 191 60 116 -367 -191 -60 1 310 0 295 4 24496 -4918 -120 374 253 82 121 -374 6 299 0 164 4 25330 -4227 -452 -145 -129 403 452 145 6 248 0 178 12 25387 -4208 -55 147 464 145 100 -301 -149 -49 -50 -101 6 -24 76 -37 32 11 19 -61 -841 -275 -121 373 6 248 178 501 14 24878 -4373 510 160 -20 100 240 80 70 -10 60 -180 0 -70 -150 -270 -100 -20 -70 40 -30 -80 -200 -70 -40 0 -220 120 6 248 501 691 9 24878 -4373 510 170 90 -10 50 -60 0 -70 -140 -280 -200 -70 -40 0 -220 120 6 248 691 754 23 24928 -4363 100 20 0 -50 60 0 30 30 200 60 20 20 -10 60 60 20 90 -10 50 -60 0 -70 -80 -160 -90 20 -170 -70 -60 0 0 -30 -80 10 10 70 -30 0 0 20 -10 -50 -50 10 7 281 0 283 4 25235 -5508 -167 526 440 139 167 -526 0 314 0 434 4 25230 -5501 440 135 86 -280 -439 -135 4 317 0 112 10 24790 -5640 142 54 -2 72 46 -3 100 -299 -19 -6 3 -43 -148 -49 -64 215 -37 -11 4 317 112 403 8 24800 -5634 140 60 60 0 70 -200 -10 -90 -150 -40 -60 200 -50 10 4 317 403 472 4 24880 -5764 60 0 10 -100 -60 10 2 329 0 220 4 24027 -5319 403 130 119 -371 -402 -130 1 324 0 268 4 24496 -4917 -548 -175 -125 392 548 175 1 325 0 241 4 21687 -4957 696 223 102 -317 -696 -224 0 321 0 264 4 22660 -4631 773 250 110 -339 -773 -250 1 275 0 124 16 22445 -3734 -10 50 50 0 20 -40 80 30 20 150 30 40 380 110 -70 -370 310 -260 0 -40 -240 -70 -10 -90 -20 -10 -410 -110 90 450 1 275 124 598 11 22515 -3774 0 50 320 90 110 -90 0 -40 60 -60 250 -200 0 -40 -220 -60 -30 -30 -70 0 1 275 598 646 11 22805 -3924 -10 60 30 30 40 0 20 -70 60 30 60 -10 50 -50 0 -50 -150 -30 -60 80 1 239 0 220 8 22739 -3170 -485 -159 -133 404 751 246 11 -35 42 14 62 -190 -307 -100 2 185 0 183 8 22802 -1510 -105 327 797 254 105 -325 -543 -173 14 -44 -127 -41 -14 43 0 179 0 435 4 21652 -1519 807 263 111 -341 -808 -262 16 202 0 220 4 21800 -1986 469 150 109 -338 -470 -150 16 202 220 1957 4 22269 -1836 109 -338 -470 -150 -108 338 13 202 1957 2057 4 22269 -1836 109 -338 -470 -150 -108 338 3 213 0 298 4 22908 -2667 -748 -246 -117 356 748 245 3 213 298 888 4 22888 -2681 -731 -239 -120 366 732 239 3 213 888 998 16 22120 -2583 230 80 60 0 10 -70 40 0 0 100 260 80 30 -30 60 -220 -210 -80 -70 0 -20 60 -50 0 -10 -110 -260 -70 -70 190 4 174 0 552 6 21754 -2650 151 -466 -357 -114 -34 105 -376 -121 -117 360 4 174 0 421 4 21754 -2648 251 -776 -791 -256 -251 776 12 174 0 960 5 21754 -2650 151 -466 -197 -63 -661 215 -26 78 14 174 960 1010 5 21744 -2669 143 -437 -179 -57 -649 211 -19 56 12 174 1010 2440 5 21754 -2650 151 -466 -197 -63 -661 215 -26 78 12 174 2440 2520 4 21754 -2650 75 -230 -73 -224 -702 228 13 174 2520 2680 4 21754 -2650 75 -230 -73 -224 -702 228 14 174 1010 2520 4 21572 -3049 -337 109 46 143 416 134 1 251 0 253 7 21058 -4736 188 45 58 -115 -338 -113 -30 61 -3 239 147 48 4 199 0 103 6 20717 -5661 -117 358 308 100 61 -186 478 155 58 -172 4 199 103 269 15 20620 -5301 90 20 10 -90 40 -10 -10 130 170 30 40 -160 20 -10 470 150 40 -170 -550 -180 -60 0 -40 -30 -130 -10 -80 220 4 199 269 709 12 20860 -5411 60 30 60 -10 430 150 40 0 40 -110 0 -60 -20 -10 -400 -130 -70 0 -40 60 -80 -10 0 261 0 318 4 21305 -5539 219 71 123 -377 -219 -71 0 220 0 63 4 21046 -7439 51 -160 -419 -132 -51 160 1 221 0 166 4 21483 -8152 -183 610 426 127 182 -609 1 221 166 258 12 21330 -7552 290 110 120 -10 20 -110 -30 -40 60 -150 -10 -150 -220 -80 -70 0 -10 40 -60 50 -90 280 1 221 258 554 4 21310 -7552 379 122 127 -396 -379 -121 1 221 554 614 11 21410 -7782 90 30 -30 150 80 40 60 -20 40 -120 110 20 30 -70 -10 -60 -290 -100 -60 0 7 220 0 326 10 22135 -7432 -370 -117 -40 132 -425 -125 -72 189 798 263 36 -114 -43 -35 35 -92 45 13 1 331 0 628 18 22683 -7526 -110 -37 -104 326 168 62 -42 130 327 102 41 -132 86 27 25 -79 -31 -10 50 -157 30 9 28 -90 -92 -29 39 -123 -335 -105 -16 50 -42 -14 3 225 0 69 9 22898 -8147 40 20 20 50 100 10 -10 -90 -20 -20 -70 0 -20 -100 -40 0 3 225 69 126 6 22898 -8217 40 110 70 0 0 -40 -50 -30 -10 -40 3 225 126 637 6 22898 -8217 40 110 70 0 0 -40 -50 -30 -10 -40 2 262 0 199 12 22773 -10061 70 -245 220 67 75 -225 -425 -138 -27 79 -110 -34 7 -23 -56 -18 -53 163 44 14 -67 252 2 262 199 250 15 22491 -10432 30 10 -30 120 80 40 70 0 20 -80 70 -10 320 100 80 -210 -340 -120 -60 0 -30 60 -120 -30 0 -30 -50 0 2 262 250 416 6 22671 -10372 140 60 240 60 80 -210 -340 -120 -60 0 2 473 0 245 6 22269 -18018 28 -503 -730 -70 -21 19 -5 399 652 201 1 481 0 134 6 21632 -17828 -125 364 344 107 88 -261 37 11 34 -102 2 427 0 86 4 22533 -15845 -326 -107 -106 325 326 107 0 346 0 79 16 22788 -14958 57 -162 -186 -60 -171 532 47 50 -16 49 67 55 -33 99 376 121 103 -320 -138 -68 -7 21 -174 -55 68 -208 28 8 16 -51 1 302 0 358 18 22706 -13933 25 -79 -51 -17 -25 77 -230 -72 -49 154 112 35 -105 180 -3 84 90 26 -48 153 453 146 68 -214 -347 -112 94 7 62 -109 218 34 81 -257 0 381 0 180 15 23530 -17227 -227 -73 -91 281 89 29 -12 36 55 18 -15 49 48 26 -20 61 194 63 65 -202 145 82 35 -20 42 -131 -335 -135 1 414 0 237 6 23356 -17542 74 -853 -73 -6 4 -40 -294 -24 -64 799 3 408 0 113 4 24073 -18269 -33 395 330 27 33 -395 0 373 0 256 4 24773 -17580 -367 -30 -40 481 367 31 1 389 0 272 8 25551 -18206 -41 -3 5 -77 -70 -6 -30 332 352 40 30 -299 -243 -21 0 316 0 198 4 24710 -14538 -240 745 363 117 240 -745 0 320 0 67 4 25019 -12885 -453 -146 -114 355 453 146 0 320 67 717 4 24443 -12674 462 154 121 -363 -462 -154 1 315 0 342 4 25189 -13296 -818 -270 -120 365 818 270 6 326 0 56 4 25045 -14246 -203 630 406 131 203 -630 6 326 56 337 4 25040 -14253 -205 641 417 134 206 -640 6 326 337 394 4 24892 -13735 60 10 20 -80 -70 -10 1 328 0 86 15 25400 -11175 45 -126 64 -5 63 28 75 98 60 -198 -185 -92 -138 12 -6 -45 -298 -89 -30 24 -119 -117 -54 175 29 40 -75 94 1 338 0 102 4 25759 -11742 -553 -172 -69 220 553 172 1 338 102 464 9 25171 -11734 240 110 200 40 80 -10 40 -120 0 -40 -480 -150 -40 0 -30 60 1 338 464 527 14 25251 -11754 110 40 40 80 60 0 0 -40 150 40 40 -50 0 -50 -30 -30 -60 -10 -30 -40 -80 -30 -170 -10 -30 40 6 316 0 119 4 24729 -11880 107 -308 -443 -154 -107 307 6 316 119 476 15 24309 -12032 340 130 80 0 60 -140 0 -40 -30 0 0 -20 30 0 0 -80 -40 -30 -50 0 0 -30 -230 -80 -70 0 -90 210 6 308 0 148 6 24393 -12342 -348 -124 -128 361 728 251 17 -50 -373 -132 7 290 0 326 4 23555 -10976 -113 353 303 96 113 -353 6 300 0 339 6 23567 -9806 148 -467 -352 -112 -101 296 184 58 -53 166 3 318 0 340 4 23704 -10115 414 132 47 -150 -414 -132 0 313 0 193 4 23900 -10472 341 113 123 -370 -342 -113 1 361 0 110 8 24476 -9375 -259 -80 -57 181 52 17 -46 147 75 24 57 -172 127 44 1 364 0 272 4 24770 -8453 -803 -260 -150 463 804 260 0 373 0 166 20 23493 -8832 11 -33 -80 -27 -76 230 -39 -12 -48 130 -25 -8 -10 29 25 9 -22 68 271 88 41 -128 -122 -39 49 -153 172 56 -8 27 32 11 66 -206 -31 -10 -11 31 3 364 0 183 4 23649 -7727 594 193 150 -462 -594 -193 1 360 0 206 12 24586 -9377 -35 -10 -12 41 -65 -22 -39 122 59 18 -20 66 302 93 69 -223 -33 -13 -10 27 -224 -74 1 315 0 207 4 25109 -8732 352 115 81 -250 -351 -115 2 326 0 221 4 25564 -9647 -88 268 169 55 88 -267 3 322 0 228 4 25234 -7827 121 -368 -366 -120 -120 369 3 322 228 723 4 25324 -8168 -300 -100 -100 300 300 100 35 359 0 320 4 28012 -8309 204 65 43 -133 -204 -65 35 359 0 350 4 28179 -8403 39 12 14 -43 -39 -13 35 359 0 280 13 27730 -8498 301 97 -31 94 226 72 41 -125 36 11 41 -128 39 -121 -36 -12 43 -132 -226 -72 -32 98 -299 -96 35 359 0 320 4 28374 -8731 -205 -66 -42 132 205 66 35 359 0 280 4 27875 -8546 184 59 46 -146 -184 -59 35 359 0 350 4 26824 -8889 -14 44 39 13 14 -44 35 359 0 280 12 27276 -8643 103 -314 -309 -99 31 -98 -226 -72 -42 132 -42 -14 -80 250 41 13 -40 126 226 72 30 -94 35 359 0 320 4 26972 -8793 -204 -65 -43 134 204 65 35 359 0 280 4 26995 -8827 233 74 47 -145 -233 -75 35 359 0 350 16 27490 -9245 -84 259 75 24 -11 34 -91 -29 -103 314 53 17 -70 194 353 113 58 -198 60 19 103 -314 -100 -32 11 -34 72 23 84 -259 35 359 0 230 4 27607 -9207 175 55 16 -49 -175 -56 35 359 0 320 4 27087 -9147 -205 -65 -42 131 205 66 35 359 0 390 4 27748 -9071 -159 -50 -31 98 158 51 35 359 280 420 -20 27717 -8726 -8 -52 -24 -47 -38 -38 -47 -24 -53 -9 -53 9 -47 24 -38 38 -24 47 -8 52 8 53 24 47 38 38 47 24 53 8 53 -8 47 -24 38 -38 24 -47 0 0 420 0 0 420 0 0 420 0 0 420 0 0 420 0 0 420 0 0 420 0 0 420 0 0 420 0 0 420 0 0 420 0 0 420 0 0 420 0 0 420 0 0 420 0 0 420 0 0 420 0 0 420 0 0 420 0 0 420 36 359 420 600 -20 27697 -8726 -7 -46 -22 -42 -33 -33 -42 -21 -46 -8 -46 8 -42 21 -33 33 -22 42 -7 46 7 47 22 42 33 33 42 21 46 7 46 -7 42 -21 33 -33 22 -42 -10 0 600 -10 3 600 -8 6 600 -6 8 600 -3 9 600 0 10 600 3 9 600 6 8 600 8 6 600 10 3 600 10 0 600 10 -3 600 8 -6 600 6 -8 600 3 -9 600 0 -10 600 -3 -9 600 -6 -8 600 -8 -6 600 -10 -3 600 36 359 600 638 -20 27683 -8726 -7 -42 -19 -38 -30 -30 -38 -19 -42 -7 -42 7 -38 19 -30 30 -19 38 -7 42 7 42 19 38 30 30 38 20 42 6 42 -6 38 -20 30 -30 19 -38 -3 0 638 -3 1 638 -3 3 638 -2 3 638 -1 3 638 0 4 638 1 3 638 2 3 638 3 3 638 3 1 638 3 0 638 3 -1 638 3 -2 638 2 -2 638 1 -3 638 0 -3 638 -1 -3 638 -2 -2 638 -3 -2 638 -3 -1 638 36 359 638 674 -20 27680 -8726 -7 -41 -19 -36 -29 -30 -37 -19 -41 -6 -41 6 -37 19 -29 30 -19 36 -7 41 7 41 19 37 29 30 37 19 41 6 41 -6 37 -19 29 -30 19 -37 -11 0 674 -10 4 674 -8 5 674 -6 8 674 -3 10 674 0 10 674 3 10 674 6 8 674 8 5 674 10 4 674 11 0 674 10 -3 674 8 -6 674 6 -8 674 3 -10 674 0 -10 674 -3 -10 674 -6 -8 674 -8 -6 674 -10 -3 674 36 359 674 706 -20 27669 -8726 -6 -37 -17 -35 -27 -27 -34 -17 -38 -6 -38 6 -34 17 -27 27 -17 35 -6 37 6 38 17 34 27 28 34 17 38 6 38 -6 34 -17 27 -28 17 -34 -16 0 706 -15 5 706 -13 10 706 -10 14 706 -5 15 706 0 16 706 5 15 706 10 14 706 13 10 706 15 5 706 16 0 706 15 -5 706 13 -9 706 10 -14 706 5 -16 706 0 -16 706 -5 -16 706 -10 -14 706 -13 -9 706 -15 -5 706 36 359 706 733 -20 27653 -8726 -5 -32 -15 -30 -24 -23 -29 -16 -33 -5 -33 5 -29 16 -24 23 -15 30 -5 32 5 33 15 30 24 23 29 15 33 6 33 -6 29 -15 24 -23 15 -30 -21 0 733 -21 6 733 -18 13 733 -12 17 733 -7 21 733 0 22 733 7 21 733 12 17 733 18 13 733 21 6 733 21 0 733 21 -6 733 18 -13 733 12 -17 733 7 -20 733 0 -22 733 -7 -20 733 -12 -17 733 -18 -13 733 -21 -6 733 36 359 733 753 -20 27632 -8726 -5 -26 -12 -23 -18 -19 -24 -12 -26 -4 -26 4 -24 12 -18 19 -12 23 -5 26 5 27 12 23 18 19 24 12 26 4 26 -4 24 -12 18 -19 12 -23 -26 0 753 -24 8 753 -21 15 753 -16 21 753 -8 25 753 0 26 753 8 25 753 16 21 753 21 15 753 24 8 753 26 0 753 24 -8 753 21 -15 753 16 -21 753 8 -25 753 0 -26 753 -8 -25 753 -16 -21 753 -21 -15 753 -24 -8 753 36 359 753 766 -20 27606 -8726 -3 -18 -9 -16 -13 -13 -16 -8 -18 -3 -18 3 -16 8 -13 13 -9 16 -3 18 3 19 9 16 13 13 16 8 18 3 18 -3 16 -8 13 -13 9 -16 -29 0 766 -28 9 766 -23 17 766 -16 23 766 -9 27 766 0 29 766 9 27 766 17 23 766 23 17 766 28 9 766 29 0 766 28 -9 766 23 -17 766 17 -23 766 9 -27 766 0 -29 766 -9 -27 766 -16 -23 766 -23 -17 766 -28 -9 766 36 359 750 840 -10 27577 -8726 -6 -17 -15 -11 -18 0 -15 11 -6 17 6 18 15 11 18 0 15 -11 -2 0 840 -1 1 840 0 2 840 0 2 840 1 1 840 2 0 840 1 -1 840 0 -2 840 0 -2 840 -1 -1 840 36 359 840 880 -10 27573 -8726 -5 -15 -13 -9 -16 0 -13 9 -5 15 5 16 13 9 16 0 13 -9 -22 0 880 -18 13 880 -7 21 880 7 21 880 18 13 880 22 0 880 18 -13 880 7 -21 880 -7 -21 880 -18 -13 880 39 359 880 920 -6 27555 -8726 -4 -6 -8 0 -4 6 4 7 8 0 -4 0 920 -2 3 920 2 3 920 4 0 920 2 -3 920 -2 -3 920 1 352 0 298 8 26679 -11557 -217 -72 -102 309 223 67 30 -84 65 100 96 -294 -119 66 1 341 0 85 4 26754 -10381 -197 606 263 85 197 -605 0 328 0 133 8 26560 -9936 91 -198 -384 -132 -144 323 223 85 41 -40 43 14 28 -85 7 329 0 324 4 25762 -10695 -104 312 450 150 104 -312 7 329 324 386 4 25814 -10666 -96 306 325 103 96 -307 7 329 386 435 6 25818 -10473 90 70 120 -10 20 -100 -140 -50 -70 0 4 343 0 174 4 26126 -12648 -633 -201 -150 473 632 201 4 343 174 519 4 25335 -12372 644 205 151 -477 -644 -204 4 343 519 622 23 25363 -12409 40 10 20 50 80 30 50 0 30 -50 90 70 80 -20 20 80 80 30 50 -20 80 10 100 -280 10 -90 -60 -30 -20 -60 -60 -20 -90 30 -90 -50 -80 0 0 -40 -80 -40 -140 20 4 343 622 673 18 25463 -12439 110 40 30 60 70 40 50 0 40 -30 150 30 0 -40 -30 -30 20 -70 -80 0 50 -220 -100 -60 -80 0 -40 110 -110 10 -30 110 -50 10 4 343 673 723 7 25613 -12369 90 40 60 -20 90 -270 -10 -60 -140 -20 -90 260 1 348 0 238 4 25370 -12896 757 249 104 -318 -756 -249 1 355 0 133 4 25655 -13934 359 115 84 -260 -360 -115 4 380 0 701 4 26537 -13941 -373 -121 -66 202 373 121 6 408 0 165 6 26359 -15273 540 176 93 -281 -186 -61 -43 130 -354 -116 2 371 0 54 10 26414 -15050 -370 -119 -128 396 143 46 63 -193 45 14 36 -110 33 11 -98 302 148 48 7 413 0 128 4 26160 -18105 802 72 56 -629 -802 -71 7 413 128 839 12 26500 -18353 80 60 80 120 50 0 90 -100 100 -60 0 -50 -70 -50 -100 -140 -40 0 -100 110 -90 50 0 398 0 348 9 26725 -17398 -538 -49 -62 742 702 221 14 -214 -360 -102 7 -308 25 -52 193 -10 6 431 0 530 4 27468 -14999 261 -783 -222 -74 -261 783 7 434 0 68 4 27352 -15372 58 -175 -92 -30 -58 175 1 397 0 69 4 26816 -14047 417 142 120 -355 -417 -142 1 397 69 194 4 26816 -14041 423 141 122 -366 -423 -141 1 397 194 415 6 26846 -14031 150 30 0 20 70 0 90 -350 -220 -60 0 382 0 282 4 27569 -13587 -768 -245 -249 780 769 245 0 385 0 207 4 27513 -14219 -116 352 211 70 116 -353 6 346 0 486 4 28096 -13738 671 206 165 -536 -671 -206 6 346 486 534 6 28471 -13851 170 60 60 0 20 -100 -170 -60 -60 0 6 346 486 534 6 28541 -13691 120 40 60 -10 -20 -60 -100 -30 -60 0 6 346 486 534 6 28221 -13841 -10 40 20 10 160 30 -10 -60 -110 -40 1 324 0 253 17 29113 -15342 -347 -109 -42 137 -303 -95 -172 542 110 38 -63 176 186 60 16 -45 563 177 64 -194 -64 -62 -25 -112 73 -58 22 -90 -36 -85 -64 -41 6 354 0 149 12 28460 -16465 -114 -1 -8 83 -114 -10 -20 208 119 11 2 -46 58 3 -44 305 202 30 55 -476 -145 -15 6 392 0 370 8 28373 -18128 384 35 24 -416 -185 -7 -5 204 -118 -10 5 -67 -78 -11 7 361 0 286 13 28904 -17685 143 172 27 -23 9 -108 48 5 38 -408 33 5 8 -76 134 -128 13 -135 -56 -47 -437 -38 -68 772 3 277 0 115 13 30768 -14831 -624 -199 -32 97 -70 -24 -3 100 -45 103 -27 149 15 5 -5 49 35 146 -279 -89 -83 257 837 266 3 277 0 462 10 29817 -14467 -82 256 752 240 82 -256 -346 -110 108 -334 349 111 88 -271 -545 -174 -170 614 7 274 0 64 8 29779 -13916 -259 122 -131 410 416 142 241 -118 115 -351 95 27 103 -48 7 274 64 552 11 29399 -13376 380 130 40 0 230 -110 100 -330 40 -40 0 -50 -360 -130 -80 0 -210 100 -140 370 7 274 552 588 8 29659 -13536 120 40 160 -10 0 -40 -50 -10 -30 -70 -110 -40 -70 10 2 283 0 107 12 30481 -12605 -684 -219 -94 289 395 133 -41 127 -114 -38 -96 306 304 96 99 -303 -114 -36 39 -125 212 63 2 283 107 578 4 30492 -12606 -700 -225 -102 318 701 224 1 265 0 214 4 29732 -11416 989 315 112 -352 -989 -315 7 312 0 144 4 30196 -9928 96 -297 -588 -190 -96 298 3 300 0 297 19 29228 -11958 -267 -85 -170 527 173 56 -56 173 181 58 28 -88 167 54 -29 90 354 113 29 -88 168 53 -29 90 397 160 35 -110 -138 7 25 -223 -50 -43 -959 -306 6 326 0 396 7 29615 -12930 -392 -127 -240 805 532 173 75 -226 -136 -44 -18 -32 0 140 0 306 6 29286 -10536 -700 -231 -99 300 489 157 -43 143 200 71 0 327 0 73 17 28918 -9396 -40 170 30 40 90 30 120 0 210 70 10 30 -30 30 -10 110 -30 20 -10 70 170 40 180 -560 0 -90 -150 -40 -60 210 -420 -150 0 327 73 383 4 29570 -9223 -642 -208 -66 204 642 208 0 327 383 442 6 29098 -9196 20 50 210 50 10 -80 -50 -30 -160 -40 0 348 0 181 8 29349 -8280 -238 744 196 68 70 -212 139 49 103 -328 -142 -46 70 -212 1 237 0 140 4 30148 -8463 785 249 145 -459 -784 -249 7 297 0 188 4 29918 -6330 330 106 121 -378 -329 -106 3 343 0 180 4 29640 -6825 -209 645 323 105 209 -645 0 330 0 170 10 29674 -5795 427 149 151 -467 -384 -123 -66 203 -400 -129 -28 87 400 129 -27 84 -47 -15 1 285 0 162 6 29930 -3055 -79 275 436 137 110 -349 -482 -173 -30 95 0 181 0 104 4 30551 -1346 -399 -129 -126 390 399 129 0 235 0 246 4 29021 -2303 -534 -172 -100 314 533 172 6 248 0 73 10 28826 -2985 -414 -133 -82 253 94 30 -20 64 473 152 21 -64 188 60 94 -290 -342 -110 6 248 73 445 10 28420 -2868 620 210 40 0 60 -170 0 -70 -20 -10 -250 -80 -70 0 -280 -100 -50 0 6 248 445 509 21 28420 -2868 340 120 60 0 20 -40 0 60 180 60 70 -10 50 -160 -10 -60 -230 -60 0 80 30 10 10 50 -20 30 -70 -20 -30 -60 60 -70 -10 -50 -70 0 -280 -100 -50 10 6 299 0 398 4 27741 -4126 664 213 118 -370 -663 -213 6 299 398 634 4 27799 -4101 561 180 122 -380 -561 -181 6 299 634 687 6 28291 -4206 -20 220 60 10 20 -80 60 -40 0 -80 6 299 634 687 9 27861 -4236 300 110 60 -10 20 -40 0 -60 -40 -30 -220 -70 -80 0 -40 50 6 299 687 748 4 27911 -4296 0 70 100 0 -20 -60 3 331 0 314 4 28536 -5423 -482 -59 216 345 500 66 0 307 0 75 8 29239 -3746 233 75 223 -693 -671 -213 -17 53 -58 -19 -25 75 496 158 7 344 0 223 4 29412 -5608 -191 -61 -115 363 190 61 6 335 0 86 4 28617 -5862 -125 384 374 122 126 -384 0 322 0 231 4 28205 -5969 -112 347 345 112 112 -348 2 286 0 138 4 27892 -6038 -364 -118 -95 292 364 118 2 286 138 301 7 27463 -5916 220 90 130 20 50 -130 0 -60 -220 -80 -130 -10 2 286 301 348 7 27523 -5886 250 70 40 -70 20 -110 -190 -80 -80 0 -40 110 2 286 348 393 6 27593 -5926 80 40 70 0 20 -80 -50 -30 -110 -10 1 315 0 158 6 27859 -4958 -99 370 190 61 19 -58 -55 -18 121 -298 2 278 0 323 6 27157 -4907 394 128 83 -252 -461 -157 -56 137 79 26 2 250 0 201 4 27032 -4759 -125 383 463 150 124 -382 1 255 0 175 4 26713 -5597 469 151 40 -126 -468 -151 0 256 0 131 4 27300 -5813 -469 -151 -77 241 469 151 0 256 131 387 7 26774 -5713 150 50 80 -30 180 70 60 0 50 -190 -460 -140 0 256 387 433 11 26884 -5933 -40 170 60 0 10 20 -20 70 60 0 0 -60 120 0 20 -130 -100 -30 -50 -40 1 278 0 213 4 27361 -5790 -120 371 316 102 120 -370 2 250 0 105 4 26122 -4934 -262 -84 -21 68 262 84 0 249 0 244 4 25575 -4817 462 149 64 -198 -463 -149 4 232 0 119 4 26180 -3927 449 144 128 -398 -449 -144 4 232 119 546 13 26200 -3915 200 50 0 -90 40 -20 40 -160 50 40 110 30 20 70 40 0 50 -190 -330 -110 -110 -10 -110 320 4 232 546 646 13 26200 -3925 200 60 0 -90 40 -20 40 -160 50 40 110 30 20 70 40 0 50 -190 -330 -110 -110 -10 -100 290 4 232 646 706 6 26620 -4145 -10 70 50 30 0 50 40 0 30 -140 3 249 0 114 4 27105 -5207 -446 -145 -129 397 446 145 3 249 114 548 4 27096 -5210 -443 -143 -92 286 442 143 3 249 548 604 8 26600 -5091 180 40 140 60 80 0 50 -130 0 -60 -400 -120 -50 140 3 249 604 642 6 26610 -5161 360 120 60 -20 -10 -70 -320 -100 -70 0 4 217 0 91 4 26711 -2172 255 -802 -452 -144 -255 802 4 217 91 187 4 26715 -2164 259 -814 -464 -147 -258 813 4 217 187 308 11 26449 -2257 200 70 70 0 240 -790 -350 -100 -30 130 60 20 30 100 -130 400 -30 70 -50 30 4 217 308 445 8 26589 -2947 50 20 10 60 100 -30 80 40 100 10 30 -130 -350 -100 6 231 0 141 4 26156 -3852 448 144 24 -75 -448 -145 1 211 0 110 4 25718 -2490 459 148 87 -270 -459 -147 1 211 110 517 8 25728 -2489 410 140 50 -10 30 -100 0 -40 -270 -80 -40 -50 -140 0 1 211 517 561 4 26008 -2439 140 30 10 -100 -130 -30 0 212 0 113 4 26355 -2894 -459 -148 -70 218 459 148 4 223 0 1055 4 26439 -3153 -458 -148 -42 131 458 147 6 206 0 74 4 25567 -1985 444 140 20 -64 -444 -139 6 206 0 105 4 25653 -2256 -65 210 453 140 65 -210 6 206 105 1006 8 25708 -2006 90 30 90 -20 20 50 140 30 50 -200 -270 -90 -70 0 1 193 0 65 7 25421 -1442 438 144 85 -265 -187 -60 -51 57 -247 -79 -53 159 1 193 65 395 8 25406 -1455 130 60 330 90 70 -260 -110 -40 -70 0 -60 40 -240 -70 1 193 395 434 9 25616 -1515 0 50 60 0 -10 -50 160 20 -10 -50 -120 -30 -40 0 0 60 0 190 0 268 4 26381 -1131 162 -516 -469 -147 -161 517 0 200 0 105 4 26167 -2089 -98 306 472 151 98 -306 0 200 105 214 6 26329 -1729 90 40 140 20 10 -110 -90 -40 -130 -10 0 200 105 214 4 26079 -1779 170 40 80 -300 -170 -40 0 200 214 447 5 26079 -1779 120 40 50 -10 80 -290 -170 -40 0 200 447 490 5 26179 -1959 80 20 30 -50 0 -60 -90 -10 0 200 447 490 4 26079 -1779 130 30 20 -60 -130 -40 0 209 0 211 6 26947 -1425 278 88 120 -375 -485 -154 -65 206 206 65 0 209 211 521 4 27352 -1717 -490 -154 -69 219 489 155 0 209 521 580 7 26995 -1706 -10 50 60 50 120 -10 -40 -140 -60 0 -10 50 4 207 0 155 4 27339 -1694 -114 357 323 103 114 -357 7 261 0 607 10 27791 -2665 12 -39 -523 -167 -113 57 -139 411 219 404 409 130 110 -56 190 -617 -85 -100 7 261 607 708 22 27118 -2521 240 510 180 40 -50 -140 80 -30 200 150 0 -180 30 -80 60 -20 40 -180 -10 -80 -90 10 30 -130 -180 -50 90 100 -30 210 -110 200 -120 -50 -150 -310 -80 0 0 -100 -80 -10 7 261 607 708 5 27258 -2821 -10 40 290 70 0 -40 -240 -80 3 234 0 122 8 27191 -4039 -49 -16 -87 275 -303 -99 -169 536 463 149 193 -604 -66 -188 3 234 122 179 16 26703 -3665 170 50 80 100 -30 100 -30 -100 -90 10 40 80 -30 160 240 60 160 -490 -30 -70 50 0 -50 -280 -50 0 -70 260 -320 -80 3 234 179 353 14 26813 -3345 0 80 240 60 160 -490 0 -60 -30 0 -20 -50 -90 0 -50 30 -10 80 -40 60 -30 190 -20 30 -70 0 3 234 353 409 11 26883 -3305 80 40 60 -10 40 -140 60 -90 -20 -60 -50 0 -20 40 -60 20 -20 80 -70 30 7 291 0 151 12 27318 -3291 27 9 -51 159 118 38 51 -159 37 12 36 -111 202 64 -52 159 119 38 84 -260 -500 -167 1 280 0 50 4 27748 -3705 -263 -84 -72 225 263 84 1 280 50 366 4 27756 -3709 -271 -85 -74 236 271 85 1 280 366 408 4 27483 -3719 130 30 10 -60 -140 -30 0 284 0 373 4 27486 -3789 263 84 45 -140 -263 -85 1 282 0 206 4 28212 -3307 119 -368 -269 -88 -120 369 0 275 0 250 4 27924 -3330 -118 365 265 86 118 -366 7 179 0 164 4 27297 297 403 129 120 -375 -402 -129 7 179 164 633 16 27319 302 130 50 70 -10 0 30 50 0 20 -30 30 10 0 50 90 10 40 -180 -140 -40 -30 -30 30 -110 -10 -70 -170 -40 -110 300 7 179 633 693 8 27329 262 120 30 70 -50 10 -100 -50 -30 30 -90 -10 -70 -80 0 1 148 0 78 7 27605 1493 176 54 121 -356 -459 -131 -84 246 82 158 156 51 1 148 78 355 10 27369 1300 250 80 10 40 -30 80 190 40 90 -270 0 -60 -140 -10 -170 -70 -140 -20 1 148 355 393 4 27659 1370 100 10 20 -70 -100 -40 1 148 355 393 5 27379 1280 70 -10 20 -60 -10 -70 -50 0 1 169 0 429 4 27505 1029 405 130 117 -368 -405 -129 3 158 0 51 8 27192 961 -91 -30 -117 359 193 61 96 -72 86 27 89 -259 -261 -71 3 158 51 381 8 26994 1291 190 50 40 -110 150 40 50 -180 -190 -60 -50 -50 -90 -10 3 158 381 427 4 27104 1161 90 20 10 -70 -90 -20 6 176 0 220 4 27178 -148 -782 -251 -115 357 782 251 6 176 0 1085 4 26313 -140 612 194 71 -223 -612 -194 6 176 0 1085 4 26892 154 104 -323 -120 -38 -103 323 3 179 0 256 4 26130 -363 176 -539 -461 -150 -176 538 3 176 0 280 4 25578 -249 468 152 87 -267 -467 -153 4 140 0 196 4 25606 2024 795 257 116 -360 -794 -256 4 140 196 598 19 25660 1920 50 40 180 60 50 -10 240 80 0 120 140 50 70 -10 110 -280 0 -40 -30 0 -10 -30 -120 -40 -80 10 -220 -70 -60 -20 -10 -40 -160 -50 -100 20 17 139 0 240 4 25812 2769 118 -353 -399 -132 -118 353 17 139 240 1564 5 25930 2416 -399 -132 -118 353 311 103 110 -36 6 133 0 85 4 25553 3157 521 171 120 -367 -521 -171 6 133 85 140 7 25933 3140 -20 140 160 40 110 -360 -180 -50 -40 130 -40 10 6 133 85 140 8 25683 3010 -10 50 70 30 90 10 70 -20 30 -210 -130 -30 -40 150 6 133 140 490 4 25877 3268 198 66 125 -375 -198 -66 0 135 0 209 4 26320 2545 -391 -129 -117 353 391 129 0 135 209 549 8 25882 2606 190 60 0 70 -60 50 0 50 200 50 100 -350 -390 -110 0 135 549 584 5 26102 2656 80 10 20 -110 -70 -10 -20 20 0 124 0 305 4 30083 1460 -785 -256 -259 794 785 256 0 124 305 373 18 29277 1392 140 70 50 0 160 70 60 0 20 30 110 30 -120 340 -30 150 -40 40 0 60 100 50 100 10 220 -700 10 -90 -580 -170 -90 -50 -70 0 0 124 305 373 10 29547 2122 60 0 10 -20 0 -50 -20 -10 40 0 20 -40 0 -130 -40 0 -30 50 0 124 305 373 5 29377 1782 70 0 50 -140 -10 -80 -60 10 0 124 373 1118 9 29427 1452 390 140 -190 590 100 50 100 10 230 -780 -540 -180 -40 0 -40 50 0 113 0 194 4 30072 2340 801 250 252 -806 -801 -251 0 116 0 486 5 31755 1332 -199 -69 -105 361 257 88 31 -86 0 106 0 127 4 32042 1294 -160 477 383 128 159 -477 0 106 127 617 4 32429 1422 -393 -131 -161 483 393 131 3 119 0 410 4 33090 3085 1205 457 214 -564 -1205 -457 2 140 0 162 13 34755 -1108 -225 -83 -41 119 273 90 410 398 103 -170 -266 -288 4 -165 156 11 -27 205 166 125 147 -439 -524 -199 6 242 0 79 21 34895 -431 -276 -87 -58 238 -22 -8 -39 114 186 65 -15 46 55 20 52 -151 -44 -16 46 -133 29 10 -24 68 55 19 12 -31 67 23 15 -40 33 12 37 -104 -93 -41 -9 25 6 116 0 199 4 33512 -2679 -558 -179 -106 330 558 179 6 230 0 249 6 34318 -6061 72 -211 -339 -73 -133 420 245 76 93 -232 1 222 0 220 4 34044 -4400 148 -452 -576 -186 -148 451 1 222 0 1067 6 33545 -4827 -77 240 576 187 55 -169 -422 -262 -13 45 2 207 0 220 9 32949 -5367 -47 125 58 225 -86 264 310 100 191 -578 -404 -128 46 -76 -22 -7 2 207 220 1056 9 32940 -5370 -38 128 58 225 -42 127 386 -125 71 -216 -404 -128 46 -76 -22 -7 4 119 0 304 6 33056 -3301 -246 -79 -62 191 121 236 225 72 69 -212 4 119 304 488 6 32808 -3370 -40 160 140 270 190 50 60 -220 -90 -180 6 125 0 201 14 32912 -1732 -518 -167 -96 52 -95 296 438 142 21 -21 33 34 22 -78 73 78 348 112 75 -258 -234 -75 -50 51 -67 -23 6 113 0 201 4 32053 -1032 90 -277 -205 -67 -90 278 3 129 0 178 12 31725 -2841 818 253 27 -178 -66 -21 8 -23 -467 -150 130 -403 122 39 34 -105 -56 -18 27 -84 -316 -117 7 199 0 311 12 30721 -2773 -133 -45 -83 246 232 78 52 -153 279 94 25 -72 149 50 -53 156 97 33 111 -325 -626 -210 0 254 0 141 4 30703 -3187 380 125 124 -375 -380 -125 1 230 0 115 4 30711 -4413 341 109 60 -187 -341 -110 2 174 0 263 4 31027 -4229 577 185 110 -344 -576 -185 2 194 0 90 4 31487 -5583 -109 337 194 63 109 -337 2 243 0 237 4 31171 -6313 -468 -150 -114 355 468 150 0 211 0 221 16 30470 -9479 768 244 114 -320 -43 -16 42 -142 49 15 108 -333 -780 -251 -105 329 58 22 -8 32 -65 -21 -24 75 63 19 -9 30 -59 -15 7 202 0 207 7 33261 -8324 9 -98 -198 -43 -201 -124 -182 92 94 682 280 77 7 202 0 829 10 33270 -8422 -11 20 -143 10 -175 -112 6 -23 -123 307 -49 371 164 18 117 92 205 -585 2 214 0 68 4 33096 -9922 -44 -14 -156 438 73 23 0 190 0 217 6 32313 -11064 -157 -52 -177 571 522 155 144 -473 -356 -118 1 205 0 233 14 32681 -12152 -86 -27 -79 249 -44 -14 -246 773 -48 -14 -22 69 157 52 -24 83 382 127 24 -89 -22 -9 322 -859 -384 -120 1 205 233 450 20 32216 -11099 100 30 20 30 60 0 120 -70 250 -90 20 -40 170 -450 10 -90 -100 -30 -40 -50 -60 -20 -80 10 -60 -20 -10 -70 60 -200 -90 -10 -60 220 -70 40 -240 750 0 222 0 65 12 32511 -12205 263 84 20 -41 176 -98 62 108 165 -82 15 31 204 -113 -58 -110 117 -55 -118 -298 -604 -200 0 222 65 143 18 32521 -12199 260 70 30 -50 150 -80 60 0 0 30 50 0 290 -150 0 -50 90 -50 -40 -180 -50 -10 10 -70 -80 -50 -410 -120 -70 -50 -50 0 -180 510 0 222 143 401 17 32521 -12199 260 70 30 -50 150 -80 60 0 0 30 50 0 290 -150 0 -50 90 -50 0 -60 -90 -150 -70 0 -540 270 -40 80 -60 30 -110 0 0 222 401 438 23 33071 -12489 30 10 40 80 40 0 20 -60 -30 -10 0 -40 30 -20 30 30 0 110 50 0 -10 -60 20 -30 80 0 10 -20 10 20 60 0 0 -60 -50 -100 -30 -30 -40 0 -20 30 -240 110 0 222 401 438 17 32541 -12199 140 30 20 -90 100 100 70 -100 130 0 0 -50 -100 -70 80 -30 80 110 50 0 10 -50 -50 0 -60 -130 -40 0 -320 170 -100 0 3 213 0 182 4 32031 -11608 160 -488 -299 -98 -160 488 6 208 0 135 16 31143 -11366 -39 -13 -108 330 770 249 107 -329 -42 -13 48 -147 43 14 106 -323 -773 -250 -107 328 35 11 -10 33 -36 -12 -26 81 41 13 0 252 0 242 4 30798 -12542 -255 806 347 110 255 -806 7 246 0 225 4 31216 -12640 243 -766 -801 -254 -242 767 1 251 0 201 20 31022 -14553 -16 49 -26 -9 -148 457 95 31 7 82 116 37 12 -38 95 -6 81 -251 73 23 15 -46 -74 -24 63 -193 -44 -14 67 -206 -71 -23 -48 147 -135 -43 -13 43 6 314 0 121 30 30534 -17068 26 82 -43 -3 -35 413 1173 99 9 -103 -214 -18 10 -117 49 4 -24 -283 -176 -14 4 -53 -110 -9 -4 49 -207 -17 4 -50 -105 -9 -4 48 -77 -6 24 -315 -45 -2 6 -66 -284 -25 -24 264 114 10 6 -72 54 2 -7 124 51 4 -9 105 6 314 121 199 4 31462 -16593 0 110 200 0 0 -110 6 314 121 199 19 30512 -16983 -30 410 110 -30 100 50 710 30 60 -190 50 0 -30 -280 -170 -10 0 -60 -320 30 0 -60 -180 40 20 -320 -40 0 -130 120 30 230 -130 -30 0 70 6 314 121 199 4 30512 -17393 0 60 140 0 0 -60 6 314 199 469 16 30652 -17143 50 10 -10 170 680 60 -30 270 100 60 20 -140 50 0 -30 -280 -170 -10 0 -60 -320 30 0 -60 -180 40 20 -320 -170 120 6 314 469 522 4 30692 -17043 0 80 70 0 -10 -70 6 330 0 178 19 30798 -18259 -14 208 -64 -5 17 -194 -165 36 -18 188 123 12 -5 63 -99 -8 17 503 635 52 48 -564 72 78 9 -108 -77 -7 7 -99 -246 -22 16 -108 -56 -38 0 314 0 292 8 31502 -17574 -9 107 551 48 12 -140 -263 -23 7 -75 -337 -29 -10 108 7 331 0 190 25 31463 -17686 -115 -10 -39 442 175 15 -4 51 122 10 4 -53 196 17 -4 50 185 -31 -25 277 -210 -19 -11 118 533 49 10 -120 -203 -17 52 -94 -26 -197 141 12 46 -529 -123 -11 -38 427 -692 -60 65 -215 -49 -4 6 295 0 205 12 31421 -16073 -219 -16 -62 679 46 4 -5 56 124 12 -15 161 519 48 84 -900 -226 -24 10 -118 -246 -21 1 248 0 185 20 34487 -14725 -387 -123 -30 97 -277 -91 -134 420 276 88 -30 115 383 100 -18 63 39 32 33 -58 62 22 80 -233 59 20 55 -178 -60 -19 73 -232 -60 -20 11 -44 -39 -29 7 247 0 276 33 33383 -17242 127 11 33 -62 3 -305 -129 -11 -41 -156 -115 -10 24 -281 -189 -16 -38 432 110 10 -25 281 -97 46 -8 90 181 78 -11 121 -192 -17 -9 90 -239 -22 -18 191 402 37 8 -87 107 10 -6 60 255 -35 -8 92 384 36 18 -196 -247 -23 8 -92 -315 -31 13 -134 63 5 0 314 0 126 4 34413 -16877 842 77 65 -713 -842 -77 6 353 0 131 10 35713 -13069 -167 -54 -84 267 44 14 -35 16 -83 264 144 45 80 -200 -16 -93 32 10 2 342 0 294 18 35277 -10659 275 -17 175 -86 107 -99 128 -264 -3 -242 -92 -210 -128 -133 -226 -105 -106 -15 -224 33 -194 114 -132 166 -61 177 -6 150 38 162 83 147 110 110 1 276 0 181 4 34178 -10344 693 220 102 -320 -693 -220 7 263 0 232 4 34028 -12508 -209 650 410 131 209 -651 2 140 0 198 18 33708 -11507 -71 -22 -111 355 -69 -21 -43 133 -21 -6 -284 814 132 44 -26 89 -282 -93 -46 226 804 249 87 -279 -80 -25 170 -544 72 23 197 -611 -482 -152 3 280 0 267 4 34654 -9657 -650 -208 -76 237 651 208 1 218 0 275 4 33366 -8521 274 -835 -642 -210 -273 835 1 203 0 183 12 33742 -7040 -308 -97 -25 84 -231 -77 -61 200 301 101 -42 136 154 51 44 -139 308 99 62 -206 -226 -70 2 404 0 73 4 36353 -14460 136 -548 -156 -39 -136 548 1 390 0 236 4 36128 -14575 160 -641 -224 -55 -159 641 3 386 0 161 10 35766 -14365 -50 103 20 112 83 79 123 13 58 -26 74 -98 -6 -124 -82 -92 -118 -19 0 357 0 160 13 36511 -16919 -300 -74 -21 85 41 12 -30 21 -10 120 178 15 8 -80 62 8 -13 79 177 33 65 -211 -147 -41 3 140 0 277 23 36632 -16479 -39 23 -26 88 -241 232 -140 212 -65 -9 -17 69 62 239 79 126 488 498 146 52 28 -50 164 -11 222 -131 37 34 81 -67 143 -155 -51 -43 74 -173 7 -173 51 -14 -43 -124 -539 -538 3 140 0 213 10 37061 -16422 -604 -129 -78 7 -270 924 620 624 439 172 86 8 121 -68 350 -865 -64 -128 3 140 0 241 10 38306 -11495 28 167 190 1 -63 -377 -499 83 5 28 -46 8 12 75 46 -8 14 82 7 140 0 168 6 40055 -2651 -138 -57 -232 556 274 114 55 -130 -162 -54 6 140 0 192 19 36902 -2475 64 -158 -234 -80 -8 65 64 11 -118 304 141 58 26 -42 61 26 -17 37 311 127 44 -107 -117 -49 11 -24 -67 2 34 -81 -131 -53 -10 25 6 -36 0 140 0 233 8 37942 -3081 -437 -195 -72 164 114 73 12 -28 177 76 -15 36 140 61 1 140 0 286 9 39601 -55 -363 -125 -13 31 -41 -16 -62 46 71 57 -11 29 320 134 47 -120 0 104 0 156 12 30842 5257 -174 -61 -92 281 -139 -44 -41 119 95 31 -44 166 248 88 62 -183 115 37 28 -102 -143 -44 7 140 0 234 14 34444 16088 -29 -123 -60 29 -26 -63 -414 90 1 57 -183 44 21 97 176 -41 27 68 218 -48 10 48 168 -37 13 -84 3 87 0 56 15 34285 15188 -32 -77 1 -70 -80 15 -3 -16 -606 135 30 148 408 -80 -4 -19 50 -10 4 21 35 -7 5 26 160 -32 -5 -26 3 87 56 438 12 33575 15170 10 130 50 20 350 -70 10 -30 100 10 160 -30 20 -70 -20 -10 0 -70 -120 0 -20 20 0 140 0 175 4 34115 20372 -440 -189 -99 231 440 188 3 140 0 190 4 34137 20839 -604 -272 -96 213 605 271 6 140 0 223 4 32933 20118 604 266 99 -222 -605 -267 7 140 0 226 19 37101 23574 -376 -420 -29 29 -21 -22 -113 121 691 793 885 30 -32 -206 -256 -3 12 -188 -22 -12 -36 72 4 128 -326 -3 -203 -107 -158 -185 166 -104 15 -39 -23 -12 1 140 0 241 20 38464 23384 58 -254 -1403 -713 -123 177 477 242 -87 234 -55 7 -400 -408 -171 125 481 477 38 246 516 268 45 -89 109 56 44 -88 277 94 103 -190 -277 -93 12 -48 121 -208 3 140 0 190 4 37698 22343 -102 201 1353 685 102 -201 6 140 0 163 4 41969 6868 262 -658 -357 -142 -262 658 0 140 0 205 4 42285 4863 -238 592 339 135 237 -591 6 140 0 195 4 41791 5553 107 43 306 -765 -107 -42 1 140 0 213 4 41446 5415 347 139 306 -764 -347 -139 2 140 0 207 16 41621 4979 130 -325 -768 -306 -41 107 -103 -38 -281 645 890 353 149 -373 -66 -24 -41 105 -186 -42 -12 -35 114 -277 136 23 53 55 -40 108 6 140 0 211 7 41305 -3165 -32 -148 -258 66 -4 -22 -54 10 -16 64 44 98 3 140 0 226 11 40626 -14400 -394 64 99 519 138 96 -42 66 68 48 -51 91 764 -132 -68 -370 -342 52 -98 -67 1 189 0 140 4 16789 -18990 396 -49 -39 -312 -395 48 3 429 0 143 12 18640 -20096 19 -80 -218 -19 9 83 -82 -21 -39 298 154 -1 -22 193 152 14 -4 -85 77 21 35 -411 2 443 0 158 8 19747 -18788 31 -290 -329 -26 -4 49 -65 -5 0 229 274 94 113 1 1 496 0 185 15 21544 -21036 -353 -39 2 130 121 6 29 -24 -8 108 -128 -32 -6 69 -42 -3 30 -113 -108 -7 -7 194 92 5 17 76 332 16 7 502 0 182 11 21553 -21101 32 -392 -240 -3 2 -22 -88 -8 -30 22 17 189 130 -12 -10 105 -143 -40 -9 126 2 516 0 70 8 21630 -22167 48 -491 -484 -41 -21 465 -33 -4 -7 76 437 48 6 -57 0 519 0 118 4 21269 -22099 -451 -36 -30 380 451 35 7 481 0 187 4 19001 -23371 444 41 27 -297 -443 -41 6 474 0 50 4 19514 -23876 30 -392 -453 -37 -32 393 2 514 0 133 18 20172 -23567 -233 -21 7 211 -91 2 -85 -65 42 -156 -207 -18 -37 472 218 18 -32 -144 185 -30 -43 214 232 21 7 -85 -104 -9 63 -197 -35 -140 106 10 1 523 0 147 8 21212 -23178 -573 -42 8 -96 -219 -18 -22 265 215 18 -3 44 577 47 7 521 0 168 4 21283 -23519 -53 563 275 26 53 -563 0 518 0 187 6 20460 -23788 435 36 20 -250 -46 -4 31 -366 -389 -32 2 140 0 300 10 20976 -25230 50 -827 -333 -38 -14 143 -37 -2 -28 85 32 18 -60 540 51 17 -3 50 3 467 0 197 16 19452 -24669 -52 -4 2 -41 -92 -6 3 -42 -29 -3 -3 41 -79 -5 -14 207 443 36 19 -208 -63 -4 3 -41 -30 -2 -3 38 -102 -6 0 140 0 327 6 19022 -26521 -594 -59 -48 595 138 31 312 -3 152 37 6 140 0 260 6 18352 -25513 589 37 33 -380 -76 -7 3 -37 -492 -48 0 140 0 286 5 18212 -25414 83 -1000 -528 -29 -68 1010 452 54 1 387 0 160 14 17930 -24492 250 41 16 -177 -241 -30 6 -72 -300 -26 -60 702 544 47 19 -225 -30 -2 -5 59 -348 -30 32 -368 123 11 0 417 0 144 12 18753 -24815 62 5 1 -166 -518 -40 -15 190 314 15 -17 208 -314 -35 -16 203 522 40 26 -179 -63 -5 7 282 0 221 6 16776 -25266 -167 -14 -79 26 -158 407 198 15 52 -26 3 319 0 58 20 17354 -25227 -93 -8 -11 44 -37 -3 -2 28 35 3 -7 79 -74 -7 7 -101 -88 -8 -11 101 -72 -6 7 -82 32 3 2 -29 -32 -3 -1 -42 -94 -8 -34 246 445 55 0 140 0 176 16 17114 -26239 -197 706 171 15 56 -176 32 6 92 -381 40 4 -37 399 30 0 -14 180 173 14 41 -537 -97 -8 5 -53 -108 -9 14 -141 7 140 0 252 4 20202 -26626 -455 -28 -24 386 455 28 0 140 0 208 6 21700 -27492 33 -302 -145 -10 20 -90 -131 -9 -44 392 6 140 0 223 18 22021 -28315 -220 -115 -133 226 27 38 -115 181 117 66 117 -166 -27 -13 114 -197 38 18 48 54 2 110 -61 -4 -25 408 113 6 36 -4 20 -528 -24 2 0 140 0 299 4 22775 -27976 38 -504 -524 -38 -37 503 3 140 0 184 4 23986 -26796 121 -1263 -211 -20 -120 1263 3 140 0 297 9 23761 -29072 44 -302 -33 -18 -732 -61 -25 275 30 52 57 21 583 50 1 -23 3 140 0 241 10 23349 -28610 10 118 328 26 21 -563 -685 -48 -6 92 28 1 -2 27 -27 -1 -24 328 1 140 0 174 17 21943 -28786 175 8 43 -157 -211 -19 -6 67 -74 -17 6 -57 -64 -5 -7 210 47 4 -3 39 -48 -2 -9 32 -2 181 340 18 8 -172 -201 -11 7 140 0 274 7 24117 -31152 570 45 27 -24 35 -409 -567 -50 -7 101 -41 -3 2 140 0 265 12 26385 -30468 -454 -251 -114 212 41 15 61 229 -24 -4 88 203 357 38 19 -191 -287 -31 -89 -196 383 143 0 140 0 263 16 26740 -29059 157 -1578 -398 -242 -42 85 -42 522 53 6 -4 35 79 8 -19 25 -115 -12 -88 884 89 9 -5 60 32 4 -6 65 46 112 0 140 0 166 10 25201 -29966 -474 -39 -22 275 132 0 12 -152 64 4 -2 22 151 -10 -10 152 127 20 6 140 0 220 4 25100 -27877 -821 -73 -50 559 821 73 0 140 0 202 22 24171 -27970 -105 1178 54 0 -3 39 191 15 10 -95 -59 -5 21 -185 296 23 -18 303 178 18 52 -662 -183 -16 -18 211 -294 -34 23 -203 -87 -8 50 -559 197 13 7 -90 -353 -28 -10 82 2 140 0 192 8 24822 -26645 -1028 -92 -19 202 1233 109 68 -764 -66 -6 5 -61 -137 -12 0 140 0 207 6 25397 -26395 432 43 56 -727 -592 -47 -52 645 163 -1 1 140 0 211 4 26259 -27523 328 27 25 -305 -329 -27 1 501 0 99 4 26366 -25077 -522 -33 -18 279 522 33 0 496 0 73 4 26652 -25193 -51 706 269 19 51 -706 0 496 73 369 4 26875 -24462 51 -716 -279 -20 -51 716 0 496 369 426 4 26721 -24883 0 60 90 0 0 -60 0 500 0 171 15 26820 -23531 4 -42 -103 -19 -5 54 -137 -11 -3 39 -43 -3 -8 207 169 39 159 -5 3 -36 29 3 16 -173 -30 -3 4 -46 7 497 0 198 4 25099 -24710 -73 855 523 45 73 -855 1 480 0 241 4 25343 -22368 376 35 71 -779 -376 -34 1 480 241 564 4 25528 -23132 -64 776 164 14 64 -776 1 480 564 609 4 25508 -22880 0 260 140 0 0 -260 1 496 0 175 4 24798 -23425 94 -997 -569 -54 -94 998 1 496 175 465 14 24254 -23640 -10 40 60 20 -20 100 460 40 80 -540 -380 -60 40 -160 380 20 -10 -190 -480 -30 -60 520 370 60 -10 170 1 496 465 563 16 24314 -23880 40 30 350 30 40 -80 60 0 20 -80 -40 -30 -340 -30 40 -170 380 30 -20 -170 -20 -20 -310 -20 -120 -30 -30 60 -20 340 1 509 0 213 4 24961 -25351 -554 -48 -18 204 555 48 2 140 0 160 13 25609 -26158 -206 -17 3 -46 -31 -2 -1 39 -125 9 -69 825 510 40 67 -823 -66 -4 -4 -44 -45 -19 -30 -2 0 140 0 248 4 22641 -26112 20 -287 -527 -35 -20 287 1 140 0 256 9 22013 -26267 46 -10 23 -194 -389 -27 -31 460 363 29 26 -174 -12 -33 -48 -3 3 140 0 268 6 21724 -25161 2 -34 239 42 10 -554 -355 -16 -44 529 3 520 0 185 4 22054 -25148 911 68 25 -335 -911 -67 0 498 0 975 4 23258 -23337 -798 -72 -49 550 797 72 0 486 0 186 16 24078 -23032 162 13 17 -193 -352 -30 -100 1162 352 30 17 -195 -163 -14 9 -107 163 14 17 -196 -150 -13 14 -164 150 13 17 -193 -163 -14 1 466 0 564 4 24051 -20790 -359 -26 -25 341 358 27 1 476 0 169 12 23437 -21554 -98 -8 -21 239 341 29 64 -609 -356 -31 -23 261 101 9 7 -75 80 7 -21 244 -79 -8 2 483 0 164 4 22968 -22565 -50 647 243 19 50 -647 1 480 0 145 7 23000 -21640 -245 -18 -4 60 88 33 278 16 22 -295 -122 -19 3 489 0 315 4 21830 -22073 -26 341 1196 92 27 -341 0 503 0 174 16 21888 -22646 -48 411 39 3 -4 52 738 60 4 -47 42 4 7 -88 126 10 12 -144 -122 -10 7 -87 85 7 4 -47 -129 -11 4 -51 1 492 0 140 4 21797 -21651 818 65 6 -82 -817 -65 0 491 0 174 12 22152 -20610 27 -358 -432 -32 -26 353 177 17 5 -177 32 -19 -1 35 74 3 1 -30 31 24 -23 181 6 479 0 115 17 22301 -20274 50 4 10 -121 -669 -40 -44 570 207 14 -3 -370 29 3 5 -69 55 4 -5 62 116 10 4 -63 37 2 -37 438 209 16 -10 -138 1 357 0 643 4 23129 -18980 -36 494 344 24 35 -494 0 445 0 129 4 23180 -19601 -40 402 365 36 39 -402 0 445 129 676 10 23150 -19350 30 150 70 -10 30 30 100 10 100 -20 30 -50 0 -320 -310 -30 -30 40 0 445 676 721 7 23290 -19590 -10 150 10 20 80 10 30 -40 0 -120 -70 -20 1 422 0 91 4 24899 -19046 50 -618 -365 -29 -50 618 1 422 91 358 10 24599 -19693 -60 580 30 40 160 0 30 -20 10 -60 50 -60 30 -220 0 -110 -40 -130 1 422 358 581 9 24599 -19693 -60 580 30 40 190 -20 10 -60 50 -60 30 -220 0 -110 -40 -130 1 454 0 175 17 24196 -20244 -52 711 366 29 5 -101 19 2 13 -79 -136 -6 -20 -24 7 -135 26 -25 177 33 192 -5 17 35 -29 -1 -8 134 176 23 35 -524 1 454 175 241 14 24214 -20004 -30 480 330 20 30 -180 -180 -10 40 -50 -30 -80 50 -50 370 30 -20 170 170 0 10 -460 -570 -50 -60 120 1 454 241 547 15 24214 -19994 -10 450 310 40 20 -170 -160 -10 0 -150 50 -40 370 30 -20 170 170 0 -10 -280 -80 -50 -370 -20 -140 -90 -40 80 1 454 547 603 7 24324 -19954 40 20 60 -20 10 -130 -20 -20 -70 -10 -20 20 7 479 0 573 4 24706 -21154 -38 453 337 28 37 -453 4 414 0 579 4 24654 -21185 49 -625 -357 -28 -49 625 7 477 0 183 4 24756 -21803 -54 643 367 31 54 -643 2 446 0 163 13 25562 -20396 48 -674 -338 -27 -9 182 156 13 20 -30 -22 256 58 6 -7 74 -250 -21 -18 224 57 5 2 -35 2 461 0 162 6 25732 -21721 -41 453 362 32 27 -300 -257 -23 38 -150 0 486 0 149 22 26952 -22002 33 -391 -103 -8 27 -317 -168 -15 -28 317 -85 -7 -23 270 -112 -10 -22 244 135 12 -51 567 69 6 -4 44 129 11 3 -29 342 29 14 -169 -186 -16 20 -397 -29 -2 12 -141 2 468 0 165 10 27016 -20381 43 -499 -342 -30 3 -30 -131 -12 -3 30 -43 -5 -42 605 125 10 10 -126 2 435 0 108 12 25846 -20092 -189 -16 -4 44 -66 -6 -38 423 132 12 4 -203 137 12 3 -35 99 9 17 -187 -99 -9 3 449 0 331 4 26438 -19780 -54 633 579 50 54 -633 3 433 0 168 4 27446 -19064 483 42 17 -189 -483 -43 0 440 0 86 12 27434 -19542 73 8 -26 282 216 19 23 -279 251 20 15 -184 -288 -23 22 -274 -165 -13 -23 272 -83 -8 1 459 0 196 4 28031 -20146 -484 -41 -17 199 484 40 3 466 0 217 4 27197 -20876 -37 419 200 18 36 -420 0 465 0 212 8 27538 -20773 -148 -12 -24 269 150 13 -7 78 193 16 38 -427 -195 -17 2 509 0 138 4 27520 -22384 -464 -28 -17 275 465 29 1 494 0 102 12 27929 -21893 -638 -56 -9 100 -89 -78 -105 -9 -74 64 -9 100 62 76 103 9 103 -63 -38 438 637 56 37 502 0 200 18 28730 -21678 -19 214 -115 -9 18 -208 -225 -19 -18 207 -56 -6 23 -213 -166 -17 -71 818 143 12 12 -134 384 33 -11 127 142 12 32 -366 55 5 38 -442 37 502 0 230 4 28596 -21473 18 -208 -225 -19 -18 207 37 502 200 720 4 28388 -21514 187 17 15 -164 -187 -17 38 502 720 810 4 28410 -21532 147 14 12 -125 -148 -13 37 502 810 860 4 28425 -21544 120 11 8 -97 -119 -11 32 502 860 940 -4 28429 -21548 112 10 8 -88 -112 -10 53 -34 940 -46 -43 940 -53 34 940 46 43 940 0 453 0 203 4 29166 -20037 -477 -40 -16 195 477 40 7 425 0 107 8 29061 -19108 69 -736 -211 -17 -25 273 -245 -21 -16 194 284 21 -25 272 3 406 0 194 4 28580 -18951 474 40 16 -196 -473 -40 6 384 0 70 7 29550 -19066 149 13 58 -605 -59 -5 8 -96 -464 392 -50 595 6 458 0 223 6 29596 -20448 -508 -44 -25 308 210 18 8 -104 298 26 3 379 0 255 4 29775 -19861 -99 1078 461 42 99 -1078 1 388 0 249 4 30114 -20621 -55 640 199 17 56 -639 0 356 0 194 4 31371 -21113 -556 -48 -18 215 556 48 1 370 0 60 13 31135 -22514 -211 -19 -46 522 187 17 -12 131 135 12 11 -133 248 21 46 -520 -209 -18 3 -33 -77 -7 -72 -6 0 401 0 229 12 30097 -21007 241 23 149 -1554 -949 -88 -46 724 705 66 -23 251 -192 4 -56 83 -9 104 54 73 155 15 1 465 0 227 4 28994 -21569 401 35 19 -219 -401 -34 6 461 0 232 4 29679 -21471 -507 -43 -20 223 508 44 0 416 0 323 4 29584 -23245 453 35 17 -219 -453 -35 3 405 0 307 4 30539 -23165 -1483 -131 -26 294 1483 131 3 407 0 186 8 30454 -24736 -43 475 -73 180 38 244 -69 485 230 60 87 -344 62 -1080 7 425 0 309 10 29917 -24996 -214 -19 3 299 715 75 12 -146 336 23 8 -163 -327 -26 4 -35 -535 -47 6 140 0 179 14 30021 -25936 -24 -2 -34 499 879 70 65 -817 -452 -36 -21 257 195 15 -33 414 -359 -28 28 -312 44 4 17 -282 -288 -21 2 450 0 344 13 29026 -25035 -51 -4 -52 615 250 21 33 -388 451 38 3 -28 54 4 4 -49 -28 -3 15 -177 -27 -23 -648 -54 7 140 0 196 6 29721 -26192 -312 -23 -32 435 -343 -25 -21 291 654 48 6 140 0 251 24 27962 -26420 -47 -4 -24 821 103 8 4 -52 284 22 -3 47 300 -18 -16 -108 -158 -12 15 -196 130 10 30 -364 -117 -9 14 -181 155 12 10 -128 -159 -13 7 -86 -127 -11 -6 82 -248 -20 7 -82 -131 -10 0 489 0 178 10 28307 -25030 -455 -36 -21 252 136 11 9 -106 320 26 -9 103 140 11 28 -352 -140 -11 0 451 0 230 8 29398 -22640 -633 -55 -21 232 432 39 -17 191 -122 -10 -17 191 308 27 0 486 0 230 4 28430 -22726 -618 -53 -20 236 618 53 3 476 0 76 12 28317 -23745 -11 125 105 9 19 -242 86 7 58 -721 -141 -11 -53 667 -90 -7 -9 108 -93 -8 -5 62 7 500 0 151 4 27344 -24850 33 -417 -374 -29 -33 416 1 521 0 158 4 27841 -23939 53 -656 -156 -12 -53 655 0 140 0 294 8 27532 -26106 -734 -52 -35 485 230 16 14 -187 426 30 6 -89 78 5 0 140 0 167 14 26997 -27563 -92 -8 -35 404 747 62 29 -582 -557 -47 -8 96 415 35 -26 226 -77 -7 -8 96 -340 -29 14 -160 -68 -6 7 140 0 222 8 28248 -29168 -121 -12 -6 63 -63 -7 -27 253 55 5 -6 61 128 14 6 140 0 228 21 28165 -28494 25 -235 -119 -13 -25 235 -55 -7 17 325 125 13 21 -198 398 86 123 -30 -22 202 123 12 23 -206 57 7 -17 -357 -119 -13 -25 234 -211 -22 26 -242 -94 -30 -58 258 3 140 0 197 8 30265 -30321 -121 -27 -182 360 209 103 15 -29 29 14 140 -338 -82 -34 7 140 0 262 10 29914 -31733 -332 616 25 31 -39 84 210 119 48 -82 38 2 329 -613 8 -68 -232 -130 1 140 0 166 14 31173 -30403 -150 -135 -37 41 -71 -65 -182 215 99 90 39 -3 103 -133 64 57 -123 116 3 39 100 89 193 -201 -76 -68 3 140 0 167 4 30412 -28433 439 203 111 -241 -439 -203 6 140 0 208 10 30224 -28690 -356 -47 -12 140 -62 9 -8 91 181 -6 -3 32 364 31 14 -162 -123 -10 1 140 0 241 8 30071 -27819 54 -240 -38 -3 2 -41 -65 -3 -3 36 -34 -1 5 257 1 140 0 329 6 30430 -27267 -212 -17 -27 340 -145 -11 -21 263 357 28 3 140 0 168 15 32546 -28203 -330 -301 -135 152 86 80 42 -44 -21 37 24 22 27 -30 115 105 -52 56 -25 -23 -20 21 24 23 -23 24 92 90 1 140 0 163 14 31901 -31543 -253 368 126 71 149 -213 -44 -26 73 -76 -70 -40 23 -40 184 48 -24 42 65 36 81 -144 -316 -175 -74 130 1 327 0 164 4 35372 -24325 -445 -79 -43 241 445 79 0 397 0 158 4 35326 -22188 33 -342 -233 -22 -32 342 0 301 0 245 4 34295 -22981 827 77 49 -525 -827 -77 6 312 0 222 8 34670 -23685 -24 -131 -96 -65 -130 24 -65 96 24 130 96 65 115 -15 0 140 0 363 4 32416 -25271 61 -639 -319 -30 -61 638 0 140 0 240 4 31182 -25742 769 71 50 -544 -769 -70 0 406 0 455 19 31134 -24825 -30 350 70 10 270 20 10 -40 100 10 -40 410 110 10 0 -80 70 0 40 -420 -70 0 0 -90 -100 0 -10 60 -60 -10 10 -150 -30 0 0 -50 0 406 455 640 11 31134 -24825 -30 350 340 30 10 -40 130 10 20 -20 0 -70 -110 -30 10 -150 -30 0 0 -50 0 406 640 686 5 31484 -24595 -10 100 110 20 20 -20 0 -70 6 341 0 81 4 31818 -24429 715 64 36 -406 -715 -64 6 341 81 134 10 32078 -24445 130 30 30 30 120 0 20 -30 100 10 30 -60 10 -260 -400 -40 -30 80 6 341 134 480 4 32096 -24776 -31 341 436 40 31 -342 6 341 480 532 4 32489 -24700 -359 -31 -23 260 360 31 0 389 0 317 4 31000 -23377 610 57 31 -324 -610 -57 6 346 0 245 4 32476 -23026 -1142 -101 -21 233 1142 101 2 321 0 115 22 32130 -24400 -21 235 -122 -10 -22 249 107 10 -18 206 -105 -10 -20 226 164 14 -25 286 241 21 17 -195 -77 -7 7 -84 479 41 19 -227 -98 -9 20 -219 91 8 19 -213 -352 -30 24 -263 2 321 115 417 22 31949 -23720 -20 230 160 10 20 30 150 10 0 -20 50 0 430 40 10 -230 -90 0 0 -90 10 -120 100 -10 10 -210 -300 -20 -40 -10 0 -20 -90 -10 -350 -20 -20 230 90 10 -10 210 2 321 417 484 4 31966 -23919 804 73 23 -255 -803 -73 2 321 417 484 4 32761 -23661 -816 -74 -23 255 816 74 2 321 484 522 6 32309 -23590 -10 50 20 20 70 0 20 -20 0 -80 2 321 484 522 5 32159 -24030 -10 70 30 30 110 -30 -10 -60 1 297 0 170 10 33463 -22318 -385 -35 -21 226 59 6 7 -69 181 16 -8 87 98 9 21 -86 33 3 3 311 0 160 14 32539 -22347 -125 -11 -45 516 -85 -7 -15 169 -75 -6 -15 169 218 19 -9 111 223 19 85 -974 -67 -6 5 -58 -89 -7 3 311 0 640 4 32587 -22083 -4 -35 -33 4 3 33 1 360 0 161 6 31836 -21804 -24 275 241 22 40 -451 -300 -28 -16 176 0 368 0 317 12 31771 -21802 -887 -76 -23 234 216 21 -13 126 -216 -20 -21 227 595 54 21 -234 -175 -16 9 -114 473 42 6 321 0 258 14 31717 -21223 -24 -3 -31 338 430 39 12 -128 435 40 17 -194 -408 -37 23 -249 -66 -5 2 -24 -141 9 -6 59 -227 -21 1 351 0 153 15 31274 -20132 -555 -48 -20 233 544 45 173 79 24 -54 65 5 -16 194 307 23 74 -809 -239 -20 -4 53 -63 -5 -134 419 -165 -14 3 332 0 159 19 32035 -18624 -273 -23 -6 143 63 36 201 17 23 -25 746 71 21 -236 -125 -11 -8 110 -304 -27 33 -335 265 23 10 -115 -407 -35 -27 451 -114 -10 -4 39 -100 -9 6 291 0 81 12 32519 -20182 270 22 16 -183 -791 -66 -30 361 -149 -12 -3 34 148 12 -14 170 428 35 -2 28 94 7 4 266 0 369 19 33815 -18762 -10 390 70 420 420 -90 10 -50 -40 -160 -20 -270 10 -230 50 -320 120 -390 -200 -70 -120 -70 -90 -10 -150 450 -40 230 0 80 30 10 0 30 -10 50 4 266 369 445 20 33825 -18762 30 90 0 300 50 410 250 -50 -50 -430 10 -360 40 -270 90 -310 40 -70 0 -60 -180 -90 -60 0 0 70 -40 70 -100 340 -10 130 -60 100 20 80 -10 50 4 266 445 521 16 33855 -18372 50 370 20 30 100 -10 20 -10 0 -70 -50 -290 10 -510 40 -250 140 -400 0 -40 -80 -40 -40 0 -20 30 -140 440 -50 280 4 266 521 710 4 33855 -18742 0 160 40 0 0 -160 4 266 521 710 4 33855 -18522 0 150 40 0 0 -150 0 317 0 307 11 34350 -20141 20 90 130 -20 30 60 340 -10 880 120 70 -50 80 40 90 -30 -40 -110 -1510 -140 0 317 307 353 5 35880 -19931 80 20 30 -30 -10 -100 -100 20 0 317 307 353 5 35320 -19971 170 10 10 -120 -140 -30 -30 30 0 317 307 353 6 34870 -20011 170 10 0 -110 -60 -40 -80 0 -20 20 0 317 307 353 6 34350 -20131 20 80 120 -20 0 -90 -50 -30 -40 0 0 317 353 401 5 35330 -19971 160 10 0 -120 -130 -30 -20 20 0 317 353 401 6 34870 -20011 160 10 0 -110 -20 -30 -110 -10 -20 20 3 294 0 112 27 33875 -19232 -70 860 60 400 70 20 410 -110 80 90 90 0 150 -1380 130 -50 710 70 60 60 0 170 -110 1210 60 20 60 -70 150 80 160 10 10 -70 150 20 120 -1370 -70 -340 -310 -290 -920 -120 -350 10 -330 200 -100 180 -70 20 3 294 0 112 8 34645 -17832 20 50 250 60 370 -10 30 -70 -10 -60 -520 -60 -120 0 3 294 0 112 7 34065 -19922 -30 90 20 30 80 10 30 -20 0 -90 -30 -30 3 294 112 179 25 33855 -18812 -50 440 60 400 70 20 360 -90 90 -1230 90 -240 70 -70 210 -70 820 80 170 120 80 210 -120 1370 180 20 10 -70 150 20 120 -1370 -70 -340 -310 -290 -920 -120 -350 10 -330 200 -100 180 -70 20 -170 550 3 294 112 179 7 34065 -19922 -30 90 20 30 80 10 30 -20 0 -90 -30 -30 3 294 179 371 25 33855 -18812 -50 440 60 400 70 20 380 -100 -40 -720 160 -680 -220 -100 90 0 130 -160 230 -100 990 90 210 150 120 280 -120 1350 180 40 120 -1370 -70 -340 -310 -290 -920 -120 -350 10 -330 200 -70 150 -100 50 -170 560 3 294 179 371 8 34055 -19892 -10 70 20 20 70 10 30 -20 0 -90 -30 -30 -40 0 3 294 371 533 15 33855 -18372 50 370 20 30 110 -10 20 -50 -60 -400 10 -370 60 -360 120 -330 0 -60 -80 -40 -40 0 -20 30 -140 450 -50 270 3 317 0 199 14 35565 -21138 38 3 -11 304 271 1 27 25 40 -286 84 7 12 -136 -83 -8 0 -177 -271 -3 -25 -24 -4 53 -57 -5 1 387 0 335 4 35676 -24566 -98 757 421 54 98 -756 2 396 0 101 4 37257 -23657 -372 -47 -33 260 372 47 0 434 0 109 22 36079 -24374 -35 267 78 10 -17 132 813 134 -10 79 363 47 17 -138 102 13 29 -224 -55 -7 38 -289 -355 -46 -8 62 -88 -11 -12 91 -240 -30 11 -89 -97 -12 9 -66 -328 -42 -18 144 6 140 0 283 4 38084 -21501 -150 575 350 92 151 -575 7 140 0 344 4 41749 -24267 657 372 409 -721 -657 -373 1 140 0 344 48 42065 -25113 129 160 33 -66 206 87 151 -274 113 63 -170 308 217 120 114 -209 178 96 153 -246 -201 -101 -51 91 -208 -113 -199 -117 19 -123 -297 -164 -77 161 -264 30 39 -278 -129 -49 -32 -102 -327 -91 18 -120 -282 -43 -26 -147 -98 -54 -37 68 -619 -342 -89 161 10 220 66 475 116 17 -40 272 187 26 18 -126 273 122 23 114 162 -5 17 -89 488 71 -92 11 -60 414 122 16 32 -142 181 22 62 -314 197 -10 2 140 0 174 6 40928 -25001 -72 -340 -211 44 91 429 655 423 117 -180 6 140 0 300 4 41249 -23896 170 -303 -518 -272 -163 290 7 140 0 203 10 40438 -27782 -256 -163 -212 319 151 74 36 -58 -21 -17 37 22 26 -90 76 -18 84 54 1 140 0 245 4 40252 -27420 -469 -270 -178 311 469 270 7 140 0 182 18 41146 -27276 69 -95 -38 -2 39 -70 -93 -51 -174 322 57 70 267 130 34 -61 33 18 152 -276 -148 -81 -35 63 28 15 -102 168 -133 -72 34 6 43 -78 0 140 0 164 8 41746 -28680 547 305 44 -79 -123 -70 343 -613 118 65 46 -82 -541 -302";function b1(){let i=M1.split(" ").map(Number),t=[],e=[],n=[],s=[],r=[],o=[],a=[],l=0,c=0,h=(b,v,y,S,w)=>(t.push(b[0],b[1],b[2]),e.push(v[0],v[1],v[2]),n.push(y[0],y[1],y[2]),s.push(y[3],y[4],y[5]),r.push(S,w),o.push(y[6],y[7],y[8],c%97),t.length/3-1);for(;l<i.length;){let b=_1[i[l]],v=i[l+1]/10,y=i[l+2]/10,S=i[l+3]/10,w=Math.abs(i[l+4]),g=i[l+4]<0;l+=5,c++;let _=[],x=[],m=0,M=0;for(let P=0;P<w;P++)m+=i[l++],M+=i[l++],_.push([m/10,v+y-(y?0:6),M/10]);for(let P=0;P<w;P++)x.push(g?[_[P][0]+i[l++]/10,v+i[l+++1]/10,0]:[_[P][0],v+S,_[P][2]]);if(g){l-=2*w;for(let P=0;P<w;P++)x[P][0]=_[P][0]+i[l++]/10,x[P][2]=_[P][2]+i[l++]/10,x[P][1]=v+i[l++]/10}let E=0;for(let P=0;P<w;P++){let N=_[P],U=_[(P+1)%w];E+=N[0]*U[2]-U[0]*N[2]}let T=E>0?1:-1,I=0;for(let P=0;P<w;P++){let N=_[P],U=_[(P+1)%w],G=x[(P+1)%w],B=x[P],W=U[0]-N[0],J=U[2]-N[2],et=Math.hypot(W,J);if(et<.05)continue;let Tt=(B[0]+G[0]-N[0]-U[0])/2,Y=(B[1]+G[1]-N[1]-U[1])/2,st=(B[2]+G[2]-N[2]-U[2])/2,ht=-J*Y,Rt=J*Tt-W*st,dt=W*Y;ht*=-T,Rt*=-T,dt*=-T;let Vt=Math.hypot(ht,Rt,dt)||1,le=[ht/Vt,Rt/Vt,dt/Vt],It=I,Ot=h(N,le,b,It,N[1]-v);h(U,le,b,It+et,U[1]-v),h(G,le,b,It+et,G[1]-v),h(B,le,b,It,B[1]-v),I+=Math.max(1,Math.round(et/b[7]))*b[7];for(let we of[Ot,Ot+1])r[2*we]=we===Ot?I-Math.max(1,Math.round(et/b[7]))*b[7]:I;r[2*(Ot+2)]=I,r[2*(Ot+3)]=r[2*Ot],T>0?a.push(Ot,Ot+2,Ot+1,Ot,Ot+3,Ot+2):a.push(Ot,Ot+1,Ot+2,Ot,Ot+2,Ot+3)}let A=Bi.triangulateShape(x.map(P=>new gt(P[0],P[2])),[]),R=[...b];R[6]=9;let C=t.length/3;x.forEach(P=>h(P,[0,1,0],R,0,P[1]-v));for(let[P,N,U]of A){let G=x[P],B=x[N],W=x[U];(B[0]-G[0])*(W[2]-G[2])-(W[0]-G[0])*(B[2]-G[2])>0?a.push(C+P,C+U,C+N):a.push(C+P,C+N,C+U)}}let d=new me,u=(b,v,y)=>d.setAttribute(b,new Lt(v,y)),f=(b,v,y)=>d.setAttribute(b,new fn(new Uint8Array(v),y,!0));u("position",t,3),u("normal",e,3),u("aT",r,2),u("aS",o,4),f("aW",n,3),f("aG",s,3),d.setIndex(a);let p=new jt(d,ge({vs:"attribute vec3 aW,aG;attribute vec2 aT;attribute vec4 aS;varying vec3 vW,vN,vA,vG;varying vec2 vT;varying vec4 vS;void main(){vW=position;vN=normal;vA=aW;vG=aG;vT=aT;vS=aS;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fs:`varying vec3 vW,vN,vA,vG;varying vec2 vT;varying vec4 vS;
    float slot(float x,float a,float b){float w=fwidth(x),f=fract(x);float s=smoothstep(a-w,a+w,f)*(1.-smoothstep(b-w,b+w,f));return mix(s,b-a,smoothstep(.35,.9,w));}
    void main(){if(vW.y<uClipY)discard;vec3 n=normalize(vN),I=normalize(vW-cameraPosition);vec2 c=vec2(vT.x/vS.y,vT.y/vS.z);vec2 id=floor(c);float p=vS.x,win,px=1.-smoothstep(.25,.8,max(fwidth(c.x),fwidth(c.y)));
    if(p<.5)win=slot(c.x,.05,.95)*slot(c.y,.12,.98);
    else if(p<1.5)win=slot(c.y,.17,.99)*mix(1.,slot(c.x,.02,.98),.45);
    else if(p<2.5)win=slot(c.x,.22,.80)*slot(c.y,.26,.80);
    else if(p<3.5)win=slot(c.x,.24,.97)*slot(c.y,.10,.98);
    else if(p<4.5){float k=mod(id.x+floor(id.y*.5),2.);win=mix(.80,slot(c.y,.10,.99)*mix(slot(c.x,.20,.99),slot(c.x,.02,.80),k),px);}
    else win=0.;
    float sd=floor(vS.w+.5),tone=h12(id+sd*7.);vec3 wallc=vA*vA*(.94+.1*h12(vec2(sd,3.))),gl=vG*vG*(1.+.5*(tone-.5)*px);float d=max(dot(n,uSun),0.);
    vec3 sun=mix(uSunCol,vec3(dot(uSunCol,vec3(.35,.4,.25))),.72);vec3 L=sun*d*.33+ambient(n,.9);vec3 R=reflect(I,n);float fr=.16+.74*pow(1.-max(dot(-I,n),0.),4.);
    vec3 col=mix(wallc*L,gl*L*.8+skyGrad(normalize(vec3(R.x,abs(R.y)*.7+.42,R.z)))*(mix(vG,vec3(dot(vG,vec3(.33))),.25)*1.15+.03)*(fr+.24+.34*texture(tNoise,vec2(vT.x*.004+sd*.37,vW.y*.0045)).x)+sun*pow(max(dot(R,uSun),0.),24.)*.4,win);
    float warm=h12(id*1.7+sd*3.1),on=step(.60+.26*fract(sd*.37),h12(id+sd*5.3));vec3 lamp=mix(vec3(1.,.62,.26),vec3(.82,.90,1.),step(.68,warm))*(.5+.8*tone);col+=win*uNight*uNight*lamp*mix(.20,on,px)*.9;
    if(p>8.5)col=mix(vA*vA,vec3(.30,.29,.27),.6)*L;
    vec3 hz=haze(col,vW);gl_FragColor=vec4(mix(col,hz,.33*uHaze),1.);}`}));return p.layers.enable(2),p.frustumCulled=!1,p}F.trailers=[];function S1(){let i=[[ve.tower[0],ve.tower[1],74,1.5,0]],t=(e,n,s=21,r=1.05,o=5.2)=>{i.length<60&&!i.some(a=>Math.hypot(a[0]-e,a[1]-n)<24)&&F.waterD(e,n)<-1&&i.push([e,n,s,r,o])};for(let[e,n]of[[-290,296],[-235,306],[-172,309],[-112,318],[-62,304],[-178,354],[-118,366],[-60,358]]){let s=e,r=n;for(let o=0;o<12&&F.waterD(s,r)>-3.5;o++)r+=n>340?1.5:-1.5;t(s,r,26,1.1,8)}return t(-109,254,17,1,4.6),t(-320,214,24,.9,8),t(-52,218,19,.9),t(150,-40,18,.8),t(40,-205,20,.8),K.roads.forEach(e=>{e.c<3||Yo(e.p,46,(n,s,r,o,a)=>{if(n>-480&&n<700&&s>-420&&s<260&&K.zilker.some(l=>Re(l,n,s))){let l=e.w/2+1.6;t(n-a*l,s+o*l)}})}),i}var tr=17,V4=[[142,-40],[-98,246],[-196,86],[655,-30],[-430,322],[-1500,850]],W4=[[240,240],[160,-320],[694,-44]],X4=[[1,.06,.03],[1,.5,.05],[.06,.85,.16],[.08,.22,1],[1,.8,.42]];function q4(){let[i,t]=ve.tower,e=F.h(i,t),n=e+46.6,s=[],r=[],o=[];for(let a=0;a<39;a++){let l=a/39*6.28318,c=i+Math.cos(l)*tr,h=t+Math.sin(l)*tr,d=F.h(c,h)+4.3,u=null;for(let f=0;f<81;f++){let p=(f+.5)/81,b=Math.sin(p*Math.PI)*1.5,v=.5+(tr-.5)*p,y=i+Math.cos(l)*v,S=t+Math.sin(l)*v,w=n+(d-n)*p-b;s.push(y,w,S,.125);let g=X4[Math.floor(((f/9+a/39*5)%5+5)%5)];r.push(...g,(a*81+f)*.37%1),(u&&f%4===0||f===80)&&(o.push(...u||[y,w,S],y,w,S),u=[y,w,S]),u||(u=[y,w,S])}}for(let a of[0,Math.PI/2])for(let l=0;l<10;l++){let c=u=>{let f=u/10*6.28318+Math.PI/2,p=u%2?.62:1.55;return[Math.cos(f)*p,Math.sin(f)*p]},h=c(l),d=c(l+1);for(let u=0;u<5;u++){let f=h[0]+(d[0]-h[0])*u/5,p=h[1]+(d[1]-h[1])*u/5;s.push(i+Math.cos(a)*f,n+2.4+p,t+Math.sin(a)*f,.12),r.push(1,.86,.55,0)}}return{pos:s,col:r,line:o}}var w1=()=>{let i=new qe;return i.setAttribute("position",new Lt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),i};function E1(i,t,e){let n=new Ve,[s,r]=Qf(),o=Ce(303),{PLAIN:a,METAL:l,WOOD:c,STONE:h,LAMP:d,GLOW:u}=Jf,f=(_,x,m)=>t.solids.push([_,x,m]),p=(_,x=!0)=>{let m=new jt(_.geo(),s());return m.layers.enable(2),x&&(m.layers.enable(1),m.userData.depth=r()),m.matrixAutoUpdate=!1,n.add(m),m},b=new Ve;n.add(b);{let _=q4(),x=w1();x.setAttribute("iP",new Te(new Float32Array(_.pos),4)),x.setAttribute("iK",new Te(new Float32Array(_.col),4)),x.instanceCount=_.pos.length/4;let m=new jt(x,ge({transparent:!0,depthWrite:!1,vs:"attribute vec4 iP,iK;varying vec2 vU;varying vec4 vK;varying vec3 vW;varying float vF;void main(){vec4 v=viewMatrix*vec4(iP.xyz+windAt(iP.xyz,.10),1.);float d=max(-v.z,.1);float on=smoothstep(.25,.75,uNight);float s=iP.w*mix(.45,2.6,on),m=max(s,d*mix(.0009,.0026,on));vF=min(1.,sq(s/m)*1.6+.12);v.xy+=position.xy*m;vU=position.xy;vK=iK;vW=iP.xyz;gl_Position=projectionMatrix*v;}",fs:"varying vec2 vU;varying vec4 vK;varying vec3 vW;varying float vF;void main(){if(vW.y<uClipY)discard;float r=length(vU);if(r>1.)discard;float on=smoothstep(.25,.75,uNight);float core=smoothstep(.42,.22,r),glow=exp(-r*r*5.)*.30*(1.-r);vec3 lit=mix(vK.rgb,vec3(1.),core*.10)*(core*1.9+glow*1.3)*(.9+.1*sin(uTime*3.+vK.a*40.));vec3 off=vK.rgb*.35*(uSkyAmb+uSunCol*.2);gl_FragColor=vec4(mix(off,lit,on),mix(smoothstep(1.,.8,r),min(1.,core+glow*1.6),on)*vF);}"}));m.frustumCulled=!1,m.renderOrder=13,m.layers.enable(2),b.add(m);let M=new me;M.setAttribute("position",new Lt(_.line,3));let E=new yo(M,ge({transparent:!0,vs:"varying vec3 vW;void main(){vW=position+windAt(position,.10);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fs:"varying vec3 vW;void main(){gl_FragColor=vec4(haze(vec3(.02)*(uSkyAmb+.2*uSunCol),vW),.5);}"}));E.frustumCulled=!1,E.renderOrder=12,b.add(E);let T=new Si,[I,A]=ve.tower;for(let C=0;C<19;C++){let P=G=>{let B=G/19*6.28318,W=I+Math.cos(B)*tr,J=A+Math.sin(B)*tr;return[W,F.h(W,J)+4.3,J]},N=P(C),U=P(C+1);T.cyl(N[0],N[1]-4.7,N[2],.13,.1,4.8,[.17,.11,.07],c,7).beam(N,U,.025,[.1,.1,.1],l,4),Ei()&&f(N[0],N[2],.16)}let R=new jt(T.geo(),s());R.layers.enable(1),R.layers.enable(2),R.userData.depth=r(),b.add(R)}let v=(()=>{let _=w1(),x=[],m=i.name==="low"?380:700;for(let E=0;E<m*4;E++)x.push(o());_.setAttribute("iP",new Te(new Float32Array(x),4)),_.instanceCount=m;let M=new jt(_,ge({transparent:!0,depthWrite:!1,vs:"attribute vec4 iP;varying vec2 vU;void main(){float u=fract(iP.x+uTime*.011);vec3 p=vec3(2298.,10.,565.)+vec3(u*-420.+sin(u*5.)*60.,30.+u*190.+sin(u*9.+uTime*.1)*14.,-u*760.);p+=(iP.yzw-.5)*vec3(1.,.7,1.)*(24.+u*150.)+vec3(sin(uTime*2.+iP.y*50.),cos(uTime*2.6+iP.z*50.),0.)*5.;vec4 v=viewMatrix*vec4(p,1.);float s=max(.9,-v.z*.0019)*(.8+.5*iP.w);v.xy+=position.xy*vec2(s*(.8+.5*sin(uTime*14.+iP.w*60.)),s*.45);vU=position.xy;gl_Position=projectionMatrix*v;}",fs:"varying vec2 vU;void main(){float r=length(vU);if(r>1.)discard;gl_FragColor=vec4(vec3(.008,.008,.014),.62);}"}));return M.frustumCulled=!1,M.renderOrder=11,M.layers.enable(2),n.add(M),M})();{let _=new Si,x=[.055,.06,.06];e.forEach(([m,M,,,E])=>{if(!E)return;let T=F.h(m,M);_.cyl(m,T-.3,M,.1,.06,E+.3,x,l,7).cyl(m,T+E,M,.16,.24,.34,[.95,.72,.45],d,8).cyl(m,T+E+.34,M,.3,.05,.16,x,l,8),f(m,M,.14)}),p(_)}F.trailers.length=0;for(let[_,x]of[[-199,118],[316,50],[-31,169]]){let m=K.parking.find(E=>Math.hypot(E.reduce((T,I)=>T+I[0],0)/E.length-_,E.reduce((T,I)=>T+I[1],0)/E.length-x)<6);if(!m)continue;let M=null;m.forEach((E,T)=>{let I=m[(T+1)%m.length],A=Math.hypot(I[0]-E[0],I[1]-E[1]);if(!(A<9))for(let R of[.3,.5,.7])for(let C of[-1,1]){let P=(I[0]-E[0])/A,N=(I[1]-E[1])/A,U=-N*C,G=P*C,B=E[0]+(I[0]-E[0])*R-U*1.6,W=E[1]+(I[1]-E[1])*R-G*1.6,J=0;for(let et=0;et<7;et++)for(let Tt of[-3,0,3]){let Y=B+U*et+P*Tt,st=W+G*et+N*Tt;et>1.5&&(F.maskAt(Y,st,1)>90||!F.canWalk(Y,st))&&(J+=1),F.trees.some(ht=>Math.hypot(ht.x-Y,ht.z-st)<ht.tr+1)&&(J+=2)}(!M||J<M[0])&&(M=[J,B,W,Math.atan2(U,G)])}}),M&&F.trailers.push(M.slice(1))}let y=[];{let _=new Si,x=[[.62,.6,.55],[.05,.3,.34],[.6,.2,.08]],m=[[.6,.05,.04],[.62,.42,.05],[.05,.22,.34]];F.trailers.forEach(([M,E,T],I)=>{let A=Math.cos(T),R=Math.sin(T),C=F.h(M,E),P=(et,Tt,Y)=>[M+et*A+Y*R,C+Tt,E-et*R+Y*A],N=(et,Tt,Y,st,ht,Rt,dt,Vt,le=0)=>{let It=P(et,Tt,Y);_.box(It[0],It[1],It[2],st,ht,Rt,dt,Vt,T,le)};N(0,1.62,0,5.4,2.15,2.2,x[I%3],l),N(0,.5,0,5.2,.12,2,[.05,.05,.05],l),N(0,2.74,0,5.5,.1,2.3,[.5,.5,.48],l),N(.2,1.85,1.115,2.6,.95,.04,[.95,.66,.34],u),N(.2,1.32,1.32,2.8,.06,.46,[.5,.5,.48],l);for(let et=0;et<7;et++)N(-1.2+et*.467,2.42,1.62,.467,.05,1.15,et%2?[.62,.6,.55]:m[I%3],a,.22);N(-1.95,1.75,1.12,.8,1.1,.05,[.07,.09,.08],a),N(3.2,.62,0,1.1,.08,.1,[.06,.06,.06],l),N(1.2,2.95,-.2,.7,.34,.7,[.4,.4,.4],l);for(let et of[-1.4,-.6])for(let Tt of[-1.05,1.05]){let Y=P(et,.36,Tt);_.add(new cn(.35,.35,.2,14).rotateX(Math.PI/2).rotateY(T).translate(...Y),[.03,.03,.03],l)}let U=P(-2.6,2.75,1.1),G=P(2.6,2.75,1.1),B=P(-3,2.7,5.4),W=P(3,2.7,5.4);for(let[et,Tt]of[[U,B],[G,W],[B,W]]){let Y=et;for(let st=1;st<=8;st++){let ht=st/8,Rt=[et[0]+(Tt[0]-et[0])*ht,et[1]+(Tt[1]-et[1])*ht-Math.sin(ht*Math.PI)*.3,et[2]+(Tt[2]-et[2])*ht];_.beam(Y,Rt,.012,[.03,.03,.03],l,3).box(Rt[0],Rt[1]-.07,Rt[2],.07,.1,.07,[1,.72,.38],u),Y=Rt}}for(let et of[B,W])_.cyl(et[0],C-.2,et[2],.05,.04,et[1]-C+.2,[.08,.08,.08],l,6),f(et[0],et[2],.1);let J=P(-1.1+I,0,3.7);_.cyl(J[0],C,J[2],.05,.05,2.5,[.4,.4,.4],l,6).cyl(J[0],C+.72,J[2],.62,.62,.06,[.34,.22,.13],c,14).cyl(J[0],C+2.05,J[2],1.55,.05,.55,m[(I+1)%3],a,10),f(J[0],J[2],.65);for(let et of[-1.9,0,1.9]){let Tt=P(et,0,0);f(Tt[0],Tt[2],1.35)}y.push({x:M,z:E,front:P(.2,0,2.6),yaw:T})}),y.length&&p(_)}let S=[],w=[];{let _=new Si,x=(m,M,E)=>{let T=F.h(m,M);_.cyl(m,T-.2,M,.04,.04,2,[.25,.26,.27],l,6).box(m,T+1.75,M,.7,.5,.05,E,a,.5),f(m,M,.12)};V4.forEach(([m,M])=>{let E=F.nearFree(m,M);if(!E)return;S.push(E);let T=F.h(...E);x(E[0]-1.8,E[1],[.03,.16,.42]),_.beam([E[0]-1.3,T+.55,E[1]-.5],[E[0]+1.4,F.h(E[0]+1.4,E[1]-.5)+.55,E[1]-.5],.03,[.3,.31,.32],l);for(let I of[-1.3,1.4])_.cyl(E[0]+I,F.h(E[0]+I,E[1]-.5)-.1,E[1]-.5,.03,.03,.66,[.3,.31,.32],l,6)}),W4.forEach(([m,M])=>{let E=F.nearFree(m,M,-5,-1.2);E&&(w.push(E),x(E[0],E[1],[.62,.3,.03]))}),p(_)}let g=()=>{b.visible=Ei(),v.visible=u1()};return g(),{group:n,update:g,bikes:S,boats:w,trailers:y,tree:b}}var Lc=class{constructor(t,e){this.q=e,this.r=new vc({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1,depth:!1}),this.r.outputColorSpace=Os,this.r.toneMapping=ii,this.r.info.autoReset=!1,this.r.sortObjects=!0,this.cam=new tn(58,1,.12,5200),this.scene=new ss,this.scene.matrixWorldAutoUpdate=!0,this.scale=1,this.stats={}}async load(t,e){let n=this.q,s=async(o,a)=>{e(o,a),await as()};await s(.05,"Reading the terrain"),await Promise.all([Ef(),Xf(t),y1(window.AERIAL||"aerial.webp")]),await s(.35,"Mixing paint"),qt.tNoise.value=If(8),qt.tGrass.value=Lf(8,n.name==="low"?512:1024),Nf();let r=Df(n.atlas>256?1024:512);await s(.45,"Planting trees"),this.treeList=Hf(n),F.trees=this.treeList,this.treeGrid=Y4(this.treeList),await s(.55,"Waiting for the light"),this.lamps=S1(),this.relight(),await s(.65,"Growing leaves"),this.trees=Gf(this.r,r,this.treeList,n),this.scene.add(this.trees.group),await s(.78,"Cutting the grass"),this.terrain=Ff(n),this.scene.add(this.terrain),this.grass=Vf(n),this.scene.add(this.grass),this.water=Yf(n),this.scene.add(this.water.group),this.sky=Wf(),this.sky.layers.enable(2),this.scene.add(this.sky),await s(.88,"Opening the park"),this.props=e1(n),this.scene.add(this.props.group),this.extras=E1(n,this.props,this.lamps),this.scene.add(this.extras.group),this.scene.add(b1()),this.people=c1(n),this.scene.add(this.people.group),this.life=new Pc(this),this.scene.add(this.life.group);{let o=this.people.sync,a=new O;this.people.sync=l=>{o(l),l&&this.life.sync(l,a.set(0,0,-1).applyEuler(l.rotation))}}if(this.motes=v1(n),this.motes.visible=Gt.night<.5,this.props.kitesUp(Gt.night<.5),this.scene.add(this.motes),this.post=new Ic(this.r,n),n.shadow){this.sh=new Le(n.shadow,n.shadow,{depthTexture:new Cn(n.shadow,n.shadow,mn)});let o=this.sh.depthTexture;o.compareFunction=$s,o.minFilter=o.magFilter=ye,qt.tShadow.value=o,qt.uShTexel.value=1/n.shadow,this.shCam=new Hi(-1,1,1,-1,1,400)}else{let o=new Cn(4,4,mn);o.compareFunction=$s,this.sh=new Le(4,4,{depthTexture:o}),this.r.setRenderTarget(this.sh),this.r.clear(),qt.tShadow.value=o}await s(1,"Ready")}relight(t=Gt.mode,e){return h1(t,e),this.lit!==Gt.key&&(this.lit=Gt.key,this.bake=Uf(this.r,this.treeList,this.q.bake,this.lamps.map(n=>new de(n[0],n[1],n[2],n[3])),this.bake)),this.extras&&this.extras.update(),this.motes&&(this.motes.visible=Gt.night<.5),this.props&&this.props.kitesUp(Gt.night<.5),Gt}shadow(t){let e=this.q;if(!e.shadow)return;let n=e.shadowR,s=this.shCam;s.left=s.bottom=-n,s.right=s.top=n;let r=2*n/e.shadow;s.up.set(0,1,0),s.position.copy(Je).multiplyScalar(200),s.lookAt(0,0,0),s.updateMatrixWorld();let o=t.clone().applyMatrix4(s.matrixWorldInverse.copy(s.matrixWorld).invert());o.x=Math.round(o.x/r)*r,o.y=Math.round(o.y/r)*r;let a=new O(o.x,o.y,o.z).applyMatrix4(s.matrixWorld);s.position.copy(a).addScaledVector(Je,200),s.near=1,s.far=330,s.updateProjectionMatrix(),s.updateMatrixWorld(),s.layers.set(1),qt.uShM.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),qt.uShC.value.set(t.x,t.y,t.z,n);let l=[];this.scene.traverse(h=>{h.isMesh&&h.userData.depth&&(l.push([h,h.material]),h.material=h.userData.depth)});let c=qt.tShadow.value;qt.tShadow.value=this.dummy||(this.dummy=this.mkDummy()),this.r.setRenderTarget(this.sh),this.r.clear(),this.r.render(this.scene,s),qt.tShadow.value=c,l.forEach(([h,d])=>{h.material=d})}mkDummy(){let t=new Cn(4,4,mn);t.compareFunction=$s;let e=new Le(4,4,{depthTexture:t});return this.r.setRenderTarget(e),this.r.clear(),t}render(t,e,n,s,r={}){let o=this.r,a=r.cam||this.cam;a.aspect=t/e,a.updateProjectionMatrix(),a.updateMatrixWorld();let l=n||a.position;qt.uEye.value.copy(a.position),o.info.reset(),this.trees.update(a.position.x,a.position.z,r.force),this.terrain.userData.update(a),this.props.boulders.near(a.position.x,a.position.z,r.force);let c=new O(0,0,-1).applyQuaternion(a.quaternion);c.y=0,c.normalize();let h=l.clone().addScaledVector(c,this.q.shadowR*.55);h.y=F.h(h.x,h.z),this.shadow(h),this.water.reflect(o,this.scene,a,t,e),this.post.size(t,e),o.setRenderTarget(this.post.scene),o.setClearColor(0,1),o.clear(),a.layers.set(0),o.render(this.scene,a),this.post.finish(a,s,r),this.stats={calls:o.info.render.calls,tris:o.info.render.triangles}}photo(t,e,n,s={}){let r=new Le(e,n,{depthBuffer:!1}),o=this.post.w,a=this.post.h;this.render(e,n,t.position,r,Object.assign({cam:t,snap:!0,force:!0},s));let l=new Uint8Array(e*n*4);this.r.readRenderTargetPixels(r,0,0,e,n,l),r.dispose();let c=document.createElement("canvas");c.width=e,c.height=n;let h=c.getContext("2d"),d=h.createImageData(e,n);for(let u=0;u<n;u++)d.data.set(l.subarray((n-1-u)*e*4,(n-u)*e*4),u*e*4);for(let u=3;u<d.data.length;u+=4)d.data[u]=255;return h.putImageData(d,0,0),o&&this.post.size(o,a),this.trees.update(this.cam.position.x,this.cam.position.z,!0),c}};function Y4(i){let t=new Map;return i.forEach(e=>{let n=Math.floor(e.x/12)*4096+Math.floor(e.z/12);(t.get(n)||t.set(n,[]).get(n)).push(e)}),(e,n)=>{let s=[];for(let r=-1;r<=1;r++)for(let o=-1;o<=1;o++){let a=t.get((Math.floor(e/12)+r)*4096+Math.floor(n/12)+o);a&&s.push(...a)}return s}}var er={low:{name:"low",px:1,minPx:.6,cap:30,msaa:2,shadow:0,shadowR:0,grass:5200,blades:4,grassR:20,cards:260,nearTrees:26,nearR:46,atlas:256,far:.55,bake:1290,view:900,refl:0,ao:!1,shafts:!1,dof:!0,bloom:4,crowd:25,props:600},mid:{name:"mid",px:1.5,minPx:.75,cap:60,msaa:4,shadow:1024,shadowR:40,grass:13e3,blades:5,grassR:30,cards:380,nearTrees:60,nearR:75,atlas:384,far:.8,bake:1720,view:1300,refl:.35,ao:!1,shafts:!0,dof:!0,bloom:5,crowd:40,props:900},high:{name:"high",px:2,minPx:.8,cap:60,msaa:4,shadow:2048,shadowR:62,grass:34e3,blades:5,grassR:42,cards:560,nearTrees:90,nearR:105,atlas:512,far:1,bake:2580,view:1800,refl:.5,ao:!0,shafts:!0,dof:!0,bloom:6,crowd:60,props:1200}};function T1(i){if(er[i])return er[i];let t=matchMedia("(pointer:coarse)").matches,e=Math.min(screen.width,screen.height)<820;return t&&e?er.low:t||(navigator.hardwareConcurrency||4)<6?er.mid:er.high}var Dc=class{constructor(t){this.muted=t,this.c=null,this.last=0}start(){if(this.c){this.c.resume&&this.c.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(t)try{let e=this.c=new t;this.out=e.createGain(),this.out.gain.value=this.muted?0:.8;let n=e.createDynamicsCompressor();this.out.connect(n),n.connect(e.destination);let s=this.noise=e.createBuffer(1,e.sampleRate*4,e.sampleRate),r=s.getChannelData(0),o=0;for(let h=0;h<r.length;h++){let d=Math.random()*2-1;o=o*.96+d*.04,r[h]=o*6*.5+d*.12}let a=this.loop=(h,d,u,f)=>{let p=e.createBufferSource();p.buffer=s,p.loop=!0;let b=e.createBiquadFilter();b.type=h,b.frequency.value=d,b.Q.value=u;let v=e.createGain();return v.gain.value=f,p.connect(b),b.connect(v),v.connect(this.out),p.start(0,Math.random()*3),{b,v}};this.wind=a("lowpass",420,.4,.1),this.leaves=a("bandpass",3200,.5,.03),this.water=a("bandpass",900,.7,0),this.cic=a("bandpass",5200,9,.05);let l=e.createOscillator(),c=e.createGain();l.frequency.value=17,c.gain.value=0,this.cicL=c,l.connect(c),c.connect(this.cic.v.gain),l.start()}catch{this.c=null}}mute(t){this.muted=t,this.c&&this.out.gain.setTargetAtTime(t?0:.8,this.c.currentTime,.05)}suspend(t){this.c&&(t?this.c.suspend():this.c.resume())}scene(t){if(!this.c)return;let e=this.c.currentTime,n=Math.random;if(!this.hum){this.hum=this.loop("lowpass",170,.5,0),this.hiss=this.loop("bandpass",640,.5,0),this.crick=this.loop("bandpass",4300,26,0);let o=this.c.createOscillator(),a=this.c.createGain();o.type="square",o.frequency.value=11,a.gain.value=.012,o.connect(a),this.crickG=a,a.connect(this.crick.v.gain),o.start()}let s=1/(1+Math.pow(t.moto/170,2));this.hum.v.gain.setTargetAtTime(.05+.55*s,e,1),this.hiss.v.gain.setTargetAtTime(.16*s,e,1);let r=t.night&&t.warm?.02:0;this.crick.v.gain.setTargetAtTime(r,e,1),this.crickG.gain.setTargetAtTime(r*.8,e,1),this.cicOn=t.warm&&!t.night?1:0,!t.night&&n()<t.dt*(t.dusk?.32:.13)*(.4+t.tree)&&this.grackle((n()-.5)*1.6,.35+n()*.65),t.pool<45&&n()<t.dt*.5*(1-t.pool/60)&&this.burst(.18,700+n()*700,.8,.1*(1-t.pool/60),(n()-.5)*1.4)}grackle(t,e){if(!this.c)return;let n=this.c,s=n.currentTime,r=Math.random(),o=(a,l,c,h,d,u)=>{let f=n.createOscillator(),p=n.createGain(),b=n.createOscillator(),v=n.createGain(),y=n.createStereoPanner?n.createStereoPanner():n.createGain();y.pan&&(y.pan.value=t),f.type="triangle",f.frequency.setValueAtTime(a,s+c),f.frequency.exponentialRampToValueAtTime(l,s+c+h),p.gain.setValueAtTime(0,s+c),p.gain.linearRampToValueAtTime(d*e,s+c+h*.25),p.gain.linearRampToValueAtTime(0,s+c+h),b.frequency.value=u,v.gain.value=u?a*.16:0,b.connect(v),v.connect(f.frequency),f.connect(p),p.connect(y),y.connect(this.out);for(let S of[f,b])S.start(s+c),S.stop(s+c+h+.05)};if(r<.45)o(1500,3900,0,.22,.05,90),o(3600,2100,.24,.16,.045,120);else if(r<.75){for(let a=0;a<5;a++)this.burst(.018,3e3,3,.1*e,t,"bandpass",a*.055);o(2100,4800,.34,.3,.04,0)}else for(let a=0;a<3;a++)o(1200,950,a*.16,.09,.06,140)}horn(t=1){if(!this.c)return;let e=this.c,n=e.currentTime;for(let[s,r]of[[0,.28],[.42,.7]])for(let o of[311,370,466]){let a=e.createOscillator(),l=e.createGain(),c=e.createBiquadFilter(),h=n+s;a.type="sawtooth",a.frequency.value=o,c.type="lowpass",c.frequency.value=1500,l.gain.setValueAtTime(0,h),l.gain.linearRampToValueAtTime(.055*t,h+.04),l.gain.setValueAtTime(.055*t,h+r),l.gain.linearRampToValueAtTime(0,h+r+.12),a.connect(c),c.connect(l),l.connect(this.out),a.start(h),a.stop(h+r+.2)}}bark(t=1){if(!this.c)return;let e=this.c;for(let n=0;n<t;n++){let s=e.currentTime+n*.24,r=e.createOscillator(),o=e.createGain();r.type="sawtooth",r.frequency.setValueAtTime(330,s),r.frequency.exponentialRampToValueAtTime(610,s+.04),r.frequency.exponentialRampToValueAtTime(240,s+.15),o.gain.setValueAtTime(0,s),o.gain.linearRampToValueAtTime(.12,s+.015),o.gain.exponentialRampToValueAtTime(6e-4,s+.17);let a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=900,a.Q.value=.8,r.connect(a),a.connect(o),o.connect(this.out),r.start(s),r.stop(s+.2),this.burst(.07,1100,1,.14,0,"bandpass",n*.24)}}sniff(){for(let t=0;t<6;t++)this.burst(.07,2600+t%2*700,1.4,.1,0,"bandpass",t*.2)}bell(){[2093,2093].forEach((t,e)=>{this.note(t,e*.16,.05,.7),this.note(t*1.51,e*.16,.02,.5)})}paddle(){this.burst(.26,620,.7,.11,(Math.random()-.5)*.8)}ambient(t,e,n){if(!this.c)return;let s=this.c.currentTime,r=.5+.5*Math.sin(t*.23)*Math.sin(t*.11+1);this.wind.v.gain.setTargetAtTime(.06+r*.09,s,.6),this.leaves.v.gain.setTargetAtTime(.012+n*.05*(.4+r),s,.6),this.water.v.gain.setTargetAtTime(Math.max(0,1+e/34)*.1,s,.5);let o=this.cicOn?1:0;this.cic.v.gain.setTargetAtTime(o*(.018+.03*n*(.5+.5*Math.sin(t*.4))),s,1),this.cicL.gain.setTargetAtTime(o*.02,s,1)}burst(t,e,n,s,r=0,o="bandpass",a=0){if(!this.c)return;let l=this.c,c=l.createBufferSource();c.buffer=this.noise;let h=l.createBiquadFilter();h.type=o,h.frequency.value=e,h.Q.value=n;let d=l.createGain(),u=l.currentTime+a;if(d.gain.setValueAtTime(s,u),d.gain.exponentialRampToValueAtTime(8e-4,u+t),c.connect(h),h.connect(d),l.createStereoPanner){let f=l.createStereoPanner();f.pan.value=Math.max(-1,Math.min(1,r)),d.connect(f),f.connect(this.out)}else d.connect(this.out);c.start(u,Math.random()*3,t+.05)}step(t){this.burst(.09,t?1500:640,1.1,t?.2:.16)}splash(){this.burst(.2,900+Math.random()*500,.8,.22),this.burst(.12,2600,.9,.08,0,"bandpass",.03)}shutter(t=.7,e=0){this.burst(.035,3800,1.2,t,e),this.burst(.05,2300,1,t*.8,e,"bandpass",.075)}note(t,e=0,n=.1,s=1.8){if(!this.c)return;let r=this.c,o=r.currentTime+e;[1,2.003].forEach((a,l)=>{let c=r.createOscillator(),h=r.createGain();c.type="sine",c.frequency.value=t*a,h.gain.setValueAtTime(0,o),h.gain.linearRampToValueAtTime(n/(1+l*2.5),o+.02),h.gain.exponentialRampToValueAtTime(5e-4,o+s),c.connect(h),h.connect(this.out),c.start(o),c.stop(o+s+.1)})}win(){[392,493.9,587.3,784].forEach((t,e)=>this.note(t,e*.11))}miss(){this.note(220,0,.09,.5),this.note(207.6,.1,.09,.6)}};var Ts=[{id:"tower",n:"Moonlight Tower",x:-210.7,z:45.8,y:24,pr:1,card:!0},{id:"pool",n:"Barton Springs Pool",x:-190,z:326,y:0,pr:0,card:!0},{id:"theater",n:"Zilker Hillside Theater",x:-333,z:260,y:3,pr:1,card:!0},{id:"eagle",n:"Zilker Eagle station",x:-121,z:264,y:2,pr:2,card:!0},{id:"louneff",n:"Lou Neff Point",x:697,z:-46,y:2,pr:1,card:!0},{id:"rocks",n:"Limestone outcrop",x:92,z:-114,y:1.5,pr:3,card:!0},{id:"bridge",n:"Barton Springs Road bridge",x:352,z:198,y:0,pr:2,card:!0},{id:"volley",n:"Sand volleyball courts",x:53,z:-222,y:1.5,pr:3,card:!0},{id:"taniguchi",n:"Isamu Taniguchi garden",x:-251,z:-234,y:1,pr:3,card:!0},{id:"cabin",n:"Swedish Log Cabin",x:-323.5,z:-267.5,y:2,pr:3,card:!0},{id:"philos",n:"Philosophers' Rock",x:-183,z:281,y:1,pr:4,card:!0},{id:"eliza",n:"Eliza Spring",x:-106.5,z:278,y:0,pr:3,card:!0},{id:"oldmill",n:"Old Mill Spring",x:86,z:361,y:0,pr:3,card:!0},{id:"play",n:"Zilker Playground",x:-43,z:234,y:1.5,pr:3,card:!0},{id:"trailbridge",n:"Trail bridge at the creek mouth",x:460,z:144,y:0,pr:3,card:!0},{id:"weir",n:"Weir above the pool",x:-382,z:350,y:0,pr:4,card:!0},{id:"disc",n:"Disc golf course",x:-654,z:-12,y:1,pr:3},{id:"lawn",n:"Great Lawn",x:215,z:-78,pr:0},{id:"garden",n:"Zilker Botanical Garden",x:-330,z:-335,pr:1},{id:"umlauf",n:"Umlauf Sculpture Garden",x:273,z:391,pr:3},{id:"wright",n:"Wright Field",x:180,z:372,pr:4},{id:"nature",n:"Austin Nature & Science Center",x:-415,z:-589,pr:2},{id:"deep",n:"Deep Eddy Pool",x:-404,z:-880,pr:3},{id:"spy",n:"Greenbelt access, Spyglass",x:-1776,z:946,y:1,pr:2},{id:"bend",n:"Creek bend",x:-1560,z:762,y:0,pr:3,soft:!0},{id:"skunk",n:"Skunk Hollow Creek",x:-2180,z:1262,y:0,pr:2},{id:"bhills",n:"Barton Hills Elementary School",x:-1350,z:1380,pr:3},{id:"butler",n:"Butler Shores",x:700,z:90,pr:3}],A1=[{n:"Lady Bird Lake",x:330,z:-335,a:.42},{n:"Lady Bird Lake",x:-330,z:-760,a:.72},{n:"Barton Creek",x:205,z:292,a:-.32},{n:"Barton Creek",x:-760,z:412,a:-.18},{n:"Barton Creek",x:-1470,z:880,a:1.3},{n:"Barton Creek Greenbelt",x:-1010,z:560,a:-.2,green:1},{n:"Barton Creek Greenbelt",x:-1880,z:1290,a:-.45,green:1},{n:"Zilker Park",x:-420,z:70,a:0,green:1}],Ai=Ts.filter(i=>i.card),R1=(i,t,e=1e9)=>{let n=null,s=e;for(let r of Ts){if(/^(lawn|garden|umlauf|wright|nature|deep|bhills|butler|skunk)$/.test(r.id))continue;let o=Math.hypot(r.x-i,r.z-t);o<s&&(s=o,n=r)}return n&&{p:n,d:s}},Nc=i=>/^(Zilker Hill|Zilker Play|Zilker Eagle|Moon|Isamu|Swedish|Barton Springs Road|Greenbelt)/.test(i.n)?"the "+i.n.replace(/^Greenbelt access, /,"Greenbelt access at "):/^(Lime|Sand|Trail|Weir|Creek|Disc)/.test(i.n)?"the "+i.n[0].toLowerCase()+i.n.slice(1):i.n,$4=["north","northeast","east","southeast","south","southwest","west","northwest"],C1=(i,t)=>$4[Math.round((Math.atan2(i,-t)+6.2832)%6.2832/(Math.PI/4))%8];function P1(i,t){return K.garden.some(e=>Re(e,i,t))?"Zilker Botanical Garden":i<-1150?"the Barton Creek Greenbelt, a long way upstream":i<-400&&t>230?"the Barton Creek Greenbelt, not far above the pool":i>-345&&i<0&&t>262?"Barton Springs":K.lawn.some(e=>Re(e,i,t))&&F.waterD(i,t)<-70?"the Great Lawn":t<-20&&F.waterD(i,t)>-95?"the lake shore":i>60&&t>60?"lower Barton Creek, below the pool":i<-430?"the west side of Zilker, toward MoPac":"the middle of Zilker, between the lake road and the pool"}var I1=["Barton Springs Road","South Mopac Expressway","North Mopac Expressway","Andrew Zilker Road","Lou Neff Road","Stratford Drive","William Barton Drive","Azie Morton Road","Barton Hills Drive","Barton Skyway","Spyglass Drive","Toomey Road","Rollingwood Drive","Bee Caves Road","Wallingwood Drive","West Cesar Chavez Street","South Lamar Boulevard","Nature Center Drive","Zilker Clubhouse Road","Columbus Drive","Rabb Road","Homedale Drive","Bluebonnet Lane"],Qo={"Ann & Roy Butler Hike and Bike Trail":"Butler Hike & Bike Trail","Barton Creek Greenbelt & Violet Crown Trail":"Greenbelt / Violet Crown Trail","Zilker Eagle":"Zilker Eagle","Zilker Metro Loop":"Zilker Metro Loop","Greenbelt East Trail":"Greenbelt East Trail","Stratford Trail":"Stratford Trail"};var Se={land:"#e6dcc2",res:"#e1d6bc",com:"#dccfb4",park:"#c6d29a",green:"#b4c688",wood:"#a4ba7b",lawn:"#cfdc9c",garden:"#b9ca8c",water:"#7fb2c0",pool:"#36a3a5",road:"#fbf6e8",roadE:"#cdbf9f",moto:"#efc98a",trail:"#8f4a22",bldg:"#b9a588",big:"#a08a6b",park2:"#d3c8ae",rail:"#7a6d5d",sand:"#efdcaa"},Z4='"Cormorant Garamond",Georgia,serif',Uc="Inter,system-ui,sans-serif";function L1(i,t,e,n,s){let r=n.k,o=t/2-n.x*r,a=e/2-n.z*r,l=n.x-t/2/r,c=n.x+t/2/r,h=n.z-e/2/r,d=n.z+e/2/r,u=x=>x[2]>l&&x[0]<c&&x[3]>h&&x[1]<d,f=(x,m)=>{x.forEach((M,E)=>E?i.lineTo(M[0]*r+o,M[1]*r+a):i.moveTo(M[0]*r+o,M[1]*r+a)),m&&i.closePath()},p=(x,m)=>{i.beginPath(),x.forEach(M=>f(M,1)),i.fillStyle=m,i.fill("nonzero")},b=(x,m,M,E)=>{i.beginPath(),x.forEach(T=>f(T)),i.strokeStyle=M,i.lineWidth=m,i.setLineDash(E||[]),i.stroke(),i.setLineDash([])};i.lineCap=i.lineJoin="round",i.fillStyle=Se.land,i.fillRect(0,0,t,e),p(K.resid,Se.res),p(K.commercial,Se.com),p(K.parks,Se.park),p(K.zilker,Se.park),p(K.greenbelt,Se.green),p(K.wood,Se.wood),p(K.grass,Se.park),p(K.garden,Se.garden),p(K.lawn,Se.lawn),p(K.pitch,"#c0d18c"),p(K.sand,Se.sand),p(K.play,Se.sand),p(K.parking,Se.park2),p(K.lake,Se.water),p(K.creek,Se.water),b(K.brooks.map(x=>x.p),Math.max(1,2.2*r),Se.water);let v=F.up;for(let x=5;x<v.length;x+=1)i.beginPath(),i.moveTo(v[x-1][0]*r+o,v[x-1][1]*r+a),i.lineTo(v[x][0]*r+o,v[x][1]*r+a),i.strokeStyle=Se.water,i.lineWidth=Math.max(2.5*s,F.upW(v[x][2])*r),i.stroke();p(K.ponds,Se.pool),p([K.pool],Se.pool),r>.5&&p(K.swim,"#7cc4cb"),p(K.rock.slice(0,9),"#d8ceb8");let y=K.roads.filter(x=>u(x.b)),S=x=>Math.max((x.c===Xn?3:x.c<4?2:x.c<7?1.3:.7)*s,x.w*r);for(let x of[0,1])for(let m=7;m>=0;m--){let M=y.filter(T=>T.c===m);if(!M.length||m===7&&r<.28)continue;let E=S(M[0]);x?b(M.map(T=>T.p),E,m===0?Se.moto:Se.road):b(M.map(T=>T.p),E+1.6*s,m===0?"#c79a52":Se.roadE)}r>.34&&K.bldg.forEach(x=>{u(x.b)&&p([x.p],x.h>12?Se.big:Se.bldg)}),b(K.rail,Math.max(1.4*s,2*r),Se.rail),K.bridges.filter(x=>u(x.b)).forEach(x=>{b([x.p],Math.max(3.4*s,(x.w+3)*r),x.c===Xn?"#a87b38":"#857862"),b([x.p],Math.max(2*s,x.w*r),x.c===Xn?Se.moto:x.c<0?"#f3dcbd":Se.road)});let g=K.paths.filter(x=>u(x.b)&&(r>.3||x.n>=0&&Qo[ws[x.n]])),_=x=>mt(x.w*r*.8,1.3*s,4*s);b(g.map(x=>x.p),mt(3.2*r,2.6*s,6*s),"rgba(255,250,236,.75)");for(let x of[1,2]){let m=g.filter(M=>(M.n>=0&&Qo[ws[M.n]])===(x===2)||x===1&&!(M.n>=0&&Qo[ws[M.n]]));m.length&&b(m.map(M=>M.p),x===2?_(m[0])*1.25:_(m[0])*.85,Se.trail,x===2?null:[5*s,3.2*s])}b(K.mini,Math.max(1.8*s,1.4*r),"#5b4a78",[6*s,4*s])}function K4(i,t,e){let n=null;for(let s of i)for(let r=0;r<s.length-1;r++){let o=r,a=0,l=Math.atan2(s[r+1][1]-s[r][1],s[r+1][0]-s[r][0]);for(;o<s.length-1;){let d=Math.atan2(s[o+1][1]-s[o][1],s[o+1][0]-s[o][0]);if(Math.abs(Math.atan2(Math.sin(d-l),Math.cos(d-l)))>.32)break;a+=Math.hypot(s[o+1][0]-s[o][0],s[o+1][1]-s[o][1]),o++}let c=s[r],h=s[o];o>r&&(!n||a>n.L)&&(n={L:a,x:(c[0]+h[0])/2,z:(c[1]+h[1])/2,a:Math.atan2(h[1]-c[1],h[0]-c[0])})}return n&&n.L*e>t*.8?n:null}var ta=new Map;[...K.roads,...K.paths].forEach(i=>{i.n>=0&&(ta.get(ws[i.n])||ta.set(ws[i.n],[]).get(ws[i.n])).push(i.p)});ta.has("Zilker Eagle")||ta.set("Zilker Eagle",K.mini);function J4(i,t,e,n,s,r={}){let o=n.k,a=(p,b)=>[(p-n.x)*o+t/2,(b-n.z)*o+e/2],l=[],c=(p,b,v,y)=>{if(p-v/2<4||p+v/2>t-4||b-y/2<4||b+y/2>e-4)return!0;for(let S of l)if(Math.abs(S[0]-p)<(S[2]+v)/2&&Math.abs(S[1]-b)<(S[3]+y)/2)return!0;return l.push([p,b,v,y]),!1},h=(p,b,v,y,S,w="rgba(250,244,226,.94)",g=0)=>{i.save(),i.translate(b,v),i.rotate(g),i.font=y,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.lineWidth=4*s,i.strokeStyle=w,i.strokeText(p,0,0),i.fillStyle=S,i.fillText(p,0,0),i.restore()};r.keep&&l.push(...r.keep);let d=o<.3?1:o<.55?2:o<.9?3:9,u=13.5*s;[...Ts].sort((p,b)=>p.pr-b.pr).forEach(p=>{if(p.pr>d)return;let[b,v]=a(p.x,p.z);if(b<-60||v<-60||b>t+60||v>e+60)return;let y=`700 ${p.pr<1?u*1.1:u}px ${Uc}`;i.font=y;let S=i.measureText(p.n).width+6*s,w=p.card||p.pr>1,g=r.have&&r.have(p.id),_=v+(w?15*s:0);if(c(b,_,S,17*s)){if(!w)return}else h(p.n,b,_,y,"#33291c");w&&(i.beginPath(),i.arc(b,v,5.2*s,0,7),i.fillStyle=p.card?g?"#f3b654":"#fff8e8":"#8f7a58",i.strokeStyle="#5a3413",i.lineWidth=1.8*s,i.fill(),i.stroke())}),A1.forEach(p=>{let[b,v]=a(p.x,p.z),y=`600 italic ${17*s}px ${Z4}`;i.font=y;let S=i.measureText(p.n).width;c(b,v,S*Math.abs(Math.cos(p.a))+10,S*Math.abs(Math.sin(p.a))+18*s)||h(p.n,b,v,y,p.green?"#3f5a24":"#1f5566",p.green?"rgba(222,232,190,.85)":"rgba(190,220,226,.9)",p.a)});let f=(p,b,v,y)=>{let S=ta.get(p);if(!S)return;let w=`600 ${y*s}px ${Uc}`;i.font=w;let g=i.measureText(b).width,_=K4(S.filter(E=>E.some(T=>{let[I,A]=a(T[0],T[1]);return I>0&&A>0&&I<t&&A<e})),g,o);if(!_)return;let[x,m]=a(_.x,_.z),M=_.a;M>Math.PI/2&&(M-=Math.PI),M<-Math.PI/2&&(M+=Math.PI),!c(x,m,g*Math.abs(Math.cos(M))+12,g*Math.abs(Math.sin(M))+14*s)&&h(b,x,m,w,v,"rgba(250,244,226,.94)",M)};Object.entries(Qo).forEach(([p,b])=>f(p,b,"#7c3a14",11.5)),o>.3&&I1.forEach(p=>f(p,p.replace("Mopac","MoPac"),"#5e5440",11))}var D1=(i,t,e,n,s)=>{i.save(),i.translate(t,e),i.rotate(n),i.beginPath(),i.moveTo(0,-13*s),i.lineTo(9.5*s,10*s),i.lineTo(0,5*s),i.lineTo(-9.5*s,10*s),i.closePath(),i.fillStyle="#c8341c",i.strokeStyle="#fff8e8",i.lineWidth=3*s,i.lineJoin="round",i.stroke(),i.fill(),i.restore()},N1=(i,t,e,n,s)=>{i.beginPath(),i.arc(t,e,n,0,7),i.fillStyle="rgba(214,72,32,.20)",i.fill(),i.lineWidth=3*s,i.strokeStyle="#c8341c",i.setLineDash([8*s,6*s]),i.stroke(),i.setLineDash([])},Fc=class{constructor(t,e){this.cv=t,this.api=e,this.v={x:0,z:0,k:.6},this.base=document.createElement("canvas"),this.sel=null;let n=new Map,s=0,r=a=>{let l=t.getBoundingClientRect();return[a.clientX-l.left,a.clientY-l.top]};t.addEventListener("pointerdown",a=>{n.set(a.pointerId,r(a)),s=0;try{t.setPointerCapture(a.pointerId)}catch{}}),t.addEventListener("pointermove",a=>{let l=n.get(a.pointerId);if(!l)return;let c=r(a);if(n.size===1){let h=c[0]-l[0],d=c[1]-l[1];s+=Math.abs(h)+Math.abs(d),this.v.x-=h/this.v.k,this.v.z-=d/this.v.k}else{let h=[...n.entries()].find(([f])=>f!==a.pointerId)[1],d=Math.hypot(l[0]-h[0],l[1]-h[1]),u=Math.hypot(c[0]-h[0],c[1]-h[1]);s+=99,this.v.x-=(c[0]-l[0])/2/this.v.k,this.v.z-=(c[1]-l[1])/2/this.v.k,d>8&&this.zoom(u/d,(c[0]+h[0])/2,(c[1]+h[1])/2)}n.set(a.pointerId,c),this.draw()});let o=a=>{if(!n.has(a.pointerId))return;let l=r(a);n.delete(a.pointerId),a.type==="pointerup"&&s<9&&!n.size&&this.tap(...l)};t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),t.addEventListener("wheel",a=>{a.preventDefault(),this.zoom(Math.exp(-a.deltaY*(a.ctrlKey?.01:.0016)),...r(a)),this.draw()},{passive:!1}),t.addEventListener("dblclick",a=>{this.zoom(1.8,...r(a)),this.draw()})}zoom(t,e,n){let s=this.v,r=this.cw,o=this.ch;e??(e=r/2),n??(n=o/2);let a=Math.max(r/Ke,o/hn)*.98,l=mt(s.k*t,Math.min(a,r/1500),5),c=s.x+(e-r/2)/s.k,h=s.z+(n-o/2)/s.k;s.k=l,s.x=c-(e-r/2)/l,s.z=h-(n-o/2)/l}open(t){this.st=t;let e=this.cv.getBoundingClientRect();if(this.cw=e.width,this.ch=e.height,this.sel=null,this.v={x:t.x,z:t.z,k:Math.max(.42,Math.min(e.width,e.height)/900)},t.circle){let n=Math.hypot(t.circle.x-t.x,t.circle.z-t.z)+t.circle.r;this.v.k=Math.min(this.v.k*1.6,Math.min(e.width,e.height)*.44/Math.max(120,n))}this.key="",this.draw()}tap(t,e){let n=null,s=30;for(let r of Ts){let o=Math.hypot((r.x-this.v.x)*this.v.k+this.cw/2-t,(r.z-this.v.z)*this.v.k+this.ch/2-e);o<s&&(s=o,n=r)}this.sel=n,this.api.select(n),this.draw()}draw(){this.raf||(this.raf=requestAnimationFrame(()=>{this.raf=0,this.paint()}))}paint(t){let e=this.cv,n=this.v,s=e.getBoundingClientRect(),r=Math.min(2,devicePixelRatio||1);if(s.width<4)return;this.cw=s.width,this.ch=s.height;let o=Math.round(s.width*r),a=Math.round(s.height*r);(e.width!==o||e.height!==a)&&(e.width=o,e.height=a,this.key=""),n.x=mt(n.x,Xt+o/r/n.k*.3,Dn-o/r/n.k*.3),n.z=mt(n.z,Ht+a/r/n.k*.3,qn-a/r/n.k*.3);let l=e.getContext("2d"),c=[n.x,n.z,n.k,o,a].join(),h={x:n.x,z:n.z,k:n.k*r};clearTimeout(this.idle),c!==this.key&&(!this.key||t?(this.base.width=o,this.base.height=a,L1(this.base.getContext("2d"),o,a,h,r),this.key=c,this.bv={...h}):this.idle=setTimeout(()=>this.paint(!0),90)),l.fillStyle=Se.land,l.fillRect(0,0,o,a);let d=this.bv,u=h.k/d.k;if(this.photo&&Ti.img){let y=Ti.W/Ke;l.imageSmoothingQuality="high",l.drawImage(Ti.img,0,0,Ti.W,Ti.H,(Xt-n.x)*h.k+o/2,(Ht-n.z)*h.k+a/2,Ke*h.k,hn*h.k),l.setLineDash([5*r,4*r]),l.lineWidth=Math.max(1.2,h.k*1.1),l.strokeStyle="rgba(255,236,190,.75)",K.paths.forEach(S=>{S.c>2||(l.beginPath(),S.p.forEach((w,g)=>{let _=(w[0]-n.x)*h.k+o/2,x=(w[1]-n.z)*h.k+a/2;g?l.lineTo(_,x):l.moveTo(_,x)}),l.stroke())}),l.setLineDash([])}else l.drawImage(this.base,o/2+(d.x-h.x)*h.k-o/2*u,a/2+(d.z-h.z)*h.k-a/2*u,o*u,a*u);let f=(y,S)=>[(y-n.x)*h.k+o/2,(S-n.z)*h.k+a/2],p=this.st;if(p.circle){let y=f(p.circle.x,p.circle.z);N1(l,y[0],y[1],p.circle.r*h.k,r)}p.trail&&p.trail.length>1&&(l.beginPath(),p.trail.forEach((y,S)=>{let w=f(y[0],y[1]);S?l.lineTo(...w):l.moveTo(...w)}),l.strokeStyle="rgba(200,52,28,.55)",l.lineWidth=2.5*r,l.setLineDash([2*r,5*r]),l.stroke(),l.setLineDash([]));let b=f(p.x,p.z);if(J4(l,o,a,h,r,{have:this.api.have,keep:[[b[0],b[1],26*r,26*r]]}),this.sel){let y=f(this.sel.x,this.sel.z);l.beginPath(),l.arc(y[0],y[1],11*r,0,7),l.strokeStyle="#c8341c",l.lineWidth=3*r,l.stroke()}D1(l,b[0],b[1],-p.yaw,1.15*r);let v=[50,100,200,500].find(y=>y*n.k>56)||500;l.fillStyle="#33291c",l.fillRect(14*r,a-18*r,v*h.k,4*r),l.font=`600 ${12*r}px ${Uc}`,l.textAlign="left",l.textBaseline="bottom",l.lineWidth=3*r,l.strokeStyle="rgba(250,244,226,.9)",l.strokeText(v+" m",14*r,a-21*r),l.fillText(v+" m",14*r,a-21*r)}},zc=class{constructor(t,e){this.cv=t,this.k=e?.75:1,this.span=340;let n=Math.round(Ke*this.k),s=Math.round(hn*this.k),r=this.base=document.createElement("canvas");r.width=n,r.height=s;let o=r.getContext("2d");L1(o,n,s,{x:Xt+Ke/2,z:Ht+hn/2,k:this.k},this.k*1.6)}draw(t){let e=this.cv,n=Math.min(2,devicePixelRatio||1),s=e.clientWidth||120,r=Math.round(s*n);e.width!==r&&(e.width=e.height=r);let o=e.getContext("2d"),a=r/2,l=r/this.span,c=l/this.k;o.save(),o.clearRect(0,0,r,r),o.beginPath(),o.arc(a,a,a-1,0,7),o.clip(),o.fillStyle=Se.land,o.fillRect(0,0,r,r),o.translate(a,a),o.rotate(t.yaw);let h=(t.x-Xt)*this.k,d=(t.z-Ht)*this.k,u=this.span*.75*this.k;o.drawImage(this.base,h-u,d-u,2*u,2*u,-u*c,-u*c,2*u*c,2*u*c),t.circle&&N1(o,(t.circle.x-t.x)*l,(t.circle.z-t.z)*l,t.circle.r*l,n*.8);for(let b of Ts){if(!b.card)continue;let v=(b.x-t.x)*l,y=(b.z-t.z)*l;v*v+y*y>a*a||(o.beginPath(),o.arc(v,y,4*n,0,7),o.fillStyle=t.have(b.id)?"#f3b654":"#fff8e8",o.strokeStyle="#5a3413",o.lineWidth=1.5*n,o.fill(),o.stroke())}o.restore(),D1(o,a,a,0,.82*n);let f=a+Math.sin(t.yaw)*(a-11*n),p=a-Math.cos(t.yaw)*(a-11*n);o.beginPath(),o.arc(f,p,9*n,0,7),o.fillStyle="#2a2118",o.fill(),o.fillStyle="#fbf1dc",o.font=`700 ${11.5*n}px ${Uc}`,o.textAlign="center",o.textBaseline="middle",o.fillText("N",f,p+.5*n)}};var nr=()=>window.CAST;function U1(){let i=nr().look,t=[nt.CAMERA];return t.push({tousled:nt.TOUSLED,bun:nt.BUN,long:nt.LONG,short:nt.SHORT}[i.hair]||nt.SHORT),i.beard&&t.push(nt.BEARD),i.hat==="sun"&&t.push(nt.SUNHAT),i.hat==="cap"&&t.push(nt.CAP),jo({target:!0,bits:Zi(...t)|(i.plaid?vn.PLAID:0)|(i.openShirt?vn.OPEN:0)|vn.LONGSLEEVE,shirt:i.shirt,pants:i.pants,skin:i.skin,hair:i.hairColor,gear:[0,i.yellowCamera?1:0,0]})}var j4=1<<nt.SHORT|1<<nt.TOUSLED|1<<nt.LONG|1<<nt.BUN|1<<nt.CAP|1<<nt.SUNHAT|1<<nt.BEARD|1<<nt.SKIRT|1<<nt.PACK;function F1(i,t){let e=nr().look,n=js(i);n.scale=.97+i()*.08,n.bits&=~j4;let s=Zi({tousled:nt.TOUSLED,bun:nt.BUN,long:nt.LONG,short:nt.SHORT}[e.hair])|(e.hat==="sun"?1<<nt.SUNHAT:0),r=()=>{n.shirt=e.shirt,e.plaid&&(n.bits|=vn.PLAID),n.bits|=vn.LONGSLEEVE},o=l=>{n.bits|=1<<nt.CAMERA,n.gear=[n.gear[0],l?1:0,n.gear[2]]},a=1<<(e.hair==="short"?nt.LONG:nt.SHORT);switch(t%6){case 0:r(),n.bits|=s,n.kind="nocam";break;case 1:o(!0),n.bits|=s,n.kind="noshirt";break;case 2:r(),o(!1),n.bits|=a|1<<nt.CAP,n.kind="blackcam";break;case 3:r(),n.bits|=a,n.kind="nocam";break;case 4:o(!0),n.bits|=a,n.kind="noshirt";break;default:r(),o(!1),n.bits|=s,n.kind="blackcam"}return n.kind==="noshirt"&&(n.shirt=wi.shirt[i()*4|0],n.bits&=~(vn.PLAID|vn.OPEN)),i()<.5&&(n.bits|=1<<nt.BEARD),e.hat==="sun"&&(n.bits&=~(1<<nt.BEARD)),n}var z1={nocam:["Right shirt. No camera, though.","Dressed for it, but where's the camera?"],noshirt:["A yellow camera, wrong shirt. Wrong photographer.","Nice camera. Not our person."],blackcam:["Close! That camera is black, not yellow.","So close. Look at the camera again."],other:["Just someone enjoying the park.","They waved. Still not our photographer.","Lovely portrait of a stranger."]};var hs=[{n:"The meadow west of the creek bridge",x:280.7,z:165.8,yaw:2.15},{n:"The trail above the creek",x:172.6,z:255.3,yaw:4.71},{n:"The sand courts, north edge of the lawn",x:69.3,z:-220.5,yaw:-3},{n:"The lawn, looking back at the outcrop",x:144.6,z:-242.6,yaw:2.73},{n:"The far side of the theater road",x:-374.9,z:303,yaw:-.6},{n:"Just north of the moonlight tower",x:-190.6,z:9.9,yaw:2.52},{n:"The path to Lou Neff Point",x:661.3,z:-14.3,yaw:-.82},{n:"By the parking lot at mid-park",x:-55.6,z:145.3,yaw:-2.13},{n:"At the foot of the moonlight tower",x:-199.3,z:52.3,yaw:1.2},{n:"East of the limestone outcrop",x:132.2,z:-160.3,yaw:2.11},{n:"The hill facing the theater stage",x:-336,z:211.1,yaw:-3.18},{n:"Behind the limestone outcrop",x:68.8,z:-160.9,yaw:-2.65},{n:"The lake trail, east end",x:500.7,z:-168.2,yaw:.83},{n:"Boulders in the first bend",x:-1226.4,z:545,yaw:5.89},{n:"Greenbelt trail beside the creek",x:-1223.8,z:482,yaw:4.71},{n:"The shaded greenbelt trail",x:-1510.8,z:866.4,yaw:.39},{n:"Boulders on the shelf below the bend",x:-1564,z:1048.9,yaw:1.57},{n:"The long bend toward Skunk Hollow",x:-2074.4,z:1297.2,yaw:0},{n:"The road by the log cabin",x:-302.6,z:-245.6,yaw:.79},{n:"A garden path",x:-368.9,z:-395.7,yaw:3.53},{n:"The quiet end of the lake shore",x:-35.5,z:-415.4,yaw:0},{n:"The creek above the pool",x:-425.8,z:321.6,yaw:3.93},{n:"The path west of the theater",x:-542.9,z:305.7,yaw:5.1},{n:"Two boulders on the creek",x:-868.6,z:415.5,yaw:2.75},{n:"Limestone bank above the pool",x:-752.5,z:374.8,yaw:4.32},{n:"The creek between pool and bend",x:-957.2,z:430.6,yaw:2.36},{n:"Shaded shelf on the greenbelt",x:-1201.7,z:520.3,yaw:1.57},{n:"Looking across to the wooded bank",x:-1133.4,z:493.5,yaw:5.89},{n:"The creek bend, from the trail",x:-1608.2,z:693.3,yaw:3.53},{n:"The greenbelt trail at the bend",x:-1562.9,z:793.5,yaw:.39},{n:"Boulder below the bend",x:-1529.5,z:988.6,yaw:2.36},{n:"The creek past the big boulder",x:-1531.2,z:1021.2,yaw:1.96},{n:"The creek upstream of Spyglass",x:-1970.8,z:1244.2,yaw:5.89},{n:"Boulders far up the greenbelt",x:-2008.8,z:1254.7,yaw:5.5},{n:"Old Mill Spring",x:102.9,z:357.9,yaw:1.83},{n:"The trail below the pool, facing west",x:248.8,z:273.9,yaw:1.57},{n:"The creek below the pool",x:216.6,z:248.4,yaw:4.71},{n:"The trail bridge at the creek mouth",x:443,z:118,yaw:-2.65},{n:"Behind the bathhouse",x:-167,z:279.3,yaw:5.1},{n:"South bank of Barton Springs Pool",x:-185.8,z:368.7,yaw:0},{n:"The path to the Hillside Theater",x:-285.1,z:296.5,yaw:.79},{n:"A break in the lakeside trees",x:302.7,z:-242,yaw:5.89},{n:"The open west field",x:-561.9,z:-73.7,yaw:.39},{n:"The little railway near the playground",x:-44.3,z:244.1,yaw:1.96}];var Zr=(i,t,e)=>Math.hypot(i.x-t[0],i.z-t[1])<e,Kh=(i,t)=>Re(K.pool,i,t)&&F.waterD(i,t)>.7,O1=(i,t)=>F.waterD(i,t)>1.3&&F.kindAt(i,t)!==1&&F.kindAt(i,t)!==2&&i>-900&&i<1e3&&t>-880&&t<420,Oc=class{constructor(t){this.g=t,this.on=null,this.offer=null,this.tick=0,this.dive=0,this.diving=!1,this.spin=0,this.mine=null}reset(){this.on&&this.leave(!0),this.mine=null,this.boat=null,this.dive=0,this.diving=!1,this.spin=0,qt.uUnder.value=0,this.offer=null}look(){let t=this.g,e=t.pos,n=t.e.extras;if(this.spin||t.aiming)return null;if(this.on==="bike")return{id:"off",n:"Park the bike"};if(this.on==="train")return{id:"off",n:"Hop off"};if(this.on==="swim")return{id:"off",n:"Climb out",dive:1};if(this.on==="kayak")return this.shore()?{id:"off",n:"Land here"}:null;if(Ei()&&Gt.night>.3&&Zr(e,ve.tower,tr-1))return{id:"spin",n:"Spin under the lights"};if(this.mine&&Zr(e,[this.mine.x,this.mine.z],3))return{id:"bike",n:"Get on your bike"};if(n.bikes.some(r=>Zr(e,r,5)))return{id:"bike",n:"Rent a bike"};let s=F.train;return s&&Math.hypot(s.x-e.x,s.z-e.z)<13?{id:"train",n:"Hop on the train"}:F.depot&&Zr(e,ve.depot,17)?{id:"train",n:"Ride the train"}:this.boat&&Zr(e,[this.boat.x,this.boat.z],9)?{id:"kayak",n:"Paddle your kayak"}:n.boats.some(r=>Zr(e,r,8))?{id:"kayak",n:"Paddle a kayak"}:F.waterD(e.x,e.z)>-7&&F.waterD(e.x,e.z)<1&&this.wet(e.x,e.z,Kh,9)?{id:"swim",n:"Jump in"}:null}wet(t,e,n,s){for(let r=0;r<=s;r+=1)for(let o=0;o<6.28;o+=.35){let a=t+Math.cos(o)*r,l=e+Math.sin(o)*r;if(n(a,l))return[a,l];if(!r)break}return null}shore(t=9){let e=this.g.pos;return this.wet(e.x,e.z,(n,s)=>F.canWalk(n,s,F.h(n,s)+.5)&&F.waterD(n,s)<-.6&&!this.g.e.treeGrid(n,s).some(r=>Math.hypot(r.x-n,r.z-s)<r.tr+.5),t)}act(){let t=this.look(),e=this.g;if(t){if(t.id==="off")return this.leave();if(t.id==="spin"){this.spin=.001,this.yaw0=e.yaw,e.vel.set(0,0),e.snd.win(),e.o.prog.add("spin"),this.show(null);return}this[t.id](),e.vel.set(0,0),e.snd.note(587,0,.07,.7),this.tick=0}}bits(t,e){let n=this.g.me;this.kept=n.bits,n.bits=n.bits&~e|t}bike(){let t=this.g,e=this.mine||{x:0,y:0,z:0,yaw:0,c:[.6,.42,.03]},n=t.e.life.things.bike.list;this.mine=e,n.includes(e)||n.unshift(e),this.on="bike",t.o.prog.add("bike"),t.snd.bell(),t.ui.say(t.o.touch?"Push the stick up to pedal, farther to go faster.":"W to pedal, Shift to go faster, F to park it.",3200)}kayak(){let t=this.g,e=this.wet(t.pos.x,t.pos.z,O1,24);if(!e)return;let n=this.boat||{x:0,y:0,z:0,yaw:0,c:[.62,.16,.03]},s=t.e.life.things.kayak.list;this.boat=n,s.includes(n)||s.unshift(n),this.on="kayak",this.bits(1<<nt.PADDLE,1<<nt.PACK),t.pos.set(e[0],Nn,e[1]),t.o.prog.add("kayak"),t.snd.splash(),t.ui.say("Paddle to any bank to land.",3e3)}swim(){let t=this.g,e=this.wet(t.pos.x,t.pos.z,Kh,9);e&&(this.on="swim",this.bits(0,1<<nt.PACK|1<<nt.CAP|1<<nt.SUNHAT|1<<nt.WEST|1<<nt.BEANIE),t.pos.set(e[0],$e,e[1]),t.o.prog.add("swim"),t.snd.splash(),t.snd.splash(),t.ui.say("Cold and clear. The springs stay about 68 to 70 degrees all year.",4200))}train(){let t=this.g,e=F.trainRun,n=F.train;if(Math.hypot(n.x-t.pos.x,n.z-t.pos.z)>=13){let s=0,r=1e9;for(let o=14;o<oi.len-14;o+=3){let a=oi.at(o),l=Math.hypot(a.x-t.pos.x,a.z-t.pos.z);l<r&&(r=l,s=o)}e.u=s,e.dir=s<oi.len/2?1:-1}this.on="train",e.fast=1;{let s=F.trainCar.rotation.y;t.yaw=Math.atan2(-Math.cos(s),Math.sin(s)),this.turn=1}this.bits(0,1<<nt.PACK),t.o.prog.add("train"),t.snd.horn(1),t.ui.say("All aboard. Hop off whenever you like.",3e3)}leave(t){let e=this.g,n=this.on,s=e.me;if(n){if(n!=="bike"&&(s.bits=e.o.prog.wear(this.kept??s.bits),!t)){let r=this.shore(n==="train"?30:n==="swim"?60:9);if(!r)return;e.pos.set(r[0],F.gh(r[0],r[1]),r[1])}n==="train"&&(F.trainRun.fast=0),n==="swim"&&(this.diving=!1,this.dive=0,qt.uUnder.value=0),this.on=null,e.vel.set(0,0),this.tick=0}}canGo(t,e,n){return this.on==="kayak"?O1(t,e):this.on==="swim"?Kh(t,e):this.on==="bike"?F.canWalk(t,e,n)&&(F.waterD(t,e)<0||F.deckAt(t,e)>0):F.canWalk(t,e,n)}speed(t,e){return this.on==="bike"?(t?16.5:12)*(e?1:.72):this.on==="kayak"?t?7.5:5.2:this.on==="swim"?t?4.2:2.8:null}floor(){return this.on==="kayak"?Nn:this.on==="swim"?$e:null}pose(t,e,n){let s=this.g;if(this.on==="bike")t.pose=6,t.move=0,t.run=0,t.phase+=e*n*1.1,Object.assign(this.mine,{x:t.x,y:t.y,z:t.z,yaw:t.yaw});else if(this.on==="kayak")t.pose=7,t.move=t.run=0,t.phase+=n*(.4+e*.55),t.y=Nn+Math.sin(s.t*1.1)*.02,Object.assign(this.boat,{x:t.x,y:t.y,z:t.z,yaw:t.yaw}),e>1&&Math.floor(t.phase/Math.PI)!==this.stroke&&(this.stroke=Math.floor(t.phase/Math.PI),s.snd.paddle());else if(this.on==="swim"){t.pose=e>.4?11:12,t.move=t.run=0,t.phase+=n*(.6+e*.5);let r=Math.max(-1.6,F.h(t.x,t.z)+.8-$e);t.y=$e+this.dive*(t.pose===11?Math.min(-.4,r):Math.min(0,r+.6)),e>.6&&!this.diving&&Math.floor(t.phase/1.3)!==this.stroke&&(this.stroke=Math.floor(t.phase/1.3),s.snd.paddle())}else if(this.on==="train"){let r=F.trainCar,o=Math.sin(r.rotation.y),a=Math.cos(r.rotation.y);if(t.x=r.position.x+.52*a,t.z=r.position.z-.52*o,t.y=r.position.y+.7,t.yaw=r.rotation.y+Math.PI/2*(F.trainRun.dir>0,1),this.lastA!==void 0&&!this.turn){let l=r.rotation.y-this.lastA;l=Math.atan2(Math.sin(l),Math.cos(l)),Math.abs(l)<.5&&(s.yaw+=l)}this.turn=0,this.lastA=r.rotation.y,t.pose=4,t.move=t.run=0,s.pos.set(t.x,t.y-.2,t.z)}}eye(){return this.on==="swim"?.34:this.on==="kayak"?.95:this.on==="train"?1.15:1.62}toggleDive(){this.on==="swim"&&(this.diving=!this.diving,this.g.snd.splash(),this.diving&&(this.g.pitch=Math.min(this.g.pitch,-.12)))}camera(t,e){if(this.dive+=((this.diving?1:0)-this.dive)*(1-Math.exp(-e*4)),this.on==="swim"&&this.dive>.02&&this.g.aim<.5){let p=Math.max($e-1.15,F.h(t.position.x,t.position.z)+.4);t.position.y=Ct(Math.max(t.position.y,$e+.3),p,mt(this.dive*1.15,0,1)),Math.abs(t.position.y-$e)<.1&&(t.position.y=$e+(this.diving?-.1:.1))}if(qt.uUnder.value=this.on==="swim"&&t.position.y<$e?1:0,this.dive<.01&&(this.dive=0),!this.spin)return!1;let n=this.g,s=n.pos.x-ve.tower[0],r=n.pos.z-ve.tower[1],o=Math.hypot(s,r)||1,a=ve.tower[0]+s/o*Math.min(o,3.6),l=ve.tower[1]+r/o*Math.min(o,3.6),c=n.o.calm?9:8,h=n.o.calm?.5:3;this.spin+=e;let d=mt(this.spin/c,0,1),u=d*d*(3-2*d),f=Math.sin(Math.min(1,d*3.2)*Math.PI/2)*(1-mt((d-.86)/.14,0,1));return t.position.set(Ct(n.pos.x,a,f),n.pos.y+1.5,Ct(n.pos.z,l,f)),t.rotation.set(.02+1.12*f,this.yaw0+u*h*6.28318,0,"YXZ"),t.fov=Ct(60,88,f),d>=1&&(this.spin=0,n.yaw=this.yaw0,n.pitch=0,this.tick=0),!0}show(t){let e=t?t.n+(t.dive?this.diving:""):"";e!==this.shown&&(this.shown=e,this.g.ui.ride(t,this.diving))}update(t){this.tick-=t,!(this.tick>0)&&(this.tick=.25,this.show(this.look()))}};var k1=75,ea=["Biscuit","Pepper","Juniper","Queso","Pecan","Waylon"],ir=[["Golden",[.5,.33,.14]],["Black",[.04,.036,.036]],["Brown",[.24,.12,.05]],["Cream",[.58,.52,.42]],["Gray",[.22,.22,.22]],["Red",[.38,.15,.05]]],kc=class{constructor(t){this.g=t,this.d={x:0,y:0,z:0,yaw:0,phase:0,move:0,sit:0,sniff:0,scale:1,c:ir[0][1],pal:1},this.mode="off",this.still=0,this.used=0,this.t=0}get name(){return this.g.o.prog.dogName()}join(t){let e=this.g,n=e.e.life.things.dog.list,s=e.o.prog.has("dog")&&t;if(this.d.c=ir[e.o.prog.coat()][1],!s){this.mode="off";return}n.includes(this.d)||n.unshift(this.d),this.mode="follow",this.still=0,this.near()}near(){let t=this.g,e=this.d;for(let[n,s]of[[2.4,2],[-2.4,2],[3.1,1.6],[1.4,1.6],[0,0]]){let r=t.pos.x-Math.sin(t.yaw+n)*s,o=t.pos.z-Math.cos(t.yaw+n)*s;if(F.canWalk(r,o)||!s){e.x=r,e.z=o;break}}e.y=F.gh(e.x,e.z),e.yaw=t.yaw+Math.PI}newRound(){this.used=0,this.mode=this.mode==="off"?"off":"follow"}cost(){return!this.g.o.relaxed&&this.used?k1:0}paid(){return this.g.o.relaxed?0:Math.max(0,this.used-1)*k1}ask(){let t=this.g;if(this.mode==="off"||t.state!=="play")return;if(t.rides.on&&t.rides.on!=="bike")return t.ui.say(`${this.name} can't smell a trail from here.`);if(!t.spot)return this.mode="pet",this.t=1.6,t.snd.bark(1),t.ui.say(`${this.name} leans on you. Good dog.`,2600);if(this.mode==="sniff"||this.mode==="lead")return;if(t.field(t.pos.x,t.pos.z)>9e8)return t.ui.say(`${this.name} can't find a trail here.`);this.used++,this.mode="sniff",this.t=1.5,this.run=0,t.snd.sniff(),t.ui.say(`${this.name} is sniffing the ground.`,1500),t.ui.dogBtn(t),t.track("photo_hunt_sniff",{n:this.used})}go(t,e,n,s){let r=this.d,o=t-r.x,a=e-r.z,l=Math.hypot(o,a),c=Math.min(n,l*3);if(l>.05){let h=r.x+o/l*c*s,d=r.z+a/l*c*s;F.canWalk(h,d)||this.loose?(r.x=h,r.z=d):F.canWalk(h,r.z)?r.x=h:F.canWalk(r.x,d)?r.z=d:this.stuck=(this.stuck||0)+s}if(c>.4){let h=Math.atan2(o,a),d=Math.atan2(Math.sin(h-r.yaw),Math.cos(h-r.yaw));r.yaw+=d*Math.min(1,s*9)}return r.move+=(mt(c/3,0,1)-r.move)*Math.min(1,s*8),r.phase+=s*(c>.3?3+Math.min(c,9)*1.9:0),l}face(t,e,n){let s=this.d,r=Math.atan2(t-s.x,e-s.z),o=Math.atan2(Math.sin(r-s.yaw),Math.cos(r-s.yaw));s.yaw+=o*Math.min(1,n*6)}update(t){if(this.mode==="off")return;let e=this.g,n=this.d,s=e.pos,r=e.rides.on,o=(l,c,h=7)=>{n[l]+=(c-n[l])*Math.min(1,t*h)},a=Math.hypot(s.x-n.x,s.z-n.z);if(n.hide=e.rides.spin>0,r==="kayak"||r==="train"){let l=e.me,c=Math.sin(l.yaw),h=Math.cos(l.yaw),d=r==="kayak"?1:.95;n.x=l.x+c*d,n.z=l.z+h*d,n.y=r==="kayak"?Nn+.16:l.y+.05,n.yaw=l.yaw,n.move=0,o("sit",1),n.sniff=0,this.mode="follow";return}if(this.mode==="sniff")this.t-=t,o("sniff",1),o("sit",0),n.move*=.9,this.t<0&&(this.mode="lead",this.run=0,this.stuck=0,e.snd.bark(2),e.ui.say(`${this.name} has the scent. Follow!`,2400));else if(this.mode==="lead"){let l=a>15,c=e.field?e.field(n.x,n.z):1e9;if(o("sit",l?1:0,5),l)o("sniff",0),n.move*=.85,this.face(s.x,s.z,t),this.wait=(this.wait||0)+t,(this.wait>9||a>60)&&(this.mode="follow",this.wait=0);else{this.wait=0;let h=null;for(let f=0;f<20;f++){let p=f/20*6.283,b=n.x+Math.sin(p)*4,v=n.z+Math.cos(p)*4;if(![1.3,2.7,4].every(S=>F.canWalk(n.x+Math.sin(p)*S,n.z+Math.cos(p)*S)))continue;let y=e.field(b,v);(!h||y<h[0])&&(h=[y,b,v])}let d=n.x,u=n.z;h&&c>13&&(this.go(h[1],h[2],8.5,t),n.sniff=.35+.35*Math.sin(e.t*6),this.run+=Math.hypot(n.x-d,n.z-u)),(!h||c<=13||this.run>55||this.stuck>2)&&(this.mode="point",this.t=5,this.close=c<=18,this.aim=h?[h[1],h[2]]:[n.x,n.z],e.snd.bark(this.close?3:1),e.ui.say(this.close?`${this.name} is all excited. The photographer is right around here.`:`${this.name} says keep going this way.`,3600))}}else if(this.mode==="point")this.t-=t,o("sit",1),o("sniff",0),n.move*=.85,this.face(...this.aim,t),(this.t<0||a>22)&&(this.mode="follow");else if(this.mode==="pet")this.t-=t,a>1.1?this.go(s.x,s.z,7,t):(o("sit",1),n.move*=.8,this.face(s.x,s.z,t)),this.t<0&&(this.mode="follow");else{let l=e.vel.length();if(this.still=l<.4?this.still+t:0,a>42&&r!=="swim"&&this.near(),r==="swim")o("sit",1),n.move*=.85,this.face(s.x,s.z,t);else{let c=Math.sin(e.yaw),h=Math.cos(e.yaw),d=this.side||(this.side=1),u=s.x+h*1.15*d-c*(l>2?1.5:.8),f=s.z-c*1.15*d-h*(l>2?1.5:.8),p=F.canWalk(u,f)?u:s.x,b=F.canWalk(u,f)?f:s.z,v=Math.hypot(p-n.x,b-n.z);if(v>(this.still>.5?1.6:.5))this.loose=v>14,this.go(p,b,mt(l*1.12+v*.8,2.5,19),t),this.loose=!1,o("sit",0),o("sniff",0);else{n.move*=Math.exp(-t*6);let y=(e.t*.13+1)%3;o("sit",this.still>1.6&&y<2.1?1:0,5),o("sniff",this.still>1.6&&y>=2.1?1:0,5),this.still>1.6&&this.face(s.x,s.z,t*.6)}}}n.y=F.gh(n.x,n.z,n.y+.6)}pose(t,e){if(this.mode==="off")return;let n=this.d,s=e.x-t.x,r=e.z-t.z,o=Math.hypot(s,r)||1;n.x=t.x+s/o*.25-r/o*.75,n.z=t.z+r/o*.25+s/o*.75,n.y=F.gh(n.x,n.z,t.y+.5),n.yaw=Math.atan2(s,r)+.25,n.sit=1,n.move=n.sniff=0,n.hide=!1}};var ze={x:150,z:-52,yaw:-1.35},Ci={find:1e3,time:1e3,clean:200,miss:100,hint:150,card:100},Pi=Math.PI,Ri=i=>(i=(i+Pi)%(2*Pi),i<0?i+Pi:i-Pi),yn=i=>Math.round(i).toLocaleString("en-US"),ia=i=>i>=1900?3:i>=1500?2:1,sa=i=>i>=6300?"Master of the park":i>=5700?"Sharp eye":i>=4900?"Trail regular":i>=4e3?"Weekend walker":"Sunday stroller",V1=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`;function W1(i=new Date){let t=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",year:"numeric",month:"numeric",day:"numeric"}).formatToParts(i).map(e=>[e.type,+e.value]));return Math.floor((Date.UTC(t.year,t.month-1,t.day)-Date.UTC(2026,11,22))/864e5)+1}var Q4=i=>{let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0},X1=i=>Q4("zilker-roll-"+i)%1e9,na=null,B1=()=>na||(na=[],K.paths.forEach(i=>{if(i.c>2)return;let t=0;for(let e=1;e<i.p.length;e++){let n=i.p[e-1],s=i.p[e];t+=Math.hypot(s[0]-n[0],s[1]-n[1]),t>28&&(t=0,F.canWalk(s[0],s[1])&&na.push([s[0],s[1],Math.atan2(-(s[0]-n[0]),-(s[1]-n[1]))]))}}),na),H1=i=>i.x<-400?2:i.x<0||i.z>60?1:0;function tv(i,t=3){let e=Ce(i),n=[],s=r=>{let o=hs.map((l,c)=>c).filter(l=>!n.includes(l)&&r(hs[l])),a=o[e()*o.length|0];return n.push(a),a};return t===1?(s(()=>!0),n):(s(r=>{let o=Math.hypot(r.x-ze.x,r.z-ze.z);return o>150&&o<330}),s(r=>H1(r)===1),s(r=>H1(r)===2),n)}var Bc=[[1e9,"Cold"],[260,"Cool"],[160,"Warm"],[85,"Hot"],[38,"Very close"]],Hc=class{constructor(t,e,n,s){this.e=t,this.ui=e,this.snd=n,this.o=s,this.t=0,this.state="title",this.pos=new O(ze.x,0,ze.z),this.yaw=ze.yaw,this.pitch=-.06,this.vel=new gt,this.keys=new Set,this.stick={x:0,y:0},this.look={x:0,y:0},this.aim=0,this.aiming=!1,this.shots=[],this.camPos=new O,this.phase=0,this.dist=4.3,this.focus=12,this.lastStep=0,this.me=jo({bits:Zi(nt.SHORT,nt.PACK)|vn.SHORTS,shirt:[.06,.24,.3],pants:[.24,.2,.14],skin:[.4,.24,.15],hair:[.03,.022,.02],gear:[1,0,1],me:!0});let r=new me;r.setAttribute("position",new Lt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]),this.fu={uAt:{value:new de(0,-99,0,0)}},this.flashMesh=new jt(r,ge({uniforms:this.fu,transparent:!0,depthWrite:!1,blending:Xs,vs:"uniform vec4 uAt;varying vec2 vU;void main(){vec4 v=viewMatrix*vec4(uAt.xyz,1.);float d=-v.z;v.xy+=position.xy*(.9+d*.022);v.z+=.6;vU=position.xy;gl_Position=projectionMatrix*v;}",fs:"uniform vec4 uAt;varying vec2 vU;void main(){float r=length(vU);float s=exp(-r*r*26.)*26.+exp(-r*r*5.)*1.6+exp(-abs(vU.y)*34.-abs(vU.x)*3.6)*5.;s*=smoothstep(1.,.6,r);gl_FragColor=vec4(vec3(1.,.95,.86)*s*uAt.w,1.);}"})),this.flashMesh.frustumCulled=!1,this.flashMesh.renderOrder=14,t.scene.add(this.flashMesh),this.rides=new Oc(this),this.dog=new kc(this),s.prog.dress(this.me),this.scatter(Ce(1),null)}free(t,e,n=0){if(!F.canWalk(t,e)||!(F.walk[Math.floor((e-F.WALK.WZ)/2)*F.WALK.WK+Math.floor((t-F.WALK.WX)/2)]&1)||F.waterD(t,e)>-.8)return!1;for(let s of this.e.treeGrid(t,e))if(Math.hypot(s.x-t,s.z-e)<s.tr*1.3+.35+n)return!1;for(let s of this.e.props.solids)if(Math.hypot(s[0]-t,s[1]-e)<s[2]+.3+n)return!1;return!0}place(t,e,n,s,r,o=0){for(let a=0;a<40;a++){let l=e()*6.283,c=o+Math.sqrt(e())*(r-o),h=n+Math.cos(l)*c,d=s+Math.sin(l)*c;if(this.free(h,d,.4)&&!this.crowd.some(u=>Math.hypot(u.x-h,u.z-d)<.95))return t.x=h,t.z=d,t.y=F.h(h,d),this.crowd.push(t),t}return null}scatter(t,e,n){this.rides&&this.rides.reset(),this.crowd=[];let s=this.e.people.list;if(e){let h=U1();h.x=e.x,h.z=e.z,h.y=F.h(h.x,h.z),h.yaw=e.yaw+Pi,h.scale=1.02,this.crowd.push(h),this.who=h;let d=5+(t()*3|0);for(let u=0;u<d;u++){let f=F1(t,u);this.place(f,t,e.x,e.z,24,5)&&this.mood(f,t)}for(let u=0;u<13;u++){let f=js(t);this.place(f,t,e.x,e.z,27,4)&&this.mood(f,t)}}else this.who=null;let r=n||e||ze,o=this.e.life.build(t,(h,d,u)=>this.free(h,d,u),e,r);this.crowd.push(...o);let a=B1().filter(h=>{let d=Math.hypot(h[0]-r.x,h[1]-r.z);return d<260&&d>14&&(!e||Math.hypot(h[0]-e.x,h[1]-e.z)>45)}),l=Math.min(this.crowd.length+12,this.e.people.MAX-2),c=0;if(a.length)for(;this.crowd.length<l&&c++<100;){let h=a[t()*a.length|0],d=js(t);this.place(d,t,h[0],h[1],20)&&this.mood(d,t)}s.length=0,s.push(this.me,...this.crowd),this.dog.join(!!(e||n))}mood(t,e){let n=e();t.yaw=e()*6.283,n<.34?(t.pose=1,t.move=1,t.speed=1.15+e()*.5,t.turn=0,t.home=[t.x,t.z]):n<.5?t.pose=5:n<.62&&!t.kind?t.pose=4:n<.7?t.pose=3:t.pose=t.bits>>nt.CAMERA&1&&e()<.5?2:0}crowdStep(t){this.e.life.update(t,this.t,this.e.cam);for(let e of this.crowd){if(!e.speed)continue;e.turn+=(Math.random()-.5)*t*1.2,e.turn*=.985,e.yaw+=e.turn*t;let n=[Math.sin(e.yaw),Math.cos(e.yaw)],s=e.x+n[0]*e.speed*t,r=e.z+n[1]*e.speed*t,o=Math.hypot(s-e.home[0],r-e.home[1])>16;if(!this.free(e.x+n[0]*1.3,e.z+n[1]*1.3))e.yaw+=2.2*t*(e.phase>3?1:-1)*1.5;else if(e.x=s,e.z=r,e.y=F.gh(s,r,e.y),e.phase+=e.speed*t*4.1,o){let a=Math.atan2(e.home[0]-e.x,e.home[1]-e.z);e.yaw+=Ri(a-e.yaw)*t*.9}}}startRoll(t,e){this.mode=t,this.free_=t==="roam",this.seed=e,this.roll=this.free_?[]:tv(e,t==="quick"?1:3),this.round=0,this.total=0,this.misses=0,this.shots=[],this.rounds=[],this.cards=new Set,this.crumbs=[],this.spot=null,this.who=null,this.put(ze.x,ze.z,ze.yaw)}put(t,e,n){this.pos.set(t,F.gh(t,e),e),this.yaw=n,this.pitch=-.05,this.vel.set(0,0),this.dist=4,this.crumbs=[[t,e]]}startFor(t,e){let n=B1().filter(a=>{let l=Math.hypot(a[0]-t.x,a[1]-t.z);if(l<150||l>330)return!1;let c=this.field(a[0],a[1]);return c>190&&c<350});if(!n.length)return ze;let s=n[e()*n.length|0],r=s[2],o=a=>{let l=0;for(;l<40&&F.canWalk(s[0]-Math.sin(a)*l,s[1]-Math.cos(a)*l);)l+=4;return l};return o(r+Pi)>o(r)&&(r+=Pi),{x:s[0],z:s[1],yaw:Ri(r)}}async startRound(){let t=this.spot=hs[this.roll[this.round]],e=Ce(this.seed+this.round*104729+3);this.ui.busy(!0),await new Promise(r=>setTimeout(r,30)),this.field=Tf(t.x,t.z);let n=this.mode!=="quick"&&this.round===0&&this.field(ze.x,ze.z)<420,s=n?ze:this.startFor(t,e);n?this.crumbs=[[s.x,s.z]]:this.put(s.x,s.z,s.yaw),this.d0=this.field(s.x,s.z),this.par=10+this.d0/9,this.dog.newRound(),this.time=0,this.miss=0,this.hints=this.o.relaxed?3:0,this.cardN=0,this.nextFlash=5,this.aiming=!1,this.aim=0,this.heat=-1,this.warm=0,this.dS=this.d0,this.trend=0,this.scatter(Ce(this.seed+this.round*7919+5),t,s),this.circleOff=(()=>{let r=Ce(this.seed+this.round*31+9),o=r()*6.283,a=Math.sqrt(r())*38;return[Math.cos(o)*a,Math.sin(o)*a]})(),this.clue=this.cluePhoto(t),this.ui.busy(!1),this.ui.showClue(this.clue,this),this.state="clue",this.e.trees.update(this.pos.x,this.pos.z,!0)}roam(t,e,n){this.spot=null,this.who=null,this.field=null,this.put(t,e,n),this.time=0,this.hints=3,this.aiming=!1,this.aim=0,this.scatter(Ce(Math.random()*1e9|0),null,{x:t,z:e}),this.state="play",this.e.trees.update(t,e,!0)}cluePhoto(t,e=600,n=400){let s=new tn(52,e/n,.12,5200);s.position.set(t.x,F.h(t.x,t.z)+1.62,t.z),s.rotation.set(t.pitch||.02,t.yaw,0,"YXZ");let r=this.e.people.list,o=r.slice(),a=[-Math.sin(t.yaw),-Math.cos(t.yaw)];for(let d=r.length-1;d>=0;d--){let u=r[d],f=u.x-t.x,p=u.z-t.z,b=Math.hypot(f,p);(u.me||u.target||b<2.2||b<9&&(f*a[0]+p*a[1])/b>.75)&&r.splice(d,1)}let l=this.me.hide,c=this.dog.d.hide;this.me.hide=this.dog.d.hide=!0,this.e.people.sync(s),this.flashMesh.visible=!1,qr.value=1.6;let h=document.createElement("canvas");h.width=e,h.height=n;{let d=h.getContext("2d",{willReadFrequently:!0});d.imageSmoothingQuality="high";let u=1.08+.95*Gt.night;for(let f=0;f<(Gt.night>.3?2:1)&&(d.drawImage(this.e.photo(s,e*2,n*2,{grain:.05,vignette:.4,exposure:u}),0,0,e,n),!(f||Gt.night<=.3));f++){let p=d.getImageData(0,n*.2|0,e,n*.75|0).data,b=0,v=0;for(let S=0;S<p.length;S+=164)b+=p[S]*.3+p[S+1]*.59+p[S+2]*.11,v++;let y=mt(84/(b/v),.5,2.2);if(Math.abs(y-1)<.15)break;u*=y}}return qr.value=5,this.flashMesh.visible=!0,r.length=0,r.push(...o),this.me.hide=l,this.dog.d.hide=c,this.e.people.sync(this.e.cam),h}go(){this.state==="clue"&&(this.state="play",this.ui.hud(!0))}timeBonus(){return this.o.relaxed?0:Math.round(Ci.time*mt(1-(this.time-this.par)/150,0,1))}points(){let t=this.o.relaxed,e={find:Ci.find,time:this.timeBonus(),clean:this.miss?0:Ci.clean,cards:this.cardN*Ci.card,miss:-this.miss*Ci.miss,hints:t?0:-this.hints*Ci.hint,dog:-this.dog.paid()};return e.total=Math.max(200,e.find+e.time+e.clean+e.cards+e.miss+e.hints+e.dog),e}hint(){this.state!=="play"||!this.spot||this.hints>=3||(this.hints++,this.snd.note(523,0,.06,.8),this.ui.say(this.hintText(),5200),this.ui.hintBtn(this),this.ui.live(this.hintText()))}hintText(t=this.hints){let e=this.spot;if(t>=3)return"The photo was taken inside the red circle on your map.";if(t===2){let n=R1(e.x,e.z);return n.d<25?`Taken right by ${Nc(n.p)}.`:`Taken about ${Math.max(20,Math.round(n.d/20)*20)} m ${C1(e.x-n.p.x,e.z-n.p.z)} of ${Nc(n.p)}.`}return t===1?`Look around ${P1(e.x,e.z)}.`:""}toggleAim(t){this.state==="play"&&(this.aiming=t??!this.aiming,this.aiming&&(this.pitch=mt(this.pitch,-.3,.3)),this.ui.aim(this.aiming))}action(){if(this.state==="clue")return this.go();if(this.state==="play"){if(!this.aiming)return this.toggleAim(!0);this.aim>.6&&this.shoot()}}eye(){return new O(this.pos.x,this.pos.y+this.rides.eye(),this.pos.z)}inFrame(){let t=this.e.cam,e=t.position,n=new O(0,0,-1).applyQuaternion(t.quaternion),s=null;for(let r of this.crowd){if(Math.abs(r.x-e.x)>95||Math.abs(r.z-e.z)>95)continue;let o=new O(r.x,r.y+(r.pose===4||r.pose===7?.5:r.pose===9||r.pose>10?.15:1.15)*r.scale,r.z).sub(e),a=o.length();if(a>95||o.dot(n)<.6)continue;let c=o.clone().normalize(),h=Math.abs(Ri(Math.atan2(c.x,c.z)-Math.atan2(n.x,n.z)))*a,d=Math.abs(Math.asin(c.y)-Math.asin(n.y))*a,u=.42+a*.012,f=1.05+a*.012,p=Math.max(h/u,d/f);p<1&&(!s||p+a*.01<s.s)&&(s={p:r,D:a,s:p+a*.01})}return s&&this.blocked(e,s.p)?null:s}blocked(t,e){let s=e.y+1.3;for(let l=2;l<23;l++){let c=l/24,h=Ct(t.x,e.x,c),d=Ct(t.z,e.z,c),u=Ct(t.y,s,c);if(F.h(h,d)>u+.15)return!0}let r=e.x-t.x,o=e.z-t.z,a=Math.hypot(r,o);for(let l=3;l<a-1;l+=1.2){let c=t.x+r*l/a,h=t.z+o*l/a;for(let d of F.nearBldg)if(Math.hypot(d.c[0]-c,d.c[1]-h)<d.r&&G1(d.p,c,h))return!0}return!1}shoot(){if(this.cool>0)return;this.cool=.7,this.snd.shutter(),this.ui.blink();let t=this.inFrame(),e=!t||!t.p.target?this.landmark():null;if(e&&(!t||!t.p.kind))return this.postcard(e);if(!t)return this.ui.say(this.spot?"Nobody in the middle of the frame.":"Nice view. Point at a landmark to add it to your album.");if(t.p.target)return t.D>42?this.ui.say("Could be! Get closer to be sure."):this.found(t);if(!this.spot)return t.p.pose=t.p.speed||t.p.pose>5||t.p.w?t.p.pose:3,this.ui.say("They waved.");this.miss++,this.misses++,this.snd.miss();let n=z1[t.p.kind||"other"];this.ui.say(`${n[this.miss%n.length]}  \u2212${Ci.miss}`),t.p.pose=t.p.speed||t.p.pose>5||t.p.w?t.p.pose:3,this.ui.live(`Wrong person. ${Ci.miss} points off.`)}landmark(){let t=this.e.cam,e=t.position,n=new O(0,0,-1).applyQuaternion(t.quaternion),s=Math.atan2(-n.x,-n.z),r=null;for(let o of Ai){let a=Math.hypot(o.x-e.x,o.z-e.z),l=o.id==="tower"?230:o.id==="pool"?170:85;if(a>l||a<2)continue;let c=Math.abs(Ri(Math.atan2(-(o.x-e.x),-(o.z-e.z))-s));if(c>Math.max(.2,Math.atan(6/a)))continue;let h=!0,d=F.h(o.x,o.z)+Math.max(1.5,o.y);for(let u=2;u<20;u++){let f=u/21;if(F.h(Ct(e.x,o.x,f),Ct(e.z,o.z,f))>Ct(e.y,d,f)+.6){h=!1;break}}h&&(!r||c<r.e)&&(r={p:o,e:c,D:a})}return r&&r.p}postcard(t){if(this.cards.has(t.id))return this.ui.say(`You already have ${Nc(t)} on this roll.`);this.cards.add(t.id),this.spot&&this.cardN++;let e=this.e.cam.clone(),n=this.me.hide;e.fov=40,this.me.hide=!0,this.e.people.sync(e);let s=this.e.photo(e,300,200,{grain:.03,vignette:.4});this.me.hide=n,this.snd.note(659,0,.08,1),this.snd.note(988,.12,.08,1.4);let r=this.o.album.add(t.id,s);this.o.prog.add("card",this.o.album.count()),this.ui.card(s,t,r,!!this.spot,this.o.album.count()),this.ui.live(`Landmark photographed: ${t.n}.`),this.track("photo_hunt_landmark",{place:t.id})}found(t){this.state="found";let e=this.points();this.total+=e.total,this.rounds.push({p:e,t:this.time,miss:this.miss,hints:this.hints,n:this.spot.n,id:this.roll[this.round]}),this.o.album.spot(this.roll[this.round]),this.rides.reset(),this.o.prog.add("find"),Gt.night>.5&&this.o.prog.add("night"),this.field=null,this.who.pose=3,this.who.raise=0;let n=new tn(mt(2*Math.atan(1.32/t.D)*180/Pi,7,38),1.5,.12,5200),s=this.eye(),r=this.who;n.position.copy(s),n.rotation.set(Math.atan2(r.y+1.06-s.y,t.D),Math.atan2(-(r.x-s.x),-(r.z-s.z))+.035,0,"YXZ"),this.me.hide=!0,this.flashMesh.visible=!1,r.yaw+=Ri(Math.atan2(s.x-r.x,s.z-r.z)-r.yaw)*.8;let o=this.e.people.list,a=o.slice(),l=(r.x-s.x)/t.D,c=(r.z-s.z)/t.D;for(let d=o.length-1;d>0;d--){let u=o[d],f=u.x-s.x,p=u.z-s.z,b=f*l+p*c;u!==r&&b>0&&b<t.D+1.2&&Math.abs(f*c-p*l)<1.3+b*.12&&o.splice(d,1)}this.dog.pose(r,s),this.e.people.sync(n),qt.uFlash.value.set(r.x+(s.x-r.x)/t.D*1.5,r.y+1.4,r.z+(s.z-r.z)/t.D*1.5,Gt.night*.6),qr.value=mt(t.D-2,5,16);let h=this.e.photo(n,900,600,{focus:t.D,aperture:1.5,grain:.035,vignette:.5,ca:.003,exposure:1+.3*Gt.night});qt.uFlash.value.w=0,qr.value=5,o.length=0,o.push(...a),this.flashMesh.visible=!0,this.shots.push(h),this.snd.win(),this.ui.aim(!1),this.aiming=!1,this.ui.hud(!1),this.ui.found(h,this),this.track("photo_hunt_round",{round:this.round+1,seconds:Math.round(this.time),points:e.total})}next(){if(this.round++,this.round<this.roll.length)return this.startRound();this.roll.length>1&&this.o.prog.add("roll"),this.state="done",this.ui.done(this),this.track("photo_hunt_done",{mode:this.mode,points:Math.round(this.total)})}track(t,e){try{typeof window.gtag=="function"&&window.gtag("event",t,e)}catch{}}step(t){this.t+=t,qt.uTime.value=this.t,this.cool=Math.max(0,(this.cool||0)-t),this.e.props.update(this.t);let e=this.state==="play";(this.state==="title"||this.state==="intro"||this.state==="clue"||this.state==="done")&&this.flyCam(t),this.state!=="paused"&&this.crowdStep(t),e&&(this.time+=t,this.move(t),this.dog.update(t),this.rides.update(t),this.spot&&(this.sense(t),this.flash(t)),this.ui.tick(this)),this.air(t),this.snd.ambient(this.t,F.waterD(this.pos.x,this.pos.z),mt(this.e.treeGrid(this.pos.x,this.pos.z).length/9,0,1)),this.fu.uAt.value.w*=Math.exp(-t*7),this.who&&this.who.raise>0&&this.state!=="found"&&(this.who.raise=mt(this.who.raise+(this.nextFlash<1.2||this.nextFlash>7?t*4:-t*2.4),.001,1)),this.me.hide=this.aim>.5||this.rides.spin>0||!(e||this.state==="found"||this.state==="intro"),this.e.people.sync(this.e.cam),qt.uPlayer.value.set(this.pos.x,this.pos.y,this.pos.z,e&&this.aim<.5?1:0)}air(t){if(this.airT=(this.airT||0)-t,this.airT>0)return;this.airT=.25;let e=this.e.cam.position;this.moto||(this.moto=[],K.roads.forEach(o=>{o.c===Xn&&o.p.forEach(a=>this.moto.push(a))}));let n=1e9;for(let o of this.moto)n=Math.min(n,Math.hypot(o[0]-e.x,o[1]-e.z));let s=Re(K.pool,e.x,e.z)?0:Math.max(0,-F.waterD(e.x,e.z))+(e.x>-345&&e.x<0&&e.z>250&&e.z<420?0:60);this.snd.scene({night:Gt.night>.6,dusk:Gt.night>.1,warm:d1(),moto:n,pool:s,tree:mt(this.e.treeGrid(e.x,e.z).length/9,0,1),dt:.25});let r=F.train;if(this.hornT=(this.hornT||20)-.25,r&&this.hornT<0&&Gt.night<.6){let o=Math.hypot(r.x-e.x,r.z-e.z);o<260&&(this.snd.horn(mt(1.1-o/280,.1,.8)),this.hornT=45+Math.random()*40)}}sense(t){let e=this.field(this.pos.x,this.pos.z);if(e>9e8)return;this.near=e,this.dS=Ct(this.dS,e,1-Math.exp(-t*1.4));let n=(this.dS-e)*1.4;this.trend=Ct(this.trend,n,1-Math.exp(-t*3)),this.warm=mt(1-Math.log2(Math.max(e,16)/16)/Math.log2(Math.max(this.d0*1.25,330)/16),0,1);let s=0;Bc.forEach(([r],o)=>{e<r&&(s=o)}),s!==this.heat&&(this.heat>=0&&(s>this.heat&&this.snd.note([330,392,494,587,698][s],0,.06,.9),this.ui.live(`${Bc[s][1]}.`)),this.heat=s)}flash(t){this.nextFlash-=t;let e=this.who;if(e.raise||(e.raise=.001),this.nextFlash>0)return;this.nextFlash=8;let n=Math.hypot(e.x-this.pos.x,e.z-this.pos.z),s=[Math.sin(e.yaw),Math.cos(e.yaw)];if(this.fu.uAt.value.set(e.x+s[0]*.3,e.y+1.72,e.z+s[1]*.3,this.o.calm?.35:1),n<130){let r=Ri(Math.atan2(-(e.x-this.pos.x),-(e.z-this.pos.z))-this.yaw);this.snd.shutter(.55*mt(1-n/210,.08,1),-Math.sin(r)),this.ui.beacon(r,n),this.ui.live(`Camera flash ${ev(r)}, about ${Math.round(n/10)*10} meters.`)}}move(t){let e=this.keys,n=this.aim,s=(e.has("d")?1:0)-(e.has("a")?1:0)+this.stick.x,r=(e.has("w")||e.has("arrowup")?1:0)-(e.has("s")||e.has("arrowdown")?1:0)-this.stick.y,o=(e.has("arrowleft")||e.has("q")?1:0)-(e.has("arrowright")||e.has("e")?1:0),a=this.rides,l=a.on;if((a.spin||l==="train")&&(s=r=0),this.aiming&&(this.pitch+=r*t*.55,r=0,this.yaw+=-s*t*.7,s=0),this.yaw=Ri(this.yaw+o*t*Ct(2.1,.8,n)+this.look.x),this.pitch=mt(this.pitch+this.look.y,-.62,.5),(this.look.x||this.look.y||o)&&(this.looked=!0),this.look.x=this.look.y=0,this.aiming&&n>.9){let E=this.inFrame();if(E&&E.D<45&&!this.looked){let T=Ri(Math.atan2(-(E.p.x-this.pos.x),-(E.p.z-this.pos.z))-this.yaw);this.yaw+=T*t*3}}let c=Math.hypot(s,r),h=Math.max(1,c),d=Math.sin(this.yaw),u=Math.cos(this.yaw),f=F.waterD(this.pos.x,this.pos.z)>0&&this.pos.y<F.level(this.pos.x,this.pos.z)-.04,p=F.maskAt(this.pos.x,this.pos.z,0)>140||F.maskAt(this.pos.x,this.pos.z,1)>140;this.wet=f;let b=e.has("shift")||this.stick.fast,v=a.speed(b,p)??(b?11.5:7.8)*(p?1.12:1)*(f?.55:1),y=(E,T,I)=>a.canGo(E,T,I),S=l!=="kayak"&&l!=="swim",w=this.aiming?0:v,g=new gt((s*u-r*d)/h,(-s*d-r*u)/h).multiplyScalar(w);{let E=g.length();if(E>.5&&S){let T=g.x/E,I=g.y/E,A=(F.gh(this.pos.x+T*2,this.pos.z+I*2,this.pos.y+1)-this.pos.y)/2;g.multiplyScalar(mt(1-A*.75,.5,1.12))}}this.vel.lerp(g,1-Math.exp(-t*(l==="kayak"?1.6:l==="swim"?3:l==="bike"?3.2:c>.05?6.5:10)));let _=this.vel.length();if(this.idleLook=this.looked?0:(this.idleLook||0)+t,this.looked=!1,this.o.touch&&!this.aiming&&_>1.5&&this.idleLook>.5){let E=Ri(Math.atan2(-this.vel.x,-this.vel.y)-this.yaw);Math.abs(E)<2.4&&(this.yaw+=E*t*1.5),this.pitch+=(-.06-this.pitch)*t*.8}if(_>.05&&l!=="train"){let E=this.pos.x,T=this.pos.z,I=Math.ceil(_*t/.5)||1;for(let A=0;A<I;A++){let R=this.vel.x*t/I,C=this.vel.y*t/I;if(y(E+R,T+C,this.pos.y+.5))E+=R,T+=C;else if(y(E+R,T,this.pos.y+.5))E+=R;else if(y(E,T+C,this.pos.y+.5))T+=C;else{S&&this.edge();break}if(!S)continue;let P=(N,U,G)=>{let B=E-N,W=T-U,J=Math.hypot(B,W);if(J<G&&J>1e-4){let et=N+B/J*G,Tt=U+W/J*G;F.canWalk(et,Tt,this.pos.y+.5)&&(E=et,T=Tt)}};this.e.treeGrid(E,T).forEach(N=>P(N.x,N.z,N.tr*1.2+.34)),this.e.props.solids.forEach(N=>P(N[0],N[1],N[2]+.3)),this.crowd.forEach(N=>{Math.abs(N.x-E)<1&&!(N.pose>6&&N.pose!==10&&N.pose!==9)&&P(N.x,N.z,.55)})}S&&Math.hypot(E-this.pos.x,T-this.pos.z)<_*t*.15&&this.edge(),this.pos.x=E,this.pos.z=T}let x=a.floor()??F.gh(this.pos.x,this.pos.z,this.pos.y+.4);l!=="train"&&(this.pos.y=Ct(this.pos.y,x,1-Math.exp(-t*16)));let m=this.me;m.x=this.pos.x,m.y=this.pos.y,m.z=this.pos.z,_>.3&&(m.yaw+=Ri(Math.atan2(this.vel.x,this.vel.y)-m.yaw)*(1-Math.exp(-t*10))),m.pose=_>.2?1:0,m.move=mt(_/2.4,0,1),m.run=mt((_-3)/4,0,1),l&&a.pose(m,_,t);{let E=this.crumbs[this.crumbs.length-1];E&&Math.hypot(E[0]-this.pos.x,E[1]-this.pos.z)>7&&(this.crumbs.push([this.pos.x,this.pos.z]),this.crumbs.length>500&&this.crumbs.splice(0,100))}l||(m.phase+=_*t*Ct(4,1.75,m.run));let M=Math.floor(m.phase/Pi);!l&&M!==this.lastStep&&_>.6&&(this.lastStep=M,f?this.snd.splash():this.snd.step(F.maskAt(this.pos.x,this.pos.z,1)>120||F.maskAt(this.pos.x,this.pos.z,0)>120)),this.aim+=((this.aiming?1:0)-this.aim)*(1-Math.exp(-t*11)),Math.abs(this.aim-(this.aiming?1:0))<.01&&(this.aim=this.aiming?1:0),this.followCam(t)}edge(){this.t-(this.edgeT||-9)>5&&(this.edgeT=this.t,this.ui.say(F.waterD(this.pos.x,this.pos.z)>-7?F.kindAt(this.pos.x,this.pos.z)===1?"Too deep here. Look for a shallow place to wade.":"Deep water. Find a bridge or stay on the bank.":this.steep()?"Too steep. Try the trail.":"You can't get through here. Try the trail."))}steep(){return F.normal(this.pos.x,this.pos.z)[1]<.86}followCam(t){let e=this.e.cam,n=this.aim,s=Math.sin(this.yaw),r=Math.cos(this.yaw),o=Math.cos(this.pitch),a=mt(this.vel.length()/8,0,1),l=this.rides.on,c=l==="train"?6.2:l==="kayak"?5.2:l==="swim"?3.4:Ct(3.7,5,a),h=new O(this.pos.x+r*.55,this.pos.y+(l==="swim"?.75:l==="kayak"?1.35:1.68),this.pos.z-s*.55),d=w=>new O(h.x+s*w*o,h.y-Math.sin(this.pitch)*w+.18,h.z+r*w*o),u=.6;for(let w=.6;w<=c;w+=.3){let g=d(w);if(F.gh(g.x,g.z,g.y)+.35>g.y&&w>1.4||F.nearBldg.some(_=>Math.hypot(_.c[0]-g.x,_.c[1]-g.z)<_.r&&G1(_.p,g.x,g.z))||this.e.treeGrid(g.x,g.z).some(_=>Math.hypot(_.x-g.x,_.z-g.z)<_.tr+.3))break;u=w}this.dist+=(Math.min(u,c)-this.dist)*(1-Math.exp(-t*(u<this.dist?16:3.5)));let f=d(this.dist);f.y=Math.max(f.y,F.gh(f.x,f.z,f.y)+.3,F.waterD(f.x,f.z)>0?F.level(f.x,f.z)+.3:-99);let p=this.eye(),b=this.o.calm?0:Math.sin(this.me.phase*2)*.018*a;f.y+=b;let v=n*n*(3-2*n);if(e.position.lerpVectors(f,p,v),this.rides.camera(e,t))return;let y=this.o.calm?0:v*.0016;e.rotation.set(this.pitch+Math.sin(this.t*1.3)*y,this.yaw+Math.sin(this.t*.9)*y,0,"YXZ");let S=e.aspect<1;if(e.fov=Ct((S?68:56)+a*5+mt(this.vel.length()-8,0,4)*1.4,S?40:27,v),n>.5){let w=this.inFrame(),g=w?w.D:24;this.focus+=(g-this.focus)*(1-Math.exp(-t*6));let _=w?null:this.landmark();this.ui.reticle(!!w||!!_,w&&w.D<42||_,_&&!this.cards.has(_.id)?_.n:"")}}flyCam(t){let e=this.e.cam;if(this.state==="intro"){this.introT+=t/this.introD;let r=mt(this.introT,0,1),o=r*r*(3-2*r),a=F.h(ze.x,ze.z);this.pos.set(ze.x,a,ze.z),Object.assign(this.me,{x:ze.x,y:a,z:ze.z,yaw:ze.yaw+Pi,pose:0,move:0});let l=Math.sin(ze.yaw),c=Math.cos(ze.yaw),h=new O(ze.x+c*.55+l*3.7,a+2.06,ze.z-l*.55+c*3.7),d=new O(430,a+52,40),u=new O(255,a+13,-70),f=d.clone().lerp(u,o),p=u.clone().lerp(h,o);if(e.position.copy(f.lerp(p,o)),e.rotation.set(Ct(-.2,-.05,o),Ct(1.62,ze.yaw,o),0,"YXZ"),e.fov=Ct(48,e.aspect<1?68:56,o),this.introT>=1){let b=this.introDone;this.introDone=null,this.state="wait",b&&b()}return}if(this.state==="clue"||this.state==="wait"){this.followCam(t);return}let n=Ei()&&Gt.night>.3&&this.state!=="done"?Gc[2]:Gc[this.state==="done"?1:0],s=this.o.calm?0:Math.sin(this.t*.045);e.position.set(n.x+s*n.dx,F.h(n.x,n.z)+n.y+s*1.2,n.z+s*n.dz),e.rotation.set(n.pitch,n.yaw+s*.07,0,"YXZ"),e.fov=e.aspect<1?62:46,this.pos.set(e.position.x,0,e.position.z)}intro(t){this.introDone=t,this.o.calm?this.introD=.01:this.introD=5.5,this.introT=0,this.state="intro"}circle(){return this.spot&&(this.o.relaxed||this.hints>=3)?{x:this.spot.x+this.circleOff[0],z:this.spot.z+this.circleOff[1],r:60}:null}mapState(){return{x:this.pos.x,z:this.pos.z,yaw:this.yaw,circle:this.circle(),trail:this.crumbs,have:this.o.album.has}}bearing(){return this.who?Ri(Math.atan2(-(this.who.x-this.pos.x),-(this.who.z-this.pos.z))-this.yaw):0}},Gc=[{x:-255,z:350,y:3.5,yaw:-1.62,pitch:.03,dx:4,dz:0},{x:-640,z:366,y:3,yaw:1.45,pitch:.01,dx:3,dz:0},{x:-282,z:62,y:7,yaw:-1.45,pitch:.16,dx:0,dz:4}],ev=i=>{let t=i*180/Pi;return Math.abs(t)<25?"ahead":Math.abs(t)>150?"behind you":t>0?t>65?"to the left":"ahead, slightly left":t<-65?"to the right":"ahead, slightly right"};function G1(i,t,e){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let o=i[s],a=i[r];o[1]>e!=a[1]>e&&t<(a[0]-o[0])*(e-o[1])/(a[1]-o[1])+o[0]&&(n=!n)}return n}var bt=i=>document.getElementById(i),Vc=class{constructor(){this.open=null,this.sayT=0,addEventListener("keydown",t=>{if(t.key!=="Tab"||!this.open)return;let e=[...bt(this.open).querySelectorAll("button,a[href],select,input")].filter(r=>!r.hidden&&!r.disabled&&r.offsetParent);if(!e.length)return;let n=e[0],s=e[e.length-1];t.shiftKey&&document.activeElement===n?(s.focus(),t.preventDefault()):!t.shiftKey&&(document.activeElement===s||!bt(this.open).contains(document.activeElement))&&(n.focus(),t.preventDefault())}),this.foot(),new ResizeObserver(()=>this.foot()).observe(bt("legal"))}foot(){document.documentElement.style.setProperty("--foot",bt("legal").offsetHeight+"px")}sheet(t,e){if(this.open&&this.open!==t&&(bt(this.open).hidden=!0),t&&!this.open&&(this.back=document.activeElement),this.open=t,t){bt("say").classList.remove("on"),bt(t).hidden=!1;let n=bt(e);n&&n.focus({preventScroll:!0})}else this.back&&this.back.isConnected&&this.back!==document.body&&(this.back.focus({preventScroll:!0}),this.back=null)}busy(t){document.body.style.cursor=t?"progress":""}live(t){bt("live").textContent=t}say(t,e=2600){let n=bt("say");n.textContent=t,n.classList.toggle("up",!!this.open),n.classList.add("on"),clearTimeout(this.sayT),this.sayT=setTimeout(()=>n.classList.remove("on"),e)}blink(){let t=bt("blink");t.classList.remove("on"),t.offsetWidth,t.classList.add("on")}hud(t){t&&bt("say").classList.remove("up"),t&&this.game&&this.dogBtn(this.game),bt("hud").hidden=!t,document.body.classList.toggle("playing",t),t&&this.sheet(null)}showClue(t,e){let n=nr(),s=e.roll.length,r=e.o.relaxed;for(let o of["clueS","clueB"])bt(o).getContext("2d").drawImage(t,0,0);this.relaxed=r,bt("clueK").textContent=s>1?`Photo ${e.round+1} of ${s}`:"One photo",bt("clueH").textContent="Where was this taken?",bt("clueP").textContent=`You start a short walk away, about ${Math.round(e.d0/10)*10} m on foot. ${r?"The red circle on your map shows where to search.":"The meter at the top tells you if you're getting warmer. Stuck? Ask for a hint."} Then find ${n.name}: ${n.tell.charAt(0).toLowerCase()+n.tell.slice(1)}`,this.sheet("sClue","go"),this.dogBtn(e),bt("hud").hidden=!0,document.body.classList.add("playing"),this.hintBtn(e),this.lastS=-1}hintBtn(t){let e=bt("bHint");e.hidden=!t.spot||t.hints>=3||t.o.relaxed,bt("hintN").textContent=`Hint ${t.hints+1}/3`,bt("hintC").textContent=`\u2212${Ci.hint}`,bt("hintT").textContent=t.spot&&t.hints&&!t.o.relaxed?t.hintText():"",bt("hintT").hidden=!bt("hintT").textContent}dogBtn(t){let e=bt("bDog"),n=t.dog.mode!=="off";if(e.hidden=!n,!n)return;bt("dogN").textContent=t.spot?`Ask ${t.dog.name}`:`Pet ${t.dog.name}`;let s=t.dog.cost();bt("dogC").textContent=!t.spot||t.o.relaxed?"":s?`\u2212${s}`:"free"}ride(t,e){let n=bt("act");n.hidden=!t,t&&(bt("actN").textContent=t.n),bt("dive").hidden=!(t&&t.dive),bt("dive").textContent=e?"Come up":"Dive"}got(t){let e=t.find(n=>n.id==="dog");this.say(e?"New: a park dog has decided you're its person. It can sniff out the trail for you.":`New in your closet: ${t.map(n=>n.n.toLowerCase()).join(", ")}.`,5200)}closet(t,e,n,s,r,o,a){let l=bt("closetG");l.textContent="";let c=(u,f,p,b,v)=>{let y=document.createElement("h3");y.textContent=u;let S=document.createElement("div");S.className="picks",f.forEach((w,g)=>{let _=t.open(w),x=document.createElement("button");if(x.className="pick",x.setAttribute("aria-pressed",p(w,g)),x.disabled=!_,v){let M=document.createElement("i"),E=v(w,g);M.style.background=`rgb(${E.map(T=>Math.round(255*Math.pow(Math.min(1,T*1.35),.4545))).join()})`,x.append(M)}let m=document.createElement("span");if(m.textContent=w.n,!_){let M=document.createElement("small");M.textContent=w.how,m.append(M)}x.append(m),x.onclick=()=>{b(w,g),a(),this.closet(t,e,n,s,r,o,a)},S.append(x)}),l.append(y,S)};t.has("dog")?(c("Your dog",r.map(u=>({n:u[0]})),(u,f)=>t.coat()===f,(u,f)=>t.set("coat",f),(u,f)=>r[f][1]),c("Its name",s.map(u=>({n:u})),(u,f)=>(t.w.name|0)===f,(u,f)=>t.set("name",f))):c("Your dog",[o],()=>!1,()=>{}),c("Hats",e,u=>t.w.hat===u.id,u=>t.set("hat",u.id)),c("Shirts",n,u=>t.w.shirt===u.id,u=>t.set("shirt",u.id),u=>u.c);let[h,d]=t.count();bt("closetT").textContent=`${h} of ${d} earned. Everything is kept on this device.`,this.open!=="sCloset"&&this.sheet("sCloset","closetX")}roam(t,e){document.body.classList.toggle("roam",!!t.free_),bt("roamT").textContent=`${e} of ${Ai.length} landmarks`}tick(t){let e=this.n=(this.n||0)+1;if((e%2===0||!this.miniOK)&&(this.miniOK=1,this.mini.draw(t.mapState())),!t.spot)return;if(e%3===0){let s=t.warm;bt("heatFill").style.transform=`scaleX(${s.toFixed(3)})`,bt("heatDot").style.left=(s*100).toFixed(1)+"%";let r=t.trend>.5,o=t.trend<-.5,a=`${Bc[Math.max(0,t.heat)][1]}${r?", getting warmer":o?", getting colder":""}`;a!==this.ht&&(this.ht=a,bt("heatT").textContent=a,bt("heat").dataset.dir=r?"up":o?"dn":"",bt("heat").dataset.h=Math.max(0,t.heat))}let n=Math.floor(t.time*2);n!==this.lastS&&(this.lastS=n,bt("clock").textContent=this.relaxed?"":yn(t.points().total)+" pts")}aim(t){bt("finder").classList.toggle("on",t),document.body.classList.toggle("aiming",t),bt("lower").hidden=!t,bt("shoot").setAttribute("aria-label",t?"Take the photo":"Raise the camera"),bt("clue").style.opacity=t?0:1,bt("clue").style.pointerEvents=t?"none":"",t&&!this.tipAim&&(this.tipAim=1,this.say("Put someone, or a landmark, in the ring and press the shutter."))}reticle(t,e,n){bt("ret").classList.toggle("lock",!!(t&&e)),n!==this.rn&&(this.rn=n,bt("retN").textContent=n||"")}beacon(t,e){let n=bt("beacon"),s=innerWidth,r=innerHeight-bt("legal").offsetHeight,o=.5,a,l;if(Math.abs(t)<o){if(a=s/2-Math.tan(t)/Math.tan(o)*s/2,l=r*.3,Math.abs(t)<.42&&e<90)return}else a=t>0?46:s-46,l=r*.46;n.style.transform=`translate(${mt(a,46,s-46)}px,${l}px)`,n.lastChild.textContent="flash",n.classList.add("on"),clearTimeout(this.bT),this.bT=setTimeout(()=>n.classList.remove("on"),900)}card(t,e,n,s,r){let o=bt("toast"),a=bt("toastC");a.width=t.width,a.height=t.height,a.getContext("2d").drawImage(t,0,0),bt("toastN").textContent=e.n,bt("toastT").textContent=`${s?`+${Ci.card} points. `:""}${n?`New in your album: ${r} of ${Ai.length}.`:"Already in your album."}`,bt("roamT").textContent=`${r} of ${Ai.length} landmarks`,o.classList.add("on"),clearTimeout(this.tT),this.tT=setTimeout(()=>o.classList.remove("on"),3600)}found(t,e){let n=nr(),s=e.rounds[e.rounds.length-1],r=s.p,o=e.o.relaxed,a=ia(r.total);bt("shot").getContext("2d").drawImage(t,0,0),bt("foundH").textContent=s.n,bt("stars").innerHTML=[1,2,3].map(d=>`<i class="${d<=a?"on":""}">\u2605</i>`).join(""),bt("stars").setAttribute("aria-label",`${a} of 3 stars`),bt("stars").hidden=o;let l=(d,u)=>u?`<tr><th scope="row">${d}</th><td>${u>0?"+":"\u2212"}${yn(Math.abs(u))}</td></tr>`:"";bt("tally").innerHTML=l("Found",r.find)+l(`Time bonus (${V1(s.t)})`,r.time)+l("Right person first time",r.clean)+l("Landmarks",r.cards)+l(`Wrong ${s.miss===1?"person":"people"}`,r.miss)+l(`Hint${s.hints===1?"":"s"}`,r.hints)+l("Extra sniffs",r.dog)+`<tr class="sum"><th scope="row">This photo</th><td>${yn(r.total)}</td></tr>`;let c=bt("who");c.textContent="";let h=document.createElement("span");h.textContent=n.credit,h.style.alignSelf="center",c.append(h),n.links.forEach(d=>{let u=document.createElement("a");u.href=d.url,u.target="_blank",u.rel="noopener",u.textContent=d.label,c.append(u)}),bt("shot").setAttribute("role","img"),bt("shot").setAttribute("aria-label","Your photo. "+n.alt),bt("next").textContent=e.round===e.roll.length-1?"See your score":"Next photo",this.sheet("sFound","next")}done(t){let e=bt("strip");e.textContent="",e.dataset.n=t.shots.length,t.shots.forEach((n,s)=>{let r=document.createElement("div");r.className="pola";let o=document.createElement("div");o.className="win";let a=document.createElement("canvas");a.width=n.width,a.height=n.height,a.getContext("2d").drawImage(n,0,0),o.append(a);let l=document.createElement("div");l.className="cap",l.textContent=`${t.rounds[s].n}, ${yn(t.rounds[s].p.total)}`,r.append(o,l),e.append(r)}),this.sheet("sDone","again")}initMaps(t,e){this.mini=new zc(bt("mini"),e),this.big=new Fc(bt("map"),t),bt("zIn").onclick=()=>{this.big.zoom(1.5),this.big.draw()},bt("zOut").onclick=()=>{this.big.zoom(1/1.5),this.big.draw()},bt("zPh").onclick=()=>{this.big.photo=!this.big.photo,bt("zPh").textContent=this.big.photo?"Map":"Photo",bt("zPh").setAttribute("aria-label",this.big.photo?"Show the drawn map":"Show the aerial photo"),this.big.draw()},bt("zMe").onclick=()=>{this.big.open(this.big.st)},addEventListener("resize",()=>{this.open==="sMap"&&this.big.draw()})}map(t){this.sheet("sMap","mapX"),this.sel=null,bt("mapGo").hidden=!0,bt("mapT").textContent=t.circle()?"The photo was taken inside the red circle.":t.free_?"Tap a landmark to go there.":t.hints?t.hintText():"You are the red arrow. North is up.",this.big.open(t.mapState())}album(t){let e=bt("albumG");e.textContent="",Ai.forEach(n=>{let s=t.pic(n.id),r=document.createElement("div");r.className="slot"+(t.has(n.id)?" got":"");let o=document.createElement("div");if(o.className="win",s){let l=new Image;l.src=s,l.alt="",o.append(l)}let a=document.createElement("div");a.className="cap",a.textContent=n.n,r.append(o,a),e.append(r)}),bt("albumT").textContent=`${t.count()} of ${Ai.length} landmarks photographed. ${t.spots()} of ${hs.length} hiding places found.`,this.sheet("sAlbum","albumX")}};var Kr=[{id:"none",n:"No hat"},{id:"cap",n:"Ball cap",part:nt.CAP},{id:"sun",n:"Sun hat",part:nt.SUNHAT,need:"find",at:3,how:"Find 3 photographers"},{id:"west",n:"Western hat",part:nt.WEST,need:"roll",at:2,how:"Finish 2 rolls"},{id:"beanie",n:"Holiday beanie",part:nt.BEANIE,need:"spin",at:1,how:"Spin under the Holiday Tree at night in December"}],sr=[{id:"teal",n:"Lake teal",c:[.06,.24,.3]},{id:"blue",n:"Engine blue",c:[.03,.12,.46],need:"train",at:1,how:"Ride the little train"},{id:"green",n:"Spring green",c:[.05,.36,.24],need:"swim",at:1,how:"Swim in Barton Springs"},{id:"gold",n:"Paddle gold",c:[.62,.4,.03],need:"kayak",at:1,how:"Paddle a kayak"},{id:"orange",n:"Sunset orange",c:[.62,.2,.03],need:"bike",at:1,how:"Rent a bike"},{id:"blubon",n:"Bluebonnet",c:[.14,.13,.48],need:"card",at:5,how:"Photograph 5 landmarks"},{id:"grackle",n:"Grackle",c:[.05,.035,.085],need:"find",at:6,how:"Find 6 photographers"},{id:"moon",n:"Moonlight",c:[.62,.63,.66],need:"night",at:1,how:"Find someone after dark"}],ra={id:"dog",n:"A dog",need:"find",at:1,how:"Find your first photographer"},nv=Zi(nt.CAP,nt.SUNHAT,nt.WEST,nt.BEANIE),Wc=class{constructor(t){this.LS=t;let e=n=>{try{return JSON.parse(t.get(n))||{}}catch{return{}}};this.s=e("did"),this.w=Object.assign({hat:"none",shirt:"teal",coat:0,name:0},e("wear")),this.onNew=null}open(t){return!t.need||(this.s[t.need]||0)>=t.at}has(t){return t==="dog"?this.open(ra):[...Kr,...sr].some(e=>e.id===t&&this.open(e))}add(t,e){let n=[ra,...Kr,...sr],s=n.filter(o=>this.open(o));this.s[t]=e??(this.s[t]||0)+1,this.LS.set("did",JSON.stringify(this.s));let r=n.filter(o=>this.open(o)&&!s.includes(o));return r.length&&this.onNew&&this.onNew(r),r}set(t,e){this.w[t]=e,this.LS.set("wear",JSON.stringify(this.w))}coat(){return Math.min(ir.length-1,this.w.coat|0)}dogName(){return ea[this.w.name|0]||ea[0]}wear(t){let e=Kr.find(n=>n.id===this.w.hat);return t&=~nv,e&&e.part&&this.open(e)?t|1<<e.part:t}dress(t){let e=sr.find(n=>n.id===this.w.shirt);t.shirt=(e&&this.open(e)?e:sr[0]).c,t.bits=this.wear(t.bits)}count(){let t=[ra,...Kr.slice(2),...sr.slice(1)];return[t.filter(e=>this.open(e)).length,t.length]}};var oa=()=>window.PHOTO_FRAME!==!1,Xc="Inter,system-ui,sans-serif",q1='"Cormorant Garamond",Georgia,serif';function iv(i,t,e,n){i.lineWidth=n*.13,i.lineJoin="miter",i.beginPath(),i.moveTo(t,e+n*.46),i.lineTo(t+n/2,e+n*.08),i.lineTo(t+n,e+n*.46),i.moveTo(t+n*.13,e+n*.4),i.lineTo(t+n*.13,e+n*.94),i.lineTo(t+n*.87,e+n*.94),i.lineTo(t+n*.87,e+n*.4),i.stroke(),i.fillRect(t+n*.31,e+n*.49,n*.38,n*.1),i.fillRect(t+n*.31,e+n*.67,n*.38,n*.1)}function Jh(i,t,e,n,s="#2a2118",r="#5d4d3a"){let o=n/900,a=4*o;return i.textBaseline="alphabetic",i.fillStyle=s,i.strokeStyle=s,i.textAlign="left",i.font=`600 ${27*o}px ${q1}`,i.fillText("Daniel Brewer, REALTOR\xAE",t+a,e+34*o),i.font=`400 ${17*o}px ${Xc}`,i.fillStyle=r,i.fillText("Keller Williams Realty \xB7 TREC license 667590",t+a,e+60*o),i.textAlign="right",i.fillStyle=s,i.font=`600 ${19*o}px ${Xc}`,i.fillText("brewerhouses.com",t+n-a-50*o,e+33*o),i.font=`400 ${15*o}px ${Xc}`,i.fillStyle=r,i.fillText("Equal Housing Opportunity",t+n-a-50*o,e+59*o),i.fillStyle=i.strokeStyle=s,iv(i,t+n-a-38*o,e+20*o,38*o),i.textAlign="left",74*o}async function jh(i,t,e){try{await document.fonts.load('500 40px "Cormorant Garamond"')}catch{}let n=1200,s=36,r=n-s*2,o=Math.round(r*i.height/i.width),a=oa(),l=document.createElement("canvas");l.width=n,l.height=s+o+70+(a?104:0)+36;let c=l.getContext("2d");c.fillStyle="#f8f2e4",c.fillRect(0,0,n,l.height),c.imageSmoothingQuality="high",c.drawImage(i,s,s,r,o);let h=s+o;return c.fillStyle="#2a2118",c.font=`500 40px ${q1}`,c.textAlign="left",c.fillText(t,s,h+48),h+=70,a&&(c.fillStyle="#cbbd9e",c.fillRect(s,h,r,1.5),Jh(c,s,h+4,r),h+=104),c.fillStyle="#84745d",c.font=`400 13.5px ${Xc}`,c.fillText(e,s,h+14),l}var aa="Terrain: USGS 3DEP \xB7 Map data \xA9 OpenStreetMap contributors, Overture Maps \xB7 Aerial imagery: USGS",Qh="brewerhouses.com/zilker-park-3d/play/",Y1=i=>`Zilker Photo Hunt ${i.label} \xB7 ${i.relaxed?"relaxed":yn(i.total)+" points"}${i.relaxed?"":" \xB7 "+i.pts.map(t=>"\u2605".repeat(ia(t))+"\u2606".repeat(3-ia(t))).join(" ")}`;async function tu(i,t){try{await document.fonts.load('500 90px "Cormorant Garamond"')}catch{}let e=document.createElement("canvas");e.width=1080,e.height=1350;let n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,1350);s.addColorStop(0,"#f2b45a"),s.addColorStop(.55,"#c9642d"),s.addColorStop(1,"#4a2413"),n.fillStyle=s,n.fillRect(0,0,1080,1350);let r='"Cormorant Garamond",Georgia,serif',o="Inter,system-ui,sans-serif";return n.fillStyle="#2a1a0c",n.textAlign="left",n.font=`500 92px ${r}`,n.fillText("Zilker Photo Hunt",62,122),n.font=`500 34px ${o}`,n.fillText(t.label+(oa()?" \xB7 "+Qh:""),66,176),[[56,226,590,-.028],[452,520,574,.03],[70,800,560,-.016]].forEach(([a,l,c,h],d)=>{if(!i[d])return;let u=c*2/3;n.save(),n.translate(a+c/2,l+u/2),n.rotate(h),n.shadowColor="rgba(30,10,0,.45)",n.shadowBlur=34,n.shadowOffsetY=14,n.fillStyle="#f8f2e4",n.fillRect(-c/2-16,-u/2-16,c+32,u+62),n.shadowColor="transparent",n.drawImage(i[d],-c/2,-u/2,c,u),n.restore()}),n.textAlign="right",n.fillStyle="#fbf1dc",n.font=`500 128px ${r}`,n.fillText(t.relaxed?"Relaxed":yn(t.total),1018,1070),n.font=`500 30px ${o}`,[t.relaxed?"":t.rank,t.misses?"":"Right person every time",t.streak>1?`${t.streak} days in a row`:""].filter(Boolean).forEach((a,l)=>n.fillText(a,1018,1132+l*38)),n.textAlign="left",n.fillStyle="#fbf1dc",n.font=`600 30px ${o}`,oa()||n.fillText(Qh,62,1276),oa()?(n.fillStyle="#f8f2e4",n.fillRect(0,1218,1080,132),Jh(n,48,1222,984),n.font=`400 15px ${o}`,n.fillStyle="#84745d",n.fillText(aa,52,1332)):(n.font=`400 21px ${o}`,n.fillStyle="#f0d9b8",n.fillText(aa,62,1316)),e}async function eu(i,t,e="zilker-photo-hunt.jpg"){let n=await new Promise(l=>i.toBlob(l,"image/jpeg",.9)),s="https://"+Qh,r=new File([n],e,{type:"image/jpeg"});if(navigator.canShare&&navigator.canShare({files:[r]}))try{return await navigator.share({files:[r],text:t+`
`+s}),"Shared."}catch(l){if(l.name==="AbortError")return""}let o=document.createElement("a");return o.href=URL.createObjectURL(n),o.download=e,o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),4e3),await nu(t+`
`+s)?"Picture saved and text copied.":"Picture saved."}async function nu(i){try{return await navigator.clipboard.writeText(i),!0}catch{return!1}}var ct=i=>document.getElementById(i),or=new URLSearchParams(location.search),Kc=or.has("test"),sv=or.has("bench"),De={get(i){try{return localStorage.getItem("zh."+i)}catch{return null}},set(i,t){try{localStorage.setItem("zh."+i,t)}catch{}}},te=new Vc,Oe,rt,ci,Qr=0,su=0,Li=!1,rv="play",As=1,Jr=[],$n=null,Ii=new Dc(De.get("mute")==="1");{let i=/([sc])=(\d+)\.(\d+)/.exec(location.hash);i&&($n={seed:+i[2]%1e9,p:i[1]==="s"?Math.min(+i[3],9999):0})}var ar=(()=>{let i=(n,s)=>{try{return JSON.parse(De.get(n))||s}catch{return s}},t=i("cards",{}),e=new Set(i("spots",[]));return{has:n=>n in t,pic:n=>t[n]||"",count:()=>Ai.filter(n=>n.id in t).length,spots:()=>[...e].filter(n=>n<hs.length).length,spot(n){e.add(n),De.set("spots",JSON.stringify([...e]))},add(n,s){let r=!(n in t),o="";try{o=s.toDataURL("image/jpeg",.62)}catch{}return t[n]=o,De.set("cards",JSON.stringify(t)),r}}})(),lr=W1(),ov=matchMedia("(prefers-reduced-motion:reduce)").matches,Cs=nr(),av=i=>i[0].toUpperCase()+i.slice(1);ct("h1").textContent="Find "+Cs.name;ct("lede").textContent=`${av(Cs.name)} just took the best picture of the day somewhere in Zilker Park. Read the photo, follow the warmer and colder meter, and track ${Cs.short===Cs.name?"them":Cs.short} down.`;var Rs=new Wc(De);ct("tod").innerHTML=ct("todP").innerHTML=Object.entries(Zh).map(([i,t])=>`<option value="${i}">${t}</option>`).join("");{let i=or.get("tod")||De.get("tod");ct("tod").value=ct("todP").value=Zh[i]?i:"auto"}ct("relaxed").checked=De.get("relaxed")==="1";ct("sound").checked=!Ii.muted;ct("qual").value=De.get("q")||"";var Qc=()=>De.get("day."+lr);function Jc(){let i=Qc(),t=+De.get("streak")||0,e=+De.get("last")>=lr-1,n=+De.get("bestp")||0;ct("streak").textContent=[$n&&$n.p?`A friend's score to beat: ${yn($n.p)} (unverified).`:$n?"A friend sent you this roll.":i?`Today's roll is done${+i?`: ${yn(+i)} points`:""}. A new one arrives at midnight in Austin.`:"",t>1&&e?`${t} days in a row.`:"",n&&!$n?`Best roll: ${yn(n)}.`:""].filter(Boolean).join(" "),ct("playT").textContent=$n?"Take the challenge":i?"Play today's roll again":"Play today's roll",ct("albumB").textContent=`Album ${ar.count()}/${Ai.length}`;let[s,r]=Rs.count();ct("closetB").textContent=`Closet ${s}/${r}`,ct("cv").setAttribute("aria-label",`3D view of Zilker Park, ${f1()}`)}function iu(){let i=innerWidth,t=innerHeight,e=Math.min(devicePixelRatio||1,ci.px)*As,n=Math.max(2,Math.round(i*e)),s=Math.max(2,Math.round(t*e));return(Oe.r.domElement.width!==n||Oe.r.domElement.height!==s)&&Oe.r.setSize(n,s,!1),[n,s]}function jc(){let[i,t]=iu(),e=rt.aim;Oe.render(i,t,null,null,{focus:e>.3?rt.focus:0,aperture:1.3*e,vignette:.28+e*.2,grain:.02+e*.02,ca:e*.0025,snap:Kc})}var qc=0,jr=0;function lv(i){if(Jr.push(i),Jr.length<45)return;Jr.sort((n,s)=>n-s);let t=Jr[Jr.length*.6|0];Jr=[];let e=1e3/ci.cap;if(t>e*1.35){if(qc++,As>ci.minPx+.01)As=Math.max(ci.minPx,As-.12);else if(qc>3&&jr<3){jr++,qc=0;let n=Oe.post.q;jr===1&&(Oe.post.q=Object.assign({},n,{ao:!1,shafts:!1})),jr===2&&(Oe.water.plain(),Oe.water.reflect=()=>{},Oe.grass.geometry.instanceCount=ci.grass*.5|0),jr===3&&(Oe.shadow=()=>{qt.uShC.value.w=0})}}else qc=0,t<e*1.06&&As<1&&(As=Math.min(1,As+.04))}function Z1(i){if(su=requestAnimationFrame(Z1),Li)return;let t=i-Qr;t<1e3/ci.cap-4||(Qr=i,t<400&&lv(t),rt.step(Math.min(.05,t/1e3)),jc(),sv&&mv(t))}function cv(i){if(i.mode!=="daily"||Qc())return;let t=+De.get("last")||0,e=t===lr-1?(+De.get("streak")||0)+1:1;De.set("last",lr),De.set("streak",e),De.set("day."+lr,i.o.relaxed?"0":Math.max(1,Math.round(i.total)))}var hv=()=>{ct("title").hidden=ct("site").hidden=!0,te.sheet(null),document.body.classList.add("playing")};function Yc(i){Ii.start(),Gt.mode==="auto"&&Oe.relight("auto"),rt.o.relaxed=ct("relaxed").checked,De.set("relaxed",rt.o.relaxed?"1":"0"),i==="daily"&&Qc()&&(i="replay");let t=i==="challenge"?$n.seed:/^(practice|quick|roam)$/.test(i)?Math.random()*1e9|0:X1(lr);rt.startRoll(i,t),rt.track("photo_hunt_start",{mode:i}),hv(),te.roam(rt,ar.count()),i==="roam"?rt.intro(()=>{rt.roam(rt.pos.x,rt.pos.z,rt.yaw),te.hud(!0),te.say("Explore on your own. Photograph landmarks for your album. Tap the map to jump to one.",6e3)}):i==="quick"?rt.startRound():rt.intro(()=>rt.startRound())}function uv(){let i=rt;if(i.next(),i.state!=="done")return;let t=i.mode==="daily"&&!Qc();cv(i);let e=i.o.relaxed,n=i.roll.length===3;ct("doneH").textContent=e?"Roll complete":yn(i.total);let s=+De.get("streak")||0,r=[];n&&!e&&r.push(sa(i.total)+"."),i.misses===0&&r.push("Nobody photographed by mistake."),i.mode==="challenge"&&!e&&$n.p&&r.push(i.total>$n.p?`You beat ${yn($n.p)}.`:`The score to beat is still ${yn($n.p)}.`),t&&r.push(s>1?`${s} days in a row.`:"Come back tomorrow for a new roll."),ct("doneP").textContent=r.join(" ");let o=n?"bestp":"bestq",a=+De.get(o)||0;ct("doneQ").textContent=e?"":i.total>a?(De.set(o,i.total),a?`Your best yet, up from ${yn(a)}.`:""):`Your best: ${yn(a)}.`,ct("again").textContent=n?"Play another roll":"Another photo",ct("share").hidden=ct("chal").hidden=!n}function dv(){document.body.classList.remove("roam"),te.sheet(null),te.hud(!1),te.aim(!1),document.body.classList.remove("playing"),rt.state="title",Li=!1,rt.scatter(Math.random,null),rt.spot=null,ct("title").hidden=ct("site").hidden=!1,Jc(),ct("play").focus()}function la(i){if(i){if(rt.state!=="play")return;rv=rt.state,Li=!0,Ii.suspend(!0),ct("pauseP").textContent=rt.free_?"Exploring freely. Photograph landmarks to fill your album.":`Photo ${rt.round+1} of ${rt.roll.length}. You're looking for ${Cs.name}: ${Cs.tell.charAt(0).toLowerCase()+Cs.tell.slice(1)}`,ct("quit").textContent=rt.free_?"Back to the title":"End this roll",ct("pDog").hidden=!1,te.sheet("sPause","resume")}else Li=!1,Qr=performance.now(),Ii.suspend(!1),te.sheet(null)}function rr(i){if(i){if(rt.state!=="play")return;Li=!0,te.map(rt)}else Li=!1,Qr=performance.now(),te.sheet(null)}function $1(){rt.state==="play"&&rt.spot&&(Li=!0,te.sheet("sClue","go"))}var fv=i=>i.mode==="daily"||i.mode==="replay"?"#"+lr:i.mode==="challenge"?"challenge":"practice",K1=i=>({label:fv(i),total:i.total,misses:i.misses,relaxed:i.o.relaxed,streak:i.mode==="daily"&&+De.get("streak")||0,rank:sa(i.total),pts:i.rounds.map(t=>t.p.total)});function J1(i){let t={tower:48,pool:46,theater:38,bridge:44,eagle:22,louneff:26,cabin:20,trailbridge:26}[i.id]||17,e=F.h(i.x,i.z)+Math.max(1.2,i.y||0),n=null,s=1e9;for(let r=8;r<84;r+=4)for(let o=0;o<6.28;o+=.39){let a=i.x+Math.cos(o)*r,l=i.z+Math.sin(o)*r;if(!rt.free(a,l,.6))continue;let c=F.gh(a,l)+1.6,h=Math.abs(r-t)+(F.maskAt(a,l,0)>100?-4:0);((i.x-a)*-.978+(i.z-l)*.208)/r>.45&&(h+=16),i.id==="bridge"&&F.waterD(a,l)<-16&&(h+=60);for(let d=3;d<r-4;d+=3){let u=d/r,f=a+(i.x-a)*u,p=l+(i.z-l)*u;F.h(f,p)>c+(e-c)*u&&(h+=9);for(let b of Oe.treeGrid(f,p))Math.hypot(b.x-f,b.z-p)<(b.kind===4?b.r:b.tr+.6)&&(h+=7);for(let b of F.nearBldg||[])r-d>14&&f>b.b[0]-1&&f<b.b[2]+1&&p>b.b[1]-1&&p<b.b[3]+1&&(h+=20)}h<s&&(s=h,n=[a,l])}return n}function pv(){ct("play").onclick=()=>Yc($n?"challenge":"daily"),ct("quick").onclick=()=>Yc("quick"),ct("roam").onclick=()=>Yc("roam"),ct("again").onclick=()=>Yc(rt.roll.length===1?"quick":"practice"),ct("albumB").onclick=()=>te.album(ar),ct("albumX").onclick=()=>{te.sheet(null)},ct("bHint").onclick=()=>rt.hint(),ct("pMap").onclick=()=>{te.sheet(null),rr(!0)},ct("go").onclick=()=>{rt.state==="clue"?rt.go():(Li=!1,Qr=performance.now(),te.sheet(null))},ct("next").onclick=uv,ct("home").onclick=ct("quit").onclick=()=>{Ii.suspend(!1),dv()},ct("bPause").onclick=()=>la(!0),ct("resume").onclick=()=>la(!1),ct("bMap").onclick=()=>rr(!0),ct("mapX").onclick=()=>rr(!1),ct("mapGo").onclick=()=>{let c=te.sel;if(!c)return;let h=J1(c);rr(!1),h&&(rt.roam(h[0],h[1],Math.atan2(-(c.x-h[0]),-(c.z-h[1]))),te.say(c.n+"."))},ct("clue").onclick=$1,ct("lower").onclick=()=>rt.toggleAim(!1),ct("shoot").onclick=()=>rt.action();let i=c=>{Ii.mute(c),De.set("mute",c?"1":"0"),ct("sound").checked=!c,ct("bSound").textContent=c?"Sound: off":"Sound: on"};ct("bSound").onclick=()=>i(!Ii.muted),i(Ii.muted),ct("sound").onchange=c=>i(!c.target.checked);let t=c=>{De.set("tod",c),ct("tod").value=ct("todP").value=c,Oe.relight(c),rt.state==="title"?(rt.scatter(Math.random,null),Jc()):(te.miniOK=0,jc())};ct("tod").onchange=c=>t(c.target.value),ct("todP").onchange=c=>t(c.target.value);let e=null,n=c=>{e=c,te.closet(Rs,Kr,sr,ea,ir,ra,()=>{Rs.dress(rt.me),rt.dog.d.c=ir[Rs.coat()][1],te.dogBtn(rt)})};ct("closetB").onclick=()=>n(null),ct("pDog").onclick=()=>n("sPause"),ct("closetX").onclick=()=>{te.sheet(e,"resume"),Jc()},Rs.onNew=c=>{setTimeout(()=>te.got(c),900),Rs.dress(rt.me)},ct("bDog").onclick=()=>rt.dog.ask(),ct("act").onclick=()=>rt.rides.act(),ct("dive").onclick=()=>{rt.rides.toggleDive(),rt.rides.tick=0},ct("save").onclick=async()=>{let c=rt.rounds[rt.rounds.length-1],h=await eu(await jh(rt.shots[rt.shots.length-1],c.n,aa),"Zilker Photo Hunt","zilker-photo.jpg");h&&te.say(h.replace(" and text copied",""))},ct("qual").onchange=c=>{De.set("q",c.target.value),location.reload()},ct("share").onclick=async()=>{let c=K1(rt),h=await tu(rt.shots,c),d=await eu(h,Y1(c));d&&te.say(d),rt.track("photo_hunt_share",{})},ct("chal").onclick=async()=>{let c=location.origin+location.pathname+`#s=${rt.seed}.${Math.round(rt.total)}`;te.say(await nu(c)?"Challenge link copied.":c,5e3)},addEventListener("keydown",c=>{if(c.metaKey||c.ctrlKey||c.altKey)return;let h=c.key.toLowerCase(),d=/INPUT|SELECT/.test(c.target.tagName);if(h==="escape"){te.open==="sPause"?la(!1):te.open==="sMap"?rr(!1):te.open==="sAlbum"?ct("albumX").click():te.open==="sCloset"?ct("closetX").click():te.open==="sClue"&&rt.state==="play"?ct("go").click():rt&&rt.state==="play"&&(rt.aiming?rt.toggleAim(!1):la(!0));return}if(h==="m"&&te.open==="sMap")return rr(!1);if(!(!rt||rt.state!=="play"||te.open||d)){if(h===" "||h==="enter"){if(h==="enter"&&c.target.tagName==="BUTTON")return;c.preventDefault(),c.repeat||rt.action();return}if(h==="m")return rr(!0);if(h==="p")return $1();if(h==="h")return rt.hint();if(h==="g")return rt.dog.ask();if(h==="f")return c.repeat?0:rt.rides.act();if(h==="c"&&rt.rides.on==="swim"){rt.rides.toggleDive(),rt.rides.tick=0;return}if(h==="x"&&rt.aiming)return rt.toggleAim(!1);/^arrow/.test(h)&&c.preventDefault(),rt.keys.add(h)}}),addEventListener("keyup",c=>{if(!rt)return;let h=c.key.toLowerCase();rt.keys.delete(h),h===" "&&c.target.tagName==="BUTTON"&&!te.open&&c.preventDefault()}),addEventListener("blur",()=>{rt&&(rt.keys.clear(),rt.stick.x=rt.stick.y=0)}),document.addEventListener("visibilitychange",()=>{document.hidden&&rt&&!Kc?rt.state==="play"&&!te.open?la(!0):Ii.suspend(!0):Li||Ii.suspend(!1)});let s=ct("stage"),r=new Map,o=null,a=null;s.addEventListener("pointerdown",c=>{if(!(!rt||rt.state!=="play"||te.open||c.target.closest("button"))){if(c.pointerType==="touch"&&o===null&&c.clientX<innerWidth*.45&&!rt.aiming){o=c.pointerId,a=[c.clientX,c.clientY];let h=ct("stickB");h.hidden=!1,h.style.left=a[0]+"px",h.style.top=a[1]+"px",h.firstChild.style.transform=""}else r.set(c.pointerId,[c.clientX,c.clientY]);try{s.setPointerCapture(c.pointerId)}catch{}}}),s.addEventListener("pointermove",c=>{if(c.pointerId===o){let u=(c.clientX-a[0])/52,f=(c.clientY-a[1])/52,p=Math.hypot(u,f);rt.stick.fast=p>1.5,ct("stickB").classList.toggle("fast",rt.stick.fast),p>1&&(u/=p,f/=p),rt.stick.x=Math.abs(u)<.08?0:u,rt.stick.y=Math.abs(f)<.08?0:f,ct("stickB").firstChild.style.transform=`translate(${u*40}px,${f*40}px)`;return}let h=r.get(c.pointerId);if(!h)return;let d=(c.pointerType==="touch"?.0062:.0042)*(1-.62*rt.aim);rt.look.x-=(c.clientX-h[0])*d,rt.look.y-=(c.clientY-h[1])*d*.8,h[0]=c.clientX,h[1]=c.clientY});let l=c=>{c.pointerId===o&&(o=null,rt.stick.x=rt.stick.y=0,ct("stickB").hidden=!0),r.delete(c.pointerId)};s.addEventListener("pointerup",l),s.addEventListener("pointercancel",l),addEventListener("contextmenu",c=>{c.target.closest("#stage")&&c.preventDefault()}),ct("cv").addEventListener("webglcontextlost",c=>{c.preventDefault(),cancelAnimationFrame(su),ct("noH").textContent="The graphics stopped",ct("noP").textContent="Your device paused the 3D view. Reload the page to pick up where the day left off.",te.sheet("sNo")})}var $c=0,Zc=[];function mv(i){rt.state!=="bench"&&(rt.state="bench",ct("title").hidden=ct("site").hidden=!0),$c+=i/1e3,$c>2&&Zc.push(i);let t=$c*.05,e=Oe.cam;if(e.position.set(180+Math.cos(t*6)*260,0,-20+Math.sin(t*6)*130),e.position.y=F.h(e.position.x,e.position.z)+3,e.rotation.set(-.03,-t*6-1.4,0,"YXZ"),e.fov=60,Zc.length%30===0&&Zc.length){let n=[...Zc].sort((r,o)=>r-o),s=n.reduce((r,o)=>r+o)/n.length;te.say(`${(1e3/s).toFixed(1)} fps average \xB7 slowest 5%: ${n[n.length*.95|0].toFixed(0)} ms \xB7 detail ${ci.name}, resolution ${As.toFixed(2)}, cuts ${jr} \xB7 ${Oe.stats.calls} calls, ${(Oe.stats.tris/1e3).toFixed(0)}k triangles \xB7 ${$c.toFixed(0)} s`,9e3)}}(async()=>{ci=T1(or.get("q")||De.get("q")),or.get("res")&&(ci=Object.assign({},ci,{px:+or.get("res"),minPx:+or.get("res")}));let i=document.createElement("canvas").getContext("webgl2");if(!i){ct("play").hidden=ct("quick").hidden=ct("roam").hidden=!0,te.sheet("sNo");return}{let t=i.getExtension("WEBGL_lose_context");t&&t.loseContext()}Oe=new Lc(ct("cv"),ci),Gt.mode=ct("tod").value,await Oe.load(window.CLOUDS,(t,e)=>{ct("bar").style.width=t*100+"%",ct("playT").textContent=e}),te.initMaps({have:ar.has,select:t=>{te.sel=t,ct("mapGo").hidden=!(rt.free_&&t&&J1(t)),t&&(ct("mapT").textContent=t.soft?t.n:t.n+(t.card?ar.has(t.id)?": in your album":": not photographed yet":""),ct("mapGo").textContent="Go here")}},ci.name==="low"),rt=new Hc(Oe,te,Ii,{relaxed:!1,calm:ov,album:ar,prog:Rs,touch:matchMedia("(pointer:coarse)").matches}),te.game=rt,pv(),iu(),rt.step(.016),Oe.post.exposure=.7,Kc||jc(),ct("poster").classList.add("off"),ct("play").disabled=ct("quick").disabled=ct("roam").disabled=!1,Jc(),ct("bar").style.width="0",Kc?window.T={engine:Oe,game:rt,ui:te,world:F,F:K,DAY:Gt,treeUp:Ei,prog:Rs,shareCard:tu,print:jh,result:K1,CREDITS:aa,U:qt,VISTAS:Gc,SPOTS:hs,PLACES:Ts,TIERS:er,album:ar,step(t,e=.05){for(let n=0;n<t;n++)Li||rt.step(e);return rt.state},draw:jc,view(t,e,n,s,r,o,a){let l=Oe.cam;l.position.set(t,F.h(t,n)+e,n),l.rotation.set(r,s,0,"YXZ"),l.fov=o||58,Oe.people.sync(l);let[c,h]=iu();return Oe.render(c,h,null,null,Object.assign({snap:!0,force:!0},a)),JSON.stringify(Oe.stats)},get paused(){return Li}}:(Qr=performance.now(),su=requestAnimationFrame(Z1)),window.READY=1})().catch(i=>{console.error(i&&i.stack||i),ct("noH").textContent="The park didn't load",ct("noP").textContent="Something went wrong while building the scene. Reloading usually fixes it.",te.sheet("sNo"),window.READY=2});})();
