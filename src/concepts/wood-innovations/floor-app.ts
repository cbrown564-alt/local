/* Wood Innovations — page behaviour.
   One switch (laying pattern) and one quieter axis (tone) drive everything:
   the ground of the first screen, the eight range boards, a range opened
   full-bleed, the room plan and the enquiry. Every canvas is decorative; each
   has a fully laid, settled frame for reduced motion. */

import {
  PALETTES,
  PATTERNS,
  TONES,
  fitCanvas,
  groundPalette,
  layFloor,
  luminance,
  orderBoards,
  paintFloor,
  paletteFrom,
  parseColor,
  type Board,
  type Palette,
  type Pattern,
  type Tone,
} from "./floor-engine";

const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const reduced = () => reduceQuery.matches;
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const mod = (n: number, m: number) => ((n % m) + m) % m;

const PATTERN_LABEL: Record<Pattern, string> = {
  plank: "Plank",
  herringbone: "Herringbone",
  chevron: "Chevron",
};

interface FloorState {
  pattern: Pattern;
  tone: Tone;
}
type Change = { pattern: boolean; tone: boolean; previous: FloorState };

const state: FloorState = { pattern: "herringbone", tone: "natural" };
const listeners = new Set<(change: Change) => void>();

const isPattern = (v: string | null | undefined): v is Pattern =>
  !!v && (PATTERNS as readonly string[]).includes(v);
const isTone = (v: string | null | undefined): v is Tone =>
  !!v && (TONES as readonly string[]).includes(v);

function syncDom() {
  document.body.dataset.wiTone = state.tone;
  document.querySelectorAll<HTMLElement>("[data-wi-pattern-scope]").forEach((el) => {
    el.dataset.pattern = state.pattern;
  });
  document.querySelectorAll<HTMLInputElement>("[data-wi-pattern-input]").forEach((input) => {
    input.checked = input.value === state.pattern;
  });
  document.querySelectorAll<HTMLInputElement>("[data-wi-tone-input]").forEach((input) => {
    input.checked = input.value === state.tone;
  });
  document.querySelectorAll<HTMLElement>("[data-wi-pattern-name]").forEach((el) => {
    el.textContent = PATTERN_LABEL[state.pattern];
  });
}

function setFloor(next: Partial<FloorState>) {
  const previous = { ...state };
  const pattern = !!next.pattern && next.pattern !== state.pattern;
  const tone = !!next.tone && next.tone !== state.tone;
  if (next.pattern) state.pattern = next.pattern;
  if (next.tone) state.tone = next.tone;
  syncDom();
  if (!pattern && !tone) return;
  const change: Change = { pattern, tone, previous };
  listeners.forEach((fn) => fn(change));
}

function initControls() {
  document.addEventListener("change", (event) => {
    const input = event.target as HTMLInputElement | null;
    if (!input || input.type !== "radio" || !input.checked) return;
    if (input.matches("[data-wi-pattern-input]") && isPattern(input.value)) {
      setFloor({ pattern: input.value });
    } else if (input.matches("[data-wi-tone-input]") && isTone(input.value)) {
      setFloor({ tone: input.value });
    }
  });
  syncDom();
}

const cssColor = (el: Element, name: string, fallback: string) =>
  getComputedStyle(el).getPropertyValue(name).trim() || fallback;

/* --------------------------------------------------------------------------
   Ground: the first screen is itself a laid floor, a breath off the paper
   -------------------------------------------------------------------------- */

