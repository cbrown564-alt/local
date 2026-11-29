/* Tullymurry Equestrian — the ridden arena.
   One horse and rider go large round the school at the pace chosen in the
   header. Touching a marker sends them to it, then opens that marker's panel
   out of its block. Under reduced motion nothing travels: the rider stands on
   the track with the chosen pace printed in the sand behind, and panels open
   without the wipe. */

type Pace = "halt" | "walk" | "trot" | "canter";

/* Plan units per second (10 units = 1 metre), a little brisker than life. */
const SPEED: Record<Pace, number> = { halt: 0, walk: 24, trot: 50, canter: 88 };
/* Panel and page transitions keep time with the pace. */
const TEMPO: Record<Pace, number> = { halt: 1, walk: 1.5, trot: 1, canter: 0.72 };
const PACE_OPTION: Partial<Record<Pace, string>> = {
  walk: "Walk: beginner or first lessons",
  trot: "Trot: walk and trot, building flatwork",
  canter: "Canter: confident walk, trot and canter",
};
/* Footfalls as [along, across] offsets from the rider, and the stride between sets. */
const PRINTS: Record<Exclude<Pace, "halt">, { stride: number; set: [number, number][] }> = {
  walk: { stride: 7.5, set: [[0, 3.3]] },
  trot: { stride: 16, set: [[0, 3.3], [-5, -3.3]] },
  canter: { stride: 27, set: [[0, 3.3], [-6, -3.3], [-11.5, 3.3]] },
};
const TRAIL = 210;

const stage = document.querySelector<HTMLElement>("[data-te-stage]");
const large = document.querySelector<SVGPathElement>("[data-te-large]");
const entry = document.querySelector<SVGPathElement>("[data-te-entry]");
const rider = document.querySelector<SVGGElement>("[data-te-rider]");
const overview = document.querySelector<HTMLElement>("[data-te-overview]");

