/* Real terrain in the browser, no library. Ground: USGS 3DEP elevation. Water: US Census. Buildings: OpenStreetMap.
   <div data-relief data-tex data-tex2 data-water data-height data-lift data-city data-view="u,v,distance,pitch,yaw">
   Heights are packed in a PNG (red = high byte, green = low byte). Labels are [data-u][data-v] elements inside. */
(function () {
  'use strict';
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, small = innerWidth < 700;
  function mul(a, b) { var o = new Float32Array(16), i, j, k; for (i = 0; i < 4; i++) { for (j = 0; j < 4; j++) { for (k = 0; k < 4; k++) { o[j * 4 + i] += a[k * 4 + i] * b[j * 4 + k]; } } } return o; }
  /* Pictures are decoded away from the page thread, and each heavy step waits for the next frame, so scrolling stays smooth while this loads. */
  function load(src) {
    if (!src || !window.createImageBitmap) { return plain(src); }
    return fetch(src).then(function (r) { if (!r.ok) { throw r.status; } return r.blob(); }).then(function (b) { return createImageBitmap(b, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }); }).catch(function () { return plain(src); });
  }
  function frame() { return new Promise(function (ok) { requestAnimationFrame(function () { setTimeout(ok, 0); }); }); }
  function plain(src) { return src ? new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = src; }) : Promise.resolve(null); }
  var HEAD = '#version 300 es\nprecision highp float;\n',
    AIR = 'uniform float day,far,time,mist,near;uniform vec3 sun;' +
      'float rim(vec2 t){if(near>.5)return 1.-smoothstep(.22,.40,length(t-.5));vec2 e=smoothstep(vec2(0.),vec2(.13),t)*smoothstep(vec2(0.),vec2(.13),1.-t);return e.x*e.y;}' +
      'vec3 tri(vec3 a,vec3 m,vec3 b){return day<.5?mix(a,m,day*2.):mix(m,b,day*2.-1.);}' +
      'vec3 hz(){return tri(vec3(.55,.68,.70),vec3(.86,.78,.66),vec3(.80,.50,.34));}' +
      'float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}' +
      'float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}' +
      'float fbm(vec2 p){return ns(p)*.55+ns(p*2.1+7.)*.3+ns(p*4.3+3.)*.15;}' +
      'vec3 sky(vec3 r){float e=max(r.y,0.);vec3 top=tri(vec3(.10,.25,.32),vec3(.30,.47,.58),vec3(.09,.10,.22));vec3 c=mix(hz(),top,smoothstep(0.,.26,e));' +
      'float g=max(dot(r,sun),0.);c+=mix(vec3(.20,.18,.12),vec3(.62,.30,.10),day)*(pow(g,7.)*.55+pow(g,90.)*.8);' +
      'float cl=smoothstep(.42,.78,fbm(r.xz/(e+.07)*.9+vec2(time*.006,0.)));return mix(c,mix(vec3(.86,.9,.9),vec3(.95,.62,.44),day),cl*.5*smoothstep(.015,.12,e));}' +
      'vec3 air(vec3 c,float d,float k,vec3 r){float f=1.-exp(-pow(d/far,2.2)),g=max(dot(r,sun),0.);vec3 a=hz()+mix(vec3(.20,.18,.12),vec3(.62,.30,.10),day)*pow(g,7.)*.55;return mix(a,c,(1.-f)*k);}';
  var P_LAND = ['layout(location=0) in vec3 a;uniform mat4 M;uniform vec3 E;out vec2 t;out vec3 w;void main(){t=a.xz;w=vec3(a.x-.5,a.y,a.z-.5);gl_Position=M*vec4(w,1.);}',
    AIR + 'in vec2 t;in vec3 w;uniform sampler2D A,B,W;uniform vec3 E;uniform float lift,two;out vec4 o;void main(){' +
    'vec3 c=texture(A,t).rgb;if(two>.5)c=mix(c,texture(B,t).rgb,day);vec3 v=w-E;float d=length(v);v/=d;' +
    'if(near>.5)c*=(.86+.28*fbm(t*1400.))*1.08;' +
    'if(near<.5){float k=1.-smoothstep(.10,.55,d),g=clamp((c.g-c.b)*5.,0.,1.);if(k>0.){float a=fbm(t*760.),b=smoothstep(.40,.66,ns(t*2900.));c*=mix(1.,(.70+.62*a)*(1.-.26*b*g),k);}c*=1.1;}' +
    'float wt=texture(W,t).r;if(wt>.02){vec2 q=w.xz*2600.;vec3 n=normalize(vec3(ns(q+time*.6)-.5,5.+d*50.,ns(q.yx-time*.5)-.5));vec3 r=reflect(v,n);vec3 s=sky(vec3(r.x,abs(r.y),r.z));' +
    'float fr=.46+.54*pow(1.-max(-v.y,0.),3.);vec3 wc=mix(mix(vec3(.13,.33,.37),vec3(.20,.19,.26),day),s,fr)+vec3(1.,.86,.62)*pow(max(dot(r,sun),0.),60.)*.8;c=mix(c,wc,smoothstep(.3,.75,wt));}' +
    'float low=1.-smoothstep(0.,lift*.42,w.y);float ms=mist*low*smoothstep(.28,.75,fbm(t*22.+time*.012));c=mix(c,hz()*1.08+.04,ms*.75);' +
    'o=vec4(air(c,d,rim(t),v),1.);}'];
  var P_SKY = ['const vec2 V[3]=vec2[3](vec2(-1.,-1.),vec2(3.,-1.),vec2(-1.,3.));out vec2 n;void main(){n=V[gl_VertexID];gl_Position=vec4(n,.9999,1.);}',
    AIR + 'in vec2 n;uniform vec3 S,U,F;uniform vec4 L;out vec4 o;void main(){o=vec4(sky(normalize(F+S*(n.x-L.z)*L.x+U*(n.y-L.w)*L.y)),1.);}'];
  var P_BOX = ['layout(location=0) in vec3 a;layout(location=1) in vec4 b;uniform mat4 M;out vec3 w;out vec4 n;out vec2 t;void main(){t=a.xz;w=vec3(a.x-.5,a.y,a.z-.5);n=b;gl_Position=M*vec4(w,1.);}',
    AIR + 'in vec3 w;in vec4 n;in vec2 t;uniform sampler2D A;uniform vec3 E;out vec4 o;void main(){float l=max(dot(normalize(n.xyz),sun),0.);vec3 c;' +
    'if(n.y>.5){c=texture(A,t).rgb;c=mix(vec3(dot(c,vec3(.33))),c,.8)*1.05+.05;if(n.w>.5)c=mix(c,vec3(.98,.45,.24),.6);c*=.62+.62*l;}else{l=max(dot(normalize(vec3(n.x,0.,n.z)),normalize(vec3(sun.x,.35,sun.z))),0.);c=(n.w>.5?vec3(.95,.42,.23):vec3(.93,.89,.82))*(.6+.5*l)*(1.-n.y*1.1);}' +
    'float e=rim(t);if(e<.03)discard;o=vec4(air(c,length(w-E),e,normalize(w-E)),1.);}'];
  var P_TREE = ['layout(location=0) in vec3 a;layout(location=1) in vec4 p;layout(location=2) in vec3 c;uniform mat4 M;out vec3 w;out vec3 n;out vec3 k;void main(){float j=fract(p.x*917.3+p.z*511.7);' +
    'w=vec3(p.x-.5,p.y,p.z-.5)+a*vec3(p.w,p.w*(.85+j*.5),p.w);n=normalize(a-vec3(0.,.55,0.));k=c*(.86+j*.3);gl_Position=M*vec4(w,1.);}',
    AIR + 'in vec3 w;in vec3 n;in vec3 k;uniform vec3 E;out vec4 o;void main(){float l=max(dot(normalize(n),sun),0.);vec3 c=k*vec3(1.02,1.12,.86)*(.62+.85*l)*(.62+.6*max(n.y,0.))*(.55+.45*ns(w.xz*1500.)+.45*ns(w.xy*1500.+9.))+vec3(.03,.045,.01);vec2 t=w.xz+.5;' +
    'float e=rim(t);if(e<.03)discard;o=vec4(air(c,length(w-E),e,normalize(w-E)),1.);}'];

  /* Flat roof from a polygon: cut ears off until nothing is left. */
  function ears(p) {
    var n = p.length / 2, ix = [], out = [], i, guard = 0; for (i = 0; i < n; i++) { ix.push(i); }
    function cr(a, b, c) { return (p[b * 2] - p[a * 2]) * (p[c * 2 + 1] - p[a * 2 + 1]) - (p[b * 2 + 1] - p[a * 2 + 1]) * (p[c * 2] - p[a * 2]); }
    while (ix.length > 3 && guard++ < 400) {
      var cut = false;
      for (i = 0; i < ix.length; i++) {
        var a = ix[(i + ix.length - 1) % ix.length], b = ix[i], c = ix[(i + 1) % ix.length], ok = cr(a, b, c) > 0, j;
        for (j = 0; ok && j < ix.length; j++) { var q = ix[j]; if (q !== a && q !== b && q !== c && cr(a, b, q) >= 0 && cr(b, c, q) >= 0 && cr(c, a, q) >= 0) { ok = false; } }
        if (ok) { out.push(a, b, c); ix.splice(i, 1); cut = true; break; }
      }
      if (!cut) { break; }
    }
    if (ix.length === 3) { out.push(ix[0], ix[1], ix[2]); } return out;
  }

  function start(el) {
    var cv = document.createElement('canvas'), gl = cv.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' }), s = el.dataset;
    if (!gl) { el.classList.add('none'); return; }
    el.insertBefore(cv, el.firstChild); cv.setAttribute('aria-hidden', 'true');
    var pick = function (u) { return u && small ? u.replace(/(land-[ap]m)\.webp/, '$1-s.webp') : u; };
    Promise.all([load(pick(s.tex)), load(pick(s.tex2)), load(s.water), load(s.height), s.city ? fetch(s.city).then(function (r) { return r.json(); }) : null])
      .then(function (r) { run(el, cv, gl, r); }, function () { cv.remove(); });
  }

  async function run(el, cv, gl, R) {
    var tex = R[0], tex2 = R[1], wat = R[2], him = R[3], city = R[4], n = him.width, i, u, v, q = 0;
    var c = document.createElement('canvas'); c.width = c.height = n; var x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(him, 0, 0);
    var d = x.getImageData(0, 0, n, n).data, lift = city ? city.lift * .78 : parseFloat(el.dataset.lift);
    function hp(a, b) { var k = (b * n + a) * 4; return (d[k] * 256 + d[k + 1]) / 65535 * lift; }
    function h(a, b) {
      a = Math.max(0, Math.min(.9999, a)) * (n - 1); b = Math.max(0, Math.min(.9999, b)) * (n - 1); var ia = a | 0, ib = b | 0, fa = a - ia, fb = b - ib;
      return (hp(ia, ib) * (1 - fa) + hp(ia + 1, ib) * fa) * (1 - fb) + (hp(ia, ib + 1) * (1 - fa) + hp(ia + 1, ib + 1) * fa) * fb;
    }
    function prog(a) {
      var p = gl.createProgram(), un = {}; [[gl.VERTEX_SHADER, a[0]], [gl.FRAGMENT_SHADER, a[1]]].forEach(function (t) { var o = gl.createShader(t[0]); gl.shaderSource(o, HEAD + t[1]); gl.compileShader(o); gl.attachShader(p, o); });
      gl.linkProgram(p); return { p: p, u: function (k) { if (!(k in un)) { un[k] = gl.getUniformLocation(p, k); } return un[k]; } };
    }
    function buf(data, loc, size, type, norm, stride, off, div) {
      var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, type || gl.FLOAT, !!norm, stride || 0, off || 0); if (div) { gl.vertexAttribDivisor(loc, div); }
    }
    function texture(img, unit) {
      gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      if (!img) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255])); return; }
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      var an = gl.getExtension('EXT_texture_filter_anisotropic'); if (an) { gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 8); }
    }
    texture(tex, 0); await frame(); texture(tex2, 1); await frame(); texture(wat, 2); await frame();

    /* Ground */
    var land = prog(P_LAND), step = small && n > 256 ? 2 : 1, m = Math.floor((n - 1) / step) + 1, pos = new Float32Array(m * m * 3), idx = new Uint32Array((m - 1) * (m - 1) * 6);
    for (v = 0; v < m; v++) { if (v % 90 === 89) { await frame(); } for (u = 0; u < m; u++) { i = (v * m + u) * 3; pos[i] = u / (m - 1); pos[i + 1] = h(pos[i], v / (m - 1)); pos[i + 2] = v / (m - 1); } }
    for (v = 0; v < m - 1; v++) { for (u = 0; u < m - 1; u++) { i = v * m + u; idx[q++] = i; idx[q++] = i + m; idx[q++] = i + 1; idx[q++] = i + 1; idx[q++] = i + m; idx[q++] = i + m + 1; } }
    var vLand = gl.createVertexArray(); gl.bindVertexArray(vLand); buf(pos, 0, 3); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
    await frame(); var sky = prog(P_SKY), vSky = gl.createVertexArray();

    /* Buildings and trees */
    var box, vBox, nBox = 0, tree, vTree, nDome = 0, nTree = 0;
    if (city) {
      var a = [], b = [];
      city.b.forEach(function (r, k) {
        var ht = r[0] / 1e5 * .66, p = r.slice(1).map(function (z) { return z / 1e4; }), g = 9, t = -9, j, me = k === city.sub ? 1 : 0, L = p.length / 2;
        for (j = 0; j < L; j++) { var y = h(p[j * 2], p[j * 2 + 1]); g = Math.min(g, y); t = Math.max(t, y); }
        var ar = 0, cx = 0, cz = 0; for (j = 0; j < L; j++) { var jj = (j + 1) % L; ar += p[j * 2] * p[jj * 2 + 1] - p[jj * 2] * p[j * 2 + 1]; cx += p[j * 2] / L; cz += p[j * 2 + 1] / L; }
        /* Small buildings get a pitched roof, large ones a flat roof. */
        var hip = ar / 2 < 4.4e-4 && L < 24, top = Math.max(g + ht, t + ht * .55), P2 = p; t = hip ? g + (top - g) * .56 : top;
        if (hip) {
          P2 = p.map(function (z, k) { return k % 2 ? cz + (z - cz) * .34 : cx + (z - cx) * .34; });
          for (j = 0; j < L; j++) {
            var o = (j + 1) % L, A = [p[j * 2], t, p[j * 2 + 1]], B = [p[o * 2], t, p[o * 2 + 1]], C = [P2[o * 2], top, P2[o * 2 + 1]], D = [P2[j * 2], top, P2[j * 2 + 1]];
            var ux = B[0] - A[0], uz = B[2] - A[2], ln = Math.hypot(ux, uz) || 1, rn = Math.hypot((A[0] + B[0] - C[0] - D[0]) / 2, (A[2] + B[2] - C[2] - D[2]) / 2) || 1, ny = rn / Math.hypot(rn, top - t), sl = Math.sqrt(1 - ny * ny);
            a.push.apply(a, [].concat(A, B, C, A, C, D)); for (var f = 0; f < 6; f++) { b.push(uz / ln * sl, Math.max(.6, ny), -ux / ln * sl, me); }
          }
        }
        ears(P2).forEach(function (e) { a.push(P2[e * 2], top, P2[e * 2 + 1]); b.push(0, 1, 0, me); });
        for (j = 0; j < L; j++) {
          var w = (j + 1) % L, x0 = p[j * 2], z0 = p[j * 2 + 1], x1 = p[w * 2], z1 = p[w * 2 + 1], nx = z1 - z0, nz = x0 - x1, l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l;
          a.push(x0, g - .002, z0, x1, g - .002, z1, x1, t, z1, x0, g - .002, z0, x1, t, z1, x0, t, z0); [.34, .34, 0, .34, 0, 0].forEach(function (y) { b.push(nx, y, nz, me); });
        }
      });
      box = prog(P_BOX); vBox = gl.createVertexArray(); gl.bindVertexArray(vBox); buf(new Float32Array(a), 0, 3); buf(new Float32Array(b), 1, 4); nBox = a.length / 3;
      var dome = [], ring = [[.7, .12], [1, .5], [.82, .95], [.42, 1.25]], S = 9, pt = function (r, k) { var o = k / S * 6.2832 + r * .4; return [Math.cos(o) * ring[r][0], ring[r][1], Math.sin(o) * ring[r][0]]; };
      for (i = 0; i < S; i++) { for (var r = 0; r < 3; r++) { dome.push.apply(dome, [].concat(pt(r, i), pt(r, i + 1), pt(r + 1, i), pt(r, i + 1), pt(r + 1, i + 1), pt(r + 1, i))); } dome.push.apply(dome, [].concat(pt(3, i), pt(3, i + 1), [0, 1.36, 0])); }
      nDome = dome.length / 3; nTree = city.t.length / 6; if (small) { nTree = Math.floor(nTree * .6); }
      var tp = new Float32Array(nTree * 4), tc = new Uint8Array(nTree * 3);
      for (i = 0; i < nTree; i++) { var o = i * 6, tx = city.t[o] / 1e4, tz = city.t[o + 1] / 1e4; tp.set([tx, h(tx, tz) - .0004, tz, city.t[o + 2] / 1e4], i * 4); tc.set(city.t.slice(o + 3, o + 6), i * 3); }
      tree = prog(P_TREE); vTree = gl.createVertexArray(); gl.bindVertexArray(vTree); buf(new Float32Array(dome), 0, 3); buf(tp, 1, 4, gl.FLOAT, false, 0, 0, 1); buf(tc, 2, 3, gl.UNSIGNED_BYTE, true, 0, 0, 1);
    }
    gl.bindVertexArray(null); gl.enable(gl.DEPTH_TEST);
    var par = gl.getExtension('KHR_parallel_shader_compile'), made = [land, sky].concat(city ? [box, tree] : []);
    for (i = 0; par && i < 240 && !made.every(function (z) { return gl.getProgramParameter(z.p, par.COMPLETION_STATUS_KHR); }); i++) { await frame(); }
    made.forEach(function (z) { if (!gl.getProgramParameter(z.p, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(z.p)); } });

    var home = el.dataset.view.split(',').map(Number), to = home.slice(), at = home.slice(), spin = 0, turn = 0, tilt = 0, seen = false, raf = 0, last = 0, clock = 0;
    var day = parseFloat(el.dataset.day || 0), dayTo = day, tau = city ? 900 : 420, held = false, drag = null, scale = 1, slow = 0;
    var marks = Array.prototype.slice.call(el.querySelectorAll('[data-u]'));
    if (el.dataset.from && !calm) { at = el.dataset.from.split(',').map(Number); }
    if (calm && el.dataset.day === undefined && tex2) { day = dayTo = 0.35; }
    function size() { var k = Math.min(devicePixelRatio || 1, small ? 1.5 : 1.6) * scale; cv.width = Math.round(el.clientWidth * k); cv.height = Math.round(el.clientHeight * k); }

    function draw(now) {
      raf = 0; if (!seen) { return; }
      var gap = now - last, dt = Math.min(50, gap || 16), j, ease = calm ? 1 : 1 - Math.exp(-dt / tau), moving = 0; last = now; clock += dt / 1000;
      /* A slow machine gets fewer pixels, not fewer frames. */
      if (gap > 42 && gap < 400) { if (++slow > 25 && scale > .55) { scale *= .8; slow = 0; size(); } } else if (slow > 0) { slow -= .5; }
      for (j = 0; j < 5; j++) { moving += Math.abs(to[j] - at[j]); at[j] += (to[j] - at[j]) * ease; }
      moving += Math.abs(dayTo - day); day += (dayTo - day) * ease;
      if (!calm && el.dataset.spin && !held) { spin += dt * 0.00005; }
      var asp = cv.width / cv.height, dist = at[2] * (asp < 1 ? 1.3 : 1), pt = Math.max(.1, Math.min(1.5, at[3] + tilt)), yw = at[4] + turn + spin;
      var fy = h(at[0], at[1]), tx = at[0] - .5, tz = at[1] - .5, ex = tx + dist * Math.cos(pt) * Math.sin(yw), ey = fy + dist * Math.sin(pt), ez = tz + dist * Math.cos(pt) * Math.cos(yw);
      ey = Math.max(ey, h(ex + .5, ez + .5) + (city ? .03 : .014));
      var f = [tx - ex, fy - ey, tz - ez], l = Math.hypot(f[0], f[1], f[2]); f = f.map(function (z) { return z / l; });
      var s = [-f[2], 0, f[0]]; l = Math.hypot(s[0], s[2]); s = [s[0] / l, 0, s[2] / l];
      var up = [s[1] * f[2] - s[2] * f[1], s[2] * f[0] - s[0] * f[2], s[0] * f[1] - s[1] * f[0]];
      var V = new Float32Array([s[0], up[0], -f[0], 0, s[1], up[1], -f[1], 0, s[2], up[2], -f[2], 0, -(s[0] * ex + s[1] * ey + s[2] * ez), -(up[0] * ex + up[1] * ey + up[2] * ez), f[0] * ex + f[1] * ey + f[2] * ez, 1]);
      var g = 1 / Math.tan(.4), nr = .003, fr = 4, wide = innerWidth > 990, sx = wide ? parseFloat(el.dataset.shift || 0) : 0, sy = parseFloat((wide ? el.dataset.raise : el.dataset.raiseS) || 0);
      var M = mul(new Float32Array([g / asp, 0, 0, 0, 0, g, 0, 0, -sx, -sy, (fr + nr) / (nr - fr), -1, 0, 0, 2 * fr * nr / (nr - fr), 0]), V);
      var sa = day * 2.9 + 1.66, se = city ? .75 : .3 - day * .12, sun = [Math.sin(sa) * Math.cos(se), Math.sin(se), -Math.cos(sa) * Math.cos(se)];
      gl.viewport(0, 0, cv.width, cv.height); gl.clear(gl.DEPTH_BUFFER_BIT);
      function use(p) { gl.useProgram(p.p); gl.uniform1f(p.u('day'), day); gl.uniform1f(p.u('near'), city ? 1 : 0); gl.uniform1f(p.u('far'), city ? .85 + dist : .42 + dist * 1.15); gl.uniform1f(p.u('time'), clock); gl.uniform1f(p.u('mist'), city ? 0 : Math.max(0, 1 - day * 1.7)); gl.uniform3fv(p.u('sun'), sun); gl.uniform3f(p.u('E'), ex, ey, ez); gl.uniformMatrix4fv(p.u('M'), false, M); }
      use(land); gl.uniform1i(land.u('A'), 0); gl.uniform1i(land.u('B'), 1); gl.uniform1i(land.u('W'), 2); gl.uniform1f(land.u('lift'), lift); gl.uniform1f(land.u('two'), tex2 ? 1 : 0);
      gl.bindVertexArray(vLand); gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_INT, 0);
      if (city) {
        use(box); gl.uniform1i(box.u('A'), 0); gl.bindVertexArray(vBox); gl.drawArrays(gl.TRIANGLES, 0, nBox);
        use(tree); gl.bindVertexArray(vTree); gl.drawArraysInstanced(gl.TRIANGLES, 0, nDome, nTree);
      }
      use(sky); gl.uniform3fv(sky.u('S'), s); gl.uniform3fv(sky.u('U'), up); gl.uniform3fv(sky.u('F'), f); gl.uniform4f(sky.u('L'), asp / g, 1 / g, sx, sy); gl.depthFunc(gl.LEQUAL); gl.bindVertexArray(vSky); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.depthFunc(gl.LESS);
      var W = el.clientWidth, Hh = el.clientHeight, seenBox = [], stopAt = innerWidth > 990 && el.dataset.alive ? W * .8 : W * .98;
      marks.map(function (e) {
        var a = +e.dataset.u, b = +e.dataset.v, X = a - .5, Y = h(a, b) + (city ? .0125 : lift * .07), Z = b - .5, w = M[3] * X + M[7] * Y + M[11] * Z + M[15];
        return { e: e, w: w, x: ((M[0] * X + M[4] * Y + M[8] * Z + M[12]) / w * .5 + .5) * W, y: (.5 - (M[1] * X + M[5] * Y + M[9] * Z + M[13]) / w * .5) * Hh };
      }).sort(function (a, b) { return a.w - b.w; }).forEach(function (o) {
        var under = el.dataset.alive && (innerWidth > 990 ? o.x < W * .47 && o.y > Hh * .4 : o.y > Hh * .5), on = !under && o.w > 0 && o.x > 0 && o.x < W && o.y > 0 && o.y < Hh, wd = o.e._w || (o.e._w = o.e.firstElementChild.offsetWidth + 22);
        o.e.style.visibility = on ? 'visible' : 'hidden'; if (!on) { return; }
        o.e.style.transform = 'translate(' + o.x.toFixed(1) + 'px,' + o.y.toFixed(1) + 'px)';
        var bad = o.x + wd > stopAt || seenBox.some(function (z) { return Math.abs(z[1] - o.y) < 26 && o.x < z[0] + z[2] && z[0] < o.x + wd; });
        o.e.classList.toggle('quiet', bad && !o.e.classList.contains('here')); if (!bad) { seenBox.push([o.x, o.y, wd]); }
      });
      if (!el.classList.contains('live')) { el.classList.add('live'); }
      if (moving > .0003 || drag || (!calm && (el.dataset.alive || (el.dataset.spin && !held)))) { ask(); }
    }
    function ask() { if (!raf && seen) { raf = requestAnimationFrame(draw); } }
    cv.addEventListener('pointerdown', function (e) { if (e.pointerType === 'touch' && !e.isPrimary) { return; } drag = [e.clientX, e.clientY]; held = true; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', function (e) { if (!drag) { return; } turn -= (e.clientX - drag[0]) * .005; if (e.pointerType !== 'touch') { tilt = Math.max(-.4, Math.min(.8, tilt + (e.clientY - drag[1]) * .003)); } drag = [e.clientX, e.clientY]; ask(); });
    ['pointerup', 'pointercancel'].forEach(function (t) { cv.addEventListener(t, function () { drag = null; }); });
    el.relief = {
      go: function (view) { to = view || home.slice(); turn = 0; tilt = 0; if (view) { held = true; } ask(); },
      turn: function (z) { to = to.slice(); to[4] += z; held = true; ask(); },
      set: function (view, dy) { to = view; if (dy !== undefined) { dayTo = dy; } tau = 170; turn *= .9; tilt *= .9; ask(); },
      hold: function (z) { held = z; ask(); }
    };
    addEventListener('resize', function () { size(); ask(); }); size();
    new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; last = performance.now(); ask(); }).observe(el);
    el.dispatchEvent(new CustomEvent('relief', { bubbles: true }));
  }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); start(e.target); } }); }, { rootMargin: '200% 0px' });
  Array.prototype.forEach.call(document.querySelectorAll('[data-relief]'), function (e) { io.observe(e); });
})();