function initGround() {
  const host = document.querySelector<HTMLElement>("[data-wi-ground]");
  const canvas = host?.querySelector<HTMLCanvasElement>("canvas");
  if (!host || !canvas) return;

  const LAY_SPREAD = 900;
  const LAY_DUR = 360;
  const TONE_DUR = 420;

  let boards: Board[] = [];
  let ctx: CanvasRenderingContext2D | null = null;
  let w = 0;
  let h = 0;
  let palette: Palette = PALETTES.natural;
  let fromPalette: Palette | null = null;
  let layStart = -1e9;
  let toneStart = -1e9;
  let raf = 0;
  let visible = true;

  const readPalette = () => {
    palette = groundPalette(
      parseColor(cssColor(document.body, "--wi-bg", "#f6efe3")),
      parseColor(cssColor(document.body, "--wi-ink", "#201910")),
    );
  };

  const build = () => {
    const fit = fitCanvas(canvas);
    if (!fit) return;
    ({ ctx, w, h } = fit);
    const unit = clamp(w * 0.046, 40, 70);
    boards = orderBoards(
      layFloor(state.pattern, { x: 0, y: 0, w, h }, { unit, ox: w / 2, oy: unit * 0.5 }),
      (b) => b.cy + b.cx * 0.35,
    );
  };

  const frame = (now: number) => {
    raf = 0;
    if (!ctx) return;
    const still = reduced();
    const layT = now - layStart;
    const toneT = now - toneStart;
    const laying = !still && layT < LAY_SPREAD + LAY_DUR;
    const toning = !still && !!fromPalette && toneT < TONE_DUR;
    ctx.clearRect(0, 0, w, h);
    paintFloor(ctx, boards, {
      palette,
      from: toning ? fromPalette : null,
      mix: () => toneT / TONE_DUR,
      progress: laying ? (b) => (layT - b.t * LAY_SPREAD) / LAY_DUR : undefined,
      slide: [0, -10],
      grain: false,
    });
    if (!toning) fromPalette = null;
    if ((laying || toning) && visible) raf = requestAnimationFrame(frame);
  };
  const request = () => {
    if (!raf) raf = requestAnimationFrame(frame);
  };

  readPalette();
  build();
  frame(performance.now());

  new IntersectionObserver((entries) => {
    visible = entries[0]?.isIntersecting ?? false;
    if (visible) request();
  }).observe(host);

  let resizeTimer = 0;
  new ResizeObserver(() => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      build();
      request();
    }, 80);
  }).observe(host);

  listeners.add((change) => {
    if (change.tone) {
      fromPalette = palette;
      readPalette();
      toneStart = performance.now();
    }
    if (change.pattern) {
      build();
      layStart = performance.now();
    }
    request();
  });
}

/* --------------------------------------------------------------------------
   The eight boards, and a range opened full-bleed in its own material
   -------------------------------------------------------------------------- */

const RACK = [0, 1, 2, 3, 2, 1];

