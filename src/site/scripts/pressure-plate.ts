/* Pressure plate: a footprint read the way a Footscan® plate shows it, as a
   grid of sensor cells coloured by load. Decorative and aria-hidden; the
   meaning sits in the DOM beside it. Under prefers-reduced-motion it settles
   on one full print and stops. Without WebGL the canvas stays empty and the
   SVG print underneath it shows through.

   The footprint itself comes from src/concepts/newry-foot-clinic/next/foot-field.ts,
   so this canvas and the drawn plates elsewhere always agree. */

import { FOOT_LENGTH, LOADS, loadAt } from "../../concepts/newry-foot-clinic/next/foot-field";

export type PlateFoot = {
  /** Centre of the print, as a fraction of the canvas width and height. */
  x: number;
  y: number;
  /** Print length as a fraction of the canvas height (or width, with sizeBy). */
  size: number;
  sizeBy?: "height" | "width";
  /** Rotation in degrees; positive toes-out for a right foot. */
  turn?: number;
  mirror?: boolean;
  /** 0..1 offset into the walking cycle. */
  offset?: number;
};

export type PlateOptions = {
  feet: PlateFoot[];
  /** "walk" loops the gait on its own; "scrub" waits for setPhase(). */
  mode?: "walk" | "scrub";
  /** Sensor pitch in CSS pixels. */
  cell?: number;
  /** Seconds per full stride in walk mode. */
  stride?: number;
  pointer?: boolean;
  onFrame?: (state: { phase: number[]; cop: ({ x: number; y: number } | null)[] }) => void;
};

const MAX_FEET = 4;
const N = LOADS.length;

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uCell;
uniform float uDpr;
uniform vec4 uLoad[${N}];
uniform float uW[${MAX_FEET * N}];
uniform vec4 uFoot[${MAX_FEET}];
uniform vec2 uFootB[${MAX_FEET}];
uniform int uFeet;
uniform vec3 uPtr;
uniform float uTime;

vec3 ramp(float t){
  vec3 c0 = vec3(0.16, 0.15, 0.40);
  vec3 c1 = vec3(0.34, 0.31, 0.70);
  vec3 c2 = vec3(0.57, 0.54, 0.88);
  vec3 c3 = vec3(0.58, 0.84, 0.30);
  vec3 c4 = vec3(0.98, 0.84, 0.24);
  vec3 c5 = vec3(1.00, 0.55, 0.18);
  vec3 c6 = vec3(0.96, 0.22, 0.20);
  t = clamp(t, 0.0, 1.0) * 6.0;
  if (t < 1.0) return mix(c0, c1, t);
  if (t < 2.0) return mix(c1, c2, t - 1.0);
  if (t < 3.0) return mix(c2, c3, t - 2.0);
  if (t < 4.0) return mix(c3, c4, t - 3.0);
  if (t < 5.0) return mix(c4, c5, t - 4.0);
  return mix(c5, c6, t - 5.0);
}

