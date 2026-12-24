/* What time it is in Austin, where the sun stands, and what that does to the light.
   The sun's place is worked out for 30.27 N, 97.77 W from the real date. Night light is a soft fixed "moon" so the park stays readable. */
import * as THREE from "three";
import { U, SUN } from "./common.js";
const LAT = 30.2668, LON = -97.769, D2R = Math.PI / 180;
export const MODES = { auto: "Austin time now", morning: "Morning", noon: "Midday", golden: "Golden hour", dusk: "Dusk", night: "Night" };
export function austin(d = new Date()) { const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric" }).formatToParts(d).map(x => [x.type, +x.value])); return { month: p.month, day: p.day, hour: p.hour + p.minute / 60 }; }
export function sunAt(d) { const n = d.getTime() / 864e5 - 10957.5, g = (357.528 + .9856003 * n) * D2R, L = 280.46 + .9856474 * n, l = (L + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g)) * D2R, e = 23.439 * D2R, dec = Math.asin(Math.sin(e) * Math.sin(l)), ra = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l)), H = ((280.46062 + 360.98564737 * n + LON) * D2R - ra), la = LAT * D2R, el = Math.asin(Math.sin(la) * Math.sin(dec) + Math.cos(la) * Math.cos(dec) * Math.cos(H)), az = Math.atan2(-Math.sin(H), Math.tan(dec) * Math.cos(la) - Math.sin(la) * Math.cos(H)); return { el: el / D2R, az: (az / D2R + 360) % 360 }; }
/* uSky: 0 horizon away from the sun, 1 horizon below it, 2 and 3 the same halfway up, 4 overhead, 5 wide glow, 6 tight glow, 7 and 8 lit cloud low and high, 9 and 10 shaded cloud, 11 disc, 12 halo, 13 warm bounce */
const K = [
  { el: -11, sun: [.30, .40, .66], sky: [.115, .158, .27], gnd: [.060, .068, .088], ex: 2.0, night: 1, s: [[.034, .046, .088], [.060, .062, .090], [.014, .022, .050], [.018, .024, .052], [.004, .007, .020], [.02, .025, .04], [.03, .04, .06], [.060, .075, .115], [.050, .064, .105], [.018, .022, .036], [.014, .018, .032], [7, 7.4, 8], [.20, .24, .34], [.05, .06, .09]] },
  { el: -4.5, sun: [.36, .38, .56], sky: [.17, .20, .36], gnd: [.075, .07, .085], ex: 1.62, night: .85, s: [[.13, .15, .30], [.95, .36, .16], [.07, .10, .25], [.30, .18, .27], [.018, .038, .13], [.62, .22, .10], [.5, .18, .08], [.85, .36, .30], [.42, .28, .40], [.12, .12, .20], [.08, .10, .19], [0, 0, 0], [0, 0, 0], [.30, .15, .12]] },
  { el: 2, sun: [3.3, 1.45, .55], sky: [.32, .38, .62], gnd: [.17, .13, .10], ex: 1.25, night: .30, s: [[.40, .33, .47], [1.75, .70, .26], [.17, .23, .45], [.60, .38, .38], [.040, .095, .27], [1.4, .52, .15], [2.4, 1.0, .32], [2.4, 1.05, .52], [1.7, .98, .72], [.34, .28, .40], [.24, .29, .46], [50, 24, 8], [4.5, 2.1, .7], [.75, .36, .16]] },
  { el: 14, sun: [6.6, 3.75, 1.75], sky: [.40, .53, .86], gnd: [.24, .19, .12], ex: 1, night: 0, s: [[.52, .47, .58], [1.55, .82, .36], [.22, .33, .58], [.52, .47, .46], [.055, .14, .36], [1.35, .62, .20], [2.6, 1.3, .48], [2.5, 1.42, .80], [2.35, 1.75, 1.25], [.42, .38, .50], [.36, .44, .64], [60, 36, 15], [5, 2.9, 1.2], [.85, .48, .22]] },
  { el: 34, sun: [6.0, 5.0, 3.75], sky: [.50, .68, 1.02], gnd: [.30, .27, .19], ex: .72, night: 0, s: [[.62, .74, .92], [.95, .95, .92], [.25, .43, .80], [.42, .56, .82], [.075, .20, .54], [.8, .7, .5], [1.6, 1.35, 1.0], [2.5, 2.25, 1.95], [2.6, 2.45, 2.2], [.55, .60, .72], [.50, .60, .82], [70, 60, 45], [4.2, 3.6, 2.7], [.45, .38, .27]] },
];
const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), dir = (v, az, el) => v.set(Math.sin(az * D2R) * Math.cos(el * D2R), Math.sin(el * D2R), -Math.cos(az * D2R) * Math.cos(el * D2R)).normalize();
export const DAY = { mode: "auto", el: 14, az: 258, night: 0, ex: 1, month: 6, day: 1, hour: 18, key: "" };
export function setTime(mode, now = new Date()) {
  const a = austin(now), s = mode === "auto" ? sunAt(now) : { morning: { el: 17, az: 112 }, noon: { el: 52, az: 176 }, golden: { el: 14, az: 258 }, dusk: { el: -3.6, az: 249 }, night: { el: -30, az: 280 }, sunset: { el: 6, az: 262 }, bats: { el: 0, az: 258 } }[mode] || { el: 14, az: 258 };
  Object.assign(DAY, { mode, el: s.el, az: s.az, month: a.month, day: a.day, hour: mode === "auto" ? a.hour : { morning: 9, noon: 13, golden: 18, dusk: 19.5, night: 21, sunset: 18.6, bats: 19.2 }[mode] });
  let i = 0; while (i < K.length - 2 && s.el > K[i + 1].el) i++; const p = K[i], q = K[i + 1], k = Math.max(0, Math.min(1, (s.el - p.el) / (q.el - p.el)));
  /* low in the morning the air is cleaner: the same light, a little less orange */
  const am = mode === "morning" || (mode === "auto" && s.az < 180) ? .16 : 0, cool = c => { const l = (c[0] + c[1] + c[2]) / 3; return c.map(v => v + (l - v) * am); };
  U.uSunCol.value.set(...cool(mix(p.sun, q.sun, k))); U.uSkyAmb.value.set(...mix(p.sky, q.sky, k)); U.uGndAmb.value.set(...mix(p.gnd, q.gnd, k)); U.uSky.value.forEach((v, j) => v.set(...cool(mix(p.s[j], q.s[j], k)))); DAY.ex = p.ex + (q.ex - p.ex) * k; DAY.night = U.uNight.value = p.night + (q.night - p.night) * k;
  dir(U.uSunSky.value, s.az, Math.max(-8, s.el)); if (s.el > -2.5) dir(SUN, s.az, Math.max(5, s.el)); else dir(SUN, 205, 42);
  DAY.key = [SUN.x, SUN.y, SUN.z].map(v => v.toFixed(2)).join(); return DAY;
}
/* the tree on the tower stands from the end of November to New Year's Day; bats are here from about March to October */
export const treeUp = () => DAY.month === 12 || (DAY.month === 11 && DAY.day >= 29) || (DAY.month === 1 && DAY.day === 1);
export const batsOut = () => DAY.month >= 3 && DAY.month <= 10 && DAY.el < 3 && DAY.el > -9;
export const warmSeason = () => DAY.month >= 5 && DAY.month <= 10;
export function lightName() { return DAY.el < -7 ? "night" : DAY.el < 1 ? "dusk" : DAY.el < 20 ? (DAY.az < 180 ? "morning" : "evening") : DAY.az < 170 ? "morning" : "afternoon"; }
void THREE;
