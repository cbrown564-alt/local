/**
 * Layout rules for a concept page's header and mobile action bar.
 *
 * Used by `tools/check/check-concept-headers.mjs`. Each fault is a short stable
 * string, so it can be compared with the recorded baseline.
 */

/** Phone, tablet and desktop widths, including the narrow gaps between common breakpoints. */
export const HEADER_WIDTHS = [
  320, 344, 360, 375, 390, 412, 430, 480, 560, 600, 640, 690, 720, 768, 820, 900, 960, 1024, 1100,
  1150, 1280, 1440,
];

const DOCK_WIDTH = 390;
const VIEWPORT_HEIGHT = 844;

/** Runs in the page. Returns the header faults at the current viewport width. */
const measureHeader = () => {
  const header = document.querySelector("body.concept-page header");
  if (!header || !header.checkVisibility()) return [];

  const vw = document.documentElement.clientWidth;
  const faults = new Set();
  const label = (text) => text.replace(/\s+/g, " ").trim().slice(0, 32);
  const isShown = (el) =>
    el.checkVisibility({ opacityProperty: true, visibilityProperty: true, contentVisibilityAuto: true });

  // The part of a rect that clipping ancestors leave on screen, and whether an
  // ancestor cuts it off sideways. Scrollable rails are allowed to run long.
  const clipTo = (rect, el) => {
    let { left, right, top, bottom } = rect;
    let cut = 0;
    for (let p = el; p && p !== document.body; p = p.parentElement) {
      const cs = getComputedStyle(p);
      if (cs.clipPath !== "none") return null;
      if (cs.display === "inline") continue;
      const hidesX = cs.overflowX !== "visible";
      const hidesY = cs.overflowY !== "visible";
      if (!hidesX && !hidesY) continue;
      const box = p.getBoundingClientRect();
      if (hidesX) {
        const scrolls = cs.overflowX === "auto" || cs.overflowX === "scroll";
        const lost = Math.max(0, right - box.right, box.left - left);
        if (!scrolls) cut = Math.max(cut, lost);
        left = Math.max(left, box.left);
        right = Math.min(right, box.right);
      }
      if (hidesY) {
        top = Math.max(top, box.top);
        bottom = Math.min(bottom, box.bottom);
      }
    }
    if (right - left < 2 || bottom - top < 2) return null;
    return { left, right, top, bottom, cut };
  };

  const texts = [];
  const walker = document.createTreeWalker(header, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = label(node.textContent);
    const el = node.parentElement;
    if (!text || el.closest("dialog, select, script, style, [aria-hidden='true']") || !isShown(el)) continue;

    const range = document.createRange();
    range.selectNodeContents(node);
    const size = parseFloat(getComputedStyle(el).fontSize);
    const lines = [];
    let cut = 0;
    for (const raw of range.getClientRects()) {
      if (raw.width < 2) continue;
      const seen = clipTo(raw, el);
      if (!seen) continue;
      cut = Math.max(cut, seen.cut);
      // Compare the letters, not the line box, so tight stacked lines are fine.
      const middle = (raw.top + raw.bottom) / 2;
      lines.push({ left: seen.left, right: seen.right, top: middle - size * 0.36, bottom: middle + size * 0.36 });
    }
    if (!lines.length) continue;

    const control = el.closest("a, button");
    const isBrand = !!control?.matches("[class*='brand'], [class*='wordmark'], [class*='crest'], [class*='logo'], [href='#top'], [href='#'], [href='/']");
    texts.push({ el, text, lines });

    const rows = lines.filter((line, i) => i === 0 || line.top - lines[i - 1].top > size * 0.6).length;
    // A long business name may stack on purpose; an action or menu link may not.
    if (control && !isBrand && rows > 1) faults.add(`"${text}" wraps`);
    if (cut > 3) faults.add(`"${text}" is cut off`);
    if (!control && lines.some((line) => line.right > vw + 1 || line.left < -1)) {
      faults.add(`"${text}" runs off screen`);
    }
  }

  const boxes = [...header.querySelectorAll("a, button, nav")].filter((el) => {
    if (el.closest("dialog, [aria-hidden='true']") || !isShown(el)) return false;
    const cs = getComputedStyle(el);
    const painted = !/^(transparent|rgba\(.*, 0\))$/.test(cs.backgroundColor);
    return painted || parseFloat(cs.borderLeftWidth) > 0;
  });
  for (const el of header.querySelectorAll("a, button")) {
    if (el.closest("dialog, [aria-hidden='true']") || !isShown(el)) continue;
    const seen = clipTo(el.getBoundingClientRect(), el.parentElement);
    if (seen && (seen.right > vw + 1 || seen.left < -1)) {
      faults.add(`"${label(el.getAttribute("aria-label") || el.textContent)}" runs off screen`);
    }
  }

  // Content can stay on screen yet push past the page margin.
  for (const row of [header, ...header.querySelectorAll("div, nav, ul")]) {
    const cs = getComputedStyle(row);
    if (!/flex|grid/.test(cs.display) || cs.overflowX !== "visible") continue;
    if (row.closest("dialog, [aria-hidden='true']") || !isShown(row)) continue;
    const box = row.getBoundingClientRect();
    if (box.width < 2) continue;
    for (const child of row.children) {
      if (/absolute|fixed/.test(getComputedStyle(child).position) || !isShown(child)) continue;
      const rect = child.getBoundingClientRect();
      if (rect.width > 2 && (rect.right > box.right + 3 || rect.left < box.left - 3)) {
        const name = label(child.getAttribute("aria-label") || child.textContent) || child.tagName.toLowerCase();
        faults.add(`"${name}" spills out of its row`);
      }
    }
  }

  const collides = (a, b) =>
    Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 &&
    Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 3;

  texts.forEach((a, i) => {
    for (const b of texts.slice(i + 1)) {
      if (a.lines.some((x) => b.lines.some((y) => collides(x, y)))) faults.add(`"${a.text}" overlaps "${b.text}"`);
    }
    for (const box of boxes) {
      if (box.contains(a.el) || a.el.contains(box)) continue;
      const seen = clipTo(box.getBoundingClientRect(), box.parentElement);
      if (seen && a.lines.some((x) => collides(x, seen))) {
        faults.add(`"${a.text}" overlaps "${label(box.getAttribute("aria-label") || box.textContent)}"`);
      }
    }
  });
  return [...faults];
};

