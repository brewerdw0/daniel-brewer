/* Real places, named as the map data names them (OpenStreetMap / Overture Maps), with their mapped positions.
   card: true = a landmark the player can photograph for the album. at: where to stand after "go here". Lower pr = drawn first on the map. */
import { F, LM, pip, world } from "./data.js";
export const PLACES = [
  { id: "tower", n: "Moonlight Tower", x: -210.7, z: 45.8, y: 24, pr: 1, card: true },
  { id: "pool", n: "Barton Springs Pool", x: -190, z: 326, y: 0, pr: 0, card: true },
  { id: "theater", n: "Zilker Hillside Theater", x: -333, z: 260, y: 3, pr: 1, card: true },
  { id: "eagle", n: "Zilker Eagle station", x: -121, z: 264, y: 2, pr: 2, card: true },
  { id: "louneff", n: "Lou Neff Point", x: 697, z: -46, y: 2, pr: 1, card: true },
  { id: "rocks", n: "Limestone outcrop", x: 92, z: -114, y: 1.5, pr: 3, card: true },
  { id: "bridge", n: "Barton Springs Road bridge", x: 352, z: 198, y: 0, pr: 2, card: true },
  { id: "volley", n: "Sand volleyball courts", x: 53, z: -222, y: 1.5, pr: 3, card: true },
  { id: "taniguchi", n: "Isamu Taniguchi garden", x: -251, z: -234, y: 1, pr: 3, card: true },
  { id: "cabin", n: "Swedish Log Cabin", x: -323.5, z: -267.5, y: 2, pr: 3, card: true },
  { id: "philos", n: "Philosophers' Rock", x: -183, z: 281, y: 1, pr: 4, card: true },
  { id: "eliza", n: "Eliza Spring", x: -106.5, z: 278, y: 0, pr: 3, card: true },
  { id: "oldmill", n: "Old Mill Spring", x: 86, z: 361, y: 0, pr: 3, card: true },
  { id: "play", n: "Zilker Playground", x: -43, z: 234, y: 1.5, pr: 3, card: true },
  { id: "trailbridge", n: "Trail bridge at the creek mouth", x: 460, z: 144, y: 0, pr: 3, card: true },
  { id: "weir", n: "Weir above the pool", x: -382, z: 350, y: 0, pr: 4, card: true },
  { id: "disc", n: "Disc golf course", x: -654, z: -12, y: 1, pr: 3 },
  { id: "lawn", n: "Great Lawn", x: 215, z: -78, pr: 0 },
  { id: "garden", n: "Zilker Botanical Garden", x: -330, z: -335, pr: 1 },
  { id: "umlauf", n: "Umlauf Sculpture Garden", x: 273, z: 391, pr: 3 },
  { id: "wright", n: "Wright Field", x: 180, z: 372, pr: 4 },
  { id: "nature", n: "Austin Nature & Science Center", x: -415, z: -589, pr: 2 },
  { id: "deep", n: "Deep Eddy Pool", x: -404, z: -880, pr: 3 },
  { id: "spy", n: "Greenbelt access, Spyglass", x: -1776, z: 946, y: 1, pr: 2 },
  { id: "bend", n: "Creek bend", x: -1560, z: 762, y: 0, pr: 3, soft: true },
  { id: "skunk", n: "Skunk Hollow Creek", x: -2180, z: 1262, y: 0, pr: 2 },
  { id: "bhills", n: "Barton Hills Elementary School", x: -1350, z: 1380, pr: 3 },
  { id: "butler", n: "Butler Shores", x: 700, z: 90, pr: 3 },
];
export const AREAS = [{ n: "Lady Bird Lake", x: 330, z: -335, a: .42 }, { n: "Lady Bird Lake", x: -330, z: -760, a: .72 }, { n: "Barton Creek", x: 205, z: 292, a: -.32 }, { n: "Barton Creek", x: -760, z: 412, a: -.18 }, { n: "Barton Creek", x: -1470, z: 880, a: 1.3 }, { n: "Barton Creek Greenbelt", x: -1010, z: 560, a: -.2, green: 1 }, { n: "Barton Creek Greenbelt", x: -1880, z: 1290, a: -.45, green: 1 }, { n: "Zilker Park", x: -420, z: 70, a: 0, green: 1 }];
export const CARDS = PLACES.filter(p => p.card);
export const nearestPlace = (x, z, max = 1e9) => { let b = null, bd = max; for (const p of PLACES) { if (/^(lawn|garden|umlauf|wright|nature|deep|bhills|butler|skunk)$/.test(p.id)) continue; const d = Math.hypot(p.x - x, p.z - z); if (d < bd) { bd = d; b = p; } } return b && { p: b, d: bd }; };
/* "the Moonlight Tower", but "Eliza Spring" */
export const theName = p => /^(Zilker Hill|Zilker Play|Zilker Eagle|Moon|Isamu|Swedish|Barton Springs Road|Greenbelt)/.test(p.n) ? "the " + p.n.replace(/^Greenbelt access, /, "Greenbelt access at ") : /^(Lime|Sand|Trail|Weir|Creek|Disc)/.test(p.n) ? "the " + p.n[0].toLowerCase() + p.n.slice(1) : p.n;
const DIR = ["north", "northeast", "east", "southeast", "south", "southwest", "west", "northwest"];
export const compass = (dx, dz) => DIR[Math.round(((Math.atan2(dx, -dz) + 6.2832) % 6.2832) / (Math.PI / 4)) % 8];
/* plain words for a part of the map */
export function areaName(x, z) {
  if (F.garden.some(p => pip(p, x, z))) return "Zilker Botanical Garden"; if (x < -1150) return "the Barton Creek Greenbelt, a long way upstream"; if (x < -400 && z > 230) return "the Barton Creek Greenbelt, not far above the pool";
  if (x > -345 && x < 0 && z > 262) return "Barton Springs"; if (F.lawn.some(p => pip(p, x, z)) && world.waterD(x, z) < -70) return "the Great Lawn"; if (z < -20 && world.waterD(x, z) > -95) return "the lake shore"; if (x > 60 && z > 60) return "lower Barton Creek, below the pool"; if (x < -430) return "the west side of Zilker, toward MoPac"; return "the middle of Zilker, between the lake road and the pool";
}
/* streets and trails to label on the map */
export const ROADNAMES = ["Barton Springs Road", "South Mopac Expressway", "North Mopac Expressway", "Andrew Zilker Road", "Lou Neff Road", "Stratford Drive", "William Barton Drive", "Azie Morton Road", "Barton Hills Drive", "Barton Skyway", "Spyglass Drive", "Toomey Road", "Rollingwood Drive", "Bee Caves Road", "Wallingwood Drive", "West Cesar Chavez Street", "South Lamar Boulevard", "Nature Center Drive", "Zilker Clubhouse Road", "Columbus Drive", "Rabb Road", "Homedale Drive", "Bluebonnet Lane"];
export const TRAILNAMES = { "Ann & Roy Butler Hike and Bike Trail": "Butler Hike & Bike Trail", "Barton Creek Greenbelt & Violet Crown Trail": "Greenbelt / Violet Crown Trail", "Zilker Eagle": "Zilker Eagle", "Zilker Metro Loop": "Zilker Metro Loop", "Greenbelt East Trail": "Greenbelt East Trail", "Stratford Trail": "Stratford Trail" };
void LM;
