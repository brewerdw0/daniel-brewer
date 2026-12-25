/* What you've done and what it earned. Kept on this device only. */
import { P, bit, FLAG } from "./people.js";
import { NAMES, COATS, BREEDS, BANDS } from "./buddy.js";
export const HATS = [{ id: "none", n: "No hat" }, { id: "cap", n: "Ball cap", part: P.CAP }, { id: "sun", n: "Sun hat", part: P.SUNHAT, need: "find", at: 3, how: "Find 3 photographers" }, { id: "west", n: "Western hat", part: P.WEST, need: "roll", at: 2, how: "Finish 2 rolls" }, { id: "beanie", n: "Holiday beanie", part: P.BEANIE, need: "spin", at: 1, how: "Spin under the Holiday Tree at night in December" }];
export const SHIRTS = [{ id: "teal", n: "Lake teal", c: [.06, .24, .30] }, { id: "blue", n: "Engine blue", c: [.03, .12, .46], need: "train", at: 1, how: "Ride the little train" }, { id: "green", n: "Spring green", c: [.05, .36, .24], need: "swim", at: 1, how: "Swim in Barton Springs" }, { id: "gold", n: "Paddle gold", c: [.62, .40, .03], need: "kayak", at: 1, how: "Paddle a kayak" }, { id: "orange", n: "Sunset orange", c: [.62, .20, .03], need: "bike", at: 1, how: "Rent a bike" }, { id: "blubon", n: "Bluebonnet", c: [.14, .13, .48], need: "card", at: 5, how: "Photograph 5 landmarks" }, { id: "grackle", n: "Grackle", c: [.05, .035, .085], need: "find", at: 6, how: "Find 6 photographers" }, { id: "moon", n: "Moonlight", c: [.62, .63, .66], need: "night", at: 1, how: "Find someone after dark" }];
export const DOG = { id: "dog", n: "A dog", need: "find", at: 1, how: "Find your first photographer" };
const HB = bit(P.CAP, P.SUNHAT, P.WEST, P.BEANIE);
export class Progress {
  constructor(LS) { this.LS = LS; const rd = k => { try { return JSON.parse(LS.get(k)) || {}; } catch (e) { return {}; } }; this.s = rd("did"); this.w = Object.assign({ hat: "none", shirt: "teal", coat: 0, name: 0, breed: 0, band: 0 }, rd("wear")); this.onNew = null; }
  open(i) { return !i.need || (this.s[i.need] || 0) >= i.at; }
  has(id) { return id === "dog" ? this.open(DOG) : [...HATS, ...SHIRTS].some(i => i.id === id && this.open(i)); }
  add(k, v) { const all = [DOG, ...HATS, ...SHIRTS], was = all.filter(i => this.open(i)); this.s[k] = v ?? (this.s[k] || 0) + 1; this.LS.set("did", JSON.stringify(this.s)); const got = all.filter(i => this.open(i) && !was.includes(i)); if (got.length && this.onNew) this.onNew(got); return got; }
  set(k, v) { this.w[k] = v; this.LS.set("wear", JSON.stringify(this.w)); }
  coat() { return Math.min(COATS.length - 1, this.w.coat | 0); }
  breed() { return Math.min(BREEDS.length - 1, Math.max(0, this.w.breed | 0)); }
  band() { return Math.min(BANDS.length - 1, Math.max(0, this.w.band | 0)); }
  dogLook(d) { d.c = COATS[this.coat()][1]; d.breed = this.breed(); d.band = this.band(); d.size = BREEDS[d.breed].size || 1; }
  dogName() { return NAMES[this.w.name | 0] || NAMES[0]; }
  wear(bits) { const h = HATS.find(i => i.id === this.w.hat); bits &= ~HB; return h && h.part && this.open(h) ? bits | 1 << h.part : bits; }
  dress(me) { const s = SHIRTS.find(i => i.id === this.w.shirt); me.shirt = (s && this.open(s) ? s : SHIRTS[0]).c; me.bits = this.wear(me.bits); }
  count() { const all = [DOG, ...HATS.slice(2), ...SHIRTS.slice(1)]; return [all.filter(i => this.open(i)).length, all.length]; }
}
void FLAG;