function initRanges() {
  const patch = document.querySelector<HTMLElement>("[data-wi-patch]");
  const sheet = document.querySelector<HTMLDialogElement>("[data-wi-sheet]");
  if (!patch || !sheet) return;

  const faces = Array.from(patch.querySelectorAll<HTMLButtonElement>("[data-wi-open]"));
  const legend = Array.from(document.querySelectorAll<HTMLElement>("[data-wi-legend]"));
  const panels = Array.from(sheet.querySelectorAll<HTMLElement>("[data-wi-sheet-panel]"));
  const heading = sheet.querySelector<HTMLElement>("[data-wi-sheet-heading]");
  const copy = sheet.querySelector<HTMLElement>("[data-wi-sheet-copy]");
  const floorHost = sheet.querySelector<HTMLElement>("[data-wi-sheet-floor]");
  const canvas = floorHost?.querySelector<HTMLCanvasElement>("canvas");

  // Board and name answer each other on hover.
  const mark = (id: string | null) => {
    faces.forEach((f) => f.parentElement?.classList.toggle("is-on", f.dataset.wiOpen === id));
    legend.forEach((l) => l.classList.toggle("is-on", l.dataset.wiLegend === id));
  };
  faces.forEach((face) => {
    const id = face.dataset.wiOpen ?? null;
    face.addEventListener("pointerenter", () => mark(id));
    face.addEventListener("pointerleave", () => mark(null));
    face.addEventListener("focus", () => mark(id));
    face.addEventListener("blur", () => mark(null));
  });
  legend.forEach((item) => {
    const id = item.dataset.wiLegend ?? null;
    item.addEventListener("pointerenter", () => mark(id));
    item.addEventListener("pointerleave", () => mark(null));
    item.addEventListener("click", () => faces.find((f) => f.dataset.wiOpen === id)?.click());
  });

  /* The opened floor: laid from the far wall toward the words. */
  const LAY_SPREAD = 1300;
  const LAY_DUR = 320;
  let boards: Board[] = [];
  let ctx: CanvasRenderingContext2D | null = null;
  let w = 0;
  let h = 0;
  let slide: [number, number] = [-18, 0];
  let palette: Palette = PALETTES.natural;
  let drawn = "floor";
  let layStart = -1e9;
  let raf = 0;
  let trigger: HTMLButtonElement | null = null;

  const build = () => {
    if (!canvas || !floorHost || !copy) return;
    const fit = fitCanvas(canvas);
    if (!fit) return;
    ({ ctx, w, h } = fit);
    const stacked = window.matchMedia("(max-width: 759px)").matches;
    const pattern: Pattern = drawn === "floor" ? state.pattern : "plank";
    const scaleUp = drawn === "sheet" ? 2.4 : 1;

    if (!stacked) {
      const unit = clamp(w * 0.034, 38, 58) * scaleUp;
      const hostRect = floorHost.getBoundingClientRect();
      const edge = copy.getBoundingClientRect().right - hostRect.left + clamp(w * 0.04, 32, 72);
      const wall = drawn === "wall";
      const turned = pattern === "chevron" || wall;
      const all = layFloor(
        pattern,
        { x: edge - unit * 2, y: -unit, w: w - edge + unit * 4, h: h + unit * 2 },
        // Wall panels stand full height: one long board per column, no end joints.
        wall
          ? { unit: unit * 1.5, ox: w, oy: -40, turned, plankRatio: 400 }
          : { unit, ox: w, oy: h * 0.5, turned },
      );
      const laid = all.filter((b) => {
        if (wall) return b.minX >= edge;
        if (pattern === "plank") return b.minX >= edge + RACK[mod(b.row, RACK.length)] * unit * 1.9;
        if (pattern === "chevron") return b.minX >= edge + (mod(b.row, 2) ? unit * 1.4 : 0);
        return b.minX >= edge;
      });
      if (drawn !== "floor") laid.forEach((b) => (b.shade = mod(b.row, 2) ? 0 : 4));
      boards = orderBoards(laid, (b) => w - b.cx + b.cy * 0.16);
      slide = [-18, 0];
    } else {
      const unit = clamp(w * 0.085, 28, 40) * scaleUp;
      const edge = unit * 0.5;
      const wall = drawn === "wall";
      const turned = pattern === "plank" && drawn !== "sheet";
      const all = layFloor(
        pattern,
        { x: -unit, y: 0, w: w + unit * 2, h: h + unit * 2 },
        wall
          ? { unit: unit * 1.5, ox: w * 0.5, oy: -40, turned, plankRatio: 400 }
          : { unit, ox: w * 0.5, oy: h, turned },
      );
      const laid = all.filter((b) => {
        if (wall) return true;
        if (pattern === "herringbone" || drawn === "sheet") return b.minY >= edge;
        return b.minY >= edge + RACK[mod(b.row, RACK.length)] * unit * 0.7;
      });
      if (drawn !== "floor") laid.forEach((b) => (b.shade = mod(b.row, 2) ? 0 : 4));
      boards = orderBoards(laid, (b) => h - b.cy + b.cx * 0.12);
      slide = [0, -14];
    }
  };

  const frame = (now: number) => {
    raf = 0;
    if (!ctx || !sheet.open) return;
    const layT = now - layStart;
    const laying = !reduced() && layT < LAY_SPREAD + LAY_DUR;
    ctx.clearRect(0, 0, w, h);
    paintFloor(ctx, boards, {
      palette,
      progress: laying ? (b) => (layT - b.t * LAY_SPREAD) / LAY_DUR : undefined,
      slide,
      grain: drawn === "floor",
      shadow: [-6, 8],
      shadowColor: "rgba(10, 6, 2, 0.28)",
    });
    ctx.globalCompositeOperation = "source-atop";
    const wash = ctx.createLinearGradient(w, 0, w * 0.3, h);
    wash.addColorStop(0, "rgba(255, 250, 240, 0.14)");
    wash.addColorStop(0.6, "rgba(255, 250, 240, 0)");
    wash.addColorStop(1, "rgba(20, 12, 4, 0.14)");
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = "source-over";
    if (laying) raf = requestAnimationFrame(frame);
  };
  const request = () => {
    if (!raf) raf = requestAnimationFrame(frame);
  };
  const relay = () => {
    build();
    layStart = performance.now();
    request();
  };

  const dress = (face: HTMLButtonElement, id: string) => {
    const mat = parseColor(getComputedStyle(face).backgroundColor);
    palette = paletteFrom(mat);
    // The words sit on a flat field of the material; deepen mid tones until
    // light text clears AA, leave pale materials alone and use dark text.
    let field = mat;
    let ink = "#1b1510";
    if (luminance(mat) < 0.3) {
      ink = "#fbf5ea";
      let guard = 0;
      while (luminance(field) > 0.11 && guard++ < 20) {
        field = [field[0] * 0.92, field[1] * 0.92, field[2] * 0.92];
      }
    }
    sheet.style.setProperty("--sheet-field", `rgb(${field[0] | 0}, ${field[1] | 0}, ${field[2] | 0})`);
    sheet.style.setProperty("--sheet-ink", ink);
    panels.forEach((panel) => {
      const on = panel.dataset.wiSheetPanel === id;
      panel.hidden = !on;
      if (on) {
        drawn = panel.dataset.drawn || "floor";
        if (heading) heading.textContent = panel.querySelector("h3")?.textContent ?? "";
      }
    });
    sheet.dataset.drawn = drawn;
  };

  type Transition = { finished: Promise<unknown> };
  const doc = document as Document & { startViewTransition?: (cb: () => void) => Transition };
  const canMorph = () => typeof doc.startViewTransition === "function" && !reduced();

  const open = (face: HTMLButtonElement) => {
    const id = face.dataset.wiOpen;
    if (!id || sheet.open) return;
    trigger = face;
    dress(face, id);
    const show = () => {
      face.style.removeProperty("view-transition-name");
      sheet.showModal();
      document.documentElement.classList.add("wi-sheet-open");
    };
    const after = () => requestAnimationFrame(relay);
    if (canMorph()) {
      face.style.setProperty("view-transition-name", "wi-open");
      doc.startViewTransition!(show).finished.then(after, after);
    } else {
      show();
      after();
    }
  };

  const close = () => {
    if (!sheet.open) return;
    const face = trigger;
    const hide = () => {
      sheet.close();
      document.documentElement.classList.remove("wi-sheet-open");
      face?.style.setProperty("view-transition-name", "wi-open");
    };
    const after = () => face?.style.removeProperty("view-transition-name");
    if (canMorph() && face) {
      doc.startViewTransition!(hide).finished.then(after, after);
    } else {
      hide();
      after();
    }
  };

  faces.forEach((face) => face.addEventListener("click", () => open(face)));
  sheet.querySelectorAll<HTMLElement>("[data-wi-sheet-close]").forEach((el) => {
    el.addEventListener("click", close);
  });
  sheet.addEventListener("cancel", (event) => {
    event.preventDefault();
    close();
  });

  let resizeTimer = 0;
  window.addEventListener(
    "resize",
    () => {
      if (!sheet.open) return;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        build();
        request();
      }, 100);
    },
    { passive: true },
  );

  listeners.add((change) => {
    if (!sheet.open || !trigger) return;
    if (change.tone) {
      // Let the board take its new stain before reading it back.
      requestAnimationFrame(() => {
        if (trigger?.dataset.wiOpen) dress(trigger, trigger.dataset.wiOpen);
        build();
        request();
      });
    } else if (change.pattern) {
      relay();
    }
  });
}

