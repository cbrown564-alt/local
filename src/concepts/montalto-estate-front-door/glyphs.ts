/* The Montalto glyph library: every drawing the pages use beyond photography.

   One grammar, so sixty-odd drawings read as one hand:

   - A single line weight with round ends, never a filled shape. Glyphs keep
     that weight at any size (MfGlyph sets a non-scaling stroke), so a mark at
     20px and an emblem at 64px sit together.
   - One seed. Each glyph carries exactly one filled dot: the map pin, the
     status dot and the route's origin are already dots, so the glyphs take the
     same mark. It is the door knob, the bloom, the flame, the low sun, and on
     the figures it is the visitor's head. It takes the colour of the
     experience it stands in; the line stays ink.
   - Arcs before angles. The estate's own shapes are round-headed: the
     footbridge, the courtyard door, the garden gate, the floral arch, the
     fanlight over the front door. Wherever a subject allows it is built from
     that arch, down to the figures, which are arches with a seed for a head.
   - Shared parts. Leaves, water, arches and fronds are drawn by the helpers
     below, so the leaf on the wedding arch is the leaf on the seedling.

   Two levels of detail share the grammar. `sm` is drawn on a 24 unit grid for
   use at 18 to 28px: facts, tags and wayfinding. `lg` is drawn on a 48 unit
   grid for 40px and up: the five experiences and the places within them.
   A glyph may have either or both; MfGlyph picks by the size asked for.

   Every glyph is decoration. MfGlyph marks each one aria-hidden: the words
   beside it carry the meaning. */

/* ---------------------------------------------------------------------------
   Drawing helpers
   --------------------------------------------------------------------------- */

const n = (value: number) => String(Math.round(value * 100) / 100);
const rad = (deg: number) => (deg * Math.PI) / 180;

type Pt = [number, number];

/** A point on a circle. Angles run clockwise from three o'clock, as SVG's do. */
const polar = (cx: number, cy: number, r: number, deg: number): Pt => [
  cx + r * Math.cos(rad(deg)),
  cy + r * Math.sin(rad(deg)),
];

const path = (d: string) => `<path d="${d}"/>`;
const ring = (cx: number, cy: number, r: number) => `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}"/>`;
/** The one filled mark in a glyph. */
const seed = (cx: number, cy: number, r: number) => `<circle class="s" cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}"/>`;

/** A leaf from its stalk to its tip: two bowed strokes that meet at both ends. */
const leaf = (bx: number, by: number, tx: number, ty: number, belly = 0.5) => {
  const mx = (bx + tx) / 2;
  const my = (by + ty) / 2;
  const ox = -(ty - by) * belly;
  const oy = (tx - bx) * belly;
  return `M${n(bx)} ${n(by)}Q${n(mx + ox)} ${n(my + oy)} ${n(tx)} ${n(ty)}Q${n(mx - ox)} ${n(my - oy)} ${n(bx)} ${n(by)}`;
};

/** Still water: a run of shallow waves. `half` is the length of one crest. */
const ripple = (x: number, y: number, crests: number, half = 2.5, rise = 1) =>
  `M${n(x)} ${n(y)}q${n(half / 2)} ${n(-2 * rise)} ${n(half)} 0${`t${n(half)} 0`.repeat(crests - 1)}`;

/** The estate's round-headed opening: two posts and a semicircle between. */
const arch = (x1: number, x2: number, spring: number, base: number) => {
  const r = (x2 - x1) / 2;
  return `M${n(x1)} ${n(base)}V${n(spring)}a${n(r)} ${n(r)} 0 0 1 ${n(2 * r)} 0V${n(base)}`;
};

/** Part of a circle, clockwise from `from` to `to` in degrees. */
const arc = (cx: number, cy: number, r: number, from: number, to: number) => {
  const [x1, y1] = polar(cx, cy, r, from);
  const [x2, y2] = polar(cx, cy, r, to);
  return `M${n(x1)} ${n(y1)}A${n(r)} ${n(r)} 0 ${to - from > 180 ? 1 : 0} 1 ${n(x2)} ${n(y2)}`;
};

/** Strokes fanning from a centre, between two radii. */
const spokes = (cx: number, cy: number, r0: number, r1: number, angles: number[]) =>
  angles
    .map((deg) => {
      const [x1, y1] = polar(cx, cy, r0, deg);
      const [x2, y2] = polar(cx, cy, r1, deg);
      return `M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}`;
    })
    .join("");

/** A flower seen face on: rounded petals around a centre. */
const petals = (cx: number, cy: number, count: number, r0: number, r1: number, turn = -90, spread = 0.62) => {
  const step = 360 / count;
  let d = "";
  for (let i = 0; i < count; i += 1) {
    const a = turn + i * step;
    const [x1, y1] = polar(cx, cy, r0, a - step * 0.3);
    const [x2, y2] = polar(cx, cy, r0, a + step * 0.3);
    const [c1x, c1y] = polar(cx, cy, r1 * 1.18, a - step * spread);
    const [c2x, c2y] = polar(cx, cy, r1 * 1.18, a + step * spread);
    d += `M${n(x1)} ${n(y1)}C${n(c1x)} ${n(c1y)} ${n(c2x)} ${n(c2y)} ${n(x2)} ${n(y2)}`;
  }
  return d;
};

