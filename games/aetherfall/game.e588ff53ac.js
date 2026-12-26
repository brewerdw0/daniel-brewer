(()=>{const mi=(()=>{const Ms=it=>!!(window.matchMedia&&matchMedia(it).matches),Rn=/[?&]phone=([01])/.exec(location.search),Ss=Rn?Rn[1]==="1":Ms("(pointer: coarse)")&&Ms("(hover: none)")&&(navigator.maxTouchPoints||0)>0,Ci={phone:Ss,on:!1,start(){},mode(){},tick(){}};if(!Ss)return Ci;const Cn=document.documentElement;Cn.classList.add("phone");const jr=document.querySelector("meta[name=viewport]");jr&&(jr.content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover");const $i=document.createElement("style");$i.textContent=`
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
@media (prefers-reduced-motion:reduce){#tcT i{animation:none;transform:rotate(-90deg)}}`,document.head.appendChild($i);const Kt=Array.from({length:17},()=>({pressed:!1,touched:!1,value:0})),Lt={id:"Touch controls",index:0,connected:!1,mapping:"standard",timestamp:0,buttons:Kt,axes:[0,0,0,0],vibrationActuator:null};navigator.vibrate&&(Lt.vibrationActuator={type:"dual-rumble",playEffect:(it,ht)=>{try{navigator.vibrate(Math.min(120,(ht&&ht.duration||0)*Math.max(ht.strongMagnitude||0,ht.weakMagnitude||0)))}catch{}return Promise.resolve("complete")},reset:()=>Promise.resolve("complete")});const br=navigator.getGamepads?navigator.getGamepads.bind(navigator):()=>[],Ar=()=>{let it=[];try{it=Array.from(br()||[])}catch{}if(Lt.connected){let ht=0;for(;it[ht]&&ht<3;)ht++;Lt.index!==ht&&!it[Lt.index]&&(ht=Lt.index),Lt.index=ht,it[ht]=Lt}return it};try{Object.defineProperty(navigator,"getGamepads",{configurable:!0,value:Ar})}catch{navigator.getGamepads=Ar}const zi=(it,ht)=>{Kt[it].value=ht,Kt[it].pressed=ht>.5,Kt[it].touched=ht>0,Lt.timestamp=performance.now()},Pn=[];for(const it of["AudioContext","webkitAudioContext"]){const ht=window[it];ht&&(window[it]=class extends ht{constructor(...ar){super(...ar),Pn.push(this)}})}let Ln=!0;const Vo=()=>{for(const it of Pn)it.state!=="running"&&it.state!=="closed"&&it.resume().catch(()=>{});if(Ln){Ln=!1;try{const it=Cn.requestFullscreen&&Cn.requestFullscreen({navigationUI:"hide"});it&&it.then&&it.then(()=>screen.orientation.lock("landscape")).catch(()=>{})}catch{}}};addEventListener("touchend",Vo,{capture:!0,passive:!0});for(const it of["gesturestart","dblclick","contextmenu"])document.addEventListener(it,ht=>ht.preventDefault(),{passive:!1});let Qt=null,mr,ki,Ba,Yr,Rr=null,Cr=null,ha=0,ua=0,za=0,ka=0,ys="";const Pr=(it,ht)=>{const ar=document.createElement("div");return it&&(ar.id=it),ht&&(ar.className=ht),ar},Lr=46,Dn=()=>{ki.style.left="calc(env(safe-area-inset-left,0px) + 108px)",ki.style.top="calc(100% - 104px)",Ba.style.transform="",ki.classList.remove("held")},Ga=()=>{Rr=Cr=null,Lt.axes[0]=Lt.axes[1]=0;for(let it=0;it<17;it++)zi(it,0);if(mr){for(const it of mr.querySelectorAll(".held"))it.classList.remove("held");Dn()}Qt&&Qt.auto!=null&&Ci.on&&zi(Qt.auto,1)},Ts=()=>{zi(16,1),setTimeout(()=>zi(16,0),160)};return Ci.start=it=>{Qt=it,mr=Pr("tc");const ht=Pr("tcS");if(ki=Pr("tcB"),Ba=Pr("tcK"),ki.appendChild(Ba),Qt.look){const st=Pr("tcL");mr.appendChild(st),st.addEventListener("pointerdown",Ut=>{if(Ut.preventDefault(),Cr===null){Cr=Ut.pointerId,za=Ut.clientX,ka=Ut.clientY;try{st.setPointerCapture(Cr)}catch{}}});const bt=Ut=>{Ut.pointerId===Cr&&(Cr=null)};st.addEventListener("pointerup",bt),st.addEventListener("pointercancel",bt),st.addEventListener("pointermove",Ut=>{Ut.pointerId===Cr&&(Qt.look(Ut.clientX-za,Ut.clientY-ka),za=Ut.clientX,ka=Ut.clientY)})}mr.append(ht,ki);const ar=st=>{let bt=st.clientX-ha,Ut=st.clientY-ua;const hi=Math.hypot(bt,Ut);hi>Lr&&(ha+=bt*(1-Lr/hi),ua+=Ut*(1-Lr/hi),ki.style.left=ha+"px",ki.style.top=ua+"px",bt*=Lr/hi,Ut*=Lr/hi),Ba.style.transform="translate("+bt+"px,"+Ut+"px)",Lt.axes[0]=bt/Lr,Lt.axes[1]=Ut/Lr,Lt.timestamp=performance.now()};ht.addEventListener("pointerdown",st=>{if(st.preventDefault(),Rr===null){Rr=st.pointerId;try{ht.setPointerCapture(Rr)}catch{}ha=st.clientX,ua=st.clientY,ki.style.left=ha+"px",ki.style.top=ua+"px",ki.classList.add("held"),ar(st)}}),ht.addEventListener("pointermove",st=>{st.pointerId===Rr&&ar(st)});const Ha=st=>{st.pointerId===Rr&&(Rr=null,Lt.axes[0]=Lt.axes[1]=0,Dn())};ht.addEventListener("pointerup",Ha),ht.addEventListener("pointercancel",Ha);for(const st of Qt.buttons){const bt=Pr(null,"b"+(st.big?" big":"")),Ut=st.size||62;bt.setAttribute("role","button"),bt.setAttribute("aria-label",st.name||st.t),st.t==="II"?bt.innerHTML='<svg viewBox="0 0 20 20"><path d="M4 2h4v16H4zM12 2h4v16h-4z"/></svg>':bt.textContent=st.t,bt.dataset.b=st.b,bt.style.cssText="width:"+Ut+"px;height:"+Ut+"px;right:calc(env(safe-area-inset-right,0px) + "+(st.x-Ut/2)+"px);"+(st.y<0?"top:calc(env(safe-area-inset-top,0px) + "+(-st.y-Ut/2)+"px)":"bottom:calc(env(safe-area-inset-bottom,0px)*.5 + "+(st.y-Ut/2)+"px)");let hi=null,da=0,pa=0;bt.addEventListener("pointerdown",Pi=>{if(Pi.preventDefault(),Pi.stopPropagation(),hi===null){hi=Pi.pointerId,da=Pi.clientX,pa=Pi.clientY;try{bt.setPointerCapture(hi)}catch{}bt.classList.add("held"),zi(st.b,1),Qt.auto!=null&&st.off&&zi(Qt.auto,0)}}),bt.addEventListener("pointermove",Pi=>{Pi.pointerId===hi&&(Qt.look&&st.aim&&Qt.look(Pi.clientX-da,Pi.clientY-pa),da=Pi.clientX,pa=Pi.clientY)});const Nn=Pi=>{Pi.pointerId===hi&&(hi=null,bt.classList.remove("held"),setTimeout(()=>{hi===null&&zi(st.b,0)},40),Qt.auto!=null&&st.off&&Ci.on&&zi(Qt.auto,1))};bt.addEventListener("pointerup",Nn),bt.addEventListener("pointercancel",Nn),mr.appendChild(bt)}Yr=Pr("tcT"),Yr.innerHTML="<i></i><div>Turn your phone sideways to play</div>";const qr=document.createElement("button");qr.type="button",qr.textContent="Play upright anyway",qr.onclick=()=>{Yr.classList.remove("want")},Yr.appendChild(qr),Yr.classList.add("want"),document.body.append(mr,Yr),Dn(),addEventListener("blur",Ga),document.addEventListener("visibilitychange",Ga),addEventListener("resize",Ga)},Ci.connect=()=>{if(Lt.connected)return;Lt.connected=!0,Ar();const it=new Event("gamepadconnected");it.gamepad=Lt,dispatchEvent(it)},Ci.mode=it=>{if(it===ys)return;ys=it;const ht=it==="play";Ci.on=ht,mr.classList.toggle("on",ht),ht&&(Ci.connect(),Ts()),Ga(),ht&&Ts()},Ci})();(()=>{var Ms=0,Rn=1,Ss=2,Ci=1,Cn=2,jr=3,$i=0,Kt=1,Lt=2,br=0,Ar=1,zi=2,Pn=3,Ln=4,Vo=5,Qt=100,mr=101,ki=102,Ba=103,Yr=104,Rr=200,Cr=201,ha=202,ua=203,za=204,ka=205,ys=206,Pr=207,Lr=208,Dn=209,Ga=210,Ts=211,it=212,ht=213,ar=214,Ha=0,qr=1,st=2,bt=3,Ut=4,hi=5,da=6,pa=7,Nn=0,Pi=1,hh=2,Dr=0,Wo=1,Xo=2,jo=3,Es=4,Yo=5,qo=6,Ko=7,uh=300,Kr=301,fa=302,ws=303,bs=304,Va=1e3,Nr=1001,Zo=1002,Wt=1003,Jo=1004,dh=1005,Si=1006,Zp=1007,Zr=1008,Gi=1009,ph=1010,fh=1011,Un=1012,$o=1013,nr=1014,Hi=1015,gi=1016,Qo=1017,el=1018,Wa=1020,mh=35902,gh=35899,vh=1021,_h=1022,sr=1023,Ur=1026,Ir=1027,As=1028,tl=1029,ma=1030,il=1031,rl=1033,Rs=33776,Cs=33777,Ps=33778,Ls=33779,al=35840,nl=35841,sl=35842,ol=35843,ll=36196,cl=37492,hl=37496,ul=37488,dl=37489,Ds=37490,pl=37491,fl=37808,ml=37809,gl=37810,vl=37811,_l=37812,xl=37813,Ml=37814,Sl=37815,yl=37816,Tl=37817,El=37818,wl=37819,bl=37820,Al=37821,Rl=36492,Cl=36494,Pl=36495,Ll=36283,Dl=36284,Ns=36285,Nl=36286,Us=2300,Ul=2301,Il=2302,xh=2303,Mh=2400,Sh=2401,yh=2402,Jp=3200,Ol=0,$p=1,Jr="",Vi="srgb",Is="srgb-linear",Os="linear",At="srgb",Fl=7680,Qp=519,ef=512,tf=513,rf=514,Th=515,af=516,nf=517,Eh=518,wh=519,sf=35044,bh="300 es",or=2e3,In=2001;function of(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var lf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(lf.Float16Array=Float16Array);function cf(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Fs(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function hf(){let e=Fs("canvas");return e.style.display="block",e}var Ah={},Xa=null;function Rh(...e){let t="THREE."+e.shift();Xa&&Xa("log",t,...e)}function Ch(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function et(...e){e=Ch(e);let t="THREE."+e.shift();if(Xa)Xa("warn",t,...e);else{let i=e[0];i&&i.isStackTrace}}function tt(...e){e=Ch(e);let t="THREE."+e.shift();if(Xa)Xa("error",t,...e);else{let i=e[0];i&&i.isStackTrace}}function Qi(...e){let t=e.join(" ");t in Ah||(Ah[t]=!0,et(...e))}function uf(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}var df={[Ha]:Ha,[st]:da,[Ut]:Ut,[bt]:hi,[qr]:qr,[da]:st,[pa]:pa,[hi]:bt},ga=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},yi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ph=1234567,On=Math.PI/180,Fn=180/Math.PI;function ja(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(yi[e&255]+yi[e>>8&255]+yi[e>>16&255]+yi[e>>24&255]+"-"+yi[t&255]+yi[t>>8&255]+"-"+yi[t>>16&15|64]+yi[t>>24&255]+"-"+yi[i&63|128]+yi[i>>8&255]+"-"+yi[i>>16&255]+yi[i>>24&255]+yi[r&255]+yi[r>>8&255]+yi[r>>16&255]+yi[r>>24&255]).toLowerCase()}function dt(e,t,i){return Math.max(t,Math.min(i,e))}function Bl(e,t){return(e%t+t)%t}function pf(e,t,i,r,a){return r+(e-t)*(a-r)/(i-t)}function ff(e,t,i){return e!==t?(i-e)/(t-e):0}function Bn(e,t,i){return(1-i)*e+i*t}function mf(e,t,i,r){return Bn(e,t,1-Math.exp(-i*r))}function gf(e,t=1){return t-Math.abs(Bl(e,t*2)-t)}function vf(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function _f(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function xf(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Mf(e,t){return e+Math.random()*(t-e)}function Sf(e){return e*(.5-Math.random())}function yf(e){e!==void 0&&(Ph=e);let t=Ph+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Tf(e){return e*On}function Ef(e){return e*Fn}function wf(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function bf(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function Bs(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Af(e,t,i,r,a){let n=Math.cos,o=Math.sin,c=n(i/2),h=o(i/2),d=n((t+r)/2),p=o((t+r)/2),g=n((t-r)/2),m=o((t-r)/2),x=n((r-t)/2),S=o((r-t)/2);switch(a){case"XYX":e.set(c*p,h*g,h*m,c*d);break;case"YZY":e.set(h*m,c*p,h*g,c*d);break;case"ZXZ":e.set(h*g,h*m,c*p,c*d);break;case"XZX":e.set(c*p,h*S,h*x,c*d);break;case"YXY":e.set(h*x,c*p,h*S,c*d);break;case"ZYZ":e.set(h*S,h*x,c*p,c*d);break;default:et("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function zl(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lh(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=zl(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function Dh(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=zl(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}var Rf={DEG2RAD:On,RAD2DEG:Fn,generateUUID:ja,clamp:dt,euclideanModulo:Bl,mapLinear:pf,inverseLerp:ff,lerp:Bn,damp:mf,pingpong:gf,smoothstep:vf,smootherstep:_f,randInt:xf,randFloat:Mf,randFloatSpread:Sf,seededRandom:yf,degToRad:Tf,radToDeg:Ef,isPowerOfTwo:wf,ceilPowerOfTwo:bf,floorPowerOfTwo:Bs,setQuaternionFromProperEuler:Af,normalize:Dh,denormalize:Lh},Nh=class{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=dt(this.x,t.x,i.x),this.y=dt(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=dt(this.x,t,i),this.y=dt(this.y,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(dt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(dt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-t.x,o=this.y-t.y;return this.x=n*r-o*a+t.x,this.y=n*a+o*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nh.prototype.isVector2=!0;var Je=Nh,$r=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,o){let c=i[r+0],h=i[r+1],d=i[r+2],p=i[r+3],g=a[n+0],m=a[n+1],x=a[n+2],S=a[n+3];if(p!==S||c!==g||h!==m||d!==x){let E=c*g+h*m+d*x+p*S;E<0&&(g=-g,m=-m,x=-x,S=-S,E=-E);let M=1-o;if(E<.9995){let v=Math.acos(E),b=Math.sin(v);M=Math.sin(M*v)/b,o=Math.sin(o*v)/b,c=c*M+g*o,h=h*M+m*o,d=d*M+x*o,p=p*M+S*o}else{c=c*M+g*o,h=h*M+m*o,d=d*M+x*o,p=p*M+S*o;let v=1/Math.sqrt(c*c+h*h+d*d+p*p);c*=v,h*=v,d*=v,p*=v}}e[t]=c,e[t+1]=h,e[t+2]=d,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,r,a,n){let o=i[r],c=i[r+1],h=i[r+2],d=i[r+3],p=a[n],g=a[n+1],m=a[n+2],x=a[n+3];return e[t]=o*x+d*p+c*m-h*g,e[t+1]=c*x+d*g+h*p-o*m,e[t+2]=h*x+d*m+o*g-c*p,e[t+3]=d*x-o*p-c*g-h*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,o=Math.cos,c=Math.sin,h=o(i/2),d=o(r/2),p=o(a/2),g=c(i/2),m=c(r/2),x=c(a/2);switch(n){case"XYZ":this._x=g*d*p+h*m*x,this._y=h*m*p-g*d*x,this._z=h*d*x+g*m*p,this._w=h*d*p-g*m*x;break;case"YXZ":this._x=g*d*p+h*m*x,this._y=h*m*p-g*d*x,this._z=h*d*x-g*m*p,this._w=h*d*p+g*m*x;break;case"ZXY":this._x=g*d*p-h*m*x,this._y=h*m*p+g*d*x,this._z=h*d*x+g*m*p,this._w=h*d*p-g*m*x;break;case"ZYX":this._x=g*d*p-h*m*x,this._y=h*m*p+g*d*x,this._z=h*d*x-g*m*p,this._w=h*d*p+g*m*x;break;case"YZX":this._x=g*d*p+h*m*x,this._y=h*m*p+g*d*x,this._z=h*d*x-g*m*p,this._w=h*d*p-g*m*x;break;case"XZY":this._x=g*d*p-h*m*x,this._y=h*m*p-g*d*x,this._z=h*d*x+g*m*p,this._w=h*d*p+g*m*x;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],o=t[5],c=t[9],h=t[2],d=t[6],p=t[10],g=i+o+p;if(g>0){let m=.5/Math.sqrt(g+1);this._w=.25/m,this._x=(d-c)*m,this._y=(a-h)*m,this._z=(n-r)*m}else if(i>o&&i>p){let m=2*Math.sqrt(1+i-o-p);this._w=(d-c)/m,this._x=.25*m,this._y=(r+n)/m,this._z=(a+h)/m}else if(o>p){let m=2*Math.sqrt(1+o-i-p);this._w=(a-h)/m,this._x=(r+n)/m,this._y=.25*m,this._z=(c+d)/m}else{let m=2*Math.sqrt(1+p-i-o);this._w=(n-r)/m,this._x=(a+h)/m,this._y=(c+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,o=t._x,c=t._y,h=t._z,d=t._w;return this._x=i*d+n*o+r*h-a*c,this._y=r*d+n*c+a*o-i*h,this._z=a*d+n*h+i*c-r*o,this._w=n*d-i*o-r*c-a*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,a=-a,n=-n,o=-o);let c=1-t;if(o<.9995){let h=Math.acos(o),d=Math.sin(h);c=Math.sin(c*h)/d,t=Math.sin(t*h)/d,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+a*t,this._w=this._w*c+n*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+a*t,this._w=this._w*c+n*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Uh=class{constructor(t=0,i=0,r=0){this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Ih.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Ih.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=t.elements,o=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*o,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*o,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*o,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,n=t.x,o=t.y,c=t.z,h=t.w,d=2*(o*a-c*r),p=2*(c*i-n*a),g=2*(n*r-o*i);return this.x=i+h*d+o*g-c*p,this.y=r+h*p+c*d-n*g,this.z=a+h*g+n*p-o*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=dt(this.x,t.x,i.x),this.y=dt(this.y,t.y,i.y),this.z=dt(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=dt(this.x,t,i),this.y=dt(this.y,t,i),this.z=dt(this.z,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(dt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,n=t.z,o=i.x,c=i.y,h=i.z;return this.x=a*h-n*c,this.y=n*o-r*h,this.z=r*c-a*o,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return kl.copy(this).projectOnVector(t),this.sub(kl)}reflect(t){return this.sub(kl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(dt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Uh.prototype.isVector3=!0;var q=Uh,kl=new q,Ih=new $r,Oh=class{constructor(t,i,r,a,n,o,c,h,d){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,o,c,h,d)}set(t,i,r,a,n,o,c,h,d){let p=this.elements;return p[0]=t,p[1]=a,p[2]=c,p[3]=i,p[4]=n,p[5]=h,p[6]=r,p[7]=o,p[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,o=r[0],c=r[3],h=r[6],d=r[1],p=r[4],g=r[7],m=r[2],x=r[5],S=r[8],E=a[0],M=a[3],v=a[6],b=a[1],U=a[4],A=a[7],D=a[2],P=a[5],f=a[8];return n[0]=o*E+c*b+h*D,n[3]=o*M+c*U+h*P,n[6]=o*v+c*A+h*f,n[1]=d*E+p*b+g*D,n[4]=d*M+p*U+g*P,n[7]=d*v+p*A+g*f,n[2]=m*E+x*b+S*D,n[5]=m*M+x*U+S*P,n[8]=m*v+x*A+S*f,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],o=t[4],c=t[5],h=t[6],d=t[7],p=t[8];return i*o*p-i*c*d-r*n*p+r*c*h+a*n*d-a*o*h}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],o=t[4],c=t[5],h=t[6],d=t[7],p=t[8],g=p*o-c*d,m=c*h-p*n,x=d*n-o*h,S=i*g+r*m+a*x;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/S;return t[0]=g*E,t[1]=(a*d-p*r)*E,t[2]=(c*r-a*o)*E,t[3]=m*E,t[4]=(p*i-a*h)*E,t[5]=(a*n-c*i)*E,t[6]=x*E,t[7]=(r*h-d*i)*E,t[8]=(o*i-r*n)*E,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,n,o,c){let h=Math.cos(n),d=Math.sin(n);return this.set(r*h,r*d,-r*(h*o+d*c)+o+t,-a*d,a*h,-a*(-d*o+h*c)+c+i,0,0,1),this}scale(t,i){return Qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gl.makeScale(t,i)),this}rotate(t){return Qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gl.makeRotation(-t)),this}translate(t,i){return Qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gl.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Oh.prototype.isMatrix3=!0;var rt=Oh,Gl=new rt,Fh=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bh=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cf(){let e={enabled:!0,workingColorSpace:Is,spaces:{},convert:function(a,n,o){return this.enabled===!1||n===o||!n||!o||(this.spaces[n].transfer===At&&(a.r=Or(a.r),a.g=Or(a.g),a.b=Or(a.b)),this.spaces[n].primaries!==this.spaces[o].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===At&&(a.r=Ya(a.r),a.g=Ya(a.g),a.b=Ya(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Jr?Os:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,o){return a.copy(this.spaces[o].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Is]:{primaries:t,whitePoint:r,transfer:Os,toXYZ:Fh,fromXYZ:Bh,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Vi},outputColorSpaceConfig:{drawingBufferColorSpace:Vi}},[Vi]:{primaries:t,whitePoint:r,transfer:At,toXYZ:Fh,fromXYZ:Bh,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Vi}}}),e}var vt=Cf();function Or(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Ya(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var qa,Pf=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{qa===void 0&&(qa=Fs("canvas")),qa.width=e.width,qa.height=e.height;let r=qa.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=qa}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=Or(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Or(t[i]/255)*255):t[i]=Or(t[i]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lf=0,Hl=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=ja(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,o=r.length;n<o;n++)r[n].isDataTexture?a.push(Vl(r[n].image)):a.push(Vl(r[n]))}else a=Vl(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Vl(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Pf.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var Df=0,Wl=new q,er=class Ho extends ga{constructor(t=Ho.DEFAULT_IMAGE,i=Ho.DEFAULT_MAPPING,r=Nr,a=Nr,n=Si,o=Zr,c=sr,h=Gi,d=Ho.DEFAULT_ANISOTROPY,p=Jr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=ja(),this.name="",this.source=new Hl(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=o,this.anisotropy=d,this.format=c,this.internalFormat=null,this.type=h,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wl).x}get height(){return this.source.getSize(Wl).y}get depth(){return this.source.getSize(Wl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){et(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){et(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Va:t.x=t.x-Math.floor(t.x);break;case Nr:t.x=t.x<0?0:1;break;case Zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Va:t.y=t.y-Math.floor(t.y);break;case Nr:t.y=t.y<0?0:1;break;case Zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};er.DEFAULT_IMAGE=null,er.DEFAULT_MAPPING=uh,er.DEFAULT_ANISOTROPY=1;var zh=class{constructor(t=0,i=0,r=0,a=1){this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=this.w,o=t.elements;return this.x=o[0]*i+o[4]*r+o[8]*a+o[12]*n,this.y=o[1]*i+o[5]*r+o[9]*a+o[13]*n,this.z=o[2]*i+o[6]*r+o[10]*a+o[14]*n,this.w=o[3]*i+o[7]*r+o[11]*a+o[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let i=dt(t.w,-1,1);this.w=2*Math.acos(i);let r=Math.sqrt(1-i*i);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/r,this.y=t.y/r,this.z=t.z/r),this}setAxisAngleFromRotationMatrix(t){let i,r,a,n,o=t.elements,c=o[0],h=o[4],d=o[8],p=o[1],g=o[5],m=o[9],x=o[2],S=o[6],E=o[10];if(Math.abs(h-p)<.01&&Math.abs(d-x)<.01&&Math.abs(m-S)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+x)<.1&&Math.abs(m+S)<.1&&Math.abs(c+g+E-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let v=(c+1)/2,b=(g+1)/2,U=(E+1)/2,A=(h+p)/4,D=(d+x)/4,P=(m+S)/4;return v>b&&v>U?v<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(v),a=A/r,n=D/r):b>U?b<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(b),r=A/a,n=P/a):U<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(U),r=D/n,a=P/n),this.set(r,a,n,i),this}let M=Math.sqrt((S-m)*(S-m)+(d-x)*(d-x)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(S-m)/M,this.y=(d-x)/M,this.z=(p-h)/M,this.w=Math.acos((c+g+E-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=dt(this.x,t.x,i.x),this.y=dt(this.y,t.y,i.y),this.z=dt(this.z,t.z,i.z),this.w=dt(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=dt(this.x,t,i),this.y=dt(this.y,t,i),this.z=dt(this.z,t,i),this.w=dt(this.w,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(dt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};zh.prototype.isVector4=!0;var Ot=zh,Nf=class extends ga{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new er({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Si,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,n=this.textures.length;a<n;a++){let o=this.textures[a],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Hl(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vi=class extends Nf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},kh=class extends er{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Uf=class extends er{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Gh=class Lp{constructor(t,i,r,a,n,o,c,h,d,p,g,m,x,S,E,M){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,o,c,h,d,p,g,m,x,S,E,M)}set(t,i,r,a,n,o,c,h,d,p,g,m,x,S,E,M){let v=this.elements;return v[0]=t,v[4]=i,v[8]=r,v[12]=a,v[1]=n,v[5]=o,v[9]=c,v[13]=h,v[2]=d,v[6]=p,v[10]=g,v[14]=m,v[3]=x,v[7]=S,v[11]=E,v[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Lp().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/Ka.setFromMatrixColumn(t,0).length(),n=1/Ka.setFromMatrixColumn(t,1).length(),o=1/Ka.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*o,i[9]=r[9]*o,i[10]=r[10]*o,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,o=Math.cos(r),c=Math.sin(r),h=Math.cos(a),d=Math.sin(a),p=Math.cos(n),g=Math.sin(n);if(t.order==="XYZ"){let m=o*p,x=o*g,S=c*p,E=c*g;i[0]=h*p,i[4]=-h*g,i[8]=d,i[1]=x+S*d,i[5]=m-E*d,i[9]=-c*h,i[2]=E-m*d,i[6]=S+x*d,i[10]=o*h}else if(t.order==="YXZ"){let m=h*p,x=h*g,S=d*p,E=d*g;i[0]=m+E*c,i[4]=S*c-x,i[8]=o*d,i[1]=o*g,i[5]=o*p,i[9]=-c,i[2]=x*c-S,i[6]=E+m*c,i[10]=o*h}else if(t.order==="ZXY"){let m=h*p,x=h*g,S=d*p,E=d*g;i[0]=m-E*c,i[4]=-o*g,i[8]=S+x*c,i[1]=x+S*c,i[5]=o*p,i[9]=E-m*c,i[2]=-o*d,i[6]=c,i[10]=o*h}else if(t.order==="ZYX"){let m=o*p,x=o*g,S=c*p,E=c*g;i[0]=h*p,i[4]=S*d-x,i[8]=m*d+E,i[1]=h*g,i[5]=E*d+m,i[9]=x*d-S,i[2]=-d,i[6]=c*h,i[10]=o*h}else if(t.order==="YZX"){let m=o*h,x=o*d,S=c*h,E=c*d;i[0]=h*p,i[4]=E-m*g,i[8]=S*g+x,i[1]=g,i[5]=o*p,i[9]=-c*p,i[2]=-d*p,i[6]=x*g+S,i[10]=m-E*g}else if(t.order==="XZY"){let m=o*h,x=o*d,S=c*h,E=c*d;i[0]=h*p,i[4]=-g,i[8]=d*p,i[1]=m*g+E,i[5]=o*p,i[9]=x*g-S,i[2]=S*g-x,i[6]=c*p,i[10]=E*g+m}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(If,t,Of)}lookAt(t,i,r){let a=this.elements;return Wi.subVectors(t,i),Wi.lengthSq()===0&&(Wi.z=1),Wi.normalize(),Qr.crossVectors(r,Wi),Qr.lengthSq()===0&&(Math.abs(r.z)===1?Wi.x+=1e-4:Wi.z+=1e-4,Wi.normalize(),Qr.crossVectors(r,Wi)),Qr.normalize(),zs.crossVectors(Wi,Qr),a[0]=Qr.x,a[4]=zs.x,a[8]=Wi.x,a[1]=Qr.y,a[5]=zs.y,a[9]=Wi.y,a[2]=Qr.z,a[6]=zs.z,a[10]=Wi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,o=r[0],c=r[4],h=r[8],d=r[12],p=r[1],g=r[5],m=r[9],x=r[13],S=r[2],E=r[6],M=r[10],v=r[14],b=r[3],U=r[7],A=r[11],D=r[15],P=a[0],f=a[4],w=a[8],N=a[12],B=a[1],z=a[5],Y=a[9],V=a[13],K=a[2],Z=a[6],fe=a[10],ee=a[14],he=a[3],re=a[7],se=a[11],Be=a[15];return n[0]=o*P+c*B+h*K+d*he,n[4]=o*f+c*z+h*Z+d*re,n[8]=o*w+c*Y+h*fe+d*se,n[12]=o*N+c*V+h*ee+d*Be,n[1]=p*P+g*B+m*K+x*he,n[5]=p*f+g*z+m*Z+x*re,n[9]=p*w+g*Y+m*fe+x*se,n[13]=p*N+g*V+m*ee+x*Be,n[2]=S*P+E*B+M*K+v*he,n[6]=S*f+E*z+M*Z+v*re,n[10]=S*w+E*Y+M*fe+v*se,n[14]=S*N+E*V+M*ee+v*Be,n[3]=b*P+U*B+A*K+D*he,n[7]=b*f+U*z+A*Z+D*re,n[11]=b*w+U*Y+A*fe+D*se,n[15]=b*N+U*V+A*ee+D*Be,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],o=t[1],c=t[5],h=t[9],d=t[13],p=t[2],g=t[6],m=t[10],x=t[14],S=t[3],E=t[7],M=t[11],v=t[15],b=h*x-d*m,U=c*x-d*g,A=c*m-h*g,D=o*x-d*p,P=o*m-h*p,f=o*g-c*p;return i*(E*b-M*U+v*A)-r*(S*b-M*D+v*P)+a*(S*U-E*D+v*f)-n*(S*A-E*P+M*f)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[1],o=t[5],c=t[9],h=t[2],d=t[6],p=t[10];return i*(o*p-c*d)-r*(n*p-c*h)+a*(n*d-o*h)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],o=t[4],c=t[5],h=t[6],d=t[7],p=t[8],g=t[9],m=t[10],x=t[11],S=t[12],E=t[13],M=t[14],v=t[15],b=i*c-r*o,U=i*h-a*o,A=i*d-n*o,D=r*h-a*c,P=r*d-n*c,f=a*d-n*h,w=p*E-g*S,N=p*M-m*S,B=p*v-x*S,z=g*M-m*E,Y=g*v-x*E,V=m*v-x*M,K=b*V-U*Y+A*z+D*B-P*N+f*w;if(K===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/K;return t[0]=(c*V-h*Y+d*z)*Z,t[1]=(a*Y-r*V-n*z)*Z,t[2]=(E*f-M*P+v*D)*Z,t[3]=(m*P-g*f-x*D)*Z,t[4]=(h*B-o*V-d*N)*Z,t[5]=(i*V-a*B+n*N)*Z,t[6]=(M*A-S*f-v*U)*Z,t[7]=(p*f-m*A+x*U)*Z,t[8]=(o*Y-c*B+d*w)*Z,t[9]=(r*B-i*Y-n*w)*Z,t[10]=(S*P-E*A+v*b)*Z,t[11]=(g*A-p*P-x*b)*Z,t[12]=(c*N-o*z-h*w)*Z,t[13]=(i*z-r*N+a*w)*Z,t[14]=(E*U-S*D-M*b)*Z,t[15]=(p*D-g*U+m*b)*Z,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,o=t.x,c=t.y,h=t.z,d=n*o,p=n*c;return this.set(d*o+r,d*c-a*h,d*h+a*c,0,d*c+a*h,p*c+r,p*h-a*o,0,d*h-a*c,p*h+a*o,n*h*h+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,o){return this.set(1,r,n,0,t,1,o,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,o=i._y,c=i._z,h=i._w,d=n+n,p=o+o,g=c+c,m=n*d,x=n*p,S=n*g,E=o*p,M=o*g,v=c*g,b=h*d,U=h*p,A=h*g,D=r.x,P=r.y,f=r.z;return a[0]=(1-(E+v))*D,a[1]=(x+A)*D,a[2]=(S-U)*D,a[3]=0,a[4]=(x-A)*P,a[5]=(1-(m+v))*P,a[6]=(M+b)*P,a[7]=0,a[8]=(S+U)*f,a[9]=(M-b)*f,a[10]=(1-(m+E))*f,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let n=this.determinantAffine();if(n===0)return r.set(1,1,1),i.identity(),this;let o=Ka.set(a[0],a[1],a[2]).length(),c=Ka.set(a[4],a[5],a[6]).length(),h=Ka.set(a[8],a[9],a[10]).length();n<0&&(o=-o),lr.copy(this);let d=1/o,p=1/c,g=1/h;return lr.elements[0]*=d,lr.elements[1]*=d,lr.elements[2]*=d,lr.elements[4]*=p,lr.elements[5]*=p,lr.elements[6]*=p,lr.elements[8]*=g,lr.elements[9]*=g,lr.elements[10]*=g,i.setFromRotationMatrix(lr),r.x=o,r.y=c,r.z=h,this}makePerspective(t,i,r,a,n,o,c=or,h=!1){let d=this.elements,p=2*n/(i-t),g=2*n/(r-a),m=(i+t)/(i-t),x=(r+a)/(r-a),S,E;if(h)S=n/(o-n),E=o*n/(o-n);else if(c===or)S=-(o+n)/(o-n),E=-2*o*n/(o-n);else if(c===In)S=-o/(o-n),E=-o*n/(o-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return d[0]=p,d[4]=0,d[8]=m,d[12]=0,d[1]=0,d[5]=g,d[9]=x,d[13]=0,d[2]=0,d[6]=0,d[10]=S,d[14]=E,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(t,i,r,a,n,o,c=or,h=!1){let d=this.elements,p=2/(i-t),g=2/(r-a),m=-(i+t)/(i-t),x=-(r+a)/(r-a),S,E;if(h)S=1/(o-n),E=o/(o-n);else if(c===or)S=-2/(o-n),E=-(o+n)/(o-n);else if(c===In)S=-1/(o-n),E=-n/(o-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return d[0]=p,d[4]=0,d[8]=0,d[12]=m,d[1]=0,d[5]=g,d[9]=0,d[13]=x,d[2]=0,d[6]=0,d[10]=S,d[14]=E,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}};Gh.prototype.isMatrix4=!0;var Dt=Gh,Ka=new q,lr=new Dt,If=new q(0,0,0),Of=new q(1,1,1),Qr=new q,zs=new q,Wi=new q,Hh=new Dt,Vh=new $r,va=class Dp{constructor(t=0,i=0,r=0,a=Dp.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],o=a[4],c=a[8],h=a[1],d=a[5],p=a[9],g=a[2],m=a[6],x=a[10];switch(i){case"XYZ":this._y=Math.asin(dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,x),this._z=Math.atan2(-o,n)):(this._x=Math.atan2(m,d),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(c,x),this._z=Math.atan2(h,d)):(this._y=Math.atan2(-g,n),this._z=0);break;case"ZXY":this._x=Math.asin(dt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-o,d)):(this._y=0,this._z=Math.atan2(h,n));break;case"ZYX":this._y=Math.asin(-dt(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(m,x),this._z=Math.atan2(h,n)):(this._x=0,this._z=Math.atan2(-o,d));break;case"YZX":this._z=Math.asin(dt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,d),this._y=Math.atan2(-g,n)):(this._x=0,this._y=Math.atan2(c,x));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,d),this._y=Math.atan2(c,n)):(this._x=Math.atan2(-p,x),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hh,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Vh.setFromEuler(this),this.setFromQuaternion(Vh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};va.DEFAULT_ORDER="XYZ";var Wh=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ff=0,Xh=new q,Za=new $r,Fr=new Dt,ks=new q,zn=new q,Bf=new q,zf=new $r,jh=new q(1,0,0),Yh=new q(0,1,0),qh=new q(0,0,1),Kh={type:"added"},kf={type:"removed"},Ja={type:"childadded",child:null},Xl={type:"childremoved",child:null},jl=!0,Yl=!0,Xi=class Np extends ga{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=ja(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Np.DEFAULT_UP.clone();let t=new q,i=new va,r=new $r,a=new q(1,1,1);function n(){r.setFromEuler(i,!1)}function o(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Dt},normalMatrix:{value:new rt}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=jl,this.matrixWorldAutoUpdate=Yl,this.matrixWorldNeedsUpdate=!1,this.layers=new Wh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Za.setFromAxisAngle(t,i),this.quaternion.multiply(Za),this}rotateOnWorldAxis(t,i){return Za.setFromAxisAngle(t,i),this.quaternion.premultiply(Za),this}rotateX(t){return this.rotateOnAxis(jh,t)}rotateY(t){return this.rotateOnAxis(Yh,t)}rotateZ(t){return this.rotateOnAxis(qh,t)}translateOnAxis(t,i){return Xh.copy(t).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(jh,t)}translateY(t){return this.translateOnAxis(Yh,t)}translateZ(t){return this.translateOnAxis(qh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fr.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?ks.copy(t):ks.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),zn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fr.lookAt(zn,ks,this.up):Fr.lookAt(ks,zn,this.up),this.quaternion.setFromRotationMatrix(Fr),a&&(Fr.extractRotation(a.matrixWorld),Za.setFromRotationMatrix(Fr),this.quaternion.premultiply(Za.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(tt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kh),Ja.child=t,this.dispatchEvent(Ja),Ja.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(kf),Xl.child=t,this.dispatchEvent(Xl),Xl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kh),Ja.child=t,this.dispatchEvent(Ja),Ja.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,o=a.length;n<o;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zn,t,Bf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zn,zf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*r-n[8]*a,n[13]+=r-n[1]*i-n[5]*r-n[9]*a,n[14]+=a-n[2]*i-n[6]*r-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let n=this.children;for(let o=0,c=n.length;o<c;o++)n[o].updateWorldMatrix(!1,!0,r)}return r}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(c=>({...c})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(c,h){return c[h.uuid]===void 0&&(c[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let h=c.shapes;if(Array.isArray(h))for(let d=0,p=h.length;d<p;d++){let g=h[d];n(t.shapes,g)}else n(t.shapes,h)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let h=0,d=this.material.length;h<d;h++)c.push(n(t.materials,this.material[h]));a.material=c}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let c=0;c<this.children.length;c++)a.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let c=0;c<this.animations.length;c++){let h=this.animations[c];a.animations.push(n(t.animations,h))}}if(i){let c=o(t.geometries),h=o(t.materials),d=o(t.textures),p=o(t.images),g=o(t.shapes),m=o(t.skeletons),x=o(t.animations),S=o(t.nodes);c.length>0&&(r.geometries=c),h.length>0&&(r.materials=h),d.length>0&&(r.textures=d),p.length>0&&(r.images=p),g.length>0&&(r.shapes=g),m.length>0&&(r.skeletons=m),x.length>0&&(r.animations=x),S.length>0&&(r.nodes=S)}return r.object=a,r;function o(c){let h=[];for(let d in c){let p=c[d];delete p.metadata,h.push(p)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yl=t}};Xi.DEFAULT_UP=new q(0,1,0);var kn=class extends Xi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gf={type:"move"},ql=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,o=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){n=!0;for(let S of e.hand.values()){let E=t.getJointPose(S,i),M=this._getHandJoint(h,S);E!==null&&(M.matrix.fromArray(E.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=E.radius),M.visible=E!==null}let d=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],g=d.position.distanceTo(p.position),m=.02,x=.005;h.inputState.pinching&&g>m+x?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&g<=m-x&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gf)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),h!==null&&(h.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new kn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cr={h:0,s:0,l:0},_a={h:0,s:0,l:0};function Kl(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var $e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,vt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=vt.workingColorSpace){if(e=Bl(e,1),t=dt(t,0,1),i=dt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=Kl(n,a,e+1/3),this.g=Kl(n,a,e),this.b=Kl(n,a,e-1/3)}return vt.colorSpaceToWorking(this,r),this}setStyle(e,t=Vi){function i(a){a!==void 0&&parseFloat(a)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],o=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vi){let i=Zh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}copyLinearToSRGB(e){return this.r=Ya(e.r),this.g=Ya(e.g),this.b=Ya(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vi){return vt.workingToColorSpace(Ti.copy(this),e),Math.round(dt(Ti.r*255,0,255))*65536+Math.round(dt(Ti.g*255,0,255))*256+Math.round(dt(Ti.b*255,0,255))}getHexString(e=Vi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(Ti.copy(this),t);let i=Ti.r,r=Ti.g,a=Ti.b,n=Math.max(i,r,a),o=Math.min(i,r,a),c,h,d=(o+n)/2;if(o===n)c=0,h=0;else{let p=n-o;switch(h=d<=.5?p/(n+o):p/(2-n-o),n){case i:c=(r-a)/p+(r<a?6:0);break;case r:c=(a-i)/p+2;break;case a:c=(i-r)/p+4;break}c/=6}return e.h=c,e.s=h,e.l=d,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(Ti.copy(this),t),e.r=Ti.r,e.g=Ti.g,e.b=Ti.b,e}getStyle(e=Vi){vt.workingToColorSpace(Ti.copy(this),e);let t=Ti.r,i=Ti.g,r=Ti.b;return e!==Vi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(cr),this.setHSL(cr.h+e,cr.s+t,cr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(cr),e.getHSL(_a),cr.s===0&&(cr.h=_a.h),_a.s===0&&(_a.h=cr.h);let i=Bn(cr.h,_a.h,t),r=Bn(cr.s,_a.s,t),a=Bn(cr.l,_a.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ti=new $e;$e.NAMES=Zh;var Hf=class Up{constructor(t,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new $e(t),this.density=i}clone(){return new Up(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Vf=class extends Xi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new va,this.environmentIntensity=1,this.environmentRotation=new va,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hr=new q,Br=new q,Zl=new q,zr=new q,$a=new q,Qa=new q,Jh=new q,Jl=new q,$l=new q,Ql=new q,ec=new Ot,tc=new Ot,ic=new Ot,$h=class bn{constructor(t=new q,i=new q,r=new q){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),hr.subVectors(t,i),a.cross(hr);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){hr.subVectors(a,i),Br.subVectors(r,i),Zl.subVectors(t,i);let o=hr.dot(hr),c=hr.dot(Br),h=hr.dot(Zl),d=Br.dot(Br),p=Br.dot(Zl),g=o*d-c*c;if(g===0)return n.set(0,0,0),null;let m=1/g,x=(d*h-c*p)*m,S=(o*p-c*h)*m;return n.set(1-x-S,S,x)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,zr)===null?!1:zr.x>=0&&zr.y>=0&&zr.x+zr.y<=1}static getInterpolation(t,i,r,a,n,o,c,h){return this.getBarycoord(t,i,r,a,zr)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(n,zr.x),h.addScaledVector(o,zr.y),h.addScaledVector(c,zr.z),h)}static getInterpolatedAttribute(t,i,r,a,n,o){return ec.setScalar(0),tc.setScalar(0),ic.setScalar(0),ec.fromBufferAttribute(t,i),tc.fromBufferAttribute(t,r),ic.fromBufferAttribute(t,a),o.setScalar(0),o.addScaledVector(ec,n.x),o.addScaledVector(tc,n.y),o.addScaledVector(ic,n.z),o}static isFrontFacing(t,i,r,a){return hr.subVectors(r,i),Br.subVectors(t,i),hr.cross(Br).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hr.subVectors(this.c,this.b),Br.subVectors(this.a,this.b),hr.cross(Br).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return bn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return bn.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return bn.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return bn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return bn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,o,c;$a.subVectors(a,r),Qa.subVectors(n,r),Jl.subVectors(t,r);let h=$a.dot(Jl),d=Qa.dot(Jl);if(h<=0&&d<=0)return i.copy(r);$l.subVectors(t,a);let p=$a.dot($l),g=Qa.dot($l);if(p>=0&&g<=p)return i.copy(a);let m=h*g-p*d;if(m<=0&&h>=0&&p<=0&&h-p>0)return o=h/(h-p),i.copy(r).addScaledVector($a,o);Ql.subVectors(t,n);let x=$a.dot(Ql),S=Qa.dot(Ql);if(S>=0&&x<=S)return i.copy(n);let E=x*d-h*S;if(E<=0&&d>=0&&S<=0)return c=d/(d-S),i.copy(r).addScaledVector(Qa,c);let M=p*S-x*g;if(M<=0&&g-p>=0&&x-S>=0)return Jh.subVectors(n,a),c=(g-p)/(g-p+(x-S)),i.copy(a).addScaledVector(Jh,c);let v=1/(M+E+m);return o=E*v,c=m*v,i.copy(r).addScaledVector($a,o).addScaledVector(Qa,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xa=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ur.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ur.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ur.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,o=a.count;n<o;n++)e.isMesh===!0?e.getVertexPosition(n,ur):ur.fromBufferAttribute(a,n),ur.applyMatrix4(e.matrixWorld),this.expandByPoint(ur);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Gs.copy(i.boundingBox)),Gs.applyMatrix4(e.matrixWorld),this.union(Gs)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ur),ur.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Gn),Hs.subVectors(this.max,Gn),en.subVectors(e.a,Gn),tn.subVectors(e.b,Gn),rn.subVectors(e.c,Gn),!rc(Wf,en,tn,rn,Hs)))return!1;ea.subVectors(tn,en),ta.subVectors(rn,tn),Ma.subVectors(en,rn);let t=[0,-ea.z,ea.y,0,-ta.z,ta.y,0,-Ma.z,Ma.y,ea.z,0,-ea.x,ta.z,0,-ta.x,Ma.z,0,-Ma.x,-ea.y,ea.x,0,-ta.y,ta.x,0,-Ma.y,Ma.x,0];return rc(t,en,tn,rn,Hs)?(Vs.crossVectors(ea,ta),t=[Vs.x,Vs.y,Vs.z],rc(t,en,tn,rn,Hs)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ur).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ur).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},kr=[new q,new q,new q,new q,new q,new q,new q,new q],ur=new q,Gs=new xa,en=new q,tn=new q,rn=new q,ea=new q,ta=new q,Ma=new q,Gn=new q,Hs=new q,Vs=new q,Sa=new q,Wf=[1,0,0,0,1,0,0,0,1];function rc(e,t,i,r,a){for(let n=0,o=e.length-3;n<=o;n+=3){Sa.fromArray(e,n);let c=a.x*Math.abs(Sa.x)+a.y*Math.abs(Sa.y)+a.z*Math.abs(Sa.z),h=t.dot(Sa),d=i.dot(Sa),p=r.dot(Sa);if(Math.max(-Math.max(h,d,p),Math.min(h,d,p))>c)return!1}return!0}var ei=new q,Ws=new Je,Xf=0,gr=class extends ga{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=sf,this.updateRanges=[],this.gpuType=Hi,this.version=0,this._normalizationScale=e!==void 0?zl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ws.fromBufferAttribute(this,t),Ws.applyMatrix3(e),this.setXY(t,Ws.x,Ws.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix3(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix4(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.applyNormalMatrix(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.transformDirection(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Dh(e,this.array)}},Qh=class extends gr{constructor(e,t,i){super(new Uint16Array(e),t,i)}},eu=class extends gr{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Tt=class extends gr{constructor(e,t,i){super(new Float32Array(e),t,i)}},jf=new xa,Hn=new q,ac=new q,an=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):jf.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hn.subVectors(e,this.center);let t=Hn.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Hn,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hn.copy(e.center).add(ac)),this.expandByPoint(Hn.copy(e.center).sub(ac))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Yf=0,tr=new Dt,nc=new Xi,nn=new q,ji=new xa,Vn=new xa,vr=new q,Xs=new q,js=new q,Ei=class Ip extends ga{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=ja(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(of(t)?eu:Qh)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new rt().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return tr.makeRotationFromQuaternion(t),this.applyMatrix4(tr),this}rotateX(t){return tr.makeRotationX(t),this.applyMatrix4(tr),this}rotateY(t){return tr.makeRotationY(t),this.applyMatrix4(tr),this}rotateZ(t){return tr.makeRotationZ(t),this.applyMatrix4(tr),this}translate(t,i,r){return tr.makeTranslation(t,i,r),this.applyMatrix4(tr),this}scale(t,i,r){return tr.makeScale(t,i,r),this.applyMatrix4(tr),this}lookAt(t){return nc.lookAt(t),nc.updateMatrix(),this.applyMatrix4(nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nn).negate(),this.translate(nn.x,nn.y,nn.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let o=t[a];r.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Tt(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xa);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];ji.setFromBufferAttribute(n),this.morphTargetsRelative?(Xs.addVectors(this.boundingBox.min,ji.min),js.addVectors(this.boundingBox.max,ji.max),this.boundingBox.expandByPoint(Xs),this.boundingBox.expandByPoint(js)):(this.boundingBox.expandByPoint(ji.min),this.boundingBox.expandByPoint(ji.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new an);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let r=this.boundingSphere.center;if(ji.setFromBufferAttribute(t),i)for(let n=0,o=i.length;n<o;n++){let c=i[n];Vn.setFromBufferAttribute(c),this.morphTargetsRelative?(Xs.addVectors(ji.min,Vn.min),js.addVectors(ji.max,Vn.max),ji.expandByPoint(Xs),ji.expandByPoint(js)):(ji.expandByPoint(Vn.min),ji.expandByPoint(Vn.max))}ji.getCenter(r);let a=0;for(let n=0,o=t.count;n<o;n++)vr.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(vr));if(i)for(let n=0,o=i.length;n<o;n++){let c=i[n],h=this.morphTargetsRelative;for(let d=0,p=c.count;d<p;d++)vr.fromBufferAttribute(c,d),h&&(nn.fromBufferAttribute(t,d),vr.add(nn)),a=Math.max(a,r.distanceToSquared(vr))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==r.count)&&(o=new gr(new Float32Array(4*r.count),4),this.setAttribute("tangent",o));let c=[],h=[],d=new Uint8Array(r.count);for(let N=0;N<r.count;N++)c[N]=new q,h[N]=new q;let p=new q,g=new q,m=new q,x=new Je,S=new Je,E=new Je,M=new q,v=new q;function b(N,B,z){d[N]=d[B]=d[z]=1,p.fromBufferAttribute(r,N),g.fromBufferAttribute(r,B),m.fromBufferAttribute(r,z),x.fromBufferAttribute(n,N),S.fromBufferAttribute(n,B),E.fromBufferAttribute(n,z),g.sub(p),m.sub(p),S.sub(x),E.sub(x);let Y=1/(S.x*E.y-E.x*S.y);isFinite(Y)&&(M.copy(g).multiplyScalar(E.y).addScaledVector(m,-S.y).multiplyScalar(Y),v.copy(m).multiplyScalar(S.x).addScaledVector(g,-E.x).multiplyScalar(Y),c[N].add(M),c[B].add(M),c[z].add(M),h[N].add(v),h[B].add(v),h[z].add(v))}let U=this.groups;U.length===0&&(U=[{start:0,count:t.count}]);for(let N=0,B=U.length;N<B;++N){let z=U[N],Y=z.start,V=z.count;for(let K=Y,Z=Math.min(t.count,Y+V);K<Z;K+=3)b(t.getX(K+0),t.getX(K+1),t.getX(K+2))}let A=new q,D=new q,P=new q,f=new q;function w(N){P.fromBufferAttribute(a,N),f.copy(P);let B=c[N];A.copy(B),A.sub(P.multiplyScalar(P.dot(B))).normalize(),A.lengthSq()===0&&(Math.abs(f.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(f,A).normalize()),D.crossVectors(f,B);let z=D.dot(h[N])<0?-1:1;o.setXYZW(N,A.x,A.y,A.z,z)}for(let N=0,B=r.count;N<B;++N)d[N]&&w(N);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new gr(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let m=0,x=r.count;m<x;m++)r.setXYZ(m,0,0,0);let a=new q,n=new q,o=new q,c=new q,h=new q,d=new q,p=new q,g=new q;if(t)for(let m=0,x=t.count;m<x;m+=3){let S=t.getX(m+0),E=t.getX(m+1),M=t.getX(m+2);a.fromBufferAttribute(i,S),n.fromBufferAttribute(i,E),o.fromBufferAttribute(i,M),p.subVectors(o,n),g.subVectors(a,n),p.cross(g),c.fromBufferAttribute(r,S),h.fromBufferAttribute(r,E),d.fromBufferAttribute(r,M),c.add(p),h.add(p),d.add(p),r.setXYZ(S,c.x,c.y,c.z),r.setXYZ(E,h.x,h.y,h.z),r.setXYZ(M,d.x,d.y,d.z)}else for(let m=0,x=i.count;m<x;m+=3)a.fromBufferAttribute(i,m+0),n.fromBufferAttribute(i,m+1),o.fromBufferAttribute(i,m+2),p.subVectors(o,n),g.subVectors(a,n),p.cross(g),r.setXYZ(m+0,p.x,p.y,p.z),r.setXYZ(m+1,p.x,p.y,p.z),r.setXYZ(m+2,p.x,p.y,p.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)vr.fromBufferAttribute(t,i),vr.normalize(),t.setXYZ(i,vr.x,vr.y,vr.z)}toNonIndexed(){function t(c,h){let d=c.array,p=c.itemSize,g=c.normalized,m=new d.constructor(h.length*p),x=0,S=0;for(let E=0,M=h.length;E<M;E++){c.isInterleavedBufferAttribute?x=h[E]*c.data.stride+c.offset:x=h[E]*p;for(let v=0;v<p;v++)m[S++]=d[x++]}return new gr(m,p,g)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Ip,r=this.index.array,a=this.attributes;for(let c in a){let h=a[c],d=t(h,r);i.setAttribute(c,d)}let n=this.morphAttributes;for(let c in n){let h=[],d=n[c];for(let p=0,g=d.length;p<g;p++){let m=d[p],x=t(m,r);h.push(x)}i.morphAttributes[c]=h}i.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];i.addGroup(d.start,d.count,d.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let d in h)h[d]!==void 0&&(t[d]=h[d]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let h in r){let d=r[h];t.data.attributes[h]=d.toJSON(t.data)}let a={},n=!1;for(let h in this.morphAttributes){let d=this.morphAttributes[h],p=[];for(let g=0,m=d.length;g<m;g++){let x=d[g];p.push(x.toJSON(t.data))}p.length>0&&(a[h]=p,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let d in a){let p=a[d];this.setAttribute(d,p.clone(i))}let n=t.morphAttributes;for(let d in n){let p=[],g=n[d];for(let m=0,x=g.length;m<x;m++)p.push(g[m].clone(i));this.morphAttributes[d]=p}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let d=0,p=o.length;d<p;d++){let g=o[d];this.addGroup(g.start,g.count,g.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},sc=new q,qf=new q,Kf=new rt,Gr=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=sc.subVectors(i,t).cross(qf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(sc),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(r,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Kf.getNormalMatrix(e),r=this.coplanarPoint(sc).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Zf=0,sn=class extends ga{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=ja(),this.name="",this.type="Material",this.blending=Ar,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=za,this.blendDst=ka,this.blendEquation=Qt,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=bt,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fl,this.stencilZFail=Fl,this.stencilZPass=Fl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let o in a){let c=a[o];delete c.metadata,n.push(c)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Gr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Je().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Hr=new q,oc=new q,Ys=new q,qs=new q,tu=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hr.copy(this.origin).addScaledVector(this.direction,t),Hr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){oc.copy(e).add(t).multiplyScalar(.5),Ys.copy(t).sub(e).normalize(),qs.copy(this.origin).sub(oc);let a=e.distanceTo(t)*.5,n=-this.direction.dot(Ys),o=qs.dot(this.direction),c=-qs.dot(Ys),h=qs.lengthSq(),d=Math.abs(1-n*n),p,g,m,x;if(d>0)if(p=n*c-o,g=n*o-c,x=a*d,p>=0)if(g>=-x)if(g<=x){let S=1/d;p*=S,g*=S,m=p*(p+n*g+2*o)+g*(n*p+g+2*c)+h}else g=a,p=Math.max(0,-(n*g+o)),m=-p*p+g*(g+2*c)+h;else g=-a,p=Math.max(0,-(n*g+o)),m=-p*p+g*(g+2*c)+h;else g<=-x?(p=Math.max(0,-(-n*a+o)),g=p>0?-a:Math.min(Math.max(-a,-c),a),m=-p*p+g*(g+2*c)+h):g<=x?(p=0,g=Math.min(Math.max(-a,-c),a),m=g*(g+2*c)+h):(p=Math.max(0,-(n*a+o)),g=p>0?a:Math.min(Math.max(-a,-c),a),m=-p*p+g*(g+2*c)+h);else g=n>0?-a:a,p=Math.max(0,-(n*g+o)),m=-p*p+g*(g+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(oc).addScaledVector(Ys,g),m}intersectSphere(e,t){if(e.radius<0)return null;Hr.subVectors(e.center,this.origin);let i=Hr.dot(this.direction),r=Hr.dot(Hr)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),o=i-n,c=i+n;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,o,c,h=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,g=this.origin;return h>=0?(i=(e.min.x-g.x)*h,r=(e.max.x-g.x)*h):(i=(e.max.x-g.x)*h,r=(e.min.x-g.x)*h),d>=0?(a=(e.min.y-g.y)*d,n=(e.max.y-g.y)*d):(a=(e.max.y-g.y)*d,n=(e.min.y-g.y)*d),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),p>=0?(o=(e.min.z-g.z)*p,c=(e.max.z-g.z)*p):(o=(e.max.z-g.z)*p,c=(e.min.z-g.z)*p),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Hr)!==null}intersectTriangle(e,t,i,r,a){let n=this.origin,o=this.direction,c=o.x,h=o.y,d=o.z,p=e.x-n.x,g=e.y-n.y,m=e.z-n.z,x=t.x-n.x,S=t.y-n.y,E=t.z-n.z,M=i.x-n.x,v=i.y-n.y,b=i.z-n.z,U=Math.abs(c),A=Math.abs(h),D=Math.abs(d),P,f,w,N,B,z,Y,V,K,Z,fe,ee;if(U>=A&&U>=D?(w=c,z=p,K=x,ee=M,c>=0?(P=h,f=d,N=g,B=m,Y=S,V=E,Z=v,fe=b):(P=d,f=h,N=m,B=g,Y=E,V=S,Z=b,fe=v)):A>=D?(w=h,z=g,K=S,ee=v,h>=0?(P=d,f=c,N=m,B=p,Y=E,V=x,Z=b,fe=M):(P=c,f=d,N=p,B=m,Y=x,V=E,Z=M,fe=b)):(w=d,z=m,K=E,ee=b,d>=0?(P=c,f=h,N=p,B=g,Y=x,V=S,Z=M,fe=v):(P=h,f=c,N=g,B=p,Y=S,V=x,Z=v,fe=M)),w===0)return null;let he=P/w,re=f/w,se=1/w,Be=N-he*z,We=B-re*z,oe=Y-he*K,Me=V-re*K,De=Z-he*ee,Xe=fe-re*ee,He=De*Me-Xe*oe,Te=Be*Xe-We*De,at=oe*We-Me*Be;if(r){if(He<0||Te<0||at<0)return null}else if((He<0||Te<0||at<0)&&(He>0||Te>0||at>0))return null;let _t=He+Te+at;if(_t===0)return null;let qe=se*(He*z+Te*K+at*ee);return(_t>0?qe<0:qe>0)?null:this.at(qe/_t,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lc=class extends sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new va,this.combine=Nn,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},iu=new Dt,ya=new tu,Ks=new an,ru=new q,Zs=new q,Js=new q,$s=new q,au=new q,nu=new q,su=new q,Qs=new Je,eo=new Je,to=new Je,cc=new Ot,io=new Ot,ou=new q,ro=new q,Ui=class extends Xi{constructor(e=new Ei,t=new lc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,a=r.attributes[e],n=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(a,t);let c=this.morphTargetInfluences;if(n&&c){io.setScalar(0);for(let h=0,d=n.length;h<d;h++){let p=c[h];p!==0&&(cc.fromBufferAttribute(n[h],t),o?io.addScaledVector(cc,p):io.addScaledVector(cc.sub(i),p))}i.add(io)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ks.copy(i.boundingSphere),Ks.applyMatrix4(a),ya.copy(e.ray).recast(e.near),!(Ks.containsPoint(ya.origin)===!1&&(ya.intersectSphere(Ks,ru)===null||ya.origin.distanceToSquared(ru)>(e.far-e.near)**2))&&(iu.copy(a).invert(),ya.copy(e.ray).applyMatrix4(iu),!(i.boundingBox!==null&&ya.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ya)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,o=a.index,c=a.attributes.position,h=a.attributes.uv,d=a.attributes.uv1,p=a.attributes.normal,g=a.groups,m=a.drawRange;if(o!==null)if(Array.isArray(n))for(let x=0,S=g.length;x<S;x++){let E=g[x],M=n[E.materialIndex],v=Math.max(E.start,m.start),b=Math.min(o.count,Math.min(E.start+E.count,m.start+m.count));for(let U=v,A=b;U<A;U+=3){let D=o.getX(U),P=o.getX(U+1),f=o.getX(U+2);r=ao(this,M,e,i,h,d,p,D,P,f),r&&(r.faceIndex=Math.floor(U/3),r.face.materialIndex=E.materialIndex,t.push(r))}}else{let x=Math.max(0,m.start),S=Math.min(o.count,m.start+m.count);for(let E=x,M=S;E<M;E+=3){let v=o.getX(E),b=o.getX(E+1),U=o.getX(E+2);r=ao(this,n,e,i,h,d,p,v,b,U),r&&(r.faceIndex=Math.floor(E/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(n))for(let x=0,S=g.length;x<S;x++){let E=g[x],M=n[E.materialIndex],v=Math.max(E.start,m.start),b=Math.min(c.count,Math.min(E.start+E.count,m.start+m.count));for(let U=v,A=b;U<A;U+=3){let D=U,P=U+1,f=U+2;r=ao(this,M,e,i,h,d,p,D,P,f),r&&(r.faceIndex=Math.floor(U/3),r.face.materialIndex=E.materialIndex,t.push(r))}}else{let x=Math.max(0,m.start),S=Math.min(c.count,m.start+m.count);for(let E=x,M=S;E<M;E+=3){let v=E,b=E+1,U=E+2;r=ao(this,n,e,i,h,d,p,v,b,U),r&&(r.faceIndex=Math.floor(E/3),t.push(r))}}}};function Jf(e,t,i,r,a,n,o,c){let h;if(t.side===Kt?h=r.intersectTriangle(o,n,a,!0,c):h=r.intersectTriangle(a,n,o,t.side===$i,c),h===null)return null;ro.copy(c),ro.applyMatrix4(e.matrixWorld);let d=i.ray.origin.distanceTo(ro);return d<i.near||d>i.far?null:{distance:d,point:ro.clone(),object:e}}function ao(e,t,i,r,a,n,o,c,h,d){e.getVertexAttribute("position",c,Zs),e.getVertexAttribute("position",h,Js),e.getVertexAttribute("position",d,$s);let p=Jf(e,t,i,r,Zs,Js,$s,ou);if(p){let g=new q;$h.getBarycoord(ou,Zs,Js,$s,g),a&&(e.getVertexAttribute("uv",c,Qs),e.getVertexAttribute("uv",h,eo),e.getVertexAttribute("uv",d,to),p.uv=new Je().addScaledVector(Qs,g.x).addScaledVector(eo,g.y).addScaledVector(to,g.z)),n&&(e.getVertexAttribute("uv1",c,Qs),e.getVertexAttribute("uv1",h,eo),e.getVertexAttribute("uv1",d,to),p.uv1=new Je().addScaledVector(Qs,g.x).addScaledVector(eo,g.y).addScaledVector(to,g.z)),o&&(e.getVertexAttribute("normal",c,au),e.getVertexAttribute("normal",h,nu),e.getVertexAttribute("normal",d,su),p.normal=new q().addScaledVector(au,g.x).addScaledVector(nu,g.y).addScaledVector(su,g.z),p.normal.dot(r.direction)>0&&p.normal.multiplyScalar(-1));let m={a:c,b:h,c:d,normal:new q,materialIndex:0};$h.getNormal(Zs,Js,$s,m.normal),p.face=m,p.barycoord=g}return p}var hc=class extends er{constructor(e=null,t=1,i=1,r,a,n,o,c,h=Wt,d=Wt,p,g){super(null,n,o,c,h,d,r,a,p,g),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lu=class extends gr{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},on=new Dt,cu=new Dt,no=[],hu=new xa,$f=new Dt,Wn=new Ui,Xn=new an,Qf=class extends Ui{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new lu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,$f)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,on),hu.copy(e.boundingBox).applyMatrix4(on),this.boundingBox.union(hu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new an),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,on),Xn.copy(e.boundingSphere).applyMatrix4(on),this.boundingSphere.union(Xn)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,n=e*a+1;for(let o=0;o<i.length;o++)i[o]=r[n+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Wn.geometry=this.geometry,Wn.material=this.material,Wn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xn.copy(this.boundingSphere),Xn.applyMatrix4(i),e.ray.intersectsSphere(Xn)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,on),cu.multiplyMatrices(i,on),Wn.matrixWorld=cu,Wn.raycast(e,no);for(let n=0,o=no.length;n<o;n++){let c=no[n];c.instanceId=a,c.object=this,t.push(c)}no.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new lu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new hc(new Float32Array(r*this.count),r,this.count,As,Hi));let a=this.morphTexture.source.data.data,n=0;for(let h=0;h<i.length;h++)n+=i[h];let o=this.geometry.morphTargetsRelative?1:1-n,c=r*e;return a[c]=o,a.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ta=new an,em=new Je(.5,.5),so=new q,jn=class{constructor(e=new Gr,t=new Gr,i=new Gr,r=new Gr,a=new Gr,n=new Gr){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=or,i=!1){let r=this.planes,a=e.elements,n=a[0],o=a[1],c=a[2],h=a[3],d=a[4],p=a[5],g=a[6],m=a[7],x=a[8],S=a[9],E=a[10],M=a[11],v=a[12],b=a[13],U=a[14],A=a[15];if(r[0].setComponents(h-n,m-d,M-x,A-v).normalize(),r[1].setComponents(h+n,m+d,M+x,A+v).normalize(),r[2].setComponents(h+o,m+p,M+S,A+b).normalize(),r[3].setComponents(h-o,m-p,M-S,A-b).normalize(),i)r[4].setComponents(c,g,E,U).normalize(),r[5].setComponents(h-c,m-g,M-E,A-U).normalize();else if(r[4].setComponents(h-c,m-g,M-E,A-U).normalize(),t===or)r[5].setComponents(h+c,m+g,M+E,A+U).normalize();else if(t===In)r[5].setComponents(c,g,E,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ta.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ta.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ta)}intersectsSprite(e){Ta.center.set(0,0,0);let t=em.distanceTo(e.center);return Ta.radius=.7071067811865476+t,Ta.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ta)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(so.x=r.normal.x>0?e.max.x:e.min.x,so.y=r.normal.y>0?e.max.y:e.min.y,so.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(so)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uu=new Dt,tm=class Op{constructor(){this.coordinateSystem=or,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let n=i[a];uu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r[a]===void 0&&(r[a]=new jn),r[a].setFromProjectionMatrix(uu,n.coordinateSystem,n.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new jn),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new Op().copy(this)}},im=class extends sn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},du=new Dt,uc=new tu,oo=new an,lo=new q,rm=class extends Xi{constructor(e=new Ei,t=new im){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),oo.copy(i.boundingSphere),oo.applyMatrix4(r),oo.radius+=a,e.ray.intersectsSphere(oo)===!1)return;du.copy(r).invert(),uc.copy(e.ray).applyMatrix4(du);let o=a/r.getMaxScaleOnAxis(),c=o*o,h=i.index,d=i.attributes.position;if(h!==null){let p=Math.max(0,n.start),g=Math.min(h.count,n.start+n.count);for(let m=p,x=g;m<x;m++){let S=h.getX(m);lo.fromBufferAttribute(d,S),pu(lo,S,c,r,e,t,this)}}else{let p=Math.max(0,n.start),g=Math.min(d.count,n.start+n.count);for(let m=p,x=g;m<x;m++)lo.fromBufferAttribute(d,m),pu(lo,m,c,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function pu(e,t,i,r,a,n,o){let c=uc.distanceSqToPoint(e);if(c<i){let h=new q;uc.closestPointToPoint(e,h),h.applyMatrix4(r);let d=a.ray.origin.distanceTo(h);if(d<a.near||d>a.far)return;n.push({distance:d,distanceToRay:Math.sqrt(c),point:h,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var fu=class extends er{constructor(e=[],t=Kr,i,r,a,n,o,c,h,d){super(e,t,i,r,a,n,o,c,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},am=class extends er{constructor(e,t,i,r,a,n,o,c,h){super(e,t,i,r,a,n,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ea=class extends er{constructor(e,t,i=nr,r,a,n,o=Wt,c=Wt,h,d=Ur,p=1){if(d!==Ur&&d!==Ir)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:e,height:t,depth:p};super(g,r,a,n,o,c,d,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},mu=class extends Ea{constructor(e,t=nr,i=Kr,r,a,n=Wt,o=Wt,c,h=Ur){let d={width:e,height:e,depth:1},p=[d,d,d,d,d,d];super(e,e,t,i,r,a,n,o,c,h),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},gu=class extends er{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Yn=class Fp extends Ei{constructor(t=1,i=1,r=1,a=1,n=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:o};let c=this;a=Math.floor(a),n=Math.floor(n),o=Math.floor(o);let h=[],d=[],p=[],g=[],m=0,x=0;S("z","y","x",-1,-1,r,i,t,o,n,0),S("z","y","x",1,-1,r,i,-t,o,n,1),S("x","z","y",1,1,t,r,i,a,o,2),S("x","z","y",1,-1,t,r,-i,a,o,3),S("x","y","z",1,-1,t,i,r,a,n,4),S("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(h),this.setAttribute("position",new Tt(d,3)),this.setAttribute("normal",new Tt(p,3)),this.setAttribute("uv",new Tt(g,2));function S(E,M,v,b,U,A,D,P,f,w,N){let B=A/f,z=D/w,Y=A/2,V=D/2,K=P/2,Z=f+1,fe=w+1,ee=0,he=0,re=new q;for(let se=0;se<fe;se++){let Be=se*z-V;for(let We=0;We<Z;We++){let oe=We*B-Y;re[E]=oe*b,re[M]=Be*U,re[v]=K,d.push(re.x,re.y,re.z),re[E]=0,re[M]=0,re[v]=P>0?1:-1,p.push(re.x,re.y,re.z),g.push(We/f),g.push(1-se/w),ee+=1}}for(let se=0;se<w;se++)for(let Be=0;Be<f;Be++){let We=m+Be+Z*se,oe=m+Be+Z*(se+1),Me=m+(Be+1)+Z*(se+1),De=m+(Be+1)+Z*se;h.push(We,oe,De),h.push(oe,Me,De),he+=6}c.addGroup(x,he,N),x+=he,m+=ee}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fp(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},nm=class Bp extends Ei{constructor(t=1,i=1,r=4,a=8,n=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:i,capSegments:r,radialSegments:a,heightSegments:n},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),a=Math.max(3,Math.floor(a)),n=Math.max(1,Math.floor(n));let o=[],c=[],h=[],d=[],p=i/2,g=Math.PI/2*t,m=i,x=2*g+m,S=r*2+n,E=a+1,M=new q,v=new q;for(let b=0;b<=S;b++){let U=0,A=0,D=0,P=0;if(b<=r){let N=b/r,B=N*Math.PI/2;A=-p-t*Math.cos(B),D=t*Math.sin(B),P=-t*Math.cos(B),U=N*g}else if(b<=r+n){let N=(b-r)/n;A=-p+N*i,D=t,P=0,U=g+N*m}else{let N=(b-r-n)/r,B=N*Math.PI/2;A=p+t*Math.sin(B),D=t*Math.cos(B),P=t*Math.sin(B),U=g+m+N*g}let f=Math.max(0,Math.min(1,U/x)),w=0;b===0?w=-.5/a:b===S&&(w=.5/a);for(let N=0;N<=a;N++){let B=N/a,z=B*Math.PI*2,Y=Math.sin(z),V=Math.cos(z);v.x=-D*V,v.y=A,v.z=D*Y,c.push(v.x,v.y,v.z),M.set(-D*V,P,D*Y),M.normalize(),h.push(M.x,M.y,M.z),d.push(B+w,f)}if(b>0){let N=(b-1)*E;for(let B=0;B<a;B++){let z=N+B,Y=N+B+1,V=b*E+B,K=b*E+B+1;o.push(z,Y,V),o.push(Y,K,V)}}}this.setIndex(o),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bp(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},sm=class zp extends Ei{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let n=[],o=[],c=[],h=[],d=new q,p=new Je;o.push(0,0,0),c.push(0,0,1),h.push(.5,.5);for(let g=0,m=3;g<=i;g++,m+=3){let x=r+g/i*a;d.x=t*Math.cos(x),d.y=t*Math.sin(x),o.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(o[m]/t+1)/2,p.y=(o[m+1]/t+1)/2,h.push(p.x,p.y)}for(let g=1;g<=i;g++)n.push(g,g+1,0);this.setIndex(n),this.setAttribute("position",new Tt(o,3)),this.setAttribute("normal",new Tt(c,3)),this.setAttribute("uv",new Tt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zp(t.radius,t.segments,t.thetaStart,t.thetaLength)}},vu=class kp extends Ei{constructor(t=1,i=1,r=1,a=32,n=1,o=!1,c=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:o,thetaStart:c,thetaLength:h};let d=this;a=Math.floor(a),n=Math.floor(n);let p=[],g=[],m=[],x=[],S=0,E=[],M=r/2,v=0;b(),o===!1&&(t>0&&U(!0),i>0&&U(!1)),this.setIndex(p),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(m,3)),this.setAttribute("uv",new Tt(x,2));function b(){let A=new q,D=new q,P=0,f=(i-t)/r;for(let w=0;w<=n;w++){let N=[],B=w/n,z=B*(i-t)+t;for(let Y=0;Y<=a;Y++){let V=Y/a,K=V*h+c,Z=Math.sin(K),fe=Math.cos(K);D.x=z*Z,D.y=-B*r+M,D.z=z*fe,g.push(D.x,D.y,D.z),A.set(Z,f,fe).normalize(),m.push(A.x,A.y,A.z),x.push(V,1-B),N.push(S++)}E.push(N)}for(let w=0;w<a;w++)for(let N=0;N<n;N++){let B=E[N][w],z=E[N+1][w],Y=E[N+1][w+1],V=E[N][w+1];(t>0||N!==0)&&(p.push(B,z,V),P+=3),(i>0||N!==n-1)&&(p.push(z,Y,V),P+=3)}d.addGroup(v,P,0),v+=P}function U(A){let D=S,P=new Je,f=new q,w=0,N=A===!0?t:i,B=A===!0?1:-1;for(let Y=1;Y<=a;Y++)g.push(0,M*B,0),m.push(0,B,0),x.push(.5,.5),S++;let z=S;for(let Y=0;Y<=a;Y++){let V=Y/a*h+c,K=Math.cos(V),Z=Math.sin(V);f.x=N*Z,f.y=M*B,f.z=N*K,g.push(f.x,f.y,f.z),m.push(0,B,0),P.x=K*.5+.5,P.y=Z*.5*B+.5,x.push(P.x,P.y),S++}for(let Y=0;Y<a;Y++){let V=D+Y,K=z+Y;A===!0?p.push(K,K+1,V):p.push(K+1,K,V),w+=3}d.addGroup(v,w,A===!0?1:2),v+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kp(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},om=class Gp extends vu{constructor(t=1,i=1,r=32,a=1,n=!1,o=0,c=Math.PI*2){super(0,t,i,r,a,n,o,c),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:a,openEnded:n,thetaStart:o,thetaLength:c}}static fromJSON(t){return new Gp(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_u=class Hp extends Ei{constructor(t=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:a};let n=[],o=[];c(a),d(r),p(),this.setAttribute("position",new Tt(n,3)),this.setAttribute("normal",new Tt(n.slice(),3)),this.setAttribute("uv",new Tt(o,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function c(b){let U=new q,A=new q,D=new q;for(let P=0;P<i.length;P+=3)x(i[P+0],U),x(i[P+1],A),x(i[P+2],D),h(U,A,D,b)}function h(b,U,A,D){let P=D+1,f=[];for(let w=0;w<=P;w++){f[w]=[];let N=b.clone().lerp(A,w/P),B=U.clone().lerp(A,w/P),z=P-w;for(let Y=0;Y<=z;Y++)Y===0&&w===P?f[w][Y]=N:f[w][Y]=N.clone().lerp(B,Y/z)}for(let w=0;w<P;w++)for(let N=0;N<2*(P-w)-1;N++){let B=Math.floor(N/2);N%2===0?(m(f[w][B+1]),m(f[w+1][B]),m(f[w][B])):(m(f[w][B+1]),m(f[w+1][B+1]),m(f[w+1][B]))}}function d(b){let U=new q;for(let A=0;A<n.length;A+=3)U.x=n[A+0],U.y=n[A+1],U.z=n[A+2],U.normalize().multiplyScalar(b),n[A+0]=U.x,n[A+1]=U.y,n[A+2]=U.z}function p(){let b=new q;for(let U=0;U<n.length;U+=3){b.x=n[U+0],b.y=n[U+1],b.z=n[U+2];let A=M(b)/2/Math.PI+.5,D=v(b)/Math.PI+.5;o.push(A,1-D)}S(),g()}function g(){for(let b=0;b<o.length;b+=6){let U=o[b+0],A=o[b+2],D=o[b+4],P=Math.max(U,A,D),f=Math.min(U,A,D);P>.9&&f<.1&&(U<.2&&(o[b+0]+=1),A<.2&&(o[b+2]+=1),D<.2&&(o[b+4]+=1))}}function m(b){n.push(b.x,b.y,b.z)}function x(b,U){let A=b*3;U.x=t[A+0],U.y=t[A+1],U.z=t[A+2]}function S(){let b=new q,U=new q,A=new q,D=new q,P=new Je,f=new Je,w=new Je;for(let N=0,B=0;N<n.length;N+=9,B+=6){b.set(n[N+0],n[N+1],n[N+2]),U.set(n[N+3],n[N+4],n[N+5]),A.set(n[N+6],n[N+7],n[N+8]),P.set(o[B+0],o[B+1]),f.set(o[B+2],o[B+3]),w.set(o[B+4],o[B+5]),D.copy(b).add(U).add(A).divideScalar(3);let z=M(D);E(P,B+0,b,z),E(f,B+2,U,z),E(w,B+4,A,z)}}function E(b,U,A,D){D<0&&b.x===1&&(o[U]=b.x-1),A.x===0&&A.z===0&&(o[U]=D/2/Math.PI+.5)}function M(b){return Math.atan2(b.z,-b.x)}function v(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hp(t.vertices,t.indices,t.radius,t.detail)}},lm=class Vp extends _u{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,n,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Vp(t.radius,t.detail)}},cm=class Wp extends _u{constructor(t=1,i=0){let r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,a,t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Wp(t.radius,t.detail)}},dc=class Xp extends Ei{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,o=i/2,c=Math.floor(r),h=Math.floor(a),d=c+1,p=h+1,g=t/c,m=i/h,x=[],S=[],E=[],M=[];for(let v=0;v<p;v++){let b=v*m-o;for(let U=0;U<d;U++){let A=U*g-n;S.push(A,-b,0),E.push(0,0,1),M.push(U/c),M.push(1-v/h)}}for(let v=0;v<h;v++)for(let b=0;b<c;b++){let U=b+d*v,A=b+d*(v+1),D=b+1+d*(v+1),P=b+1+d*v;x.push(U,A,P),x.push(A,D,P)}this.setIndex(x),this.setAttribute("position",new Tt(S,3)),this.setAttribute("normal",new Tt(E,3)),this.setAttribute("uv",new Tt(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xp(t.width,t.height,t.widthSegments,t.heightSegments)}},hm=class jp extends Ei{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:o,thetaLength:c},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let h=Math.min(o+c,Math.PI),d=0,p=[],g=new q,m=new q,x=[],S=[],E=[],M=[];for(let v=0;v<=r;v++){let b=[],U=v/r,A=o+U*c,D=t*Math.cos(A),P=Math.sqrt(t*t-D*D),f=0;v===0&&o===0?f=.5/i:v===r&&h===Math.PI&&(f=-.5/i);for(let w=0;w<=i;w++){let N=w/i,B=a+N*n;g.x=-P*Math.cos(B),g.y=D,g.z=P*Math.sin(B),S.push(g.x,g.y,g.z),m.copy(g).normalize(),E.push(m.x,m.y,m.z),M.push(N+f,1-U),b.push(d++)}p.push(b)}for(let v=0;v<r;v++)for(let b=0;b<i;b++){let U=p[v][b+1],A=p[v][b],D=p[v+1][b],P=p[v+1][b+1];(v!==0||o>0)&&x.push(U,A,P),(v!==r-1||h<Math.PI)&&x.push(A,D,P)}this.setIndex(x),this.setAttribute("position",new Tt(S,3)),this.setAttribute("normal",new Tt(E,3)),this.setAttribute("uv",new Tt(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jp(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},um=class Yp extends Ei{constructor(t=1,i=.4,r=12,a=48,n=Math.PI*2,o=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:n,thetaStart:o,thetaLength:c},r=Math.floor(r),a=Math.floor(a);let h=[],d=[],p=[],g=[],m=new q,x=new q,S=new q;for(let E=0;E<=r;E++){let M=o+E/r*c;for(let v=0;v<=a;v++){let b=v/a*n;x.x=(t+i*Math.cos(M))*Math.cos(b),x.y=(t+i*Math.cos(M))*Math.sin(b),x.z=i*Math.sin(M),d.push(x.x,x.y,x.z),m.x=t*Math.cos(b),m.y=t*Math.sin(b),S.subVectors(x,m).normalize(),p.push(S.x,S.y,S.z),g.push(v/a),g.push(E/r)}}for(let E=1;E<=r;E++)for(let M=1;M<=a;M++){let v=(a+1)*E+M-1,b=(a+1)*(E-1)+M-1,U=(a+1)*(E-1)+M,A=(a+1)*E+M;h.push(v,b,A),h.push(b,U,A)}this.setIndex(h),this.setAttribute("position",new Tt(d,3)),this.setAttribute("normal",new Tt(p,3)),this.setAttribute("uv",new Tt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yp(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ln(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(xu(a))a.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(xu(a[0])){let n=[];for(let o=0,c=a.length;o<c;o++)n[o]=a[o].clone();t[i][r]=n}else t[i][r]=a.slice();else t[i][r]=a}}return t}function Li(e){let t={};for(let i=0;i<e.length;i++){let r=ln(e[i]);for(let a in r)t[a]=r[a]}return t}function xu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function dm(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function Mu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:vt.workingColorSpace}var Vr={clone:ln,merge:Li},pm=`void main() {
gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fm=`void main() {
gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ui=class extends sn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pm,this.fragmentShader=fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ln(e.uniforms),this.uniformsGroups=dm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new $e().setHex(r.value);break;case"v2":this.uniforms[i].value=new Je().fromArray(r.value);break;case"v3":this.uniforms[i].value=new q().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ot().fromArray(r.value);break;case"m3":this.uniforms[i].value=new rt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Dt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Su=class extends ui{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},yu=class extends sn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ol,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new va,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mm=class extends yu{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Je(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new $e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},gm=class extends sn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vm=class extends sn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cn(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function co(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var qn=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}n=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let c=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let o=i+n>>>1;e<t[o]?n=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_m=class extends qn{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mh,endingEnd:Mh}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,o=r[a],c=r[n];if(o===void 0)switch(this.getSettings_().endingStart){case Sh:a=e,o=2*t-i;break;case yh:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Sh:n=e,c=2*i-t;break;case yh:n=1,c=i+r[1]-r[0];break;default:n=e-1,c=t}let h=(i-t)*.5,d=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(c-i),this._offsetPrev=a*d,this._offsetNext=n*d}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,d=this._offsetPrev,p=this._offsetNext,g=this._weightPrev,m=this._weightNext,x=(i-t)/(r-t),S=x*x,E=S*x,M=-g*E+2*g*S-g*x,v=(1+g)*E+(-1.5-2*g)*S+(-.5+g)*x+1,b=(-1-m)*E+(1.5+m)*S+.5*x,U=m*E-m*S;for(let A=0;A!==o;++A)a[A]=M*n[d+A]+v*n[h+A]+b*n[c+A]+U*n[p+A];return a}},xm=class extends qn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,d=(i-t)/(r-t),p=1-d;for(let g=0;g!==o;++g)a[g]=n[h+g]*p+n[c+g]*d;return a}},Mm=class extends qn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Sm=class extends qn{interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,d=this.inTangents,p=this.outTangents;if(!d||!p){let x=(i-t)/(r-t),S=1-x;for(let E=0;E!==o;++E)a[E]=n[h+E]*S+n[c+E]*x;return a}let g=o*2,m=e-1;for(let x=0;x!==o;++x){let S=n[h+x],E=n[c+x],M=m*g+x*2,v=p[M],b=p[M+1],U=e*g+x*2,A=d[U],D=d[U+1],P=Tm(i,t,v,A,r);a[x]=Tu(P,S,b,D,E)}return a}};function Tu(e,t,i,r,a){let n=1-e;return n*n*n*t+3*n*n*e*i+3*n*e*e*r+e*e*e*a}function ym(e,t,i,r,a){let n=1-e;return 3*n*n*(i-t)+6*n*e*(r-i)+3*e*e*(a-r)}function Tm(e,t,i,r,a){let n=(e-t)/(a-t);for(let o=0;o<8;o++){let c=Tu(n,t,i,r,a)-e;if(Math.abs(c)<1e-10)break;let h=ym(n,t,i,r,a);if(Math.abs(h)<1e-10)break;n=Math.max(0,Math.min(1,n-c/h))}return n}var _r=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cn(t,this.TimeBufferType),this.values=cn(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:cn(e.times,Array),values:cn(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),co(e.settings)&&(i.settings={inTangents:cn(e.settings.inTangents,Array),outTangents:cn(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Mm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _m(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Sm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Us:t=this.InterpolantFactoryMethodDiscrete;break;case Ul:t=this.InterpolantFactoryMethodLinear;break;case Il:t=this.InterpolantFactoryMethodSmooth;break;case xh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return et("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Us;case this.InterpolantFactoryMethodLinear:return Ul;case this.InterpolantFactoryMethodSmooth:return Il;case this.InterpolantFactoryMethodBezier:return xh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;co(this.settings)&&(Eu(this.settings.inTangents,e),Eu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;co(this.settings)&&(wu(this.settings.inTangents,e),wu(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let o=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*o,n*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let o=0;o!==a;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){tt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(n!==null&&n>c){tt("KeyframeTrack: Out of order keys.",this,o,c,n),e=!1;break}n=c}if(r!==void 0&&cf(r))for(let o=0,c=r.length;o!==c;++o){let h=r[o];if(isNaN(h)){tt("KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Il,a=e.length-1,n=1;for(let o=1;o<a;++o){let c=!1,h=e[o],d=e[o+1];if(h!==d&&(o!==1||h!==e[0]))if(r)c=!0;else{let p=o*i,g=p-i,m=p+i;for(let x=0;x!==i;++x){let S=t[p+x];if(S!==t[g+x]||S!==t[m+x]){c=!0;break}}}if(c){if(o!==n){e[n]=e[o];let p=o*i,g=n*i;for(let m=0;m!==i;++m)t[g+m]=t[p+m]}++n}}if(a>0){e[n]=e[a];for(let o=a*i,c=n*i,h=0;h!==i;++h)t[c+h]=t[o+h];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,co(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Eu(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]+=t}function wu(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}_r.prototype.ValueTypeName="",_r.prototype.TimeBufferType=Float32Array,_r.prototype.ValueBufferType=Float32Array,_r.prototype.DefaultInterpolation=Ul;var Kn=class extends _r{constructor(e,t,i){super(e,t,i)}};Kn.prototype.ValueTypeName="bool",Kn.prototype.ValueBufferType=Array,Kn.prototype.DefaultInterpolation=Us,Kn.prototype.InterpolantFactoryMethodLinear=void 0,Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var Em=class extends _r{constructor(e,t,i,r){super(e,t,i,r)}};Em.prototype.ValueTypeName="color";var wm=class extends _r{constructor(e,t,i,r){super(e,t,i,r)}};wm.prototype.ValueTypeName="number";var bm=class extends qn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),h=e*o;for(let d=h+o;h!==d;h+=4)$r.slerpFlat(a,0,n,h-o,n,h,c);return a}},bu=class extends _r{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new bm(this.times,this.values,this.getValueSize(),e)}};bu.prototype.ValueTypeName="quaternion",bu.prototype.InterpolantFactoryMethodSmooth=void 0;var Zn=class extends _r{constructor(e,t,i){super(e,t,i)}};Zn.prototype.ValueTypeName="string",Zn.prototype.ValueBufferType=Array,Zn.prototype.DefaultInterpolation=Us,Zn.prototype.InterpolantFactoryMethodLinear=void 0,Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var Am=class extends _r{constructor(e,t,i,r){super(e,t,i,r)}};Am.prototype.ValueTypeName="vector";var Rm=class{constructor(e,t,i){let r=this,a=!1,n=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,a===!1&&r.onStart!==void 0&&r.onStart(d,n,o),a=!0},this.itemEnd=function(d){n++,r.onProgress!==void 0&&r.onProgress(d,n,o),n===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,p){return h.push(d,p),this},this.removeHandler=function(d){let p=h.indexOf(d);return p!==-1&&h.splice(p,2),this},this.getHandler=function(d){for(let p=0,g=h.length;p<g;p+=2){let m=h[p],x=h[p+1];if(m.global&&(m.lastIndex=0),m.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cm=new Rm,Pm=class{constructor(e){this.manager=e!==void 0?e:Cm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Pm.DEFAULT_MATERIAL_NAME="__DEFAULT";var pc=class extends Xi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Lm=class extends pc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},fc=new Dt,Au=new q,Ru=new q,Cu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.mapType=Gi,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jn,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Au.setFromMatrixPosition(e.matrixWorld),t.position.copy(Au),Ru.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ru),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){fc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(fc,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,n=r?r.z/a.x:1,o=r?r.w/a.y:1,c=r?r.x/a.x:0,h=r?r.y/a.y:0;e.coordinateSystem===In||e.reversedDepth?t.set(.5*n,0,0,.5*n+c,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):t.set(.5*n,0,0,.5*n+c,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),t.multiply(fc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ho=new q,uo=new $r,xr=new q,Pu=class extends Xi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=or,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ho,uo,xr),xr.x===1&&xr.y===1&&xr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,xr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ho,uo,xr),xr.x===1&&xr.y===1&&xr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,xr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ia=new q,Lu=new Je,Du=new Je,Yi=class extends Pu{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(On*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fn*2*Math.atan(Math.tan(On*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ia.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ia.x,ia.y).multiplyScalar(-e/ia.z),ia.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ia.x,ia.y).multiplyScalar(-e/ia.z)}getViewSize(e,t){return this.getViewBounds(e,Lu,Du),t.subVectors(Du,Lu)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(On*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let c=n.fullWidth,h=n.fullHeight;a+=n.offsetX*r/c,t-=n.offsetY*i/h,r*=n.width/c,i*=n.height/h}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Dm=class extends Cu{constructor(){super(new Yi(90,1,.5,500)),this.isPointLightShadow=!0}},Nm=class extends pc{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Dm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},po=class extends Pu{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,n=a+h*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,n,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Um=class extends Cu{constructor(){super(new po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Im=class extends pc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xi.DEFAULT_UP),this.updateMatrix(),this.target=new Xi,this.shadow=new Um}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},hn=-90,un=1,mc=class extends Xi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Yi(hn,un,e,t);r.layers=this.layers,this.add(r);let a=new Yi(hn,un,e,t);a.layers=this.layers,this.add(a);let n=new Yi(hn,un,e,t);n.layers=this.layers,this.add(n);let o=new Yi(hn,un,e,t);o.layers=this.layers,this.add(o);let c=new Yi(hn,un,e,t);c.layers=this.layers,this.add(c);let h=new Yi(hn,un,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,o,c]=t;for(let h of t)this.remove(h);if(e===or)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===In)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,o,c,h,d]=this.children,p=e.getRenderTarget(),g=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let E=!1;e.isWebGLRenderer===!0?E=e.state.buffers.depth.getReversed():E=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),E&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),E&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,2,r),E&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),E&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),E&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,r),E&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(p,g,m),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Om=class extends Yi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Fm=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Bm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Bm(){this._document.hidden===!1&&this.reset()}var gc="\\[\\]\\.:\\/",zm=new RegExp("["+gc+"]","g"),vc="[^"+gc+"]",km="[^"+gc.replace("\\.","")+"]",Gm=/((?:WC+[\/:])*)/.source.replace("WC",vc),Hm=/(WCOD+)?/.source.replace("WCOD",km),Vm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vc),Wm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vc),Xm=new RegExp("^"+Gm+Hm+Vm+Wm+"$"),jm=["material","materials","bones","map"],fo=["__proto__","constructor","prototype"],Ym=class{constructor(e,t,i){let r=i||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Xt=class An{constructor(t,i,r){this.path=i,this.parsedPath=r||An.parseTrackName(i),this.node=An.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new An.Composite(t,i,r):new An(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zm,"")}static parseTrackName(t){let i=Xm.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);jm.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let o=0;o<n.length;o++){let c=n[o];if(c.name===i||c.uuid===i)return c;let h=r(c.children);if(h)return h}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=An.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(fo.includes(r)||fo.includes(i.objectIndex)||fo.includes(a)||fo.includes(n)){tt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(r){let d=i.objectIndex;switch(r){case"materials":if(!t.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===d){d=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(d!==void 0){if(t[d]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[d]}}let o=t[a];if(o===void 0){let d=i.nodeName;tt("PropertyBinding: Trying to update property for track: "+d+"."+a+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}if(o[n]===void 0){tt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=n}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=a;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=Ym,Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray],Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mS=new Float32Array(1),Nu=class{constructor(t,i,r,a){this.elements=[1,0,0,1],t!==void 0&&this.set(t,i,r,a)}identity(){return this.set(1,0,0,1),this}fromArray(t,i=0){for(let r=0;r<4;r++)this.elements[r]=t[r+i];return this}set(t,i,r,a){let n=this.elements;return n[0]=t,n[2]=i,n[1]=r,n[3]=a,this}};Nu.prototype.isMatrix2=!0;var gS=Nu;function Uu(e,t,i,r){let a=qm(r);switch(i){case vh:return e*t;case As:return e*t/a.components*a.byteLength;case tl:return e*t/a.components*a.byteLength;case ma:return e*t*2/a.components*a.byteLength;case il:return e*t*2/a.components*a.byteLength;case _h:return e*t*3/a.components*a.byteLength;case sr:return e*t*4/a.components*a.byteLength;case rl:return e*t*4/a.components*a.byteLength;case Rs:case Cs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ps:case Ls:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case nl:case ol:return Math.max(e,16)*Math.max(t,8)/4;case al:case sl:return Math.max(e,8)*Math.max(t,8)/2;case ll:case cl:case ul:case dl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case hl:case Ds:case pl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case gl:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case vl:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _l:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case xl:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case yl:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case El:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case wl:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case bl:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Al:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Rl:case Cl:case Pl:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ll:case Dl:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ns:case Nl:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function qm(e){switch(e){case Gi:case ph:return{byteLength:1,components:1};case Un:case fh:case gi:return{byteLength:2,components:1};case Qo:case el:return{byteLength:2,components:4};case nr:case $o:case Hi:return{byteLength:4,components:1};case mh:case gh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}})),typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Iu(){let e=null,t=!1,i=null,r=null;function a(n,o){r=e.requestAnimationFrame(a),i(n,o)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function Km(e){let t=new WeakMap;function i(h,d){let p=h.array,g=h.usage,m=p.byteLength,x=e.createBuffer();e.bindBuffer(d,x),e.bufferData(d,p,g),h.onUploadCallback();let S;if(p instanceof Float32Array)S=e.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)S=e.HALF_FLOAT;else if(p instanceof Uint16Array)S=e.UNSIGNED_SHORT;else if(p instanceof Int16Array)S=e.SHORT;else if(p instanceof Uint32Array)S=e.UNSIGNED_INT;else if(p instanceof Int32Array)S=e.INT;else if(p instanceof Int8Array)S=e.BYTE;else if(p instanceof Uint8Array)S=e.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)S=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:S,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:m}}function r(h,d,p){let g=d.array,m=d.updateRanges;if(e.bindBuffer(p,h),m.length===0)e.bufferSubData(p,0,g);else{m.sort(a);let x=0;for(let S=1;S<m.length;S++){let E=m[x],M=m[S];M.start<=E.start+E.count+1?E.count=Math.max(E.count,M.start+M.count-E.start):(++x,m[x]=M)}m.length=x+1;for(let S=0,E=m.length;S<E;S++){let M=m[S];e.bufferSubData(p,M.start*g.BYTES_PER_ELEMENT,g,M.start,M.count)}d.clearUpdateRanges()}d.onUploadCallback()}function a(h,d){return h.start-d.start}function n(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let d=t.get(h);d&&(e.deleteBuffer(d.buffer),t.delete(h))}function c(h,d){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){let g=t.get(h);(!g||g.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let p=t.get(h);if(p===void 0)t.set(h,i(h,d));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,h,d),p.version=h.version}}return{get:n,remove:o,update:c}}var Zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jm=`#ifdef USE_ALPHAHASH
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
#endif`,$m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qm=`#ifdef USE_ALPHAMAP
uniform sampler2D alphaMap;
#endif`,e0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t0=`#ifdef USE_ALPHATEST
uniform float alphaTest;
#endif`,i0=`#ifdef USE_AOMAP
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
#endif`,r0=`#ifdef USE_AOMAP
uniform sampler2D aoMap;
uniform float aoMapIntensity;
#endif`,a0=`#ifdef USE_BATCHING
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
#endif`,n0=`#ifdef USE_BATCHING
mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
vPosition = vec3( position );
#endif`,o0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
vec3 objectTangent = vec3( tangent.xyz );
#endif`,l0=`float G_BlinnPhong_Implicit( ) {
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
} `,c0=`#ifdef USE_IRIDESCENCE
const mat3 XYZ_TO_REC709 = mat3(
3.2404542, -0.9692660, 0.0556434,
-1.5371385, 1.8760108, -0.2040259,
-0.4985314, 0.0415560, 1.0572252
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
vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) ); vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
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
#endif`,h0=`#ifdef USE_BUMPMAP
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
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
varying vec3 vClipPosition;
uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
varying vec3 vClipPosition;
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
varying vec4 vColor;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
varying vec4 vColor;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,x0=`#define PI 3.141592653589793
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
} `,M0=`vec3 transformedNormal = objectNormal;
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
#endif`,S0=`#ifdef USE_DISPLACEMENTMAP
uniform sampler2D displacementMap;
uniform float displacementScale;
uniform float displacementBias;
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T0=`#ifdef USE_EMISSIVEMAP
vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
emissiveColor = sRGBTransferEOTF( emissiveColor );
#endif
totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E0=`#ifdef USE_EMISSIVEMAP
uniform sampler2D emissiveMap;
#endif`,w0="gl_FragColor = linearToOutputTexel( gl_FragColor );",b0=`vec4 LinearTransferOETF( in vec4 value ) {
return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A0=`#ifdef USE_ENVMAP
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
#endif`,R0=`#ifdef USE_ENVMAP
uniform float envMapIntensity;
uniform mat3 envMapRotation;
uniform samplerCube envMap;
#ifdef ENVMAP_TYPE_PMREM
float roughnessToMip( const in float roughness ) {
float r = clamp( roughness, 0.0, 1.0 );
return ENVMAP_MAX_LOD * r * ( 2.0 - r );
}
#endif
#endif`,C0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_ENVMAP
#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
#define ENV_WORLDPOS
#endif
#ifdef ENV_WORLDPOS
varying vec3 vWorldPosition;
#else
varying vec3 vReflect;
uniform float refractionRatio;
#endif
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N0=`#ifdef USE_FOG
varying float vFogDepth;
#endif`,U0=`#ifdef USE_FOG
#ifdef FOG_EXP2
float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
#else
float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
#endif
gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,I0=`#ifdef USE_FOG
uniform vec3 fogColor;
varying float vFogDepth;
#ifdef FOG_EXP2
uniform float fogDensity;
#else
uniform float fogNear;
uniform float fogFar;
#endif
#endif`,O0=`#ifdef USE_GRADIENTMAP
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
}`,F0=`#ifdef USE_LIGHTMAP
uniform sampler2D lightMap;
uniform float lightMapIntensity;
#endif`,B0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z0=`varying vec3 vViewPosition;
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
#define RE_Direct RE_Direct_Lambert
#define RE_IndirectDiffuse RE_IndirectDiffuse_Lambert`,k0=`uniform bool receiveShadow;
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
uniform sampler2D ltc_1; uniform sampler2D ltc_2;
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
#include <lightprobes_pars_fragment>`,G0=`#ifdef USE_ANISOTROPY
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
#endif`,H0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,V0=`varying vec3 vViewPosition;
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
#define RE_Direct RE_Direct_Toon
#define RE_IndirectDiffuse RE_IndirectDiffuse_Toon`,W0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X0=`varying vec3 vViewPosition;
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
#define RE_Direct RE_Direct_BlinnPhong
#define RE_IndirectDiffuse RE_IndirectDiffuse_BlinnPhong`,j0=`PhysicalMaterial material;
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
material.clearcoat = saturate( material.clearcoat ); material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
#endif`,Y0=`uniform sampler2D dfgLUT;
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
vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619; vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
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
rectCoords[ 0 ] = lightPos + halfWidth - halfHeight; rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
vec2 uv = LTC_Uv( normal, viewDir, roughness );
vec4 t1 = textureLod( ltc_1, uv, 0.0 );
vec4 t2 = textureLod( ltc_2, uv, 0.0 );
mat3 mInv = mat3(
vec3( t1.x, 0, t1.y ),
vec3( 0, 1, 0 ),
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
vec3( 0, 1, 0 ),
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
#define RE_Direct RE_Direct_Physical
#define RE_Direct_RectArea RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
vec3 a = 2.0404 * albedo - 0.3324;
vec3 b = - 4.7951 * albedo + 0.6417;
vec3 c = 2.7552 * albedo + 0.6903;
return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,q0=`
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
#endif`,K0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Z0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
float nz = res.z;
float paddedSlices = nz + 2.0;
float atlasDepth = 7.0 * paddedSlices;
float uvZBase = uvw.z * nz + 1.0;
vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase ) / atlasDepth ), 0.0 );
vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + paddedSlices ) / atlasDepth ), 0.0 );
vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices ) / atlasDepth ), 0.0 );
vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices ) / atlasDepth ), 0.0 );
vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices ) / atlasDepth ), 0.0 );
vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices ) / atlasDepth ), 0.0 );
vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices ) / atlasDepth ), 0.0 );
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
#endif`,$0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
uniform float logDepthBufFC;
varying float vFragDepth;
varying float vIsPerspective;
#endif`,eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
varying float vFragDepth;
varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
vFragDepth = 1.0 + gl_Position.w;
vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ig=`#ifdef USE_MAP
vec4 sampledDiffuseColor = texture2D( map, vMapUv );
#ifdef DECODE_VIDEO_TEXTURE
sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
#endif
diffuseColor *= sampledDiffuseColor;
#endif`,rg=`#ifdef USE_MAP
uniform sampler2D map;
#endif`,ag=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ng=`#if defined( USE_POINTS_UV )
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
#endif`,sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
metalnessFactor *= texelMetalness.b;
#endif`,og=`#ifdef USE_METALNESSMAP
uniform sampler2D metalnessMap;
#endif`,lg=`#ifdef USE_INSTANCING_MORPH
float morphTargetInfluences[ MORPHTARGETS_COUNT ];
float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
morphTargetInfluences[i] = texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
}
#endif`,cg=`#if defined( USE_MORPHCOLORS )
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
#endif`,hg=`#ifdef USE_MORPHNORMALS
objectNormal *= morphTargetBaseInfluence;
for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
}
#endif`,ug=`#ifdef USE_MORPHTARGETS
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
#endif`,dg=`#ifdef USE_MORPHTARGETS
transformed *= morphTargetBaseInfluence;
for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
}
#endif`,pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mg=`#ifndef FLAT_SHADED
varying vec3 vNormal;
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif`,gg=`#ifndef FLAT_SHADED
varying vec3 vNormal;
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif`,vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_g=`#ifdef USE_NORMALMAP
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
#endif`,xg=`#ifdef USE_CLEARCOAT
vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mg=`#ifdef USE_CLEARCOAT_NORMALMAP
vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
clearcoatMapN.xy *= clearcoatNormalScale;
clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sg=`#ifdef USE_CLEARCOATMAP
uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
uniform sampler2D clearcoatNormalMap;
uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
uniform sampler2D clearcoatRoughnessMap;
#endif`,yg=`#ifdef USE_IRIDESCENCEMAP
uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
uniform sampler2D iridescenceThicknessMap;
#endif`,Tg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wg=`#ifdef PREMULTIPLIED_ALPHA
gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ag=`#ifdef DITHERING
gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rg=`#ifdef DITHERING
vec3 dithering( vec3 color ) {
float grid_position = rand( gl_FragCoord.xy );
vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
return color + dither_shift_RGB;
}
#endif`,Cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
roughnessFactor *= texelRoughness.g;
#endif`,Pg=`#ifdef USE_ROUGHNESSMAP
uniform sampler2D roughnessMap;
#endif`,Lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ng=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ug=`float getShadowMask() {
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
}`,Ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Og=`#ifdef USE_SKINNING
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
#endif`,Fg=`#ifdef USE_SKINNING
vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
vec4 skinned = vec4( 0.0 );
skinned += boneMatX * skinVertex * skinWeight.x;
skinned += boneMatY * skinVertex * skinWeight.y;
skinned += boneMatZ * skinVertex * skinWeight.z;
skinned += boneMatW * skinVertex * skinWeight.w;
transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bg=`#ifdef USE_SKINNING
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
#endif`,zg=`float specularStrength;
#ifdef USE_SPECULARMAP
vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
specularStrength = texelSpecular.r;
#else
specularStrength = 1.0;
#endif`,kg=`#ifdef USE_SPECULARMAP
uniform sampler2D specularMap;
#endif`,Gg=`#if defined( TONE_MAPPING )
gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hg=`#ifndef saturate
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
vec3( 0.59719, 0.07600, 0.02840 ), vec3( 0.35458, 0.90834, 0.13383 ),
vec3( 0.04823, 0.01566, 0.83777 )
);
const mat3 ACESOutputMat = mat3(
vec3( 1.60475, -0.10208, -0.00327 ), vec3( -0.53108, 1.10813, -0.07276 ),
vec3( -0.07367, -0.00605, 1.07602 )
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
const float AgxMinEv = - 12.47393; const float AgxMaxEv = 4.026069;
color *= toneMappingExposure;
color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
color = AgXInsetMatrix * color;
color = max( color, 1e-10 ); color = log2( color );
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vg=`#ifdef USE_TRANSMISSION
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
#endif`,Wg=`#ifdef USE_TRANSMISSION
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
return ( 1.0 / 6.0 ) * ( a * a * ( 3.0 * a - 6.0 ) + 4.0 );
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
vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance ); return transmittance;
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
vec4 worldPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
worldPosition = batchingMatrix * worldPosition;
#endif
#ifdef USE_INSTANCING
worldPosition = instanceMatrix * worldPosition;
#endif
worldPosition = modelMatrix * worldPosition;
#endif`,Kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zg=`uniform sampler2D t2D;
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
vWorldDirection = transformDirection( position, modelMatrix );
#include <begin_vertex>
#include <project_vertex>
gl_Position.z = gl_Position.w;
}`,$g=`uniform float backgroundBlurriness;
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
vWorldDirection = transformDirection( position, modelMatrix );
#include <begin_vertex>
#include <project_vertex>
gl_Position.z = gl_Position.w;
}`,ev=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
gl_FragColor = texColor;
gl_FragColor.a *= opacity;
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,tv=`#include <common>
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
}`,iv=`#if DEPTH_PACKING == 3200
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
}`,rv=`#define DISTANCE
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
}`,av=`#define DISTANCE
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
vWorldDirection = transformDirection( position, modelMatrix );
#include <begin_vertex>
#include <project_vertex>
}`,sv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
vec3 direction = normalize( vWorldDirection );
vec2 sampleUV = equirectUv( direction );
gl_FragColor = texture2D( tEquirect, sampleUV );
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,ov=`uniform float scale;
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
}`,lv=`uniform vec3 diffuse;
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
}`,cv=`#include <common>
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
}`,hv=`uniform vec3 diffuse;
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
}`,uv=`#define LAMBERT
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
}`,dv=`#define LAMBERT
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
}`,pv=`#define MATCAP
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
}`,fv=`#define MATCAP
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
}`,mv=`#define NORMAL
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
}`,gv=`#define NORMAL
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
}`,vv=`#define PHONG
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
}`,_v=`#define PHONG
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
}`,xv=`#define STANDARD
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
}`,Mv=`#define STANDARD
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
}`,Sv=`#define TOON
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
}`,yv=`#define TOON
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
}`,Tv=`uniform float size;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,wv=`#include <common>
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
}`,bv=`uniform vec3 color;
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
}`,Av=`uniform float rotation;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:Zm,alphahash_pars_fragment:Jm,alphamap_fragment:$m,alphamap_pars_fragment:Qm,alphatest_fragment:e0,alphatest_pars_fragment:t0,aomap_fragment:i0,aomap_pars_fragment:r0,batching_pars_vertex:a0,batching_vertex:n0,begin_vertex:s0,beginnormal_vertex:o0,bsdfs:l0,iridescence_fragment:c0,bumpmap_pars_fragment:h0,clipping_planes_fragment:u0,clipping_planes_pars_fragment:d0,clipping_planes_pars_vertex:p0,clipping_planes_vertex:f0,color_fragment:m0,color_pars_fragment:g0,color_pars_vertex:v0,color_vertex:_0,common:x0,defaultnormal_vertex:M0,displacementmap_pars_vertex:S0,displacementmap_vertex:y0,emissivemap_fragment:T0,emissivemap_pars_fragment:E0,colorspace_fragment:w0,colorspace_pars_fragment:b0,envmap_fragment:A0,envmap_common_pars_fragment:R0,envmap_pars_fragment:C0,envmap_pars_vertex:P0,envmap_physical_pars_fragment:G0,envmap_vertex:L0,fog_vertex:D0,fog_pars_vertex:N0,fog_fragment:U0,fog_pars_fragment:I0,gradientmap_pars_fragment:O0,lightmap_pars_fragment:F0,lights_lambert_fragment:B0,lights_lambert_pars_fragment:z0,lights_pars_begin:k0,lights_toon_fragment:H0,lights_toon_pars_fragment:V0,lights_phong_fragment:W0,lights_phong_pars_fragment:X0,lights_physical_fragment:j0,lights_physical_pars_fragment:Y0,lights_fragment_begin:q0,lights_fragment_maps:K0,lights_fragment_end:Z0,lightprobes_pars_fragment:J0,logdepthbuf_fragment:$0,logdepthbuf_pars_fragment:Q0,logdepthbuf_pars_vertex:eg,logdepthbuf_vertex:tg,map_fragment:ig,map_pars_fragment:rg,map_particle_fragment:ag,map_particle_pars_fragment:ng,metalnessmap_fragment:sg,metalnessmap_pars_fragment:og,morphinstance_vertex:lg,morphcolor_vertex:cg,morphnormal_vertex:hg,morphtarget_pars_vertex:ug,morphtarget_vertex:dg,normal_fragment_begin:pg,normal_fragment_maps:fg,normal_pars_fragment:mg,normal_pars_vertex:gg,normal_vertex:vg,normalmap_pars_fragment:_g,clearcoat_normal_fragment_begin:xg,clearcoat_normal_fragment_maps:Mg,clearcoat_pars_fragment:Sg,iridescence_pars_fragment:yg,opaque_fragment:Tg,packing:Eg,premultiplied_alpha_fragment:wg,project_vertex:bg,dithering_fragment:Ag,dithering_pars_fragment:Rg,roughnessmap_fragment:Cg,roughnessmap_pars_fragment:Pg,shadowmap_pars_fragment:Lg,shadowmap_pars_vertex:Dg,shadowmap_vertex:Ng,shadowmask_pars_fragment:Ug,skinbase_vertex:Ig,skinning_pars_vertex:Og,skinning_vertex:Fg,skinnormal_vertex:Bg,specularmap_fragment:zg,specularmap_pars_fragment:kg,tonemapping_fragment:Gg,tonemapping_pars_fragment:Hg,transmission_fragment:Vg,transmission_pars_fragment:Wg,uv_pars_fragment:Xg,uv_pars_vertex:jg,uv_vertex:Yg,worldpos_vertex:qg,background_vert:Kg,background_frag:Zg,backgroundCube_vert:Jg,backgroundCube_frag:$g,cube_vert:Qg,cube_frag:ev,depth_vert:tv,depth_frag:iv,distance_vert:rv,distance_frag:av,equirect_vert:nv,equirect_frag:sv,linedashed_vert:ov,linedashed_frag:lv,meshbasic_vert:cv,meshbasic_frag:hv,meshlambert_vert:uv,meshlambert_frag:dv,meshmatcap_vert:pv,meshmatcap_frag:fv,meshnormal_vert:mv,meshnormal_frag:gv,meshphong_vert:vv,meshphong_frag:_v,meshphysical_vert:xv,meshphysical_frag:Mv,meshtoon_vert:Sv,meshtoon_frag:yv,points_vert:Tv,points_frag:Ev,shadow_vert:wv,shadow_frag:bv,sprite_vert:Av,sprite_frag:Rv},_c=class extends vi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new fu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`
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
`},r=new Yn(5,5,5),a=new ui({name:"CubemapFromEquirect",uniforms:ln(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kt,blending:br});a.uniforms.tEquirect.value=t;let n=new Ui(r,a),o=t.minFilter;return t.minFilter===Zr&&(t.minFilter=Si),new mc(1,10,this).update(e,n),t.minFilter=o,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},Ou=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new mc(1,10,null),this._boxMesh=new Ui(new Yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Kr||e.mapping===fa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let n=e.width>>t;e.viewport.set(0,0,n,n),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function mo(e,t,i){return new _c(e,{minFilter:Zr,generateMipmaps:t,type:gi,colorSpace:Is,depthBuffer:i})}function dn(e,t,i){return new ui({name:e,uniforms:t,vertexShader:lt.cube_vert,fragmentShader:i,side:Kt,blending:br,depthTest:!1,depthWrite:!1})}function Fu(e){return dn(e+"EquirectangularToCubemap",{envMap:{value:null}},`
varying vec3 vWorldDirection;
uniform sampler2D envMap;
#include <common>
void main() {
vec3 direction = normalize( vWorldDirection );
vec3 dx = dFdx( direction ) * 0.25;
vec3 dy = dFdy( direction ) * 0.25;
vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
gl_FragColor = vec4( color * 0.25, 1.0 );
}
`)}function Bu(e){return dn(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`
varying vec3 vWorldDirection;
uniform samplerCube envMap;
uniform float flipEnvMap;
void main() {
gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );
}
`)}var Cv=256,zu=256,Pv=512,Lv=class{constructor(e){this._cubeMapGenerator=new Ou(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,n=Math.min(Math.max(Bs(6/a),16),Cv),o=Math.min(2*n,zu),c=2/o,h=2/n,d=Math.max(Math.sqrt(Math.max(a*a-h*h/3-c*c/6,0)),.25*h);i!==null&&i.width!==n&&(i.dispose(),i=null),i===null&&(i=mo(n,!1,!1),i.texture.minFilter=Si);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Dv());let g=this._blurMaterial.uniforms;return g.envMap.value=p.texture,g.falloff.value=-.5/(d*d),g.level.value=Math.log2(p.width/o),g.sourceSize.value=o,g.radius.value=n>16?Math.ceil(4*d/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Kr||e.mapping===fa?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Bs(i),zu),Pv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=mo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Dv(){return dn("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`
#include <common>
uniform samplerCube envMap;
uniform float falloff;
uniform float level;
uniform int sourceSize;
uniform int radius;
varying vec3 vWorldDirection;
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
if ( j > 0 ) {
color += weight * sampleSource( row - dy );
weightSum += weight;
}
}
}
} else {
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
`)}var Re={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Mr={basic:{uniforms:Li([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:Li([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:Li([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:Li([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:Li([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new $e(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:Li([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:Li([Re.points,Re.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:Li([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:Li([Re.common,Re.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:Li([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:Li([Re.sprite,Re.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:Li([Re.common,Re.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:Li([Re.lights,Re.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Mr.physical={uniforms:Li([Mr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var go={r:0,b:0,g:0},Nv=new Dt,ku=new rt;ku.set(-1,0,0,0,1,0,0,0,1);function Uv(e,t,i,r,a,n){let o=new $e(0),c=a===!0?0:1,h,d,p=null,g=0,m=null,x=new WeakMap,S=null;function E(D){let P=D.isScene===!0?D.background:null;if(P&&P.isTexture){let f=P.mapping;(f===Kr||f===fa||f===ws||f===bs)&&D.backgroundBlurriness>0&&P.isPMREMTexture===!1?P=M(D):P=t.get(P)}return P}function M(D){let P=D.background,f=x.get(D);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},x.set(D,f));let w=D.backgroundBlurriness;if(f.texture!==P||f.version!==P.pmremVersion||f.blurriness!==w){let N=P.image;if(!(N&&(P.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;S===null&&(S=new Lv(e)),f.renderTarget=S.fromTexture(P,w,f.renderTarget),f.texture!==P&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),P.addEventListener("dispose",f.onTextureDispose),f.texture=P),f.version=P.pmremVersion,f.blurriness=w}return f.renderTarget.texture}function v(D){let P=!1,f=E(D);f===null?U(o,c):f&&f.isColor&&(U(f,1),P=!0);let w=e.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,n):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(e.autoClear||P)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function b(D,P){let f=E(P);f&&f.isCubeTexture?(d===void 0&&(d=new Ui(new Yn(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:ln(Mr.backgroundCube.uniforms),vertexShader:Mr.backgroundCube.vertexShader,fragmentShader:Mr.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(w,N,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),d.material.uniforms.envMap.value=f,d.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Nv.makeRotationFromEuler(P.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(ku),d.material.toneMapped=vt.getTransfer(f.colorSpace)!==At,(p!==f||g!==f.version||m!==e.toneMapping)&&(d.material.needsUpdate=!0,p=f,g=f.version,m=e.toneMapping),d.layers.enableAll(),D.unshift(d,d.geometry,d.material,0,0,null)):f&&f.isTexture&&(h===void 0&&(h=new Ui(new dc(2,2),new ui({name:"BackgroundMaterial",uniforms:ln(Mr.background.uniforms),vertexShader:Mr.background.vertexShader,fragmentShader:Mr.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=f,h.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,h.material.toneMapped=vt.getTransfer(f.colorSpace)!==At,f.matrixAutoUpdate===!0&&f.updateMatrix(),h.material.uniforms.uvTransform.value.copy(f.matrix),(p!==f||g!==f.version||m!==e.toneMapping)&&(h.material.needsUpdate=!0,p=f,g=f.version,m=e.toneMapping),h.layers.enableAll(),D.unshift(h,h.geometry,h.material,0,0,null))}function U(D,P){D.getRGB(go,Mu(e)),i.buffers.color.setClear(go.r,go.g,go.b,P,n)}function A(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),x=new WeakMap,S!==null&&(S.dispose(),S=null)}return{getClearColor:function(){return o},setClearColor:function(D,P=1){o.set(D),c=P,U(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(D){c=D,U(o,c)},render:v,addToRenderList:b,dispose:A}}function Iv(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=m(null),n=a,o=!1;function c(z,Y,V,K,Z){let fe=!1,ee=g(z,K,V,Y);n!==ee&&(n=ee,d(n.object)),fe=x(z,K,V,Z),fe&&S(z,K,V,Z),Z!==null&&t.update(Z,e.ELEMENT_ARRAY_BUFFER),(fe||o)&&(o=!1,A(z,Y,V,K),Z!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function h(){return e.createVertexArray()}function d(z){return e.bindVertexArray(z)}function p(z){return e.deleteVertexArray(z)}function g(z,Y,V,K){let Z=K.wireframe===!0,fe=r[Y.id];fe===void 0&&(fe={},r[Y.id]=fe);let ee=z.isInstancedMesh===!0?z.id:0,he=fe[ee];he===void 0&&(he={},fe[ee]=he);let re=he[V.id];re===void 0&&(re={},he[V.id]=re);let se=re[Z];return se===void 0&&(se=m(h()),re[Z]=se),se}function m(z){let Y=[],V=[],K=[];for(let Z=0;Z<i;Z++)Y[Z]=0,V[Z]=0,K[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:V,attributeDivisors:K,object:z,attributes:{},index:null}}function x(z,Y,V,K){let Z=n.attributes,fe=Y.attributes,ee=0,he=V.getAttributes();for(let re in he)if(he[re].location>=0){let se=Z[re],Be=fe[re];if(Be===void 0&&(re==="instanceMatrix"&&z.instanceMatrix&&(Be=z.instanceMatrix),re==="instanceColor"&&z.instanceColor&&(Be=z.instanceColor)),se===void 0||se.attribute!==Be||Be&&se.data!==Be.data)return!0;ee++}return n.attributesNum!==ee||n.index!==K}function S(z,Y,V,K){let Z={},fe=Y.attributes,ee=0,he=V.getAttributes();for(let re in he)if(he[re].location>=0){let se=fe[re];se===void 0&&(re==="instanceMatrix"&&z.instanceMatrix&&(se=z.instanceMatrix),re==="instanceColor"&&z.instanceColor&&(se=z.instanceColor));let Be={};Be.attribute=se,se&&se.data&&(Be.data=se.data),Z[re]=Be,ee++}n.attributes=Z,n.attributesNum=ee,n.index=K}function E(){let z=n.newAttributes;for(let Y=0,V=z.length;Y<V;Y++)z[Y]=0}function M(z){v(z,0)}function v(z,Y){let V=n.newAttributes,K=n.enabledAttributes,Z=n.attributeDivisors;V[z]=1,K[z]===0&&(e.enableVertexAttribArray(z),K[z]=1),Z[z]!==Y&&(e.vertexAttribDivisor(z,Y),Z[z]=Y)}function b(){let z=n.newAttributes,Y=n.enabledAttributes;for(let V=0,K=Y.length;V<K;V++)Y[V]!==z[V]&&(e.disableVertexAttribArray(V),Y[V]=0)}function U(z,Y,V,K,Z,fe,ee){ee===!0?e.vertexAttribIPointer(z,Y,V,Z,fe):e.vertexAttribPointer(z,Y,V,K,Z,fe)}function A(z,Y,V,K){E();let Z=K.attributes,fe=V.getAttributes(),ee=Y.defaultAttributeValues;for(let he in fe){let re=fe[he];if(re.location>=0){let se=Z[he];if(se===void 0&&(he==="instanceMatrix"&&z.instanceMatrix&&(se=z.instanceMatrix),he==="instanceColor"&&z.instanceColor&&(se=z.instanceColor)),se!==void 0){let Be=se.normalized,We=se.itemSize,oe=t.get(se);if(oe===void 0)continue;let Me=oe.buffer,De=oe.type,Xe=oe.bytesPerElement,He=De===e.INT||De===e.UNSIGNED_INT||se.gpuType===$o;if(se.isInterleavedBufferAttribute){let Te=se.data,at=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,_t=se.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let qe=0;qe<re.locationSize;qe++)v(re.location+qe,Te.meshPerAttribute);z.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let qe=0;qe<re.locationSize;qe++)M(re.location+qe);e.bindBuffer(e.ARRAY_BUFFER,Me);for(let qe=0;qe<re.locationSize;qe++)U(re.location+qe,We/re.locationSize,De,Be,at*Xe,(_t+We/re.locationSize*qe)*Xe,He)}else{if(se.isInstancedBufferAttribute){for(let Te=0;Te<re.locationSize;Te++)v(re.location+Te,se.meshPerAttribute);z.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Te=0;Te<re.locationSize;Te++)M(re.location+Te);e.bindBuffer(e.ARRAY_BUFFER,Me);for(let Te=0;Te<re.locationSize;Te++)U(re.location+Te,We/re.locationSize,De,Be,We*Xe,We/re.locationSize*Te*Xe,He)}}else if(ee!==void 0){let Be=ee[he];if(Be!==void 0)switch(Be.length){case 2:e.vertexAttrib2fv(re.location,Be);break;case 3:e.vertexAttrib3fv(re.location,Be);break;case 4:e.vertexAttrib4fv(re.location,Be);break;default:e.vertexAttrib1fv(re.location,Be)}}}}b()}function D(){N();for(let z in r){let Y=r[z];for(let V in Y){let K=Y[V];for(let Z in K){let fe=K[Z];for(let ee in fe)p(fe[ee].object),delete fe[ee];delete K[Z]}}delete r[z]}}function P(z){if(r[z.id]===void 0)return;let Y=r[z.id];for(let V in Y){let K=Y[V];for(let Z in K){let fe=K[Z];for(let ee in fe)p(fe[ee].object),delete fe[ee];delete K[Z]}}delete r[z.id]}function f(z){for(let Y in r){let V=r[Y];for(let K in V){let Z=V[K];if(Z[z.id]===void 0)continue;let fe=Z[z.id];for(let ee in fe)p(fe[ee].object),delete fe[ee];delete Z[z.id]}}}function w(z){for(let Y in r){let V=r[Y],K=z.isInstancedMesh===!0?z.id:0,Z=V[K];if(Z!==void 0){for(let fe in Z){let ee=Z[fe];for(let he in ee)p(ee[he].object),delete ee[he];delete Z[fe]}delete V[K],Object.keys(V).length===0&&delete r[Y]}}}function N(){B(),o=!0,n!==a&&(n=a,d(n.object))}function B(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:c,reset:N,resetDefaultState:B,dispose:D,releaseStatesOfGeometry:P,releaseStatesOfObject:w,releaseStatesOfProgram:f,initAttributes:E,enableAttribute:M,disableUnusedAttributes:b}}function Ov(e,t,i){let r;function a(h){r=h}function n(h,d){e.drawArrays(r,h,d),i.update(d,r,1)}function o(h,d,p){p!==0&&(e.drawArraysInstanced(r,h,d,p),i.update(d,r,p))}function c(h,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,h,0,d,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];i.update(g,r,1)}this.setMode=a,this.render=n,this.renderInstances=o,this.renderMultiDraw=c}function Fv(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(f){return!(f!==sr&&r.convert(f)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(f){let w=f===gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==Gi&&f!==Hi&&!w&&r.convert(f)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function h(f){if(f==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=i.precision!==void 0?i.precision:"highp",p=h(d);p!==d&&(et("WebGLRenderer:",d,"not supported, using",p,"instead."),d=p);let g=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.logarithmicDepthBuffer===!0&&g===!1;i.reversedDepthBuffer===!0&&g===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&g===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=e.getParameter(e.MAX_TEXTURE_SIZE),M=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),v=e.getParameter(e.MAX_VERTEX_ATTRIBS),b=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),U=e.getParameter(e.MAX_VARYING_VECTORS),A=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),D=e.getParameter(e.MAX_SAMPLES),P=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:c,precision:d,logarithmicDepthBuffer:m,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:S,maxTextureSize:E,maxCubemapSize:M,maxAttributes:v,maxVertexUniforms:b,maxVaryings:U,maxFragmentUniforms:A,maxSamples:D,samples:P}}function Bv(e){let t=this,i=null,r=0,a=!1,n=!1,o=new Gr,c=new rt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(g,m){let x=g.length!==0||m||r!==0||a;return a=m,r=g.length,x},this.beginShadows=function(){n=!0,p(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(g,m){i=p(g,m,0)},this.setState=function(g,m,x){let S=g.clippingPlanes,E=g.clipIntersection,M=g.clipShadows,v=e.get(g);if(!a||S===null||S.length===0||n&&!M)n?p(null):d();else{let b=n?0:r,U=b*4,A=v.clippingState||null;h.value=A,A=p(S,m,U,x);for(let D=0;D!==U;++D)A[D]=i[D];v.clippingState=A,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=b}};function d(){h.value!==i&&(h.value=i,h.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function p(g,m,x,S){let E=g!==null?g.length:0,M=null;if(E!==0){if(M=h.value,S!==!0||M===null){let v=x+E*4,b=m.matrixWorldInverse;c.getNormalMatrix(b),(M===null||M.length<v)&&(M=new Float32Array(v));for(let U=0,A=x;U!==E;++U,A+=4)o.copy(g[U]).applyMatrix4(b,c),o.normal.toArray(M,A),M[A+3]=o.constant}h.value=M,h.needsUpdate=!0}return t.numPlanes=E,t.numIntersection=0,M}}var Gu=256,zv=3,kv=20,Hu=256,Vu=16,Gv=3,Hv=new q,Vv=new $e,xc=class qp{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ou(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,n={}){let{size:o=256,position:c=Hv}=n,h=this._renderer;this._setSize(o);let d=this._allocateTarget(),p=this._getSourceTarget(!0);i>0&&(p.texture.mipmapsAutoUpdate=!1);let g=h.autoClear,m=h.autoClearColor,x=h.autoClearDepth,S=h.autoClearStencil,E=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,E===null&&(t.background=h.getClearColor(Vv));let M=new mc(r,a,p);return M.position.copy(c),M.update(h,t),h.autoClear=g,h.autoClearColor=m,h.autoClearDepth=x,h.autoClearStencil=S,t.background=E,i>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(d,i)),this._applyPMREM(d),d}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(Gu,Bs(t))}_fromTexture(t,i){t.mapping===Kr||t.mapping===fa?this._setSize(t.image.length===0?Gu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=mo(t,!1,!1),r=Math.log2(t)-zv;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=mo(i,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Wv(),this._integrationMaterial=Xv());let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(i/Vu);for(let o=0;o<=r;o++){let c=qp.lodToRoughness(o,r);if(o>r-Gv)n.roughness.value=c,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let h=c>0?Math.log2(i)+.5*Math.log2(6/(Hu*Math.pow(c,4)))+.5:0;a.roughness.value=c,a.lodBias.value=h,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=jv());let r=this._blurMaterial,a=r.uniforms,n=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=n.texture,this._cubeMapGenerator.render(t,0,r),a.envMap.value=t.texture,this._cubeMapGenerator.render(n,0,r)}};function Wv(){return dn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`
#define GGX_SAMPLES ${Hu}u
varying vec3 vWorldDirection;
uniform samplerCube envMap;
uniform float roughness;
uniform float lodBias;
#include <common>
float radicalInverse_VdC( uint bits ) {
bits = ( bits << 16u ) | ( bits >> 16u );
bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
return float( bits ) * 2.3283064365386963e-10;
}
vec2 hammersley( uint i, uint N ) {
return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );
}
void main() {
vec3 N = normalize( vWorldDirection );
if ( roughness < 0.001 ) {
gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
return;
}
float alpha = roughness * roughness;
float alpha2 = alpha * alpha;
vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
vec3 tangent = normalize( cross( up, N ) );
vec3 bitangent = cross( N, tangent );
vec3 prefilteredColor = vec3( 0.0 );
float totalWeight = 0.0;
for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {
vec2 Xi = hammersley( i, GGX_SAMPLES );
float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;
if ( NdotL > 0.0 ) {
float phi = 2.0 * PI * Xi.y;
float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;
float d = alpha2 * invQ;
float lod = max( log2( d ) + lodBias, 0.0 );
prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
totalWeight += NdotL;
}
}
gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );
}
`)}function Xv(){return dn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vu}},`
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
for ( int face = 0; face < 3; face ++ ) {
for ( int y = 0; y < sourceSize; y ++ ) {
for ( int x = 0; x < sourceSize; x ++ ) {
vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );
float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
float NdotL = dot( N, texelDirection );
texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
NdotL = abs( NdotL ) * invDistance;
float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );
prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
totalWeight += weight;
}
}
}
gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );
}
`)}function jv(){return dn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`
#define SAMPLES ${kv}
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
float thetaMax = min( 3.0 * sigma, PI );
float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );
vec3 accumColor = vec3( 0.0 );
float accumWeight = 0.0;
for ( int i = 0; i < SAMPLES; i ++ ) {
float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
float phi = float( i ) * GOLDEN_ANGLE;
vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;
float weight = sin( theta ) / theta;
accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
accumWeight += weight;
}
gl_FragColor = vec4( accumColor / accumWeight, 1.0 );
}
`)}function Yv(e){let t=new WeakMap,i=new WeakMap,r=null;function a(m,x=!1){return m==null?null:x?o(m):n(m)}function n(m){if(m&&m.isTexture){let x=m.mapping;if(x===ws||x===bs)if(t.has(m)){let S=t.get(m).texture;return c(S,m.mapping)}else{let S=m.image;if(S&&S.height>0){let E=new _c(S.height);return E.fromEquirectangularTexture(e,m),t.set(m,E),m.addEventListener("dispose",d),c(E.texture,m.mapping)}else return null}}return m}function o(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let x=m.mapping,S=x===ws||x===bs,E=x===Kr||x===fa;if(S||E){let M=i.get(m),v=M!==void 0?M.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==v)return r===null&&(r=new xc(e)),M=S?r.fromEquirectangular(m,M):r.fromCubemap(m,M),M.texture.pmremVersion=m.pmremVersion,i.set(m,M),M.texture;if(M!==void 0)return M.texture;{let b=m.image;return S&&b&&b.height>0||E&&b&&h(b)?(r===null&&(r=new xc(e)),M=S?r.fromEquirectangular(m):r.fromCubemap(m),M.texture.pmremVersion=m.pmremVersion,i.set(m,M),m.addEventListener("dispose",p),M.texture):null}}}return m}function c(m,x){return x===ws?m.mapping=Kr:x===bs&&(m.mapping=fa),m}function h(m){let x=0,S=6;for(let E=0;E<S;E++)m[E]!==void 0&&x++;return x===S}function d(m){let x=m.target;x.removeEventListener("dispose",d);let S=t.get(x);S!==void 0&&(t.delete(x),S.dispose())}function p(m){let x=m.target;x.removeEventListener("dispose",p);let S=i.get(x);S!==void 0&&(i.delete(x),S.dispose())}function g(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:g}}function qv(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&Qi("WebGLRenderer: "+r+" extension not supported."),a}}}function Kv(e,t,i,r){let a={},n=new WeakMap,o=new FinalizationRegistry(S=>delete a[S]);function c(S){h(S.target)}function h(S){S.index!==null&&t.remove(S.index);for(let M in S.attributes)t.remove(S.attributes[M]);S.removeEventListener("dispose",c),delete a[S.id],o.unregister(S);let E=n.get(S);E&&(t.remove(E),n.delete(S)),r.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,i.memory.geometries--}function d(S,E){return a[E.id]!==void 0||(E.addEventListener("dispose",c),a[E.id]=new WeakRef(E),o.register(E,E.id,E),i.memory.geometries++),E}function p(S){let E=S.attributes;for(let M in E)t.update(E[M],e.ARRAY_BUFFER)}function g(S){let E=S.index,M=S.attributes.position,v=0;if(M===void 0)return;let b=E!==null?E.count:M.count-1,U=M.count>=65535?eu:Qh,A=new U(Math.ceil(b/3)*6,1),D=A.array;if(E!==null){let f=E.array;v=E.version;for(let w=0,N=0;w<b;w+=3){let B=f[w+0],z=f[w+1],Y=f[w+2];D[N++]=B,D[N++]=z,D[N++]=z,D[N++]=Y,D[N++]=Y,D[N++]=B}}else{v=M.version;for(let f=0,w=0;f<b;f+=3){let N=f+0,B=f+1,z=f+2;D[w++]=N,D[w++]=B,D[w++]=B,D[w++]=z,D[w++]=z,D[w++]=N}}A.version=v;let P=n.get(S);P&&t.remove(P),n.set(S,A)}function m(S){let E=n.get(S);if(E){let M=S.index;M!==null&&E.version<M.version&&g(S)}else g(S);return n.get(S)}function x(){for(let S in a){let E=a[S].deref();E!==void 0&&h(E)}}return{get:d,update:p,getWireframeAttribute:m,dispose:x}}function Zv(e,t,i){let r;function a(g){r=g}let n,o;function c(g){n=g.type,o=g.bytesPerElement}function h(g,m){e.drawElements(r,m,n,g*o),i.update(m,r,1)}function d(g,m,x){x!==0&&(e.drawElementsInstanced(r,m,n,g*o,x),i.update(m,r,x))}function p(g,m,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,m,0,n,g,0,x);let S=0;for(let E=0;E<x;E++)S+=m[E];i.update(S,r,1)}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=d,this.renderMultiDraw=p}function Jv(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,o,c){switch(i.calls++,o){case e.TRIANGLES:i.triangles+=c*(n/3);break;case e.LINES:i.lines+=c*(n/2);break;case e.LINE_STRIP:i.lines+=c*(n-1);break;case e.LINE_LOOP:i.lines+=c*n;break;case e.POINTS:i.points+=c*n;break;default:tt("WebGLInfo: Unknown draw mode:",o);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function $v(e,t,i){let r=new WeakMap,a=new Ot;function n(o,c,h){let d=o.morphTargetInfluences,p=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,g=p!==void 0?p.length:0,m=r.get(c);if(m===void 0||m.count!==g){let x=function(){w.dispose(),r.delete(c),c.removeEventListener("dispose",x)};m!==void 0&&m.texture.dispose();let S=c.morphAttributes.position!==void 0,E=c.morphAttributes.normal!==void 0,M=c.morphAttributes.color!==void 0,v=c.morphAttributes.position||[],b=c.morphAttributes.normal||[],U=c.morphAttributes.color||[],A=0;S===!0&&(A=1),E===!0&&(A=2),M===!0&&(A=3);let D=c.attributes.position.count*A,P=1;D>t.maxTextureSize&&(P=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);let f=new Float32Array(D*P*4*g),w=new kh(f,D,P,g);w.type=Hi,w.needsUpdate=!0;let N=A*4;for(let B=0;B<g;B++){let z=v[B],Y=b[B],V=U[B],K=D*P*4*B;for(let Z=0;Z<z.count;Z++){let fe=Z*N;S===!0&&(a.fromBufferAttribute(z,Z),f[K+fe+0]=a.x,f[K+fe+1]=a.y,f[K+fe+2]=a.z,f[K+fe+3]=0),E===!0&&(a.fromBufferAttribute(Y,Z),f[K+fe+4]=a.x,f[K+fe+5]=a.y,f[K+fe+6]=a.z,f[K+fe+7]=0),M===!0&&(a.fromBufferAttribute(V,Z),f[K+fe+8]=a.x,f[K+fe+9]=a.y,f[K+fe+10]=a.z,f[K+fe+11]=V.itemSize===4?a.w:1)}}m={count:g,texture:w,size:new Je(D,P)},r.set(c,m),c.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(e,"morphTexture",o.morphTexture,i);else{let x=0;for(let E=0;E<d.length;E++)x+=d[E];let S=c.morphTargetsRelative?1:1-x;h.getUniforms().setValue(e,"morphTargetBaseInfluence",S),h.getUniforms().setValue(e,"morphTargetInfluences",d)}h.getUniforms().setValue(e,"morphTargetsTexture",m.texture,i),h.getUniforms().setValue(e,"morphTargetsTextureSize",m.size)}return{update:n}}function Qv(e,t,i,r,a){let n=new WeakMap;function o(d){let p=a.render.frame,g=d.geometry,m=t.get(d,g);if(n.get(m)!==p&&(t.update(m),n.set(m,p)),d.isInstancedMesh&&(d.hasEventListener("dispose",h)===!1&&d.addEventListener("dispose",h),n.get(d)!==p&&(i.update(d.instanceMatrix,e.ARRAY_BUFFER),d.instanceColor!==null&&i.update(d.instanceColor,e.ARRAY_BUFFER),n.set(d,p))),d.isSkinnedMesh){let x=d.skeleton;n.get(x)!==p&&(x.update(),n.set(x,p))}return m}function c(){n=new WeakMap}function h(d){let p=d.target;p.removeEventListener("dispose",h),r.releaseStatesOfObject(p),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:o,dispose:c}}var e_={[Wo]:"LINEAR_TONE_MAPPING",[Xo]:"REINHARD_TONE_MAPPING",[jo]:"CINEON_TONE_MAPPING",[Es]:"ACES_FILMIC_TONE_MAPPING",[qo]:"AGX_TONE_MAPPING",[Ko]:"NEUTRAL_TONE_MAPPING",[Yo]:"CUSTOM_TONE_MAPPING"};function t_(e,t,i,r,a,n){let o=new vi(t,i,{type:e,depthBuffer:a,stencilBuffer:n,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,h=null,d=null,p=new Ei;p.setAttribute("position",new Tt([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new Tt([0,2,0,0,2,0],2));let g=new Su({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
}`,depthTest:!1,depthWrite:!1}),m=new Ui(p,g),x=new po(-1,1,1,-1,0,1),S=null,E=null,M=!1,v,b=null,U=[],A=!1,D=performance.now();this.setSize=function(P,f){o.setSize(P,f),c!==null&&c.setSize(P,f),h!==null&&h.setSize(P,f);for(let w=0;w<U.length;w++){let N=U[w];N.setSize&&N.setSize(P,f)}},this.setEffects=function(P){U=P,A=U.length>0&&U[0].isRenderPass===!0;let f=o.width,w=o.height;U.length>0&&c===null&&(c=new vi(f,w,{type:gi,depthBuffer:!1,stencilBuffer:!1}),h=new vi(f,w,{type:gi,depthBuffer:!1,stencilBuffer:!1}));let N=a===!0&&U.some(B=>B.needsDepthTexture===!0);N!==(o.depthTexture!==null)&&(N===!0&&d===null&&(d=new Ea(f,w),n===!0&&(d.format=Ir,d.type=Wa)),o.dispose(),o.depthTexture=N?d:null,o.resolveDepthBuffer=N,o.storeMultisampledDepthBuffer=N);for(let B=0;B<U.length;B++){let z=U[B];z.setSize&&z.setSize(f,w),N&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(d)}},this.begin=function(P,f){if(M||P.toneMapping===Dr&&U.length===0)return!1;if(b=f,f!==null){let w=f.width,N=f.height;(o.width!==w||o.height!==N)&&this.setSize(w,N)}return A===!1&&P.setRenderTarget(o),v=P.toneMapping,P.toneMapping=Dr,!0},this.hasRenderPass=function(){return A},this.end=function(P){P.toneMapping=v,M=!0;let f=performance.now(),w=(f-D)/1e3;D=f;let N=o,B=c;for(let z=0;z<U.length;z++){let Y=U[z];Y.enabled!==!1&&(Y.render(P,B,N,w),Y.needsSwap!==!1&&(N=B,B=B===c?h:c))}if(S!==P.outputColorSpace||E!==P.toneMapping){S=P.outputColorSpace,E=P.toneMapping,g.defines={},vt.getTransfer(S)===At&&(g.defines.SRGB_TRANSFER="");let z=e_[E];z&&(g.defines[z]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=N.texture,P.setRenderTarget(b),P.render(m,x),b=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),d!==null&&d.dispose(),p.dispose(),g.dispose()}}var Wu=new er,Xu=new Ea(1,1),ju=new mu(1),Yu=new kh,qu=new Uf,Ku=new fu,Zu=[],Ju=[],$u=new Float32Array(16),Qu=new Float32Array(9),ed=new Float32Array(4);function pn(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=Zu[a];if(n===void 0&&(n=new Float32Array(a),Zu[a]=n),t!==0){r.toArray(n,0);for(let o=1,c=0;o!==t;++o)c+=i,e[o].toArray(n,c)}return n}function ii(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function ri(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function vo(e,t){let i=Ju[t];i===void 0&&(i=new Int32Array(t),Ju[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function i_(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function r_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ii(i,t))return;e.uniform2fv(this.addr,t),ri(i,t)}}function a_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(ii(i,t))return;e.uniform3fv(this.addr,t),ri(i,t)}}function n_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ii(i,t))return;e.uniform4fv(this.addr,t),ri(i,t)}}function s_(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(ii(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),ri(i,t)}else{if(ii(i,r))return;ed.set(r),e.uniformMatrix2fv(this.addr,!1,ed),ri(i,r)}}function o_(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(ii(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),ri(i,t)}else{if(ii(i,r))return;Qu.set(r),e.uniformMatrix3fv(this.addr,!1,Qu),ri(i,r)}}function l_(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(ii(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),ri(i,t)}else{if(ii(i,r))return;$u.set(r),e.uniformMatrix4fv(this.addr,!1,$u),ri(i,r)}}function c_(e,t){let i=this.cache;t=Number(t),i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function h_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ii(i,t))return;e.uniform2iv(this.addr,t),ri(i,t)}}function u_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(ii(i,t))return;e.uniform3iv(this.addr,t),ri(i,t)}}function d_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ii(i,t))return;e.uniform4iv(this.addr,t),ri(i,t)}}function p_(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function f_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ii(i,t))return;e.uniform2uiv(this.addr,t),ri(i,t)}}function m_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(ii(i,t))return;e.uniform3uiv(this.addr,t),ri(i,t)}}function g_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ii(i,t))return;e.uniform4uiv(this.addr,t),ri(i,t)}}function _o(e){return e.version===0&&(e.compareFunction=wh,e.needsUpdate=!0),e}function v_(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?n=_o(Xu):n=Wu,i.setTexture2D(t||n,a)}function __(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||qu,a)}function x_(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_CUBE_SHADOW?n=_o(ju):n=Ku,i.setTextureCube(t||n,a)}function M_(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||Yu,a)}function S_(e){switch(e){case 5126:return i_;case 35664:return r_;case 35665:return a_;case 35666:return n_;case 35674:return s_;case 35675:return o_;case 35676:return l_;case 5124:case 35670:return c_;case 35667:case 35671:return h_;case 35668:case 35672:return u_;case 35669:case 35673:return d_;case 5125:return p_;case 36294:return f_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return __;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return M_}}function y_(e,t){e.uniform1fv(this.addr,t)}function T_(e,t){let i=pn(t,this.size,2);e.uniform2fv(this.addr,i)}function E_(e,t){let i=pn(t,this.size,3);e.uniform3fv(this.addr,i)}function w_(e,t){let i=pn(t,this.size,4);e.uniform4fv(this.addr,i)}function b_(e,t){let i=pn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function A_(e,t){let i=pn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function R_(e,t){let i=pn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function C_(e,t){e.uniform1iv(this.addr,t)}function P_(e,t){e.uniform2iv(this.addr,t)}function L_(e,t){e.uniform3iv(this.addr,t)}function D_(e,t){e.uniform4iv(this.addr,t)}function N_(e,t){e.uniform1uiv(this.addr,t)}function U_(e,t){e.uniform2uiv(this.addr,t)}function I_(e,t){e.uniform3uiv(this.addr,t)}function O_(e,t){e.uniform4uiv(this.addr,t)}function F_(e,t,i){let r=this.cache,a=t.length,n=vo(i,a);ii(r,n)||(e.uniform1iv(this.addr,n),ri(r,n));let o;this.type===e.SAMPLER_2D_SHADOW?o=_o(Xu):o=Wu;for(let c=0;c!==a;++c)i.setTexture2D(t[c]||o,n[c])}function B_(e,t,i){let r=this.cache,a=t.length,n=vo(i,a);ii(r,n)||(e.uniform1iv(this.addr,n),ri(r,n));for(let o=0;o!==a;++o)i.setTexture3D(t[o]||qu,n[o])}function z_(e,t,i){let r=this.cache,a=t.length,n=vo(i,a);ii(r,n)||(e.uniform1iv(this.addr,n),ri(r,n));let o;this.type===e.SAMPLER_CUBE_SHADOW?o=_o(ju):o=Ku;for(let c=0;c!==a;++c)i.setTextureCube(t[c]||o,n[c])}function k_(e,t,i){let r=this.cache,a=t.length,n=vo(i,a);ii(r,n)||(e.uniform1iv(this.addr,n),ri(r,n));for(let o=0;o!==a;++o)i.setTexture2DArray(t[o]||Yu,n[o])}function G_(e){switch(e){case 5126:return y_;case 35664:return T_;case 35665:return E_;case 35666:return w_;case 35674:return b_;case 35675:return A_;case 35676:return R_;case 5124:case 35670:return C_;case 35667:case 35671:return P_;case 35668:case 35672:return L_;case 35669:case 35673:return D_;case 5125:return N_;case 36294:return U_;case 36295:return I_;case 36296:return O_;case 35678:case 36198:case 36298:case 36306:case 35682:return F_;case 35679:case 36299:case 36307:return B_;case 35680:case 36300:case 36308:case 36293:return z_;case 36289:case 36303:case 36311:case 36292:return k_}}var H_=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=S_(t.type)}},V_=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=G_(t.type)}},W_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},Mc=/(\w+)(\])?(\[|\.)?/g;function td(e,t){e.seq.push(t),e.map[t.id]=t}function X_(e,t,i){let r=e.name,a=r.length;for(Mc.lastIndex=0;;){let n=Mc.exec(r),o=Mc.lastIndex,c=n[1],h=n[2]==="]",d=n[3];if(h&&(c=c|0),d===void 0||d==="["&&o+2===a){td(i,d===void 0?new H_(c,e,t):new V_(c,e,t));break}else{let p=i.map[c];p===void 0&&(p=new W_(c),td(i,p)),i=p}}}var xo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let o=e.getActiveUniform(t,n),c=e.getUniformLocation(t,o.name);X_(o,c,this)}let r=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(n):a.push(n);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let o=t[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function id(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var j_=37297,Y_=0;function q_(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let o=a;o<n;o++){let c=o+1;r.push(`${c===t?">":" "} ${c}: ${i[o]}`)}return r.join(`
`)}var rd=new rt;function K_(e){vt._getMatrix(rd,vt.workingColorSpace,e);let t=`mat3( ${rd.elements.map(i=>i.toFixed(4))} )`;switch(vt.getTransfer(e)){case Os:return[t,"LinearTransferOETF"];case At:return[t,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function ad(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let o=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+q_(e.getShaderSource(t),o)}else return a}function Z_(e,t){let i=K_(t);return[`vec4 ${e}( vec4 value ) {`,` return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var J_={[Wo]:"Linear",[Xo]:"Reinhard",[jo]:"Cineon",[Es]:"ACESFilmic",[qo]:"AgX",[Ko]:"Neutral",[Yo]:"Custom"};function $_(e,t){let i=J_[t];return i===void 0?(et("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var Mo=new q;function Q_(){vt.getLuminanceCoefficients(Mo);let e=Mo.x.toFixed(4),t=Mo.y.toFixed(4),i=Mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",` const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ex(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jn).join(`
`)}function tx(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function ix(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),o=n.name,c=1;n.type===e.FLOAT_MAT2&&(c=2),n.type===e.FLOAT_MAT3&&(c=3),n.type===e.FLOAT_MAT4&&(c=4),i[o]={type:n.type,location:e.getAttribLocation(t,o),locationSize:c}}return i}function Jn(e){return e!==""}function nd(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sd(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sc(e){return e.replace(rx,ax)}function ax(e,t){let i=lt[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Sc(i)}var nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function od(e){return e.replace(nx,sx)}function sx(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function ld(e){let t=`precision ${e.precision} float;
precision ${e.precision} int;
precision ${e.precision} sampler2D;
precision ${e.precision} samplerCube;
precision ${e.precision} sampler3D;
precision ${e.precision} sampler2DArray;
precision ${e.precision} sampler2DShadow;
precision ${e.precision} samplerCubeShadow;
precision ${e.precision} sampler2DArrayShadow;
precision ${e.precision} isampler2D;
precision ${e.precision} isampler3D;
precision ${e.precision} isamplerCube;
precision ${e.precision} isampler2DArray;
precision ${e.precision} usampler2D;
precision ${e.precision} usampler3D;
precision ${e.precision} usamplerCube;
precision ${e.precision} usampler2DArray;
`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var ox={[Ci]:"SHADOWMAP_TYPE_PCF",[jr]:"SHADOWMAP_TYPE_VSM"};function lx(e){return ox[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cx={[fa]:"ENVMAP_MODE_REFRACTION"};function hx(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":cx[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ux={[Nn]:"ENVMAP_BLENDING_MULTIPLY",[Pi]:"ENVMAP_BLENDING_MIX",[hh]:"ENVMAP_BLENDING_ADD"};function dx(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":ux[e.combine]||"ENVMAP_BLENDING_NONE"}function px(e,t,i,r){let a=e.getContext(),n=i.defines,o=i.vertexShader,c=i.fragmentShader,h=lx(i),d=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=hx(i),g=dx(i),m=ex(i),x=tx(n),S=a.createProgram(),E,M,v=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(E=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,x].filter(Jn).join(`
`),E.length>0&&(E+=`
`),M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,x].filter(Jn).join(`
`),M.length>0&&(M+=`
`)):(E=[ld(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,x,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+h:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jn).join(`
`),M=[ld(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,x,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+d:"",i.envMap?"#define "+p:"",i.envMap?"#define "+g:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+h:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Dr?"#define TONE_MAPPING":"",i.toneMapping!==Dr?lt.tonemapping_pars_fragment:"",i.toneMapping!==Dr?$_("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,Z_("linearToOutputTexel",i.outputColorSpace),Q_(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Jn).join(`
`)),o=Sc(o),o=nd(o,i),o=sd(o,i),c=Sc(c),c=nd(c,i),c=sd(c,i),o=od(o),c=od(c),i.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,E=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,M=["#define varying in",i.glslVersion===bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let b=v+E+o,U=v+M+c,A=id(a,a.VERTEX_SHADER,b),D=id(a,a.FRAGMENT_SHADER,U);a.attachShader(S,A),a.attachShader(S,D),i.index0AttributeName!==void 0?a.bindAttribLocation(S,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(S,0,"position"),a.linkProgram(S);function P(B){if(e.debug.checkShaderErrors){let z=a.getProgramInfoLog(S)||"",Y=a.getShaderInfoLog(A)||"",V=a.getShaderInfoLog(D)||"",K=z.trim(),Z=Y.trim(),fe=V.trim(),ee=!0,he=!0;if(a.getProgramParameter(S,a.LINK_STATUS)===!1)if(ee=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,S,A,D);else{let re=ad(a,A,"vertex"),se=ad(a,D,"fragment");tt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(S,a.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+K+`
`+re+`
`+se)}else K!==""?et("WebGLProgram: Program Info Log:",K):(Z===""||fe==="")&&(he=!1);he&&(B.diagnostics={runnable:ee,programLog:K,vertexShader:{log:Z,prefix:E},fragmentShader:{log:fe,prefix:M}})}a.deleteShader(A),a.deleteShader(D),f=new xo(a,S),w=ix(a,S)}let f;this.getUniforms=function(){return f===void 0&&P(this),f};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let N=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=a.getProgramParameter(S,j_)),N},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(S),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Y_++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=A,this.fragmentShader=D,this}var fx=0,mx=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new gx(e),t.set(e,i)),i}},gx=class{constructor(e){this.id=fx++,this.code=e,this.usedTimes=0}};function vx(e){return e===ma||e===Ds||e===Ns}function _x(e,t,i,r,a,n){let o=new Wh,c=new mx,h=new Set,d=[],p=new Map,g=r.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(f){return h.add(f),f===0?"uv":`uv${f}`}function S(f,w,N,B,z,Y){let V=B.fog,K=z.geometry,Z=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?B.environment:null,fe=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,ee=t.get(f.envMap||Z,fe),he=m[f.type],re=r.precision;f.precision!==null&&(re=r.getMaxPrecision(f.precision),re!==f.precision&&et("WebGLProgram.getParameters:",f.precision,"not supported, using",re,"instead."));let se=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Be=se!==void 0?se.length:0,We=0;K.morphAttributes.position!==void 0&&(We=1),K.morphAttributes.normal!==void 0&&(We=2),K.morphAttributes.color!==void 0&&(We=3);let oe,Me,De,Xe;if(he){let le=Mr[he];oe=le.vertexShader,Me=le.fragmentShader}else{oe=f.vertexShader,Me=f.fragmentShader;let le=c.getVertexShaderStage(f),ct=c.getFragmentShaderStage(f);c.update(f,le,ct),De=le.id,Xe=ct.id}let He=e.getRenderTarget(),Te=e.state.buffers.depth.getReversed(),at=z.isInstancedMesh===!0,_t=z.isBatchedMesh===!0,qe=!!f.map,zt=!!f.matcap,Ii=!!ee,ai=Ii&&ee.isPMREMTexture===!0,jt=!!f.aoMap,ni=!!f.lightMap,qi=!!f.bumpMap&&f.wireframe===!1,Vt=!!f.normalMap,si=!!f.displacementMap,Di=!!f.emissiveMap,Zt=!!f.metalnessMap,Oi=!!f.roughnessMap,X=f.anisotropy>0,Ki=f.clearcoat>0,Rt=f.diffuseRoughness>0,Jt=f.dispersion>0,Ee=f.retroreflectivity>0,Ze=f.iridescence>0,ze=f.sheen>0,ke=f.transmission>0,It=X&&!!f.anisotropyMap,L=Ki&&!!f.clearcoatMap,y=Ki&&!!f.clearcoatNormalMap,Q=Ki&&!!f.clearcoatRoughnessMap,ne=Rt&&!!f.diffuseRoughnessMap,ae=Ze&&!!f.iridescenceMap,we=Ze&&!!f.iridescenceThicknessMap,be=ze&&!!f.sheenColorMap,H=ze&&!!f.sheenRoughnessMap,me=!!f.specularMap,Ce=!!f.specularColorMap,Ye=!!f.specularIntensityMap,I=ke&&!!f.transmissionMap,ve=ke&&!!f.thicknessMap,pe=!!f.gradientMap,Se=!!f.alphaMap,Ne=f.alphaTest>0,Pe=!!f.alphaHash,ce=!!f.extensions,ye=Dr;f.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(ye=e.toneMapping);let ut=ai?ee.isCompressedCubeTexture?ee.image[0].mipmaps:ee.mipmaps:null,Ke={shaderID:he,shaderType:f.type,shaderName:f.name,vertexShader:oe,fragmentShader:Me,defines:f.defines,customVertexShaderID:De,customFragmentShaderID:Xe,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:re,batching:_t,batchingColor:_t&&z._colorsTexture!==null,instancing:at,instancingColor:at&&z.instanceColor!==null,instancingMorph:at&&z.morphTexture!==null,outputColorSpace:He===null?e.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:qe,matcap:zt,envMap:Ii,envMapMode:Ii&&ee.mapping,envMapPMREM:ai,envMapMaxLod:ai?ut.length-1:null,envMapSize:ai?ut[0].width:null,aoMap:jt,lightMap:ni,bumpMap:qi,normalMap:Vt,displacementMap:si,emissiveMap:Di,normalMapObjectSpace:Vt&&f.normalMapType===$p,normalMapTangentSpace:Vt&&f.normalMapType===Ol,packedNormalMap:Vt&&f.normalMapType===Ol&&vx(f.normalMap.format),metalnessMap:Zt,roughnessMap:Oi,anisotropy:X,anisotropyMap:It,clearcoat:Ki,clearcoatMap:L,clearcoatNormalMap:y,clearcoatRoughnessMap:Q,diffuseRoughness:Rt,diffuseRoughnessMap:ne,dispersion:Jt,retroreflection:Ee,iridescence:Ze,iridescenceMap:ae,iridescenceThicknessMap:we,sheen:ze,sheenColorMap:be,sheenRoughnessMap:H,specularMap:me,specularColorMap:Ce,specularIntensityMap:Ye,transmission:ke,transmissionMap:I,thicknessMap:ve,gradientMap:pe,opaque:f.transparent===!1&&f.blending===Ar&&f.alphaToCoverage===!1,alphaMap:Se,alphaTest:Ne,alphaHash:Pe,combine:f.combine,mapUv:qe&&x(f.map.channel),aoMapUv:jt&&x(f.aoMap.channel),lightMapUv:ni&&x(f.lightMap.channel),bumpMapUv:qi&&x(f.bumpMap.channel),normalMapUv:Vt&&x(f.normalMap.channel),displacementMapUv:si&&x(f.displacementMap.channel),emissiveMapUv:Di&&x(f.emissiveMap.channel),metalnessMapUv:Zt&&x(f.metalnessMap.channel),roughnessMapUv:Oi&&x(f.roughnessMap.channel),anisotropyMapUv:It&&x(f.anisotropyMap.channel),clearcoatMapUv:L&&x(f.clearcoatMap.channel),clearcoatNormalMapUv:y&&x(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&x(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&x(f.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&x(f.iridescenceMap.channel),iridescenceThicknessMapUv:we&&x(f.iridescenceThicknessMap.channel),sheenColorMapUv:be&&x(f.sheenColorMap.channel),sheenRoughnessMapUv:H&&x(f.sheenRoughnessMap.channel),specularMapUv:me&&x(f.specularMap.channel),specularColorMapUv:Ce&&x(f.specularColorMap.channel),specularIntensityMapUv:Ye&&x(f.specularIntensityMap.channel),transmissionMapUv:I&&x(f.transmissionMap.channel),thicknessMapUv:ve&&x(f.thicknessMap.channel),alphaMapUv:Se&&x(f.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Vt||X),vertexNormals:!!K.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!K.attributes.uv&&(qe||Se),fog:!!V,useFog:f.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||K.attributes.normal===void 0&&Vt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Te,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:K.attributes.position!==void 0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Be,morphTextureStride:We,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(le=>le.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:f.dithering,shadowMapEnabled:e.shadowMap.enabled&&N.length>0,shadowMapType:e.shadowMap.type,toneMapping:ye,decodeVideoTexture:qe&&f.map.isVideoTexture===!0&&vt.getTransfer(f.map.colorSpace)===At,decodeVideoTextureEmissive:Di&&f.emissiveMap.isVideoTexture===!0&&vt.getTransfer(f.emissiveMap.colorSpace)===At,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Lt,flipSided:f.side===Kt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:ce&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&f.extensions.multiDraw===!0||_t)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Ke.vertexUv1s=h.has(1),Ke.vertexUv2s=h.has(2),Ke.vertexUv3s=h.has(3),h.clear(),Ke}function E(f){let w=[];if(f.shaderID?w.push(f.shaderID):(w.push(f.customVertexShaderID),w.push(f.customFragmentShaderID)),f.defines!==void 0)for(let N in f.defines)w.push(N),w.push(f.defines[N]);return f.isRawShaderMaterial===!1&&(M(w,f),v(w,f)),w.push(f.customProgramCacheKey),w.join()}function M(f,w){f.push(w.precision),f.push(w.outputColorSpace),f.push(w.envMapMode),f.push(w.envMapPMREM),f.push(w.envMapMaxLod),f.push(w.envMapSize),f.push(w.mapUv),f.push(w.alphaMapUv),f.push(w.lightMapUv),f.push(w.aoMapUv),f.push(w.bumpMapUv),f.push(w.normalMapUv),f.push(w.displacementMapUv),f.push(w.emissiveMapUv),f.push(w.metalnessMapUv),f.push(w.roughnessMapUv),f.push(w.anisotropyMapUv),f.push(w.clearcoatMapUv),f.push(w.clearcoatNormalMapUv),f.push(w.clearcoatRoughnessMapUv),f.push(w.diffuseRoughnessMapUv),f.push(w.iridescenceMapUv),f.push(w.iridescenceThicknessMapUv),f.push(w.sheenColorMapUv),f.push(w.sheenRoughnessMapUv),f.push(w.specularMapUv),f.push(w.specularColorMapUv),f.push(w.specularIntensityMapUv),f.push(w.transmissionMapUv),f.push(w.thicknessMapUv),f.push(w.combine),f.push(w.fogExp2),f.push(w.sizeAttenuation),f.push(w.morphTargetsCount),f.push(w.numSunLights),f.push(w.numDirLights),f.push(w.numPointLights),f.push(w.numSpotLights),f.push(w.numSpotLightMaps),f.push(w.numHemiLights),f.push(w.numRectAreaLights),f.push(w.numSunLightShadows),f.push(w.numDirLightShadows),f.push(w.numPointLightShadows),f.push(w.numSpotLightShadows),f.push(w.numSpotLightShadowsWithMaps),f.push(w.numLightProbeGrids),f.push(w.shadowMapType),f.push(w.toneMapping),f.push(w.numClippingPlanes),f.push(w.numClipIntersection),f.push(w.depthPacking)}function v(f,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),f.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),f.push(o.mask)}function b(f){let w=m[f.type],N;if(w){let B=Mr[w];N=Vr.clone(B.uniforms)}else N=f.uniforms;return N}function U(f,w){let N=p.get(w);return N!==void 0?++N.usedTimes:(N=new px(e,w,f,a),d.push(N),p.set(w,N)),N}function A(f){if(--f.usedTimes===0){let w=d.indexOf(f);d[w]=d[d.length-1],d.pop(),p.delete(f.cacheKey),f.destroy()}}function D(f){c.remove(f)}function P(){c.dispose()}return{getParameters:S,getProgramCacheKey:E,getUniforms:b,acquireProgram:U,releaseProgram:A,releaseShaderCache:D,programs:d,dispose:P}}function xx(){let e=new WeakMap;function t(o){return e.has(o)}function i(o){let c=e.get(o);return c===void 0&&(c={},e.set(o,c)),c}function r(o){e.delete(o)}function a(o,c,h){e.get(o)[c]=h}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function Mx(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function cd(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function hd(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function o(m){let x=0;return m.isInstancedMesh&&(x+=2),m.isSkinnedMesh&&(x+=1),x}function c(m,x,S,E,M,v){let b=e[t];return b===void 0?(b={id:m.id,object:m,geometry:x,material:S,materialVariant:o(m),groupOrder:E,renderOrder:m.renderOrder,z:M,group:v},e[t]=b):(b.id=m.id,b.object=m,b.geometry=x,b.material=S,b.materialVariant=o(m),b.groupOrder=E,b.renderOrder=m.renderOrder,b.z=M,b.group=v),t++,b}function h(m,x,S,E,M,v,b){b.reversedDepth===!0&&(M=-M);let U=c(m,x,S,E,M,v);S.transmission>0?r.push(U):S.transparent===!0?a.push(U):i.push(U)}function d(m,x,S,E,M,v){let b=c(m,x,S,E,M,v);S.transmission>0?r.unshift(b):S.transparent===!0?a.unshift(b):i.unshift(b)}function p(m,x){i.length>1&&i.sort(m||Mx),r.length>1&&r.sort(x||cd),a.length>1&&a.sort(x||cd)}function g(){for(let m=t,x=e.length;m<x;m++){let S=e[m];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:h,unshift:d,finish:g,sort:p}}function Sx(){let e=new WeakMap;function t(r,a){let n=e.get(r),o;return n===void 0?(o=new hd,e.set(r,[o])):a>=n.length?(o=new hd,n.push(o)):o=n[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function yx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new q,color:new $e};break;case"SpotLight":i={position:new q,direction:new q,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new q,color:new $e,distance:0,decay:0};break;case"HemisphereLight":i={direction:new q,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":i={color:new $e,position:new q,halfWidth:new q,halfHeight:new q};break}return e[t.id]=i,i}}}function Tx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var Ex=0;function wx(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function bx(e){let t=new yx,i=Tx(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new q,n=new Dt,o=new Dt;function c(d){let p=0,g=0,m=0,x=0,S=0,E=0,M=0,v=0,b=0,U=0,A=0,D=0,P=0,f=0,w=0,N=0;d.sort(wx);for(let z=0,Y=d.length;z<Y;z++){let V=d[z],K=V.color,Z=V.intensity,fe=V.distance,ee=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===ma?ee=V.shadow.map.texture:ee=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)p+=K.r*Z,g+=K.g*Z,m+=K.b*Z;else if(V.isSunLight){let he=t.get(V);if(he.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let re=V.shadow,se=i.get(V);se.shadowIntensity=re.intensity,se.shadowBias=re.bias,se.shadowNormalBias=re.normalBias,se.shadowRadius=re.radius,se.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),r.sunShadow[S]=se,r.sunShadowMap[S]=ee;let Be=re.getViewportCount();for(let We=0;We<Be;We++)r.sunShadowMatrix[E+We]=re.getMatrix(We),r.sunShadowCascade[E+We]=re._cascadeData[We];E+=Be,S++}r.sun[x]=he,x++}else if(V.isDirectionalLight){let he=t.get(V);if(he.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let re=V.shadow,se=i.get(V);se.shadowIntensity=re.intensity,se.shadowBias=re.bias,se.shadowNormalBias=re.normalBias,se.shadowRadius=re.radius,se.shadowMapSize=re.mapSize,r.directionalShadow[M]=se,r.directionalShadowMap[M]=ee,r.directionalShadowMatrix[M]=V.shadow.matrix,D++}r.directional[M]=he,M++}else if(V.isSpotLight){let he=t.get(V);he.position.setFromMatrixPosition(V.matrixWorld),he.color.copy(K).multiplyScalar(Z),he.distance=fe,he.coneCos=Math.cos(V.angle),he.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),he.decay=V.decay,r.spot[b]=he;let re=V.shadow;if(V.map&&(r.spotLightMap[w]=V.map,w++,re.updateMatrices(V),V.castShadow&&N++),r.spotLightMatrix[b]=re.matrix,V.castShadow){let se=i.get(V);se.shadowIntensity=re.intensity,se.shadowBias=re.bias,se.shadowNormalBias=re.normalBias,se.shadowRadius=re.radius,se.shadowMapSize=re.mapSize,r.spotShadow[b]=se,r.spotShadowMap[b]=ee,f++}b++}else if(V.isRectAreaLight){let he=t.get(V);he.color.copy(K).multiplyScalar(Z),he.halfWidth.set(V.width*.5,0,0),he.halfHeight.set(0,V.height*.5,0),r.rectArea[U]=he,U++}else if(V.isPointLight){let he=t.get(V);if(he.color.copy(V.color).multiplyScalar(V.intensity),he.distance=V.distance,he.decay=V.decay,V.castShadow){let re=V.shadow,se=i.get(V);se.shadowIntensity=re.intensity,se.shadowBias=re.bias,se.shadowNormalBias=re.normalBias,se.shadowRadius=re.radius,se.shadowMapSize=re.mapSize,se.shadowCameraNear=re.camera.near,se.shadowCameraFar=re.camera.far,r.pointShadow[v]=se,r.pointShadowMap[v]=ee,r.pointShadowMatrix[v]=V.shadow.matrix,P++}r.point[v]=he,v++}else if(V.isHemisphereLight){let he=t.get(V);he.skyColor.copy(V.color).multiplyScalar(Z),he.groundColor.copy(V.groundColor).multiplyScalar(Z),r.hemi[A]=he,A++}}U>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Re.LTC_FLOAT_1,r.rectAreaLTC2=Re.LTC_FLOAT_2):(r.rectAreaLTC1=Re.LTC_HALF_1,r.rectAreaLTC2=Re.LTC_HALF_2)),r.ambient[0]=p,r.ambient[1]=g,r.ambient[2]=m;let B=r.hash;(B.sunLength!==x||B.directionalLength!==M||B.pointLength!==v||B.spotLength!==b||B.rectAreaLength!==U||B.hemiLength!==A||B.numSunShadows!==S||B.numDirectionalShadows!==D||B.numPointShadows!==P||B.numSpotShadows!==f||B.numSpotMaps!==w)&&(r.sun.length=x,r.directional.length=M,r.spot.length=b,r.rectArea.length=U,r.point.length=v,r.hemi.length=A,r.sunShadow.length=S,r.sunShadowMap.length=S,r.sunShadowMatrix.length=E,r.sunShadowCascade.length=E,r.directionalShadow.length=D,r.directionalShadowMap.length=D,r.directionalShadowMatrix.length=D,r.pointShadow.length=P,r.pointShadowMap.length=P,r.pointShadowMatrix.length=P,r.spotShadow.length=f,r.spotShadowMap.length=f,r.spotLightMatrix.length=f+w-N,r.spotLightMap.length=w,r.numSpotLightShadowsWithMaps=N,B.sunLength=x,B.directionalLength=M,B.pointLength=v,B.spotLength=b,B.rectAreaLength=U,B.hemiLength=A,B.numSunShadows=S,B.numDirectionalShadows=D,B.numPointShadows=P,B.numSpotShadows=f,B.numSpotMaps=w,r.version=Ex++)}function h(d,p){let g=0,m=0,x=0,S=0,E=0,M=0,v=p.matrixWorldInverse;for(let b=0,U=d.length;b<U;b++){let A=d[b];if(A.isSunLight){let D=r.sun[g];D.direction.setFromMatrixPosition(A.matrixWorld),D.direction.transformDirection(v),g++}else if(A.isDirectionalLight){let D=r.directional[m];D.direction.setFromMatrixPosition(A.matrixWorld),a.setFromMatrixPosition(A.target.matrixWorld),D.direction.sub(a),D.direction.transformDirection(v),m++}else if(A.isSpotLight){let D=r.spot[S];D.position.setFromMatrixPosition(A.matrixWorld),D.position.applyMatrix4(v),D.direction.setFromMatrixPosition(A.matrixWorld),a.setFromMatrixPosition(A.target.matrixWorld),D.direction.sub(a),D.direction.transformDirection(v),S++}else if(A.isRectAreaLight){let D=r.rectArea[E];D.position.setFromMatrixPosition(A.matrixWorld),D.position.applyMatrix4(v),o.identity(),n.copy(A.matrixWorld),n.premultiply(v),o.extractRotation(n),D.halfWidth.set(A.width*.5,0,0),D.halfHeight.set(0,A.height*.5,0),D.halfWidth.applyMatrix4(o),D.halfHeight.applyMatrix4(o),E++}else if(A.isPointLight){let D=r.point[x];D.position.setFromMatrixPosition(A.matrixWorld),D.position.applyMatrix4(v),x++}else if(A.isHemisphereLight){let D=r.hemi[M];D.direction.setFromMatrixPosition(A.matrixWorld),D.direction.transformDirection(v),M++}}}return{setup:c,setupView:h,state:r}}function ud(e){let t=new bx(e),i=[],r=[],a=[];function n(g){p.camera=g,i.length=0,r.length=0,a.length=0}function o(g){g.isLightProbeGrid?a.push(g):i.push(g)}function c(g){r.push(g)}function h(){t.setup(i),a.sort((g,m)=>g.priority-m.priority||g.id-m.id)}function d(g){t.setupView(i,g)}let p={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:p,setupLights:h,setupLightsView:d,pushLight:o,pushShadow:c}}function Ax(e){let t=new WeakMap;function i(a,n=0){let o=t.get(a),c;return o===void 0?(c=new ud(e),t.set(a,[c])):n>=o.length?(c=new ud(e),o.push(c)):c=o[n],c}function r(){t=new WeakMap}return{get:i,dispose:r}}var Rx=`void main() {
gl_Position = vec4( position, 1.0 );
}`,Cx=`uniform sampler2D shadow_pass;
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
}`,Px=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],Lx=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],dd=new Dt,$n=new q,yc=new q;function Dx(e,t,i){let r=new jn,a=new Je,n=new Je,o=new Ot,c=new gm,h=new vm,d={},p=i.maxTextureSize,g={[$i]:Kt,[Kt]:$i,[Lt]:Lt},m=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:Rx,fragmentShader:Cx}),x=m.clone();x.defines.HORIZONTAL_PASS=1;let S=new Ei;S.setAttribute("position",new gr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new Ui(S,m),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ci;let v=this.type;this.render=function(P,f,w){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||P.length===0)return;this.type===Cn&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ci);let N=e.getRenderTarget(),B=e.getActiveCubeFace(),z=e.getActiveMipmapLevel(),Y=e.state;Y.setBlending(br),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let V=v!==this.type;V&&f.traverse(function(K){K.material&&(Array.isArray(K.material)?K.material.forEach(Z=>Z.needsUpdate=!0):K.material.needsUpdate=!0)});for(let K=0,Z=P.length;K<Z;K++){let fe=P[K],ee=fe.shadow;if(ee===void 0){et("WebGLShadowMap:",fe,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;a.copy(ee.mapSize);let he=ee.getFrameExtents();a.multiply(he),n.copy(ee.mapSize),(a.x>p||a.y>p)&&(a.x>p&&(n.x=Math.floor(p/he.x),a.x=n.x*he.x,ee.mapSize.x=n.x),a.y>p&&(n.y=Math.floor(p/he.y),a.y=n.y*he.y,ee.mapSize.y=n.y));let re=e.state.buffers.depth.getReversed();if(ee.camera._reversedDepth=re,ee.map===null||V===!0){if(ee.map!==null&&(ee.map.depthTexture!==null&&(ee.map.depthTexture.dispose(),ee.map.depthTexture=null),ee.map.dispose()),this.type===jr){if(fe.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ee.map=new vi(a.x,a.y,{format:ma,type:gi,minFilter:Si,magFilter:Si,generateMipmaps:!1}),ee.map.texture.name=fe.name+".shadowMap",ee.map.depthTexture=new Ea(a.x,a.y,Hi),ee.map.depthTexture.name=fe.name+".shadowMapDepth",ee.map.depthTexture.format=Ur,ee.map.depthTexture.compareFunction=null,ee.map.depthTexture.minFilter=Wt,ee.map.depthTexture.magFilter=Wt}else fe.isPointLight?(ee.map=new _c(a.x),ee.map.depthTexture=new mu(a.x,nr)):(ee.map=new vi(a.x,a.y),ee.map.depthTexture=new Ea(a.x,a.y,nr)),ee.map.depthTexture.name=fe.name+".shadowMap",ee.map.depthTexture.format=Ur,this.type===Ci?(ee.map.depthTexture.compareFunction=re?Eh:Th,ee.map.depthTexture.minFilter=Si,ee.map.depthTexture.magFilter=Si):(ee.map.depthTexture.compareFunction=null,ee.map.depthTexture.minFilter=Wt,ee.map.depthTexture.magFilter=Wt);ee.camera.updateProjectionMatrix()}ee.map.isWebGLCubeRenderTarget!==!0&&(ee.map.width!==a.x||ee.map.height!==a.y)&&ee.map.setSize(a.x,a.y);let se=ee.map.isWebGLCubeRenderTarget?6:ee.getViewportCount();fe.isPointLight!==!0&&ee.updateMatrices(fe,w);let Be=(ee.camera.layers.mask&4294967294)!==0?ee.camera.layers:w.layers;for(let We=0;We<se;We++){let oe=ee.getCamera(We);if(fe.isPointLight){let Me=ee.camera,De=ee.matrix,Xe=fe.distance||Me.far;Xe!==Me.far&&(Me.far=Xe,Me.updateProjectionMatrix()),$n.setFromMatrixPosition(fe.matrixWorld),Me.position.copy($n),yc.copy(Me.position),yc.add(Px[We]),Me.up.copy(Lx[We]),Me.lookAt(yc),Me.updateMatrixWorld(),De.makeTranslation(-$n.x,-$n.y,-$n.z),dd.multiplyMatrices(Me.projectionMatrix,Me.matrixWorldInverse),ee._frustum.setFromProjectionMatrix(dd,Me.coordinateSystem,Me.reversedDepth)}if(ee.map.isWebGLCubeRenderTarget)e.setRenderTarget(ee.map,We),e.clear();else{We===0&&(e.setRenderTarget(ee.map),e.clear());let Me=ee.getViewport(We);o.set(n.x*Me.x,n.y*Me.y,n.x*Me.z,n.y*Me.w),Y.viewport(o)}r=ee.getFrustum(We),A(f,w,oe,fe,Be,this.type)}ee.isPointLightShadow!==!0&&this.type===jr&&b(ee,w),ee.needsUpdate=!1}v=this.type,M.needsUpdate=!1,e.setRenderTarget(N,B,z)};function b(P,f){let w=t.update(E);m.defines.VSM_SAMPLES!==P.blurSamples&&(m.defines.VSM_SAMPLES=P.blurSamples,x.defines.VSM_SAMPLES=P.blurSamples,m.needsUpdate=!0,x.needsUpdate=!0),P.mapPass===null?P.mapPass=new vi(a.x,a.y,{format:ma,type:gi}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),m.uniforms.shadow_pass.value=P.map.depthTexture,m.uniforms.resolution.value.set(P.map.width,P.map.height),m.uniforms.radius.value=P.radius,e.setRenderTarget(P.mapPass),e.clear(),e.renderBufferDirect(f,null,w,m,E,null),x.uniforms.shadow_pass.value=P.mapPass.texture,x.uniforms.resolution.value.set(P.map.width,P.map.height),x.uniforms.radius.value=P.radius,e.setRenderTarget(P.map),e.clear(),e.renderBufferDirect(f,null,w,x,E,null)}function U(P,f,w,N){let B=null,z=w.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(z!==void 0)B=z;else if(B=w.isPointLight===!0?h:c,e.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let Y=B.uuid,V=f.uuid,K=d[Y];K===void 0&&(K={},d[Y]=K);let Z=K[V];Z===void 0&&(Z=B.clone(),K[V]=Z,f.addEventListener("dispose",D)),B=Z}if(B.visible=f.visible,B.wireframe=f.wireframe,N===jr?B.side=f.shadowSide!==null?f.shadowSide:f.side:B.side=f.shadowSide!==null?f.shadowSide:g[f.side],B.alphaMap=f.alphaMap,B.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,B.map=f.map,B.clipShadows=f.clipShadows,B.clippingPlanes=f.clippingPlanes,B.clipIntersection=f.clipIntersection,B.displacementMap=f.displacementMap,B.displacementScale=f.displacementScale,B.displacementBias=f.displacementBias,B.wireframeLinewidth=f.wireframeLinewidth,B.linewidth=f.linewidth,w.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let Y=e.properties.get(B);Y.light=w}return B}function A(P,f,w,N,B,z){if(P.visible===!1)return;if(P.layers.test(B)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&z===jr)&&(!P.frustumCulled||P.intersectsFrustum(r))){P.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,P.matrixWorld);let V=t.update(P),K=P.material;if(Array.isArray(K)){let Z=V.groups;for(let fe=0,ee=Z.length;fe<ee;fe++){let he=Z[fe],re=K[he.materialIndex];if(re&&re.visible){let se=U(P,re,N,z);P.onBeforeShadow(e,P,f,w,V,se,he),e.renderBufferDirect(w,null,V,se,P,he),P.onAfterShadow(e,P,f,w,V,se,he)}}}else if(K.visible){let Z=U(P,K,N,z);P.onBeforeShadow(e,P,f,w,V,Z,null),e.renderBufferDirect(w,null,V,Z,P,null),P.onAfterShadow(e,P,f,w,V,Z,null)}}let Y=P.children;for(let V=0,K=Y.length;V<K;V++)A(Y[V],f,w,N,B,z)}function D(P){P.target.removeEventListener("dispose",D);for(let f in d){let w=d[f],N=P.target.uuid;N in w&&(w[N].dispose(),delete w[N])}}}function Nx(e,t){function i(){let I=!1,ve=new Ot,pe=null,Se=new Ot(0,0,0,0);return{setMask:function(Ne){pe!==Ne&&!I&&(e.colorMask(Ne,Ne,Ne,Ne),pe=Ne)},setLocked:function(Ne){I=Ne},setClear:function(Ne,Pe,ce,ye,ut){ut===!0&&(Ne*=ye,Pe*=ye,ce*=ye),ve.set(Ne,Pe,ce,ye),Se.equals(ve)===!1&&(e.clearColor(Ne,Pe,ce,ye),Se.copy(ve))},reset:function(){I=!1,pe=null,Se.set(-1,0,0,0)}}}function r(){let I=!1,ve=!1,pe=null,Se=null,Ne=null;return{setReversed:function(Pe){if(ve!==Pe){let ce=t.get("EXT_clip_control");Pe?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),ve=Pe;let ye=Ne;Ne=null,this.setClear(ye)}},getReversed:function(){return ve},setTest:function(Pe){Pe?Te(e.DEPTH_TEST):at(e.DEPTH_TEST)},setMask:function(Pe){pe!==Pe&&!I&&(e.depthMask(Pe),pe=Pe)},setFunc:function(Pe){if(ve&&(Pe=df[Pe]),Se!==Pe){switch(Pe){case Ha:e.depthFunc(e.NEVER);break;case qr:e.depthFunc(e.ALWAYS);break;case st:e.depthFunc(e.LESS);break;case bt:e.depthFunc(e.LEQUAL);break;case Ut:e.depthFunc(e.EQUAL);break;case hi:e.depthFunc(e.GEQUAL);break;case da:e.depthFunc(e.GREATER);break;case pa:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Se=Pe}},setLocked:function(Pe){I=Pe},setClear:function(Pe){Ne!==Pe&&(Ne=Pe,ve&&(Pe=1-Pe),e.clearDepth(Pe))},reset:function(){I=!1,pe=null,Se=null,Ne=null,ve=!1}}}function a(){let I=!1,ve=null,pe=null,Se=null,Ne=null,Pe=null,ce=null,ye=null,ut=null;return{setTest:function(Ke){I||(Ke?Te(e.STENCIL_TEST):at(e.STENCIL_TEST))},setMask:function(Ke){ve!==Ke&&!I&&(e.stencilMask(Ke),ve=Ke)},setFunc:function(Ke,le,ct){(pe!==Ke||Se!==le||Ne!==ct)&&(e.stencilFunc(Ke,le,ct),pe=Ke,Se=le,Ne=ct)},setOp:function(Ke,le,ct){(Pe!==Ke||ce!==le||ye!==ct)&&(e.stencilOp(Ke,le,ct),Pe=Ke,ce=le,ye=ct)},setLocked:function(Ke){I=Ke},setClear:function(Ke){ut!==Ke&&(e.clearStencil(Ke),ut=Ke)},reset:function(){I=!1,ve=null,pe=null,Se=null,Ne=null,Pe=null,ce=null,ye=null,ut=null}}}let n=new i,o=new r,c=new a,h={},d=new WeakMap,p={},g={},m={},x=new WeakMap,S=[],E=null,M=!1,v=null,b=null,U=null,A=null,D=null,P=null,f=null,w=new $e(0,0,0),N=0,B=!1,z=null,Y=null,V=null,K=null,Z=null,fe=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,he=0,re=e.getParameter(e.VERSION);re.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(re)[1]),ee=he>=1):re.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),ee=he>=2);let se=null,Be={},We=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),Me=new Ot().fromArray(We),De=new Ot().fromArray(oe);function Xe(I,ve,pe,Se){let Ne=new Uint8Array(4),Pe=e.createTexture();e.bindTexture(I,Pe),e.texParameteri(I,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(I,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ce=0;ce<pe;ce++)I===e.TEXTURE_3D||I===e.TEXTURE_2D_ARRAY?e.texImage3D(ve,0,e.RGBA,1,1,Se,0,e.RGBA,e.UNSIGNED_BYTE,Ne):e.texImage2D(ve+ce,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Ne);return Pe}let He={};He[e.TEXTURE_2D]=Xe(e.TEXTURE_2D,e.TEXTURE_2D,1),He[e.TEXTURE_CUBE_MAP]=Xe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),He[e.TEXTURE_2D_ARRAY]=Xe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),He[e.TEXTURE_3D]=Xe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),o.setClear(1),c.setClear(0),Te(e.DEPTH_TEST),o.setFunc(bt),Vt(!1),si(Rn),Te(e.CULL_FACE),ni(br);function Te(I){p[I]!==!0&&(e.enable(I),p[I]=!0)}function at(I){p[I]!==!1&&(e.disable(I),p[I]=!1)}function _t(I,ve){return I===e.FRAMEBUFFER?m[e.DRAW_FRAMEBUFFER]===ve&&m[e.READ_FRAMEBUFFER]===ve?!1:(e.bindFramebuffer(e.FRAMEBUFFER,ve),m[e.DRAW_FRAMEBUFFER]=ve,m[e.READ_FRAMEBUFFER]=ve,!0):m[I]===ve?!1:(e.bindFramebuffer(I,ve),m[I]=ve,!0)}function qe(I){return I===e.FRAMEBUFFER&&(I=e.DRAW_FRAMEBUFFER),m[I]||null}function zt(I,ve){let pe=S,Se=!1;if(I){pe=x.get(ve),pe===void 0&&(pe=[],x.set(ve,pe));let Ne=I.textures;if(pe.length!==Ne.length||pe[0]!==e.COLOR_ATTACHMENT0){for(let Pe=0,ce=Ne.length;Pe<ce;Pe++)pe[Pe]=e.COLOR_ATTACHMENT0+Pe;pe.length=Ne.length,Se=!0}}else pe[0]!==e.BACK&&(pe[0]=e.BACK,Se=!0);Se&&e.drawBuffers(pe)}function Ii(I){return E!==I?(e.useProgram(I),E=I,!0):!1}let ai={[Qt]:e.FUNC_ADD,[mr]:e.FUNC_SUBTRACT,[ki]:e.FUNC_REVERSE_SUBTRACT};ai[Ba]=e.MIN,ai[Yr]=e.MAX;let jt={[Rr]:e.ZERO,[Cr]:e.ONE,[ha]:e.SRC_COLOR,[za]:e.SRC_ALPHA,[Ga]:e.SRC_ALPHA_SATURATE,[Lr]:e.DST_COLOR,[ys]:e.DST_ALPHA,[ua]:e.ONE_MINUS_SRC_COLOR,[ka]:e.ONE_MINUS_SRC_ALPHA,[Dn]:e.ONE_MINUS_DST_COLOR,[Pr]:e.ONE_MINUS_DST_ALPHA,[Ts]:e.CONSTANT_COLOR,[it]:e.ONE_MINUS_CONSTANT_COLOR,[ht]:e.CONSTANT_ALPHA,[ar]:e.ONE_MINUS_CONSTANT_ALPHA};function ni(I,ve,pe,Se,Ne,Pe,ce,ye,ut,Ke){if(I===br){M===!0&&(at(e.BLEND),M=!1);return}if(M===!1&&(Te(e.BLEND),M=!0),I!==Vo){if(I!==v||Ke!==B){if((b!==Qt||D!==Qt)&&(e.blendEquation(e.FUNC_ADD),b=Qt,D=Qt),Ke)switch(I){case Ar:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case zi:e.blendFunc(e.ONE,e.ONE);break;case Pn:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ln:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:tt("WebGLState: Invalid blending: ",I);break}else switch(I){case Ar:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case zi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Pn:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ln:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",I);break}U=null,A=null,P=null,f=null,w.set(0,0,0),N=0,v=I,B=Ke}return}Ne=Ne||ve,Pe=Pe||pe,ce=ce||Se,(ve!==b||Ne!==D)&&(e.blendEquationSeparate(ai[ve],ai[Ne]),b=ve,D=Ne),(pe!==U||Se!==A||Pe!==P||ce!==f)&&(e.blendFuncSeparate(jt[pe],jt[Se],jt[Pe],jt[ce]),U=pe,A=Se,P=Pe,f=ce),(ye.equals(w)===!1||ut!==N)&&(e.blendColor(ye.r,ye.g,ye.b,ut),w.copy(ye),N=ut),v=I,B=!1}function qi(I,ve){I.side===Lt?at(e.CULL_FACE):Te(e.CULL_FACE);let pe=I.side===Kt;ve&&(pe=!pe),Vt(pe),I.blending===Ar&&I.transparent===!1?ni(br):ni(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),n.setMask(I.colorWrite);let Se=I.stencilWrite;c.setTest(Se),Se&&(c.setMask(I.stencilWriteMask),c.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),c.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Zt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Te(e.SAMPLE_ALPHA_TO_COVERAGE):at(e.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(I){z!==I&&(I?e.frontFace(e.CW):e.frontFace(e.CCW),z=I)}function si(I){I!==Ms?(Te(e.CULL_FACE),I!==Y&&(I===Rn?e.cullFace(e.BACK):I===Ss?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):at(e.CULL_FACE),Y=I}function Di(I){I!==V&&(ee&&e.lineWidth(I),V=I)}function Zt(I,ve,pe){I?(Te(e.POLYGON_OFFSET_FILL),(K!==ve||Z!==pe)&&(K=ve,Z=pe,o.getReversed()&&(ve=-ve,pe=-pe),e.polygonOffset(ve,pe))):at(e.POLYGON_OFFSET_FILL)}function Oi(I){I?Te(e.SCISSOR_TEST):at(e.SCISSOR_TEST)}function X(I){I===void 0&&(I=e.TEXTURE0+fe-1),se!==I&&(e.activeTexture(I),se=I)}function Ki(I,ve,pe){pe===void 0&&(se===null?pe=e.TEXTURE0+fe-1:pe=se);let Se=Be[pe];Se===void 0&&(Se={type:void 0,texture:void 0},Be[pe]=Se),(Se.type!==I||Se.texture!==ve)&&(se!==pe&&(e.activeTexture(pe),se=pe),e.bindTexture(I,ve||He[I]),Se.type=I,Se.texture=ve)}function Rt(){let I=Be[se];I!==void 0&&I.type!==void 0&&(e.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Jt(){try{e.compressedTexImage2D(...arguments)}catch(I){tt("WebGLState:",I)}}function Ee(){try{e.compressedTexImage3D(...arguments)}catch(I){tt("WebGLState:",I)}}function Ze(){try{e.texSubImage2D(...arguments)}catch(I){tt("WebGLState:",I)}}function ze(){try{e.texSubImage3D(...arguments)}catch(I){tt("WebGLState:",I)}}function ke(){try{e.compressedTexSubImage2D(...arguments)}catch(I){tt("WebGLState:",I)}}function It(){try{e.compressedTexSubImage3D(...arguments)}catch(I){tt("WebGLState:",I)}}function L(){try{e.texStorage2D(...arguments)}catch(I){tt("WebGLState:",I)}}function y(){try{e.texStorage3D(...arguments)}catch(I){tt("WebGLState:",I)}}function Q(){try{e.texImage2D(...arguments)}catch(I){tt("WebGLState:",I)}}function ne(){try{e.texImage3D(...arguments)}catch(I){tt("WebGLState:",I)}}function ae(I){return g[I]!==void 0?g[I]:e.getParameter(I)}function we(I,ve){g[I]!==ve&&(e.pixelStorei(I,ve),g[I]=ve)}function be(I){Me.equals(I)===!1&&(e.scissor(I.x,I.y,I.z,I.w),Me.copy(I))}function H(I){De.equals(I)===!1&&(e.viewport(I.x,I.y,I.z,I.w),De.copy(I))}function me(I,ve){let pe=d.get(ve);pe===void 0&&(pe=new WeakMap,d.set(ve,pe));let Se=pe.get(I);Se===void 0&&(Se=e.getUniformBlockIndex(ve,I.name),e.uniformBlockBinding(ve,Se,Se),pe.set(I,Se))}function Ce(I,ve,pe){let Se=d.get(ve).get(I);h[Se]!==pe&&(e.bindBufferBase(e.UNIFORM_BUFFER,Se,pe),h[Se]=pe)}function Ye(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),p={},g={},se=null,Be={},m={},h={},x=new WeakMap,S=[],E=null,M=!1,v=null,b=null,U=null,A=null,D=null,P=null,f=null,w=new $e(0,0,0),N=0,B=!1,z=null,Y=null,V=null,K=null,Z=null,Me.set(0,0,e.canvas.width,e.canvas.height),De.set(0,0,e.canvas.width,e.canvas.height),n.reset(),o.reset(),c.reset()}return{buffers:{color:n,depth:o,stencil:c},enable:Te,disable:at,bindFramebuffer:_t,getBoundFramebuffer:qe,drawBuffers:zt,useProgram:Ii,setBlending:ni,setMaterial:qi,setFlipSided:Vt,setCullFace:si,setLineWidth:Di,setPolygonOffset:Zt,setScissorTest:Oi,activeTexture:X,bindTexture:Ki,unbindTexture:Rt,compressedTexImage2D:Jt,compressedTexImage3D:Ee,texImage2D:Q,texImage3D:ne,pixelStorei:we,getParameter:ae,updateUBOMapping:me,uniformBlockBinding:Ce,texStorage2D:L,texStorage3D:y,texSubImage2D:Ze,texSubImage3D:ze,compressedTexSubImage2D:ke,compressedTexSubImage3D:It,scissor:be,viewport:H,reset:Ye}}function Ux(e,t,i,r,a,n,o){let c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Je,p=new WeakMap,g=new Set,m,x=new WeakMap,S=new Set,E=new FinalizationRegistry(L=>S.delete(L)),M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(L,y){return M?new OffscreenCanvas(L,y):Fs("canvas")}function b(L,y,Q){let ne=1,ae=It(L);if((ae.width>Q||ae.height>Q)&&(ne=Q/Math.max(ae.width,ae.height)),ne<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let we=Math.floor(ne*ae.width),be=Math.floor(ne*ae.height);m===void 0&&(m=v(we,be));let H=y?v(we,be):m;return H.width=we,H.height=be,H.getContext("2d").drawImage(L,0,0,we,be),et("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+we+"x"+be+")."),H}else return"data"in L&&et("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),L;return L}function U(L){return L.type===Hi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function A(L){e.generateMipmap(L)}function D(L){return L.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?e.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function P(L,y,Q,ne,ae,we=!1){if(L!==null){if(e[L]!==void 0)return e[L];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let be;ne&&(be=t.get("EXT_texture_norm16"),be||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let H=y;if(y===e.RED&&(Q===e.FLOAT&&(H=e.R32F),Q===e.HALF_FLOAT&&(H=e.R16F),Q===e.UNSIGNED_BYTE&&(H=e.R8),Q===e.UNSIGNED_SHORT&&be&&(H=be.R16_EXT),Q===e.SHORT&&be&&(H=be.R16_SNORM_EXT)),y===e.RED_INTEGER&&(Q===e.UNSIGNED_BYTE&&(H=e.R8UI),Q===e.UNSIGNED_SHORT&&(H=e.R16UI),Q===e.UNSIGNED_INT&&(H=e.R32UI),Q===e.BYTE&&(H=e.R8I),Q===e.SHORT&&(H=e.R16I),Q===e.INT&&(H=e.R32I)),y===e.RG&&(Q===e.FLOAT&&(H=e.RG32F),Q===e.HALF_FLOAT&&(H=e.RG16F),Q===e.UNSIGNED_BYTE&&(H=e.RG8),Q===e.UNSIGNED_SHORT&&be&&(H=be.RG16_EXT),Q===e.SHORT&&be&&(H=be.RG16_SNORM_EXT)),y===e.RG_INTEGER&&(Q===e.UNSIGNED_BYTE&&(H=e.RG8UI),Q===e.UNSIGNED_SHORT&&(H=e.RG16UI),Q===e.UNSIGNED_INT&&(H=e.RG32UI),Q===e.BYTE&&(H=e.RG8I),Q===e.SHORT&&(H=e.RG16I),Q===e.INT&&(H=e.RG32I)),y===e.RGB_INTEGER&&(Q===e.UNSIGNED_BYTE&&(H=e.RGB8UI),Q===e.UNSIGNED_SHORT&&(H=e.RGB16UI),Q===e.UNSIGNED_INT&&(H=e.RGB32UI),Q===e.BYTE&&(H=e.RGB8I),Q===e.SHORT&&(H=e.RGB16I),Q===e.INT&&(H=e.RGB32I)),y===e.RGBA_INTEGER&&(Q===e.UNSIGNED_BYTE&&(H=e.RGBA8UI),Q===e.UNSIGNED_SHORT&&(H=e.RGBA16UI),Q===e.UNSIGNED_INT&&(H=e.RGBA32UI),Q===e.BYTE&&(H=e.RGBA8I),Q===e.SHORT&&(H=e.RGBA16I),Q===e.INT&&(H=e.RGBA32I)),y===e.RGB&&(Q===e.UNSIGNED_SHORT&&be&&(H=be.RGB16_EXT),Q===e.SHORT&&be&&(H=be.RGB16_SNORM_EXT),Q===e.UNSIGNED_INT_5_9_9_9_REV&&(H=e.RGB9_E5),Q===e.UNSIGNED_INT_10F_11F_11F_REV&&(H=e.R11F_G11F_B10F)),y===e.RGBA){let me=we?Os:vt.getTransfer(ae);Q===e.FLOAT&&(H=e.RGBA32F),Q===e.HALF_FLOAT&&(H=e.RGBA16F),Q===e.UNSIGNED_BYTE&&(H=me===At?e.SRGB8_ALPHA8:e.RGBA8),Q===e.UNSIGNED_SHORT&&be&&(H=be.RGBA16_EXT),Q===e.SHORT&&be&&(H=be.RGBA16_SNORM_EXT),Q===e.UNSIGNED_SHORT_4_4_4_4&&(H=e.RGBA4),Q===e.UNSIGNED_SHORT_5_5_5_1&&(H=e.RGB5_A1)}return(H===e.R16F||H===e.R32F||H===e.RG16F||H===e.RG32F||H===e.RGBA16F||H===e.RGBA32F)&&t.get("EXT_color_buffer_float"),H}function f(L,y){let Q;return L?y===null||y===nr||y===Wa?Q=e.DEPTH24_STENCIL8:y===Hi?Q=e.DEPTH32F_STENCIL8:y===Un&&(Q=e.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===nr||y===Wa?Q=e.DEPTH_COMPONENT24:y===Hi?Q=e.DEPTH_COMPONENT32F:y===Un&&(Q=e.DEPTH_COMPONENT16),Q}function w(L,y){return U(L)===!0||L.isFramebufferTexture&&L.minFilter!==Wt&&L.minFilter!==Si?Math.log2(Math.max(y.width,y.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?y.mipmaps.length:1}function N(L){let y=new WeakRef(L);r.get(L).__ref=y,S.add(y),E.register(L,y,y)}function B(L){let y=r.get(L).__ref;y!==void 0&&(S.delete(y),E.unregister(y))}function z(L){V(L.target)}function Y(L){K(L.target)}function V(L){L.removeEventListener("dispose",z),B(L),fe(L),L.isVideoTexture&&p.delete(L),L.isHTMLTexture&&g.delete(L)}function K(L){L.removeEventListener("dispose",Y),B(L),he(L)}function Z(){for(let L of S){let y=L.deref();y!==void 0&&(y.isRenderTarget===!0?K(y):V(y))}S.clear(),g.clear()}function fe(L){let y=r.get(L);if(y.__webglInit===void 0)return;let Q=L.source,ne=x.get(Q);if(ne){let ae=ne[y.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&ee(L),Object.keys(ne).length===0&&x.delete(Q)}r.remove(L)}function ee(L){let y=r.get(L);e.deleteTexture(y.__webglTexture);let Q=L.source,ne=x.get(Q);delete ne[y.__cacheKey],o.memory.textures--}function he(L){let y=r.get(L);y.__depthDisposeCallback&&y.__depthDisposeCallback();let Q=L.depthTexture;if(Q&&Q.renderTarget===L&&V(Q),L.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(y.__webglFramebuffer[ae]))for(let we=0;we<y.__webglFramebuffer[ae].length;we++)e.deleteFramebuffer(y.__webglFramebuffer[ae][we]);else e.deleteFramebuffer(y.__webglFramebuffer[ae]);y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer[ae])}else{if(Array.isArray(y.__webglFramebuffer))for(let ae=0;ae<y.__webglFramebuffer.length;ae++)e.deleteFramebuffer(y.__webglFramebuffer[ae]);else e.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&e.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ae=0;ae<y.__webglColorRenderbuffer.length;ae++)y.__webglColorRenderbuffer[ae]&&e.deleteRenderbuffer(y.__webglColorRenderbuffer[ae]);y.__webglDepthRenderbuffer&&e.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ne=L.textures;for(let ae=0,we=ne.length;ae<we;ae++){let be=r.get(ne[ae]);be.__webglTexture&&(e.deleteTexture(be.__webglTexture),o.memory.textures--),r.remove(ne[ae])}r.remove(L)}let re=0;function se(){re=0}function Be(){return re}function We(L){re=L}function oe(){let L=re;return L>=a.maxTextures&&et("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+a.maxTextures),re+=1,L}function Me(L){let y=[];return y.push(L.wrapS),y.push(L.wrapT),y.push(L.wrapR||0),y.push(L.magFilter),y.push(L.minFilter),y.push(L.anisotropy),y.push(L.internalFormat),y.push(L.format),y.push(L.type),y.push(L.generateMipmaps),y.push(L.mipmapsAutoUpdate),y.push(L.premultiplyAlpha),y.push(L.flipY),y.push(L.unpackAlignment),y.push(L.colorSpace),y.join()}function De(L,y){let Q=r.get(L);if(L.isVideoTexture&&ze(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Q.__version!==L.version){let ne=L.image;if(ne===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{ni(Q,L,y);return}}else L.isExternalTexture&&(Q.__webglTexture=L.sourceTexture?L.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,Q.__webglTexture,e.TEXTURE0+y)}function Xe(L,y){let Q=r.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Q.__version!==L.version){ni(Q,L,y);return}else L.isExternalTexture&&(Q.__webglTexture=L.sourceTexture?L.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,Q.__webglTexture,e.TEXTURE0+y)}function He(L,y){let Q=r.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Q.__version!==L.version){ni(Q,L,y);return}i.bindTexture(e.TEXTURE_3D,Q.__webglTexture,e.TEXTURE0+y)}function Te(L,y){let Q=r.get(L);if(L.version>0&&Q.__version!==L.version){qi(Q,L,y);return}i.bindTexture(e.TEXTURE_CUBE_MAP,Q.__webglTexture,e.TEXTURE0+y)}let at={[Va]:e.REPEAT,[Nr]:e.CLAMP_TO_EDGE,[Zo]:e.MIRRORED_REPEAT},_t={[Wt]:e.NEAREST,[Jo]:e.NEAREST_MIPMAP_NEAREST,[dh]:e.NEAREST_MIPMAP_LINEAR,[Si]:e.LINEAR,[Zp]:e.LINEAR_MIPMAP_NEAREST,[Zr]:e.LINEAR_MIPMAP_LINEAR},qe={[ef]:e.NEVER,[wh]:e.ALWAYS,[tf]:e.LESS,[Th]:e.LEQUAL,[rf]:e.EQUAL,[Eh]:e.GEQUAL,[af]:e.GREATER,[nf]:e.NOTEQUAL};function zt(L,y){let Q=y.magFilter,ne=y.minFilter;if(y.type===Hi&&y.format!==Ur&&y.format!==Ir&&t.has("OES_texture_float_linear")===!1&&((Q!==Wt||ne!==Wt&&ne!==Jo)&&Qi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=Wt,ne=ne!==Wt&&ne!==Si&&y.mipmaps.length>0?Jo:Wt),e.texParameteri(L,e.TEXTURE_WRAP_S,at[y.wrapS]),e.texParameteri(L,e.TEXTURE_WRAP_T,at[y.wrapT]),(L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY)&&e.texParameteri(L,e.TEXTURE_WRAP_R,at[y.wrapR]),e.texParameteri(L,e.TEXTURE_MAG_FILTER,_t[Q]),e.texParameteri(L,e.TEXTURE_MIN_FILTER,_t[ne]),y.compareFunction&&(e.texParameteri(L,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(L,e.TEXTURE_COMPARE_FUNC,qe[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Wt||y.minFilter!==dh&&y.minFilter!==Zr||y.type===Hi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||r.get(y).__currentAnisotropy){let ae=t.get("EXT_texture_filter_anisotropic");e.texParameterf(L,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,a.getMaxAnisotropy())),r.get(y).__currentAnisotropy=y.anisotropy}}}function Ii(L,y){let Q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,y.addEventListener("dispose",z),N(y));let ne=y.source,ae=x.get(ne);ae===void 0&&(ae={},x.set(ne,ae));let we=Me(y);if(we!==L.__cacheKey){ae[we]===void 0&&(ae[we]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ae[we].usedTimes++;let be=ae[L.__cacheKey];be!==void 0&&(ae[L.__cacheKey].usedTimes--,be.usedTimes===0&&ee(y)),L.__cacheKey=we,L.__webglTexture=ae[we].texture}return Q}function ai(L,y,Q){return Math.floor(Math.floor(L/Q)/y)}function jt(L,y,Q,ne){let ae=L.updateRanges;if(ae.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,y.width,y.height,Q,ne,y.data);else{ae.sort((Ce,Ye)=>Ce.start-Ye.start);let we=0;for(let Ce=1;Ce<ae.length;Ce++){let Ye=ae[we],I=ae[Ce],ve=Ye.start+Ye.count,pe=ai(I.start,y.width,4),Se=ai(Ye.start,y.width,4);I.start<=ve+1&&pe===Se&&ai(I.start+I.count-1,y.width,4)===pe?Ye.count=Math.max(Ye.count,I.start+I.count-Ye.start):(++we,ae[we]=I)}ae.length=we+1;let be=i.getParameter(e.UNPACK_ROW_LENGTH),H=i.getParameter(e.UNPACK_SKIP_PIXELS),me=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,y.width);for(let Ce=0,Ye=ae.length;Ce<Ye;Ce++){let I=ae[Ce],ve=Math.floor(I.start/4),pe=Math.ceil(I.count/4),Se=ve%y.width,Ne=Math.floor(ve/y.width),Pe=pe;i.pixelStorei(e.UNPACK_SKIP_PIXELS,Se),i.pixelStorei(e.UNPACK_SKIP_ROWS,Ne),i.texSubImage2D(e.TEXTURE_2D,0,Se,Ne,Pe,1,Q,ne,y.data)}L.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,be),i.pixelStorei(e.UNPACK_SKIP_PIXELS,H),i.pixelStorei(e.UNPACK_SKIP_ROWS,me)}}function ni(L,y,Q){let ne=e.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ne=e.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ne=e.TEXTURE_3D);let ae=Ii(L,y),we=y.source;i.bindTexture(ne,L.__webglTexture,e.TEXTURE0+Q);let be=r.get(we);if(we.version!==be.__version||ae===!0){if(i.activeTexture(e.TEXTURE0+Q),!(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)){let ce=vt.getPrimaries(vt.workingColorSpace),ye=y.colorSpace===Jr?null:vt.getPrimaries(y.colorSpace),ut=y.colorSpace===Jr||ce===ye?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut)}i.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment);let H=b(y.image,!1,a.maxTextureSize);H=ke(y,H);let me=n.convert(y.format,y.colorSpace),Ce=n.convert(y.type),Ye=P(y.internalFormat,me,Ce,y.normalized,y.colorSpace,y.isVideoTexture);zt(ne,y);let I,ve=y.mipmaps,pe=y.isVideoTexture!==!0,Se=be.__version===void 0||ae===!0,Ne=we.dataReady,Pe=w(y,H);if(y.isDepthTexture)Ye=f(y.format===Ir,y.type),Se&&(pe?i.texStorage2D(e.TEXTURE_2D,1,Ye,H.width,H.height):i.texImage2D(e.TEXTURE_2D,0,Ye,H.width,H.height,0,me,Ce,null));else if(y.isDataTexture)if(ve.length>0){pe&&Se&&i.texStorage2D(e.TEXTURE_2D,Pe,Ye,ve[0].width,ve[0].height);for(let ce=0,ye=ve.length;ce<ye;ce++)I=ve[ce],pe?Ne&&i.texSubImage2D(e.TEXTURE_2D,ce,0,0,I.width,I.height,me,Ce,I.data):i.texImage2D(e.TEXTURE_2D,ce,Ye,I.width,I.height,0,me,Ce,I.data);y.generateMipmaps=!1}else pe?(Se&&i.texStorage2D(e.TEXTURE_2D,Pe,Ye,H.width,H.height),Ne&&jt(y,H,me,Ce)):i.texImage2D(e.TEXTURE_2D,0,Ye,H.width,H.height,0,me,Ce,H.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){pe&&Se&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Pe,Ye,ve[0].width,ve[0].height,H.depth);for(let ce=0,ye=ve.length;ce<ye;ce++)if(I=ve[ce],y.format!==sr)if(me!==null)if(pe){if(Ne)if(y.layerUpdates.size>0){let ut=Uu(I.width,I.height,y.format,y.type);for(let Ke of y.layerUpdates){let le=I.data.subarray(Ke*ut/I.data.BYTES_PER_ELEMENT,(Ke+1)*ut/I.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ce,0,0,Ke,I.width,I.height,1,me,le)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ce,0,0,0,I.width,I.height,H.depth,me,I.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ce,Ye,I.width,I.height,H.depth,0,I.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Ne&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,ce,0,0,0,I.width,I.height,H.depth,me,Ce,I.data):i.texImage3D(e.TEXTURE_2D_ARRAY,ce,Ye,I.width,I.height,H.depth,0,me,Ce,I.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{pe&&Se&&i.texStorage2D(e.TEXTURE_2D,Pe,Ye,ve[0].width,ve[0].height);for(let ce=0,ye=ve.length;ce<ye;ce++)I=ve[ce],y.format!==sr?me!==null?pe?Ne&&i.compressedTexSubImage2D(e.TEXTURE_2D,ce,0,0,I.width,I.height,me,I.data):i.compressedTexImage2D(e.TEXTURE_2D,ce,Ye,I.width,I.height,0,I.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Ne&&i.texSubImage2D(e.TEXTURE_2D,ce,0,0,I.width,I.height,me,Ce,I.data):i.texImage2D(e.TEXTURE_2D,ce,Ye,I.width,I.height,0,me,Ce,I.data)}else if(y.isDataArrayTexture)if(pe){if(Se&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Pe,Ye,H.width,H.height,H.depth),Ne)if(y.layerUpdates.size>0){let ce=Uu(H.width,H.height,y.format,y.type);for(let ye of y.layerUpdates){let ut=H.data.subarray(ye*ce/H.data.BYTES_PER_ELEMENT,(ye+1)*ce/H.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ye,H.width,H.height,1,me,Ce,ut)}y.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,me,Ce,H.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,Ye,H.width,H.height,H.depth,0,me,Ce,H.data);else if(y.isData3DTexture)pe?(Se&&i.texStorage3D(e.TEXTURE_3D,Pe,Ye,H.width,H.height,H.depth),Ne&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,me,Ce,H.data)):i.texImage3D(e.TEXTURE_3D,0,Ye,H.width,H.height,H.depth,0,me,Ce,H.data);else if(y.isFramebufferTexture){if(Se)if(pe)i.texStorage2D(e.TEXTURE_2D,Pe,Ye,H.width,H.height);else{let ce=H.width,ye=H.height;for(let ut=0;ut<Pe;ut++)i.texImage2D(e.TEXTURE_2D,ut,Ye,ce,ye,0,me,Ce,null),ce>>=1,ye>>=1}}else if(y.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let ce=e.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),H.hasAttribute("drawable")||H.setAttribute("drawable",""),H.parentNode!==ce){ce.appendChild(H),g.add(y),ce.onpaint=le=>{let ct=le.changedElements;for(let mt of g)ct.includes(mt.image)&&(mt.needsUpdate=!0)},ce.requestPaint();return}let ye;try{ye=ce.getElementImageDefaultSize(H)}catch(le){if(le.name!=="InvalidStateError")throw le;ce.requestPaint();return}let ut=Math.ceil(ye.width),Ke=Math.ceil(ye.height);if(ut===0||Ke===0)return;(Se||L.__width!==ut||L.__height!==Ke)&&(i.texImage2D(e.TEXTURE_2D,0,e.RGBA8,ut,Ke,0,e.RGBA,e.UNSIGNED_BYTE,null),L.__width=ut,L.__height=Ke),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,H,{width:ut,height:Ke}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ve.length>0){if(pe&&Se){let ce=It(ve[0]);i.texStorage2D(e.TEXTURE_2D,Pe,Ye,ce.width,ce.height)}for(let ce=0,ye=ve.length;ce<ye;ce++)I=ve[ce],pe?Ne&&i.texSubImage2D(e.TEXTURE_2D,ce,0,0,me,Ce,I):i.texImage2D(e.TEXTURE_2D,ce,Ye,me,Ce,I);y.generateMipmaps=!1}else if(pe){if(Se){let ce=It(H);i.texStorage2D(e.TEXTURE_2D,Pe,Ye,ce.width,ce.height)}Ne&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,me,Ce,H)}else i.texImage2D(e.TEXTURE_2D,0,Ye,me,Ce,H);U(y)&&y.mipmapsAutoUpdate===!0&&A(ne),be.__version=we.version,y.onUpdate&&y.onUpdate(y)}L.__version=y.version}function qi(L,y,Q){if(y.image.length!==6)return;let ne=Ii(L,y),ae=y.source;i.bindTexture(e.TEXTURE_CUBE_MAP,L.__webglTexture,e.TEXTURE0+Q);let we=r.get(ae);if(ae.version!==we.__version||ne===!0){i.activeTexture(e.TEXTURE0+Q);let be=vt.getPrimaries(vt.workingColorSpace),H=y.colorSpace===Jr?null:vt.getPrimaries(y.colorSpace),me=y.colorSpace===Jr||be===H?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let Ce=y.isCompressedTexture||y.image[0].isCompressedTexture,Ye=y.image[0]&&y.image[0].isDataTexture,I=[];for(let le=0;le<6;le++)!Ce&&!Ye?I[le]=b(y.image[le],!0,a.maxCubemapSize):I[le]=Ye?y.image[le].image:y.image[le],I[le]=ke(y,I[le]);let ve=I[0],pe=n.convert(y.format,y.colorSpace),Se=n.convert(y.type),Ne=P(y.internalFormat,pe,Se,y.normalized,y.colorSpace),Pe=y.isVideoTexture!==!0,ce=we.__version===void 0||ne===!0,ye=ae.dataReady,ut=w(y,ve);zt(e.TEXTURE_CUBE_MAP,y);let Ke;if(y.isDepthTexture){if(Ne=f(y.format===Ir,y.type),ce)if(Pe)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,Ne,ve.width,ve.height);else for(let le=0;le<6;le++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Ne,ve.width,ve.height,0,pe,Se,null)}else if(Ce){Pe&&ce&&i.texStorage2D(e.TEXTURE_CUBE_MAP,ut,Ne,ve.width,ve.height);for(let le=0;le<6;le++){Ke=I[le].mipmaps;for(let ct=0;ct<Ke.length;ct++){let mt=Ke[ct];y.format!==sr?pe!==null?Pe?ye&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,ct,0,0,mt.width,mt.height,pe,mt.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,ct,Ne,mt.width,mt.height,0,mt.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?ye&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,ct,0,0,mt.width,mt.height,pe,Se,mt.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,ct,Ne,mt.width,mt.height,0,pe,Se,mt.data)}}}else{if(Ke=y.mipmaps,Pe&&ce){Ke.length>0&&ut++;let le=It(I[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,ut,Ne,le.width,le.height)}for(let le=0;le<6;le++)if(Ye){Pe?ye&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,I[le].width,I[le].height,pe,Se,I[le].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Ne,I[le].width,I[le].height,0,pe,Se,I[le].data);for(let ct=0;ct<Ke.length;ct++){let mt=Ke[ct].image[le].image;Pe?ye&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,ct+1,0,0,mt.width,mt.height,pe,Se,mt.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,ct+1,Ne,mt.width,mt.height,0,pe,Se,mt.data)}}else{Pe?ye&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,pe,Se,I[le]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Ne,pe,Se,I[le]);for(let ct=0;ct<Ke.length;ct++){let mt=Ke[ct];Pe?ye&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,ct+1,0,0,pe,Se,mt.image[le]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+le,ct+1,Ne,pe,Se,mt.image[le])}}}U(y)&&y.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),we.__version=ae.version,y.onUpdate&&y.onUpdate(y)}L.__version=y.version}function Vt(L,y,Q,ne,ae,we){let be=n.convert(Q.format,Q.colorSpace),H=n.convert(Q.type),me=P(Q.internalFormat,be,H,Q.normalized,Q.colorSpace),Ce=r.get(y),Ye=r.get(Q);if(Ye.__renderTarget=y,!Ce.__hasExternalTextures){let I=Math.max(1,y.width>>we),ve=Math.max(1,y.height>>we);ae===e.TEXTURE_3D||ae===e.TEXTURE_2D_ARRAY?i.texImage3D(ae,we,me,I,ve,y.depth,0,be,H,null):i.texImage2D(ae,we,me,I,ve,0,be,H,null)}i.bindFramebuffer(e.FRAMEBUFFER,L),Ze(y)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ne,ae,Ye.__webglTexture,0,Ee(y)):(ae===e.TEXTURE_2D||ae>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ne,ae,Ye.__webglTexture,we),i.bindFramebuffer(e.FRAMEBUFFER,null)}function si(L,y,Q){if(e.bindRenderbuffer(e.RENDERBUFFER,L),y.depthBuffer){let ne=y.depthTexture,ae=ne&&ne.isDepthTexture?ne.type:null,we=f(y.stencilBuffer,ae),be=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ze(y)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(y),we,y.width,y.height):Q?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(y),we,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,we,y.width,y.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,be,e.RENDERBUFFER,L)}else{let ne=y.textures;for(let ae=0;ae<ne.length;ae++){let we=ne[ae],be=n.convert(we.format,we.colorSpace),H=n.convert(we.type),me=P(we.internalFormat,be,H,we.normalized,we.colorSpace);Ze(y)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(y),me,y.width,y.height):Q?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(y),me,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,me,y.width,y.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Di(L,y,Q){let ne=y.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,L),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=r.get(y.depthTexture);ae.__renderTarget=y;let we=ne?y.depthTexture.image[0]:y.depthTexture.image;(!ae.__webglTexture||we.width!==y.width||we.height!==y.height)&&(we.width=y.width,we.height=y.height,y.depthTexture.needsUpdate=!0),ne?Te(y.depthTexture,0):De(y.depthTexture,0);let be=ae.__webglTexture,H=Ee(y),me=ne?e.TEXTURE_CUBE_MAP_POSITIVE_X+Q:e.TEXTURE_2D,Ce=y.depthTexture.format===Ir?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(y.depthTexture.format===Ur)Ze(y)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ce,me,be,0,H):e.framebufferTexture2D(e.FRAMEBUFFER,Ce,me,be,0);else if(y.depthTexture.format===Ir)Ze(y)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ce,me,be,0,H):e.framebufferTexture2D(e.FRAMEBUFFER,Ce,me,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zt(L){let y=r.get(L),Q=L.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==L.depthTexture){let ne=L.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ne){let ae=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ne.removeEventListener("dispose",ae)};ne.addEventListener("dispose",ae),y.__depthDisposeCallback=ae}y.__boundDepthTexture=ne}if(L.depthTexture&&!y.__autoAllocateDepthBuffer)if(Q)for(let ne=0;ne<6;ne++)Di(y.__webglFramebuffer[ne],L,ne);else L.texture.mipmaps.length>0?Di(y.__webglFramebuffer[0],L,0):Di(y.__webglFramebuffer,L,0);else if(Q){y.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(i.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[ne]),y.__webglDepthbuffer[ne]===void 0)y.__webglDepthbuffer[ne]=e.createRenderbuffer(),si(y.__webglDepthbuffer[ne],L,!1);else{let ae=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,we=y.__webglDepthbuffer[ne];e.bindRenderbuffer(e.RENDERBUFFER,we),e.framebufferRenderbuffer(e.FRAMEBUFFER,ae,e.RENDERBUFFER,we)}}else if(L.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=e.createRenderbuffer(),si(y.__webglDepthbuffer,L,!1);else{let ne=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ae=y.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ae),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,ae)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function Oi(L,y,Q){let ne=r.get(L);y!==void 0&&Vt(ne.__webglFramebuffer,L,L.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),Q!==void 0&&Zt(L)}function X(L){let y=L.texture,Q=r.get(L),ne=r.get(y);L.addEventListener("dispose",Y),N(L);let ae=L.textures,we=L.isWebGLCubeRenderTarget===!0,be=ae.length>1;if(be||(ne.__webglTexture===void 0&&(ne.__webglTexture=e.createTexture()),ne.__version=y.version,o.memory.textures++),we){Q.__webglFramebuffer=[];for(let H=0;H<6;H++)if(y.mipmaps.length>0){Q.__webglFramebuffer[H]=[];for(let me=0;me<y.mipmaps.length;me++)Q.__webglFramebuffer[H][me]=e.createFramebuffer()}else Q.__webglFramebuffer[H]=e.createFramebuffer()}else{if(y.mipmaps.length>0){Q.__webglFramebuffer=[];for(let H=0;H<y.mipmaps.length;H++)Q.__webglFramebuffer[H]=e.createFramebuffer()}else Q.__webglFramebuffer=e.createFramebuffer();if(be)for(let H=0,me=ae.length;H<me;H++){let Ce=r.get(ae[H]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=e.createTexture(),o.memory.textures++)}if(L.samples>0&&Ze(L)===!1){Q.__webglMultisampledFramebuffer=e.createFramebuffer(),Q.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let H=0;H<ae.length;H++){let me=ae[H];Q.__webglColorRenderbuffer[H]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,Q.__webglColorRenderbuffer[H]);let Ce=n.convert(me.format,me.colorSpace),Ye=n.convert(me.type),I=P(me.internalFormat,Ce,Ye,me.normalized,me.colorSpace,L.isXRRenderTarget===!0),ve=Ee(L);e.renderbufferStorageMultisample(e.RENDERBUFFER,ve,I,L.width,L.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+H,e.RENDERBUFFER,Q.__webglColorRenderbuffer[H])}e.bindRenderbuffer(e.RENDERBUFFER,null),L.depthBuffer&&(Q.__webglDepthRenderbuffer=e.createRenderbuffer(),si(Q.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(we){i.bindTexture(e.TEXTURE_CUBE_MAP,ne.__webglTexture),zt(e.TEXTURE_CUBE_MAP,y);for(let H=0;H<6;H++)if(y.mipmaps.length>0)for(let me=0;me<y.mipmaps.length;me++)Vt(Q.__webglFramebuffer[H][me],L,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+H,me);else Vt(Q.__webglFramebuffer[H],L,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);U(y)?A(e.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),i.unbindTexture()}else if(be){for(let H=0,me=ae.length;H<me;H++){let Ce=ae[H],Ye=r.get(Ce),I=e.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(I=L.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(I,Ye.__webglTexture),zt(I,Ce),Vt(Q.__webglFramebuffer,L,Ce,e.COLOR_ATTACHMENT0+H,I,0),U(Ce)&&A(I)}i.unbindTexture()}else{let H=e.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(H=L.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(H,ne.__webglTexture),zt(H,y),y.mipmaps.length>0)for(let me=0;me<y.mipmaps.length;me++)Vt(Q.__webglFramebuffer[me],L,y,e.COLOR_ATTACHMENT0,H,me);else Vt(Q.__webglFramebuffer,L,y,e.COLOR_ATTACHMENT0,H,0);U(y)?A(H):y.mipmaps.length>0&&e.texParameteri(H,e.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),i.unbindTexture()}L.depthBuffer&&Zt(L)}function Ki(L){let y=L.textures;for(let Q=0,ne=y.length;Q<ne;Q++){let ae=y[Q];if(U(ae)&&ae.mipmapsAutoUpdate===!0){let we=D(L),be=r.get(ae).__webglTexture;i.bindTexture(we,be),A(we),i.unbindTexture()}}}let Rt=[];function Jt(L){if(L.samples>0){if(Ze(L)===!1){let y=L.textures,Q=L.width,ne=L.height,ae=e.COLOR_BUFFER_BIT,we=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,be=r.get(L),H=y.length>1;if(H)for(let me=0;me<y.length;me++)i.bindFramebuffer(e.FRAMEBUFFER,be.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,be.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let me=0;me<y.length;me++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ae|=e.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ae|=e.STENCIL_BUFFER_BIT)),H){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,be.__webglColorRenderbuffer[me]);let Ce=r.get(y[me]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ce,0)}e.blitFramebuffer(0,0,Q,ne,0,0,Q,ne,ae,e.NEAREST),h===!0&&(Rt.length=0,Rt.push(e.COLOR_ATTACHMENT0+me),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Rt.push(we),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Rt))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),H)for(let me=0;me<y.length;me++){i.bindFramebuffer(e.FRAMEBUFFER,be.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.RENDERBUFFER,be.__webglColorRenderbuffer[me]);let Ce=r.get(y[me]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,be.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.TEXTURE_2D,Ce,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&h){let y=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[y])}}}function Ee(L){return Math.min(a.maxSamples,L.samples)}function Ze(L){let y=r.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ze(L){let y=o.render.frame;p.get(L)!==y&&(p.set(L,y),L.update())}function ke(L,y){let Q=L.colorSpace,ne=L.format,ae=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Q!==Is&&Q!==Jr&&(vt.getTransfer(Q)===At?(ne!==sr||ae!==Gi)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",Q)),y}function It(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(d.width=L.naturalWidth||L.width,d.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(d.width=L.displayWidth,d.height=L.displayHeight):(d.width=L.width,d.height=L.height),d}this.allocateTextureUnit=oe,this.resetTextureUnits=se,this.getTextureUnits=Be,this.setTextureUnits=We,this.setTexture2D=De,this.setTexture2DArray=Xe,this.setTexture3D=He,this.setTextureCube=Te,this.rebindTextures=Oi,this.setupRenderTarget=X,this.updateRenderTargetMipmap=Ki,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=Vt,this.useMultisampledRTT=Ze,this.dispose=Z}function Ix(e,t){function i(r,a=Jr){let n,o=vt.getTransfer(a);if(r===Gi)return e.UNSIGNED_BYTE;if(r===Qo)return e.UNSIGNED_SHORT_4_4_4_4;if(r===el)return e.UNSIGNED_SHORT_5_5_5_1;if(r===mh)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===gh)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===ph)return e.BYTE;if(r===fh)return e.SHORT;if(r===Un)return e.UNSIGNED_SHORT;if(r===$o)return e.INT;if(r===nr)return e.UNSIGNED_INT;if(r===Hi)return e.FLOAT;if(r===gi)return e.HALF_FLOAT;if(r===vh)return e.ALPHA;if(r===_h)return e.RGB;if(r===sr)return e.RGBA;if(r===Ur)return e.DEPTH_COMPONENT;if(r===Ir)return e.DEPTH_STENCIL;if(r===As)return e.RED;if(r===tl)return e.RED_INTEGER;if(r===ma)return e.RG;if(r===il)return e.RG_INTEGER;if(r===rl)return e.RGBA_INTEGER;if(r===Rs||r===Cs||r===Ps||r===Ls)if(o===At)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===Rs)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Cs)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ps)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ls)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===Rs)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Cs)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ps)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ls)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===al||r===nl||r===sl||r===ol)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===al)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===nl)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===sl)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ol)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ll||r===cl||r===hl||r===ul||r===dl||r===Ds||r===pl)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===ll||r===cl)return o===At?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===hl)return o===At?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(r===ul)return n.COMPRESSED_R11_EAC;if(r===dl)return n.COMPRESSED_SIGNED_R11_EAC;if(r===Ds)return n.COMPRESSED_RG11_EAC;if(r===pl)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===fl||r===ml||r===gl||r===vl||r===_l||r===xl||r===Ml||r===Sl||r===yl||r===Tl||r===El||r===wl||r===bl||r===Al)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===fl)return o===At?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ml)return o===At?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===gl)return o===At?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===vl)return o===At?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===_l)return o===At?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===xl)return o===At?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ml)return o===At?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Sl)return o===At?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===yl)return o===At?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Tl)return o===At?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===El)return o===At?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===wl)return o===At?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===bl)return o===At?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Al)return o===At?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Rl||r===Cl||r===Pl)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===Rl)return o===At?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Cl)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Pl)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Ll||r===Dl||r===Ns||r===Nl)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===Ll)return n.COMPRESSED_RED_RGTC1_EXT;if(r===Dl)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ns)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Nl)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Wa?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var Ox=`
void main() {
gl_Position = vec4( position, 1.0 );
}`,Fx=`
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
}`,Bx=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new gu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ui({vertexShader:Ox,fragmentShader:Fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ui(new dc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zx=class extends ga{constructor(e,t){super();let i=this,r=null,a=1,n=null,o="local-floor",c=1,h=null,d=null,p=null,g=null,m=null,x=null,S=typeof XRWebGLBinding<"u",E=new Bx,M={},v=t.getContextAttributes(),b=null,U=null,A=[],D=[],P=new Je,f=null,w=null,N=new Yi;N.viewport=new Ot;let B=new Yi;B.viewport=new Ot;let z=[N,B],Y=new Om,V=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let Me=A[oe];return Me===void 0&&(Me=new ql,A[oe]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(oe){let Me=A[oe];return Me===void 0&&(Me=new ql,A[oe]=Me),Me.getGripSpace()},this.getHand=function(oe){let Me=A[oe];return Me===void 0&&(Me=new ql,A[oe]=Me),Me.getHandSpace()};function Z(oe){let Me=D.indexOf(oe.inputSource);if(Me===-1)return;let De=A[Me];De!==void 0&&(De.update(oe.inputSource,oe.frame,h||n),De.dispatchEvent({type:oe.type,data:oe.inputSource}))}function fe(){r.removeEventListener("select",Z),r.removeEventListener("selectstart",Z),r.removeEventListener("selectend",Z),r.removeEventListener("squeeze",Z),r.removeEventListener("squeezestart",Z),r.removeEventListener("squeezeend",Z),r.removeEventListener("end",fe),r.removeEventListener("inputsourceschange",ee);for(let oe=0;oe<A.length;oe++){let Me=D[oe];Me!==null&&(D[oe]=null,A[oe].disconnect(Me))}V=null,K=null,E.reset();for(let oe in M)delete M[oe];if(e.setRenderTarget(b),m=null,g=null,p=null,r=null,U=null,We.stop(),i.isPresenting=!1,e.setPixelRatio(f),e.setSize(P.width,P.height,!1),w!==null){let oe=w.camera;oe.fov=w.fov,oe.zoom=w.zoom,oe.updateProjectionMatrix(),w=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){a=oe,i.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){o=oe,i.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||n},this.setReferenceSpace=function(oe){h=oe},this.getBaseLayer=function(){return g!==null?g:m},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(r,t)),p},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(oe){if(r=oe,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",Z),r.addEventListener("selectstart",Z),r.addEventListener("selectend",Z),r.addEventListener("squeeze",Z),r.addEventListener("squeezestart",Z),r.addEventListener("squeezeend",Z),r.addEventListener("end",fe),r.addEventListener("inputsourceschange",ee),v.xrCompatible!==!0&&await t.makeXRCompatible(),f=e.getPixelRatio(),e.getSize(P),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,De=null,Xe=null;v.depth&&(Xe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=v.stencil?Ir:Ur,De=v.stencil?Wa:nr);let He={colorFormat:t.RGBA8,depthFormat:Xe,scaleFactor:a};p=this.getBinding(),g=p.createProjectionLayer(He),r.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),U=new vi(g.textureWidth,g.textureHeight,{format:sr,type:Gi,depthTexture:new Ea(g.textureWidth,g.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let Me={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(r,t,Me),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),U=new vi(m.framebufferWidth,m.framebufferHeight,{format:sr,type:Gi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(c),h=null,n=await r.requestReferenceSpace(o),We.setContext(r),We.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function ee(oe){for(let Me=0;Me<oe.removed.length;Me++){let De=oe.removed[Me],Xe=D.indexOf(De);Xe>=0&&(D[Xe]=null,A[Xe].disconnect(De))}for(let Me=0;Me<oe.added.length;Me++){let De=oe.added[Me],Xe=D.indexOf(De);if(Xe===-1){for(let Te=0;Te<A.length;Te++)if(Te>=D.length){D.push(De),Xe=Te;break}else if(D[Te]===null){D[Te]=De,Xe=Te;break}if(Xe===-1)break}let He=A[Xe];He&&He.connect(De)}}function he(oe,Me){Me===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(Me.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(r===null)return;let Me=oe.near,De=oe.far;E.texture!==null&&(E.depthNear>0&&(Me=E.depthNear),E.depthFar>0&&(De=E.depthFar)),Y.near=B.near=N.near=Me,Y.far=B.far=N.far=De,(V!==Y.near||K!==Y.far)&&(r.updateRenderState({depthNear:Y.near,depthFar:Y.far}),V=Y.near,K=Y.far),Y.layers.mask=oe.layers.mask|6,N.layers.mask=Y.layers.mask&-5,B.layers.mask=Y.layers.mask&-3;let Xe=oe.parent,He=Y.cameras;he(Y,Xe);for(let Te=0;Te<He.length;Te++)he(He[Te],Xe);Y.projectionMatrix.copy(N.projectionMatrix),Y.projectionMatrixInverse.copy(N.projectionMatrixInverse),w===null&&oe.isPerspectiveCamera&&(w={camera:oe,fov:oe.fov,zoom:oe.zoom}),re(oe,Y,Xe)};function re(oe,Me,De){De===null?oe.matrix.copy(Me.matrixWorld):(oe.matrix.copy(De.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(Me.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(Me.projectionMatrix),oe.projectionMatrixInverse.copy(Me.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=Fn*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(g===null&&m===null))return c},this.setFoveation=function(oe){c=oe,g!==null&&(g.fixedFoveation=oe),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=oe)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(Y)},this.getCameraTexture=function(oe){return M[oe]};let se=null;function Be(oe,Me){if(d=Me.getViewerPose(h||n),x=Me,d!==null){let De=d.views;m!==null&&(e.setRenderTargetFramebuffer(U,m.framebuffer),e.setRenderTarget(U));let Xe=!1;De.length!==Y.cameras.length&&(Y.cameras.length=0,Xe=!0);for(let Te=0;Te<De.length;Te++){let at=De[Te],_t=null;if(m!==null)_t=m.getViewport(at);else{let zt=p.getViewSubImage(g,at);_t=zt.viewport,Te===0&&(e.setRenderTargetTextures(U,zt.colorTexture,zt.depthStencilTexture),e.setRenderTarget(U))}let qe=z[Te];qe===void 0&&(qe=new Yi,qe.layers.enable(Te),qe.viewport=new Ot,z[Te]=qe),qe.matrix.fromArray(at.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(at.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(_t.x,_t.y,_t.width,_t.height),Te===0&&(Y.matrix.copy(qe.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),Xe===!0&&Y.cameras.push(qe)}let He=r.enabledFeatures;if(He&&He.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){p=i.getBinding();let Te=p.getDepthInformation(De[0]);Te&&Te.isValid&&Te.texture&&E.init(Te,r.renderState)}if(He&&He.includes("camera-access")&&S){e.state.unbindTexture(),p=i.getBinding();for(let Te=0;Te<De.length;Te++){let at=De[Te].camera;if(at){let _t=M[at];_t||(_t=new gu,M[at]=_t);let qe=p.getCameraImage(at);_t.sourceTexture=qe}}}}for(let De=0;De<A.length;De++){let Xe=D[De],He=A[De];Xe!==null&&He!==void 0&&He.update(Xe,Me,h||n)}se&&se(oe,Me),Me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Me}),x=null}let We=new Iu;We.setAnimationLoop(Be),this.setAnimationLoop=function(oe){se=oe},this.dispose=function(){}}},kx=new Dt,pd=new rt;pd.set(-1,0,0,0,1,0,0,0,1);function Gx(e,t){function i(M,v){M.matrixAutoUpdate===!0&&M.updateMatrix(),v.value.copy(M.matrix)}function r(M,v){v.color.getRGB(M.fogColor.value,Mu(e)),v.isFog?(M.fogNear.value=v.near,M.fogFar.value=v.far):v.isFogExp2&&(M.fogDensity.value=v.density)}function a(M,v,b,U,A){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?n(M,v):v.isMeshLambertMaterial?(n(M,v),v.envMap&&(M.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(n(M,v),g(M,v)):v.isMeshPhongMaterial?(n(M,v),p(M,v),v.envMap&&(M.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(n(M,v),m(M,v),v.isMeshPhysicalMaterial&&x(M,v,A)):v.isMeshMatcapMaterial?(n(M,v),S(M,v)):v.isMeshDepthMaterial?n(M,v):v.isMeshDistanceMaterial?(n(M,v),E(M,v)):v.isMeshNormalMaterial?n(M,v):v.isLineBasicMaterial?(o(M,v),v.isLineDashedMaterial&&c(M,v)):v.isPointsMaterial?h(M,v,b,U):v.isSpriteMaterial?d(M,v):v.isShadowMaterial?(M.color.value.copy(v.color),M.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function n(M,v){M.opacity.value=v.opacity,v.color&&M.diffuse.value.copy(v.color),v.emissive&&M.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(M.map.value=v.map,i(v.map,M.mapTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,i(v.alphaMap,M.alphaMapTransform)),v.bumpMap&&(M.bumpMap.value=v.bumpMap,i(v.bumpMap,M.bumpMapTransform),M.bumpScale.value=v.bumpScale,v.side===Kt&&(M.bumpScale.value*=-1)),v.normalMap&&(M.normalMap.value=v.normalMap,i(v.normalMap,M.normalMapTransform),M.normalScale.value.copy(v.normalScale),v.side===Kt&&M.normalScale.value.negate()),v.displacementMap&&(M.displacementMap.value=v.displacementMap,i(v.displacementMap,M.displacementMapTransform),M.displacementScale.value=v.displacementScale,M.displacementBias.value=v.displacementBias),v.emissiveMap&&(M.emissiveMap.value=v.emissiveMap,i(v.emissiveMap,M.emissiveMapTransform)),v.specularMap&&(M.specularMap.value=v.specularMap,i(v.specularMap,M.specularMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest);let b=t.get(v),U=b.envMap,A=b.envMapRotation;U&&(M.envMap.value=U,M.envMapRotation.value.setFromMatrix4(kx.makeRotationFromEuler(A)).transpose(),U.isCubeTexture&&U.isRenderTargetTexture===!1&&M.envMapRotation.value.premultiply(pd),M.reflectivity.value=v.reflectivity,M.ior.value=v.ior,M.refractionRatio.value=v.refractionRatio),v.lightMap&&(M.lightMap.value=v.lightMap,M.lightMapIntensity.value=v.lightMapIntensity,i(v.lightMap,M.lightMapTransform)),v.aoMap&&(M.aoMap.value=v.aoMap,M.aoMapIntensity.value=v.aoMapIntensity,i(v.aoMap,M.aoMapTransform))}function o(M,v){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,v.map&&(M.map.value=v.map,i(v.map,M.mapTransform))}function c(M,v){M.dashSize.value=v.dashSize,M.totalSize.value=v.dashSize+v.gapSize,M.scale.value=v.scale}function h(M,v,b,U){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,M.size.value=v.size*b,M.scale.value=U*.5,v.map&&(M.map.value=v.map,i(v.map,M.uvTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,i(v.alphaMap,M.alphaMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest)}function d(M,v){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,M.rotation.value=v.rotation,v.map&&(M.map.value=v.map,i(v.map,M.mapTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,i(v.alphaMap,M.alphaMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest)}function p(M,v){M.specular.value.copy(v.specular),M.shininess.value=Math.max(v.shininess,1e-4)}function g(M,v){v.gradientMap&&(M.gradientMap.value=v.gradientMap)}function m(M,v){M.metalness.value=v.metalness,v.metalnessMap&&(M.metalnessMap.value=v.metalnessMap,i(v.metalnessMap,M.metalnessMapTransform)),M.roughness.value=v.roughness,v.roughnessMap&&(M.roughnessMap.value=v.roughnessMap,i(v.roughnessMap,M.roughnessMapTransform)),v.envMap&&(M.envMapIntensity.value=v.envMapIntensity)}function x(M,v,b){M.ior.value=v.ior,v.diffuseRoughness>0&&(M.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(M.diffuseRoughnessMap.value=v.diffuseRoughnessMap,i(v.diffuseRoughnessMap,M.diffuseRoughnessMapTransform))),v.sheen>0&&(M.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),M.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(M.sheenColorMap.value=v.sheenColorMap,i(v.sheenColorMap,M.sheenColorMapTransform)),v.sheenRoughnessMap&&(M.sheenRoughnessMap.value=v.sheenRoughnessMap,i(v.sheenRoughnessMap,M.sheenRoughnessMapTransform))),v.clearcoat>0&&(M.clearcoat.value=v.clearcoat,M.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(M.clearcoatMap.value=v.clearcoatMap,i(v.clearcoatMap,M.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,i(v.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(M.clearcoatNormalMap.value=v.clearcoatNormalMap,i(v.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Kt&&M.clearcoatNormalScale.value.negate())),v.dispersion>0&&(M.dispersion.value=v.dispersion),v.retroreflectivity>0&&(M.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(M.iridescence.value=v.iridescence,M.iridescenceIOR.value=v.iridescenceIOR,M.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,M.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(M.iridescenceMap.value=v.iridescenceMap,i(v.iridescenceMap,M.iridescenceMapTransform)),v.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=v.iridescenceThicknessMap,i(v.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),v.transmission>0&&(M.transmission.value=v.transmission,M.transmissionSamplerMap.value=b.texture,M.transmissionSamplerSize.value.set(b.width,b.height),v.transmissionMap&&(M.transmissionMap.value=v.transmissionMap,i(v.transmissionMap,M.transmissionMapTransform)),M.thickness.value=v.thickness,v.thicknessMap&&(M.thicknessMap.value=v.thicknessMap,i(v.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=v.attenuationDistance,M.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(M.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(M.anisotropyMap.value=v.anisotropyMap,i(v.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=v.specularIntensity,M.specularColor.value.copy(v.specularColor),v.specularColorMap&&(M.specularColorMap.value=v.specularColorMap,i(v.specularColorMap,M.specularColorMapTransform)),v.specularIntensityMap&&(M.specularIntensityMap.value=v.specularIntensityMap,i(v.specularIntensityMap,M.specularIntensityMapTransform))}function S(M,v){v.matcap&&(M.matcap.value=v.matcap)}function E(M,v){let b=t.get(v).light;M.referencePosition.value.setFromMatrixPosition(b.matrixWorld),M.nearDistance.value=b.shadow.camera.near,M.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function Hx(e,t,i,r){let a={},n={};function o(b,U){let A=U.program;r.uniformBlockBinding(b,A,a[b.id])}function c(b,U){let A=a[b.id];A===void 0&&(S(b),A=h(b),a[b.id]=A,b.addEventListener("dispose",M));let D=U.program;r.updateUBOMapping(b,D);let P=t.render.frame;n[b.id]!==P&&(d(b),n[b.id]=P)}function h(b){let U=e.createBuffer(),A=b.__size,D=b.usage;return e.bindBuffer(e.UNIFORM_BUFFER,U),e.bufferData(e.UNIFORM_BUFFER,A,D),e.bindBuffer(e.UNIFORM_BUFFER,null),U}function d(b){let U=a[b.id],A=b.uniforms,D=b.__cache;e.bindBuffer(e.UNIFORM_BUFFER,U);for(let P=0,f=A.length;P<f;P++){let w=A[P];if(Array.isArray(w))for(let N=0,B=w.length;N<B;N++)p(w[N],P,N,D);else p(w,P,0,D)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(b,U,A,D){if(m(b,U,A,D)===!0){let P=b.__offset,f=b.value;if(Array.isArray(f)){let w=0;for(let N=0;N<f.length;N++){let B=f[N],z=E(B,!0);g(B,b.__data,w),w+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else g(f,b.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,P,b.__data)}}function g(b,U,A){typeof b=="number"||typeof b=="boolean"?U[A]=b:b.isMatrix3?(U[A]=b.elements[0],U[A+1]=b.elements[1],U[A+2]=b.elements[2],U[A+3]=0,U[A+4]=b.elements[3],U[A+5]=b.elements[4],U[A+6]=b.elements[5],U[A+7]=0,U[A+8]=b.elements[6],U[A+9]=b.elements[7],U[A+10]=b.elements[8],U[A+11]=0):ArrayBuffer.isView(b)?U.set(b.subarray(0,U.length-A),A):b.toArray(U,A)}function m(b,U,A,D){let P=b.value,f=U+"_"+A;if(Array.isArray(P)){D[f]===void 0&&(D[f]=[]);let w=D[f],N=!1;for(let B=0;B<P.length;B++)x(P[B],w,B)===!0&&(N=!0);return N}return x(P,D,f)}function x(b,U,A){if(U[A]===void 0)return typeof b=="number"||typeof b=="boolean"?U[A]=b:ArrayBuffer.isView(b)?U[A]=b.slice():U[A]=b.clone(),!0;{let D=U[A];if(typeof b=="number"||typeof b=="boolean"){if(D!==b)return U[A]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(D.equals(b)===!1)return D.copy(b),!0}}return!1}function S(b){let U=b.uniforms,A=0,D=16;for(let f=0,w=U.length;f<w;f++){let N=Array.isArray(U[f])?U[f]:[U[f]];for(let B=0,z=N.length;B<z;B++){let Y=N[B],V=Array.isArray(Y.value)?Y.value:[Y.value],K=Array.isArray(U[f])||Array.isArray(Y.value),Z=A;for(let ee=0,he=V.length;ee<he;ee++){let re=V[ee],se=E(re,K),Be=A%D,We=Be%se.boundary,oe=Be+We;A+=We,oe!==0&&D-oe<se.storage&&(A+=D-oe),ee===0&&(Z=A),A+=se.storage}let fe=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new fe((A-Z)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=Z}}let P=A%D;return P>0&&(A+=D-P),b.__size=A,b.__cache={},this}function E(b,U){let A={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(A.boundary=4,A.storage=4):b.isVector2?(A.boundary=8,A.storage=8):b.isVector3||b.isColor?(A.boundary=16,A.storage=12):b.isVector4?(A.boundary=16,A.storage=16):b.isMatrix3?(A.boundary=16,A.storage=48):b.isMatrix4?(A.boundary=16,A.storage=64):b.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(A.boundary=16,A.storage=b.byteLength):et("WebGLRenderer: Unsupported uniform value type.",b),U===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function M(b){let U=b.target;U.removeEventListener("dispose",M),e.deleteBuffer(a[U.id]),delete a[U.id],delete n[U.id]}function v(){for(let b in a)e.deleteBuffer(a[b]);a={},n={}}return{bind:o,update:c,dispose:v}}var Vx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Sr=null;function Wx(){return Sr===null&&(Sr=new hc(Vx,16,16,ma,gi),Sr.name="DFG_LUT",Sr.minFilter=Si,Sr.magFilter=Si,Sr.wrapS=Nr,Sr.wrapT=Nr,Sr.generateMipmaps=!1,Sr.needsUpdate=!0),Sr}var Xx=class{constructor(e={}){let{canvas:t=hf(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:g=!1,outputBufferType:m=Gi}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=n;let S=m,E=new Set([rl,il,tl]),M=new Set([Gi,nr,Un,Wa,Qo,el]),v=new Uint32Array(4),b=new Int32Array(4),U={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,D=null,P=[],f=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,B=!1,z=null,Y=null,V=null,K=null;this._outputColorSpace=Vi;let Z=0,fe=0,ee=null,he=-1,re=null,se=new Ot,Be=new Ot,We=null,oe=new $e(0),Me=0,De=t.width,Xe=t.height,He=1,Te=null,at=null,_t=new Ot(0,0,De,Xe),qe=new Ot(0,0,De,Xe),zt=!1,Ii=new jn,ai=new tm,jt=!1,ni=!1,qi=new Dt,Vt=new q,si=new Ot,Di={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function Oi(){return ee===null?He:1}let X=i;function Ki(T,O){return t.getContext(T,O)}let Rt,Jt,Ee,Ze,ze,ke,It,L,y,Q,ne,ae,we,be,H,me,Ce,Ye,I,ve,pe,Se,Ne;try{let T={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r188"),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",ut,!1),t.addEventListener("webglcontextcreationerror",Ke,!1),X===null){let O="webgl2";if(X=Ki(O,T),X===null)throw Ki(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pe()}catch(T){throw t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",Ke,!1),tt("WebGLRenderer: "+T.message),T}function Pe(){Rt=new qv(X),Rt.init(),pe=new Ix(X,Rt),Jt=new Fv(X,Rt,e,pe),Ee=new Nx(X,Rt),Jt.reversedDepthBuffer&&g&&Ee.buffers.depth.setReversed(!0),Y=X.createFramebuffer(),V=X.createFramebuffer(),K=X.createFramebuffer(),Ze=new Jv(X),ze=new xx,ke=new Ux(X,Rt,Ee,ze,Jt,pe,Ze),It=new Yv(N),L=new Km(X),Se=new Iv(X,L),y=new Kv(X,L,Ze,Se),Q=new Qv(X,y,L,Se,Ze),Ye=new $v(X,Jt,ke),H=new Bv(ze),ne=new _x(N,It,Rt,Jt,Se,H),ae=new Gx(N,ze),we=new Sx,be=new Ax(Rt),Ce=new Uv(N,It,Ee,Q,x,c),me=new Dx(N,Q,Jt),Ne=new Hx(X,Ze,Jt,Ee),I=new Ov(X,Rt,Ze),ve=new Zv(X,Rt,Ze),Ze.programs=ne.programs,N.capabilities=Jt,N.extensions=Rt,N.properties=ze,N.renderLists=we,N.shadowMap=me,N.state=Ee,N.info=Ze}S!==Gi&&(w=new t_(S,t.width,t.height,o,r,a));let ce=new zx(N,X);this.xr=ce,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let T=Rt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Rt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return He},this.setPixelRatio=function(T){T===void 0||T===He||(He=T,this.setSize(De,Xe,!1))},this.getSize=function(T){return T.set(De,Xe)},this.setSize=function(T,O,W=!0){if(ce.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}De=T,Xe=O,t.width=Math.floor(T*He),t.height=Math.floor(O*He),W===!0&&(t.style.width=T+"px",t.style.height=O+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(De*He,Xe*He).floor()},this.setDrawingBufferSize=function(T,O,W){De=T,Xe=O,He=W,t.width=Math.floor(T*W),t.height=Math.floor(O*W),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(S===Gi){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(se)},this.getViewport=function(T){return T.copy(_t)},this.setViewport=function(T,O,W,$){T.isVector4?_t.set(T.x,T.y,T.z,T.w):_t.set(T,O,W,$),Ee.viewport(se.copy(_t).multiplyScalar(Oi()).round())},this.getScissor=function(T){return T.copy(qe)},this.setScissor=function(T,O,W,$){T.isVector4?qe.set(T.x,T.y,T.z,T.w):qe.set(T,O,W,$),Ee.scissor(Be.copy(qe).multiplyScalar(Oi()).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(T){Ee.setScissorTest(zt=T)},this.setOpaqueSort=function(T){Te=T},this.setTransparentSort=function(T){at=T},this.getClearColor=function(T){return T.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,W=!0){let $=0;if(T){let j=!1;if(ee!==null){let _e=ee.texture.format;j=E.has(_e)}if(j){let _e=ee.texture.type,Ae=M.has(_e),ue=Ce.getClearColor(),xe=Ce.getClearAlpha(),Ve=ue.r,nt=ue.g,Mt=ue.b;Ae?(v[0]=Ve,v[1]=nt,v[2]=Mt,v[3]=xe,X.clearBufferuiv(X.COLOR,0,v)):(b[0]=Ve,b[1]=nt,b[2]=Mt,b[3]=xe,X.clearBufferiv(X.COLOR,0,b))}else $|=X.COLOR_BUFFER_BIT}O&&($|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&($|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&X.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),z=T},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",Ke,!1),w!==null&&w.dispose(),Ce.dispose(),we.dispose(),be.dispose(),ke.dispose(),ze.dispose(),It.dispose(),Q.dispose(),y.dispose(),Se.dispose(),Ne.dispose(),ne.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",gn),ce.removeEventListener("sessionend",es),yr.stop()};function ye(T){T.preventDefault(),Rh("WebGLRenderer: Context Lost."),B=!0}function ut(){Rh("WebGLRenderer: Context Restored."),B=!1;let T=Ze.autoReset,O=me.enabled,W=me.autoUpdate,$=me.needsUpdate,j=me.type;Pe(),Ze.autoReset=T,me.enabled=O,me.autoUpdate=W,me.needsUpdate=$,me.type=j}function Ke(T){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function le(T){let O=T.target;O.removeEventListener("dispose",le),ct(O)}function ct(T){mt(T),ze.remove(T)}function mt(T){let O=ze.get(T).programs;O!==void 0&&(O.forEach(function(W){ne.releaseProgram(W)}),(T.isShaderMaterial||T.isNodeMaterial)&&ne.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,W,$,j,_e){O===null&&(O=Di);let Ae=j.isMesh&&j.matrixWorld.determinantAffine()<0,ue=Et(T,O,W,$,j);Ee.setMaterial($,Ae);let xe=W.index,Ve=1;if($.wireframe===!0){if(xe=y.getWireframeAttribute(W),xe===void 0)return;Ve=2}let nt=W.drawRange,Mt=W.attributes.position,Ge=nt.start*Ve,ot=(nt.start+nt.count)*Ve;_e!==null&&(Ge=Math.max(Ge,_e.start*Ve),ot=Math.min(ot,(_e.start+_e.count)*Ve)),xe!==null?(Ge=Math.max(Ge,0),ot=Math.min(ot,xe.count)):Mt!=null&&(Ge=Math.max(Ge,0),ot=Math.min(ot,Mt.count));let kt=ot-Ge;if(kt<0||kt===1/0)return;Se.setup(j,$,ue,W,xe);let wt,Ct=I;if(xe!==null&&(wt=L.get(xe),Ct=ve,Ct.setIndex(wt)),j.isMesh)$.wireframe===!0?(Ee.setLineWidth($.wireframeLinewidth*Oi()),Ct.setMode(X.LINES)):Ct.setMode(X.TRIANGLES);else if(j.isLine){let Ft=$.linewidth;Ft===void 0&&(Ft=1),Ee.setLineWidth(Ft*Oi()),j.isLineSegments?Ct.setMode(X.LINES):j.isLineLoop?Ct.setMode(X.LINE_LOOP):Ct.setMode(X.LINE_STRIP)}else j.isPoints?Ct.setMode(X.POINTS):j.isSprite&&Ct.setMode(X.TRIANGLES);if(j.isBatchedMesh)if(Rt.get("WEBGL_multi_draw"))Ct.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Ft=j._multiDrawStarts,Ue=j._multiDrawCounts,$t=j._multiDrawCount,dr=xe?L.get(xe).bytesPerElement:1,pr=ze.get($).currentProgram.getUniforms();for(let di=0;di<$t;di++)pr.setValue(X,"_gl_DrawID",di),Ct.render(Ft[di]/dr,Ue[di])}else if(j.isInstancedMesh)Ct.renderInstances(Ge,kt,j.count);else if(W.isInstancedBufferGeometry){let Ft=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ue=Math.min(W.instanceCount,Ft);Ct.renderInstances(Ge,kt,Ue)}else Ct.render(Ge,kt)};function wa(T,O,W,$){z!==null&&T.isNodeMaterial&&z.setObject($,T),jt===!0&&H.setState(T,W,!1),T.transparent===!0&&T.side===Lt&&T.forceSinglePass===!1?(T.side=Kt,T.needsUpdate=!0,Ra(T,O,$),T.side=$i,T.needsUpdate=!0,Ra(T,O,$),T.side=Lt):Ra(T,O,$)}this.compile=function(T,O,W=null){W===null&&(W=T),z!==null&&z.renderStart(T,O,W),D=be.get(W),D.init(O),f.push(D),W.traverseVisible(function(j){j.isLight&&j.layers.test(O.layers)&&(D.pushLight(j),j.castShadow&&D.pushShadow(j))}),T!==W&&T.traverseVisible(function(j){j.isLight&&j.layers.test(O.layers)&&(D.pushLight(j),j.castShadow&&D.pushShadow(j))}),D.setupLights(),z!==null&&z.updateLights(D.state.lightsArray),ni=this.localClippingEnabled,jt=H.init(this.clippingPlanes,ni),jt===!0&&H.setGlobalState(this.clippingPlanes,O),z!==null&&me.render(D.state.shadowsArray,W,O);let $=new Set;return T.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let _e=j.material;if(_e)if(Array.isArray(_e))for(let Ae=0;Ae<_e.length;Ae++){let ue=_e[Ae];wa(ue,W,O,j),$.add(ue)}else wa(_e,W,O,j),$.add(_e)}),D=f.pop(),z!==null&&z.renderEnd(),$},this.compileAsync=function(T,O,W=null){let $=this.compile(T,O,W);return new Promise(j=>{function _e(){if($.forEach(function(Ae){let ue=ze.get(Ae).currentProgram;(ue===void 0||ue.isReady())&&$.delete(Ae)}),$.size===0){j(T);return}setTimeout(_e,10)}Rt.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let mn=null;function bc(T){mn&&mn(T)}function gn(){yr.stop()}function es(){yr.start()}let yr=new Iu;yr.setAnimationLoop(bc),typeof self<"u"&&yr.setContext(self),this.setAnimationLoop=function(T){mn=T,ce.setAnimationLoop(T),T===null?yr.stop():yr.start()},ce.addEventListener("sessionstart",gn),ce.addEventListener("sessionend",es),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;z!==null&&z.renderStart(T,O);let W=ce.enabled===!0&&ce.isPresenting===!0,$=w!==null&&(ee===null||W)&&w.begin(N,ee);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(O),O=ce.getCamera()),T.isScene===!0&&T.onBeforeRender(N,T,O,ee),D=be.get(T,f.length),D.init(O),D.state.textureUnits=ke.getTextureUnits(),f.push(D),qi.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ai.setFromArrayCamera(O):Ii.setFromProjectionMatrix(qi,or,O.reversedDepth),ni=this.localClippingEnabled,jt=H.init(this.clippingPlanes,ni),A=we.get(T,P.length),A.init(),P.push(A),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let _e=N.xr.getDepthSensingMesh();_e!==null&&ir(_e,O,-1/0,N.sortObjects)}ir(T,O,0,N.sortObjects),A.finish(),z!==null&&z.updateLights(D.state.lightsArray),N.sortObjects===!0&&A.sort(Te,at),Zt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Zt&&Ce.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),jt===!0&&H.beginShadows();let j=D.state.shadowsArray;if(me.render(j,T,O),jt===!0&&H.endShadows(),($&&w.hasRenderPass())===!1){let _e=A.opaque,Ae=A.transmissive;if(D.setupLights(),O.isArrayCamera){let ue=O.cameras;if(Ae.length>0)for(let xe=0,Ve=ue.length;xe<Ve;xe++){let nt=ue[xe];ba(_e,Ae,T,nt)}Zt&&Ce.render(T);for(let xe=0,Ve=ue.length;xe<Ve;xe++){let nt=ue[xe];Tr(A,T,nt,nt.viewport)}}else Ae.length>0&&ba(_e,Ae,T,O),Zt&&Ce.render(T),Tr(A,T,O)}ee!==null&&fe===0&&(ke.updateMultisampleRenderTarget(ee),ke.updateRenderTargetMipmap(ee)),$&&w.end(N),T.isScene===!0&&T.onAfterRender(N,T,O),Se.resetDefaultState(),he=-1,re=null,f.pop(),f.length>0?(D=f[f.length-1],ke.setTextureUnits(D.state.textureUnits),jt===!0&&H.setGlobalState(N.clippingPlanes,D.state.camera)):D=null,P.pop(),P.length>0?A=P[P.length-1]:A=null,z!==null&&z.renderEnd()};function ir(T,O,W,$){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)D.pushLight(T),T.castShadow&&D.pushShadow(T);else if(T.isSprite){let _e=O.isArrayCamera?ai:Ii;if(!T.frustumCulled||T.intersectsFrustum(_e)){$&&si.setFromMatrixPosition(T.matrixWorld).applyMatrix4(qi);let Ae=Q.update(T),ue=T.material;ue.visible&&A.push(T,Ae,ue,W,si.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let _e=O.isArrayCamera?ai:Ii;if(!T.frustumCulled||T.intersectsFrustum(_e)){let Ae=Q.update(T),ue=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),si.copy(T.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),si.copy(Ae.boundingSphere.center)),si.applyMatrix4(T.matrixWorld).applyMatrix4(qi)),Array.isArray(ue)){let xe=Ae.groups;for(let Ve=0,nt=xe.length;Ve<nt;Ve++){let Mt=xe[Ve],Ge=ue[Mt.materialIndex];Ge&&Ge.visible&&A.push(T,Ae,Ge,W,si.z,Mt,O)}}else ue.visible&&A.push(T,Ae,ue,W,si.z,null,O)}}}let j=T.children;for(let _e=0,Ae=j.length;_e<Ae;_e++)ir(j[_e],O,W,$)}function Tr(T,O,W,$){let{opaque:j,transmissive:_e,transparent:Ae}=T;D.setupLightsView(W),jt===!0&&H.setGlobalState(N.clippingPlanes,W),$&&Ee.viewport(se.copy($)),j.length>0&&Aa(j,O,W),_e.length>0&&Aa(_e,O,W),Ae.length>0&&Aa(Ae,O,W),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function ba(T,O,W,$){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[$.id]===void 0){let Mt=Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[$.id]=new vi(1,1,{generateMipmaps:!0,type:Mt?gi:Gi,minFilter:Zr,samples:Math.max(4,Jt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}let j=D.state.transmissionRenderTarget[$.id],_e=$.viewport||se;j.setSize(_e.z*N.transmissionResolutionScale,_e.w*N.transmissionResolutionScale);let Ae=N.getRenderTarget(),ue=N.getActiveCubeFace(),xe=N.getActiveMipmapLevel();N.setRenderTarget(j),N.getClearColor(oe),Me=N.getClearAlpha(),Me<1&&N.setClearColor(16777215,.5),N.clear(),Zt&&Ce.render(W);let Ve=N.toneMapping;N.toneMapping=Dr;let nt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),D.setupLightsView($),jt===!0&&H.setGlobalState(N.clippingPlanes,$),Aa(T,W,$),ke.updateMultisampleRenderTarget(j),ke.updateRenderTargetMipmap(j),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let Mt=!1;for(let Ge=0,ot=O.length;Ge<ot;Ge++){let kt=O[Ge],{object:wt,geometry:Ct,material:Ft,group:Ue}=kt;if(Ft.side===Lt&&wt.layers.test($.layers)){let $t=Ft.side;Ft.side=Kt,Ft.needsUpdate=!0,To(wt,W,$,Ct,Ft,Ue),Ft.side=$t,Ft.needsUpdate=!0,Mt=!0}}Mt===!0&&(ke.updateMultisampleRenderTarget(j),ke.updateRenderTargetMipmap(j))}N.setRenderTarget(Ae,ue,xe),N.setClearColor(oe,Me),nt!==void 0&&($.viewport=nt),N.toneMapping=Ve}function Aa(T,O,W){let $=O.isScene===!0?O.overrideMaterial:null;for(let j=0,_e=T.length;j<_e;j++){let Ae=T[j],{object:ue,geometry:xe,group:Ve}=Ae,nt=Ae.material;nt.allowOverride===!0&&$!==null&&(nt=$),ue.layers.test(W.layers)&&To(ue,O,W,xe,nt,Ve)}}function To(T,O,W,$,j,_e){z!==null&&j.isNodeMaterial&&z.setObject(T,j),T.onBeforeRender(N,O,W,$,j,_e),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),j.onBeforeRender(N,O,W,$,T,_e),j.transparent===!0&&j.side===Lt&&j.forceSinglePass===!1?(j.side=Kt,j.needsUpdate=!0,N.renderBufferDirect(W,O,$,j,T,_e),j.side=$i,j.needsUpdate=!0,N.renderBufferDirect(W,O,$,j,T,_e),j.side=Lt):N.renderBufferDirect(W,O,$,j,T,_e),T.onAfterRender(N,O,W,$,j,_e)}function ts(T){let O=0;for(let W of T)W.texture!==null&&O++;return O}function Ra(T,O,W){O.isScene!==!0&&(O=Di);let $=ze.get(T),j=D.state.lights,_e=D.state.shadowsArray,Ae=j.state.version,ue=ne.getParameters(T,j.state,_e,O,W,D.state.lightProbeGridArray),xe=ne.getProgramCacheKey(ue),Ve=$.programs;$.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,$.fog=O.fog;let nt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;$.envMap=It.get(T.envMap||$.environment,nt),$.envMapRotation=$.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Ve===void 0&&(T.addEventListener("dispose",le),Ve=new Map,$.programs=Ve,$.programVariants=new Map);let Mt=Ve.get(xe);if(Mt!==void 0){if($.currentProgram===Mt&&$.lightsStateVersion===Ae)return _i(T,ue),Mt}else ue.uniforms=ne.getUniforms(T),z!==null&&T.isNodeMaterial&&z.build(T,W,ue),T.onBeforeCompile(ue,N),Mt=ne.acquireProgram(ue,xe),Ve.set(xe,Mt),$.uniforms=ue.uniforms;let Ge=$.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ge.clippingPlanes=H.uniform),_i(T,ue),$.needsLights=_n(T),$.lightsStateVersion=Ae,$.needsLights&&(Ge.ambientLightColor.value=j.state.ambient,Ge.sunLights.value=j.state.sun,Ge.sunLightShadows.value=j.state.sunShadow,Ge.directionalLights.value=j.state.directional,Ge.directionalLightShadows.value=j.state.directionalShadow,Ge.spotLights.value=j.state.spot,Ge.spotLightShadows.value=j.state.spotShadow,Ge.rectAreaLights.value=j.state.rectArea,Ge.ltc_1.value=j.state.rectAreaLTC1,Ge.ltc_2.value=j.state.rectAreaLTC2,Ge.pointLights.value=j.state.point,Ge.pointLightShadows.value=j.state.pointShadow,Ge.hemisphereLights.value=j.state.hemi,Ge.sunShadowMatrix.value=j.state.sunShadowMatrix,Ge.sunShadowCascade.value=j.state.sunShadowCascade,Ge.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ge.spotLightMatrix.value=j.state.spotLightMatrix,Ge.spotLightMap.value=j.state.spotLightMap,Ge.pointShadowMatrix.value=j.state.pointShadowMatrix),$.numLightProbeGrids=ts(D.state.lightProbeGridArray),$.currentProgram=Mt,$.uniformsList=null,Mt}function is(T,O,W,$,j){let _e=ze.get(T),Ae=_e.currentProgram.id+","+$+","+j,ue=_e.programVariants.get(Ae);return ue===void 0?(ue=Ra(T,O,W),_e.programVariants.set(Ae,ue)):(_e.currentProgram=ue,_e.uniformsList=null,_e.outputColorSpace=$,_e.toneMapping=j),ue}function vn(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=xo.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function _i(T,O){let W=ze.get(T);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function Et(T,O,W,$,j){O.isScene!==!0&&(O=Di),ke.resetTextureUnits();let _e=O.fog,Ae=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?O.environment:null,ue=ee===null?N.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:vt.workingColorSpace,xe=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Ve=It.get($.envMap||Ae,xe),nt=$.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Mt=!!W.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ge=!!W.morphAttributes.position,ot=!!W.morphAttributes.normal,kt=!!W.morphAttributes.color,wt=Dr;$.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(wt=N.toneMapping);let Ct=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ft=Ct!==void 0?Ct.length:0,Ue=ze.get($),$t=D.state.lights;if(jt===!0&&(ni===!0||T!==re)){let gt=T===re&&$.id===he;H.setState($,T,gt)}let dr=!1,pr=!1;$.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==$t.state.version||j.isBatchedMesh&&Ue.batching===!1||!j.isBatchedMesh&&Ue.batching===!0||j.isBatchedMesh&&Ue.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ue.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ue.instancing===!1||!j.isInstancedMesh&&Ue.instancing===!0||j.isSkinnedMesh&&Ue.skinning===!1||!j.isSkinnedMesh&&Ue.skinning===!0||j.isInstancedMesh&&Ue.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ue.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ue.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ue.instancingMorph===!1&&j.morphTexture!==null||Ue.envMap!==Ve||$.fog===!0&&Ue.fog!==_e||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==H.numPlanes||Ue.numIntersection!==H.numIntersection)||Ue.vertexAlphas!==nt||Ue.vertexTangents!==Mt||Ue.morphTargets!==Ge||Ue.morphNormals!==ot||Ue.morphColors!==kt||Ue.morphTargetsCount!==Ft||Ue.numLightProbeGrids!==ts(D.state.lightProbeGridArray)?dr=!0:(Ue.outputColorSpace!==ue||Ue.toneMapping!==wt)&&(pr=!0):(dr=!0,Ue.__version=$.version);let di=Ue.currentProgram;(dr===!0||pr===!0)&&(di=pr===!0?is($,O,j,ue,wt):Ra($,O,j),z&&$.isNodeMaterial&&z.onUpdateProgram($,di,Ue));let Fi=!1,Zi=!1,wi=!1,xt=di.getUniforms(),Yt=Ue.uniforms;if(Ee.useProgram(di.program)&&(Fi=!0,Zi=!0,wi=!0),$.id!==he&&(he=$.id,Zi=!0),Fi||re!==T){Ee.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),xt.setValue(X,"projectionMatrix",T.projectionMatrix),xt.setValue(X,"viewMatrix",T.matrixWorldInverse);let gt=xt.map.cameraPosition;gt!==void 0&&gt.setValue(X,Vt.setFromMatrixPosition(T.matrixWorld)),Jt.logarithmicDepthBuffer&&xt.setValue(X,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&xt.setValue(X,"isOrthographic",T.isOrthographicCamera===!0),re!==T&&(re=T,Zi=!0,wi=!0)}if(Ue.needsLights&&($t.state.sunShadowMap.length>0&&xt.setValue(X,"sunShadowMap",$t.state.sunShadowMap,ke),$t.state.directionalShadowMap.length>0&&xt.setValue(X,"directionalShadowMap",$t.state.directionalShadowMap,ke),$t.state.spotShadowMap.length>0&&xt.setValue(X,"spotShadowMap",$t.state.spotShadowMap,ke),$t.state.pointShadowMap.length>0&&xt.setValue(X,"pointShadowMap",$t.state.pointShadowMap,ke)),j.isSkinnedMesh){xt.setOptional(X,j,"bindMatrix"),xt.setOptional(X,j,"bindMatrixInverse");let gt=j.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),xt.setValue(X,"boneTexture",gt.boneTexture,ke))}j.isBatchedMesh&&(xt.setOptional(X,j,"batchingTexture"),xt.setValue(X,"batchingTexture",j._matricesTexture,ke),xt.setOptional(X,j,"batchingIdTexture"),xt.setValue(X,"batchingIdTexture",j._indirectTexture,ke),xt.setOptional(X,j,"batchingColorTexture"),j._colorsTexture!==null&&xt.setValue(X,"batchingColorTexture",j._colorsTexture,ke));let xi=W.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&Ye.update(j,W,di),(Zi||Ue.receiveShadow!==j.receiveShadow)&&(Ue.receiveShadow=j.receiveShadow,xt.setValue(X,"receiveShadow",j.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&O.environment!==null&&(Yt.envMapIntensity.value=O.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=Wx()),Zi){if(xt.setValue(X,"toneMappingExposure",N.toneMappingExposure),Ue.needsLights&&rs(Yt,wi),_e&&$.fog===!0&&ae.refreshFogUniforms(Yt,_e),ae.refreshMaterialUniforms(Yt,$,He,Xe,D.state.transmissionRenderTarget[T.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let gt=U,pi=0;for(let oi of D.state.lightProbeGridArray)oi.texture!==null&&(gt.textures[pi]=oi.texture,gt.min[pi]=oi.boundingBox.min,gt.max[pi]=oi.boundingBox.max,gt.resolution[pi]=oi.resolution,gt.intensity[pi]=oi.intensity,pi++);for(let oi in gt)gt[oi].length=pi;Yt.probesSH.value=gt.textures,Yt.probesMin.value=gt.min,Yt.probesMax.value=gt.max,Yt.probesResolution.value=gt.resolution,Yt.probesIntensity.value=gt.intensity}xo.upload(X,vn(Ue),Yt,ke)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(xo.upload(X,vn(Ue),Yt,ke),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&xt.setValue(X,"center",j.center),xt.setValue(X,"modelViewMatrix",j.modelViewMatrix),xt.setValue(X,"normalMatrix",j.normalMatrix),xt.setValue(X,"modelMatrix",j.matrixWorld),$.uniformsGroups!==void 0){let gt=$.uniformsGroups;for(let pi=0,oi=gt.length;pi<oi;pi++){let Ca=gt[pi];Ne.update(Ca,di),Ne.bind(Ca,di)}}return di}function rs(T,O){T.ambientLightColor.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function _n(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return fe},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(T,O,W){let $=ze.get(T);$.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ze.get(T.texture).__webglTexture=O,ze.get(T.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:W,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let W=ze.get(T);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,W=0){ee=T,Z=O,fe=W;let $=null,j=!1,_e=!1;if(T){let Ae=ze.get(T);if(Ae.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(X.FRAMEBUFFER,Ae.__webglFramebuffer),se.copy(T.viewport),Be.copy(T.scissor),We=T.scissorTest,Ee.viewport(se),Ee.scissor(Be),Ee.setScissorTest(We),he=-1;return}else if(Ae.__webglFramebuffer===void 0)ke.setupRenderTarget(T);else if(Ae.__hasExternalTextures)ke.rebindTextures(T,ze.get(T.texture).__webglTexture,ze.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ve=T.depthTexture;if(Ae.__boundDepthTexture!==Ve){if(Ve!==null&&ze.has(Ve)&&(T.width!==Ve.image.width||T.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(T)}}let ue=T.texture;(ue.isData3DTexture||ue.isDataArrayTexture||ue.isCompressedArrayTexture)&&(_e=!0);let xe=ze.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(xe[O])?$=xe[O][W]:$=xe[O],j=!0):T.samples>0&&ke.useMultisampledRTT(T)===!1?$=ze.get(T).__webglMultisampledFramebuffer:Array.isArray(xe)?$=xe[W]:$=xe,se.copy(T.viewport),Be.copy(T.scissor),We=T.scissorTest}else se.copy(_t).multiplyScalar(He).round(),Be.copy(qe).multiplyScalar(He).round(),We=zt;if(W!==0&&($=Y),Ee.bindFramebuffer(X.FRAMEBUFFER,$)&&Ee.drawBuffers(T,$),Ee.viewport(se),Ee.scissor(Be),Ee.setScissorTest(We),j){let Ae=ze.get(T.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ae.__webglTexture,W)}else if(_e){let Ae=O;for(let ue=0;ue<T.textures.length;ue++){let xe=ze.get(T.textures[ue]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+ue,xe.__webglTexture,W,Ae)}}else if(T!==null&&W!==0){let Ae=ze.get(T.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ae.__webglTexture,W)}he=-1};function Eo(T){let O=ze.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=Jt.textureFormatReadable(T.format),O.__typeReadable=Jt.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,W,$,j,_e,Ae,ue=0){if(!(T&&T.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=ze.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ae!==void 0&&(xe=xe[Ae]),Array.isArray(xe)&&(xe=xe[0]),xe){let Ve=Ee.getBoundFramebuffer(X.READ_FRAMEBUFFER);Ee.bindFramebuffer(X.READ_FRAMEBUFFER,xe);try{let nt=T.textures[ue],Mt=nt.format,Ge=nt.type;T.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+ue);let ot=Eo(nt);if(ot.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-$&&W>=0&&W<=T.height-j&&X.readPixels(O,W,$,j,pe.convert(Mt),pe.convert(Ge),_e)}finally{Ee.bindFramebuffer(X.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(T,O,W,$,j,_e,Ae,ue=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=ze.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ae!==void 0&&(xe=xe[Ae]),Array.isArray(xe)&&(xe=xe[0]),xe)if(O>=0&&O<=T.width-$&&W>=0&&W<=T.height-j){let Ve=Ee.getBoundFramebuffer(X.READ_FRAMEBUFFER);Ee.bindFramebuffer(X.READ_FRAMEBUFFER,xe);let nt=T.textures[ue],Mt=nt.format,Ge=nt.type;T.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+ue);let ot=Eo(nt);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let kt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,kt),X.bufferData(X.PIXEL_PACK_BUFFER,_e.byteLength,X.STREAM_READ),X.readPixels(O,W,$,j,pe.convert(Mt),pe.convert(Ge),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),Ee.bindFramebuffer(X.READ_FRAMEBUFFER,Ve);let wt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await uf(X,wt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,kt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,_e),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(kt),X.deleteSync(wt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,W=0){let $=Math.pow(2,-W),j=Math.floor(T.image.width*$),_e=Math.floor(T.image.height*$),Ae=O!==null?O.x:0,ue=O!==null?O.y:0;ke.setTexture2D(T,0),Ee.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,W,0,0,Ae,ue,j,_e),Ee.unbindTexture()},this.copyTextureToTexture=function(T,O,W=null,$=null,j=0,_e=0){let Ae,ue,xe,Ve,nt,Mt,Ge,ot,kt,wt=T.isCompressedTexture?T.mipmaps[_e]:T.image;if(W!==null)Ae=W.max.x-W.min.x,ue=W.max.y-W.min.y,xe=W.isBox3?W.max.z-W.min.z:1,Ve=W.min.x,nt=W.min.y,Mt=W.isBox3?W.min.z:0;else{let xt=Math.pow(2,-j);Ae=Math.floor(T.width*xt),ue=Math.floor(T.height*xt),T.isDataArrayTexture?xe=wt.depth:T.isData3DTexture?xe=Math.floor(wt.depth*xt):xe=1,Ve=0,nt=0,Mt=0}$!==null?(Ge=$.x,ot=$.y,kt=$.z):(Ge=0,ot=0,kt=0);let Ct=pe.convert(O.format),Ft=pe.convert(O.type),Ue;O.isData3DTexture?(ke.setTexture3D(O,0),Ue=X.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(ke.setTexture2DArray(O,0),Ue=X.TEXTURE_2D_ARRAY):(ke.setTexture2D(O,0),Ue=X.TEXTURE_2D),Ee.activeTexture(X.TEXTURE0),Ee.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,O.flipY),Ee.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Ee.pixelStorei(X.UNPACK_ALIGNMENT,O.unpackAlignment);let $t=Ee.getParameter(X.UNPACK_ROW_LENGTH),dr=Ee.getParameter(X.UNPACK_IMAGE_HEIGHT),pr=Ee.getParameter(X.UNPACK_SKIP_PIXELS),di=Ee.getParameter(X.UNPACK_SKIP_ROWS),Fi=Ee.getParameter(X.UNPACK_SKIP_IMAGES);Ee.pixelStorei(X.UNPACK_ROW_LENGTH,wt.width),Ee.pixelStorei(X.UNPACK_IMAGE_HEIGHT,wt.height),Ee.pixelStorei(X.UNPACK_SKIP_PIXELS,Ve),Ee.pixelStorei(X.UNPACK_SKIP_ROWS,nt),Ee.pixelStorei(X.UNPACK_SKIP_IMAGES,Mt);let Zi=T.isDataArrayTexture||T.isData3DTexture,wi=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let xt=ze.get(T),Yt=ze.get(O),xi=ze.get(xt.__renderTarget),gt=ze.get(Yt.__renderTarget);Ee.bindFramebuffer(X.READ_FRAMEBUFFER,xi.__webglFramebuffer),Ee.bindFramebuffer(X.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let pi=0;pi<xe;pi++)Zi&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ze.get(T).__webglTexture,j,Mt+pi),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ze.get(O).__webglTexture,_e,kt+pi)),X.blitFramebuffer(Ve,nt,Ve+Ae,nt+ue,Ge,ot,Ge+Ae,ot+ue,X.DEPTH_BUFFER_BIT,X.NEAREST);Ee.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(j!==0||T.isRenderTargetTexture||ze.has(T)){let xt=ze.get(T),Yt=ze.get(O);Ee.bindFramebuffer(X.READ_FRAMEBUFFER,V),Ee.bindFramebuffer(X.DRAW_FRAMEBUFFER,K);for(let xi=0;xi<xe;xi++)Zi?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,xt.__webglTexture,j,Mt+xi):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,xt.__webglTexture,j),wi?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Yt.__webglTexture,_e,kt+xi):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Yt.__webglTexture,_e),j!==0?X.blitFramebuffer(Ve,nt,Ve+Ae,nt+ue,Ge,ot,Ge+Ae,ot+ue,X.COLOR_BUFFER_BIT,X.NEAREST):wi?X.copyTexSubImage3D(Ue,_e,Ge,ot,kt+xi,Ve,nt,Ae,ue):X.copyTexSubImage2D(Ue,_e,Ge,ot,Ve,nt,Ae,ue);Ee.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else wi?T.isDataTexture||T.isData3DTexture?X.texSubImage3D(Ue,_e,Ge,ot,kt,Ae,ue,xe,Ct,Ft,wt.data):O.isCompressedArrayTexture?X.compressedTexSubImage3D(Ue,_e,Ge,ot,kt,wt.width,wt.height,xe,Ct,wt.data):X.texSubImage3D(Ue,_e,Ge,ot,kt,Ae,ue,xe,Ct,Ft,wt):T.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,_e,Ge,ot,Ae,ue,Ct,Ft,wt.data):T.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,_e,Ge,ot,wt.width,wt.height,Ct,wt.data):X.texSubImage2D(X.TEXTURE_2D,_e,Ge,ot,Ae,ue,Ct,Ft,wt);Ee.pixelStorei(X.UNPACK_ROW_LENGTH,$t),Ee.pixelStorei(X.UNPACK_IMAGE_HEIGHT,dr),Ee.pixelStorei(X.UNPACK_SKIP_PIXELS,pr),Ee.pixelStorei(X.UNPACK_SKIP_ROWS,di),Ee.pixelStorei(X.UNPACK_SKIP_IMAGES,Fi),_e===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&X.generateMipmap(Ue),Ee.unbindTexture()},this.initRenderTarget=function(T){ze.get(T).__webglFramebuffer===void 0&&ke.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ke.setTextureCube(T,0):T.isData3DTexture?ke.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ke.setTexture2DArray(T,0):ke.setTexture2D(T,0),Ee.unbindTexture()},this.resetState=function(){Z=0,fe=0,ee=null,Ee.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return or}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}},Qn={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`
varying vec2 vUv;
void main() {
vUv = uv;
gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fragmentShader:`
uniform float opacity;
uniform sampler2D tDiffuse;
varying vec2 vUv;
void main() {
vec4 texel = texture2D( tDiffuse, vUv );
gl_FragColor = opacity * texel;
}`},fn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){}dispose(){}},jx=new po(-1,1,1,-1,0,1),Yx=class extends Ei{constructor(){super(),this.setAttribute("position",new Tt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Tt([0,2,0,0,2,0],2))}},qx=new Yx,So=class{constructor(e){this._mesh=new Ui(qx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,jx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},fd=class extends fn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ui?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Vr.clone(e.uniforms),this.material=new ui({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new So(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},md=class extends fn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let n,o;this.inverse?(n=0,o=1):(n=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),a.buffers.stencil.setFunc(r.ALWAYS,n,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(r.EQUAL,1,4294967295),a.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),a.buffers.stencil.setLocked(!0)}},Kx=class extends fn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Zx=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Je);this._width=i.width,this._height=i.height,t=new vi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:gi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fd(Qn),this.copyPass.material.blending=br,this.timer=new Fm}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let r=0,a=this.passes.length;r<a;r++){let n=this.passes[r];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),n.needsSwap){if(i){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}md!==void 0&&(n instanceof md?i=!0:n instanceof Kx&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Je);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Jx=class extends fn{constructor(e,t=1){super();let i=Qn;this.map=e,this.opacity=t,this.needsSwap=!1,this.uniforms=Vr.clone(i.uniforms),this.material=new ui({uniforms:this.uniforms,vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,depthTest:!1,depthWrite:!1,premultipliedAlpha:!0}),this._fsQuad=new So(null)}render(e,t,i){let r=e.autoClear;e.autoClear=!1,this._fsQuad.material=this.material,this.uniforms.opacity.value=this.opacity,this.uniforms.tDiffuse.value=this.map,this.material.transparent=this.opacity<1,e.setRenderTarget(this.renderToScreen?null:i),this.clear&&e.clear(),this._fsQuad.render(e),e.autoClear=r}dispose(){this.material.dispose(),this._fsQuad.dispose()}},$x={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new $e(0)},defaultOpacity:{value:0}},vertexShader:`
varying vec2 vUv;
void main() {
vUv = uv;
gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fragmentShader:`
uniform sampler2D tDiffuse;
uniform vec3 defaultColor;
uniform float defaultOpacity;
uniform float luminosityThreshold;
uniform float smoothWidth;
varying vec2 vUv;
void main() {
vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 );
float v = luminance( texel.xyz );
vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );
float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );
gl_FragColor = mix( outputColor, texel, alpha );
}`},Tc=class ch extends fn{constructor(t,i=1,r,a){super(),this.strength=i,this.radius=r,this.threshold=a,this.resolution=t!==void 0?new Je(t.x,t.y):new Je(256,256),this.clearColor=new $e(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let n=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new vi(n,o,{type:gi,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let p=0;p<this.nMips;p++){let g=new vi(n,o,{type:gi,depthBuffer:!1});g.texture.name="UnrealBloomPass.h"+p,g.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(g);let m=new vi(n,o,{type:gi,depthBuffer:!1});m.texture.name="UnrealBloomPass.v"+p,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),n=Math.round(n/2),o=Math.round(o/2)}let c=$x;this.highPassUniforms=Vr.clone(c.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ui({uniforms:this.highPassUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader}),this.separableBlurMaterials=[];let h=[6,10,14,18,22];n=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let p=0;p<this.nMips;p++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(h[p])),this.separableBlurMaterials[p].uniforms.invSize.value=new Je(1/n,1/o),n=Math.round(n/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;let d=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=d,this.bloomTintColors=[new q(1,1,1),new q(1,1,1),new q(1,1,1),new q(1,1,1),new q(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Vr.clone(Qn.uniforms),this.blendMaterial=new ui({uniforms:this.copyUniforms,vertexShader:Qn.vertexShader,fragmentShader:Qn.fragmentShader,premultipliedAlpha:!0,blending:zi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new $e,this._oldClearAlpha=1,this._basic=new lc,this._fsQuad=new So(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,i){let r=Math.round(t/2),a=Math.round(i/2);this.renderTargetBright.setSize(r,a);for(let n=0;n<this.nMips;n++)this.renderTargetsHorizontal[n].setSize(r,a),this.renderTargetsVertical[n].setSize(r,a),this.separableBlurMaterials[n].uniforms.invSize.value=new Je(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2)}render(t,i,r,a,n){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),n&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let c=this.renderTargetBright;for(let h=0;h<this.nMips;h++)this._fsQuad.material=this.separableBlurMaterials[h],this.separableBlurMaterials[h].uniforms.colorTexture.value=c.texture,this.separableBlurMaterials[h].uniforms.direction.value=ch.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[h]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[h].uniforms.colorTexture.value=this.renderTargetsHorizontal[h].texture,this.separableBlurMaterials[h].uniforms.direction.value=ch.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[h]),t.clear(),this._fsQuad.render(t),c=this.renderTargetsVertical[h];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,n&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let i=[],r=t/3;for(let o=0;o<t;o++)i.push(.39894*Math.exp(-.5*o*o/(r*r))/r);let a=[],n=[];for(let o=1;o<t;o+=2){let c=i[o],h=o+1<t?i[o+1]:0,d=c+h;a.push((o*c+(o+1)*h)/d),n.push(d)}return new ui({defines:{KERNEL_PAIRS:a.length},uniforms:{colorTexture:{value:null},invSize:{value:new Je(.5,.5)},direction:{value:new Je(.5,.5)},centerWeight:{value:i[0]},gaussianOffsets:{value:a},gaussianWeights:{value:n}},vertexShader:`
varying vec2 vUv;
void main() {
vUv = uv;
gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fragmentShader:`
#include <common>
varying vec2 vUv;
uniform sampler2D colorTexture;
uniform vec2 invSize;
uniform vec2 direction;
uniform float centerWeight;
uniform float gaussianOffsets[KERNEL_PAIRS];
uniform float gaussianWeights[KERNEL_PAIRS];
void main() {
vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;
for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {
vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];
}
gl_FragColor = vec4( diffuseSum, 1.0 );
}`})}_getCompositeMaterial(t){return new ui({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`
varying vec2 vUv;
void main() {
vUv = uv;
gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fragmentShader:`
varying vec2 vUv;
uniform sampler2D blurTexture1;
uniform sampler2D blurTexture2;
uniform sampler2D blurTexture3;
uniform sampler2D blurTexture4;
uniform sampler2D blurTexture5;
uniform float bloomStrength;
uniform float bloomRadius;
uniform float bloomFactors[NUM_MIPS];
uniform vec3 bloomTintColors[NUM_MIPS];
float lerpBloomFactor( const in float factor ) {
float mirrorFactor = 1.2 - factor;
return mix( factor, mirrorFactor, bloomRadius );
}
void main() {
vec3 bloom = 3.0 * bloomStrength * (
lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
);
float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
gl_FragColor = vec4( bloom, bloomAlpha );
}`})}};Tc.BlurDirectionX=new Je(1,0),Tc.BlurDirectionY=new Je(0,1);var yo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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
#include <tonemapping_pars_fragment>
#include <colorspace_pars_fragment>
varying vec2 vUv;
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
}`},Qx=class extends fn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Vr.clone(yo.uniforms),this.material=new Su({name:yo.name,uniforms:this.uniforms,vertexShader:yo.vertexShader,fragmentShader:yo.fragmentShader}),this._fsQuad=new So(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},vt.getTransfer(this._outputColorSpace)===At&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Wo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Xo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===jo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Es?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===qo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ko?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Yo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Ec=512,gd=32,vd=new Ot;function e1(e,t){let i=e.value;Object.defineProperty(e,"value",{get:()=>i,set:r=>{Qi(t),i=r}})}var _d=class Kp extends Ui{constructor(){let t=Kp.SkyShader,i=new ui({name:t.name,uniforms:Vr.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:Kt,depthWrite:!1});super(new Yn(1,1,1),i),e1(i.uniforms.turbidity,'Sky: "turbidity" has been deprecated. Multiply "mieCoefficient" by turbidity / 2 instead.'),this.isSky=!0,this._noiseTarget=new vi(Ec,Ec,{type:gi,format:As,depthBuffer:!1,generateMipmaps:!0,minFilter:Zr,magFilter:Si,wrapS:Va,wrapT:Va});let r=new Ei;r.setAttribute("position",new Tt([-1,3,0,-1,-1,0,3,-1,0],3)),r.setAttribute("uv",new Tt([0,2,0,0,2,0],2)),this._noiseMesh=new Ui(r,new ui({name:wc.name,vertexShader:wc.vertexShader,fragmentShader:wc.fragmentShader,depthTest:!1,depthWrite:!1})),this._noiseMesh.frustumCulled=!1;let a=new po(-1,1,1,-1,0,1),n=this._noiseTarget,o=this._noiseMesh,c=!0;i.uniforms.noiseMap.value=n.texture,i.onBeforeRender=function(d,p,g){c===!0&&(c=!1,h(d,g)),d.getCurrentViewport(vd),i.uniforms.pixelAngle.value=2/(g.projectionMatrix.elements[5]*vd.w),i.uniforms.cameraDirection.value.setFromMatrixColumn(g.matrixWorld,2).negate()};function h(d,p){let g=d.getRenderTarget(),m=d.getActiveCubeFace(),x=d.getActiveMipmapLevel(),S=d.xr.enabled,E=d.shadowMap.autoUpdate;d.xr.enabled=!1,d.shadowMap.autoUpdate=!1,d.setRenderTarget(n),d.render(o,a),d.xr.enabled=S,d.shadowMap.autoUpdate=E,d.setRenderTarget(g,m,x);let M=p.viewport;M!==void 0&&d.state.viewport(M)}}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this._noiseTarget.dispose(),this._noiseMesh.geometry.dispose(),this._noiseMesh.material.dispose()}},wc={name:"SkyNoiseShader",vertexShader:`
varying vec2 vUv;
void main() {
vUv = uv;
gl_Position = vec4( position.xy, 0.0, 1.0 );
}`,fragmentShader:`
varying vec2 vUv;
const float NOISE_CELLS = ${gd}.0;
vec2 gradient( vec2 i ) {
vec3 p = fract( mod( i, NOISE_CELLS ).xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
p += dot( p, p.yzx + 33.33 );
return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
}
float noise( vec2 p ) {
vec2 i = floor( p );
vec2 f = fract( p );
vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 );
float a = dot( gradient( i ), f );
float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6;
}
void main() {
gl_FragColor = vec4( noise( vUv * NOISE_CELLS ), 0.0, 0.0, 1.0 );
}`};_d.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},mieDirectionalGSpread:{value:0},mieColor:{value:new $e(.451084,.681483,1)},mieAlbedo:{value:new $e(1,1,1)},absorptionScale:{value:1},absorptionColor:{value:new $e(.3125,1,.04375)},sunPosition:{value:new q},sunSize:{value:1},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0},noiseMap:{value:null},pixelAngle:{value:.001},cameraDirection:{value:new q(0,0,-1)}},vertexShader:`
uniform vec3 sunPosition;
uniform float rayleigh;
uniform float turbidity;
uniform float mieCoefficient;
uniform vec3 mieColor;
uniform vec3 mieAlbedo;
uniform float absorptionScale;
uniform vec3 absorptionColor;
varying vec3 vWorldPosition;
varying vec3 vSunDirection;
varying vec3 vBetaR;
varying vec3 vBetaM;
varying vec3 vBetaMExt;
varying vec3 vSunE;
varying vec3 vSunFex;
const float pi = 3.141592653589793238462643383279502884197169;
const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );
const float v = 4.0;
const vec3 K = vec3( 0.686, 0.678, 0.666 );
const float MieConst = 4.0790479543861094E14;
const float cutoffAngle = 1.6110731556870734;
const float steepness = 1.5;
const float EE = 1000.0;
const float ozoneExtinction = 0.016;
float sunIntensity( float zenithAngleCos ) {
zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
return EE * max( 0.0, 1.0 - exp( -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
}
float totalMie( float T ) {
float c = ( 0.2 * T ) * 10E-18;
return 0.434 * c * MieConst;
}
void main() {
vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
vWorldPosition = worldPosition.xyz;
gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
#ifdef USE_REVERSED_DEPTH_BUFFER
gl_Position.z = 0.0;
#else
gl_Position.z = gl_Position.w;
#endif
vSunDirection = normalize( sunPosition );
float sunCos = max( 0.0, vSunDirection.y );
float sunOzoneAirMass = 1.0 / sqrt( sunCos * sunCos + 0.004 );
vSunE = sunIntensity( vSunDirection.y ) * exp( -( absorptionScale * ozoneExtinction ) * absorptionColor * sunOzoneAirMass );
float sunfade = 1.0 - clamp( 1.0 - exp( vSunDirection.y ), 0.0, 1.0 );
float rayleighCoefficient = max( 0.0, rayleigh - ( 1.0 - sunfade ) );
vBetaR = totalRayleigh * rayleighCoefficient;
vBetaMExt = totalMie( turbidity ) * mieCoefficient * mieColor;
vBetaM = vBetaMExt * mieAlbedo;
float sunCloudCos = max( 0.0, vSunDirection.y + 0.03 );
float sunCloudAirMass = 2.0 / ( sunCloudCos + sqrt( sunCloudCos * sunCloudCos + 0.012 ) );
vSunFex = exp( -( ( vBetaR * 4600.0 + vBetaMExt * 190.0 ) * sunCloudAirMass ) );
}`,fragmentShader:`
varying vec3 vWorldPosition;
varying vec3 vSunDirection;
varying vec3 vBetaR;
varying vec3 vBetaM;
varying vec3 vBetaMExt;
varying vec3 vSunE;
varying vec3 vSunFex;
uniform float mieDirectionalG;
uniform float mieDirectionalGSpread;
uniform float sunSize;
uniform float cloudScale;
uniform float cloudSpeed;
uniform float cloudCoverage;
uniform float cloudDensity;
uniform float cloudElevation;
uniform float showSunDisc;
uniform float time;
uniform sampler2D noiseMap;
uniform float pixelAngle;
uniform vec3 cameraDirection;
const float NOISE_SIZE = ${Ec}.0;
const float NOISE_CELLS = ${gd}.0;
const float OCTAVE_LEVEL = 1.0566;
float noise( vec2 p, float level ) {
return textureLod( noiseMap, p / NOISE_CELLS, level ).r;
}
float hash( vec2 i ) {
vec3 p = fract( vec3( i.xyx ) * 0.1031 );
p += dot( p, p.yzx + 33.33 );
return fract( ( p.x + p.y ) * p.z );
}
float vnoise( vec2 p ) {
vec2 i = floor( p );
vec2 f = fract( p );
vec2 u = f * f * ( 3.0 - 2.0 * f );
return mix(
mix( hash( i ), hash( i + vec2( 1.0, 0.0 ) ), u.x ),
mix( hash( i + vec2( 0.0, 1.0 ) ), hash( i + vec2( 1.0, 1.0 ) ), u.x ),
u.y
) * 2.0 - 1.0;
}
vec2 nextOctave( vec2 p, float drift ) {
return vec2( p.x * 0.8 + p.y * 0.6, p.y * 0.8 - p.x * 0.6 ) * 2.08 + drift;
}
float cloudShadow( vec2 uv, float drift, float level ) {
vec2 p = uv * 600.0;
float base = 0.58 * noise( p, level );
p = nextOctave( p, drift );
base += 0.32 * noise( p, level + OCTAVE_LEVEL );
return base * 0.72 + 0.5;
}
const float rayleighZenithLength = 8.4E3;
const float mieZenithLength = 1.25E3;
const float sunAngularRadius = 0.009308389071322325;
const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
const float ONE_OVER_FOURPI = 0.07957747154594767;
float rayleighPhase( float cosTheta ) {
return THREE_OVER_SIXTEENPI * ( 1.0 + cosTheta * cosTheta );
}
vec3 hgPhase( float cosTheta, vec3 g ) {
vec3 g2 = g * g;
vec3 invSqrt = inversesqrt( max( vec3( 1e-4 ), 1.0 - 2.0 * g * cosTheta + g2 ) );
return ONE_OVER_FOURPI * ( 1.0 - g2 ) * ( invSqrt * invSqrt * invSqrt );
}
void main() {
vec3 direction = normalize( vWorldPosition - cameraPosition );
float cosZenith = max( 0.0, direction.y );
float inverse = 1.0 / ( cosZenith + 0.02739 / ( 1.0 + cosZenith * ( 18.6 + 26.0 * cosZenith ) ) );
float sR = rayleighZenithLength * inverse;
float sM = mieZenithLength * inverse;
vec3 Fex = exp( -( vBetaR * sR + vBetaMExt * sM ) );
float cosTheta = dot( direction, vSunDirection );
float horizonMask = smoothstep( -0.15, 0.0, direction.y );
float rPhase = rayleighPhase( ( cosTheta * horizonMask ) * 0.5 + 0.5 );
vec3 betaRTheta = vBetaR * rPhase;
vec3 g = clamp( mieDirectionalG + mieDirectionalGSpread * vec3( -1.0, 0.0, 1.0 ), -0.99, 0.99 );
vec3 mPhase = hgPhase( cosTheta, g ) * smoothstep( -0.06, 0.0, direction.y );
vec3 betaMTheta = vBetaM * mPhase;
vec3 betaScatOverExt = ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaMExt );
vec3 LinBase = max( vec3( 0.0 ), vSunE * betaScatOverExt * ( 1.0 - Fex ) );
vec3 Lin = LinBase * sqrt( LinBase );
float sunHorizon = clamp( 1.0 - vSunDirection.y, 0.0, 1.0 );
float sunHorizon2 = sunHorizon * sunHorizon;
Lin *= mix( vec3( 1.0 ), sqrt( max( vec3( 0.0 ), vSunE * betaScatOverExt * Fex ) ), sunHorizon2 * sunHorizon2 * sunHorizon );
vec3 L0 = vec3( 0.1 ) * Fex;
float sunRadius = sunAngularRadius * sunSize;
float mu2 = clamp( 1.0 - 2.0 * ( 1.0 - cosTheta ) / ( sunRadius * sunRadius ), 0.0, 1.0 );
float mu = sqrt( mu2 );
vec3 sundisc = smoothstep( 0.0, 0.1, mu2 ) * ( vec3( 0.561, 0.479, 0.3568 ) + vec3( 0.6585, 0.7815, 0.9648 ) * mu ) * showSunDisc * smoothstep( -0.002, 0.002, direction.y );
vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );
vec3 skyInscatter = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );
vec3 texColor = skyInscatter + L0 * 0.04 + sundiscColor;
if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {
float elevation = mix( 1.0, 0.1, cloudElevation );
float slabThickness = 0.26 * mix( 0.45, 1.0, smoothstep( 0.02, 0.20, direction.y ) );
float shellBase = 2.0 / ( sqrt( direction.y * direction.y + 0.015 ) + direction.y );
float shellTop = 2.0 * ( 1.0 + slabThickness ) / ( sqrt( direction.y * direction.y + 0.015 * ( 1.0 + slabThickness ) ) + direction.y );
vec2 driftUV = vec2( time * cloudSpeed );
vec2 uvBase = direction.xz * ( shellBase / elevation ) * cloudScale + driftUV;
vec2 uvTop = direction.xz * ( shellTop / elevation ) * cloudScale + driftUV + vec2( 0.75, 0.3 ) * cloudScale;
float shell = sqrt( direction.y * direction.y + 0.015 );
float tangentialRate = 0.5 * shellBase;
float radialRate = direction.y * tangentialRate + ( 1.0 - direction.y * direction.y ) * tangentialRate * tangentialRate * ( 1.0 + direction.y / shell );
float footprint = pixelAngle * max( dot( direction, cameraDirection ), 0.05 ) * max( tangentialRate, radialRate );
float noiseLevel = log2( footprint * cloudScale * ( 1200.0 * NOISE_SIZE / NOISE_CELLS ) / elevation + 1e-8 );
float evolve = time * cloudSpeed * 200.0;
float covEnv = cloudCoverage * ( 1.0 - cloudCoverage );
float minThreshold = 1.0 - min( 1.0, cloudCoverage + covEnv * 0.75 );
vec2 pBase = uvBase * 600.0;
float macroBase = 0.55 * noise( pBase, noiseLevel );
pBase = nextOctave( pBase, evolve );
macroBase = ( macroBase + 0.275 * noise( pBase, noiseLevel + OCTAVE_LEVEL ) ) * 0.72 + 0.5;
if ( macroBase + 0.34 > minThreshold ) {
float weather = covEnv > 0.005 ? vnoise( ( uvBase + uvTop ) * 75.0 + vec2( 2.1, 1.3 ) ) : 0.0;
float localCov = clamp( cloudCoverage + weather * covEnv * 0.65, 0.0, 1.0 );
float threshold = 1.0 - localCov;
if ( localCov > 0.005 && macroBase + 0.34 > threshold ) {
vec2 pTop = uvTop * 600.0;
float macroTop = 0.55 * noise( pTop, noiseLevel );
pTop = nextOctave( pTop, evolve );
macroTop = ( macroTop + 0.275 * noise( pTop, noiseLevel + OCTAVE_LEVEL ) ) * 0.72 + 0.5;
if ( max( macroBase, macroTop ) + 0.24 > threshold ) {
float baseHit = smoothstep( threshold - 0.12, threshold + 0.18, macroBase );
float slopeDiff = macroTop - macroBase;
float hPeak = clamp( 0.5 + 0.45 * slopeDiff / ( abs( slopeDiff ) + 0.12 ), 0.15, 0.82 );
float hProbe = mix( hPeak, 0.18, baseHit * 0.80 );
vec2 pHit = nextOctave( mix( pBase, pTop, hProbe ), evolve );
float n3 = noise( pHit, noiseLevel + 2.0 * OCTAVE_LEVEL );
pHit = nextOctave( pHit, evolve );
float n4 = noise( pHit, noiseLevel + 3.0 * OCTAVE_LEVEL );
float detailFade = smoothstep( 0.025, 0.24, direction.y );
float micro = 0.0;
float midMax = max( macroBase, macroTop ) + 0.12 * n3 + 0.06 * n4 * detailFade;
if ( detailFade > 0.01 && midMax + 0.10 > threshold ) {
pHit = nextOctave( pHit, evolve );
float n5 = noise( pHit, noiseLevel + 4.0 * OCTAVE_LEVEL );
vec2 ep = vec2( pHit.x * 0.8 + pHit.y * 0.6, pHit.y * 0.8 - pHit.x * 0.6 ) * 2.15 - evolve * 0.7;
float n6 = noise( ep, noiseLevel + 4.0 * OCTAVE_LEVEL + 1.1043 );
float wispy = 0.65 * n5 + 0.35 * n6;
float billow = ( 0.66 * abs( n5 ) + 0.34 * abs( n6 ) - 0.46 ) * 1.45;
float bodyMask = smoothstep( threshold - 0.01, threshold + 0.15, midMax );
micro = mix( wispy * 0.09, billow * 0.16, bodyMask );
}
float sculpt = 0.12 * n3 + ( 0.06 * n4 + micro ) * detailFade;
float fieldBase = clamp( macroBase + sculpt * mix( 0.90, 0.60, clamp( macroBase, 0.0, 1.0 ) ), 0.0, 1.0 );
float fieldTop = clamp( macroTop + sculpt * mix( 1.20, 0.80, clamp( macroTop, 0.0, 1.0 ) ), 0.0, 1.0 );
if ( max( fieldBase, fieldTop ) > threshold ) {
float depthNorm = max( 0.18, 0.88 - threshold * 0.88 );
float pathStretch = 1.0 / max( direction.y, 0.28 );
float stepSigma = cloudDensity * ( 22.0 / 4.0 ) * mix( 1.0, pathStretch, 0.55 );
float vis = 1.0;
float densitySum = 0.0;
float accumH = 0.0;
float accumTower = 0.0;
float accumField = 0.0;
for ( int i = 0; i < 4; i ++ ) {
float h = ( float( i ) + 0.5 ) * 0.25;
float colNoise = mix( fieldBase, fieldTop, h );
float colClamped = clamp( ( colNoise - threshold ) / depthNorm, 0.0, 1.0 );
float towerHeight = ( 2.25 * colClamped ) / ( 1.0 + 1.25 * colClamped );
float baseShape = smoothstep( 0.0, 0.13, h );
float crownCap = smoothstep( 0.0, 0.32, towerHeight - h + 0.07 );
float localDensity = colClamped * ( 0.45 + 0.75 * baseShape ) * crownCap;
float x = localDensity * stepSigma;
float stepTrans = 1.0 / ( 1.0 + x + 0.5 * x * x );
float w = vis * ( 1.0 - stepTrans );
accumH += w * h;
accumTower += w * towerHeight;
accumField += w * colNoise;
vis *= stepTrans;
densitySum += localDensity;
}
float horizonFade = smoothstep( 0.0, 0.015 + 0.03 * cloudElevation, direction.y );
float alpha = ( 1.0 - exp( -densitySum * stepSigma ) ) * horizonFade;
if ( alpha > 0.001 ) {
float invW = 1.0 / max( 1.0 - vis, 1e-4 );
float hEff = accumH * invW;
float towerEff = accumTower * invW;
float fieldEff = accumField * invW;
vec2 uvHit = mix( uvBase, uvTop, hEff );
float sunDist = mix( 0.95, 0.50, max( 0.0, vSunDirection.y ) ) * ( 1.15 - 0.50 * hEff );
vec2 sunStep = vSunDirection.xz * ( ( sunDist / elevation ) * cloudScale );
float sunRaw = cloudShadow( uvHit + sunStep, evolve, noiseLevel );
float sunColDepth = clamp( ( sunRaw - threshold ) / depthNorm, 0.0, 1.0 );
float sunTower = ( 2.25 * sunColDepth ) / ( 1.0 + 1.25 * sunColDepth );
float sunRise = max( 0.0, vSunDirection.y ) * 0.26;
float shadow3D = max( 0.0, sunTower - ( hEff + sunRise ) );
float slopeShadow = max( 0.0, sunRaw - fieldEff );
float overheadDepth = max( 0.0, towerEff - hEff );
float densityExt = cloudDensity * ( 0.70 + 1.30 * cloudDensity );
float tau = densityExt * ( shadow3D * 3.8 + slopeShadow * 6.0 + overheadDepth * mix( 0.8, 3.0, max( 0.0, vSunDirection.y ) ) + sunColDepth * 0.8 );
float fwdInv = inversesqrt( 1.5184 - 1.44 * cosTheta );
float hgFwd = min( 0.4816 * fwdInv * fwdInv * fwdInv, 4.5 );
float backInv = inversesqrt( 1.0625 + 0.5 * cosTheta );
float hgBack = 0.9375 * backInv * backInv * backInv;
float phase = mix( hgBack, hgFwd, 0.6 );
float optDepth = densitySum * stepSigma;
float powder = mix( 1.0 - 0.36 * exp( -optDepth * 1.3 ), 1.0, max( 0.0, cosTheta ) );
float scatter = exp( -tau ) * phase * powder
+ 0.48 / ( 1.0 + 0.32 * tau ) * mix( 1.0, min( phase, 1.3 ), 0.28 );
float dayFactor = max( smoothstep( -0.1, 0.02, vSunDirection.y ), 0.03 );
vec3 sunColor = vSunE * vSunFex * mix( 0.011, 0.028, smoothstep( 0.0, 0.5, vSunDirection.y ) );
vec3 ambientScat = ( vBetaR * ( THREE_OVER_SIXTEENPI * 1.5 ) + vBetaM * ONE_OVER_FOURPI ) / ( vBetaR + vBetaMExt );
vec3 ambientBase = max( vec3( 0.0 ), vSunE * ambientScat * ( 1.0 - Fex ) );
vec3 skyAmbientTop = ambientBase * sqrt( ambientBase ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );
float baseAlbedo = mix( 0.42, 0.20, cloudDensity );
float skyAccess = exp( -overheadDepth * ( 0.65 + 1.65 * cloudDensity ) );
float heightBounce = baseAlbedo + ( 1.08 - baseAlbedo ) * skyAccess * mix( 0.72, 1.0, hEff );
vec3 cloudColor = ( skyAmbientTop * heightBounce + sunColor * scatter ) * dayFactor;
float airFraction = mix( 0.35, 0.08, cloudElevation );
float cloudOpticalDepth = dot( vBetaR * sR * airFraction + vBetaMExt * sM * min( 1.0, airFraction * 2.5 ), vec3( 0.2126, 0.7152, 0.0722 ) );
float cloudTransmittance = exp( -cloudOpticalDepth );
vec3 aerialCloud = mix( skyInscatter, cloudColor, cloudTransmittance );
texColor = mix( texColor, aerialCloud, alpha );
}
}
}
}
}
}
gl_FragColor = vec4( texColor, 1.0 );
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`};var t1=class extends Ui{constructor(e,t={}){super(e),this.isWater=!0;let i=this,r=t.textureWidth!==void 0?t.textureWidth:512,a=t.textureHeight!==void 0?t.textureHeight:512,n=t.clipBias!==void 0?t.clipBias:0,o=t.alpha!==void 0?t.alpha:1,c=t.time!==void 0?t.time:0,h=t.waterNormals!==void 0?t.waterNormals:null,d=t.sunDirection!==void 0?t.sunDirection:new q(.70707,.70707,0),p=new $e(t.sunColor!==void 0?t.sunColor:16777215),g=new $e(t.waterColor!==void 0?t.waterColor:8355711),m=t.eye!==void 0?t.eye:new q(0,0,0),x=t.distortionScale!==void 0?t.distortionScale:20,S=t.side!==void 0?t.side:$i,E=t.fog!==void 0?t.fog:!1,M=new Gr,v=new q,b=new q,U=new q,A=new Dt,D=new q(0,0,-1),P=new Ot,f=new q,w=new q,N=new Ot,B=new Dt,z=new Yi,Y=new vi(r,a,{type:gi}),V={name:"MirrorShader",uniforms:Vr.merge([Re.fog,Re.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new Dt},sunColor:{value:new $e(8355711)},sunDirection:{value:new q(.70707,.70707,0)},eye:{value:new q},waterColor:{value:new $e(5592405)}}]),vertexShader:`
uniform mat4 textureMatrix;
varying vec4 mirrorCoord;
varying vec4 worldPosition;
#include <common>
#include <fog_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
void main() {
mirrorCoord = modelMatrix * vec4( position, 1.0 );
worldPosition = mirrorCoord.xyzw;
mirrorCoord = textureMatrix * mirrorCoord;
vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );
gl_Position = projectionMatrix * mvPosition;
#include <beginnormal_vertex>
#include <defaultnormal_vertex>
#include <logdepthbuf_vertex>
#include <fog_vertex>
#include <shadowmap_vertex>
}`,fragmentShader:`
uniform sampler2D mirrorSampler;
uniform float alpha;
uniform float time;
uniform float size;
uniform float distortionScale;
uniform sampler2D normalSampler;
uniform vec3 sunColor;
uniform vec3 sunDirection;
uniform vec3 eye;
uniform vec3 waterColor;
varying vec4 mirrorCoord;
varying vec4 worldPosition;
vec4 getNoise( vec2 uv ) {
vec2 uv0 = uv * ( 1.0 / 103.0 ) + time * vec2( 1.0 / 17.0, 1.0 / 29.0 );
vec2 uv1 = uv * ( 1.0 / 107.0 ) - time * vec2( - 1.0 / 19.0, 1.0 / 31.0 );
vec2 uv2 = uv * vec2( 1.0 / 8907.0, 1.0 / 9803.0 ) + time * vec2( 1.0 / 101.0, 1.0 / 97.0 );
vec2 uv3 = uv * vec2( 1.0 / 1091.0, 1.0 / 1027.0 ) - time * vec2( 1.0 / 109.0, - 1.0 / 113.0 );
vec4 noise = texture2D( normalSampler, uv0 ) +
texture2D( normalSampler, uv1 ) +
texture2D( normalSampler, uv2 ) +
texture2D( normalSampler, uv3 );
return noise * 0.5 - 1.0;
}
void sunLight( const vec3 surfaceNormal, const vec3 eyeDirection, float shiny, float spec, float diffuse, inout vec3 diffuseColor, inout vec3 specularColor ) {
vec3 reflection = reflect( - sunDirection, surfaceNormal );
float direction = max( 0.0, dot( eyeDirection, reflection ) );
specularColor += pow( direction, shiny ) * sunColor * spec;
diffuseColor += max( dot( sunDirection, surfaceNormal ), 0.0 ) * sunColor * diffuse;
}
#include <common>
#include <packing>
#include <bsdfs>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
#include <logdepthbuf_fragment>
vec4 noise = getNoise( worldPosition.xz * size );
vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );
vec3 diffuseLight = vec3(0.0);
vec3 specularLight = vec3(0.0);
vec3 worldToEye = eye - worldPosition.xyz;
float invDistance = inversesqrt( dot( worldToEye, worldToEye ) );
vec3 eyeDirection = worldToEye * invDistance;
sunLight( surfaceNormal, eyeDirection, 100.0, 2.0, 0.5, diffuseLight, specularLight );
vec2 viewRight = vec2( viewMatrix[ 0 ][ 0 ], viewMatrix[ 2 ][ 0 ] );
vec2 normalTilt = vec2(
surfaceNormal.x * viewRight.x + surfaceNormal.z * viewRight.y,
surfaceNormal.z * viewRight.x - surfaceNormal.x * viewRight.y
);
vec2 distortion = - normalTilt * ( 0.001 + invDistance ) * distortionScale;
vec3 reflectionSample = vec3( texture2D( mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion ) );
float theta = max( dot( eyeDirection, surfaceNormal ), 0.0 );
float oneMinusTheta = 1.0 - theta;
float oneMinusTheta2 = oneMinusTheta * oneMinusTheta;
float reflectance = 0.02 + 0.98 * ( oneMinusTheta2 * oneMinusTheta2 * oneMinusTheta );
vec3 scatter = theta * waterColor;
float shadowMask = getShadowMask();
vec3 albedo = mix( ( diffuseLight * 0.3 + scatter ) * shadowMask, reflectionSample + specularLight * shadowMask, reflectance );
vec3 outgoingLight = albedo;
gl_FragColor = vec4( outgoingLight, alpha );
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
}`},K=new ui({name:V.name,uniforms:Vr.clone(V.uniforms),vertexShader:V.vertexShader,fragmentShader:V.fragmentShader,transparent:o<1,lights:!0,side:S,fog:E});K.uniforms.mirrorSampler.value=Y.texture,K.uniforms.textureMatrix.value=B,K.uniforms.alpha.value=o,K.uniforms.time.value=c,K.uniforms.normalSampler.value=h,K.uniforms.sunColor.value=p,K.uniforms.waterColor.value=g,K.uniforms.sunDirection.value=d,K.uniforms.distortionScale.value=x,K.uniforms.eye.value=m,i.material=K,i.onBeforeRender=function(Z,fe,ee){if(b.setFromMatrixPosition(i.matrixWorld),U.setFromMatrixPosition(ee.matrixWorld),A.extractRotation(i.matrixWorld),v.set(0,0,1),v.applyMatrix4(A),f.subVectors(b,U),f.dot(v)>0)return;f.reflect(v).negate(),f.add(b),A.extractRotation(ee.matrixWorld),D.set(0,0,-1),D.applyMatrix4(A),D.add(U),w.subVectors(b,D),w.reflect(v).negate(),w.add(b),z.position.copy(f),z.up.set(0,1,0),z.up.applyMatrix4(A),z.up.reflect(v),z.lookAt(w),z.far=ee.far,z.updateMatrixWorld(),z.projectionMatrix.copy(ee.projectionMatrix),B.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),B.multiply(z.projectionMatrix),B.multiply(z.matrixWorldInverse),M.setFromNormalAndCoplanarPoint(v,b),M.applyMatrix4(z.matrixWorldInverse),P.set(M.normal.x,M.normal.y,M.normal.z,M.constant);let he=z.projectionMatrix;N.x=(Math.sign(P.x)+he.elements[8])/he.elements[0],N.y=(Math.sign(P.y)+he.elements[9])/he.elements[5],N.z=-1,N.w=(1+he.elements[10])/he.elements[14],P.multiplyScalar(2/P.dot(N)),he.elements[2]=P.x,he.elements[6]=P.y,he.elements[10]=P.z+1-n,he.elements[14]=P.w,m.setFromMatrixPosition(ee.matrixWorld);let re=Z.getRenderTarget(),se=Z.xr.enabled,Be=Z.shadowMap.autoUpdate;i.visible=!1,Z.xr.enabled=!1,Z.shadowMap.autoUpdate=!1,Z.setRenderTarget(Y),Z.state.buffers.depth.setMask(!0),Z.autoClear===!1&&Z.clear(),Z.render(fe,z),i.visible=!0,Z.xr.enabled=se,Z.shadowMap.autoUpdate=Be,Z.setRenderTarget(re);let We=ee.viewport;We!==void 0&&Z.state.viewport(We)},this.dispose=()=>{super.dispose(),Y.dispose(),i.material.dispose()}}};function i1(e,t=!1){let i=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),n={},o={},c=e[0].morphTargetsRelative,h=new Ei;h.morphTargetsRelative=c;let d=0;for(let p=0;p<e.length;++p){let g=e[p],m=0,x=0;if(i!==(g.index!==null))return null;for(let S in g.attributes){if(!r.has(S))return null;n[S]===void 0&&(n[S]=[]),n[S].push(g.attributes[S]),m++}if(m!==r.size||c!==g.morphTargetsRelative)return null;for(let S in g.morphAttributes){if(!a.has(S)||g.morphAttributes[S].length!==e[0].morphAttributes[S].length)return null;o[S]===void 0&&(o[S]=[]),o[S].push(g.morphAttributes[S]),x++}if(x!==a.size)return null;if(t){let S;if(i)S=g.index.count;else if(g.attributes.position!==void 0)S=g.attributes.position.count;else return null;h.addGroup(d,S,p),d+=S}}if(i){let p=0,g=[];for(let m=0;m<e.length;++m){let x=e[m].index;for(let S=0;S<x.count;++S)g.push(x.getX(S)+p);p+=e[m].attributes.position.count}h.setIndex(g)}for(let p in n){let g=xd(n[p]);if(!g)return null;h.setAttribute(p,g)}for(let p in o){let g=o[p][0].length;if(g!==0){h.morphAttributes=h.morphAttributes||{},h.morphAttributes[p]=[];for(let m=0;m<g;++m){let x=[];for(let E=0;E<o[p].length;++E)x.push(o[p][E][m]);let S=xd(x);if(!S)return null;h.morphAttributes[p].push(S)}}}return h}function xd(e){let t,i,r,a=-1,n=0;for(let d=0;d<e.length;++d){let p=e[d];if(t===void 0&&(t=p.array.constructor),t!==p.array.constructor||(i===void 0&&(i=p.itemSize),i!==p.itemSize)||(r===void 0&&(r=p.normalized),r!==p.normalized))return null;let g=p.isInterleavedBufferAttribute?Hi:p.gpuType;if(a===-1&&(a=g),a!==g)return null;n+=p.count*i}let o=new t(n),c=new gr(o,i,r),h=0;for(let d=0;d<e.length;++d){let p=e[d];if(p.isInterleavedBufferAttribute){let g=h/i;for(let m=0,x=p.count;m<x;m++)for(let S=0;S<i;S++){let E=p.getComponent(m,S);c.setComponent(m+g,S,E)}}else o.set(p.array,h);h+=p.count*i}return a!==void 0&&(c.gpuType=a),c}function r1(){"use strict";const e=q,t=am,i=Va,r=Vi,a=hc,n=sr,o=Si,c=Zr,h=Xx,d=Ci,p=Es,g=Vf,m=Yi,x=$e,S=Hf,E=Rf,M=_d,v=xc,b=Im,U=Lm,A=ui,D=Kt,P=Ui,f=hm,w=dc,N=gr,B=yu,z=t1,Y=lm,V=Dt,K=Qf,Z=vu,fe=om,ee=i1,he=$r,re=va,se=Ei,Be=Tt,We=$i,oe=zi,Me=rm,De=kn,Xe=nm,He=Yn,Te=Xi,at=um,_t=cm,qe=Lt,zt=lc,Ii=mm,ai=Nm,jt=vi,ni=gi,qi=Ea,Vt=nr,si=Zx,Di=Jx,Zt=Je,Oi=fd,X=Tc,Ki=Qx,Rt=sm;function Jt(s){return function(){s|=0,s=s+1831565813|0;let l=Math.imul(s^s>>>15,1|s);return l=l+Math.imul(l^l>>>7,61|l)^l,((l^l>>>14)>>>0)/4294967296}}function Ee(s){let l=Jt(s),u=[...Array(256).keys()];for(let k=255;k>0;k--){let J=l()*(k+1)|0;[u[k],u[J]]=[u[J],u[k]]}let _=new Uint8Array(512);for(let k=0;k<512;k++)_[k]=u[k&255];let R=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]],F=.5*(Math.sqrt(3)-1),G=(3-Math.sqrt(3))/6;return(k,J)=>{let te=(k+J)*F,de=Math.floor(k+te),ge=Math.floor(J+te),Le=(de+ge)*G,Ie=k-(de-Le),Oe=J-(ge-Le),Fe=Ie>Oe?1:0,Qe=Ie>Oe?0:1,ft=Ie-Fe+G,St=Oe-Qe+G,Pt=Ie-1+2*G,Gt=Oe-1+2*G,fi=de&255,Ht=ge&255,Nt=0,yt=.5-Ie*Ie-Oe*Oe;if(yt>0){let Bt=R[_[fi+_[Ht]]&7];yt*=yt,Nt+=yt*yt*(Bt[0]*Ie+Bt[1]*Oe)}let qt=.5-ft*ft-St*St;if(qt>0){let Bt=R[_[fi+Fe+_[Ht+Qe]]&7];qt*=qt,Nt+=qt*qt*(Bt[0]*ft+Bt[1]*St)}let ci=.5-Pt*Pt-Gt*Gt;if(ci>0){let Bt=R[_[fi+1+_[Ht+1]]&7];ci*=ci,Nt+=ci*ci*(Bt[0]*Pt+Bt[1]*Gt)}return 70*Nt}}const Ze=(s,l,u)=>Math.min(u,Math.max(l,s)),ze=(s,l,u)=>{let _=Ze((u-s)/(l-s),0,1);return _*_*(3-2*_)},ke=(s,l,u)=>s+(l-s)*u,It=300,L=Ee(1337),y=Ee(4242),Q=(s,l,u=4)=>{let _=.5,R=1,F=0;for(let G=0;G<u;G++)F+=_*L(s*R,l*R),R*=2.03,_*=.5;return F};function ne(s,l){let u=s+L(s*.008,l*.008+7)*40,_=l+L(s*.008+3,l*.008)*40,R=Math.hypot(u,_)/It,F=ze(1,.2,R),G=Q(s*.0055,l*.0055,4),k=1-Math.abs(Q(s*.011+50,l*.011-20,4)*1.8);k=Math.max(k,0),k*=k;let J=s+70,te=l+90,de=62*Math.exp(-(J*J+te*te)/6050),ge=s-140,Le=l-60,Ie=24*Math.exp(-(ge*ge+Le*Le)/4050),Oe=L(s*.045,l*.045)*1.3+L(s*.16,l*.16)*.35+L(s*.5,l*.5)*.06;return F*(13+G*20)+k*11*F*F+(de+Ie)*F+Oe*F-9+(1-F)*-6}function ae(s,l,u=new e){let _=ne(s-.8,l),R=ne(s+.8,l),F=ne(s,l-.8),G=ne(s,l+.8);return u.set(_-R,2*.8,F-G).normalize()}function we(s,l,u,_){let R=s/u,F=l/u,G=y(s*_,l*_),k=y((s-u)*_,l*_),J=y(s*_,(l-u)*_),te=y((s-u)*_,(l-u)*_);return G*(1-R)*(1-F)+k*R*(1-F)+J*(1-R)*F+te*R*F}function be(s=256){let l=document.createElement("canvas");l.width=l.height=s;let u=l.getContext("2d"),_=u.createImageData(s,s);for(let F=0;F<s;F++)for(let G=0;G<s;G++){let k=0,J=.5,te=.03;for(let Le=0;Le<4;Le++)k+=J*we(G,F,s,te),te*=2.1,J*=.55;k=Ze(.78+k*.55,0,1);let de=k*255|0,ge=(F*s+G)*4;_.data[ge]=_.data[ge+1]=_.data[ge+2]=de,_.data[ge+3]=255}u.putImageData(_,0,0);let R=new t(l);return R.wrapS=R.wrapT=i,R.colorSpace=r,R.anisotropy=8,R}function H(s=256){let l=new Float32Array(s*s);for(let R=0;R<s;R++)for(let F=0;F<s;F++){let G=0,k=1,J=.02;for(let te=0;te<5;te++)G+=k*we(F,R,s,J),J*=2,k*=.5;l[R*s+F]=G}let u=new Uint8Array(s*s*4);for(let R=0;R<s;R++)for(let F=0;F<s;F++){let G=l[R*s+(F-1+s)%s],k=l[R*s+(F+1)%s],J=l[(R-1+s)%s*s+F],te=l[(R+1)%s*s+F],de=(G-k)*6,ge=(J-te)*6,Le=1,Ie=Math.hypot(de,ge,Le),Oe=(R*s+F)*4;u[Oe]=(de/Ie*.5+.5)*255,u[Oe+1]=(ge/Ie*.5+.5)*255,u[Oe+2]=(Le/Ie*.5+.5)*255,u[Oe+3]=255}let _=new a(u,s,s,n);return _.wrapS=_.wrapT=i,_.magFilter=o,_.minFilter=c,_.generateMipmaps=!0,_.anisotropy=8,_.needsUpdate=!0,_}function me(s=512){let l=It*2.2,u=new Uint8Array(s*s*4);for(let R=0;R<s;R++)for(let F=0;F<s;F++){let G=(F/(s-1)-.5)*l,k=(R/(s-1)-.5)*l,J=(Ze(ne(G,k),-3,3)+3)/6*255,te=(R*s+F)*4;u[te]=J,u[te+1]=J,u[te+2]=J,u[te+3]=255}let _=new a(u,s,s,n);return _.magFilter=_.minFilter=o,_.needsUpdate=!0,{tex:_,size:l}}const Ce=48,Ye=.8,I=.5,ve=s=>440*Math.pow(2,(s-69)/12),pe=s=>Math.pow(2,s/12),Se=[[57,60,64,67],[53,57,60,64],[48,55,60,64],[55,59,62,66]],Ne=[69,72,74,76,79,81,84];class Pe{constructor(){this.ctx=null,this.ready=!1,this.surface="grass",this.volume=1,this.music=1,this.voices=0,this.lastPlayed={},this.targets=new Map}unlock(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{});return}const l=window.AudioContext||window.webkitAudioContext;if(l)try{this.build(new l)}catch{this.ctx=null,this.ready=!1}}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{})}setLevels(l,u){if(this.volume=l,this.music=u,this.ready){const _=this.ctx.currentTime;this.master.gain.setTargetAtTime(Ye*l,_,.03),this.musicGain.gain.setTargetAtTime(I*u,_,.1)}}build(l){this.ctx=l;const u=l.currentTime;this.master=this.makeGain(Ye*this.volume);const _=l.createDynamicsCompressor();_.threshold.value=-14,_.ratio.value=4,this.master.connect(_),_.connect(l.destination),this.fx=this.makeGain(.5);const R=l.createDelay(1.5);R.delayTime.value=.42;const F=this.makeGain(.42),G=this.makeFilter("lowpass",2400);this.fx.connect(R),R.connect(G),G.connect(F),F.connect(R),G.connect(this.master);const k=l.sampleRate*3;this.noiseBuffer=l.createBuffer(1,k,l.sampleRate);const J=this.noiseBuffer.getChannelData(0);let te=0;for(let ge=0;ge<k;ge++){const Le=Math.random()*2-1;te=(te+.02*Le)/1.02,J[ge]=Le*.5+te*3}this.oceanGain=this.makeGain(0),this.loopNoise().connect(this.makeFilter("lowpass",520)).connect(this.oceanGain).connect(this.master),this.addWobble(.11,.05,this.oceanGain.gain),this.windGain=this.makeGain(0);const de=this.makeFilter("bandpass",420);de.Q.value=.7,this.loopNoise().connect(de).connect(this.windGain).connect(this.master),this.addWobble(.07,180,de.frequency),this.panner=l.createPanner(),this.panner.panningModel="HRTF",this.panner.distanceModel="inverse",this.panner.refDistance=12,this.panner.rolloffFactor=1.4,this.humGain=this.makeGain(0),[220,330.5,441].forEach((ge,Le)=>{const Ie=l.createOscillator();Ie.type=Le?"sine":"triangle",Ie.frequency.value=ge,Ie.connect(this.makeGain(.2/(Le+1))).connect(this.humGain),Ie.start()}),this.addWobble(5,.03,this.humGain.gain),this.humGain.connect(this.panner).connect(this.master),this.musicGain=this.makeGain(0),this.musicGain.connect(this.master),this.musicGain.connect(this.fx),this.nextChord=u+.1,this.chordIndex=0,this.nextNote=u+2,this.oceanGain.gain.setTargetAtTime(.18,u,2),this.windGain.gain.setTargetAtTime(.05,u,2),this.musicGain.gain.setTargetAtTime(I*this.music,u,4),this.humGain.gain.setTargetAtTime(.12,u,2),this.ready=!0,l.state!=="running"&&l.resume().catch(()=>{})}makeGain(l){const u=this.ctx.createGain();return u.gain.value=l,u}makeFilter(l,u){const _=this.ctx.createBiquadFilter();return _.type=l,_.frequency.value=u,_}loopNoise(){const l=this.ctx.createBufferSource();return l.buffer=this.noiseBuffer,l.loop=!0,l.start(0,Math.random()*2),l}addWobble(l,u,_){const R=this.ctx.createOscillator();R.frequency.value=l,R.connect(this.makeGain(u)).connect(_),R.start()}glide(l,u,_){const R=this.targets.get(l);R!==void 0&&Math.abs(R-u)<.004||(this.targets.set(l,u),l.setTargetAtTime(u,this.ctx.currentTime,_))}setListener(l,u){if(!this.ready)return;const _=this.ctx.listener;_.positionX?(_.positionX.value=l.x,_.positionY.value=l.y,_.positionZ.value=l.z,_.forwardX.value=u.x,_.forwardY.value=u.y,_.forwardZ.value=u.z):(_.setPosition(l.x,l.y,l.z),_.setOrientation(u.x,u.y,u.z,0,1,0))}setHum(l,u){this.ready&&(this.panner.positionX?(this.panner.positionX.value=l.x,this.panner.positionY.value=l.y+1.5,this.panner.positionZ.value=l.z):this.panner.setPosition(l.x,l.y+1.5,l.z),this.glide(this.humGain.gain,u?.12:0,.3))}update(l,u,_){if(!this.ready||this.ctx.state!=="running")return;const R=this.ctx.currentTime;if(this.glide(this.windGain.gain,.03+.1*l,.5),this.glide(this.oceanGain.gain,.06+.2*u,.6),R>this.nextChord-.5&&(this.playChord(Se[this.chordIndex++%Se.length],Math.max(this.nextChord,R),_),this.nextChord=Math.max(this.nextChord,R)+8),R>this.nextNote){const F=Ne[Math.random()*Ne.length|0];this.tone(ve(F),R+.05,.05,2.2,"sine",this.musicGain),this.nextNote=R+(_>.4?.35+Math.random()*.4:1.2+Math.random()*2.2)}}playChord(l,u,_){l.forEach((R,F)=>{for(const G of[-6,6]){const k=this.ctx.createOscillator();k.type="sawtooth",k.frequency.value=ve(R-12+(F===3?12:0)),k.detune.value=G;const J=this.makeFilter("lowpass",500+_*600),te=this.makeGain(0);te.gain.setValueAtTime(0,u),te.gain.linearRampToValueAtTime(.028,u+2.5),te.gain.linearRampToValueAtTime(0,u+8.5),k.connect(J).connect(te).connect(this.musicGain),k.onended=()=>te.disconnect(),k.start(u),k.stop(u+9)}})}begin(l,u=.03){if(!this.ready||this.ctx.state!=="running")return-1;const _=this.ctx.currentTime;return _-(this.lastPlayed[l]??-1)<u?-1:(this.lastPlayed[l]=_,_)}track(l,u){this.voices++,l.onended=()=>{this.voices--,u.disconnect()}}tone(l,u,_,R,F="sine",G=this.master,k=0){if(this.voices>=Ce)return;const J=this.ctx.createOscillator();J.type=F,J.frequency.setValueAtTime(l,u),k&&J.frequency.exponentialRampToValueAtTime(k,u+R);const te=this.ctx.createGain();te.gain.setValueAtTime(1e-4,u),te.gain.linearRampToValueAtTime(_,u+.01),te.gain.exponentialRampToValueAtTime(1e-4,u+R),J.connect(te).connect(G),this.track(J,te),J.start(u),J.stop(u+R+.05)}noise(l,u,_,R,F,G="lowpass"){if(this.voices>=Ce)return;const k=this.ctx.createBufferSource();k.buffer=this.noiseBuffer;const J=this.ctx.createBiquadFilter();J.type=G,J.frequency.setValueAtTime(R,l),J.frequency.exponentialRampToValueAtTime(Math.max(30,F),l+u);const te=this.ctx.createGain();te.gain.setValueAtTime(_,l),te.gain.exponentialRampToValueAtTime(1e-4,l+u),k.connect(J).connect(te).connect(this.master),this.track(k,te),k.start(l,Math.random()*2),k.stop(l+u+.05)}shoot(){const l=this.begin("shoot");l<0||(this.tone(1100+Math.random()*100,l,.08,.16,"sawtooth",this.master,260),this.noise(l,.05,.05,6e3,1500,"highpass"))}hit(l){const u=this.begin("hit");if(u<0)return;const _=(.96+Math.random()*.08)*(1+Math.min(l,16)*.012);this.tone(1800*_,u,.06,.06,"square",this.master,900*_)}explode(l){const u=this.begin("explode");if(u<0)return;const _=(.9+Math.random()*.2)*(l?.7:1);this.noise(u,l?1:.7,.4,2200*_,80),this.tone(140*_,u,.3,l?.8:.5,"sine",this.master,40*_)}hurt(){const l=this.begin("hurt");l<0||(this.tone(110,l,.4,.35,"sine",this.master,50),this.noise(l,.25,.2,900,120))}jump(){const l=this.begin("jump");if(l<0)return;const u=.92+Math.random()*.16;this.noise(l,.18,.06,500*u,1600*u,"bandpass")}dash(){const l=this.begin("dash");l<0||(this.noise(l,.3,.2,400,5e3,"bandpass"),this.tone(300,l,.1,.25,"sine",this.master,900))}enemyShot(){const l=this.begin("enemyShot");if(l<0)return;const u=.94+Math.random()*.12;this.tone(220*u,l,.1,.4,"triangle",this.master,520*u)}pickup(l=0){const u=this.begin("pickup");u<0||[0,4,7,12,16].forEach((_,R)=>{const F=523.25*pe(_+l);this.tone(F,u+R*.07,.12,1.4,"sine",this.master),this.tone(F,u+R*.07,.05,1.8,"sine",this.fx)})}heal(){const l=this.begin("heal");l<0||(this.tone(660,l,.1,.5),this.tone(990,l+.1,.1,.6))}step(){const l=this.begin("step");if(l<0)return;const u=.9+Math.random()*.2;this.surface==="water"?this.noise(l,.22,.12,1800*u,300,"bandpass"):this.surface==="sand"?this.noise(l,.12,.07,3e3*u,600):this.surface==="rock"?(this.noise(l,.06,.1,5e3*u,1500,"bandpass"),this.tone(180*u,l,.03,.05,"square")):this.noise(l,.09,.07,1400*u,250)}levelup(){const l=this.begin("levelup");l<0||[0,7,12,19].forEach((u,_)=>this.tone(392*pe(u),l+_*.08,.1,.9,"triangle"))}charge(){const l=this.begin("charge");l<0||this.tone(180,l,.12,1.4,"sawtooth",this.master,1600)}boom(){const l=this.begin("boom");l<0||(this.tone(90,l,.5,.7,"sine",this.master,28),this.noise(l,.6,.35,1800,60))}rushWarn(){const l=this.begin("rushWarn");if(!(l<0))for(let u=0;u<3;u++)this.tone(1200,l+u*.09,.07,.06,"square")}bossRoar(){const l=this.begin("bossRoar");l<0||(this.tone(70,l,.4,2.2,"sawtooth",this.master,38),this.noise(l,1.8,.25,600,60))}sanctum(){const l=this.begin("sanctum");l<0||[0,3,7].forEach((u,_)=>this.tone(130*pe(u),l+_*.18,.2,1.2,"sawtooth"))}zap(){const l=this.begin("zap");l<0||(this.tone(2400,l,.15,.3,"sawtooth",this.master,200),this.noise(l,.25,.2,7e3,500,"highpass"))}win(){const l=this.begin("win");l<0||[0,4,7,12,16,19,24].forEach((u,_)=>this.tone(261.6*pe(u),l+_*.12,.14,2.5,"triangle"))}}const ce=10,ye=s=>document.getElementById(s),ut=new URLSearchParams(location.search),Ke=!1,le={dmg:1,rate:1,multi:0,pierce:0,chain:0,dashMax:2,jumps:1,glide:0,hpMax:100,regen:6,pulseCd:8,pulseR:14,siphon:0,xpMul:1,speed:1},ct=[{id:"dmg",name:"Overcharge",icon:"⚡",max:6,desc:"+25% bolt damage",fn:()=>{le.dmg*=1.25}},{id:"rate",name:"Rapid Cycler",icon:"≫",max:5,desc:"+20% fire rate",fn:()=>{le.rate*=1.2}},{id:"multi",name:"Split Barrel",icon:"⁂",max:3,desc:"+1 bolt per shot",fn:()=>{le.multi++}},{id:"pierce",name:"Piercing Rounds",icon:"➤",max:3,desc:"Bolts pass through 1 more enemy",fn:()=>{le.pierce++}},{id:"chain",name:"Arc Lightning",icon:"ϟ",max:3,desc:"Hits arc to a nearby enemy (+1 jump)",fn:()=>{le.chain++}},{id:"dash",name:"Phase Cells",icon:"»",max:2,desc:"+1 dash charge",fn:()=>{le.dashMax++}},{id:"jump",name:"Updraft Boots",icon:"⇧",max:2,desc:"+1 air jump, slower glide fall",fn:()=>{le.jumps++,le.glide++}},{id:"hp",name:"Nanoweave",icon:"✚",max:4,desc:"+25 max health and heal 25",fn:()=>{le.hpMax+=25,C.hp=Math.min(le.hpMax,C.hp+25)}},{id:"regen",name:"Regen Field",icon:"♥",max:3,desc:"Health regeneration x1.8",fn:()=>{le.regen*=1.8}},{id:"pulse",name:"Pulse Mastery",icon:"◎",max:3,desc:"Pulse recharges 25% faster, wider blast",fn:()=>{le.pulseCd*=.75,le.pulseR+=3}},{id:"siphon",name:"Siphon",icon:"☥",max:3,desc:"Heal 4 health per kill",fn:()=>{le.siphon+=4}},{id:"xp",name:"Data Leech",icon:"✦",max:3,desc:"+30% experience",fn:()=>{le.xpMul+=.3}},{id:"speed",name:"Sprint Surge",icon:"≈",max:3,desc:"+12% movement speed",fn:()=>{le.speed+=.12}}],mt={},wa=s=>60+45*(s-1);function mn(s){mt[s.id]=(mt[s.id]||0)+1,s.fn()}const bc=2,gn="aetherfall2-save",es="aetherfall2-save-backup",yr="aetherfall2-best",ir=(s,l,u,_)=>typeof s=="number"&&Number.isFinite(s)?Ze(s,l,u):_,Tr=(s,l,u,_)=>Math.floor(ir(s,l,u,_)),ba=(s,l)=>typeof s=="boolean"?s:l;function Aa(){const s=!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);return{volume:1,music:1,look:1,shake:s?0:1,flash:!s,invertY:!1,rumble:!0,ao:!mi.phone}}function To(s){const l=Aa(),u=s&&typeof s=="object"?s:{};return{volume:ir(u.volume,0,1,l.volume),music:ir(u.music,0,1,l.music),look:ir(u.look,.25,3,l.look),shake:ir(u.shake,0,1,l.shake),flash:ba(u.flash,l.flash),invertY:ba(u.invertY,l.invertY),rumble:ba(u.rumble,l.rumble),ao:ba(u.ao,l.ao)}}const ts=s=>Array.isArray(s)?[...new Set(s)].filter(l=>Number.isInteger(l)&&l>=0&&l<ce):[];function Ra(s){if(!s||typeof s!="object")return null;const l=ts(s.taken),u={taken:l,cleared:ts(s.cleared).filter(R=>!l.includes(R)),owned:{},level:Tr(s.level,1,999,1),xp:0,pendingPicks:Tr(s.pendingPicks,0,99,0),hp:ir(s.hp,1,1e3,100),score:Tr(s.score,0,1e9,0),kills:Tr(s.kills,0,1e7,0),time:ir(s.time,0,1e7,0)};u.xp=ir(s.xp,0,wa(u.level)-.01,0);const _=s.owned&&typeof s.owned=="object"?s.owned:{};for(const R of ct){const F=Tr(_[R.id],0,R.max,0);F>0&&(u.owned[R.id]=F)}return u}function is(s){if(!s)return null;try{const l=JSON.parse(s);return!l||typeof l!="object"||!Number.isInteger(l.version)||l.version<2?null:{best:Tr(l.best,0,1e9,0),settings:To(l.settings),run:Ra(l.run)}}catch{return null}}function vn(s){try{return localStorage.getItem(s)}catch{return null}}const _i=(()=>{const s=vn(gn);let l=is(s),u="";!l&&s!==null&&(l=is(vn(es)),u=l?"The save was damaged, so the backup copy was loaded.":"The save was damaged and could not be read. Starting fresh."),l=l||{best:0,settings:Aa(),run:null};const _=parseFloat(vn(yr));return Number.isFinite(_)&&_>l.best&&(l.best=Tr(_,0,1e9,0)),{...l,note:u}})(),Et=_i.settings;function rs(){const s=JSON.stringify({version:bc,best:_i.best,settings:Et,run:_i.run});try{const l=localStorage.getItem(gn);return l!==s&&is(l)&&localStorage.setItem(es,l),localStorage.setItem(gn,s),localStorage.setItem(yr,String(_i.best)),!0}catch{return!1}}function _n(){_i.run={taken:Nc.filter(s=>s.taken).map(s=>s.i),cleared:Wr.filter(s=>s.state==="cleared"&&!s.shard.taken).map(s=>s.i),owned:{...mt},level:C.level,xp:C.xp,pendingPicks:C.pendingPicks,hp:Math.max(1,C.hp),score:C.score,kills:C.kills,time:C.time},rs()}function Eo(s){for(const l of ct)for(let u=0;u<(s.owned[l.id]||0);u++)mn(l);for(const l of Wr)s.taken.includes(l.i)?(l.state="cleared",ip(l)):s.cleared.includes(l.i)&&(l.state="cleared");C.shards=s.taken.length,C.level=s.level,C.xp=s.xp,C.pendingPicks=s.pendingPicks,C.hp=Math.min(le.hpMax,s.hp),C.score=s.score,C.kills=s.kills,C.time=s.time,C.dashCharges=le.dashMax,C.shards>=ce&&(C.bossT=3.5),_p()}const T=ut.has("legacy"),O=Jt(90210),W=new Pe;W.setLevels(Et.volume,Et.music);const $=ye("c"),j=new h({canvas:$,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:Ke});j.info.autoReset=!1,j.shadowMap.enabled=!0,j.shadowMap.type=d,j.toneMapping=p,j.toneMappingExposure=1.15;let _e=Math.min(window.devicePixelRatio||1,mi.phone?1.25:1.5);j.setPixelRatio(_e);const Ae=62,ue=new g,xe=new m(Ae,1,.1,4e3);ue.fog=new S(new x().setRGB(.6,.62,.68,r),95e-5);const Ve=new e;Ve.setFromSphericalCoords(1,E.degToRad(90-17),E.degToRad(215));const Ge=(s,l)=>{s.fragmentShader=s.fragmentShader.replace("gl_FragColor = vec4( texColor, 1.0 );",`gl_FragColor = vec4( clamp(texColor, vec3(0.0), vec3(${l.toFixed(1)})), 1.0 );`)},ot=new M;ot.scale.setScalar(2e3),Ge(ot.material,3);{let s=ot.material.uniforms;s.rayleigh.value=1.8,s.mieCoefficient.value=.004,s.mieDirectionalG.value=.8,s.sunPosition.value.copy(Ve)}ue.add(ot);let kt,wt,Ct;function Ft(){let s=Ct;Ct=kt.fromScene(wt,0,.1,1e3),ue.environment=Ct.texture,s&&s.dispose()}{kt=new v(j),wt=new g;let s=new M;s.scale.setScalar(1e3),Ge(s.material,12),Object.keys(ot.material.uniforms).forEach(l=>{s.material.uniforms[l].value=ot.material.uniforms[l].value}),wt.add(s),Ft(),ue.environmentIntensity=.6}const Ue=new b(new x().setRGB(1,.78,.58,r),3.2);Ue.castShadow=!0,Ue.shadow.mapSize.set(mi.phone?2048:4096,mi.phone?2048:4096);const $t=70;Object.assign(Ue.shadow.camera,{left:-$t,right:$t,top:$t,bottom:-$t,near:1,far:400}),Ue.shadow.bias=-4e-4,Ue.shadow.normalBias=.06,ue.add(Ue,Ue.target),ue.add(new U(new x().setRGB(.55,.7,.95,r),new x().setRGB(.35,.28,.2,r),.35));const dr=new A({transparent:!0,depthWrite:!1,side:D,fog:!1,uniforms:{uTime:{value:0},uSun:{value:Ve.clone()}},vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 vD; uniform float uTime; uniform vec3 uSun;
float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<6;i++){ s+=a*n(p); p=p*2.05+vec2(7.3,1.7); a*=.5; } return s; }
void main(){
if(vD.y<0.01) discard;
vec2 p = vD.xz/(vD.y+0.12)*1.3 + vec2(uTime*0.008, uTime*0.004);
float d = fbm(p) ;
float cov = smoothstep(0.50,0.78,d);
float fade = smoothstep(0.01,0.16,vD.y);
float sd = max(dot(normalize(vD),normalize(uSun)),0.);
vec3 lit = mix(vec3(0.62,0.62,0.7), vec3(1.0,0.74,0.5), pow(sd,3.)*0.9+0.2);
vec3 shade = vec3(0.34,0.32,0.4);
float edge = fbm(p*1.6+3.)*0.6;
vec3 col = mix(lit, shade, clamp((d-0.55)*1.6 - sd*0.5 + edge*0.2, 0., 1.)) * (1.0 + pow(sd,8.)*1.5);
gl_FragColor = vec4(col, cov*fade*0.92);
}`}),pr=new P(new f(1800,32,16),dr);pr.renderOrder=-1,ue.add(pr);const di=be(256),Fi=360,Zi=It*2.2,wi=new w(Zi,Zi,Fi,Fi);wi.rotateX(-Math.PI/2);{let s=wi.attributes.position,l=new Float32Array(s.count*3),u=new x,_=(Fe,Qe,ft)=>new x().setRGB(Fe,Qe,ft,r),R=_(.8,.7,.5),F=_(.42,.36,.27),G=_(.14,.31,.07),k=_(.4,.4,.14),J=_(.4,.37,.34),te=_(.55,.5,.45),de=_(.95,.96,1),ge=_(.18,.2,.22),Le=_(.2,.28,.1);for(let Fe=0;Fe<s.count;Fe++){let Qe=s.getX(Fe),ft=s.getZ(Fe),St=ne(Qe,ft);s.setY(Fe,St)}wi.computeVertexNormals();let Ie=wi.attributes.normal;for(let Fe=0;Fe<s.count;Fe++){let Qe=s.getX(Fe),ft=s.getY(Fe),St=s.getZ(Fe),Pt=1-Ie.getY(Fe),Gt=L(Qe*.03,St*.03),fi=L(Qe*.2,St*.2);u.copy(ge),ft>-6&&u.lerpColors(ge,F,ze(-6,-.2,ft)),u.lerp(R,ze(-.3,.7+Gt*.3,ft));let Ht=ze(1.6+Gt*.8,3.4+Gt*.8,ft),Nt=u.clone();Nt.lerpColors(G,k,Ze(.5+Gt*1.2+fi*.3,0,1)),ft>18&&Nt.lerp(Le,ze(18,30,ft)),u.lerp(Nt,Ht),u.lerp(J,ze(.1,.32,Pt+fi*.05)*ze(.5,2.5,ft)),u.lerp(te,ze(30,42,ft+Gt*5)*.6),u.lerp(de,ze(46,54,ft+Gt*4+fi*2)*(1-ze(.25,.55,Pt)));let yt=.9+fi*.1;l[Fe*3]=u.r*yt,l[Fe*3+1]=u.g*yt,l[Fe*3+2]=u.b*yt}wi.setAttribute("color",new N(l,3));let Oe=wi.attributes.uv;for(let Fe=0;Fe<Oe.count;Fe++)Oe.setXY(Fe,Oe.getX(Fe)*150,Oe.getY(Fe)*150)}const xt=new B({vertexColors:!0,map:di,roughness:.92,metalness:0}),Yt=new P(wi,xt);Yt.receiveShadow=!0,Yt.castShadow=!0,ue.add(Yt);const xi=new Float32Array((Fi+1)*(Fi+1));{let s=wi.attributes.position;for(let l=0;l<s.count;l++)xi[l]=s.getY(l)}function gt(s,l){let u=(s/Zi+.5)*Fi,_=(l/Zi+.5)*Fi;if(u<0||_<0||u>=Fi||_>=Fi)return-10;let R=u|0,F=_|0,G=u-R,k=_-F,J=Fi+1,te=F*J+R;return(xi[te]*(1-G)+xi[te+1]*G)*(1-k)+(xi[te+J]*(1-G)+xi[te+J+1]*G)*k}const pi=H(256),oi=new z(new w(9e3,9e3),{textureWidth:512,textureHeight:512,waterNormals:pi,sunDirection:Ve.clone(),sunColor:16767400,waterColor:537407,distortionScale:2.6,fog:!0,alpha:.93});oi.rotation.x=-Math.PI/2,oi.position.y=-.02,ue.add(oi),oi.material.uniforms.size.value=3;const Ca=me(512),as=new A({transparent:!0,depthWrite:!1,uniforms:{uMask:{value:Ca.tex},uSize:{value:Ca.size},uTime:{value:0}},vertexShader:"varying vec2 vUv; varying vec3 vW; void main(){ vUv=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec2 vUv; varying vec3 vW; uniform sampler2D uMask; uniform float uTime;
float hh(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float nn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y); }
void main(){
float h = texture2D(uMask, vUv).r*6.-3.;
float n = nn(vW.xz*0.35)+0.5*nn(vW.xz*1.3+uTime*0.2);
float wave = sin(uTime*0.7 + h*2.2 + n*3.0)*0.5+0.5;
float front = -0.15 - wave*0.7;
float foam = smoothstep(0.28, 0.0, abs(h-front)) * (0.55+0.45*nn(vW.xz*3.1+uTime*0.3));
float edge = smoothstep(0.12, -0.15, h) * smoothstep(-0.9, -0.05, h) * 0.55;
float a = clamp(foam*0.85 + edge*(0.5+0.5*n), 0., 1.);
float d = distance(vW, cameraPosition); a *= 1.-smoothstep(120.,320.,d);
if (h > 0.4) a = 0.;
gl_FragColor = vec4(vec3(1.0,0.96,0.9)*1.1, a);
}`}),Ac=new P(new w(Ca.size,Ca.size).rotateX(-Math.PI/2),as);Ac.position.y=.06,Ac.renderOrder=2,ue.add(Ac),as.fragmentShader=as.fragmentShader.replace("texture2D(uMask, vUv)","texture2D(uMask, vec2(vUv.x, 1.-vUv.y))"),as.needsUpdate=!0;const Md={value:0};function Sd(s,l,u,_=!1){s.customProgramCacheKey=()=>`wind ${l} ${u} ${_}`,s.onBeforeCompile=R=>{R.uniforms.uWind=Md,R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
uniform float uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
vec3 ip = vec3(instanceMatrix[3][0], 0., instanceMatrix[3][2]);
#else
vec3 ip = vec3(0.);
#endif
float sw = sin(uWind*1.7 + ip.x*0.31 + ip.z*0.27) + 0.5*sin(uWind*3.1 + ip.x*0.9 + ip.z*0.4);
float hh_ = max(position.y,0.)*${u.toFixed(4)};
transformed.x += sw*${l.toFixed(4)}*hh_*hh_; transformed.z += cos(uWind*1.3+ip.z*0.4)*${(l*.6).toFixed(4)}*hh_*hh_;`),_&&(R.fragmentShader=R.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
float nearFade = smoothstep(1.0, 4.4, length(vViewPosition));
if (nearFade < fract(52.9829189*fract(dot(gl_FragCoord.xy, vec2(0.06711056,0.00583715))))) discard;`))}}function ns(s,l,u,_,R){let F=s.attributes.position,G=F.count,k=new Float32Array(G*3),J=new x().setRGB(...l,r),te=new x().setRGB(...u,r),de=new x;for(let ge=0;ge<G;ge++)de.lerpColors(J,te,Ze((F.getY(ge)-_)/(R-_),0,1)),k[ge*3]=de.r,k[ge*3+1]=de.g,k[ge*3+2]=de.b;return s.setAttribute("color",new N(k,3)),s}function Rc(s,l,u,_){let R=s.attributes.position;for(let F=0;F<R.count;F++){let G=R.getX(F),k=R.getY(F),J=R.getZ(F),te=1+l*y(G*u+_,k*u+J*u*.7);R.setXYZ(F,G*te,k*te,J*te)}return s.computeVertexNormals(),s}function wo(s){return s.deleteAttribute("uv"),s}function yd(s,l){return wo(new Y(s,l))}const bo=[],a1={pine:{cell:48,dist:650,occ:!0},oak:{cell:48,dist:600,occ:!0},rock:{cell:64,dist:520,occ:!0},grass:{cell:24,dist:150,occ:!0},flower:{cell:32,dist:100,occ:!0}};function Ao(s,l){let u=s.count,_=a1[l],R=T?1e9:_.cell,F=new Map,G=new V,k=new x,J=new e;for(let te=0;te<u;te++){s.getMatrixAt(te,G),J.setFromMatrixPosition(G);let de=Math.floor(J.x/R)*100003+Math.floor(J.z/R),ge=F.get(de);ge||F.set(de,ge=[]),ge.push(te)}for(let te of F.values()){let de=new K(s.geometry,s.material,te.length);if(de.castShadow=s.castShadow,de.receiveShadow=s.receiveShadow,te.forEach((ge,Le)=>{s.getMatrixAt(ge,G),de.setMatrixAt(Le,G),s.instanceColor&&(s.getColorAt(ge,k),de.setColorAt(Le,k))}),de.instanceMatrix.needsUpdate=!0,de.computeBoundingSphere(),de.matrixAutoUpdate=!1,de.updateMatrix(),de.frustumCulled=!0,ue.add(de),!T){let ge=de.boundingSphere;bo.push({im:de,x:ge.center.x,y:ge.center.y,z:ge.center.z,r:ge.radius,cfg:_,shadow:de.castShadow,hidden:!1})}}s.dispose()}const Ro={total:0,shown:0,distCulled:0,occluded:0};let Td=0;function n1(s){Td++;let l=s.x,u=s.y,_=s.z,R=0,F=0,G=0;for(let k=0;k<bo.length;k++){let J=bo[k],te=J.x-l,de=J.z-_,ge=Math.hypot(te,de)-J.r;if(ge>J.cfg.dist){J.im.visible=!1,F++;continue}if(J.cfg.occ&&ge>60){if((k+Td)%4===0||J.occCache===void 0){let Le=J.y+J.r*.5,Ie=!1,Oe=14;for(let Fe=1;Fe<Oe;Fe++){let Qe=Fe/Oe,ft=l+te*Qe,St=_+de*Qe;if(gt(ft,St)>u+(Le-u)*Qe+.4){Ie=!0;break}}J.occCache=Ie}if(J.occCache&&!(J.shadow&&ge<110)){J.im.visible=!1,G++;continue}}J.im.visible=!0,R++}Ro.total=bo.length,Ro.shown=R,Ro.distCulled=F,Ro.occluded=G}const ss=new Map,s1=(s,l)=>(Math.floor(s/12)+100)*1e3+(Math.floor(l/12)+100);function Cc(s,l,u,_=0){let R={x:s,z:l,r:u,top:_},F=s1(s,l);ss.has(F)||ss.set(F,[]),ss.get(F).push(R)}const Ed=new B({vertexColors:!0,roughness:.8,metalness:0});Sd(Ed,.5,1/9,!0);{let s=[];s.push(ns(wo(new Z(.22,.38,3.4,7)).translate(0,1.7,0),[.18,.12,.08],[.28,.2,.12],0,3.4)),[[2,2.5,3.6],[3.5,2,3.2],[5,1.5,2.8],[6.4,1,2.4]].forEach(([G,k,J],te)=>{let de=Rc(wo(new fe(k,J,9,2)).translate(0,G+J/2-.3,0),.12,1.2,te);s.push(ns(de,[.05,.16,.07],[.12,.3,.12],G-.3,G+J))});let l=ee(s),u=[ns(wo(new Z(.28,.5,4.2,7)).translate(0,2.1,0).toNonIndexed(),[.2,.14,.09],[.3,.22,.14],0,4.2)];[[0,5.6,0,2.6],[1.7,4.6,.4,1.9],[-1.6,4.9,-.5,2],[.2,4.4,1.7,1.8],[-.3,6.9,-.4,1.8]].forEach(([G,k,J,te],de)=>{let ge=Rc(yd(te,2).translate(G,k,J),.35,.7,de*3.1);u.push(ns(ge,[.1,.22,.05],[.28,.45,.1],k-te,k+te))});let _=ee(u),R=(G,k,J,te,de,ge,Le)=>{let Ie=new K(G,Ed,k),Oe=new V,Fe=new he,Qe=new e,ft=new e,St=new x,Pt=0,Gt=0;for(;Pt<k&&Gt++<k*60;){let fi=O()*Math.PI*2,Ht=Math.sqrt(O())*It*.92,Nt=Math.cos(fi)*Ht,yt=Math.sin(fi)*Ht,qt=ne(Nt,yt),ci=ae(Nt,yt).y;if(!J(Nt,yt,qt,ci))continue;let Bt=te();Qe.set(Bt,Bt*(.85+O()*.4),Bt),Fe.setFromAxisAngle(new e(0,1,0),O()*6.28),ft.set(Nt,qt-.15,yt),Oe.compose(ft,Fe,Qe),Ie.setMatrixAt(Pt,Oe),Ie.setColorAt(Pt,ge(St)),Cc(Nt,yt,de*Bt),Pt++}Ie.count=Pt,Ie.instanceMatrix.needsUpdate=!0,Ie.instanceColor&&(Ie.instanceColor.needsUpdate=!0),Ie.castShadow=!0,Ie.receiveShadow=!0,Ao(Ie,Le)},F=(G,k)=>L(G*.012+20,k*.012-5);R(l,1300,(G,k,J,te)=>J>4&&J<38&&te>.82&&F(G,k)>-.05,()=>.8+O()*.9,.55,G=>G.setRGB(.85+O()*.3,.9+O()*.2,.85+O()*.2),"pine"),R(_,520,(G,k,J,te)=>J>2.5&&J<22&&te>.86&&F(G+80,k)>0,()=>.8+O()*.7,.7,G=>{let k=O();return k<.18?G.setRGB(1.6,.8,.45):k<.3?G.setRGB(1.5,1.2,.5):G.setRGB(.8+O()*.4,.9+O()*.3,.7+O()*.3)},"oak")}{let s=Rc(yd(1,2),.38,.9,5);ns(s,[.28,.27,.26],[.5,.48,.45],-1,1);let l=new B({vertexColors:!0,roughness:.9,flatShading:!0}),u=360,_=new K(s,l,u),R=new V,F=new he,G=new e,k=new e,J=new re,te=0,de=0;for(;te<u&&de++<2e4;){let ge=O()*6.28,Le=Math.sqrt(O())*It*.95,Ie=Math.cos(ge)*Le,Oe=Math.sin(ge)*Le,Fe=ne(Ie,Oe);if(Fe<-1.2||Fe>52||1-ae(Ie,Oe).y<.05&&O()<.8)continue;let Qe=.5+Math.pow(O(),2.2)*3.4;G.set(Qe*(.8+O()*.6),Qe*(.6+O()*.5),Qe*(.8+O()*.6)),J.set(O()*.4,O()*6.28,O()*.4),F.setFromEuler(J),k.set(Ie,Fe+Qe*.25,Oe),R.compose(k,F,G),_.setMatrixAt(te++,R),Qe>1.4&&Cc(Ie,Oe,Qe*.85,Fe+Qe*.9)}_.count=te,_.castShadow=!0,_.receiveShadow=!0,Ao(_,"rock")}{let s=[],l=[],u=[],_=new x().setRGB(.04,.1,.02,r),R=new x().setRGB(.42,.62,.16,r);for(let Ht=0;Ht<4;Ht++){let Nt=Ht/4*Math.PI*2+O()*.6,yt=.12+O()*.22,qt=Math.cos(Nt)*yt,ci=Math.sin(Nt)*yt,Bt=O()*6.28,wr=.028+O()*.02,hS=.35+O()*.5,Ap=.1+O()*.25,Rp=Math.cos(Bt)*wr,Cp=Math.sin(Bt)*wr,uS=Math.cos(Bt+1.57)*Ap,dS=Math.sin(Bt+1.57)*Ap,pS=[[qt-Rp,0,ci-Cp],[qt+Rp,0,ci+Cp],[qt+uS,hS,ci+dS]];for(let fS of[[0,1,2],[0,2,1]])fS.forEach(Pp=>{s.push(...pS[Pp]),l.push(0,1,0);let lh=Pp===2?1:0;u.push(ke(_.r,R.r,lh),ke(_.g,R.g,lh),ke(_.b,R.b,lh))})}let F=new se;F.setAttribute("position",new Be(s,3)),F.setAttribute("normal",new Be(l,3)),F.setAttribute("color",new Be(u,3));let G=new B({vertexColors:!0,roughness:.75,side:We});Sd(G,.35,1/1.1);let k=mi.phone?4e4:11e4,J=new K(F,G,k),te=new V,de=new he,ge=new e,Le=new e,Ie=new x,Oe=0,Fe=0;for(;Oe<k&&Fe++<k*5;){let Ht=O()*6.28,Nt=Math.sqrt(O())*It*.9,yt=Math.cos(Ht)*Nt,qt=Math.sin(Ht)*Nt,ci=ne(yt,qt);if(ci<1.9||ci>34||ae(yt,qt).y<.8)continue;let Bt=.7+O()*.9;ge.set(Bt,Bt*(.7+O()*.7),Bt),de.setFromAxisAngle(new e(0,1,0),O()*6.28),Le.set(yt,ci-.05,qt),te.compose(Le,de,ge),J.setMatrixAt(Oe,te);let wr=Ze(.5+L(yt*.03,qt*.03)*1.3,0,1);Ie.setRGB(ke(.7,1.5,wr),ke(1.15,1.2,wr),ke(.8,.5,wr)),J.setColorAt(Oe,Ie),Oe++}J.count=Oe,J.receiveShadow=!0,Ao(J,"grass");let Qe=new Y(.07,0),ft=new B({roughness:.6,emissive:1118481}),St=mi.phone?1300:2600,Pt=new K(Qe,ft,St),Gt=0;Fe=0;let fi=[[1,.95,.5],[1,1,1],[.8,.5,1],[1,.55,.65],[.5,.75,1]];for(;Gt<St&&Fe++<St*20;){let Ht=O()*6.28,Nt=Math.sqrt(O())*It*.85,yt=Math.cos(Ht)*Nt,qt=Math.sin(Ht)*Nt,ci=ne(yt,qt);if(ci<2.2||ci>22||ae(yt,qt).y<.85||L(yt*.05+9,qt*.05)<.1)continue;let Bt=.8+O()*1.2;Le.set(yt,ci+.35+O()*.3,qt),ge.set(Bt,Bt,Bt),de.identity(),te.compose(Le,de,ge),Pt.setMatrixAt(Gt,te);let wr=fi[O()*fi.length|0];Ie.setRGB(wr[0],wr[1],wr[2],r),Pt.setColorAt(Gt,Ie),Gt++}Pt.count=Gt,Ao(Pt,"flower")}class o1{constructor(l){this.max=l,this.next=0,this.live=0,this.position=new Float32Array(l*3),this.color=new Float32Array(l*3),this.size=new Float32Array(l),this.alpha=new Float32Array(l),this.velocity=new Float32Array(l*3),this.life=new Float32Array(l),this.maxLife=new Float32Array(l),this.gravity=new Float32Array(l),this.startSize=new Float32Array(l),this.endSize=new Float32Array(l);const u=new se;this.positionAttr=new N(this.position,3),this.colorAttr=new N(this.color,3),this.sizeAttr=new N(this.size,1),this.alphaAttr=new N(this.alpha,1),u.setAttribute("position",this.positionAttr),u.setAttribute("color",this.colorAttr),u.setAttribute("size",this.sizeAttr),u.setAttribute("alpha",this.alphaAttr),this.mat=new A({transparent:!0,depthWrite:!1,blending:oe,uniforms:{uScale:{value:500}},vertexShader:"attribute float size; attribute float alpha; attribute vec3 color; varying vec3 vC; varying float vA; uniform float uScale; void main(){ vC=color; vA=alpha; vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize = size*uScale/max(-mv.z,0.1); gl_Position=projectionMatrix*mv; }",fragmentShader:"varying vec3 vC; varying float vA; void main(){ vec2 d=gl_PointCoord-.5; float r=length(d)*2.; if(r>1.) discard; float f=pow(1.-r,2.0); gl_FragColor=vec4(vC*f*vA, f*vA); }"}),this.points=new Me(u,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=5,ue.add(this.points)}emit(l,u,_,R,F,G,k,J,te,de,ge,Le=0,Ie=0){const Oe=this.next,Fe=Oe*3;this.next=(Oe+1)%this.max,this.position[Fe]=l,this.position[Fe+1]=u,this.position[Fe+2]=_,this.velocity[Fe]=R,this.velocity[Fe+1]=F,this.velocity[Fe+2]=G,this.color[Fe]=k,this.color[Fe+1]=J,this.color[Fe+2]=te,this.colorAttr.needsUpdate=!0,this.startSize[Oe]=de,this.endSize[Oe]=de*Ie,this.life[Oe]=this.maxLife[Oe]=ge,this.gravity[Oe]=Le,this.live=Math.max(this.live,1)}burst(l,u,_,R,F,G,k,J,te,de,ge=6){for(let Le=0;Le<R;Le++){const Ie=Math.random()*6.283,Oe=Math.acos(2*Math.random()-1),Fe=F*(.3+Math.random()*.7);this.emit(l,u,_,Math.sin(Oe)*Math.cos(Ie)*Fe,Math.cos(Oe)*Fe,Math.sin(Oe)*Math.sin(Ie)*Fe,G,k,J,te*(.5+Math.random()),de*(.5+Math.random()*.7),ge,.2)}}update(l){if(this.points.visible=this.live>0,this.live===0)return;let u=0;for(let _=0;_<this.max;_++){if(this.life[_]<=0){this.alpha[_]=0,this.size[_]=0;continue}u++;const R=_*3;this.life[_]-=l;const F=Math.min(1,1-this.life[_]/this.maxLife[_]);this.velocity[R+1]-=this.gravity[_]*l,this.position[R]+=this.velocity[R]*l,this.position[R+1]+=this.velocity[R+1]*l,this.position[R+2]+=this.velocity[R+2]*l,this.alpha[_]=1-F,this.size[_]=ke(this.startSize[_],this.endSize[_],F)}this.live=u,this.positionAttr.needsUpdate=!0,this.sizeAttr.needsUpdate=!0,this.alphaAttr.needsUpdate=!0}}const pt=new o1(5e3),Pc=(()=>{const l=new Float32Array(1500),u=new Float32Array(500);for(let G=0;G<500;G++)l[G*3]=(Math.random()-.5)*80,l[G*3+1]=Math.random()*14,l[G*3+2]=(Math.random()-.5)*80,u[G]=Math.random()*100;const _=new se;_.setAttribute("position",new N(l,3)),_.setAttribute("seed",new N(u,1));const R=new A({transparent:!0,depthWrite:!1,blending:oe,uniforms:{uTime:{value:0},uC:{value:new e},uScale:{value:500}},vertexShader:`attribute float seed; uniform float uTime; uniform vec3 uC; uniform float uScale; varying float vA;
void main(){ vec3 p = position; p.x += sin(uTime*0.3+seed)*3.; p.z += cos(uTime*0.27+seed*1.3)*3.; p.y += sin(uTime*0.5+seed*2.)*1.5;
p = mod(p - uC + 40., 80.) - 40. + uC; p.y = uC.y + mod(position.y + uTime*0.2*(0.5+fract(seed)), 14.) - 2.;
vec4 mv = modelViewMatrix*vec4(p,1.); vA = 0.4+0.6*sin(uTime*2.+seed*5.)*0.5+0.3; gl_PointSize = min(0.09*uScale/max(-mv.z,0.1), 14.); vA *= smoothstep(1.5,5.,-mv.z); gl_Position = projectionMatrix*mv; }`,fragmentShader:"varying float vA; void main(){ vec2 d=gl_PointCoord-.5; float r=length(d)*2.; if(r>1.) discard; float f=pow(1.-r,2.); gl_FragColor=vec4(vec3(1.0,0.85,0.5)*f*vA*2., f*vA); }"}),F=new Me(_,R);return F.frustumCulled=!1,ue.add(F),F})();function ra(s,l=.5,u=.4,_=null,R=1){let F=new B({color:s,metalness:l,roughness:u});return _&&(F.emissive=new x(_),F.emissiveIntensity=R),F}function l1(){let s=new De,l=ra(1845818,.2,.55),u=ra(3884628,.55,.35),_=ra(14254635,.4,.4),R=ra(1185308,.3,.6),F=ra(65504,0,.3,65504,4.5),G=new De;s.add(G);let k=(St,Pt,Gt,fi,Ht,Nt=G)=>{let yt=new P(St,Pt);return yt.position.set(Gt,fi,Ht),yt.castShadow=!0,Nt.add(yt),yt};k(new Xe(.25,.4,6,14),l,0,1.2,0),k(new Xe(.3,.12,4,12),u,0,1.36,.03).scale.set(1.05,1,.8),k(new He(.5,.05,.3),_,0,1.08,.02);let J=k(new f(.06,12,8),F,0,1.38,.24);k(new He(.4,.52,.2),u,0,1.3,-.3),k(new He(.05,.4,.03),F,0,1.3,-.41),k(new f(.15,10,8),u,-.37,1.55,0),k(new f(.15,10,8),u,.37,1.55,0);let te=k(new f(.22,24,18),u,0,1.8,0),de=k(new Xe(.06,.2,4,10),F,0,1.8,.17,G);de.rotation.z=Math.PI/2,de.scale.set(1,1,.8),k(new Z(.04,.04,.3,6),_,.13,2.05,-.12,G).rotation.x=.3;let ge=(St,Pt,Gt,fi)=>{let Ht=new De;Ht.position.set(Gt,fi,0);let Nt=new P(St,Pt);return Nt.position.y=-St.parameters.height/2-.05,Nt.castShadow=!0,Ht.add(Nt),G.add(Ht),Ht},Le=ge(new Xe(.08,.42,4,8),l,-.4,1.52),Ie=ge(new Xe(.08,.42,4,8),l,.4,1.52),Oe=ge(new Xe(.1,.5,4,8),u,-.16,.95),Fe=ge(new Xe(.1,.5,4,8),u,.16,.95);for(const St of[Oe,Fe]){const Pt=new P(new He(.2,.14,.36),R);Pt.position.set(0,-.78,.06),Pt.castShadow=!0;const Gt=new P(new He(.21,.03,.2),_);Gt.position.set(0,-.7,.1),St.add(Pt,Gt)}for(const St of[Le,Ie]){const Pt=new P(new Z(.1,.1,.12,10),_);Pt.position.y=-.42,St.add(Pt)}let Qe=new De;k(new He(.1,.14,.5),R,0,0,0,Qe),k(new He(.04,.04,.34),F,0,.03,.18,Qe),Qe.position.set(0,-.62,.22),Ie.add(Qe);let ft=new Te;return ft.position.set(0,.03,.42),Qe.add(ft),s.userData={body:G,armL:Le,armR:Ie,legL:Oe,legR:Fe,head:te,muzzle:ft,core:J},s}const aa=l1();ue.add(aa);const Lc={sentinel:{hp:5,r:1.5,xp:20,score:100,speed:7,hover:3.4},rusher:{hp:2,r:1.15,xp:10,score:60,speed:15,hover:1.8},sniper:{hp:3,r:1.3,xp:35,score:200,speed:3.2,hover:7},brute:{hp:20,r:2.6,xp:70,score:300,speed:3.8,hover:2.6},boss:{hp:340,r:6.5,xp:0,score:5e3,speed:5,hover:15}},Dc=new Map;function Pa(s,l){return Dc.has(s)||Dc.set(s,l()),Dc.get(s)}function c1(s){let l=new De,u={sentinel:[2760740,16722440],rusher:[2825232,16747024],sniper:[1841200,11550975],brute:[2757652,16719904],boss:[1840672,16722586]}[s],_=ra(u[0],.8,.28),R=ra(u[1],0,.4,u[1],4.5),F=s==="boss"?4.6:s==="brute"?1.9:1,G=new P(Pa(s+" 1",()=>new Y(s==="rusher"?.55:.7,s==="boss"?2:1)),_);G.castShadow=!0,G.scale.setScalar(F),l.add(G),s==="sniper"&&G.scale.set(.7,.7,1.9);let k=new P(Pa(s+" 2",()=>new f(s==="rusher"?.22:.26,16,12)),R);k.position.z=(s==="rusher"?.45:.55)*F,k.scale.setScalar(F*(s==="boss"?1.1:1)),l.add(k);let J=new Te,te=new Te;s!=="rusher"&&s!=="sniper"?(J=new P(Pa(s+" 3",()=>new at(1.05*F,.05*F*(s==="boss"?.6:1),8,48)),R),te=new P(Pa(s+" 4",()=>new at(.88*F,.04*F*(s==="boss"?.6:1),8,48)),R),te.rotation.x=Math.PI/2,l.add(J,te)):s==="sniper"&&(J=new P(Pa(s+" 5",()=>new at(.8,.04,8,32)),R),J.position.z=-.3,l.add(J));let de=s==="rusher"?6:s==="boss"?0:4;for(let Le=0;Le<de;Le++){let Ie=new P(Pa(s+" 6",()=>new fe(.12*F,.6*F,5)),_),Oe=Le/de*Math.PI*2;Ie.position.set(Math.cos(Oe)*.62*F,Math.sin(Oe)*.62*F,-.2*F),Ie.rotation.z=Oe-Math.PI/2,l.add(Ie)}let ge=null;if(s==="boss"){ge=new De;for(let Le=0;Le<6;Le++){let Ie=new P(Pa(s+" 7",()=>new _t(.9,0)),R),Oe=Le/6*Math.PI*2;Ie.position.set(Math.cos(Oe)*7.5,Math.sin(Oe*2)*1.5,Math.sin(Oe)*7.5),ge.add(Ie)}l.add(ge)}return l.userData={core:G,eye:k,r1:J,r2:te,hot:R,sats:ge},l}const Nc=[],Wr=[],os=[],na=new e,wd=new A({transparent:!0,depthWrite:!1,blending:oe,side:qe,fog:!1,uniforms:{uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 vUv; uniform float uTime; void main(){ float a=pow(1.-vUv.y,1.6)*0.5*(0.8+0.2*sin(uTime*3.+vUv.y*20.)); gl_FragColor=vec4(vec3(0.1,0.9,1.0)*a*2.2, a*0.6); }"}),bd=new A({transparent:!0,depthWrite:!1,blending:oe,side:qe,fog:!1,uniforms:{uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 vUv; uniform float uTime; void main(){ float s=0.5+0.5*sin(vUv.y*18.-uTime*5.+vUv.x*6.28*2.); float a=(1.-vUv.y)*0.16*(0.4+0.6*s)*smoothstep(0.,0.06,vUv.y); gl_FragColor=vec4(vec3(0.7,0.95,1.0)*a*1.8, a); }"}),h1="varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vP=position; vN=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }",u1=`varying vec3 vN; varying vec3 vV; varying vec3 vP; uniform float uTime, uAlpha, uHit; uniform vec3 uColor;
void main(){ float f=pow(1.-abs(dot(normalize(vN),normalize(vV))),2.4); float a=atan(vP.z,vP.x); float l1=smoothstep(.93,1.,fract(a*3.8197)); float l2=smoothstep(.93,1.,fract(vP.y*0.28-uTime*.08));
float al=(f*0.9+(l1+l2)*0.25*(0.4+f)+0.03)*uAlpha; gl_FragColor=vec4(uColor*(1.+uHit*2.)*al*2.2, al); }`;function d1(){for(let s=0;s<4e3;s++){const l=O()*6.28,u=100+O()*120,_=Math.cos(l)*u,R=Math.sin(l)*u,F=ne(_,R);if(F>2.6&&F<5&&ae(_,R).y>.93){na.set(_,F,R);return}}}function p1(){const s=[];for(let l=1;s.length<ce&&l<=2e4;l++){const u=O()*6.28,_=Math.sqrt(O())*It*.85,R=Math.cos(u)*_,F=Math.sin(u)*_,G=ne(R,F);if(G<3||ae(R,F).y<.75||Math.hypot(R-na.x,F-na.z)<70)continue;const k=l<6e3?85:55;s.some(J=>Math.hypot(J.x-R,J.z-F)<k)||s.push({x:R,y:G,z:F})}return s}const ls=8,f1=1.2,m1=s=>s/ls*Math.PI*2+.2,Ad=s=>14+s%2*1.5;function g1(s,l,u){const _=new K(u.columnGeo,u.stone,ls),R=new K(u.capGeo,u.stone,ls),F=new K(u.stripGeo,u.rune,ls),G=new V,k=new he,J=new e,te=new e;for(let de=0;de<ls;de++){const ge=m1(de),Le=s.x+Math.cos(ge)*Ad(de),Ie=s.z+Math.sin(ge)*Ad(de),Oe=ne(Le,Ie),Fe=(de*37+l*11)%5===0?.55:1;k.setFromEuler(new re((O()-.5)*.08,-ge,(O()-.5)*.08)),_.setMatrixAt(de,G.compose(te.set(Le,Oe+4*Fe-1.2,Ie),k,J.set(1,Fe,1))),R.setMatrixAt(de,G.compose(te.set(Le,Oe+8*Fe-.9,Ie),k,J.set(1,1,1)));const Qe=new e(0,0,.78).applyQuaternion(k);F.setMatrixAt(de,G.compose(te.set(Le-Qe.x,Oe+3.8*Fe-.6,Ie-Qe.z),k,J.set(1,Fe,1))),Cc(Le,Ie,f1,Oe+8*Fe-.6)}_.castShadow=R.castShadow=!0,_.receiveShadow=R.receiveShadow=!0,ue.add(_,R,F)}function v1(s,l,u){const _=new De;_.position.set(s.x,s.y,s.z);const R=new P(u.gemGeo,new Ii({color:6750207,emissive:58879,emissiveIntensity:4.5,roughness:.05,metalness:.1,clearcoat:1}));R.position.y=1.9,R.castShadow=!0;const F=new P(u.ringGeo,u.ringMat);F.position.y=1.9;const G=F.clone();G.rotation.x=Math.PI/2;const k=new P(u.beamGeo,wd);k.position.y=90;const J=new P(u.plinthGeo,u.stone);J.position.y=-.1,J.castShadow=J.receiveShadow=!0;const te=new P(u.standGeo,u.standMat);te.position.y=.5,te.castShadow=te.receiveShadow=!0,_.add(R,F,G,k,J,te),ue.add(_),g1(s,l,u);const de=new A({transparent:!0,depthWrite:!1,blending:oe,side:qe,fog:!1,uniforms:{uTime:{value:0},uAlpha:{value:1},uHit:{value:0},uColor:{value:new e(1,.15,.08)}},vertexShader:h1,fragmentShader:u1}),ge=new P(u.domeGeo,de);ge.position.copy(_.position),ge.position.y-=.6,ue.add(ge);const Le={grp:_,gem:R,ring:F,ring2:G,beam:k,taken:!1,pos:new e(s.x,s.y,s.z),i:l};Nc.push(Le),Wr.push({i:l,shard:Le,state:"idle",wave:0,waveT:0,dome:ge,domeMat:de,fade:1})}d1();{const s={stone:new B({color:7038815,roughness:.92,metalness:.05}),rune:new zt({color:new x(.3,2.6,3.2)}),ringMat:new zt({color:new x(.3,2.5,3)}),standMat:ra(3816e3,.3,.6),columnGeo:new He(1.5,8,1.5),capGeo:new He(2,.6,2),stripGeo:new He(.14,5.5,.06),gemGeo:new _t(.7,0).scale(.8,1.5,.8),ringGeo:new at(1.1,.04,8,48),beamGeo:new Z(.5,1,180,16,1,!0),plinthGeo:new Z(5.5,6.2,.9,28),standGeo:new Z(1.1,1.5,.5,8),domeGeo:new f(13,40,20,0,Math.PI*2,0,Math.PI/2)};p1().forEach((l,u)=>v1(l,u,s))}const cs=new ai(3203327,0,30,1.5);ue.add(cs);{for(let u=0;os.length<14&&u<6e3;u++){const _=O()*6.28,R=Math.sqrt(O())*It*.8,F=Math.cos(_)*R,G=Math.sin(_)*R,k=ne(F,G),J=ae(F,G).y,te=()=>os.some(de=>Math.hypot(de.x-F,de.z-G)<45)||Nc.some(de=>Math.hypot(de.pos.x-F,de.pos.z-G)<30);k>=4&&k<=48&&J>=.55&&J<=.9&&!te()&&os.push({x:F,z:G,y:k})}const l=new Z(7,7.5,46,24,1,!0);for(const u of os){const _=new P(l,bd);_.position.set(u.x,u.y+46/2,u.z),ue.add(_)}}const C={state:"loading",t:0,time:0,score:0,kills:0,shards:0,level:1,xp:0,pendingPicks:0,sel:0,choices:[],hp:100,lastHit:-10,flash:0,invuln:0,combo:0,comboT:0,kick:0,dashCharges:2,pulseCd:0,yaw:-.9,pitch:.18,shake:0,dip:0,hitstop:0,tod:.1,hitMarker:0,spawnT:6,fireT:0,dashT:0,dashDir:new e,stepAcc:0,deathT:0,boss:null,bossT:-1,nearest:null,nearestDist:0,tipDraft:!1},ie={pos:na.clone(),prev:na.clone(),view:na.clone(),vel:new e,grounded:!0,face:0,anim:0,gliding:!1,jumpHeld:!1,airJumps:1,coyote:0,jumpBuffer:0,dashBuffer:0,pulseBuffer:0};aa.position.copy(ie.pos);const ti=[],fr=[],Co=[],xn=[],bi=new e,Rd=new e,Po=new e,rr=new e,Mn=new e,_1=new e(0,1,0);function Lo(){rr.set(-Math.sin(C.yaw),0,-Math.cos(C.yaw)),Mn.set(Math.cos(C.yaw),0,-Math.sin(C.yaw))}const Uc=()=>C.state==="play"||C.state==="dead"||C.state==="won",Cd=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`,Ic=ye("toast");let Pd=0;function Mi(s,l=""){Ic.textContent=s,Ic.className="show "+l,clearTimeout(Pd),Pd=setTimeout(()=>{Ic.className=""},2600)}function Ld(s,l,u){return Array.from({length:u},()=>{const _=document.createElement("div");return _.className=l,s.appendChild(_),_})}const Oc=Ld(ye("dn"),"dn",28).map(s=>({el:s,pos:new e,t:0}));let Fc=0;function x1(s,l,u){const _=Oc[Fc];Fc=(Fc+1)%Oc.length,_.el.textContent=l,_.el.className=u?"dn crit":"dn",_.pos.set(s.x+(Math.random()-.5)*.8,s.y+.6,s.z+(Math.random()-.5)*.8),_.t=.9}function M1(s){for(const l of Oc)if(!(l.t<=0)){if(l.t-=s,l.pos.y+=s*1.4,bi.copy(l.pos).project(xe),l.t<=0||bi.z>1){l.el.style.opacity=0;continue}l.el.style.opacity=Math.min(1,l.t*2.5),l.el.style.transform=`translate(${(bi.x*.5+.5)*innerWidth}px, ${(-bi.y*.5+.5)*innerHeight}px) translate(-50%,-50%)`}}const Bc=Ld(ye("arcs"),"arc",4).map(s=>({el:s,x:0,z:0,t:0}));let zc=0;function S1(s){const l=Bc[zc];zc=(zc+1)%Bc.length,l.x=s.x,l.z=s.z,l.t=1.1}function y1(s){Lo();for(const l of Bc){if(l.t<=0)continue;l.t-=s;const u=l.x-ie.pos.x,_=l.z-ie.pos.z,R=Math.atan2(u*Mn.x+_*Mn.z,u*rr.x+_*rr.z);l.el.style.opacity=Math.max(0,Math.min(1,l.t*1.6)),l.el.style.transform=`rotate(${R}rad) translateY(-130px)`}}const li={};let Sn=!1;const sa={locked:!1,free:!1},je={on:!1,index:-1,id:"",x:0,z:0,rx:0,ry:0,fire:!1,sprint:!1,jump:!1,held:[],anyHeld:[],menuX:0,menuY:0};function Do(s){je.on!==s&&(je.on=s,document.body.classList.toggle("pad",s))}function No(){if(mi.phone)return;const s=()=>{sa.free=!0};try{const l=$.requestPointerLock();l&&l.catch&&l.catch(s)}catch{s()}}function Uo(){document.pointerLockElement&&document.exitPointerLock()}document.addEventListener("pointerlockerror",()=>{sa.free=!0}),document.addEventListener("pointerlockchange",()=>{sa.locked=document.pointerLockElement===$,sa.locked?(sa.free=!1,C.state!=="play"&&Uo()):C.state==="play"&&Ua()}),$.addEventListener("mousedown",s=>{mi.phone||s.button!==0||C.state!=="play"||(Sn=!0,sa.locked||No())}),$.addEventListener("contextmenu",s=>s.preventDefault()),addEventListener("mouseup",s=>{s.button===0&&(Sn=!1)}),addEventListener("mousemove",s=>{if(mi.phone||(s.isTrusted&&Math.abs(s.movementX)+Math.abs(s.movementY)>3&&Do(!1),C.state!=="play"||!(sa.locked||sa.free)))return;const l=Ze(s.movementX,-300,300),u=Ze(s.movementY,-300,300);Hc(-l*.0022*Et.look,u*.0022*Et.look)}),addEventListener("pointerdown",()=>W.unlock(),!0);const T1=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"]);function E1(){for(const s in li)li[s]=!1;Sn=!1,kc()}addEventListener("keydown",s=>{if(!s.metaKey){if(s.isTrusted&&Do(!1),W.unlock(),C.state!=="play"){UM(s)&&s.preventDefault(),s.repeat||(li[s.code]=!0);return}if(T1.has(s.code)&&s.preventDefault(),!s.repeat)switch(li[s.code]=!0,s.code){case"KeyQ":case"ControlLeft":ie.dashBuffer=yn;break;case"Space":ie.jumpBuffer=yn;break;case"KeyE":ie.pulseBuffer=yn;break;case"KeyG":eh("ao",!Et.ao),Mi("Ambient occlusion "+(Et.ao?"on":"off"));break;case"KeyP":case"Escape":Ua();break}}}),addEventListener("keyup",s=>{if(s.key==="Meta")for(const l in li)li[l]=!1;li[s.code]=!1});function Dd(){E1(),C1(),Ua(),W.suspend()}addEventListener("blur",Dd),addEventListener("focus",()=>{W.ctx&&W.unlock()}),document.addEventListener("visibilitychange",()=>{document.hidden?Dd():W.ctx&&W.unlock()});const w1=[1,2,0,3,4,5,6,7,8,9,10,11];function b1(s){const l=s.mapping!=="standard"&&/054c|sony|dualshock|dualsense|wireless controller/i.test(s.id);return{down:_=>{const R=s.buttons[l?w1[_]??99:_];return!!R&&(R.pressed||R.value>.35)},lookX:s.axes[2]||0,lookY:s.axes[l?5:3]||0}}function Nd(s,l,u=.16){const _=Math.hypot(s,l);if(_<u)return[0,0];const R=Math.pow(Math.min(1,(_-u)/(1-u)),1.5)/_;return[s*R,l*R]}function kc(){je.x=je.z=je.rx=je.ry=0,je.fire=je.sprint=je.jump=!1,je.held.fill(!0),je.anyHeld.fill(!0)}function A1(s){for(const u of s){if(!u||!u.connected)continue;const _=u.buttons.some(R=>R.pressed);_&&!je.anyHeld[u.index]&&u.index!==je.index&&(je.index=u.index,je.id=u.id,je.held=new Array(20).fill(!1)),je.anyHeld[u.index]=_}const l=je.index>=0?s[je.index]:null;return l&&l.connected?l:null}function R1(){if(!navigator.getGamepads)return;if(!document.hasFocus()){kc();return}const s=A1(navigator.getGamepads());if(!s)return;const{down:l,lookX:u,lookY:_}=b1(s),R=Qe=>{const ft=l(Qe),St=ft&&!je.held[Qe];return je.held[Qe]=ft,St},[F,G]=Nd(s.axes[0]||0,s.axes[1]||0),[k,J]=Nd(u,_);(s.buttons.some(Qe=>Qe.pressed)||F||G||k||J)&&Do(!0);const de=R(0),ge=R(1),Le=R(2),Ie=R(3),Oe=R(9),Fe=R(11);if((de||ge||Oe)&&W.unlock(),C.state!=="play"){je.x=je.z=je.rx=je.ry=0,je.fire=je.sprint=je.jump=!1;const Qe=l(15)||s.axes[0]>.6?1:l(14)||s.axes[0]<-.6?-1:0,ft=l(13)||s.axes[1]>.6?1:l(12)||s.axes[1]<-.6?-1:0,St=Qe!==je.menuX?Qe:0,Pt=ft!==je.menuY?ft:0;je.menuX=Qe,je.menuY=ft,IM({x:St,y:Pt,confirm:de,back:ge,options:Oe});return}if(je.menuX=je.menuY=0,Oe){Ua();return}je.x=F,je.z=-G,je.rx=k,je.ry=J,je.fire=l(7)||l(5),je.sprint=l(6)||l(4)||l(10)||mi.phone&&Math.hypot(s.axes[0],s.axes[1])>.94,je.jump=l(0),de&&(ie.jumpBuffer=yn),(ge||Le)&&(ie.dashBuffer=yn),Ie&&(ie.pulseBuffer=yn),Fe&&(eh("rumble",!Et.rumble),Mi("Rumble "+(Et.rumble?"on":"off")),oa(.5,.5,150))}addEventListener("gamepadconnected",()=>mi.phone||Mi("Controller connected. Press any button.")),addEventListener("gamepaddisconnected",s=>{je.anyHeld[s.gamepad.index]=!1,s.gamepad.index===je.index&&(je.index=-1,kc(),Do(!1),C.state==="play"&&(Ua(),Mi("Controller disconnected")))});function Ud(){const s=je.index>=0&&navigator.getGamepads?navigator.getGamepads()[je.index]:null;return s&&s.vibrationActuator&&s.vibrationActuator.playEffect?s.vibrationActuator:null}function oa(s,l,u){const _=je.on&&Et.rumble?Ud():null;_&&_.playEffect("dual-rumble",{startDelay:0,duration:u,weakMagnitude:s,strongMagnitude:l}).catch(()=>{})}function C1(){const s=Ud();s&&s.reset&&s.reset().catch(()=>{})}const yn=.13,Id=()=>(li.KeyD?1:0)-(li.KeyA?1:0)+je.x,Od=()=>(li.KeyW?1:0)-(li.KeyS?1:0)+je.z,Gc=()=>!!(Sn||li.KeyF||je.fire),Fd=()=>!!(li.ShiftLeft||li.ShiftRight||je.sprint),P1=()=>!!(li.Space||je.jump);function Hc(s,l){C.yaw+=s,C.pitch=Ze(C.pitch+(Et.invertY?-l:l),-.6,1.1)}function L1(s){const l=(li.ArrowLeft?1:0)-(li.ArrowRight?1:0),u=(li.ArrowDown?1:0)-(li.ArrowUp?1:0),_=(je.fire?.6:1)*Et.look;Hc((l*2.2-je.rx*3.4*_)*s,(u*1.5+je.ry*2.3*_)*s)}const Bd=new f(.13,8,6),Vc=new zt({color:new x(1.2,5,6)}),D1=new zt({color:new x(6,1.5,.4)}),N1=new zt({color:new x(6,.8,3.2)}),zd=[];function La(s,l,u,_,R,{boss:F=!1,pierce:G=0,chain:k=0,crit:J=!1}={}){const te=zd.pop()||{mesh:new P(Bd,Vc),pos:new e,prev:new e,vel:new e,hit:new Set};te.mesh.material=_?F?N1:D1:Vc,te.mesh.scale.setScalar(_?F?3:2.2:1),te.pos.copy(s),te.prev.copy(s),te.mesh.position.copy(s),te.vel.copy(l).multiplyScalar(u),te.life=_?7:1.6,te.enemy=_,te.damage=R,te.pierce=G,te.chain=k,te.crit=J,te.hit.clear(),te.active=!0,ue.add(te.mesh),fr.push(te)}function Wc(s){s.active&&(s.active=!1,ue.remove(s.mesh),fr.splice(fr.indexOf(s),1),zd.push(s))}function kd(){for(;fr.length;)Wc(fr[fr.length-1])}const Da=new e;function U1(){const s=bi.copy(xe.position),l=xe.getWorldDirection(Po);let u=null,_=.075;for(const R of ti){const F=Rd.copy(R.pos).sub(s);if(F.length()>90)continue;const G=Math.acos(Ze(F.normalize().dot(l),-1,1));G<_&&(_=G,u=R)}if(u){Da.copy(u.pos);return}for(let R=4;R<90;R+=2)if(Da.copy(s).addScaledVector(l,R),Da.y<ne(Da.x,Da.z))return;Da.copy(s).addScaledVector(l,90)}const I1=.13,Tn=new e,En=new e,Gd=new e;function O1(s){if(C.fireT-=s,C.state!=="play"||!Gc()||C.fireT>0)return;C.fireT=Math.max(C.fireT,-s)+I1/le.rate,aa.userData.muzzle.getWorldPosition(Tn),En.copy(Da).sub(Tn).normalize();const l=1+le.multi;C.kick=Math.min(1,C.kick+.12);for(let u=0;u<l;u++){const _=(u-(l-1)/2)*.05;Gd.set(En.x-En.z*_+(Math.random()-.5)*.012,En.y+(Math.random()-.5)*.012,En.z+En.x*_+(Math.random()-.5)*.012).normalize();const R=Math.random()<.12;La(Tn,Gd,75,!1,le.dmg*(R?2:1),{pierce:le.pierce,chain:le.chain,crit:R})}oa(0,.18,40),W.shoot(),pt.burst(Tn.x,Tn.y,Tn.z,4,3,.5,2.2,2.6,.2,.15,0)}function F1(s){for(let l=fr.length-1;l>=0;l--){const u=fr[l];if(!u)continue;const _=u.pos;u.life-=s,u.prev.copy(_),_.addScaledVector(u.vel,s),u.enemy?pt.emit(_.x,_.y,_.z,0,0,0,2.5,.6,.2,.5,.22,0,.1):pt.emit(_.x,_.y,_.z,0,0,0,.6,2.4,3,.28,.22,0,.1);let R=u.life<=0||_.y<gt(_.x,_.z);R||(R=u.enemy?B1(u):z1(u)),R&&u.active&&(u.enemy?pt.burst(_.x,_.y,_.z,10,5,3,.8,.2,.22,.35,5):pt.burst(_.x,_.y,_.z,10,5,.7,2.2,2.6,.22,.35,5),Wc(u))}}function B1(s){return bi.set(ie.pos.x,ie.pos.y+1.1,ie.pos.z),s.pos.distanceToSquared(bi)>=1?!1:(Io(s.damage,Rd.copy(s.pos).sub(s.vel)),!0)}function z1(s){for(let l=ti.length-1;l>=0;l--){const u=ti[l],_=u.r+.15;if(!(s.hit.has(u)||s.pos.distanceToSquared(u.pos)>=_*_))return s.hit.add(u),pt.burst(s.pos.x,s.pos.y,s.pos.z,8,7,.5,2,2.4,.25,.3,4),Xc(u,s.damage,s.crit),s.chain&&s.active&&Hd(u,s,s.damage),s.pierce>0?(s.pierce--,!1):!0}return!1}function Hd(s,l,u){let _=null,R=13;for(const k of ti){if(k===s||k.dead||l.hit.has(k))continue;const J=k.pos.distanceTo(s.pos);J<R&&(R=J,_=k)}if(!_)return;const F=s.pos,G=_.pos;for(let k=0;k<14;k++){const J=k/13;pt.emit(ke(F.x,G.x,J)+(Math.random()-.5)*.6,ke(F.y,G.y,J)+(Math.random()-.5)*.6,ke(F.z,G.z,J)+(Math.random()-.5)*.6,0,0,0,1.2,2.4,3,.35,.25)}l.hit.add(_),Xc(_,u*.6,!1),l.chain>1&&(l.chain--,Hd(_,l,u*.6))}function Io(s,l){C.invuln>0||C.state!=="play"||(oa(.25,.9,220),S1(l),C.hp-=s,C.lastHit=C.time,C.flash=1,C.shake=.5,C.invuln=.25,C.combo=Math.max(0,C.combo-3),W.hurt(),C.hp<=0&&(C.hp=0,C.state="dead",C.deathT=3.2,ye("dead").classList.add("on"),pt.burst(ie.pos.x,ie.pos.y+1.2,ie.pos.z,60,8,.3,1.4,1.6,.4,1.2)))}function k1(s){for(C.xp+=s*le.xpMul;C.xp>=wa(C.level);)C.xp-=wa(C.level),C.level++,C.pendingPicks++,W.levelup(),Mi(`LEVEL ${C.level}`,"good")}function Xc(s,l,u){s.dead||s.intro>0||(s.hp-=l,s.flash=.12,C.hitMarker=.15,W.hit(C.combo),x1(s.pos,Math.round(l*10),u),s.hp<=0&&jc(s,!0))}const Vd=()=>Math.min(5,1+Math.floor(C.combo/4));function jc(s,l){if(s.dead)return;const u=Lc[s.type],{x:_,y:R,z:F}=s.pos,G=s.type==="boss"||s.type==="brute";G?(pt.burst(_,R,F,220,24,3.5,1.2,.3,.9,1.4,5),pt.burst(_,R,F,80,14,3,3,3,1.6,.5,2)):(pt.burst(_,R,F,70,14,3.5,1.2,.3,.45,.9,5),pt.burst(_,R,F,25,7,3,3,3,.7,.5,2)),W.explode(G),Yc(s),C.shake=Math.max(C.shake,G?.9:.15),l&&(C.kills++,C.combo++,C.comboT=4.2,C.score+=u.score*Vd(),k1(u.xp),oa(.6,.3,160),G&&(C.hitstop=.07*Et.shake),le.siphon&&(C.hp=Math.min(le.hpMax,C.hp+le.siphon)),s.type==="boss"?iM():(Math.random()<.18||C.hp<50&&Math.random()<.45)&&hM(_,F))}function G1(){if(C.state!=="play"||C.pulseCd>0)return!1;C.pulseCd=le.pulseCd;const s=le.pulseR,l=ie.pos;for(let u=0;u<140;u++){const _=u/140*Math.PI*2;pt.emit(l.x,l.y+.6,l.z,Math.cos(_)*s*1.7,.3,Math.sin(_)*s*1.7,.4,1.8,2.6,.7,.5,0,.3)}pt.burst(l.x,l.y+1,l.z,40,8,1,2.5,3,.6,.6,0),C.shake=.5,oa(.8,.8,260),W.boom();for(let u=fr.length-1;u>=0;u--){const _=fr[u];_.enemy&&_.pos.distanceTo(l)<s&&(pt.burst(_.pos.x,_.pos.y,_.pos.z,6,4,.5,2,2.5,.2,.3,0),Wc(_))}for(const u of ti.slice()){const _=u.pos.distanceTo(l);if(!(u.dead||_>s+u.r)){if(u.type!=="boss"){const R=bi.copy(u.pos).sub(l).setY(.2).normalize();u.vel.addScaledVector(R,22*(1-_/(s*1.2)))}Xc(u,(u.type==="boss"?8:4)*le.dmg,!1)}}return!0}function H1(){if(C.state!=="play"||C.dashCharges<1)return!1;const s=Id(),l=Od();return Lo(),!s&&!l?C.dashDir.copy(rr):C.dashDir.set(0,0,0).addScaledVector(rr,l).addScaledVector(Mn,s).normalize(),C.dashCharges-=1,C.dashT=.2,C.invuln=Math.max(C.invuln,.35),C.kick=.4,W.dash(),!0}const Oo={sentinel:[],rusher:[],sniper:[],brute:[],boss:[]};function Wd(s){const l=Oo[s].pop()||c1(s);return s==="sniper"&&!l.userData.laser&&(l.userData.laser=new P(V1,new zt({color:new x(5,.4,3),transparent:!0,opacity:.85,depthWrite:!1,blending:oe}))),l.scale.setScalar(1),l}const V1=new Z(1,1,1,6,1,!0),Xd=110;function hs(s,l,u,_=-1,R=null){const F=Lc[s],G=Wd(s),k=Math.max(gt(l,u),0);G.position.set(l,k+(R??F.hover+4),u),ue.add(G);const J=s==="boss"?1:1+Math.floor(C.shards/3)*.25,te=Math.ceil(F.hp*J),de={type:s,m:G,tag:_,hp:te,maxHp:te,r:F.r,hover:F.hover,pos:G.position.clone(),prev:G.position.clone(),vel:new e,wantX:0,wantZ:0,wantY:0,t:Math.random()*10,shootT:1.2+Math.random()*2,strafe:Math.random()<.5?1:-1,turning:!1,flash:0,warned:!1,aiming:!1,aimT:0,aimCooldown:2+Math.random()*2,aimDir:new e,laser:G.userData.laser||null,dead:!1,intro:s==="boss"?3.5:0,phase:1,volleyT:2,summonT:8,spiralT:5,strikeT:6,spiralLeft:0,spiralShotT:0,angle:0};return de.laser&&(de.laser.visible=!1,ue.add(de.laser)),ti.push(de),pt.burst(de.pos.x,de.pos.y,de.pos.z,30,6,2.5,.8,2.5,.5,.6,0),de}function Yc(s){s.dead||(s.dead=!0,ti.splice(ti.indexOf(s),1),s.laser&&ue.remove(s.laser),ue.remove(s.m),Oo[s.type].push(s.m))}function qc(s){for(let l=ti.length-1;l>=0;l--)s(ti[l])&&Yc(ti[l])}const Na=(s,l=1)=>s.set(ie.pos.x,ie.pos.y+l,ie.pos.z);function jd(s,l){l&&!s.turning&&(s.strafe*=-1),s.turning=l}function us(s,l,u,_,R){s.wantX=l*_-u*R,s.wantZ=u*_+l*R}function W1(s,l,u,_,R,F){if(u>=110||!F){s.wantX=Math.sin(s.t*.3)*.5,s.wantZ=Math.cos(s.t*.37)*.5;return}const G=14+Math.sin(s.t*.3)*3;us(s,_,R,Ze((u-G)*.35,-1,1),s.strafe*.8),jd(s,Math.sin(s.t*.5)>.9),s.shootT-=l,s.shootT<=0&&u<60&&(s.shootT=1.6+Math.random()*1.8-Math.min(C.shards*.08,.7),Na(Po).addScaledVector(ie.vel,.25).sub(s.pos).normalize(),La(s.pos,Po,17,!0,12),W.enemyShot())}function X1(s,l,u,_,R,F){F&&(us(s,u,_,1,Math.sin(s.t*5)*.5),s.wantY=Math.max(R+1.5,ie.pos.y+1.1),l<12?(s.m.scale.setScalar(1+Math.sin(s.t*28)*.12),Math.random()<.4&&pt.emit(s.pos.x,s.pos.y,s.pos.z,0,0,0,3,.6,.1,.5,.3),s.warned||(s.warned=!0,W.rushWarn())):s.m.scale.setScalar(1),l<3.4&&Math.abs(s.pos.y-(ie.pos.y+1))<3&&j1(s))}function j1(s){const l=s.pos;pt.burst(l.x,l.y,l.z,80,12,3.5,1.4,.2,.6,.7,3),pt.burst(l.x,l.y,l.z,20,5,3,3,2,1,.4,0),W.explode(!1),C.shake=Math.max(C.shake,.3),Na(bi).distanceTo(l)<5.2&&Io(22,l),jc(s,!1)}const Y1=1.5,Yd=.4;function q1(s,l,u,_,R,F){const G=s.laser;if(!F){G.visible=!1;return}if(us(s,_,R,Ze((u-38)*.2,-1,1),s.strafe*.4),jd(s,Math.sin(s.t*.2)>.95),!s.aiming){G.visible=!1,s.aimCooldown-=l,s.aimCooldown<=0&&u<80&&(s.aiming=!0,s.aimT=Y1,W.charge());return}s.aimT-=l;const k=s.aimT>Yd;k&&Na(s.aimDir,1.1).sub(s.pos).normalize();const J=k?.04:.1+(Yd-s.aimT)*.4;if(G.visible=!0,G.position.copy(s.pos).addScaledVector(s.aimDir,Xd/2),G.quaternion.setFromUnitVectors(_1,s.aimDir),G.scale.set(J,Xd,J),G.material.opacity=k?Et.flash?.35+.3*Math.sin(s.t*40):.5:1,s.aimT>0)return;const te=Na(bi,1.1).sub(s.pos),de=te.dot(s.aimDir),ge=te.addScaledVector(s.aimDir,-de).length();de>0&&ge<1.15&&Io(28,s.pos),pt.burst(s.pos.x,s.pos.y,s.pos.z,20,10,3,.6,3,.4,.3,0),W.zap(),s.aiming=!1,s.aimCooldown=3.2+Math.random()*2,G.visible=!1}function K1(s,l,u,_,R,F){if(!(!F||u>=100)&&(us(s,_,R,Ze((u-20)*.3,-1,1),0),s.shootT-=l,s.shootT<=0&&u<50)){s.shootT=3+Math.random();const G=Na(Po).sub(s.pos).normalize();for(let k=-2;k<=2;k++)La(s.pos,qd(G,k*.17),14,!0,10);W.enemyShot()}}const Z1=new e;function qd(s,l){const u=Math.cos(l),_=Math.sin(l);return Z1.set(s.x*u-s.z*_,s.y,s.x*_+s.z*u)}function J1(s){const l=C.state==="play";for(let u=ti.length-1;u>=0;u--){const _=ti[u];if(!_)continue;const R=_.pos;_.prev.copy(R),_.t+=s;const F=ie.pos.x-R.x,G=ie.pos.z-R.z,k=Math.hypot(F,G)||1,J=F/k,te=G/k,de=Math.max(gt(R.x,R.z),0);switch(_.wantX=_.wantZ=0,_.wantY=de+_.hover+Math.sin(_.t*2)*.5,_.type){case"sentinel":W1(_,s,k,J,te,l);break;case"rusher":X1(_,k,J,te,de,l);break;case"sniper":q1(_,s,k,J,te,l);break;case"brute":K1(_,s,k,J,te,l);break;case"boss":aM(_,s,k,J,te,de,l);break}if(_.dead)continue;const ge=Lc[_.type].speed*(1+C.shards*.025),Le=_.vel;Le.x+=(_.wantX*ge-Le.x)*Math.min(1,s*2),Le.z+=(_.wantZ*ge-Le.z)*Math.min(1,s*2),Le.y+=(_.wantY-R.y)*s*3,Le.y*=Math.pow(.92,s*60),R.addScaledVector(Le,s),_.tag<0&&_.type!=="boss"&&k>230&&Yc(_)}}function $1(s,l){for(const u of ti){const _=u.m,R=_.userData;_.position.lerpVectors(u.prev,u.pos,l),_.lookAt(bi.set(ie.view.x,ie.view.y+1,ie.view.z)),R.r1.rotation.z+=s*2,R.r2.rotation.y+=s*3.2,R.core.rotation.y+=s,R.sats&&(R.sats.rotation.y+=s*(1+u.phase*.6)),u.flash=Math.max(0,u.flash-s);const F=u.flash*20*(Et.flash?1:.35);R.core.material.emissive.setRGB(F,F,F)}for(const u of fr)u.mesh.position.lerpVectors(u.prev,u.pos,l)}const Q1=7.6,eM=new Rt(7.5,40).rotateX(-Math.PI/2),Kd=[];function tM(){const s=ie.pos.x-Math.sin(C.yaw)*60,l=ie.pos.z-Math.cos(C.yaw)*60;qc(u=>u.tag>=0),C.boss=hs("boss",s,l,-2,22),ye("boss").classList.add("on"),Mi("THE WARDEN AWAKENS","warn"),W.bossRoar(),C.shake=1}function iM(){for(C.boss=null,ye("boss").classList.remove("on"),C.score+=5e3;ti.length;)jc(ti[ti.length-1],!1);kd(),Jd(),GM()}function rM(s){const l=s.hp/s.maxHp;return l>.66?1:l>.33?2:3}const ds=new e;function aM(s,l,u,_,R,F,G){const k=rM(s);if(k!==s.phase&&(s.phase=k,Mi(k===2?"THE WARDEN IS ANGRY":"THE WARDEN IS ENRAGED","warn"),W.bossRoar(),C.shake=1,C.hitstop=.07*Et.shake,pt.burst(s.pos.x,s.pos.y,s.pos.z,120,20,3,.5,2,1.2,1,0)),s.wantY=F+15+Math.sin(s.t)*1.5,s.intro>0){s.intro-=l;return}us(s,_,R,Ze((u-38)*.15,-1,1),.6),G&&(nM(s,l,k),sM(s,l,k),k>=2&&oM(s,l),k===3&&(s.strikeT-=l,s.strikeT<=0&&(s.strikeT=4.2,lM(ie.pos.x,ie.pos.z))))}function nM(s,l,u){if(s.volleyT-=l*(u===3?1.4:u===2?1.15:1),s.volleyT>0)return;s.volleyT=3.2,s.angle+=.3;const _=u===3?20:14;for(let R=0;R<_;R++){const F=s.angle+R/_*Math.PI*2;La(s.pos,ds.set(Math.cos(F),-.05,Math.sin(F)),13,!0,10,{boss:!0})}Na(ds).sub(s.pos).normalize();for(let R=-1;R<=1;R++)La(s.pos,qd(ds,R*.12),22,!0,14,{boss:!0});W.enemyShot()}function sM(s,l,u){if(s.summonT-=l,!(s.summonT>0)){s.summonT=u===3?10:15;for(let _=0;_<(u===3?4:3);_++){const R=Math.random()*6.28;hs("rusher",s.pos.x+Math.cos(R)*12,s.pos.z+Math.sin(R)*12,-2,8)}u===3&&hs("sentinel",s.pos.x+15,s.pos.z,-2,8),Mi("Warden summons drones","warn")}}function oM(s,l){if(s.spiralT-=l,s.spiralT<=0&&(s.spiralLeft=3,s.spiralT=8),!(s.spiralLeft<=0)&&(s.spiralLeft-=l,s.spiralShotT-=l,s.spiralShotT<=0)){s.spiralShotT=.11,s.angle+=.5;const u=Math.cos(s.angle),_=Math.sin(s.angle);La(s.pos,ds.set(u,-.1,_),15,!0,8,{boss:!0}),La(s.pos,ds.set(-u,-.1,-_),15,!0,8,{boss:!0})}}function lM(s,l){const u=Kd.pop()||new P(eM,new zt({color:new x(4,.3,.3),transparent:!0,opacity:.5,depthWrite:!1,blending:oe}));u.position.set(s,gt(s,l)+.25,l),ue.add(u),xn.push({mesh:u,t:1.6}),W.charge()}function Zd(s){const[l]=xn.splice(s,1);ue.remove(l.mesh),Kd.push(l.mesh)}function Jd(){for(;xn.length;)Zd(xn.length-1)}function cM(s){for(let l=xn.length-1;l>=0;l--){const u=xn[l],{x:_,z:R}=u.mesh.position;if(u.t-=s,u.mesh.material.opacity=Et.flash?.25+.25*Math.sin(u.t*22):.45-u.t*.2,u.t>0)continue;const F=gt(_,R);pt.burst(_,F+1,R,140,18,3.5,1,.3,1,.9,6),W.boom(),C.shake=Math.max(C.shake,.6),Math.hypot(ie.pos.x-_,ie.pos.z-R)<Q1&&ie.pos.y<F+3.5&&Io(35,u.mesh.position),Zd(l)}}const $d=new Y(.28,1),Qd=new B({color:6750088,emissive:2293606,emissiveIntensity:3,roughness:.2}),Kc=[];function hM(s,l){const u=Kc.pop()||new P($d,Qd);u.position.set(s,Math.max(gt(s,l),0)+.9,l),ue.add(u),Co.push({mesh:u,t:0})}function ep(s){const[l]=Co.splice(s,1);ue.remove(l.mesh),Kc.push(l.mesh)}function uM(s){const l=C.state==="play";for(let u=Co.length-1;u>=0;u--){const _=Co[u],R=_.mesh.position;_.t+=s,R.y+=Math.sin(_.t*3)*.18*s,_.mesh.rotation.y+=s*2,pt.emit(R.x,R.y,R.z,(Math.random()-.5)*.4,.5,(Math.random()-.5)*.4,.3,1.5,.6,.2,.7);const F=R.distanceTo(ie.pos);F<6&&l&&R.lerp(Na(bi),s*6),F<2.2&&l?(C.hp=Math.min(le.hpMax,C.hp+25),W.heal(),Mi("+25 health","good"),ep(u)):_.t>40&&ep(u)}}const Zc=3;function dM(s,l){const u=[],_=(R,F)=>{for(let G=0;G<F;G++)u.push(R)};return l===1?_("sentinel",3+Math.floor(s/3)):l===2?(_("sentinel",2),_("rusher",3+Math.floor(s/2))):(_("sentinel",2),_("rusher",2),_("sniper",s>=6?2:s>=2?1:0),_("brute",s>=8?2:s>=4?1:0)),u}function tp(s){s.wave++;const l=dM(s.i,s.wave),u=s.shard.pos;l.forEach((_,R)=>{const F=R/l.length*Math.PI*2+Math.random()*.6,G=24+Math.random()*10;hs(_,u.x+Math.cos(F)*G,u.z+Math.sin(F)*G,s.i)}),Mi(`SANCTUM DEFENSE  ·  WAVE ${s.wave} / ${Zc}`,"warn"),W.sanctum(),s.domeMat.uniforms.uHit.value=1}function pM(s){const l=s.shard.pos;s.state="cleared",C.hp=Math.min(le.hpMax,C.hp+le.hpMax*.4),C.pendingPicks++,C.score+=300,Mi("SANCTUM CLEARED  ·  collect the shard","good"),W.pickup(7),oa(.5,.5,300),pt.burst(l.x,l.y+2,l.z,100,10,.4,2,2.6,.5,1.2,0),_n()}function ip(s){s.shard.taken=!0,ue.remove(s.shard.grp,s.dome),s.shard.gem.material.dispose(),s.domeMat.dispose()}function fM(s){const l=s.shard.pos;ip(s),C.shards++,C.score+=500,W.pickup(C.shards-1),oa(.5,.7,350),pt.burst(l.x,l.y+1.9,l.z,140,12,.4,2,2.6,.45,1.5,1),pt.burst(l.x,l.y+1.9,l.z,40,5,3,3,3,.8,.8,0);const u=C.shards>=ce;Mi(u?"ALL SHARDS RECOVERED":`Aether Shard ${C.shards} / ${ce}`,"good"),u&&(C.bossT=3.5),_n()}function Jc(s){let l=0;for(const u of ti)u.tag===s&&l++;return l}function mM(s,l,u){s.state==="idle"?u<30&&!C.boss&&(s.state="active",s.wave=0,s.waveT=0,tp(s)):s.state==="active"?u>85?(qc(_=>_.tag===s.i),s.state="idle",Mi("Sanctum lost. Return to restart it.","warn")):Jc(s.i)>0?s.waveT=1.5:(s.waveT-=l,s.waveT<=0&&(s.wave>=Zc?pM(s):(s.waveT=2.5,tp(s)))):u<3.2&&Math.abs(ie.pos.y-s.shard.pos.y)<5&&fM(s)}function gM(s,l,u){const _=s.shard,R=s.domeMat.uniforms,F=s.state==="cleared";if(_.gem.rotation.y+=l*1.2,_.gem.position.y=1.9+Math.sin(C.t*1.6+_.i)*.2,_.gem.material.emissiveIntensity=F?4.5:1.2,_.ring.rotation.z+=l*.8,_.ring2.rotation.y+=l*1.1,s.fade+=((F?0:1)-s.fade)*Math.min(1,l*2),s.dome.visible=s.fade>.02,R.uTime.value=C.t,R.uHit.value=Math.max(0,R.uHit.value-l*2),R.uAlpha.value=s.fade*(s.state==="active"?1:.6),F&&R.uColor.value.set(.1,.9,1),u<70&&Math.random()<.4){const G=_.pos.x+(Math.random()-.5)*2.4,k=_.pos.z+(Math.random()-.5)*2.4;F?pt.emit(G,_.pos.y+.3,k,0,1.6+Math.random(),0,.3,1.6,2,.16,1.8):pt.emit(G,_.pos.y+.3,k,0,1.6+Math.random(),0,2,.3,.2,.16,1.8)}}function vM(s){C.nearest=null,C.nearestDist=1e9;for(const l of Wr){if(l.shard.taken)continue;const u=Math.hypot(l.shard.pos.x-ie.pos.x,l.shard.pos.z-ie.pos.z);u<C.nearestDist&&(C.nearestDist=u,C.nearest=l.shard),gM(l,s,u),C.state==="play"&&mM(l,s,u)}C.nearest?(cs.position.copy(C.nearest.pos),cs.position.y+=2.2,cs.intensity=60*ze(80,10,C.nearestDist),W.setHum(C.nearest.pos,!0)):(cs.intensity=0,W.setHum(ie.pos,!1)),C.bossT>0&&C.state==="play"&&(C.bossT-=s,C.bossT<=0&&tM())}function _M(s){let l=!1;for(const u of os){const _=Math.hypot(ie.pos.x-u.x,ie.pos.z-u.z);if(_<90&&Math.random()<.5){const R=Math.random()*6.283,F=Math.random()*6.5;pt.emit(u.x+Math.cos(R)*F,u.y+.5,u.z+Math.sin(R)*F,0,9+Math.random()*4,0,.7,1.4,1.8,.35,3.5,0,.1)}if(C.state==="play"&&_<7&&!ie.grounded&&ie.pos.y<u.y+46){l=!0;const R=ie.gliding||ie.jumpHeld?40:28;ie.vel.y=Math.min(ie.vel.y+R*s,ie.jumpHeld?10:8)}}l&&!C.tipDraft&&(C.tipDraft=!0,Mi("Updraft! Hold jump to ride it.","good"))}function xM(){if(!(C.boss||C.bossT>0||Wr.some(s=>s.state==="active"))&&!(Jc(-1)>=2+Math.floor(C.shards/3)))for(let s=0;s<12;s++){const l=Math.random()*6.28,u=55+Math.random()*40,_=ie.pos.x+Math.cos(l)*u,R=ie.pos.z+Math.sin(l)*u;if(gt(_,R)<.8)continue;const F=Math.random();hs(F<.55?"sentinel":F<.9||C.shards<4?"rusher":"sniper",_,R);return}}const MM=6.5,SM=11,rp=26,yM=26,TM=.1,ap=-2.4,EM=It*.97,wM=1.15;function np(s){return s<.1?"water":s<1.6?"sand":s>34?"rock":"grass"}function bM(s){ie.jumpBuffer>0&&(ie.jumpBuffer=AM()?0:ie.jumpBuffer-s),ie.dashBuffer>0&&(ie.dashBuffer=H1()?0:ie.dashBuffer-s),ie.pulseBuffer>0&&(ie.pulseBuffer=G1()?0:ie.pulseBuffer-s)}function AM(){const{x:s,y:l,z:u}=ie.pos;return ie.grounded||ie.coyote>0?(ie.vel.y=9,ie.grounded=!1,ie.coyote=0,ie.airJumps=le.jumps,W.jump(),pt.burst(s,l+.1,u,10,3,.9,.8,.6,.4,.5,2),!0):ie.airJumps>0?(ie.airJumps--,ie.vel.y=8,W.jump(),pt.burst(s,l+.2,u,25,4,.4,1.4,1.6,.35,.6,0),!0):!1}function sp(s,l){const u=ie.pos.x+s,_=ie.pos.z+l;if(ie.grounded){const F=ne(u,_),G=F-ie.pos.y,k=Math.abs(s+l);if(k>1e-5&&G>.05&&G/k>wM)return;const J=ie.pos.y<ap&&Math.hypot(u,_)<Math.hypot(ie.pos.x,ie.pos.z);if(F<ap&&G<=0&&!J)return}const R=Math.hypot(u,_);R>EM&&R>Math.hypot(ie.pos.x,ie.pos.z)||(ie.pos.x=u,ie.pos.z=_)}function RM(){const s=Math.floor(ie.pos.x/12),l=Math.floor(ie.pos.z/12);for(let u=-1;u<=1;u++)for(let _=-1;_<=1;_++){const R=ss.get((s+u+100)*1e3+(l+_+100));if(R)for(const F of R){const G=ie.pos.x-F.x,k=ie.pos.z-F.z,J=Math.hypot(G,k),te=F.r+.35;J<te&&J>1e-4&&(ie.pos.x=F.x+G/J*te,ie.pos.z=F.z+k/J*te)}}}function CM(s){const{pos:l,vel:u}=ie;if(Lo(),bM(s),C.state!=="play")return;const _=Id(),R=Od(),F=Fd();if(C.dashT>0){C.dashT-=s,u.x=C.dashDir.x*rp,u.z=C.dashDir.z*rp;for(let J=0;J<3;J++)pt.emit(l.x+(Math.random()-.5)*.4,l.y+.4+Math.random()*1.2,l.z+(Math.random()-.5)*.4,0,0,0,.3,1.2,1.5,.35,.4,0,.1)}else{const J=ie.grounded&&ne(l.x,l.z)<-.15,te=(F?SM:MM)*(J?.55:1)*le.speed,de=bi.set(0,0,0).addScaledVector(rr,R).addScaledVector(Mn,_);de.lengthSq()>0&&de.normalize().multiplyScalar(Math.min(1,Math.hypot(_,R))*te);const ge=(ie.grounded?14:5)*s*3;u.x+=Ze(de.x-u.x,-ge,ge),u.z+=Ze(de.z-u.z,-ge,ge)}ie.jumpHeld=P1(),u.y-=yM*s,ie.gliding=!1,!ie.grounded&&ie.jumpHeld&&u.y<-2.5&&ie.airJumps<1&&(u.y=Math.max(u.y,-2.6+.6*le.glide),ie.gliding=!0);for(let J=0;J<2;J++)sp(u.x*s/2,0),sp(0,u.z*s/2);RM(),l.y+=u.y*s;const G=ne(l.x,l.z);PM(G,s);const k=Math.hypot(u.x,u.z);return LM(s,k,G,F),k}function PM(s,l){const{pos:u,vel:_}=ie;if(u.y<=s){!ie.grounded&&_.y<-9&&(pt.burst(u.x,s+.1,u.z,14,3,.9,.8,.6,.45,.6,2),W.surface=np(s),W.step(),C.dip=Math.min(.45,-_.y*.018),oa(.15,Math.min(.5,-_.y*.02),90)),u.y=s,_.y=0,ie.grounded=!0,ie.coyote=TM,ie.airJumps=le.jumps;return}u.y>s+.12&&(ie.grounded=!1),ie.grounded||(ie.coyote-=l)}function LM(s,l,u,_){const{pos:R,vel:F}=ie;let G=ie.face;Gc()?G=Math.atan2(rr.x,rr.z):l>.6&&(G=Math.atan2(F.x,F.z));const k=G-ie.face;ie.face+=Math.atan2(Math.sin(k),Math.cos(k))*Math.min(1,s*14),ie.anim+=l*s*.95,C.stepAcc+=l*s,!(!ie.grounded||C.stepAcc<=(_?3.3:2.4))&&(C.stepAcc=0,W.surface=np(u),W.step(),u<-.05?pt.burst(R.x,.1,R.z,8,2.5,.8,1,1.1,.25,.6,5):u<1.6&&pt.burst(R.x,u+.1,R.z,4,1.2,.5,.45,.35,.3,.5,0))}function DM(s){const l=aa.userData,u=Math.min(s/7,1),_=Math.sin(ie.anim*5.5)*u*.9,R=Gc();aa.position.copy(ie.pos),aa.rotation.y=ie.face,l.legL.rotation.x=ie.grounded||ie.gliding?_:.6,l.legR.rotation.x=ie.grounded||ie.gliding?-_:-.3,l.armL.rotation.x=-_*.8,l.armR.rotation.x=R?-Math.PI/2-(C.pitch-.18)*.9:_*.8,l.armR.rotation.z=R?-.08:0,l.body.position.y=ie.grounded?Math.abs(Math.sin(ie.anim*5.5))*.05*u:0,l.body.rotation.x=ie.gliding||C.dashT>0?.5:Math.min(s/14,.25),l.core.material.emissiveIntensity=5+Math.sin(C.t*4)*1.5}function NM(){ye("dead").classList.remove("on"),C.hp=le.hpMax,C.state="play",C.score=Math.max(0,C.score-200),C.invuln=2,C.combo=0,C.dashT=0,C.spawnT=8,ie.pos.copy(na),ie.prev.copy(na),ie.vel.set(0,0,0),ie.grounded=!0,rh=!1,qc(()=>!0),kd(),Jd();for(const s of Wr)s.state==="active"&&(s.state="idle");C.boss&&(C.boss=null,ye("boss").classList.remove("on"),C.bossT=4),Mi("Respawned. -200 score"),_n(),document.hasFocus()||Ua()}const Ai={title:ye("title"),pause:ye("pause"),settings:ye("settings"),win:ye("win"),cards:ye("cards")},op=s=>s.classList.contains("on");function Fo(s){s.classList.add("on"),cp(s,0)}function lp(s){s.classList.remove("on"),document.activeElement&&document.activeElement!==document.body&&document.activeElement.blur()}function ps(){return[Ai.settings,Ai.pause,Ai.title,Ai.win].find(op)||null}const $c=s=>[...s.querySelectorAll("button, input")].filter(l=>l.offsetParent!==null);function cp(s,l){const u=$c(s);u.length&&u[(l+u.length)%u.length].focus({preventScroll:!1})}function fs(s){const l=ps();if(l){const u=$c(l).indexOf(document.activeElement);cp(l,u<0?0:u+s)}}function hp(){const s=ps();if(!s)return;const l=$c(s),u=l.includes(document.activeElement)?document.activeElement:l[0];u&&u.type!=="range"&&u.click()}function Qc(s){const l=document.activeElement;l&&l.type==="range"?(s>0?l.stepUp():l.stepDown(),l.dispatchEvent(new Event("input"))):fs(s)}function up(){op(Ai.settings)?mp():C.state==="paused"&&pp()}function UM(s){if(C.state==="levelup")return kM(s);if(!ps())return!1;switch(s.code){case"ArrowUp":case"KeyW":return fs(-1),!0;case"ArrowDown":case"KeyS":return fs(1),!0;case"ArrowLeft":case"KeyA":return Qc(-1),!0;case"ArrowRight":case"KeyD":return Qc(1),!0;case"Tab":return fs(s.shiftKey?-1:1),!0;case"Enter":case"NumpadEnter":case"Space":return s.repeat||hp(),!0;case"Escape":case"KeyP":return s.repeat||up(),!0}return!1}function IM({x:s,y:l,confirm:u,back:_,options:R}){if(C.state==="levelup"){s&&ms(C.sel+s),u&&Bo(C.sel);return}ps()&&(l&&fs(l),s&&Qc(s),u?hp():(_||R)&&up())}function dp(s){C.state==="title"&&(lp(Ai.title),ye("hud").classList.add("on"),C.state="play",C.time=0,s&&Eo(s),W.unlock(),je.on||No(),setTimeout(()=>Mi(s?`Welcome back. ${C.shards} / ${ce} shards.`:"Find the Aether Shards. Each sanctum is guarded."),600))}function Ua(){C.state==="play"&&(C.state="paused",Uo(),Sn=!1,Fo(Ai.pause))}function pp(){C.state==="paused"&&(lp(Ai.pause),C.state="play",W.unlock(),je.on||No())}function fp(){location.reload()}ye("play").addEventListener("click",()=>dp(null)),ye("continue").addEventListener("click",()=>dp(_i.run)),ye("resume").addEventListener("click",pp),ye("quit").addEventListener("click",fp),ye("again").addEventListener("click",fp);function OM(){C.state="title";const s=_i.run,l=!!s&&(s.taken.length>0||s.cleared.length>0||Object.keys(s.owned).length>0);ye("continue").hidden=!l,l&&(ye("continue").textContent=`Continue ${s.taken.length} / ${ce}`),ye("saveNote").textContent=[_i.best?`Best score ${_i.best.toLocaleString()}`:"",_i.note].filter(Boolean).join("  ·  "),Fo(Ai.title)}function eh(s,l){Et[s]=l,(s==="volume"||s==="music")&&W.setLevels(Et.volume,Et.music),rs()}function FM(){for(const s of Ai.settings.querySelectorAll("input")){const l=Et[s.name];s.type==="checkbox"?s.checked=l:s.value=Math.round(l*100)}Fo(Ai.settings)}function mp(){Ai.settings.classList.remove("on");const s=ps();s&&s.querySelector(".openSettings").focus()}for(const s of document.querySelectorAll(".openSettings"))s.addEventListener("click",FM);ye("settingsBack").addEventListener("click",mp);for(const s of Ai.settings.querySelectorAll("input"))s.addEventListener("input",()=>{eh(s.name,s.type==="checkbox"?s.checked:s.valueAsNumber/100)});const BM=350;let gp=0;function zM(){const s=ct.filter(u=>(mt[u.id]||0)<u.max),l=[];for(;l.length<3&&s.length;)l.push(s.splice(Math.random()*s.length|0,1)[0]);return l}function vp(){if(C.choices=zM(),!C.choices.length){C.pendingPicks=0;return}C.state="levelup",Sn=!1,gp=performance.now(),ye("lvTitle").textContent=C.level>1?`LEVEL ${C.level}`:"CHOOSE AN UPGRADE",ye("cardList").replaceChildren(...C.choices.map((s,l)=>{const u=document.createElement("div");return u.className="card",u.innerHTML=`<div class="ic">${s.icon}</div><b>${s.name}</b><i>${(mt[s.id]||0)+1} / ${s.max}</i><p>${s.desc}</p><kbd>${l+1}</kbd>`,u.addEventListener("click",()=>Bo(l)),u.addEventListener("mouseenter",()=>ms(l)),u})),Ai.cards.classList.add("on"),ms(0),Uo()}function ms(s){const l=C.choices.length;C.sel=(s+l)%l,[...ye("cardList").children].forEach((u,_)=>u.classList.toggle("sel",_===C.sel))}function Bo(s){const l=C.choices[s];!l||C.state!=="levelup"||performance.now()-gp<BM||(mn(l),C.pendingPicks--,W.pickup(4),Mi(l.name,"good"),_p(),C.pendingPicks>0&&vp(),C.pendingPicks<=0&&(C.state="play",Ai.cards.classList.remove("on"),je.on||No()),_n())}function kM(s){if(s.repeat)return!0;const l=/^(?:Digit|Numpad)([123])$/.exec(s.code);if(l)return Bo(l[1]-1),!0;switch(s.code){case"ArrowLeft":case"KeyA":return ms(C.sel-1),!0;case"ArrowRight":case"KeyD":return ms(C.sel+1),!0;case"Enter":case"NumpadEnter":case"Space":case"KeyE":return Bo(C.sel),!0;case"Tab":return!0}return!1}function _p(){ye("owned").replaceChildren(...ct.filter(s=>mt[s.id]).map(s=>{const l=document.createElement("span"),u=mt[s.id];return l.title=s.name,l.textContent=s.icon+(u>1?u:""),l}))}function GM(){C.state="won",W.win();const s=Math.max(0,Math.floor(8e3-C.time*6));C.score+=s,_i.best=Math.max(_i.best,C.score),_i.run=null,rs();const l=ct.filter(u=>mt[u.id]).map(u=>`${u.icon} ${u.name} ${mt[u.id]}`).join(" · ")||"none";ye("winStats").innerHTML=`Time <b>${Cd(C.time)}</b> &nbsp;·&nbsp; Kills <b>${C.kills}</b> &nbsp;·&nbsp; Level <b>${C.level}</b> &nbsp;·&nbsp; Score <b>${C.score.toLocaleString()}</b><br><small>Best ${_i.best.toLocaleString()} (incl. ${s.toLocaleString()} speed bonus)<br>Build: ${l}</small>`,setTimeout(()=>{Fo(Ai.win),Uo()},2600)}const Ia=new jt(4,4,{type:ni,samples:mi.phone?2:4,depthBuffer:!0});Ia.depthTexture=new qi(4,4),Ia.depthTexture.type=Vt;const la=new si(j);la.addPass(new Di(Ia.texture));const Xr=new Oi({uniforms:{tDiffuse:{value:null},tDepth:{value:null},cameraNear:{value:.1},cameraFar:{value:4e3},uTan:{value:new Zt(1,1)},uRes:{value:new Zt(1,1)},uSun:{value:new Zt(.5,.5)},uSunOn:{value:0},uAO:{value:1},uShaft:{value:.1}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`#include <packing>
varying vec2 vUv; uniform sampler2D tDiffuse, tDepth; uniform float cameraNear, cameraFar, uAO, uShaft, uSunOn; uniform vec2 uTan, uRes, uSun;
float lz(vec2 uv){ return -perspectiveDepthToViewZ(texture2D(tDepth, uv).x, cameraNear, cameraFar); }
vec3 vp(vec2 uv, float z){ return vec3((uv*2.-1.)*uTan*z, -z); }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(0.06711056,0.00583715)))); }
void main(){
vec4 col = texture2D(tDiffuse, vUv); col.rgb = clamp(col.rgb, vec3(0.), vec3(60.)); float mx_ = max(col.r, max(col.g, col.b)); if (mx_ > 2.5) col.rgb *= (2.5 + log(mx_ - 1.5)) / mx_;
float d0 = texture2D(tDepth, vUv).x; float z = lz(vUv);
if (d0 < 0.99999 && uAO > 0.5) {
vec3 P = vp(vUv, z);
vec3 N = normalize(cross(dFdx(P), dFdy(P)));
float radius = 1.4; float rs = radius/(z*uTan.y*2.)*1.0; float asp = uRes.x/uRes.y;
float occ = 0.; float ang = ign(gl_FragCoord.xy)*6.2831; float N_ = 14.;
for (int i=0;i<14;i++){
float fi = (float(i)+0.5)/N_; float a = ang + float(i)*2.399963;
vec2 suv = vUv + vec2(cos(a)/asp, sin(a)) * fi * rs;
float sz = lz(suv); vec3 S = vp(suv, sz); vec3 v = S-P; float dist = length(v);
occ += max(dot(N, v/dist) - 0.25, 0.) * (1. - smoothstep(radius*0.6, radius*2.2, dist));
}
float ao = 1. - clamp(occ/N_*1.9, 0., 0.75);
ao = mix(ao, 1., smoothstep(30., 110., z));
ao = mix(ao, 1., smoothstep(1.2, 2.4, max(col.r, max(col.g, col.b))));
col.rgb *= mix(1., ao, 0.85);
}
if (uSunOn > 0.0 && uShaft > 0.0) {
vec2 dir = uSun - vUv; float len = length(dir*vec2(uRes.x/uRes.y,1.)); vec2 st = dir/20.*0.95; vec2 p = vUv + st*ign(gl_FragCoord.xy+7.); float w = 1.; float acc = 0.;
for (int i=0;i<20;i++){ p += st; float dd = texture2D(tDepth, clamp(p, 0.001, 0.999)).x; acc += (dd >= 0.99999 ? 1. : 0.)*w; w *= 0.94; }
acc /= 12.; float fall = pow(clamp(1.-len*0.9,0.,1.),2.2);
col.rgb += vec3(1.0,0.72,0.42)*acc*fall*uShaft*uSunOn;
}
gl_FragColor = col;
}`});Xr.uniforms.tDepth.value=Ia.depthTexture,la.addPass(Xr);const HM=new X(new Zt(512,512),.4,.55,3.2);la.addPass(HM),la.addPass(new Ki);const zo=new Oi({uniforms:{tDiffuse:{value:null},uTime:{value:0},uHurt:{value:0},uRes:{value:new Zt(1,1)}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 vUv; uniform sampler2D tDiffuse; uniform float uTime, uHurt; uniform vec2 uRes;
float hs(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
void main(){
vec2 c = vUv-.5; float r2 = dot(c,c); vec2 off = c*r2*0.005;
vec3 col = vec3(texture2D(tDiffuse, vUv+off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv-off).b);
float l = dot(col, vec3(.2126,.7152,.0722)); col = mix(vec3(l), col, 1.1);
col = (col-.5)*1.05+.5; col = mix(col, col*vec3(1.04,1.0,0.94), 0.5);
col *= 1.-r2*0.95;
col = mix(col, vec3(.85,.04,.04), uHurt*smoothstep(.04,.45,r2)*.75);
col += (hs(vUv*uRes+uTime)-.5)*.022;
gl_FragColor = vec4(max(col,0.), 1.);
}`});la.addPass(zo);let Oa=!0,xp=window.devicePixelRatio||1,wn=1;addEventListener("resize",()=>{Oa=!0});function Mp(){const s=window.devicePixelRatio||1;if(s!==xp&&(xp=s,_e=Math.min(s,mi.phone?1.25:1.5),Oa=!0),!Oa||innerWidth<2||innerHeight<2)return;Oa=!1,j.setPixelRatio(_e),j.setSize(innerWidth,innerHeight,!1),la.setPixelRatio(_e),la.setSize(innerWidth,innerHeight);const l=Math.max(1,Math.floor(innerWidth*_e));wn=Math.max(1,Math.floor(innerHeight*_e)),Ia.setSize(l,wn),xe.aspect=innerWidth/innerHeight,Xr.uniforms.uRes.value.set(l,wn),Xr.uniforms.cameraNear.value=xe.near,Xr.uniforms.cameraFar.value=xe.far,zo.uniforms.uRes.value.set(l,wn),Sp(Ae)}function Sp(s){xe.fov=s,xe.updateProjectionMatrix();const l=Math.tan(E.degToRad(s/2));Xr.uniforms.uTan.value.set(l*xe.aspect,l),pt.mat.uniforms.uScale.value=wn/(2*l),Pc.material.uniforms.uScale.value=wn/(2*l)}const ko={dayFog:new x().setRGB(.66,.68,.72,r),duskFog:new x().setRGB(.5,.3,.3,r),daySun:new x().setRGB(1,.86,.68,r),duskSun:new x().setRGB(1,.5,.25,r)};let th=0,yp=-1;function VM(s){const l=C.boss||C.bossT>0?1:Ze(.06+C.shards*.085,0,.92);C.tod+=(l-C.tod)*Math.min(1,s*.35);const u=C.tod;Ve.setFromSphericalCoords(1,E.degToRad(90-ke(23,8,Math.pow(u,.8))),E.degToRad(ke(215,245,u))),ot.material.uniforms.sunPosition.value.copy(Ve),dr.uniforms.uSun.value.copy(Ve),oi.material.uniforms.sunDirection.value.copy(Ve),Ue.color.lerpColors(ko.daySun,ko.duskSun,ze(.15,1,u)),Ue.intensity=ke(4,2.8,u),ue.fog.color.lerpColors(ko.dayFog,ko.duskFog,u),ue.fog.density=ke(9e-4,.0013,u),j.toneMappingExposure=ke(1.1,1.6,u),th-=s,th<=0&&Math.abs(u-yp)>.004&&(th=5,yp=u,Ft())}const ih=new e,gs=new e,Er=new e;let rh=!1;function WM(s,l){let u=1;for(let J=1;J<=8;J++){const te=J/8,de=ke(s.x,l.x,te),ge=ke(s.z,l.z,te);if(ke(s.y,l.y,te)<ne(de,ge)+.45){u=(J-1)/8;break}}const _=l.x-s.x,R=l.z-s.z,F=_*_+R*R;if(F<1e-6)return u;const G=Math.floor(s.x/12),k=Math.floor(s.z/12);for(let J=-1;J<=1;J++)for(let te=-1;te<=1;te++){const de=ss.get((G+J+100)*1e3+(k+te+100));if(de)for(const ge of de){if(!ge.top)continue;const Le=s.x-ge.x,Ie=s.z-ge.z,Oe=ge.r+.25,Fe=Le*Le+Ie*Ie-Oe*Oe,Qe=Le*_+Ie*R,ft=Qe*Qe-F*Fe;if(Fe<=0||Qe>=0||ft<=0)continue;const St=(-Qe-Math.sqrt(ft))/F;St<u&&ke(s.y,l.y,St)<ge.top&&(u=Math.max(0,St))}}return u}function XM(s){Lo();const l=ie.view,u=Fd()&&C.state==="play",_=5.2+(u?.6:0),R=Math.cos(C.pitch),F=Math.sin(C.pitch);gs.set(l.x,l.y+1.55-C.dip*Et.shake,l.z).addScaledVector(Mn,.55),Er.set(-rr.x*R,F,-rr.z*R).multiplyScalar(_).add(gs),Er.lerpVectors(gs,Er,WM(gs,Er)),Er.y=Math.max(Er.y,ne(Er.x,Er.z)+.5),rh?ih.lerp(Er,1-Math.exp(-s*18)):(ih.copy(Er),rh=!0),xe.position.copy(ih);const G=C.shake*Et.shake*.25;G>0&&(xe.position.x+=(Math.random()-.5)*G,xe.position.y+=(Math.random()-.5)*G,xe.position.z+=(Math.random()-.5)*G),xe.lookAt(bi.set(rr.x*R,-F,rr.z*R).multiplyScalar(30).add(gs));const k=u&&Math.hypot(ie.vel.x,ie.vel.z)>8;Sp(Ae+(C.kick*3.5+(C.dashT>0?8:0)+(k?3:0))*Et.shake),xe.updateMatrixWorld()}function jM(){const s=$t*2/Ue.shadow.mapSize.x,l=Math.round(ie.view.x/s)*s,u=Math.round(ie.view.z/s)*s;Ue.target.position.set(l,ie.view.y,u),Ue.position.set(l+Ve.x*200,ie.view.y+Ve.y*200,u+Ve.z*200),Ue.target.updateMatrixWorld(),pr.position.copy(xe.position),ot.position.copy(xe.position),Pc.material.uniforms.uC.value.copy(xe.position),oi.position.x=Math.round(xe.position.x/30)*30,oi.position.z=Math.round(xe.position.z/30)*30}function YM(s){Md.value=C.t,dr.uniforms.uTime.value=C.t,as.uniforms.uTime.value=C.t,wd.uniforms.uTime.value=C.t,bd.uniforms.uTime.value=C.t,Pc.material.uniforms.uTime.value=C.t,oi.material.uniforms.time.value+=s*.5}function qM(){const s=bi.copy(Ve).multiplyScalar(1e3).add(xe.position).project(xe),l=s.z<1?1:0;Xr.uniforms.uSun.value.set(s.x*.5+.5,s.y*.5+.5),Xr.uniforms.uSunOn.value=l*(1-ze(1.2,2.2,Math.max(Math.abs(s.x),Math.abs(s.y)))),Xr.uniforms.uAO.value=Et.ao?1:0;const u=C.hp<30?.25+(Et.flash?Math.sin(C.t*6)*.1:0):0;zo.uniforms.uTime.value=C.t%100,zo.uniforms.uHurt.value=C.flash*(Et.flash?.9:.35)+u+(C.state==="dead"?.7:0)}const KM=new e;function ZM(){const s=C.state==="play"?Math.hypot(ie.vel.x,ie.vel.z):0;let l=0;for(const u of ti)u.pos.distanceTo(ie.pos)<45&&l++;W.update(Ze(s/11,0,1)*.5+Ze((ie.pos.y-5)/40,0,1)*.7,ze(10,-2,gt(ie.pos.x,ie.pos.z))*.5+ze(220,280,Math.hypot(ie.pos.x,ie.pos.z))*.7,Ze(l/4+(C.boss?.6:0),0,1)),W.setListener(xe.position,xe.getWorldDirection(KM))}function Tp(){aa.visible=C.state!=="dead"&&xe.position.distanceTo(ie.view)>1,j.info.reset(),j.setRenderTarget(Ia),j.clear(),j.render(ue,xe),j.setRenderTarget(null),la.render()}const Ni={};for(const s of["shards","score","time","hpFill","hpTxt","xpFill","lvl","pips","pulseFill","pulseBtn","hit","obj","combo","comboText","comboBar","bossFill","marker","markerDist"])Ni[s]=ye(s);const ah=new Map;function Ji(s,l){return ah.get(s)===l?!1:(ah.set(s,l),!0)}function vs(s,l){Ji(s,l)&&(Ni[s].textContent=l)}function _s(s,l,u="width"){const _=Math.round(Ze(l,0,1)*1e3)/10;Ji(s,_)&&(Ni[s].style[u]=_+"%")}function JM(){if(C.boss)return"Defeat the Warden";if(C.bossT>0)return"Something is coming…";if(C.shards>=ce)return"Warden defeated";for(const s of Wr)if(s.state==="active"){const l=Jc(s.i);return`Sanctum defense · wave ${s.wave} / ${Zc} · ${l} hostile${l===1?"":"s"}`}for(const s of Wr)if(s.state==="cleared"&&!s.shard.taken)return"Collect the shard";return`Find shard ${C.shards+1} · ${Math.round(C.nearest?C.nearestDist:0)} m`}function $M(){Ji("dashMax",le.dashMax)&&(Ni.pips.replaceChildren(...Array.from({length:le.dashMax},()=>document.createElement("i"))),ah.delete("dash"));const s=Math.round(C.dashCharges*50)/50;if(Ji("dash",s))for(let l=0;l<le.dashMax;l++){const u=Ze(s-l,0,1),_=Ni.pips.children[l];_.style.setProperty("--f",u),_.classList.toggle("full",u>=1)}}function QM(){const s=C.combo>=2;Ji("comboOn",s)&&Ni.combo.classList.toggle("on",s),s&&(Ji("comboCount",C.combo)&&(Ni.comboText.innerHTML=`<b>x${Vd()}</b> ${C.combo} chain`),_s("comboBar",C.comboT/4.2))}function eS(){const s=!!C.nearest&&!C.boss;if(Ji("markerOn",s)&&(Ni.marker.style.display=s?"block":"none"),!s)return;const l=bi.copy(C.nearest.pos);l.y+=2,l.project(xe);let{x:u,y:_}=l;const R=l.z>1;R&&(u=-u,_=-_);const F=R||Math.abs(u)>.92||Math.abs(_)>.88;if(F){const G=Math.max(Math.abs(u)/.92,Math.abs(_)/.88,1e-4);u/=G,_/=G}Ni.marker.style.transform=`translate(${((u*.5+.5)*innerWidth).toFixed(1)}px, ${((-_*.5+.5)*innerHeight).toFixed(1)}px)`,Ji("markerOff",F)&&Ni.marker.classList.toggle("off",F),vs("markerDist",Math.round(C.nearestDist)+" m")}function tS(){vs("shards",`${C.shards} / ${ce}`),Ji("scoreValue",C.score)&&(Ni.score.textContent=C.score.toLocaleString()),Ji("second",Math.floor(C.time))&&(Ni.time.textContent=Cd(C.time)),_s("hpFill",C.hp/le.hpMax),Ji("hpLow",C.hp<30)&&(Ni.hpFill.style.background=C.hp<30?"linear-gradient(90deg,#ff3b3b,#ff7a3b)":"linear-gradient(90deg,#27e6c0,#7bffd6)"),vs("hpTxt",Math.ceil(C.hp)),_s("xpFill",C.xp/wa(C.level)),vs("lvl",C.level),$M(),_s("pulseFill",1-C.pulseCd/le.pulseCd,"height"),Ji("pulseReady",C.pulseCd<=0)&&Ni.pulseBtn.classList.toggle("ready",C.pulseCd<=0),Ji("hitMarker",C.hitMarker>0)&&(Ni.hit.style.opacity=C.hitMarker>0?1:0),vs("obj",JM()),QM(),C.boss&&_s("bossFill",C.boss.hp/C.boss.maxHp),eS(),aS()}const Bi=340,Ep=1.9,nh=It*2.2,xs=ye("mm"),iS=xs.getContext("2d");xs.width=xs.height=Bi,xs.style.width=xs.style.height=Bi/2+"px";function rS(s,l){if(s<-.2){const u=Ze(-s/8,0,1);l[0]=20-10*u,l[1]=70-30*u,l[2]=100-30*u}else s<1.8?(l[0]=200,l[1]=180,l[2]=130):s<38?(l[0]=60+s,l[1]=110-s*.7,l[2]=50):l[0]=l[1]=l[2]=150+s}const Go=document.createElement("canvas");Go.width=Go.height=Bi;{const s=Go.getContext("2d"),l=s.createImageData(Bi,Bi),u=[0,0,0];for(let _=0;_<Bi;_++)for(let R=0;R<Bi;R++){const F=(R/Bi-.5)*nh,G=(_/Bi-.5)*nh,k=ne(F,G),J=Ze(.8+(k-ne(F-3,G-3))*.12,.45,1.2),te=(_*Bi+R)*4;rS(k,u),l.data[te]=u[0]*J,l.data[te+1]=u[1]*J,l.data[te+2]=u[2]*J,l.data[te+3]=255}s.putImageData(l,0,0)}function aS(){const s=Bi/2,l=Bi/nh,u=iS;u.clearRect(0,0,Bi,Bi),u.save(),u.beginPath(),u.arc(s,s,s-2,0,7),u.clip(),u.translate(s,s),u.rotate(C.yaw),u.scale(Ep,Ep),u.translate(-ie.view.x*l,-ie.view.z*l),u.drawImage(Go,-s,-s);for(const _ of Wr)_.shard.taken||(u.fillStyle=_.state==="cleared"?"#35f0ff":_.state==="active"?"#ffd34a":"#ff5a5a",u.save(),u.translate(_.shard.pos.x*l,_.shard.pos.z*l),u.rotate(Math.PI/4),u.fillRect(-3,-3,6,6),u.restore());for(const _ of ti){const R=_.type==="boss";u.fillStyle=R?"#ff2a9a":"#ff4a2a",u.beginPath(),u.arc(_.pos.x*l,_.pos.z*l,R?6:3,0,7),u.fill()}u.restore(),u.fillStyle="#fff",u.beginPath(),u.moveTo(s,s-9),u.lineTo(s+6,s+7),u.lineTo(s-6,s+7),u.closePath(),u.fill()}const Fa=1/60,nS=.1;let ca=0,sh=0,oh=!1;function sS(s){const l=C.state==="play";ie.prev.copy(ie.pos);let u=0;l?(C.time+=s,C.invuln=Math.max(0,C.invuln-s),C.dashCharges=Math.min(le.dashMax,C.dashCharges+s/1.6),C.pulseCd=Math.max(0,C.pulseCd-s),C.time-C.lastHit>6&&(C.hp=Math.min(le.hpMax,C.hp+s*le.regen)),C.comboT-=s,C.comboT<=0&&(C.combo=0),C.spawnT-=s,C.spawnT<=0&&(xM(),C.spawnT=Math.max(5,11-C.shards*.4)),u=CM(s)||0):C.state==="dead"&&(C.deathT-=s,C.deathT<=0&&NM()),DM(u),U1(),O1(s),F1(s),J1(s),cM(s),uM(s),vM(s),_M(s),C.hitMarker-=s,ie.gliding&&pt.emit(ie.pos.x+(Math.random()-.5)*.6,ie.pos.y+1.2,ie.pos.z-.2,0,-.3,0,.4,1.4,1.6,.25,.5,0,.1),C.state==="play"&&C.pendingPicks>0&&vp()}function wp(s,l){C.t+=s,C.flash=Math.max(0,C.flash-s*2.2),C.shake=Math.max(0,C.shake-s*1.6),C.kick=Math.max(0,C.kick-s*3),C.dip=Math.max(0,C.dip-s*2.2),ie.view.lerpVectors(ie.prev,ie.pos,l),aa.position.copy(ie.view),$1(s,l),YM(s),VM(s),XM(s),M1(s),y1(s),jM(),T||n1(xe.position),pt.update(s),qM(),Uc()&&(ZM(),tS())}function oS(s){if(!Uc())return ca=0,1;if(C.hitstop>0)return C.hitstop-=s,ca/Fa;for(ca+=s;ca>=Fa-1e-9;)if(ca=Math.max(0,ca-Fa),sS(Fa),!Uc())return ca=0,1;return ca/Fa}function bp(s){requestAnimationFrame(bp);const l=(s-sh)/1e3;if(sh=s,oh)return;let u=Ze(l,0,nS);Math.abs(u-Fa)<.0015&&(u=Fa),Mp(),mi.phone&&mi.mode(C.state==="play"?"play":"menu"),R1(),C.state==="play"&&L1(u),wp(u,oS(u)),Tp(),lS(l)}const Ri={time:0,frames:0,ceiling:2,ceilingFor:0};function lS(s){if(C.state!=="play"||s>.5){Ri.time=Ri.frames=0;return}if(Ri.time+=s,Ri.frames++,Ri.time<2.5)return;const l=Ri.frames/Ri.time;Ri.ceilingFor-=Ri.time,Ri.time=Ri.frames=0,Ri.ceilingFor<=0&&(Ri.ceiling=2);const u=Math.min(window.devicePixelRatio||1,Ri.ceiling,mi.phone?1.6:2);l<42&&_e>.7?(_e=Math.max(.7,_e-.15),Ri.ceiling=_e,Ri.ceilingFor=60,Oa=!0):l>58&&_e<u&&(_e=Math.min(u,_e+.1),Oa=!0)}$.addEventListener("webglcontextlost",s=>{s.preventDefault(),oh=!0,Ua(),ye("notice").textContent="The graphics were interrupted. Restoring…",ye("notice").classList.add("on")}),$.addEventListener("webglcontextrestored",()=>{oh=!1,Oa=!0,Ft(),ye("notice").classList.remove("on")});function cS(){const s=[];for(const u of Object.keys(Oo)){const _=Wd(u);Oo[u].push(_),s.push(_),_.userData.laser&&s.push(_.userData.laser)}const l=new P($d,Qd);Kc.push(l),s.push(l,new P(Bd,Vc)),ue.add(...s),j.setRenderTarget(Ia),j.compile(ue,xe),j.setRenderTarget(null),ue.remove(...s)}Mp(),cS(),wp(.016,1),Tp(),mi.phone&&mi.start({look:(s,l)=>{C.state==="play"&&Hc(-s*.0055*Et.look,l*.0045*Et.look)},buttons:[{b:7,t:"FIRE",x:74,y:78,size:96,big:!0,aim:!0},{b:0,t:"JUMP",x:168,y:54,size:70,aim:!0},{b:1,t:"DASH",x:154,y:136,size:62},{b:3,t:"PULSE",x:76,y:170,size:62},{b:9,t:"II",name:"Pause",x:40,y:-36,size:50}]}),ye("loading").classList.remove("on"),OM(),requestAnimationFrame(s=>{sh=s,bp(s)})}setTimeout(()=>{try{r1()}catch{const t=document.getElementById("loading"),i=!!document.createElement("canvas").getContext("webgl2");t.classList.add("on","failed"),t.textContent=i?"The game could not start. Reload the page; if it happens again, close other tabs or restart the browser.":"This game needs 3D graphics (WebGL 2), which this browser has turned off. Turn on hardware acceleration in the browser settings, or try another browser."}},30)})();})();
