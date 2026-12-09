/* ==========================================================================
   Nano Banana Parallax — Reversible 2.5D Scroll & Fine-Pointer Stage Engine
   Drives z-scene, Z-sandwiched cover title, z-mid, z-near, story reveal,
   bar-free header reveal, and deterministic QA hooks (?p=, ?screenshot=1,
   ?reducedMotion=1).
   ========================================================================== */

interface Vector4 {
  x0: number;
  y0: number;
  dx: number;
  dy: number;
  s0: number;
  ds: number;
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function parseVec(raw: string | undefined, fallback: Vector4): Vector4 {
  if (!raw) return fallback;
  const parts = raw.split(",").map((s) => Number(s.trim()));
  if (parts.length < 6 || parts.some((n) => !Number.isFinite(n))) return fallback;
  return {
    x0: parts[0],
    y0: parts[1],
    dx: parts[2],
    dy: parts[3],
    s0: parts[4],
    ds: parts[5],
  };
}

export function initParallaxHero() {
  const hero = document.querySelector<HTMLElement>("[data-parallax-hero]");
  if (!hero) return;

  document.body.classList.add("has-parallax-hero");

  const params = new URLSearchParams(window.location.search);
  const screenshotMode = params.get("screenshot") === "1";
  const forcedReduced = params.get("reducedMotion") === "1";
  const forcedP = params.has("p") ? clamp(Number(params.get("p")), 0, 1) : null;

  const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mqFine = window.matchMedia("(pointer: fine)");
  const isReduced = forcedReduced || mqReduced.matches;

  if (isReduced) {
    document.body.classList.add("is-reduced-motion");
  }

  const header = document.querySelector<HTMLElement>("body.concept-page > header");
  const banner = document.querySelector<HTMLElement>(".mm-concept-banner");
  const sceneEl = hero.querySelector<HTMLImageElement>("[data-px-scene]");
  const titleWrap = hero.querySelector<HTMLElement>("[data-px-cover]");
  const midEl = hero.querySelector<HTMLImageElement>("[data-px-mid]");
  const nearEl = hero.querySelector<HTMLImageElement>("[data-px-near]");
  const storyEl = hero.querySelector<HTMLElement>("[data-px-story]");

  const syncBannerOffset = () => {
    const offset = banner ? Math.max(0, Math.round(banner.getBoundingClientRect().bottom)) : 0;
    document.documentElement.style.setProperty("--px-banner-offset", `${offset}px`);
  };
  syncBannerOffset();

  const sceneVec = parseVec(hero.dataset.sceneVec, { x0: 0, y0: 0, dx: 0, dy: -2.2, s0: 1.02, ds: 0.07 });
  const midVec = parseVec(hero.dataset.midVec, { x0: 0, y0: 0, dx: 3.5, dy: 9.5, s0: 1.0, ds: 0.08 });
  const nearVec = parseVec(hero.dataset.nearVec, { x0: 0, y0: 0, dx: -11, dy: 14, s0: 1.0, ds: 0.14 });
  const titleDriftY = Number(hero.dataset.titleDrift ?? "-14");

  let targetPointerX = 0;
  let targetPointerY = 0;
  let pointerX = 0;
  let pointerY = 0;
  let rafId = 0;

  const setHeaderRevealed = (revealed: boolean) => {
    if (!header) return;
    header.classList.toggle("is-parallax-revealed", revealed);
    if (revealed) {
      header.removeAttribute("inert");
    } else {
      header.setAttribute("inert", "");
    }
  };

  const applyFrame = (p: number) => {
    const px = isReduced || screenshotMode ? 0 : pointerX;
    const py = isReduced || screenshotMode ? 0 : pointerY;

    if (sceneEl) {
      const tx = sceneVec.x0 + sceneVec.dx * p - px * 0.65;
      const ty = sceneVec.y0 + sceneVec.dy * p - py * 0.45;
      const sc = sceneVec.s0 + sceneVec.ds * p;
      sceneEl.style.transform = `translate3d(${tx.toFixed(3)}%, ${ty.toFixed(3)}%, 0) scale(${sc.toFixed(4)})`;
    }

    if (midEl) {
      const tx = midVec.x0 + midVec.dx * p + px * 1.15;
      const ty = midVec.y0 + midVec.dy * p + py * 0.7;
      const sc = midVec.s0 + midVec.ds * p;
      midEl.style.transform = `translate3d(${tx.toFixed(3)}%, ${ty.toFixed(3)}%, 0) scale(${sc.toFixed(4)})`;
    }

    if (nearEl) {
      const tx = nearVec.x0 + nearVec.dx * p + px * 2.15;
      const ty = nearVec.y0 + nearVec.dy * p + py * 1.3;
      const sc = nearVec.s0 + nearVec.ds * p;
      nearEl.style.transform = `translate3d(${tx.toFixed(3)}%, ${ty.toFixed(3)}%, 0) scale(${sc.toFixed(4)})`;
      const nearBlur = p > 0.42 && !isReduced ? clamp((p - 0.42) * 5.5, 0, 2.4) : 0;
      nearEl.style.filter = nearBlur > 0.08 ? `blur(${nearBlur.toFixed(2)}px)` : "none";
    }

    if (isReduced) {
      setHeaderRevealed(true);
      if (titleWrap) {
        titleWrap.style.opacity = "1";
        titleWrap.style.transform = "none";
      }
      if (storyEl) {
        storyEl.style.opacity = "1";
        storyEl.style.transform = "none";
        storyEl.classList.add("is-interactive");
      }
      return;
    }

    // Cover title drifts upward & dissolves as visitor scrolls into the story beat
    const titleFade = 1 - smoothstep(0.08, 0.44, p);
    if (titleWrap) {
      const ty = titleDriftY * smoothstep(0, 0.55, p) - py * 0.25;
      titleWrap.style.opacity = titleFade.toFixed(3);
      titleWrap.style.transform = `translate3d(${(-px * 0.25).toFixed(3)}%, ${ty.toFixed(3)}%, 0)`;
    }

    // Story beat fades cleanly into open copy pocket once cover title clears
    const storyAlpha = smoothstep(0.36, 0.64, p);
    if (storyEl) {
      const sy = (1 - storyAlpha) * 20;
      storyEl.style.opacity = storyAlpha.toFixed(3);
      storyEl.style.transform = `translate3d(0, ${sy.toFixed(2)}px, 0)`;
      storyEl.classList.toggle("is-interactive", storyAlpha > 0.65);
    }

    // Reveal clean corner/nav header once scroll begins
    setHeaderRevealed(p > 0.08);
  };

  const computeScrollProgress = (): number => {
    if (forcedP !== null && Number.isFinite(forcedP)) return forcedP;
    const rect = hero.getBoundingClientRect();
    const runway = Math.max(1, hero.offsetHeight - window.innerHeight);
    return clamp(-rect.top / runway, 0, 1);
  };

  const tick = () => {
    rafId = 0;
    syncBannerOffset();
    const p = computeScrollProgress();
    if (!isReduced && !screenshotMode) {
      pointerX += (targetPointerX - pointerX) * 0.1;
      pointerY += (targetPointerY - pointerY) * 0.1;
    }
    applyFrame(p);

    if (
      !isReduced &&
      !screenshotMode &&
      (Math.abs(targetPointerX - pointerX) > 0.002 || Math.abs(targetPointerY - pointerY) > 0.002)
    ) {
      rafId = requestAnimationFrame(tick);
    }
  };

  const schedule = () => {
    if (!rafId) rafId = requestAnimationFrame(tick);
  };

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });

  if (mqFine.matches && !isReduced && !screenshotMode) {
    window.addEventListener(
      "pointermove",
      (e) => {
        targetPointerX = clamp((e.clientX / window.innerWidth - 0.5) * 2, -1, 1);
        targetPointerY = clamp((e.clientY / window.innerHeight - 0.5) * 2, -1, 1);
        schedule();
      },
      { passive: true },
    );
    window.addEventListener("pointerleave", () => {
      targetPointerX = 0;
      targetPointerY = 0;
      schedule();
    });
  }

  // Initial synchronous frame
  applyFrame(computeScrollProgress());

  // Deterministic QA readiness hook (?screenshot=1)
  if (screenshotMode) {
    const imgs = [sceneEl, midEl, nearEl].filter((el): el is HTMLImageElement => Boolean(el));
    const waitImg = (img: HTMLImageElement) =>
      img.complete && img.naturalWidth > 0
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            const done = () => resolve();
            img.addEventListener("load", done, { once: true });
            img.addEventListener("error", done, { once: true });
            window.setTimeout(done, 4500);
          });

    Promise.all([Promise.all(imgs.map(waitImg)), document.fonts.ready]).then(() => {
      applyFrame(computeScrollProgress());
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const qaBoxes: Array<Record<string, unknown>> = [];
          const collect = (el: HTMLElement | null, label: string) => {
            if (!el) return;
            let cur: HTMLElement | null = el;
            while (cur && cur !== document.body) {
              const cs = getComputedStyle(cur);
              if (parseFloat(cs.opacity || "1") < 0.25 || cs.visibility === "hidden" || cs.display === "none") {
                return;
              }
              cur = cur.parentElement;
            }
            const cs = getComputedStyle(el);
            const r = el.getBoundingClientRect();
            if (r.width < 4 || r.height < 4) return;
            qaBoxes.push({
              label,
              color: cs.color,
              fontSize: parseFloat(cs.fontSize) || 16,
              fontWeight: cs.fontWeight,
              x0: Math.round(r.left),
              y0: Math.round(r.top),
              x1: Math.round(r.right),
              y1: Math.round(r.bottom),
            });
          };
          collect(hero.querySelector("[data-qa-label='cover-h1']"), "cover-h1");
          collect(hero.querySelector("[data-qa-label='story-h2']"), "story-h2");
          collect(hero.querySelector("[data-qa-label='story-body']"), "story-body");
          (window as unknown as { __QA_TEXT_BOXES__?: unknown }).__QA_TEXT_BOXES__ = qaBoxes;
          document.body.id = "screenshot-ready";
        });
      });
    });
  }
}
