/* Three looks for three classes of device. Phones start on low, computers on high; the game steps down by itself when frames run long. */
export const TIERS = {
  low: { name: "low", px: 1, minPx: .6, cap: 30, msaa: 2, shadow: 1024, shadowR: 26, grass: 9000, blades: 4, grassR: 20, cards: 260, nearTrees: 26, nearR: 46, atlas: 256, far: .55, bake: 1290, view: 900, refl: 0, ao: false, shafts: false, dof: true, bloom: 4, crowd: 25, props: 600 },
  mid: { name: "mid", px: 1.5, minPx: .75, cap: 60, msaa: 4, shadow: 2048, shadowR: 46, grass: 52000, blades: 5, grassR: 30, cards: 520, nearTrees: 90, nearR: 100, atlas: 512, far: .8, bake: 1720, view: 1300, refl: .35, ao: true, shafts: true, dof: true, bloom: 5, crowd: 40, props: 900 },
  high: { name: "high", px: 2, minPx: .8, cap: 60, msaa: 4, shadow: 4096, shadowR: 80, grass: 130000, blades: 5, grassR: 44, cards: 1100, nearTrees: 170, nearR: 170, atlas: 1024, far: 1, bake: 2580, view: 1800, refl: .5, ao: true, shafts: true, dof: true, bloom: 6, crowd: 60, props: 1200 },
};
export function pickTier(forced) { if (TIERS[forced]) return TIERS[forced]; const coarse = matchMedia("(pointer:coarse)").matches; const small = Math.min(screen.width, screen.height) < 820; if (coarse && small) return TIERS.low; if (coarse || (navigator.hardwareConcurrency || 4) < 6) return TIERS.mid; return TIERS.high; }
