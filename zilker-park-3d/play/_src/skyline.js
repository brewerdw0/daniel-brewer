/* Downtown Austin, the Capitol and the campus on the eastern horizon: real footprints, positions and heights, drawn as one mesh.
   The solids come from skyline-data.js (see tools/skyline.py); the window patterns are made up from each building's colours and floor height. */
import * as THREE from "three";
import { mat } from "./common.js";
import { STYLES, SOLIDS } from "./skyline-data.js";
export function makeSkyline() {
  const D = SOLIDS.split(" ").map(Number), pos = [], nor = [], wall = [], glass = [], uv = [], sp = [], ix = []; let i = 0, seed = 0;
  const V = (p, n, s, u, v) => { pos.push(p[0], p[1], p[2]); nor.push(n[0], n[1], n[2]); wall.push(s[0], s[1], s[2]); glass.push(s[3], s[4], s[5]); uv.push(u, v); sp.push(s[6], s[7], s[8], seed % 97); return pos.length / 3 - 1; };
  while (i < D.length) {
    const s = STYLES[D[i]], y = D[i + 1] / 10, y0 = D[i + 2] / 10, y1 = D[i + 3] / 10, n = Math.abs(D[i + 4]), loft = D[i + 4] < 0; i += 5; seed++;
    const A = [], B = []; let x = 0, z = 0;
    for (let k = 0; k < n; k++) { x += D[i++]; z += D[i++]; A.push([x / 10, y + y0 - (y0 ? 0 : 6), z / 10]); }
    for (let k = 0; k < n; k++) B.push(loft ? [A[k][0] + D[i++] / 10, y + D[i++ + 1] / 10, 0] : [A[k][0], y + y1, A[k][2]]);
    if (loft) { i -= 2 * n; for (let k = 0; k < n; k++) { B[k][0] = A[k][0] + D[i++] / 10; B[k][2] = A[k][2] + D[i++] / 10; B[k][1] = y + D[i++] / 10; } }
    let area = 0; for (let k = 0; k < n; k++) { const a = A[k], b = A[(k + 1) % n]; area += a[0] * b[2] - b[0] * a[2]; }
    const sg = area > 0 ? 1 : -1; let run = 0;
    for (let k = 0; k < n; k++) {
      const a = A[k], b = A[(k + 1) % n], c = B[(k + 1) % n], d = B[k], ux = b[0] - a[0], uz = b[2] - a[2], len = Math.hypot(ux, uz); if (len < .05) continue;
      const px = (d[0] + c[0] - a[0] - b[0]) / 2, py = (d[1] + c[1] - a[1] - b[1]) / 2, pz = (d[2] + c[2] - a[2] - b[2]) / 2;
      let nx = -uz * py, ny = uz * px - ux * pz, nz = ux * py; nx *= -sg; ny *= -sg; nz *= -sg; const l = Math.hypot(nx, ny, nz) || 1, N = [nx / l, ny / l, nz / l];
      const off = run, e = V(a, N, s, off, a[1] - y); V(b, N, s, off + len, b[1] - y); V(c, N, s, off + len, c[1] - y); V(d, N, s, off, d[1] - y); run += Math.max(1, Math.round(len / s[7])) * s[7];
      for (const w of [e, e + 1]) uv[2 * w] = w === e ? run - Math.max(1, Math.round(len / s[7])) * s[7] : run; uv[2 * (e + 2)] = run; uv[2 * (e + 3)] = uv[2 * e];
      if (sg > 0) ix.push(e, e + 2, e + 1, e, e + 3, e + 2); else ix.push(e, e + 1, e + 2, e, e + 2, e + 3);
    }
    const cap = THREE.ShapeUtils.triangulateShape(B.map(p => new THREE.Vector2(p[0], p[2])), []), R = [...s]; R[6] = 9; const e = pos.length / 3; B.forEach(p => V(p, [0, 1, 0], R, 0, p[1] - y));
    for (const [a, b, c] of cap) { const p = B[a], q = B[b], r = B[c]; if ((q[0] - p[0]) * (r[2] - p[2]) - (r[0] - p[0]) * (q[2] - p[2]) > 0) ix.push(e + a, e + c, e + b); else ix.push(e + a, e + b, e + c); }
  }
  const g = new THREE.BufferGeometry(), F = (k, a, n) => g.setAttribute(k, new THREE.Float32BufferAttribute(a, n)), U8 = (k, a, n) => g.setAttribute(k, new THREE.BufferAttribute(new Uint8Array(a), n, true));
  F("position", pos, 3); F("normal", nor, 3); F("aT", uv, 2); F("aS", sp, 4); U8("aW", wall, 3); U8("aG", glass, 3); g.setIndex(ix);
  const m = new THREE.Mesh(g, mat({ vs: "attribute vec3 aW,aG;attribute vec2 aT;attribute vec4 aS;varying vec3 vW,vN,vA,vG;varying vec2 vT;varying vec4 vS;void main(){vW=position;vN=normal;vA=aW;vG=aG;vT=aT;vS=aS;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",
    fs: `varying vec3 vW,vN,vA,vG;varying vec2 vT;varying vec4 vS;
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
    vec3 hz=haze(col,vW);gl_FragColor=vec4(mix(col,hz,.33*uHaze),1.);}` })); m.layers.enable(2); m.frustumCulled = false; return m;
}
