/* Parametric plantar footprint.

   One right foot, seen as a pressure plate shows it: toes at the top, big toe
   on the left. The footprint is a sum of soft elliptical loads (heel pad,
   lateral border, five metatarsal heads, five toe pads). Every drawing of a
   foot in the directions is derived from this one field, so the sensor-plate
   canvas, the contour plate and the zone map always agree with each other.

   Units: x 0..1 across the foot, y 0..LENGTH from toe tips to heel. */

export const FOOT_LENGTH = 2.62;

export type Load = {
  id: string;
  zone: "toes" | "ball" | "arch" | "heel";
  x: number;
  y: number;
  rx: number;
  ry: number;
  /** Peak load at mid-stance, 0..1. */
  w: number;
  /** Gait window: load ramps in around `on`, peaks at `peak`, leaves by `off` (0..1 of stance). */
  on: number;
  peak: number;
  off: number;
};

export const LOADS: Load[] = [
  { id: "hallux", zone: "toes", x: 0.235, y: 0.235, rx: 0.105, ry: 0.15, w: 0.92, on: 0.52, peak: 0.86, off: 1.02 },
  { id: "toe2", zone: "toes", x: 0.43, y: 0.165, rx: 0.062, ry: 0.092, w: 0.55, on: 0.55, peak: 0.84, off: 1.0 },
  { id: "toe3", zone: "toes", x: 0.565, y: 0.205, rx: 0.058, ry: 0.086, w: 0.48, on: 0.55, peak: 0.82, off: 0.99 },
  { id: "toe4", zone: "toes", x: 0.685, y: 0.275, rx: 0.054, ry: 0.08, w: 0.4, on: 0.54, peak: 0.8, off: 0.97 },
  { id: "toe5", zone: "toes", x: 0.79, y: 0.37, rx: 0.05, ry: 0.072, w: 0.34, on: 0.52, peak: 0.78, off: 0.95 },
  { id: "met1", zone: "ball", x: 0.255, y: 0.66, rx: 0.15, ry: 0.19, w: 0.88, on: 0.3, peak: 0.72, off: 0.98 },
  { id: "met2", zone: "ball", x: 0.44, y: 0.6, rx: 0.115, ry: 0.18, w: 1.0, on: 0.28, peak: 0.7, off: 0.96 },
  { id: "met3", zone: "ball", x: 0.575, y: 0.63, rx: 0.105, ry: 0.175, w: 0.9, on: 0.26, peak: 0.66, off: 0.94 },
  { id: "met4", zone: "ball", x: 0.7, y: 0.7, rx: 0.1, ry: 0.17, w: 0.74, on: 0.24, peak: 0.62, off: 0.92 },
  { id: "met5", zone: "ball", x: 0.805, y: 0.79, rx: 0.095, ry: 0.165, w: 0.62, on: 0.2, peak: 0.56, off: 0.9 },
  { id: "lateral", zone: "arch", x: 0.735, y: 1.3, rx: 0.13, ry: 0.42, w: 0.42, on: 0.1, peak: 0.4, off: 0.78 },
  { id: "arch", zone: "arch", x: 0.56, y: 1.32, rx: 0.13, ry: 0.36, w: 0.14, on: 0.14, peak: 0.42, off: 0.74 },
  { id: "heel-m", zone: "heel", x: 0.455, y: 2.12, rx: 0.2, ry: 0.27, w: 0.95, on: -0.08, peak: 0.12, off: 0.56 },
  { id: "heel-l", zone: "heel", x: 0.6, y: 2.08, rx: 0.2, ry: 0.28, w: 0.9, on: -0.08, peak: 0.14, off: 0.58 },
];

const smooth = (a: number, b: number, t: number) => {
  const u = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return u * u * (3 - 2 * u);
};

/** Load multiplier for one pad at a moment of stance (0 heel strike .. 1 toe-off). */
export const loadAt = (load: Load, phase: number) =>
  load.w * smooth(load.on, load.peak, phase) * (1 - smooth(load.peak + (load.off - load.peak) * 0.45, load.off, phase));

/** Whole-foot print: every pad at its own peak. Used for static plates and outlines. */
export const fieldAt = (x: number, y: number, phase: number | null = null) => {
  let v = 0;
  for (const l of LOADS) {
    const dx = (x - l.x) / l.rx;
    const dy = (y - l.y) / l.ry;
    const d = dx * dx + dy * dy;
    if (d > 9) continue;
    v += (phase === null ? l.w : loadAt(l, phase)) * Math.exp(-d);
  }
  return v;
};

/** Silhouette field: the print with the medial arch filled in, for whole-foot outlines. */
export const silhouetteAt = (x: number, y: number) => {
  const dx = (x - 0.5) / 0.2;
  const dy = (y - 1.36) / 0.52;
  return fieldAt(x, y) + 0.62 * Math.exp(-(dx * dx + dy * dy));
};

