/* node build.mjs  -> writes ../game.js and the ?v= stamps in ../index.html */
import { build } from "esbuild"; import fs from "node:fs"; import path from "node:path"; import crypto from "node:crypto"; import zlib from "node:zlib"; import { fileURLToPath } from "node:url";
const S = path.dirname(fileURLToPath(import.meta.url)), O = path.join(S, "..");
await build({ entryPoints: [path.join(S, "main.js")], bundle: true, minify: true, format: "iife", target: "es2020", outfile: path.join(O, "game.js"), legalComments: "none", banner: { js: "/* Source: play/_src. Includes three.js r188 (MIT), see LICENSES.txt */" } });
const v = f => crypto.createHash("sha1").update(fs.readFileSync(f)).digest("hex").slice(0, 10); const h = path.join(O, "index.html");
if (fs.existsSync(h)) { let t = fs.readFileSync(h, "utf8"); for (const [n, f] of [["game.js", "game.js"], ["clouds.webp", "clouds.webp"], ["items.webp", "items.webp"], ["aerial.webp", "aerial.webp"], ["../cast.js", "../cast.js"], ["world.js", "world.js"], ["canopy.js", "canopy.js"]]) t = t.replaceAll(new RegExp(n.replace(/[.]/g, "\\.") + "\\?v=[0-9a-f]*", "g"), n + "?v=" + v(path.join(O, f))); fs.writeFileSync(h, t); }
{ const m = path.join(O, '../index.html'); let t = fs.readFileSync(m, 'utf8'); t = t.replace(/cast\.js\?v=[0-9a-f]*/, 'cast.js?v=' + v(path.join(O, '../cast.js'))); fs.writeFileSync(m, t); }
const js = fs.readFileSync(path.join(O, "game.js")); console.log("game.js", js.length, "gzip", zlib.gzipSync(js, { level: 9 }).length);