/** A candle flame, from its base. */
const flame = (x: number, y: number, h = 5) =>
  `M${n(x)} ${n(y)}c${n(-h * 0.36)} ${n(-h * 0.28)} ${n(-h * 0.28)} ${n(-h * 0.62)} 0 ${n(-h)}c${n(h * 0.28)} ${n(h * 0.38)} ${n(h * 0.36)} ${n(h * 0.72)} 0 ${n(h)}z`;

/** A fern frond: a bowed rib with paired pinnae that shorten toward the tip. */
const frond = (
  x0: number,
  y0: number,
  cx: number,
  cy: number,
  x1: number,
  y1: number,
  pairs: number,
  reach: number,
  bare = 0.16,
) => {
  let d = `M${n(x0)} ${n(y0)}Q${n(cx)} ${n(cy)} ${n(x1)} ${n(y1)}`;
  for (let i = 0; i < pairs; i += 1) {
    const t = bare + ((1 - bare) * (i + 0.5)) / (pairs + 0.4);
    const u = 1 - t;
    const px = u * u * x0 + 2 * u * t * cx + t * t * x1;
    const py = u * u * y0 + 2 * u * t * cy + t * t * y1;
    const along = Math.atan2(2 * u * (cy - y0) + 2 * t * (y1 - cy), 2 * u * (cx - x0) + 2 * t * (x1 - cx));
    /* Longest a third of the way up, as a frond is. */
    const len = reach * (0.42 + 0.58 * Math.sin(Math.PI * Math.min(1, t * 1.15 + 0.12))) * (1 - t * 0.35);
    for (const side of [-1, 1]) {
      const out = along + side * rad(62);
      const tipX = px + Math.cos(out) * len;
      const tipY = py + Math.sin(out) * len;
      /* Each pinna bows toward the tip of the frond. */
      const bowX = px + Math.cos(out) * len * 0.55 + Math.cos(along) * len * 0.22;
      const bowY = py + Math.sin(out) * len * 0.55 + Math.sin(along) * len * 0.22;
      d += `M${n(px)} ${n(py)}Q${n(bowX)} ${n(bowY)} ${n(tipX)} ${n(tipY)}`;
    }
  }
  return d;
};

/* ---------------------------------------------------------------------------
   The glyphs
   --------------------------------------------------------------------------- */

export interface GlyphDef {
  /** Drawn on a 24 unit grid, for 18 to 28px. */
  sm?: string;
  /** Drawn on a 48 unit grid, for 40px and up. */
  lg?: string;
}