/* --------------------------------------------------------------------------
   Room plan: size the room, see the pattern laid inside it, read the area
   -------------------------------------------------------------------------- */

/* Drawing scale for boards on the plan, in metres. A drafting convention so
   the pattern reads at a believable size; not a statement about any range. */
const PLAN_BOARD: Record<Pattern, number> = { plank: 0.19, herringbone: 0.12, chevron: 0.12 };

const LIMITS = { length: [1, 12], width: [1, 9], allowance: [0, 30] } as const;

function initPlanner() {
  const root = document.querySelector<HTMLElement>("[data-wi-plan]");
  const sheet = root?.querySelector<HTMLElement>("[data-wi-plan-sheet]");
  const canvas = sheet?.querySelector<HTMLCanvasElement>("canvas");
  if (!root || !sheet || !canvas) return;

  const input = (name: string) => root.querySelector<HTMLInputElement>(`[data-wi-plan-input="${name}"]`);
  const inLength = input("length");
  const inWidth = input("width");
  const inAllow = input("allowance");
  const outArea = root.querySelector<HTMLElement>("[data-wi-plan-area]");
  const outTotal = root.querySelector<HTMLElement>("[data-wi-plan-total]");
  const outAllow = root.querySelector<HTMLElement>("[data-wi-plan-allow]");
  const handleL = sheet.querySelector<HTMLElement>('[data-wi-plan-handle="length"]');
  const handleW = sheet.querySelector<HTMLElement>('[data-wi-plan-handle="width"]');
  const sendBtn = root.querySelector<HTMLElement>("[data-wi-plan-send]");

  let length = Number(inLength?.value) || 4.8;
  let width = Number(inWidth?.value) || 3.6;
  let allowance = Number(inAllow?.value) || 10;

  let ctx: CanvasRenderingContext2D | null = null;
  let w = 0;
  let h = 0;
  let scale = 60;
  let x0 = 0;
  let y0 = 0;
  let boards: Board[] = [];
  let layStart = -1e9;
  let raf = 0;
  let visible = false;
  let started = false;
  let dragging: "length" | "width" | null = null;
  let colors = { ink: "#201910", muted: "#5e5243", paper: "#ede3d2", sub: "#e4d8c4", line: "rgba(0,0,0,.2)" };

  const LAY_SPREAD = 1100;
  const LAY_DUR = 280;
  const WALL = 7;
  const GAP = 3.5;

  const pads = () =>
    w < 520 ? { l: 50, t: 46, r: 30, b: 40 } : { l: 70, t: 60, r: 46, b: 52 };

  const readColors = () => {
    const cs = getComputedStyle(root);
    const v = (name: string, fallback: string) => cs.getPropertyValue(name).trim() || fallback;
    colors = {
      ink: v("--wi-ink", colors.ink),
      muted: v("--wi-muted", colors.muted),
      paper: v("--wi-surface", colors.paper),
      sub: v("--wi-subfloor", colors.sub),
      line: v("--wi-line-strong", colors.line),
    };
  };

  const fit = () => {
    const p = pads();
    scale = Math.min((w - p.l - p.r) / length, (h - p.t - p.b) / width, 150);
    x0 = p.l + (w - p.l - p.r - length * scale) / 2;
    y0 = p.t + (h - p.t - p.b - width * scale) / 2;
  };

  const layBoards = () => {
    const rw = length * scale;
    const rh = width * scale;
    const unit = PLAN_BOARD[state.pattern] * scale;
    const all = layFloor(
      state.pattern,
      { x: x0, y: y0, w: rw, h: rh },
      { unit, ox: x0 + rw / 2, oy: y0 + rh / 2 },
    );
    boards = orderBoards(all, (b) => b.cy + b.cx * 0.25);
  };

  const measure = () => {
    const fitted = fitCanvas(canvas);
    if (!fitted) return;
    ({ ctx, w, h } = fitted);
  };

  const placeHandles = () => {
    const rw = length * scale;
    const rh = width * scale;
    if (handleL) {
      handleL.style.transform = `translate(${x0 + rw + WALL / 2}px, ${y0 + rh / 2}px)`;
      handleL.setAttribute("aria-valuenow", length.toFixed(2));
      handleL.setAttribute("aria-valuetext", `${length.toFixed(2)} metres`);
    }
    if (handleW) {
      handleW.style.transform = `translate(${x0 + rw / 2}px, ${y0 + rh + WALL / 2}px)`;
      handleW.setAttribute("aria-valuenow", width.toFixed(2));
      handleW.setAttribute("aria-valuetext", `${width.toFixed(2)} metres`);
    }
  };

  const tick = (c: CanvasRenderingContext2D, x: number, y: number) => {
    c.beginPath();
    c.moveTo(x - 5, y + 5);
    c.lineTo(x + 5, y - 5);
    c.stroke();
  };

  const label = (c: CanvasRenderingContext2D, text: string, x: number, y: number, rotate = false) => {
    c.save();
    c.translate(x, y);
    if (rotate) c.rotate(-Math.PI / 2);
    const tw = c.measureText(text).width;
    c.fillStyle = colors.paper;
    c.fillRect(-tw / 2 - 7, -9, tw + 14, 18);
    c.fillStyle = colors.ink;
    c.fillText(text, 0, 0.5);
    c.restore();
  };

  const frame = (now: number) => {
    raf = 0;
    if (!ctx) return;
    const c = ctx;
    const rw = length * scale;
    const rh = width * scale;
    const layT = now - layStart;
    const laying = !reduced() && !dragging && layT < LAY_SPREAD + LAY_DUR;

    c.clearRect(0, 0, w, h);

    // Metre grid, registered to the room's corner.
    c.fillStyle = colors.line;
    const step = scale >= 34 ? scale : scale * 2;
    for (let gx = x0 - Math.ceil(x0 / step) * step; gx < w; gx += step) {
      for (let gy = y0 - Math.ceil(y0 / step) * step; gy < h; gy += step) {
        c.fillRect(Math.round(gx) - 0.75, Math.round(gy) - 0.75, 1.5, 1.5);
      }
    }

    // Walls in section, subfloor inside them.
    c.fillStyle = colors.ink;
    c.fillRect(x0 - WALL, y0 - WALL, rw + WALL * 2, rh + WALL * 2);
    c.fillStyle = colors.sub;
    c.fillRect(x0, y0, rw, rh);

    // The floor, held off every wall by the perimeter gap.
    c.save();
    c.beginPath();
    c.rect(x0 + GAP, y0 + GAP, Math.max(0, rw - GAP * 2), Math.max(0, rh - GAP * 2));
    c.clip();
    paintFloor(c, boards, {
      palette: PALETTES[state.tone],
      progress: laying ? (b) => (layT - b.t * LAY_SPREAD) / LAY_DUR : undefined,
      slide: [0, -8],
      jointWidth: scale < 40 ? 0.6 : 1,
    });
    c.restore();

    // Dimension lines.
    const compact = w < 520;
    const off = compact ? 20 : 28;
    c.strokeStyle = colors.ink;
    c.lineWidth = 1;
    c.font = `500 ${compact ? 11 : 12.5}px "DM Mono", ui-monospace, monospace`;
    c.textAlign = "center";
    c.textBaseline = "middle";

    const ty = Math.round(y0 - WALL - off) + 0.5;
    c.beginPath();
    c.moveTo(x0, ty);
    c.lineTo(x0 + rw, ty);
    c.moveTo(Math.round(x0) + 0.5, y0 - WALL - 6);
    c.lineTo(Math.round(x0) + 0.5, ty - 7);
    c.moveTo(Math.round(x0 + rw) - 0.5, y0 - WALL - 6);
    c.lineTo(Math.round(x0 + rw) - 0.5, ty - 7);
    c.stroke();
    tick(c, x0, ty);
    tick(c, x0 + rw, ty);
    label(c, `${length.toFixed(2)} m`, x0 + rw / 2, ty);

    const lx = Math.round(x0 - WALL - off) + 0.5;
    c.beginPath();
    c.moveTo(lx, y0);
    c.lineTo(lx, y0 + rh);
    c.moveTo(x0 - WALL - 6, Math.round(y0) + 0.5);
    c.lineTo(lx - 7, Math.round(y0) + 0.5);
    c.moveTo(x0 - WALL - 6, Math.round(y0 + rh) - 0.5);
    c.lineTo(lx - 7, Math.round(y0 + rh) - 0.5);
    c.stroke();
    tick(c, lx, y0);
    tick(c, lx, y0 + rh);
    label(c, `${width.toFixed(2)} m`, lx, y0 + rh / 2, true);

    if (laying && visible) raf = requestAnimationFrame(frame);
  };

  const request = () => {
    if (!raf) raf = requestAnimationFrame(frame);
  };

  const area = () => length * width;
  const total = () => area() * (1 + allowance / 100);

  const summary = () =>
    `${total().toFixed(1)} m² · ${state.pattern} · ${state.tone}`;

  const readouts = () => {
    if (outArea) outArea.textContent = area().toFixed(1);
    if (outTotal) outTotal.textContent = total().toFixed(1);
    if (outAllow) outAllow.textContent = String(allowance);
  };

  const redraw = (refit: boolean) => {
    if (refit) fit();
    layBoards();
    placeHandles();
    readouts();
    request();
  };

  const setSize = (nextLength: number, nextWidth: number, refit: boolean, writeInputs: boolean) => {
    length = clamp(Math.round(nextLength * 20) / 20, LIMITS.length[0], LIMITS.length[1]);
    width = clamp(Math.round(nextWidth * 20) / 20, LIMITS.width[0], LIMITS.width[1]);
    if (writeInputs) {
      if (inLength) inLength.value = length.toFixed(2).replace(/0$/, "");
      if (inWidth) inWidth.value = width.toFixed(2).replace(/0$/, "");
    }
    redraw(refit);
  };

  const bindNumber = (el: HTMLInputElement | null, apply: (value: number) => void, normalise: () => void) => {
    if (!el) return;
    el.addEventListener("input", () => {
      const value = Number(el.value);
      if (el.value !== "" && Number.isFinite(value)) apply(value);
    });
    el.addEventListener("change", normalise);
  };

  bindNumber(inLength, (v) => setSize(v, width, true, false), () => setSize(length, width, true, true));
  bindNumber(inWidth, (v) => setSize(length, v, true, false), () => setSize(length, width, true, true));
  bindNumber(
    inAllow,
    (v) => {
      allowance = clamp(Math.round(v), LIMITS.allowance[0], LIMITS.allowance[1]);
      readouts();
    },
    () => {
      if (inAllow) inAllow.value = String(allowance);
    },
  );

  root.querySelectorAll<HTMLButtonElement>("[data-wi-step]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const [name, dir] = (btn.dataset.wiStep || "").split(":");
      const delta = dir === "up" ? 1 : -1;
      if (name === "length") setSize(length + delta * 0.1, width, true, true);
      else if (name === "width") setSize(length, width + delta * 0.1, true, true);
      else if (name === "allowance") {
        allowance = clamp(allowance + delta, LIMITS.allowance[0], LIMITS.allowance[1]);
        if (inAllow) inAllow.value = String(allowance);
        readouts();
      }
    });
  });

  const bindHandle = (handle: HTMLElement | null, axis: "length" | "width") => {
    if (!handle) return;
    handle.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      dragging = axis;
      handle.setPointerCapture(event.pointerId);
      handle.classList.add("is-dragging");
    });
    handle.addEventListener("pointermove", (event) => {
      if (dragging !== axis) return;
      const rect = canvas.getBoundingClientRect();
      const p = pads();
      if (axis === "length") {
        const max = Math.min(LIMITS.length[1], (w - p.r * 0.4 - x0) / scale);
        setSize(clamp((event.clientX - rect.left - x0) / scale, 1, max), width, false, true);
      } else {
        const max = Math.min(LIMITS.width[1], (h - p.b * 0.4 - y0) / scale);
        setSize(length, clamp((event.clientY - rect.top - y0) / scale, 1, max), false, true);
      }
    });
    const release = () => {
      if (dragging !== axis) return;
      dragging = null;
      handle.classList.remove("is-dragging");
      redraw(true);
    };
    handle.addEventListener("pointerup", release);
    handle.addEventListener("pointercancel", release);
    handle.addEventListener("keydown", (event) => {
      const big = event.key === "PageUp" || event.key === "PageDown";
      let delta = 0;
      if (event.key === "ArrowRight" || event.key === "ArrowUp" || event.key === "PageUp") delta = big ? 0.5 : 0.1;
      else if (event.key === "ArrowLeft" || event.key === "ArrowDown" || event.key === "PageDown") delta = big ? -0.5 : -0.1;
      else if (event.key === "Home") delta = -100;
      else if (event.key === "End") delta = 100;
      else return;
      event.preventDefault();
      if (axis === "length") setSize(length + delta, width, true, true);
      else setSize(length, width + delta, true, true);
    });
  };
  bindHandle(handleL, "length");
  bindHandle(handleW, "width");

  sendBtn?.addEventListener("click", () => {
    window.dispatchEvent(
      new CustomEvent("wi:floor-quote", {
        detail: {
          summary: summary(),
          detail: `Room ${length.toFixed(2)} × ${width.toFixed(2)} m, ${area().toFixed(1)} m² plus ${allowance}% cutting allowance`,
        },
      }),
    );
  });

  readColors();
  measure();
  redraw(true);
  frame(performance.now());

  new IntersectionObserver(
    (entries) => {
      visible = entries[0]?.isIntersecting ?? false;
      if (visible && !started) {
        started = true;
        layStart = performance.now();
      }
      if (visible) request();
    },
    { threshold: 0.2 },
  ).observe(sheet);

  let resizeTimer = 0;
  new ResizeObserver(() => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      measure();
      redraw(true);
    }, 80);
  }).observe(sheet);

  document.fonts?.ready.then(request).catch(() => {});

  listeners.add((change) => {
    if (change.tone) readColors();
    if (change.pattern) {
      layBoards();
      layStart = performance.now();
    }
    request();
  });
}

