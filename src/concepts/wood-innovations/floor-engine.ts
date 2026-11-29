/* Wood Innovations — floor geometry and painter.
   One generator per laying pattern, one painter shared by the hero floor and
   the room plan. Everything drawn here is decorative: the canvases that use it
   are aria-hidden and the page's meaning stays in the DOM. */

export type Pattern = "plank" | "herringbone" | "chevron";
export type Tone = "pale" | "natural" | "smoked" | "dark";

export const PATTERNS: readonly Pattern[] = ["plank", "herringbone", "chevron"];
export const TONES: readonly Tone[] = ["pale", "natural", "smoked", "dark"];

export interface Board {
  /** Polygon as x0,y0 … x3,y3 */
  pts: number[];
  cx: number;
  cy: number;
  /** Unit vector along the board's long axis */
  ax: number;
  ay: number;
  len: number;
  wid: number;
  shade: number;
  seed: number;
  /** Row / chain index, used for racked laying edges */
  row: number;
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  /** Normalised laying order, 0 (first down) to 1 (last) */
  t: number;
}

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

type Rgb = [number, number, number];

export interface Palette {
  boards: Rgb[];
  joint: Rgb;
  grain: Rgb;
  grainAlpha: number;
}

const hex = (value: string): Rgb => {
  const n = parseInt(value.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

/** Parse a computed CSS colour (#rgb, #rrggbb, rgb(), rgba()) into channels. */
export function parseColor(value: string, fallback: Rgb = [201, 160, 109]): Rgb {
  const v = value.trim();
  if (/^#[0-9a-f]{6}$/i.test(v)) return hex(v);
  if (/^#[0-9a-f]{3}$/i.test(v)) {
    return [1, 2, 3].map((i) => parseInt(v[i] + v[i], 16)) as Rgb;
  }
  const m = v.match(/rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i);
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : fallback;
}

const blend = (a: Rgb, b: Rgb, t: number): Rgb => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

export const luminance = ([r, g, b]: Rgb): number => {
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
};

const WHITE: Rgb = [255, 250, 242];
const BLACK: Rgb = [14, 9, 4];

/** A full board palette grown from one material colour. */
export function paletteFrom(base: Rgb): Palette {
  const lum = luminance(base);
  return {
    boards: [
      base,
      blend(base, BLACK, 0.07),
      blend(base, WHITE, 0.09),
      blend(base, BLACK, 0.13),
      blend(base, WHITE, 0.04),
    ],
    joint: blend(base, BLACK, lum > 0.5 ? 0.3 : 0.5),
    grain: blend(base, BLACK, 0.55),
    grainAlpha: lum > 0.5 ? 0.16 : lum > 0.15 ? 0.24 : 0.36,
  };
}

/** The page's own ground as a floor: boards a breath away from the paper. */
export function groundPalette(paper: Rgb, ink: Rgb): Palette {
  return {
    boards: [0.008, 0.024, 0, 0.034, 0.016].map((t) => blend(paper, ink, t)),
    joint: blend(paper, ink, 0.13),
    grain: paper,
    grainAlpha: 0,
  };
}

/* Timber by tone, used wherever a floor is drawn without a named range.
   These mirror --wi-m1 for each tone in styles.css. */
export const PALETTES: Record<Tone, Palette> = {
  pale: paletteFrom(hex("#e2d3ba")),
  natural: paletteFrom(hex("#c9a06d")),
  smoked: paletteFrom(hex("#7a583c")),
  dark: paletteFrom(hex("#37312b")),
};

const C = Math.SQRT1_2;

const hash = (a: number, b: number, c = 0): number => {
  const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453;
  return s - Math.floor(s);
};

const STAGGER = [0, 0.37, 0.71, 0.18, 0.55, 0.86, 0.29, 0.63];
const mod = (n: number, m: number) => ((n % m) + m) % m;

const make = (
  pts: number[],
  ax: number,
  ay: number,
  len: number,
  wid: number,
  row: number,
  a: number,
  b: number,
  c: number,
): Board => {
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  let sx = 0;
  let sy = 0;
  for (let i = 0; i < pts.length; i += 2) {
    const x = pts[i];
    const y = pts[i + 1];
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
    sx += x;
    sy += y;
  }
  const n = pts.length / 2;
  const seed = hash(a, b, c);
  return {
    pts,
    cx: sx / n,
    cy: sy / n,
    ax,
    ay,
    len,
    wid,
    shade: Math.floor(hash(b + 3.1, a - 1.7, c + 9.2) * 5) % 5,
    seed,
    row,
    minX,
    maxX,
    minY,
    maxY,
    t: 0,
  };
};

const hits = (b: Board, r: Rect) =>
  b.maxX > r.x && b.minX < r.x + r.w && b.maxY > r.y && b.minY < r.y + r.h;

export interface LayoutOptions {
  /** Board face width in px */
  unit: number;
  /** Pattern origin; the herringbone and chevron spines pass through it */
  ox?: number;
  oy?: number;
  /** Turn the pattern a quarter so rows run across instead of down */
  turned?: boolean;
  /** Plank length as a multiple of its width (default 8) */
  plankRatio?: number;
}

/** Every board whose bounding box touches `rect`. Callers clip. */
export function layFloor(pattern: Pattern, rect: Rect, opts: LayoutOptions): Board[] {
  const { unit: u, ox = 0, oy = 0, turned = false, plankRatio = 8 } = opts;
  if (turned) {
    // Generate in a transposed frame, then swap axes back.
    const boards = layFloor(
      pattern,
      { x: rect.y, y: rect.x, w: rect.h, h: rect.w },
      { unit: u, ox: oy, oy: ox, plankRatio },
    );
    return boards.map((b) => {
      const pts: number[] = [];
      for (let i = 0; i < b.pts.length; i += 2) pts.push(b.pts[i + 1], b.pts[i]);
      return {
        ...b,
        pts,
        cx: b.cy,
        cy: b.cx,
        ax: b.ay,
        ay: b.ax,
        minX: b.minY,
        maxX: b.maxY,
        minY: b.minX,
        maxY: b.maxX,
      };
    });
  }

  const out: Board[] = [];
  const x0 = rect.x;
  const y0 = rect.y;
  const x1 = rect.x + rect.w;
  const y1 = rect.y + rect.h;

  if (pattern === "plank") {
    const L = u * plankRatio;
    const r0 = Math.floor((y0 - oy) / u);
    const r1 = Math.ceil((y1 - oy) / u) - 1;
    for (let r = r0; r <= r1; r++) {
      const off = STAGGER[mod(r, STAGGER.length)] * L;
      const i0 = Math.floor((x0 - ox - off) / L);
      const i1 = Math.ceil((x1 - ox - off) / L) - 1;
      for (let i = i0; i <= i1; i++) {
        const x = ox + off + i * L;
        const y = oy + r * u;
        out.push(make([x, y, x + L, y, x + L, y + u, x, y + u], 1, 0, L, u, r, i, r, 1));
      }
    }
    return out;
  }

  if (pattern === "herringbone") {
    const n = 5;
    const cu = C * u;
    const toXY = (p: number, q: number): [number, number] => [ox + (p - q) * cu, oy + (p + q) * cu];
    const pmin = (x0 - ox + (y0 - oy)) / (2 * cu);
    const pmax = (x1 - ox + (y1 - oy)) / (2 * cu);
    const qmin = (y0 - oy - (x1 - ox)) / (2 * cu);
    const qmax = (y1 - oy - (x0 - ox)) / (2 * cu);
    const block = (p: number, q: number, w: number, h: number, a: number, b: number, c: number) => {
      const [ax0, ay0] = toXY(p, q);
      const [bx, by] = toXY(p + w, q);
      const [cx, cy] = toXY(p + w, q + h);
      const [dx, dy] = toXY(p, q + h);
      const flat = w > h;
      const board = make(
        [ax0, ay0, bx, by, cx, cy, dx, dy],
        flat ? C : -C,
        C,
        n * u,
        u,
        a,
        a,
        b,
        c,
      );
      if (hits(board, rect)) out.push(board);
    };
    for (let k = Math.floor(qmin) - 1; k <= Math.ceil(qmax); k++) {
      const m0 = Math.floor((pmin - n - k) / (2 * n));
      const m1 = Math.ceil((pmax - k) / (2 * n));
      for (let m = m0; m <= m1; m++) block(k + 2 * n * m, k, n, 1, k, m, 2);
    }
    for (let k = Math.floor(qmin) - n - 1; k <= Math.ceil(qmax); k++) {
      const m0 = Math.floor((pmin - 1 - k) / (2 * n));
      const m1 = Math.ceil((pmax - k) / (2 * n));
      for (let m = m0; m <= m1; m++) block(k + 2 * n * m, k + 1, 1, n, k, m, 3);
    }
    return out;
  }

  // Chevron: mitred boards meeting on vertical spines.
  const len = u * 5.5;
  const cw = len * C;
  const t = u / C;
  const j0 = Math.floor((x0 - ox) / cw);
  const j1 = Math.ceil((x1 - ox) / cw) - 1;
  for (let j = j0; j <= j1; j++) {
    const xa = ox + j * cw;
    const xb = xa + cw;
    const down = mod(j, 2) === 0;
    const i0 = Math.floor((y0 - oy - cw) / t) - 1;
    const i1 = Math.ceil((y1 - oy) / t);
    for (let i = i0; i <= i1; i++) {
      const y = oy + i * t;
      const pts = down
        ? [xa, y, xb, y + cw, xb, y + cw + t, xa, y + t]
        : [xa, y + cw, xb, y, xb, y + t, xa, y + cw + t];
      const board = make(pts, C, down ? C : -C, len, u, j, i, j, 4);
      if (hits(board, rect)) out.push(board);
    }
  }
  return out;
}

/** Sort by a laying key and write each board's normalised order into `t`. */
export function orderBoards(boards: Board[], key: (b: Board) => number): Board[] {
  if (!boards.length) return boards;
  let lo = Infinity;
  let hi = -Infinity;
  const keys = boards.map((b) => {
    const k = key(b);
    if (k < lo) lo = k;
    if (k > hi) hi = k;
    return k;
  });
  const span = hi - lo || 1;
  boards.forEach((b, i) => {
    b.t = (keys[i] - lo) / span;
  });
  return boards.sort((a, b) => a.t - b.t);
}

const backOut = (x: number) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};

export interface PaintOptions {
  palette: Palette;
  /** Outgoing palette while a tone change sweeps across the floor */
  from?: Palette | null;
  /** 0 = outgoing tone, 1 = incoming tone */
  mix?: (b: Board) => number;
  /** 0 = not yet laid, 1 = down. Omit for a fully laid floor. */
  progress?: (b: Board) => number;
  /** Where a board travels from as it is laid, in px */
  slide?: [number, number];
  grain?: boolean;
  /** Offset of the floor's edge shadow on the subfloor, or null for none */
  shadow?: [number, number] | null;
  shadowColor?: string;
  jointWidth?: number;
}

const trace = (ctx: CanvasRenderingContext2D, pts: number[], dx: number, dy: number) => {
  ctx.beginPath();
  ctx.moveTo(pts[0] + dx, pts[1] + dy);
  for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i] + dx, pts[i + 1] + dy);
  ctx.closePath();
};

