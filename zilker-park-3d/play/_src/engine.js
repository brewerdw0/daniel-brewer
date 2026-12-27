import * as THREE from "three";
import { buildWorld, world, yieldUI } from "./data.js";
import { U, SUN } from "./common.js";
import { noiseTex, leafTex, grassTex, loadSurf } from "./textures.js";
import { heightTextures, bakeLight, makeTerrain } from "./terrain.js";
import { placeTrees, makeTrees } from "./trees.js";
import { makeGrass } from "./grass.js";
import { makeWater } from "./water.js";
import { makeSky, loadClouds } from "./sky.js";
import { makeProps } from "./props.js";
import { makePeople } from "./people.js";
import { Life } from "./life.js"; import { LAYERS } from "./items.js";
import { makeMotes, makeLeaves, makeFlies } from "./motes.js";
import { loadPhoto } from "./photo.js";
import { Post } from "./post.js";
import { makeSkyline } from "./skyline.js";
import { lampList } from "./lamps.js"; import { makeExtras } from "./extras.js"; import { setTime, DAY } from "./clock.js";

export class Engine {
  constructor(canvas, tier) {
    this.q = tier; this.r = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: "high-performance", stencil: false, depth: false }); this.r.outputColorSpace = THREE.LinearSRGBColorSpace; this.r.toneMapping = THREE.NoToneMapping; this.r.info.autoReset = false; this.r.sortObjects = true;
    this.cam = new THREE.PerspectiveCamera(58, 1, .12, 5200); this.scene = new THREE.Scene(); this.scene.matrixWorldAutoUpdate = true; this.scale = 1; this.stats = {};
  }
  async load(cloudUrl, progress) {
    const q = this.q, step = async (p, m) => { progress(p, m); await yieldUI(); };
    await step(.05, "Reading the terrain"); await Promise.all([buildWorld(), loadClouds(cloudUrl), loadPhoto(window.AERIAL || "aerial.webp")]);
    await step(.35, "Mixing paint"); { const s = q.name === "low" ? 512 : 1024, [d, n] = await Promise.all([loadSurf(window.TEXD || "tex_d.webp", s, true, [128, 128, 128, 255]), loadSurf(window.TEXN || "tex_n.webp", s, false, [128, 128, 255, 255]), loadSurf(window.ITEMS || "items.webp", q.name === "low" ? 256 : 512, true, [190, 180, 165, 255], LAYERS, THREE.MirroredRepeatWrapping).then(t => { U.tItem.value = t; })]); U.tSurfD.value = d; U.tSurfN.value = n; } U.tNoise.value = noiseTex(8); U.tGrass.value = grassTex(8, q.name === 'low' ? 512 : 1024); heightTextures(); const leaf = leafTex(q.atlas > 256 ? 1024 : 512);
    await step(.45, "Planting trees"); this.treeList = placeTrees(q); world.trees = this.treeList; this.treeGrid = grid(this.treeList);
    await step(.55, "Waiting for the light"); this.lamps = lampList(); this.relight();
    await step(.65, "Growing leaves"); this.trees = makeTrees(this.r, leaf, this.treeList, q); this.scene.add(this.trees.group);
    await step(.78, "Cutting the grass"); this.terrain = makeTerrain(q); this.scene.add(this.terrain); this.grass = makeGrass(q); this.scene.add(this.grass); this.water = makeWater(q); this.scene.add(this.water.group); this.sky = makeSky(); this.sky.layers.enable(2); this.scene.add(this.sky);
    await step(.88, "Opening the park"); this.props = makeProps(q); this.scene.add(this.props.group); this.extras = makeExtras(q, this.props, this.lamps); this.scene.add(this.extras.group); this.scene.add(makeSkyline()); this.people = makePeople(q); this.scene.add(this.people.group); this.life = new Life(this); this.scene.add(this.life.group); { const f = this.people.sync, d = new THREE.Vector3(); this.people.sync = cam => { f(cam); if (cam) this.life.sync(cam, d.set(0, 0, -1).applyEuler(cam.rotation)); }; } this.motes = makeMotes(q); this.motes.visible = DAY.night < .5; this.props.kitesUp(DAY.night < .5); this.scene.add(this.motes); this.leaves = makeLeaves(q); this.scene.add(this.leaves); this.flies = makeFlies(q); this.scene.add(this.flies); this.seasonal();
    this.post = new Post(this.r, q);
    if (q.shadow) { this.sh = new THREE.WebGLRenderTarget(q.shadow, q.shadow, { depthTexture: new THREE.DepthTexture(q.shadow, q.shadow, THREE.UnsignedIntType) }); const d = this.sh.depthTexture; d.compareFunction = THREE.LessEqualCompare; d.minFilter = d.magFilter = THREE.LinearFilter; U.tShadow.value = d; U.uShTexel.value = 1 / q.shadow; this.shCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 400); }
    else { const d = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType); d.compareFunction = THREE.LessEqualCompare; this.sh = new THREE.WebGLRenderTarget(4, 4, { depthTexture: d }); this.r.setRenderTarget(this.sh); this.r.clear(); U.tShadow.value = d; }
    await step(1, "Ready");
  }
  /* set the hour, and redo the park's shadows if the sun has moved */
  relight(mode = DAY.mode, now) { setTime(mode, now); if (this.lit !== DAY.key) { this.lit = DAY.key; this.bake = bakeLight(this.r, this.treeList, this.q.bake, this.lamps.map(l => new THREE.Vector4(l[0], l[1], l[2], l[3])), this.bake); } if (this.extras) this.extras.update(); if (this.motes) this.motes.visible = DAY.night < .5; if (this.props) this.props.kitesUp(DAY.night < .5); if (this.flies) this.seasonal(); return DAY; }
  /* fireflies: warm months, after sundown. The private test copy shows them all year */
  seasonal() { this.flies.visible = DAY.night > .2 && (window.TEST_COPY || (DAY.month >= 4 && DAY.month <= 9)); }
  shadow(center) {
    const q = this.q; if (!q.shadow) return; const R = q.shadowR, c = this.shCam; c.left = c.bottom = -R; c.right = c.top = R; const t = 2 * R / q.shadow; c.up.set(0, 1, 0); c.position.copy(SUN).multiplyScalar(200); c.lookAt(0, 0, 0); c.updateMatrixWorld(); const v = center.clone().applyMatrix4(c.matrixWorldInverse.copy(c.matrixWorld).invert()); v.x = Math.round(v.x / t) * t; v.y = Math.round(v.y / t) * t; const p = new THREE.Vector3(v.x, v.y, v.z).applyMatrix4(c.matrixWorld); c.position.copy(p).addScaledVector(SUN, 200); c.near = 1; c.far = 330; c.updateProjectionMatrix(); c.updateMatrixWorld(); c.layers.set(1);
    U.uShM.value.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse); U.uShC.value.set(center.x, center.y, center.z, R); const sw = []; this.scene.traverse(o => { if (o.isMesh && o.userData.depth) { sw.push([o, o.material]); o.material = o.userData.depth; } }); const save = U.tShadow.value; U.tShadow.value = this.dummy || (this.dummy = this.mkDummy()); this.r.setRenderTarget(this.sh); this.r.clear(); this.r.render(this.scene, c); U.tShadow.value = save; sw.forEach(([o, m]) => { o.material = m; });
  }
  mkDummy() { const d = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType); d.compareFunction = THREE.LessEqualCompare; const t = new THREE.WebGLRenderTarget(4, 4, { depthTexture: d }); this.r.setRenderTarget(t); this.r.clear(); return d; }
  /* draw one frame. focus: point the shadows and grass center on */
  render(w, h, focus, out, opt = {}) {
    const r = this.r, cam = opt.cam || this.cam; cam.aspect = w / h; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); const f = focus || cam.position; U.uEye.value.copy(cam.position); r.info.reset();
    this.trees.update(cam.position.x, cam.position.z, opt.force); this.terrain.userData.update(cam); this.props.boulders.near(cam.position.x, cam.position.z, opt.force); const d = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion); d.y = 0; d.normalize(); const c = f.clone().addScaledVector(d, this.q.shadowR * .55); c.y = world.h(c.x, c.z); this.shadow(c);
    this.water.reflect(r, this.scene, cam, w, h); this.post.size(w, h); r.setRenderTarget(this.post.scene); r.setClearColor(0x000000, 1); r.clear(); cam.layers.set(0); r.render(this.scene, cam); this.post.finish(cam, out, Object.assign({ shade: this.shade(cam.position) }, opt)); this.stats = { calls: r.info.render.calls, tris: r.info.render.triangles };
  }
  /* how much leaf cover is overhead: the exposure opens up in the shade, like an eye does */
  shade(p) { let s = 0; for (const t of this.treeGrid(p.x, p.z)) { const d = Math.hypot(t.x - p.x, t.z - p.z) / (t.r + 1); if (d < 1) s += 1 - d * d; } return Math.min(1, s); }
  /* render to a 2D canvas, for clue photos and keepsakes */
  photo(cam, w, h, opt = {}) {
    const rt = new THREE.WebGLRenderTarget(w, h, { depthBuffer: false }); const pw = this.post.w, ph = this.post.h; this.render(w, h, cam.position, rt, Object.assign({ cam, snap: true, force: true }, opt)); const b = new Uint8Array(w * h * 4); this.r.readRenderTargetPixels(rt, 0, 0, w, h, b); rt.dispose(); const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"), im = g.createImageData(w, h); for (let y = 0; y < h; y++) im.data.set(b.subarray((h - 1 - y) * w * 4, (h - y) * w * 4), y * w * 4); for (let i = 3; i < im.data.length; i += 4) im.data[i] = 255; g.putImageData(im, 0, 0); if (pw) this.post.size(pw, ph); this.trees.update(this.cam.position.x, this.cam.position.z, true); return c;
  }
}
function grid(list) { const m = new Map(); list.forEach(t => { const k = Math.floor(t.x / 12) * 4096 + Math.floor(t.z / 12); (m.get(k) || m.set(k, []).get(k)).push(t); }); return (x, z) => { const o = []; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const c = m.get((Math.floor(x / 12) + a) * 4096 + Math.floor(z / 12) + b); if (c) o.push(...c); } return o; }; }