/** Insole outline: the same foot, without toes. A smooth last shape for the orthotic drawing. */
export const insoleAt = (x: number, y: number) => {
  const g = (cx: number, cy: number, rx: number, ry: number) => {
    const dx = (x - cx) / rx;
    const dy = (y - cy) / ry;
    return Math.exp(-(dx * dx + dy * dy));
  };
  return g(0.47, 0.62, 0.46, 0.6) + 0.9 * g(0.55, 1.4, 0.36, 0.62) + g(0.53, 2.12, 0.36, 0.46);
};

type Pt = [number, number];

/** Marching squares over a scalar field, joined into closed SVG subpaths. */
export const contourPath = (
  fn: (x: number, y: number) => number,
  level: number,
  opts: { cols?: number; scale?: number; mirror?: boolean; ox?: number; oy?: number } = {},
) => {
  const { cols = 72, scale = 100, mirror = false, ox = 0, oy = 0 } = opts;
  const pad = 0.12;
  const x0 = -pad;
  const y0 = -pad;
  const w = 1 + pad * 2;
  const h = FOOT_LENGTH + pad * 2;
  const step = w / cols;
  const rows = Math.ceil(h / step);
  const val: number[][] = [];
  for (let j = 0; j <= rows; j++) {
    val[j] = [];
    for (let i = 0; i <= cols; i++) val[j][i] = fn(x0 + i * step, y0 + j * step) - level;
  }
  const lerp = (a: number, b: number) => a / (a - b);
  const segs: [Pt, Pt][] = [];
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const a = val[j][i];
      const b = val[j][i + 1];
      const c = val[j + 1][i + 1];
      const d = val[j + 1][i];
      const idx = (a > 0 ? 8 : 0) | (b > 0 ? 4 : 0) | (c > 0 ? 2 : 0) | (d > 0 ? 1 : 0);
      if (idx === 0 || idx === 15) continue;
      const top: Pt = [i + lerp(a, b), j];
      const right: Pt = [i + 1, j + lerp(b, c)];
      const bottom: Pt = [i + lerp(d, c), j + 1];
      const left: Pt = [i, j + lerp(a, d)];
      const push = (p: Pt, q: Pt) => segs.push([p, q]);
      switch (idx) {
        case 1: case 14: push(left, bottom); break;
        case 2: case 13: push(bottom, right); break;
        case 3: case 12: push(left, right); break;
        case 4: case 11: push(top, right); break;
        case 6: case 9: push(top, bottom); break;
        case 7: case 8: push(left, top); break;
        case 5: push(left, top); push(bottom, right); break;
        case 10: push(left, bottom); push(top, right); break;
      }
    }
  }
  const key = (p: Pt) => `${Math.round(p[0] * 1000)},${Math.round(p[1] * 1000)}`;
  const byEnd = new Map<string, number[]>();
  segs.forEach((s, n) => {
    for (const p of s) {
      const k = key(p);
      if (!byEnd.has(k)) byEnd.set(k, []);
      byEnd.get(k)!.push(n);
    }
  });
  const used = new Array(segs.length).fill(false);
  const loops: Pt[][] = [];
  for (let n = 0; n < segs.length; n++) {
    if (used[n]) continue;
    used[n] = true;
    const loop: Pt[] = [segs[n][0], segs[n][1]];
    for (;;) {
      const tail = loop[loop.length - 1];
      const next = (byEnd.get(key(tail)) ?? []).find((m) => !used[m]);
      if (next === undefined) break;
      used[next] = true;
      const [p, q] = segs[next];
      loop.push(key(p) === key(tail) ? q : p);
    }
    if (loop.length > 6) loops.push(loop);
  }
  const tx = (gx: number) => {
    const x = x0 + gx * step;
    return ((mirror ? 1 - x : x) * scale + ox).toFixed(1);
  };
  const ty = (gy: number) => ((y0 + gy * step) * scale + oy).toFixed(1);
  return loops
    .map((loop) => {
      // Smooth with quadratic midpoints so the plate reads as drawn, not gridded.
      const pts = loop.slice(0, -1);
      const n = pts.length;
      const mid = (p: Pt, q: Pt): Pt => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
      const m0 = mid(pts[n - 1], pts[0]);
      let d = `M${tx(m0[0])} ${ty(m0[1])}`;
      for (let i = 0; i < n; i++) {
        const m = mid(pts[i], pts[(i + 1) % n]);
        d += `Q${tx(pts[i][0])} ${ty(pts[i][1])} ${tx(m[0])} ${ty(m[1])}`;
      }
      return `${d}Z`;
    })
    .join("");
};
