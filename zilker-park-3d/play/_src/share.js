/* The shareable picture: three frames, a time, no place names. */
import { num, stars } from "./game.js"; import { FRAME, strip } from "./frame.js";
export const CREDITS = "Terrain: USGS 3DEP · Map data © OpenStreetMap contributors, Overture Maps · Aerial imagery: USGS";
const URL_ = "brewerhouses.com/zilker-park-3d/play/";
export const shareText = r => `Zilker Photo Hunt ${r.label} · ${r.relaxed ? "relaxed" : num(r.total) + " points"}${r.relaxed ? "" : " · " + r.pts.map(p => "★".repeat(stars(p)) + "☆".repeat(3 - stars(p))).join(" ")}`;
export async function shareCard(shots, r) {
  try { await document.fonts.load('500 90px "Cormorant Garamond"'); } catch (e) { /* falls back to Georgia */ } const c = document.createElement("canvas"); c.width = 1080; c.height = 1350; const g = c.getContext("2d"); const bg = g.createLinearGradient(0, 0, 0, 1350); bg.addColorStop(0, "#f2b45a"); bg.addColorStop(.55, "#c9642d"); bg.addColorStop(1, "#4a2413"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1350); const S = '"Cormorant Garamond",Georgia,serif', A = "Inter,system-ui,sans-serif"; g.fillStyle = "#2a1a0c"; g.textAlign = "left"; g.font = `500 92px ${S}`; g.fillText("Zilker Photo Hunt", 62, 122); g.font = `500 34px ${A}`; g.fillText(r.label + (FRAME() ? " · " + URL_ : ""), 66, 176);
  [[56, 226, 590, -.028], [452, 520, 574, .030], [70, 800, 560, -.016]].forEach(([x, y, w, a], i) => { if (!shots[i]) return; const h = w * 2 / 3; g.save(); g.translate(x + w / 2, y + h / 2); g.rotate(a); g.shadowColor = "rgba(30,10,0,.45)"; g.shadowBlur = 34; g.shadowOffsetY = 14; g.fillStyle = "#f8f2e4"; g.fillRect(-w / 2 - 16, -h / 2 - 16, w + 32, h + 62); g.shadowColor = "transparent"; g.drawImage(shots[i], -w / 2, -h / 2, w, h); g.restore(); });
  g.textAlign = "right"; g.fillStyle = "#fbf1dc"; g.font = `500 128px ${S}`; g.fillText(r.relaxed ? "Relaxed" : num(r.total), 1018, 1070); g.font = `500 30px ${A}`; [r.relaxed ? "" : r.rank, r.misses ? "" : "Right person every time", r.streak > 1 ? `${r.streak} days in a row` : ""].filter(Boolean).forEach((t, i) => g.fillText(t, 1018, 1132 + i * 38));
  g.textAlign = "left"; g.fillStyle = "#fbf1dc"; g.font = `600 30px ${A}`; if (!FRAME()) g.fillText(URL_, 62, 1276); if (FRAME()) { g.fillStyle = "#f8f2e4"; g.fillRect(0, 1218, 1080, 132); strip(g, 48, 1222, 984); g.font = `400 15px ${A}`; g.fillStyle = "#84745d"; g.fillText(CREDITS, 52, 1332); } else { g.font = `400 21px ${A}`; g.fillStyle = "#f0d9b8"; g.fillText(CREDITS, 62, 1316); } return c;
}
export async function share(card, text, name = "zilker-photo-hunt.jpg") {
  const blob = await new Promise(r => card.toBlob(r, "image/jpeg", .9)), url = "https://" + URL_; const file = new File([blob], name, { type: "image/jpeg" });
  if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], text: text + "\n" + url }); return "Shared."; } catch (e) { if (e.name === "AbortError") return ""; } }
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); const ok = await copy(text + "\n" + url); return ok ? "Picture saved and text copied." : "Picture saved.";
}
export async function copy(t) { try { await navigator.clipboard.writeText(t); return true; } catch (e) { return false; } }
