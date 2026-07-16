// Fixed on-screen positions (in %) for the 25 coin hotspots (brief §9):
// "twenty-five ancient coins rest among the tree's roots and in hollows
// along its branches" — so positions span both the canopy (lower y%,
// branch coins) and the base (higher y%, root coins), not just one band.
// These are matched to the placeholder BanyanTree's shape; when Phase 4
// swaps in the real baked-camera video loop, re-anchor these to that
// clip's fixed camera framing.
export const COIN_POSITIONS = [
  { x: 12, y: 45 }, // branch
  { x: 20, y: 30 }, // branch
  { x: 30, y: 20 }, // branch
  { x: 38, y: 36 }, // branch
  { x: 8, y: 78 }, // root
  { x: 16, y: 74 }, // root
  { x: 26, y: 82 }, // root
  { x: 35, y: 70 }, // root
  { x: 45, y: 18 }, // branch
  { x: 55, y: 14 }, // branch
  { x: 65, y: 20 }, // branch
  { x: 75, y: 25 }, // branch
  { x: 85, y: 30 }, // branch
  { x: 92, y: 42 }, // branch
  { x: 88, y: 76 }, // root
  { x: 78, y: 84 }, // root
  { x: 68, y: 72 }, // root
  { x: 60, y: 40 }, // branch
  { x: 50, y: 48 }, // branch
  { x: 40, y: 80 }, // root
  { x: 58, y: 86 }, // root
  { x: 48, y: 30 }, // branch
  { x: 33, y: 42 }, // branch
  { x: 70, y: 36 }, // branch
  { x: 50, y: 10 }, // branch (Tale 25 — crowning position)
];