const GLYPH_DEFS = {
  /* -- The estate and its five experiences --------------------------------- */

  /* Montalto House across the lake: the view the cover opens on. */
  estate: {
    sm: [
      path("M4.5 9h15M6.5 9l1.8-3.5h7.4L17.5 9M6 9v8M18 9v8"),
      path("M9 11.5v2M12 11.5v2M15 11.5v2M9 15v2M15 15v2"),
      path("M3 17h18"),
      path(ripple(6.5, 20.5, 5, 2.2, 0.8)),
      seed(12, 15.6, 1.2),
    ].join(""),
    lg: [
      path("M10 18h28M13 18l3-6h16l3 6"),
      path("M18.5 12V8.5h3V12M26.5 12V8.5h3V12"),
      path("M12 18v13M36 18v13"),
      path("M16 21.5v3M20 21.5v3M24 21.5v3M28 21.5v3M32 21.5v3"),
      path("M16 27v4M20 27v4M28 27v4M32 27v4"),
      path("M22.5 31v-2.8a1.5 1.5 0 0 1 3 0V31"),
      path("M5 31h38"),
      path(ripple(9, 36, 3) + ripple(21, 36, 7) + ripple(14, 40.5, 8)),
      seed(40, 9.5, 2.2),
    ].join(""),
  },

  /* The timber footbridge on the Lost Garden Trail. */
  trails: {
    sm: [
      path("M3 16.5q9-6.5 18 0M4.5 12.5q7.5-5 15 0"),
      path("M4.5 11v5M19.5 11v5M12 10v3.2"),
      path(ripple(5.5, 20.5, 6, 2.2, 0.8)),
      seed(18, 5, 1.4),
    ].join(""),
    lg: [
      path("M5 31q19-11 38 0M7 25q17-10 34 0"),
      path("M7 22.5V30M41 22.5V30M15.5 21.3v5.3M24 20v5.5M32.5 21.3v5.3"),
      path(ripple(8, 37, 4) + ripple(24, 37, 6) + ripple(14, 41.5, 8)),
      seed(37, 11, 2.2),
    ].join(""),
  },

  /* The gate into the Walled Garden. */
  gardens: {
    sm: [
      path(arch(7.5, 16.5, 12, 20.5)),
      path("M2.5 9.5h4.6M16.9 9.5h4.6M2.5 20.5h5M16.5 20.5h5"),
      path("M12 20.5v-4"),
      seed(12, 14.6, 1.4),
    ].join(""),
    lg: [
      path(arch(17, 31, 24, 40)),
      path(arc(24, 24, 10, 180, 360)),
      path("M4 22h10.2M33.8 22h10.2M4 40h13M31 40h13"),
      path("M6 27.5h5M9.5 33.5h4.5M5.5 36.5h3M37 27.5h5M34 33.5h4.5M39.5 36.5h3"),
      path("M24 40v-9"),
      path(leaf(24, 37, 20, 34) + leaf(24, 35, 28, 32)),
      seed(24, 28.6, 2.2),
    ].join(""),
  },

  /* The stoneware teapot on the courtyard table. */
  cafe: {
    sm: [
      path("M8.7 10.8c-2.1.9-3.4 2.6-3.4 4.6 0 2.9 2.8 4.8 6.9 4.8s6.9-1.9 6.9-4.8c0-2-1.3-3.7-3.4-4.6"),
      path("M8.7 10.8h7M9.7 10.8c.4-1.6 1.3-2.4 2.5-2.4s2.1.8 2.5 2.4"),
      path("M5.5 16.8c-2-.4-2.3-2.2-2.8-4.1l-.7-1.8"),
      path("M18.9 13c2.2-.6 3.6.3 3.6 2s-1.8 2.9-3.9 2.3"),
      seed(12.2, 6.3, 1.3),
    ].join(""),
    lg: [
      path("M16.5 21.8c-3.8 1.6-6 4.6-6 8.2 0 5.3 5 9 12.5 9s12.5-3.7 12.5-9c0-3.6-2.2-6.6-6-8.2"),
      path("M16.5 21.8h13M17.5 21.8c1-3 3-4.7 5.5-4.7s4.5 1.7 5.5 4.7"),
      path("M10.9 32.8c-4-.6-4.8-4.3-5.6-7.3-.4-1.6-1-2.9-1.8-4l3.2-1.1c1 1.3 1.6 2.8 2.1 4.3.4 1.2 1.2 2.1 2.3 2.6"),
      path("M34.8 25.6c4.5-1.5 8.2.4 8.2 4.4s-4 6.5-8.5 5"),
      path("M17.5 42h11"),
      path("M6 16.5c-1.5-1.5 1.5-3 0-5"),
      seed(23, 14.2, 2.1),
    ].join(""),
  },

  /* The floral arch a couple stands beneath. */
  weddings: {
    sm: [
      path(arch(6.5, 17.5, 11, 20.5)),
      path("M3 20.5h18"),
      path(leaf(6.5, 15.5, 3.2, 13.6) + leaf(7.4, 8.2, 4.6, 5.6) + leaf(17.5, 15.5, 20.8, 13.6) + leaf(16.6, 8.2, 19.4, 5.6)),
      seed(12, 5.5, 1.4),
    ].join(""),
    lg: [
      path(arch(12, 36, 24, 41)),
      path("M6 41h36"),
      path(
        leaf(12, 33, 6.5, 30.5) +
          leaf(12, 26.5, 7, 22.5) +
          leaf(14.2, 17.1, 9.2, 13.8) +
          leaf(19.4, 12.9, 17.2, 7.6) +
          leaf(36, 33, 41.5, 30.5) +
          leaf(36, 26.5, 41, 22.5) +
          leaf(33.8, 17.1, 38.8, 13.8) +
          leaf(28.6, 12.9, 30.8, 7.6),
      ),
      path(leaf(12, 29.5, 15.6, 27) + leaf(36, 29.5, 32.4, 27)),
      ring(12, 37, 1.7),
      ring(36, 37, 1.7),
      seed(24, 12, 2.4),
    ].join(""),
  },

  /* The front door of Montalto House under its fanlight. */
  corporate: {
    sm: [
      path(arch(7, 17, 10.5, 20.5)),
      path("M7 10.5h10M12 10.5v10"),
      path(spokes(12, 10.5, 0, 5, [225, 270, 315])),
      path("M4 20.5h16"),
      seed(14.3, 15.5, 1.2),
    ].join(""),
    lg: [
      path(arch(13, 35, 21, 40)),
      path(arch(17, 31, 21, 40)),
      path("M17 21h14M24 21v19"),
      path(arc(24, 21, 2.4, 180, 360) + spokes(24, 21, 2.4, 7, [210, 240, 270, 300, 330])),
      path("M10 40h28M7 43.5h34"),
      seed(26.7, 31, 1.7),
    ].join(""),
  },

  /* The fingerpost at the trail head. */
  visit: {
    sm: [
      path("M12 5.2v1.3M12 10.5v1.5M12 16v5"),
      path("M10.5 6.5h6.5l2 2-2 2h-6.5zM13.5 12h-6.5l-2 2 2 2h6.5z"),
      path("M8.5 21h7"),
      seed(12, 3.6, 1.3),
    ].join(""),
    lg: [
      path("M24 9.5v2.5M24 19v3M24 29v14.5"),
      path("M20.5 12h15l3.5 3.5-3.5 3.5h-15zM27.5 22h-15l-3.5 3.5 3.5 3.5h15z"),
      path("M25 15.5h8M15 25.5h8"),
      path("M15 43.5h18M18.5 43.5l-1.5-3.5M29.5 43.5l1.5-3.5"),
      seed(24, 7, 2.2),
    ].join(""),
  },

  /* -- Trails ---------------------------------------------------------------- */

  /* The Garden Walk: azaleas and rhododendrons in bloom. */
  azalea: {
    lg: [
      path(petals(24, 17, 5, 3.6, 14.5)),
      path("M24 22c.5 7-.5 14-2.5 21"),
      path(leaf(23.8, 33.5, 13, 31) + leaf(23.2, 37.5, 34, 35)),
      seed(24, 17, 2.3),
    ].join(""),
  },

  /* The Lake Trail: wildfowl on the estate water. */
  lake: {
    lg: [
      path("M16 31.5c2.5 2 6 3 10.5 3 6 0 10.5-3 11.5-8.5-3 1.8-5.5 1.2-8-.5-3-2-6.5-2.2-9.7.7"),
      path("M16 31.5c-1.5-2-2-4.5-1.5-7.5.5-3.3 1.8-5.7 1.3-8.2-.3-1.2-1.5-1.5-2.8-1.1l-4.5 1.3 3.8-2.8c1.8-1.3 4.2-1.2 5.5.3 1.6 1.9 1.3 4.3.8 6.8-.5 2.5-.4 4.7 1.7 5.9"),
      path("M25 29c2.5 1.3 6 1.2 9-.6"),
      path(ripple(4, 38.5, 3) + ripple(30, 38.5, 5) + ripple(11, 42.5, 9)),
      seed(37, 12, 2.2),
    ].join(""),
  },

  /* The Lost Garden Trail: the glasshouse, with the garden growing back out. */
  glasshouse: {
    lg: [
      path("M8 40h32M10 40V26L24 13.5 38 26v14M10 26h28"),
      path("M17 19.8V40M31 19.8V40M24 13.5V40M10 33h28"),
      path(leaf(38, 31, 44, 27.5) + leaf(10, 36.5, 4.5, 33.5)),
      seed(24, 10.6, 2.1),
    ].join(""),
  },

  /* The Woodland Trail: beech beside Douglas fir. */
  woodland: {
    lg: [
      ring(15, 19, 8.6),
      path("M15 23v18M15 31.5l-4-4M15 28l3.5-3.5"),
      path("M33.5 7l-5.5 8.5h3L25.5 24H29l-5 8.5h19l-5-8.5h3.5L36 15.5h3zM33.5 32.5V41"),
      path("M5 41h14.5M23.5 41H43"),
      seed(21.5, 37.6, 1.9),
    ].join(""),
  },

  /* The History Trail: rolling parkland and the long view. */
  parkland: {
    lg: [
      path("M4 31c5-8.5 12-10.5 19-5.5"),
      path("M16 35c6-10.5 17.5-12.5 28-3.5"),
      path("M4 39.5c9-3.5 18-4.2 27-2.2"),
      path("M26.5 44c-1.5-2 2.5-3 1.5-5.2M27.2 36.2c-.8-1.7 1.3-2.8.9-4.5"),
      path("M9.5 24.8v-3.3l2.3-1.9 2.3 1.9v2"),
      ring(35.5, 22, 2.8),
      path("M35.5 24.8v2.7"),
      seed(38.5, 10.5, 2.2),
    ].join(""),
  },

  /* -- Gardens --------------------------------------------------------------- */

  /* The Alpine Garden: small flowers among stone. */
  alpine: {
    lg: [
      path("M5 40l4.5-9.5 7-2.5 6 5.5L25 40M23.5 35.3l3.2-7.3 9-1 6 8.5 1.3 4.5"),
      path("M3 40h42M16.5 28l-2 6M35.7 27l-2.5 7"),
      path("M12.5 29.3c0-3-.5-5-1.5-7.3M19 29.8c0-5 .5-9 2-12.3M30.5 27.5c0-3 .5-5 1.5-7"),
      path(petals(10.5, 19, 5, 1, 3.1) + petals(32.5, 17.6, 5, 1, 3.1)),
      path(petals(21.5, 14, 5, 1.6, 3.6)),
      seed(21.5, 14, 1.7),
    ].join(""),
  },

  /* The Winter Garden: a Christmas rose under frost. */
  hellebore: {
    lg: [
      path(petals(27, 19.5, 5, 4, 13.5, -90, 0.74)),
      ring(27, 19.5, 3.3),
      path("M22.5 28.5c-1.8 4.5-2.5 9.5-2.5 14.5"),
      path(leaf(20.4, 37, 10.5, 32) + leaf(20.2, 39, 9.5, 39.5) + leaf(20.8, 35.5, 29, 35.5)),
      path("M9.5 7.5v7M6.5 9.3l6 3.5M12.5 9.3l-6 3.5"),
      seed(27, 19.5, 2.1),
    ].join(""),
  },

  /* The Lost Garden: a gravel path found again under the ferns. */
  fernpath: {
    lg: [
      path("M14 44c2-8 12.5-9.5 11.5-16.5-.5-3.5-3.5-5-3-9"),
      path("M30 44c1-6 6.5-9 4.5-16.5-1-3.5-6-4.8-6.3-8.5"),
      path(frond(3.5, 37, 6, 15, 23, 9.5, 6, 5.6)),
      path(frond(45, 33, 44, 22, 34.5, 15.5, 4, 4.6)),
      seed(25.2, 15, 2.1),
    ].join(""),
  },

  /* -- The Café -------------------------------------------------------------- */

  cup: {
    sm: [
      path("M5 9.5h11c0 5.5-2 9-5.5 9S5 15 5 9.5z"),
      path("M15.8 11c2.2-.3 3.7.7 3.7 2.3s-1.8 2.7-4.3 2.5"),
      path("M3.5 21h14"),
      path("M8.5 6.5c-1-1 1-2 0-3.3M12.5 6.5c-1-1 1-2 0-3.3"),
      seed(10.5, 13.3, 1.2),
    ].join(""),
    lg: [
      path("M11 21h24c0 9-5 15-12 15s-12-6-12-15z"),
      path("M34.6 24c4.4-.6 7.4 1.4 7.4 4.6 0 3.2-3.6 5.4-8.6 5"),
      path("M7 40.5h32"),
      path("M18.5 16c-2-2 2-4 0-6.5M27.5 16c-2-2 2-4 0-6.5"),
      seed(23, 28.3, 2.2),
    ].join(""),
  },

  /* Afternoon Tea: the tiered stand. */
  teastand: {
    sm: [
      path("M12 5.3V19"),
      path("M8.5 9.5q3.5 1.2 7 0M6 14.3q6 1.5 12 0M3.5 19.3q8.5 1.7 17 0"),
      path("M9.5 21.8h5"),
      path(arc(8.6, 14.6, 1.5, 180, 360) + arc(15.4, 14.6, 1.5, 180, 360)),
      seed(12, 3.8, 1.3),
    ].join(""),
    lg: [
      path("M24 8.8V38.7M24 39.5v3"),
      path("M17.5 17q6.5 2 13 0M13 27.5q11 2.6 22 0M8.5 38q15.5 3 31 0"),
      path("M19.5 42.5h9"),
      path(arc(20.4, 17.5, 2.1, 180, 360) + arc(27.6, 17.5, 2.1, 180, 360)),
      path(arc(17.5, 28.4, 2.7, 180, 360) + arc(30.5, 28.4, 2.7, 180, 360)),
      path("M12 38.8v-3.4h5.5v4.2M30.5 39.6v-4.2H36v3.4"),
      seed(24, 6.5, 2.2),
    ].join(""),
  },

  /* Montalto House: a plasterwork ceiling rose. */
  rose: {
    lg: [
      ring(24, 24, 19),
      ring(24, 24, 5.2),
      path(
        [0, 45, 90, 135, 180, 225, 270, 315]
          .map((deg) => leaf(...polar(24, 24, 6.8, deg), ...polar(24, 24, 15.5, deg), 0.42))
          .join(""),
      ),
      path(spokes(24, 24, 12.5, 15.8, [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5])),
      seed(24, 24, 2.2),
    ].join(""),
  },

  /* Lunch, and a caterer's menu. */
  cloche: {
    sm: [
      path("M4.5 17.5a7.5 7.5 0 0 1 15 0M2.5 17.5h19M7 20.5h10"),
      path("M12 10V9.2"),
      seed(12, 7.5, 1.4),
    ].join(""),
  },

  /* The Deli Counter. */
  deli: {
    sm: [
      path("M3 18v-5.5l12-6.5c3.3 1.2 5.5 3.6 6 6.5V18zM3 12.5h18"),
      ring(15.5, 15.3, 1),
      seed(8.5, 15.3, 1.3),
    ].join(""),
  },

  /* Drinks and traybakes. */
  bake: {
    sm: [
      path("M6.3 13.5c-.6-3.9 2-6.3 5.7-6.3s6.3 2.4 5.7 6.3zM7.5 13.5l1.2 7.5h6.6l1.2-7.5"),
      path("M10.6 16l.3 3M13.4 16l-.3 3"),
      seed(12, 4.5, 1.3),
    ].join(""),
  },

  /* The Ice-Cream Parlour. */
  cone: {
    sm: [
      path("M7 11a5 5 0 0 1 10 0M6.5 11h11L12 21.5zM9.5 16l4.5-5M12 19l4-4.5"),
      seed(12, 4.2, 1.3),
    ].join(""),
  },

  /* The Shop. */
  basket: {
    sm: [
      path("M4.5 10.5h15l-1.8 9.5H6.3z"),
      path(arch(8, 16, 7.5, 10.5)),
      path("M9.3 13.5v4M14.7 13.5v4"),
      seed(12, 15.5, 1.3),
    ].join(""),
  },

  /* A festive sitting. */
  holly: {
    sm: [
      path(leaf(11, 12.5, 3.5, 6.5, 0.46) + leaf(13, 12.5, 20.5, 6.5, 0.46)),
      path("M11 12.5L6.5 8.9M13 12.5l4.5-3.6"),
      ring(9.6, 17, 1.7),
      ring(14.4, 17, 1.7),
      seed(12, 14.2, 1.6),
    ].join(""),
  },

  /* Grown on the estate. */
  sprout: {
    sm: [
      path("M12 20.5v-9"),
      path(leaf(12, 13.5, 5.5, 8) + leaf(12, 15.5, 18.5, 10.5)),
      path("M4.5 20.5h5M14.5 20.5h5"),
      seed(12, 20.5, 1.4),
    ].join(""),
  },

  /* -- Weddings -------------------------------------------------------------- */

  /* The ceremony. */
  rings: {
    sm: [
      path(arc(9, 14, 5, 60, 398) + arc(15, 14, 5, 240, 578)),
      seed(9, 7.3, 1.4),
    ].join(""),
    lg: [
      path(arc(18, 28, 9.5, 62, 400) + arc(30, 28, 9.5, 242, 580)),
      path("M30 8v4.5M27.8 10.2h4.4"),
      seed(18, 16.4, 2.4),
    ].join(""),
  },

  /* The drinks reception. */
  coupes: {
    lg: [
      `<g transform="rotate(14 16 30)">${path("M12 13h8c0 7-.6 12-4 13.5-3.4-1.5-4-6.5-4-13.5zM16 26.5V37M11.5 37.5h9M12.3 18h7.4")}</g>`,
      `<g transform="rotate(-14 32 30)">${path("M28 13h8c0 7-.6 12-4 13.5-3.4-1.5-4-6.5-4-13.5zM32 26.5V37M27.5 37.5h9M28.3 18h7.4")}</g>`,
      path("M19 7.5l-2-1.8M29 7.5l2-1.8"),
      seed(24, 7, 2),
    ].join(""),
  },

  /* The evening party and the first dance. */
  dance: {
    lg: [
      `<ellipse cx="15" cy="35.2" rx="4.2" ry="3.1" transform="rotate(-18 15 35.2)"/>`,
      `<ellipse class="s" cx="33" cy="31.7" rx="4.2" ry="3.1" transform="rotate(-18 33 31.7)"/>`,
      path("M19 34V13.5l18-3.5v20.5M19 18l18-3.5"),
      path("M9 9v5M6.5 11.5h5"),
    ].join(""),
  },

  /* A night in Montalto House; and a venue that is yours alone. */
  key: {
    sm: [
      ring(8, 8, 4),
      path("M10.8 10.8L20 20M15.5 15.5l2.3-2.3M18.2 18.2l2.3-2.3"),
      seed(8, 8, 1.3),
    ].join(""),
    lg: [
      `<g transform="rotate(-42 24 24)">${ring(24, 11.5, 7) + path("M20.5 20h7M24 18.5V43M24 34h7v3.5h-3.5V40H31v3h-7")}</g>`,
      `<g transform="rotate(-42 24 24)">${seed(24, 11.5, 2.3)}</g>`,
    ].join(""),
  },

  /* -- Private & Corporate --------------------------------------------------- */

  /* A meeting: three of the estate's arch figures at one table. */
  boardroom: {
    lg: [
      path(arch(19.5, 28.5, 25.5, 31) + arch(7.5, 15.5, 27, 31) + arch(32.5, 40.5, 27, 31)),
      path("M5 31h38M9.5 31v11M38.5 31v11M9.5 35h29"),
      ring(11.5, 19.3, 2.4),
      ring(36.5, 19.3, 2.4),
      seed(24, 16.8, 2.6),
    ].join(""),
  },

  /* Private dining in the house. */
  candelabra: {
    lg: [
      path("M17.5 42.5h13M24 42.5V20"),
      path("M24 30c-6 0-9.5-2.5-9.5-7.5M24 30c6 0 9.5-2.5 9.5-7.5"),
      path("M11.8 22.5h5.4M30.8 22.5h5.4M21.3 20h5.4"),
      path("M14.5 22.5v-6.5M33.5 22.5v-6.5M24 20v-7"),
      path(flame(14.5, 14) + flame(33.5, 14) + flame(24, 11)),
      seed(24, 36, 2),
    ].join(""),
  },

  /* Coach groups and guided tours. */
  coach: {
    sm: [
      path("M3 16.5V8.5a2 2 0 0 1 2-2h12.5c1.3 0 2.2.8 2.5 2l1 4v4"),
      path("M3 16.5h1.5M10 16.5h4.5M19.5 16.5H21M3 11.5h17.5M8 6.5v5M13.5 6.5v5"),
      ring(7.2, 17.2, 2),
      ring(17, 17.2, 2),
      seed(19.3, 14.3, 1),
    ].join(""),
    lg: [
      path("M6 33.5V19a3 3 0 0 1 3-3h27.5c2.5 0 4 1.5 4.6 4l1.4 6.5v7"),
      path("M6 33.5h3M18 33.5h12M39 33.5h3.5M6 25.5h35.4M14 16v9.5M22 16v9.5M30 16v9.5"),
      ring(13.5, 34, 3.7),
      ring(34.5, 34, 3.7),
      path("M4 41h8M16 41h28"),
      seed(39.6, 29.6, 1.7),
    ].join(""),
  },

  /* Film and TV location hire. */
  clapper: {
    lg: [
      `<rect x="8" y="22" width="32" height="18" rx="1.5"/>`,
      `<g transform="rotate(-15 9 22)">${`<rect x="8" y="16.5" width="32" height="5.5" rx="1"/>` + path("M15 16.5l-3 5.5M22 16.5l-3 5.5M29 16.5l-3 5.5M36 16.5l-3 5.5")}</g>`,
      path("M12.5 29h11M12.5 34h7"),
      seed(33, 31.5, 2.1),
    ].join(""),
  },

  /* School and nursery visits. */
  acorn: {
    sm: [
      path("M6 10.5c0-3 2.5-5 6-5s6 2 6 5zM7.5 10.5c0 5 2 8 4.5 10 2.5-2 4.5-5 4.5-10"),
      path("M12 5.5c0-1.5.8-2.3 2-2.8"),
      seed(10.4, 13.6, 1.2),
    ].join(""),
    lg: [
      path("M12.5 21c0-6 5-10.5 11.5-10.5S35.5 15 35.5 21z"),
      path("M14.5 21c0 9 4 15.5 9.5 19.5 5.5-4 9.5-10.5 9.5-19.5"),
      path("M24 10.5c0-3 1.5-5 4.5-6M16.5 17.5c2.3-1.8 4.7-2.7 7.5-2.7s5.2.9 7.5 2.7"),
      seed(20.5, 26.5, 2.1),
    ].join(""),
  },

  /* -- Plan Your Visit ------------------------------------------------------- */

  /* Directions. */
  compass: {
    sm: [
      path("M12 2.5l2 7.5 7.5 2-7.5 2-2 7.5-2-7.5-7.5-2 7.5-2z"),
      seed(12, 12, 1.3),
    ].join(""),
    lg: [
      path("M24 5l3.8 15.2L43 24l-15.2 3.8L24 43l-3.8-15.2L5 24l15.2-3.8z"),
      path(arc(24, 24, 13.5, 22, 68) + arc(24, 24, 13.5, 112, 158) + arc(24, 24, 13.5, 202, 248) + arc(24, 24, 13.5, 292, 338)),
      seed(24, 24, 2.2),
    ].join(""),
  },

  /* Opening hours, and how long a walk takes. */
  clock: {
    sm: [ring(12, 12, 8.5), path("M12 12V6.8M12 12l3.6 2.1"), seed(12, 12, 1.3)].join(""),
    lg: [
      ring(24, 24, 17.5),
      path("M24 24V13M24 24l7.5 4.5"),
      path(spokes(24, 24, 14, 15.5, [0, 90, 180, 270])),
      seed(24, 24, 2.2),
    ].join(""),
  },

  /* Spring and summer. */
  sun: {
    sm: [
      ring(12, 12, 4.2),
      path(spokes(12, 12, 6.8, 9.3, [0, 45, 90, 135, 180, 225, 270, 315])),
      seed(12, 12, 1.4),
    ].join(""),
  },

  /* Autumn and winter. */
  frost: {
    sm: [
      path(spokes(12, 12, 2.6, 9.5, [30, 90, 150, 210, 270, 330])),
      path(
        [30, 90, 150, 210, 270, 330]
          .map((deg) => {
            const [x, y] = polar(12, 12, 6, deg);
            const [ax, ay] = polar(12, 12, 8.3, deg - 17);
            const [bx, by] = polar(12, 12, 8.3, deg + 17);
            return `M${n(ax)} ${n(ay)}L${n(x)} ${n(y)}L${n(bx)} ${n(by)}`;
          })
          .join(""),
      ),
      seed(12, 12, 1.4),
    ].join(""),
  },

  /* A day ticket. */
  ticket: {
    sm: [
      path("M3 7.5h18v3a1.8 1.8 0 0 0 0 3.6v3H3v-3a1.8 1.8 0 0 0 0-3.6z"),
      path("M9 8.8v1.6M9 12.2v1.6M9 15.6v.5"),
      seed(15, 12.3, 1.4),
    ].join(""),
    lg: [
      path("M6 14.5h36v6.5a3.2 3.2 0 0 0 0 6.4V34H6v-6.6a3.2 3.2 0 0 0 0-6.4z"),
      path("M17 16.5v3M17 22.7v3M17 29v3"),
      path(leaf(27, 29, 34, 19.5, 0.42)),
      path("M25.2 31.2L34 19.5"),
      seed(36.5, 29.5, 2),
    ].join(""),
  },

  /* Annual Membership. */
  member: {
    sm: [
      `<rect x="3" y="6" width="18" height="12.5" rx="2"/>`,
      path(leaf(6.5, 15.5, 10.5, 9, 0.46)),
      path("M13.5 13h4.5M13.5 15.5h3"),
      seed(17, 9.5, 1.2),
    ].join(""),
  },

  /* Something to book ahead, and a date held. */
  calendar: {
    sm: [
      `<rect x="4" y="5.5" width="16" height="14.5" rx="2"/>`,
      path("M4 10h16M8.5 3.5v3.5M15.5 3.5v3.5"),
      seed(14.8, 15, 1.4),
    ].join(""),
  },

  /* Walk in: the door stands open. */
  door: {
    sm: [
      path(arch(7, 17, 9.5, 20.5)),
      path("M7 9.3l6 2.2v11l-6-2M3.5 20.5H7M13 20.5h7.5"),
      seed(11, 16.3, 1.1),
    ].join(""),
  },

  /* An enquiry, and an inbox. */
  letter: {
    sm: [
      `<rect x="3" y="6" width="18" height="12.5" rx="2"/>`,
      path("M3.5 7.2l8.5 6 8.5-6"),
      seed(12, 15.3, 1.2),
    ].join(""),
  },

  phone: {
    sm: [
      path("M5.2 4.2c-1.6 1.1-2.1 2.7-1.6 4.7 1.5 5.9 5.6 10 11.5 11.5 2 .5 3.6 0 4.7-1.6l-3.2-3.5-2.4 1.4c-2.1-1.1-4.4-3.4-5.5-5.5l1.4-2.4z"),
      seed(17, 7, 1.3),
    ].join(""),
  },

  /* A place on the estate. */
  pin: {
    sm: [
      path("M12 21.5S5.5 15.8 5.5 10a6.5 6.5 0 0 1 13 0c0 5.8-6.5 11.5-6.5 11.5z"),
      seed(12, 10, 1.9),
    ].join(""),
  },

  /* Onward: from the dot, as every route on the map starts. */
  arrow: {
    sm: [path("M7.5 12H20M15 7l5 5-5 5"), seed(4, 12, 1.4)].join(""),
  },

  /* A walk's length: a stretch of the dashed route. */
  route: {
    sm: [
      path("M6.6 17.2c1.6-.2 2.9-.9 3.7-2.1M11.7 12.4c.8-1 2-1.6 3.5-1.8M17 9.1c.9-.7 1.5-1.6 1.7-2.7"),
      ring(19, 4.3, 1.6),
      seed(4.6, 18.6, 1.5),
    ].join(""),
  },

  /* Free parking. */
  parking: {
    sm: [
      `<rect x="4.5" y="3" width="15" height="15" rx="2.5"/>`,
      path("M10 14.5v-8h2.5a2.6 2.6 0 0 1 0 5.2H10M12 18v3.5"),
      seed(12.6, 9.1, 0.9),
    ].join(""),
  },

  /* Step-free. */
  stepfree: {
    sm: [
      path(arc(10.2, 15.8, 5.3, -62, 250)),
      path("M9 7.2v6.3h5.8l2.7 5.7h2.3M9 10h4.8"),
      seed(9, 4.2, 1.6),
    ].join(""),
  },

  /* An easy gradient. */
  slope: {
    sm: [
      path("M3 19.5h18M3 19.5l18-7.5M9.5 19.5c0-1-.2-1.9-.6-2.7"),
      seed(13.7, 11.7, 1.5),
    ].join(""),
  },

  /* Steps and steeper ground. */
  steps: {
    sm: [path("M3 20.5h4.5V16H12v-4.5h4.5V7H21"), seed(18.6, 4, 1.5)].join(""),
  },

  /* Dogs on leads. */
  paw: {
    sm: [
      path("M12 12.5c-2.6 0-5 2.5-5 5 0 1.7 1.4 2.5 2.9 2.5 1 0 1.4-.5 2.1-.5s1.1.5 2.1.5c1.5 0 2.9-.8 2.9-2.5 0-2.5-2.4-5-5-5z"),
      ring(5.8, 11, 1.6),
      ring(9.6, 6.6, 1.6),
      ring(18.2, 11, 1.6),
      seed(14.4, 6.6, 1.6),
    ].join(""),
  },

  /* An adult: an arch with a seed for a head. */
  adult: {
    sm: [path(arch(7.5, 16.5, 14, 21) + "M5 21h14"), seed(12, 5.7, 2)].join(""),
  },

  child: {
    sm: [path(arch(8.7, 15.3, 17, 21) + "M5 21h14"), seed(12, 10.3, 1.7)].join(""),
  },

  /* Guest numbers. */
  guests: {
    sm: [
      path(arch(3.5, 12.5, 14.5, 21) + arch(14, 20.5, 16.5, 21)),
      ring(17.25, 9.8, 1.8),
      seed(8, 6.3, 2),
    ].join(""),
  },

  /* A gift voucher. */
  gift: {
    sm: [
      path("M3.5 11.5L11 4h8.5v8.5L12 20z"),
      path("M15.5 8c2.2-2.7 4-3.3 5.8-2.7"),
      seed(15.5, 8, 1.4),
    ].join(""),
    lg: [
      path("M7 23.5L22 8.5h17v17L24 40.5z"),
      path("M31.5 16c4-5.5 8-7 12-5.5"),
      path(leaf(19, 30, 27.5, 21.5, 0.42)),
      path("M17.5 31.5l10-10"),
      seed(31.5, 16, 2.2),
    ].join(""),
  },

  /* An estate notice. */
  notice: {
    sm: [
      `<rect x="4" y="4" width="16" height="10.5" rx="1.5"/>`,
      path("M8 14.5V21M16 14.5V21M7.5 7.5h9M7.5 10.8h4.5"),
      seed(16, 10.8, 1.1),
    ].join(""),
  },
} satisfies Record<string, GlyphDef>;