void main(){
  vec2 frag = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float cell = uCell * uDpr;
  vec2 id = floor(frag / cell);
  vec2 centre = (id + 0.5) * cell;
  vec2 q = abs(frag - centre) / cell;
  float box = max(q.x, q.y);
  float dotMask = 1.0 - smoothstep(0.34, 0.42, box);

  float live = 0.0;
  float ghost = 0.0;
  for (int f = 0; f < ${MAX_FEET}; f++) {
    if (f >= uFeet) break;
    vec4 ft = uFoot[f];
    vec2 fb = uFootB[f];
    vec2 d = (centre - ft.xy) / ft.z;
    float cs = cos(ft.w);
    float sn = sin(ft.w);
    d = vec2(d.x * cs + d.y * sn, -d.x * sn + d.y * cs);
    d.x *= fb.x;
    vec2 loc = d + vec2(0.5, ${(FOOT_LENGTH / 2).toFixed(3)});
    for (int i = 0; i < ${N}; i++) {
      vec4 l = uLoad[i];
      vec2 e = (loc - l.xy) / l.zw;
      float g = exp(-dot(e, e));
      live += uW[f * ${N} + i] * g;
      ghost += fb.y * g;
    }
  }
  vec2 pd = (centre - uPtr.xy) / (cell * 3.2);
  live += uPtr.z * exp(-dot(pd, pd));

  float idle = 0.045 + 0.02 * sin(uTime * 0.6 + id.x * 0.37 + id.y * 0.23);
  vec3 col = vec3(0.52, 0.50, 0.80) * idle;
  float g1 = smoothstep(0.10, 0.2, ghost);
  col = mix(col, vec3(0.26, 0.24, 0.52) * 0.62, g1 * 0.85);
  float on = smoothstep(0.07, 0.16, live);
  float level = floor(clamp(live / 1.15, 0.0, 1.0) * 9.0) / 9.0;
  vec3 hot = ramp(level) * (0.72 + 0.4 * level);
  col = mix(col, hot, on);
  float size = mix(0.78, 1.0, max(on, g1 * 0.5));
  float m = 1.0 - smoothstep(0.34 * size, 0.42 * size + 0.02, box);
  float a = m * max(max(on, g1 * 0.9), 0.55);
  gl_FragColor = vec4(col * a, a) * mix(1.0, dotMask, 0.0);
}`;

export type PlateHandle = {
  setPhase: (foot: number, phase: number) => void;
  destroy: () => void;
};

export const mountPressurePlate = (canvas: HTMLCanvasElement, options: PlateOptions): PlateHandle | null => {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, antialias: false, alpha: true });
  if (!gl) return null;
  const feet = options.feet.slice(0, MAX_FEET);
  const mode = options.mode ?? "walk";
  const stride = options.stride ?? 3.4;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  canvas.dataset.plate = "ready";

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const u = (name: string) => gl.getUniformLocation(prog, name);
  gl.uniform4fv(u("uLoad"), new Float32Array(LOADS.flatMap((l) => [l.x, l.y, l.rx, l.ry])));
  gl.uniform1i(u("uFeet"), feet.length);
  const uRes = u("uRes");
  const uCell = u("uCell");
  const uDpr = u("uDpr");
  const uW = u("uW");
  const uFoot = u("uFoot");
  const uFootB = u("uFootB");
  const uPtr = u("uPtr");
  const uTime = u("uTime");

  const weights = new Float32Array(MAX_FEET * N);
  const phases: number[] = feet.map(() => (mode === "scrub" ? 0.5 : 0));
  const ptr = { x: -9999, y: -9999, v: 0, target: 0 };
  let dpr = 1;
  let visible = true;
  let raf = 0;
  let dead = false;

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl.viewport(0, 0, w, h);
    gl.uniform2f(uRes, w, h);
    gl.uniform1f(uDpr, dpr);
    const narrow = canvas.clientWidth < 620;
    gl.uniform1f(uCell, (options.cell ?? 11) * (narrow ? 0.8 : 1));
    const foot = new Float32Array(MAX_FEET * 4);
    const footB = new Float32Array(MAX_FEET * 2);
    feet.forEach((f, i) => {
      const length = f.size * (f.sizeBy === "width" ? w : h);
      foot.set([f.x * w, f.y * h, length / FOOT_LENGTH, ((f.turn ?? 0) * Math.PI) / 180], i * 4);
      footB.set([f.mirror ? -1 : 1, mode === "walk" ? 1 : 0.55], i * 2);
    });
    gl.uniform4fv(uFoot, foot);
    gl.uniform2fv(uFootB, footB);
  };

  /** Stance takes 62% of a stride; the rest is swing, with the foot off the plate. */
  const stanceOf = (cycle: number) => (cycle < 0.62 ? cycle / 0.62 : -1);

  const draw = (time: number) => {
    const cop: ({ x: number; y: number } | null)[] = [];
    feet.forEach((f, i) => {
      let phase: number | null = phases[i];
      if (reduced) phase = null;
      else if (mode === "walk") {
        const s = stanceOf((time / stride + (f.offset ?? 0)) % 1);
        phases[i] = s;
        phase = s;
      }
      let sx = 0;
      let sy = 0;
      let sw = 0;
      LOADS.forEach((l, j) => {
        const w = phase === null ? l.w : phase < 0 ? 0 : loadAt(l, phase);
        weights[i * N + j] = w;
        sx += l.x * w;
        sy += l.y * w;
        sw += w;
      });
      cop.push(sw > 0.05 ? { x: sx / sw, y: sy / sw / FOOT_LENGTH } : null);
    });
    ptr.v += (ptr.target - ptr.v) * 0.12;
    gl.uniform1fv(uW, weights);
    gl.uniform3f(uPtr, ptr.x * dpr, ptr.y * dpr, ptr.v);
    gl.uniform1f(uTime, time);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    options.onFrame?.({ phase: phases, cop });
  };

  const start = performance.now();
  const loop = () => {
    if (dead) return;
    if (visible) draw((performance.now() - start) / 1000);
    raf = requestAnimationFrame(loop);
  };

  resize();
  const ro = new ResizeObserver(() => {
    resize();
    if (reduced) draw(0);
  });
  ro.observe(canvas);
  const io = new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
  });
  io.observe(canvas);

  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    ptr.x = e.clientX - r.left;
    ptr.y = e.clientY - r.top;
    ptr.target = e.clientY >= r.top && e.clientY <= r.bottom ? 0.5 : 0;
  };
  if (options.pointer && !reduced && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("pointermove", onMove, { passive: true });
  }

  if (reduced) draw(0);
  else raf = requestAnimationFrame(loop);

  return {
    setPhase: (foot, phase) => {
      phases[foot] = phase;
    },
    destroy: () => {
      dead = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    },
  };
};