export function paintFloor(ctx: CanvasRenderingContext2D, boards: Board[], opts: PaintOptions) {
  const {
    palette,
    from = null,
    mix,
    progress,
    slide = [0, 0],
    grain = true,
    shadow = null,
    shadowColor = "rgba(20, 14, 8, 0.22)",
    jointWidth = 1,
  } = opts;

  const state = boards.map((b) => {
    const p = progress ? Math.max(0, Math.min(1, progress(b))) : 1;
    return p;
  });

  if (shadow) {
    ctx.fillStyle = shadowColor;
    boards.forEach((b, i) => {
      const p = state[i];
      if (p <= 0) return;
      ctx.globalAlpha = Math.min(1, p * 1.4);
      trace(ctx, b.pts, shadow[0], shadow[1]);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  }

  const [jr, jg, jb] = palette.joint;
  ctx.lineWidth = jointWidth;
  ctx.lineJoin = "round";

  boards.forEach((b, i) => {
    const p = state[i];
    if (p <= 0) return;
    const eased = p >= 1 ? 1 : backOut(p);
    const dx = (1 - eased) * slide[0];
    const dy = (1 - eased) * slide[1];
    const alpha = Math.min(1, p * 2.4);

    let rgb = palette.boards[b.shade];
    let grainRgb = palette.grain;
    let grainAlpha = palette.grainAlpha;
    if (from && mix) {
      const m = Math.max(0, Math.min(1, mix(b)));
      if (m < 1) {
        const f = from.boards[b.shade];
        rgb = [
          f[0] + (rgb[0] - f[0]) * m,
          f[1] + (rgb[1] - f[1]) * m,
          f[2] + (rgb[2] - f[2]) * m,
        ];
        grainRgb = [
          from.grain[0] + (grainRgb[0] - from.grain[0]) * m,
          from.grain[1] + (grainRgb[1] - from.grain[1]) * m,
          from.grain[2] + (grainRgb[2] - from.grain[2]) * m,
        ];
        grainAlpha = from.grainAlpha + (grainAlpha - from.grainAlpha) * m;
      }
    }

    ctx.globalAlpha = alpha;
    ctx.fillStyle = `rgb(${rgb[0] | 0},${rgb[1] | 0},${rgb[2] | 0})`;
    trace(ctx, b.pts, dx, dy);
    ctx.fill();

    if (grain && grainAlpha > 0 && b.wid >= 9) {
      // A few long, slightly wandering lines down the length of the board.
      const nx = -b.ay;
      const ny = b.ax;
      const half = b.len * 0.5 * 0.8;
      const lines = b.wid >= 26 ? 3 : 2;
      ctx.strokeStyle = `rgba(${grainRgb[0] | 0},${grainRgb[1] | 0},${grainRgb[2] | 0},${grainAlpha * 0.6})`;
      ctx.lineWidth = Math.max(0.6, b.wid / 60);
      for (let g = 0; g < lines; g++) {
        const r1 = hash(b.seed * 91.7, g * 3.3, 5);
        const r2 = hash(b.seed * 17.3, g * 7.9, 6);
        const off = ((g + 0.5 + (r1 - 0.5) * 0.7) / lines - 0.5) * b.wid * 0.78;
        const bend = (r2 - 0.5) * b.wid * 0.2;
        const reach = half * (0.72 + r1 * 0.28);
        const mx = b.cx + dx + nx * off;
        const my = b.cy + dy + ny * off;
        ctx.beginPath();
        ctx.moveTo(mx - b.ax * reach, my - b.ay * reach);
        ctx.quadraticCurveTo(
          mx + nx * bend,
          my + ny * bend,
          mx + b.ax * reach,
          my + b.ay * reach,
        );
        ctx.stroke();
      }
      ctx.lineWidth = jointWidth;
    }

    ctx.strokeStyle = `rgba(${jr | 0},${jg | 0},${jb | 0},${b.wid >= 9 ? 0.72 : 0.5})`;
    trace(ctx, b.pts, dx, dy);
    ctx.stroke();
  });

  ctx.globalAlpha = 1;
}

/** Size a canvas to its CSS box at the device pixel ratio (capped at 2). */
export function fitCanvas(canvas: HTMLCanvasElement): { ctx: CanvasRenderingContext2D; w: number; h: number } | null {
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(1, Math.round(rect.width));
  const h = Math.max(1, Math.round(rect.height));
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}