export type GlyphName = keyof typeof GLYPH_DEFS;

export const GLYPHS: Record<GlyphName, GlyphDef> = GLYPH_DEFS;

/* ---------------------------------------------------------------------------
   Ornaments: drawn to their own proportions, used whole.
   --------------------------------------------------------------------------- */

export interface OrnamentDef {
  width: number;
  height: number;
  body: string;
}

export const ORNAMENTS = {
  /* A beech sprig for the middle of a rule. */
  sprig: {
    width: 56,
    height: 16,
    body: [
      path(leaf(22, 8, 8, 8, 0.44) + leaf(34, 8, 48, 8, 0.44)),
      path("M24.5 8H3M31.5 8H53"),
      path(leaf(23.5, 6.8, 17, 2.2, 0.44) + leaf(32.5, 6.8, 39, 2.2, 0.44)),
      seed(28, 8, 2.2),
    ].join(""),
  },

  /* A fern frond, as one leans into the edge of every scene on the site. */
  fern: {
    width: 200,
    height: 240,
    body: [
      path(frond(18, 236, 10, 92, 168, 14, 17, 40, 0.1)),
      path(frond(34, 238, 96, 196, 192, 132, 11, 24, 0.14)),
      seed(170, 12, 3),
    ].join(""),
  },
} satisfies Record<string, OrnamentDef>;

export type OrnamentName = keyof typeof ORNAMENTS;