if (stage && large && entry && rider && overview) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const root = document.documentElement;
  root.classList.add("te-js");

  const largeLen = large.getTotalLength();
  const entryLen = entry.getTotalLength();
  const ENTRY_JOIN = 32;

  const prints = Array.from(document.querySelectorAll<SVGPathElement>("[data-te-prints] path"));
  const printFades: (Animation | undefined)[] = [];
  let printIdx = 0;
  let flip = 1;

  let pace = (stage.dataset.pace as Pace) || "trot";
  let mode: "entry" | "large" = "entry";
  let s = 0;
  let speed = 0;
  let goal: number | null = null;
  let goalSpeed = 0;
  let onArrive: (() => void) | null = null;
  let sinceSet = 0;
  let raf = 0;
  let last = 0;
  let onScreen = true;
  let openId: string | null = null;

  /* ---- Geometry --------------------------------------------------------- */

  const pose = (path: SVGPathElement, len: number, at: number) => {
    const a = path.getPointAtLength(Math.max(0, at - 0.6));
    const b = path.getPointAtLength(Math.min(len, at + 0.6));
    const p = path.getPointAtLength(at);
    return { x: p.x, y: p.y, angle: (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI };
  };
  const here = () => (mode === "entry" ? pose(entry, entryLen, s) : pose(large, largeLen, s));

  const nearestOnLarge = (x: number, y: number) => {
    let best = 0;
    let bestD = Infinity;
    for (let at = 0; at < largeLen; at += 2) {
      const p = large.getPointAtLength(at);
      const d = (p.x - x) ** 2 + (p.y - y) ** 2;
      if (d < bestD) {
        bestD = d;
        best = at;
      }
    }
    return best;
  };

  const markerEls = Array.from(document.querySelectorAll<HTMLElement>("[data-te-marker]"));
  const markerAt = new Map<HTMLElement, number>();
  for (const el of markerEls) {
    const [x, y] = (el.dataset.at || "100 388").split(" ").map(Number);
    markerAt.set(el, nearestOnLarge(x, y));
  }

  /* ---- Drawing ---------------------------------------------------------- */

  const placeRider = () => {
    const p = here();
    rider.setAttribute("transform", `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) rotate(${p.angle.toFixed(1)})`);
    return p;
  };

  const stamp = (
    p: { x: number; y: number; angle: number },
    along: number,
    across: number,
    fadeMs: number | null,
    opacity = 0.5,
  ) => {
    const el = prints[printIdx];
    printFades[printIdx]?.cancel();
    el.setAttribute(
      "transform",
      `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) rotate(${p.angle.toFixed(1)}) translate(${along} ${across}) rotate(90)`,
    );
    if (fadeMs === null) {
      el.style.opacity = String(opacity);
      printFades[printIdx] = undefined;
    } else {
      el.style.opacity = "0";
      printFades[printIdx] = el.animate([{ opacity }, { opacity: 0 }], {
        duration: fadeMs,
        easing: "ease-in",
      });
    }
    printIdx = (printIdx + 1) % prints.length;
  };

  const clearPrints = () => {
    prints.forEach((el, idx) => {
      printFades[idx]?.cancel();
      printFades[idx] = undefined;
      el.style.opacity = "0";
    });
  };

  /* The settled frame: rider standing on the track, the pace printed behind. */
  const settle = () => {
    clearPrints();
    placeRider();
    if (pace === "halt" || mode === "entry") return;
    const gait = PRINTS[pace];
    let side = 1;
    for (let back = gait.stride * 0.6; back < TRAIL; back += gait.stride) {
      const at = (s - back + largeLen) % largeLen;
      const p = pose(large, largeLen, at);
      const fade = 0.5 * (1 - back / TRAIL);
      for (const [along, across] of gait.set) stamp(p, along, across * side, null, fade);
      side = -side;
    }
  };

  /* ---- The ride --------------------------------------------------------- */

  const wanted = () => (goal !== null ? Math.max(SPEED[pace], goalSpeed) : SPEED[pace]);

  const frame = (now: number) => {
    raf = 0;
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;

    const target = wanted();
    speed += (target - speed) * (1 - Math.exp(-dt / (goal !== null ? 0.09 : 0.28)));
    let step = speed * dt;

    if (mode === "entry") {
      s += step;
      if (s >= entryLen) {
        mode = "large";
        s = ENTRY_JOIN + (s - entryLen);
      }
      step = 0;
    }
    if (mode === "large" && step > 0) {
      if (goal !== null) {
        const left = (goal - s + largeLen) % largeLen;
        if (step >= left) {
          s = goal;
          goal = null;
          speed = 0;
          const done = onArrive;
          onArrive = null;
          placeRider();
          done?.();
          if (openId) return;
        } else {
          s = (s + step) % largeLen;
        }
      } else {
        s = (s + step) % largeLen;
      }
    }

    const p = placeRider();
    const gait = PRINTS[goal !== null ? "canter" : pace === "halt" ? "walk" : pace];
    sinceSet += speed * dt;
    if (sinceSet >= gait.stride && speed > 4) {
      sinceSet = 0;
      flip = -flip;
      const fadeMs = (TRAIL / Math.max(speed, 20)) * 1000;
      for (const [along, across] of gait.set) stamp(p, along, across * flip, fadeMs);
    }

    if (target > 0.1 || speed > 0.6) schedule();
    else speed = 0;
  };

  const schedule = () => {
    if (raf || reduce.matches || !onScreen || openId || document.hidden) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };

  const rideTo = (el: HTMLElement, then?: () => void) => {
    const at = markerAt.get(el) ?? 0;
    if (reduce.matches) {
      mode = "large";
      s = at;
      goal = null;
      settle();
      then?.();
      return;
    }
    if (mode === "entry") {
      mode = "large";
      s = ENTRY_JOIN;
    }
    const left = (at - s + largeLen) % largeLen;
    if (left < 3) {
      then?.();
      return;
    }
    goal = at;
    goalSpeed = Math.min(1700, Math.max(120, left / 0.58));
    onArrive = then ?? null;
    schedule();
  };

  /* ---- Pace ------------------------------------------------------------- */

  const paceGroup = document.querySelector<HTMLElement>("[data-te-pace]");
  const paceBtns = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-te-pace-btn]"));
  const paceLine = document.querySelector<HTMLElement>("[data-te-pace-line]");
  const paceSelect = document.querySelector<HTMLSelectElement>("[data-te-pace-select]");
  const laps = new Map<HTMLElement, Animation>();

  const tuneLaps = () => {
    for (const anim of laps.values()) {
      if (pace === "halt") anim.pause();
      else {
        anim.updatePlaybackRate(SPEED[pace] / SPEED.trot);
        anim.play();
      }
    }
  };

  const setPace = (next: Pace, announce = true) => {
    pace = next;
    stage.dataset.pace = next;
    document.body.style.setProperty("--te-tempo", String(TEMPO[next]));
    let line = "";
    let suggest: string[] = [];
    paceBtns.forEach((btn) => {
      const on = btn.dataset.tePaceBtn === next;
      btn.setAttribute("aria-checked", on ? "true" : "false");
      btn.tabIndex = on ? 0 : -1;
      if (on) {
        line = btn.dataset.line || "";
        suggest = (btn.dataset.suggest || "").split(" ");
      }
    });
    if (paceLine && announce && line) paceLine.textContent = line;
    markerEls.forEach((el) => el.classList.toggle("is-suggested", suggest.includes(el.dataset.teMarker || "")));
    const option = PACE_OPTION[next];
    if (paceSelect && option && announce) {
      paceSelect.value = option;
      paceSelect.dispatchEvent(new Event("change", { bubbles: true }));
    }
    tuneLaps();
    if (reduce.matches) settle();
    else schedule();
  };

  paceBtns.forEach((btn, idx) => {
    btn.addEventListener("click", () => setPace(btn.dataset.tePaceBtn as Pace));
    btn.addEventListener("keydown", (event) => {
      let next = idx;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (idx + 1) % paceBtns.length;
      else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (idx - 1 + paceBtns.length) % paceBtns.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = paceBtns.length - 1;
      else return;
      event.preventDefault();
      paceBtns[next].focus();
      setPace(paceBtns[next].dataset.tePaceBtn as Pace);
    });
  });
  if (paceGroup) paceGroup.dataset.ready = "true";

  /* ---- Panels ----------------------------------------------------------- */

  const panels = Array.from(document.querySelectorAll<HTMLElement>("[data-te-panel]"));
  panels.forEach((panel) => (panel.hidden = true));
  let opener: HTMLElement | null = null;
  let called: HTMLElement | null = null;
  let closeTimer = 0;
  let openTimer = 0;

  const clipFrom = (panel: HTMLElement, from: HTMLElement | null) => {
    const box = panel.getBoundingClientRect();
    const block = (from?.querySelector(".te-block") ?? from)?.getBoundingClientRect();
    if (!block || !box.width) return "inset(48% 48% 48% 48%)";
    const top = Math.max(0, block.top - box.top);
    const left = Math.max(0, block.left - box.left);
    const right = Math.max(0, box.right - block.right);
    const bottom = Math.max(0, box.bottom - block.bottom);
    return `inset(${top}px ${right}px ${bottom}px ${left}px)`;
  };

  const startLap = (panel: HTMLElement) => {
    const el = panel.querySelector<HTMLElement>("[data-te-lap]");
    if (!el || reduce.matches) return;
    const length = Number(el.dataset.teLap) || 600;
    /* A figure with two ends is ridden from the first to the last, then again. */
    const frames: Keyframe[] = el.dataset.teLapOpen
      ? [
          { offsetDistance: "0%", opacity: 0 },
          { offsetDistance: "5%", opacity: 1, offset: 0.05 },
          { offsetDistance: "95%", opacity: 1, offset: 0.95 },
          { offsetDistance: "100%", opacity: 0 },
        ]
      : [{ offsetDistance: "0%" }, { offsetDistance: "100%" }];
    const anim = el.animate(frames, {
      duration: (length / SPEED.trot) * 1000,
      iterations: Infinity,
    });
    laps.set(panel, anim);
    tuneLaps();
  };

  const openPanel = (id: string, from: HTMLElement) => {
    const panel = panels.find((item) => item.dataset.tePanel === id);
    if (!panel || openId) return;
    window.clearTimeout(closeTimer);
    opener = from;
    openId = id;
    cancelAnimationFrame(raf);
    raf = 0;

    panel.hidden = false;
    panel.style.clipPath = clipFrom(panel, from);
    stage.dataset.open = id;
    document.body.dataset.teOpen = id;
    overview.inert = true;
    from.setAttribute("aria-expanded", "true");
    void panel.offsetWidth;
    panel.classList.add("is-open");
    /* Open exactly as far as the edges of the page, so the wipe spends its
       whole length on screen; then let go so a resize cannot uncover an edge. */
    const box = panel.getBoundingClientRect();
    const reach = [
      box.top + window.scrollY + 4,
      document.documentElement.clientWidth - box.right + 4,
      60,
      box.left + 4,
    ];
    panel.style.clipPath = `inset(${reach.map((n) => `${-Math.max(0, n)}px`).join(" ")})`;
    window.clearTimeout(openTimer);
    openTimer = window.setTimeout(
      () => {
        if (openId === id) panel.style.clipPath = "inset(-100vmax)";
      },
      reduce.matches ? 0 : 640 * TEMPO[pace],
    );
    startLap(panel);

    const top = stage.getBoundingClientRect().top;
    if (top < -4 || top > window.innerHeight * 0.4) {
      stage.scrollIntoView({ block: "start", behavior: reduce.matches ? "auto" : "smooth" });
    }
    panel.focus({ preventScroll: true });
  };

  const closePanel = (refocus = true) => {
    const panel = panels.find((item) => item.dataset.tePanel === openId);
    if (!panel) return;
    const from = opener;
    window.clearTimeout(openTimer);
    panel.classList.remove("is-open");
    const box = panel.getBoundingClientRect();
    panel.style.transition = "none";
    panel.style.clipPath = `inset(${-(box.top + window.scrollY + 4)}px ${-(document.documentElement.clientWidth - box.right + 4)}px -60px ${-(box.left + 4)}px)`;
    void panel.offsetWidth;
    panel.style.transition = "";
    panel.style.clipPath = clipFrom(panel, from);
    delete stage.dataset.open;
    delete document.body.dataset.teOpen;
    overview.inert = false;
    from?.setAttribute("aria-expanded", "false");
    laps.get(panel)?.cancel();
    laps.delete(panel);
    openId = null;
    opener = null;
    if (refocus) from?.focus({ preventScroll: true });
    const finish = () => {
      panel.hidden = true;
      panel.style.clipPath = "";
    };
    if (reduce.matches) finish();
    else closeTimer = window.setTimeout(finish, 620 * TEMPO[pace]);
    schedule();
  };

  markerEls.forEach((el) => {
    const id = el.dataset.teOpen;
    el.addEventListener("click", () => {
      if (id && openId) return;
      called?.classList.remove("is-called");
      called = null;
      if (id) {
        called = el;
        el.classList.add("is-called");
        rideTo(el, () => {
          el.classList.remove("is-called");
          openPanel(id, el);
        });
      } else if (!(el.getAttribute("href") || "").startsWith("tel:")) {
        rideTo(el);
      }
    });
  });

  document.querySelectorAll<HTMLElement>("[data-te-back]").forEach((btn) => {
    btn.addEventListener("click", () => closePanel());
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && openId) closePanel();
  });

  /* ---- Entry form ------------------------------------------------------- */

  document.querySelectorAll<HTMLElement>("[data-te-prefill]").forEach((link) => {
    link.addEventListener("click", () => {
      const value = link.dataset.tePrefill;
      const select = document.querySelector<HTMLSelectElement>("[data-te-enquiry-select]");
      if (select && value) {
        select.value = value;
        select.dispatchEvent(new Event("change", { bubbles: true }));
      }
      if (openId) closePanel(false);
    });
  });

  const form = document.querySelector<HTMLFormElement>("[data-te-form]");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const fd = new FormData(form);
    const to = "info@tullymurryequestrian.co.uk";
    const subject = `Tullymurry Equestrian Enquiry: ${fd.get("activity")} (${fd.get("name")})`;
    const body = [
      `Name: ${fd.get("name")}`,
      `Phone: ${fd.get("phone")}`,
      `Class entered: ${fd.get("activity")}`,
      `Pace: ${fd.get("experience")}`,
      `Preferred days & notes: ${fd.get("notes") || "None"}`,
    ].join("\n");
    const enquiry = new CustomEvent("mm:enquiry", { cancelable: true, detail: { to, subject, body } });
    if (window.dispatchEvent(enquiry)) {
      window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
  });

  /* ---- Start ------------------------------------------------------------ */

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      onScreen = entries[0]?.isIntersecting ?? true;
      if (onScreen) schedule();
    }).observe(stage);
  }
  document.addEventListener("visibilitychange", schedule);
  reduce.addEventListener("change", () => {
    if (reduce.matches) {
      cancelAnimationFrame(raf);
      raf = 0;
      mode = "large";
      settle();
    } else {
      clearPrints();
      schedule();
    }
  });

  setPace(pace, false);
  if (reduce.matches) {
    mode = "large";
    s = 150;
    settle();
  }
}
