/* Turns cast.js into a figure, and makes lookalikes that share some of the traits but never all three. */
import { person, bit, P, FLAG, LOOKS, randomPerson } from "./people.js";
export const CAST = () => window.CAST;
export function target() { const k = CAST().look, b = [P.CAMERA]; b.push({ tousled: P.TOUSLED, bun: P.BUN, long: P.LONG, short: P.SHORT }[k.hair] || P.SHORT); if (k.beard) b.push(P.BEARD); if (k.hat === "sun") b.push(P.SUNHAT); if (k.hat === "cap") b.push(P.CAP); return person({ target: true, bits: bit(...b) | (k.plaid ? FLAG.PLAID : 0) | (k.openShirt ? FLAG.OPEN : 0) | FLAG.LONGSLEEVE, shirt: k.shirt, pants: k.pants, skin: k.skin, hair: k.hairColor, gear: [0, k.yellowCamera ? 1 : 0, 0] }); }
const HAIRBITS = (1 << P.SHORT) | (1 << P.TOUSLED) | (1 << P.LONG) | (1 << P.BUN) | (1 << P.CAP) | (1 << P.SUNHAT) | (1 << P.BEARD) | (1 << P.SKIRT) | (1 << P.PACK);
export function decoy(r, i) {
  const k = CAST().look, p = randomPerson(r); p.scale = .97 + r() * .08; p.bits &= ~HAIRBITS; const same = bit({ tousled: P.TOUSLED, bun: P.BUN, long: P.LONG, short: P.SHORT }[k.hair]) | (k.hat === "sun" ? 1 << P.SUNHAT : 0);
  const shirt = () => { p.shirt = k.shirt; if (k.plaid) p.bits |= FLAG.PLAID; p.bits |= FLAG.LONGSLEEVE; }, cam = y => { p.bits |= 1 << P.CAMERA; p.gear = [p.gear[0], y ? 1 : 0, p.gear[2]]; };
  const other = 1 << (k.hair === "short" ? P.LONG : P.SHORT);
  switch (i % 6) {
    case 0: shirt(); p.bits |= same; p.kind = "nocam"; break;                      /* shirt and hair, no camera */
    case 1: cam(true); p.bits |= same; p.kind = "noshirt"; break;                   /* camera and hair, wrong shirt */
    case 2: shirt(); cam(false); p.bits |= other | (1 << P.CAP); p.kind = "blackcam"; break;
    case 3: shirt(); p.bits |= other; p.kind = "nocam"; break;
    case 4: cam(true); p.bits |= other; p.kind = "noshirt"; break;
    default: shirt(); cam(false); p.bits |= same; p.kind = "blackcam"; }
  if (p.kind === "noshirt") { p.shirt = LOOKS.shirt[(r() * 4) | 0]; p.bits &= ~(FLAG.PLAID | FLAG.OPEN); } if (r() < .5) p.bits |= 1 << P.BEARD; if (k.hat === "sun") p.bits &= ~(1 << P.BEARD); return p;
}
export const JOKES = { nocam: ["Right shirt. No camera, though.", "Dressed for it, but where's the camera?"], noshirt: ["A yellow camera, wrong shirt. Wrong photographer.", "Nice camera. Not our person."], blackcam: ["Close! That camera is black, not yellow.", "So close. Look at the camera again."], other: ["Just someone enjoying the park.", "They waved. Still not our photographer.", "Lovely portrait of a stranger."] };
