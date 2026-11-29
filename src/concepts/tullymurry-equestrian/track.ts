/* Tullymurry Equestrian — the arena and what is ridden in it.
   Plan units are metres × 10 with A at the foot and C at the head (boards
   0..200 by 0..400). The lettering is the standard small-arena set, not a
   survey of the yard: nothing here states the size or surface of Tullymurry's
   own schools, and the numbered cross-country fences are decoration. */

type Pt = [number, number];

const r = (n: number) => Math.round(n * 100) / 100;

/** Catmull-Rom through the waypoints, emitted as cubic Béziers (no leading M). */
const spline = (pts: Pt[], before: Pt, after: Pt) => {
  const all = [before, ...pts, after];
  let d = "";
  for (let i = 1; i < all.length - 2; i++) {
    const p0 = all[i - 1];
    const p1 = all[i];
    const p2 = all[i + 1];
    const p3 = all[i + 2];
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${r(c1[0])} ${r(c1[1])} ${r(c2[0])} ${r(c2[1])} ${r(p2[0])} ${r(p2[1])}`;
  }
  return d;
};

/* Going large on the right rein, starting at A. The line sits just inside the
   boards and the corners are ridden as quarter circles. */
export const largeD =
  "M 100 388 L 42 388 A 30 30 0 0 1 12 358 L 12 42 A 30 30 0 0 1 42 12 L 158 12 A 30 30 0 0 1 188 42 L 188 358 A 30 30 0 0 1 158 388 Z";

/* In through the gate at A, turning onto the track. */
export const entryD = "M 100 436 L 100 420 Q 100 388 68 388";
/** Distance along `largeD` where the entry joins it. */
export const entryJoin = 32;

/* Circle right at E, 20 metres across. */
export const circleD = "M 12 200 A 88 88 0 1 1 188 200 A 88 88 0 1 1 12 200 Z";

/* Three-loop serpentine from C, finishing at A. */
export const serpentineD =
  "M 100 12 L 125.33 12 A 62.67 62.67 0 0 1 125.33 137.33 L 74.67 137.33 A 62.67 62.67 0 0 0 74.67 262.67 L 125.33 262.67 A 62.67 62.67 0 0 1 125.33 388 L 100 388";

/* Cross-country: out of the gate at A, a loop through the field, home again. */
const course: Pt[] = [
  [100, 436],
  [152, 588],
  [228, 668],
  [340, 726],
  [392, 856],
  [312, 1000],
  [158, 1066],
  [0, 1012],
  [-138, 902],
  [-172, 742],
  [-98, 630],
  [22, 590],
  [100, 436],
];
export const courseD = `M 100 436${spline(course, [100, 372], [100, 372])} Z`;

/** Fence index into `course`, with the side its number board stands on. */
const fenceStops: { at: number; side: 1 | -1 }[] = [
  { at: 1, side: -1 },
  { at: 3, side: -1 },
  { at: 5, side: -1 },
  { at: 7, side: 1 },
  { at: 9, side: -1 },
  { at: 11, side: 1 },
];

export const fences = fenceStops.map((stop, idx) => {
  const prev = course[stop.at - 1];
  const next = course[stop.at + 1];
  const here = course[stop.at];
  const angle = (Math.atan2(next[1] - prev[1], next[0] - prev[0]) * 180) / Math.PI;
  return { n: idx + 1, x: here[0], y: here[1], angle: r(angle), side: stop.side };
});

export const waterAt: Pt = course[6];

/** Where each marker stands: which board (plan orientation) and how far from C. */
export interface Marker {
  letter: string;
  side: "foot" | "near" | "head" | "off";
  /** Fraction of the long side measured from the C end. */
  v: number;
  /** Plan point on the track beside the marker, for the rider to make for. */
  at: Pt;
}

export const markers: Marker[] = [
  { letter: "A", side: "foot", v: 1, at: [100, 388] },
  { letter: "K", side: "near", v: 0.85, at: [12, 340] },
  { letter: "E", side: "near", v: 0.5, at: [12, 200] },
  { letter: "H", side: "near", v: 0.15, at: [12, 60] },
  { letter: "C", side: "head", v: 0, at: [100, 12] },
  { letter: "M", side: "off", v: 0.15, at: [188, 60] },
  { letter: "B", side: "off", v: 0.5, at: [188, 200] },
  { letter: "F", side: "off", v: 0.85, at: [188, 340] },
];
