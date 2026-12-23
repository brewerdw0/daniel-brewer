/* The aerial photo (USGS NAIP Plus, public domain), cropped to the play area. It decides where tree crowns stand, which grass is dry,
   where the creek bed is bare gravel, and doubles as the photo layer of the map. Without it the game falls back to mapped land cover. */
import * as THREE from "three"; import { U } from "./common.js"; import { WW, WH, X0, Z0, clamp } from "./data.js";
export const PHOTO = { img: null, W: 0, H: 0, can: null };
export async function loadPhoto(url) {
  try {
    const im = new Image(); im.decoding = "async"; im.src = url; await im.decode(); const W = PHOTO.W = im.naturalWidth, H = PHOTO.H = im.naturalHeight, c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(im, 0, 0); const d = g.getImageData(0, 0, W, H).data, n = W * H, can = new Uint8Array(n), hw = W >> 1, hh = H >> 1, t = new Uint8Array(hw * hh * 4);
    for (let i = 0; i < n; i++) { const r = d[i * 4], gg = d[i * 4 + 1], b = d[i * 4 + 2], L = (r + gg + b) / 3; can[i] = L < 88 && gg >= b - 1 && gg >= r - 4 ? 255 : 0; }
    /* ground texture, half size: dryness, bare pale ground, brightness */
    for (let j = 0; j < hh; j++) for (let i = 0; i < hw; i++) { let r = 0, gg = 0, b = 0, k = 0; for (const [a, e] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const o = (j * 2 + e) * W + i * 2 + a; r += d[o * 4]; gg += d[o * 4 + 1]; b += d[o * 4 + 2]; k += can[o]; } r /= 4; gg /= 4; b /= 4; const L = (r + gg + b) / 3, o = (j * hw + i) * 4; t[o] = clamp((r - gg + 5) / 20, 0, 1) * clamp((L - 95) / 35, 0, 1) * 255; t[o + 1] = clamp((L - 132) / 38, 0, 1) * clamp(1.4 - (r - b) / 40, 0, 1) * 255; t[o + 2] = L; t[o + 3] = k / 4; }
    const tx = new THREE.DataTexture(t, hw, hh); tx.minFilter = THREE.LinearMipmapLinearFilter; tx.magFilter = THREE.LinearFilter; tx.generateMipmaps = true; tx.anisotropy = 4; tx.needsUpdate = true; U.tPhoto.value = tx; PHOTO.img = c; PHOTO.can = can;
  } catch (e) { PHOTO.img = null; const tx = new THREE.DataTexture(new Uint8Array([0, 0, 100, 0]), 1, 1); tx.needsUpdate = true; U.tPhoto.value = tx; }
}
/* share of tree crown within r pixels (2 m each) of a point */
export function crown(x, z, r = 1) { const { W, H, can } = PHOTO, i = (x - X0) / WW * W | 0, j = (z - Z0) / WH * H | 0; let s = 0, n = 0; for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) { const p = i + a, q = j + b; if (p < 0 || q < 0 || p >= W || q >= H) continue; n++; s += can[q * W + p]; } return n ? s / n / 255 : 0; }