/* --------------------------------------------------------------------------
   Enquiry
   -------------------------------------------------------------------------- */

function initEnquiry() {
  const form = document.querySelector<HTMLFormElement>("[data-wi-form]");
  if (!form) return;
  const rangeSelect = form.querySelector<HTMLSelectElement>("[data-wi-range-select]");
  const ticket = form.querySelector<HTMLElement>("[data-wi-ticket]");
  const ticketText = form.querySelector<HTMLElement>("[data-wi-ticket-text]");
  const ticketDetail = form.querySelector<HTMLElement>("[data-wi-ticket-detail]");
  const ticketClear = form.querySelector<HTMLButtonElement>("[data-wi-ticket-clear]");
  let quote: { summary: string; detail: string } | null = null;

  const showTicket = () => {
    if (!ticket) return;
    ticket.hidden = !quote;
    if (quote) {
      if (ticketText) ticketText.textContent = `Quote for ${quote.summary}`;
      if (ticketDetail) ticketDetail.textContent = quote.detail;
    }
  };

  window.addEventListener("wi:floor-quote", ((event: CustomEvent<{ summary: string; detail: string }>) => {
    quote = event.detail;
    showTicket();
  }) as EventListener);

  ticketClear?.addEventListener("click", () => {
    quote = null;
    showTicket();
  });

  document.querySelectorAll<HTMLElement>("[data-wi-prefill]").forEach((link) => {
    link.addEventListener("click", () => {
      const value = link.dataset.wiPrefill;
      if (rangeSelect && value) {
        rangeSelect.value = value;
        rangeSelect.dispatchEvent(new Event("change", { bubbles: true }));
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const fd = new FormData(form);
    const range = String(fd.get("range") || "");
    const subject = quote
      ? `Quote for ${quote.summary}: ${range}`
      : `Trade and Sample Enquiry: ${range}`;
    const body = [
      `Name: ${fd.get("name")}`,
      `Company: ${fd.get("company") || "Not specified"}`,
      `Phone: ${fd.get("phone")}`,
      `Range: ${range}`,
      quote ? `Floor: ${quote.summary}` : "",
      quote ? `Measured: ${quote.detail}` : "",
      `Details: ${fd.get("notes") || "None"}`,
    ]
      .filter(Boolean)
      .join("\n");
    const to = "sales@woodinnovations.com";
    const ev = new CustomEvent("mm:enquiry", {
      cancelable: true,
      detail: { to, subject, body },
    });
    if (window.dispatchEvent(ev)) {
      window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
  });
}

function initHeader() {
  const header = document.querySelector<HTMLElement>("[data-wi-header]");
  const sentinel = document.querySelector<HTMLElement>("[data-wi-sentinel]");
  if (!header || !sentinel || typeof IntersectionObserver === "undefined") return;
  new IntersectionObserver(
    (entries) => header.classList.toggle("is-scrolled", !entries[0].isIntersecting),
    { rootMargin: "-74px 0px 0px 0px", threshold: 0 },
  ).observe(sentinel);
}


export function initWoodInnovations() {
  if (!document.body.classList.contains("concept-woodinnovations")) return;
  document.body.classList.add("wi-js");
  initControls();
  initHeader();
  initGround();
  initRanges();
  initPlanner();
  initEnquiry();
}