/** Runs in the page, scrolled past the hero. Returns faults in the mobile action bar. */
const measureDock = () => {
  const faults = [];
  const docks = [...document.querySelectorAll(".mm-mobile-dock")];
  const shared = docks.filter((d) => d.querySelector(".mm-dock-btn"));
  if (docks.length > shared.length) faults.push("mobile bar is hard-coded, so it never appears");
  if (!shared.length) return faults;

  const dock = shared[0];
  if (!dock.classList.contains("is-visible")) faults.push("mobile bar stays hidden past the hero");

  const canvas = new OffscreenCanvas(1, 1).getContext("2d", { willReadFrequently: true });
  const paint = (layers) => {
    canvas.fillStyle = "#fff";
    canvas.fillRect(0, 0, 1, 1);
    for (const colour of layers) {
      canvas.fillStyle = colour;
      canvas.fillRect(0, 0, 1, 1);
    }
    return [...canvas.getImageData(0, 0, 1, 1).data].slice(0, 3);
  };
  const luminance = (rgb) => {
    const [r, g, b] = rgb.map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  for (const button of dock.querySelectorAll(".mm-dock-btn")) {
    const text = button.textContent.trim();
    const layers = [getComputedStyle(dock).backgroundColor, getComputedStyle(button).backgroundColor];
    const back = luminance(paint(layers));
    const ink = luminance(paint([...layers, getComputedStyle(button).color]));
    const ratio = (Math.max(back, ink) + 0.05) / (Math.min(back, ink) + 0.05);
    if (ratio < 4.5) faults.push(`mobile bar "${text}" is hard to read`);
    const href = button.getAttribute("href") || "";
    if (href.startsWith("#") && !document.getElementById(href.slice(1))) {
      faults.push(`mobile bar "${text}" links to nothing`);
    }
  }
  return faults;
};

const settle = (page) =>
  page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));

/**
 * Audits an already loaded concept page. The page must be the foreground tab of
 * its browser: background tabs pause the observer that reveals the mobile bar.
 *
 * @returns {Promise<Map<string, number[]>>} each fault and the widths it shows at
 */
export async function auditHeader(page, widths = HEADER_WIDTHS) {
  const faults = new Map();
  const add = (fault, width) => faults.set(fault, [...(faults.get(fault) ?? []), width]);

  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  for (const width of widths) {
    await page.setViewport({ width, height: VIEWPORT_HEIGHT });
    await settle(page);
    for (const fault of await page.evaluate(measureHeader)) add(fault, width);
  }

  await page.setViewport({ width: DOCK_WIDTH, height: VIEWPORT_HEIGHT });
  await settle(page);
  const hasDock = await page.evaluate(() => {
    const hero = document.querySelector("main > section:first-child");
    if (hero) window.scrollTo({ top: hero.getBoundingClientRect().bottom + scrollY + 40, behavior: "instant" });
    return !!document.querySelector(".mm-mobile-dock .mm-dock-btn");
  });
  if (hasDock) {
    await page.waitForSelector(".mm-mobile-dock.is-visible", { timeout: 1500 }).catch(() => {});
  }
  for (const fault of await page.evaluate(measureDock)) add(fault, DOCK_WIDTH);

  const nested = await page.evaluate(
    () => !!document.querySelector("body.concept-page header") && !document.querySelector("body.concept-page > header"),
  );
  if (nested) add("header is not a direct child of <body>, so the shared menu and mobile bar are skipped", 0);
  return faults;
}
