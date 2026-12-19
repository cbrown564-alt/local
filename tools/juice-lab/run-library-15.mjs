#!/usr/bin/env node
/**
 * Generate & deeply audit the 15-business Juice 1 Design-Distillation Library.
 * Outputs under tools/juice-lab/library/<slug>/ using compact JPEG captures (~2MB/site)
 * and extracts full CSS/typography/header/hero/section-rhythm design anatomy JSON.
 */
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import puppeteer from "puppeteer-core";
import { runJuice } from "./run-juice.mjs";

const ROOT = process.cwd();
const LIB_DATA = JSON.parse(fs.readFileSync(path.join(ROOT, "tools/juice-lab/library-15.json"), "utf8"));
const LIB_ROOT = path.join(ROOT, "tools/juice-lab/library");
const CHROME_PATH = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

function buildPrompt(biz) {
  const isRemaster = biz.mode === "live-remaster" && biz.liveRef;
  const intro = isRemaster
    ? `I have attached a screenshot of ${biz.name}'s current live website (${biz.website}). Use it to understand their genuine existing brand personality, colours, or visual cues, while completely stripping away dated layout clutter and elevating it into an unforgettable, modern standalone homepage.`
    : `Design an unforgettable, standalone homepage for ${biz.name} in ${biz.town}, Northern Ireland.`;

  const contactLines = [
    `Address: ${biz.address}`,
    biz.phone ? `Verified phone: ${biz.phone}` : `Phone: not published (do NOT invent one)`,
    biz.email ? `Verified email: ${biz.email}` : `Email: not published (do NOT invent one)`,
    biz.tourEmail ? `Tour booking email: ${biz.tourEmail}` : null,
    `Hours: ${biz.hours}`,
  ].filter(Boolean);

  return [
    intro,
    ``,
    `What visitors actually come here to do:`,
    biz.customerProblem,
    ``,
    `Art direction & atmosphere:`,
    biz.moodNudge,
    `Choose whatever header structure, hero composition, typography pairing, colour world, and below-the-fold editorial rhythm genuinely serves THIS specific business best — do not force a generic template.`,
    ``,
    `Include one genuinely useful, working interactive vanilla JS section tailored directly to the visitor's goal above (e.g. planner, filter, specifier, booking/enquiry brief builder, or day/service matcher).`,
    ``,
    `Verified business facts:`,
    ...biz.facts.map((f) => `- ${f}`),
    ``,
    `Practical details:`,
    ...contactLines.map((l) => `- ${l}`),
    ``,
    `MANDATORY TECHNICAL & HONESTY RULES:`,
    `- DO NOT use opacity: 0 scroll-reveal CSS or IntersectionObserver fade-ins anywhere. Every heading, card, row, and dynamic item MUST render immediately at opacity: 1.`,
    `- Use ONLY verified facts, contacts, hours, and GBP £ prices (never € unless ROI-specific). Never invent emails, phones, prices, testimonials, star ratings, promo discounts ("10% OFF"), fake partner/trust badges, language switchers, or agency footer credits ("Developed by...", "© 2024").`,
    `- Speak naturally as the business itself (never echo category phrases like "independent shops" or "trades & workshops").`,
    `- Keep generated imagery authentic to Northern Ireland / County Down geography and the real trade.`,
    `- Include one quiet footer line: "Photography on this preview is illustrative."`,
  ].join("\n");
}

async function runPool(items, concurrency, worker) {
  const results = [];
  let idx = 0;
  async function next() {
    while (idx < items.length) {
      const i = idx++;
      results[i] = await worker(items[i], i);
    }
  }
  await Promise.all(Array.from({ length: concurrency }, next));
  return results;
}

function rgbToHex(rgb) {
  if (!rgb) return null;
  const m = rgb.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
  if (!m || (m[4] !== undefined && parseFloat(m[4]) === 0)) return null;
  return "#" + [m[1], m[2], m[3]].map((n) => Number(n).toString(16).padStart(2, "0")).join("");
}

function luminance(hex) {
  if (!hex || hex.length !== 7) return 0.5;
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.7152 * 0 + 0.0722 * b;
}

function trueLuminance(hex) {
  if (!hex || hex.length !== 7) return 0.5;
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
};

async function auditLibrary(businesses) {
  const server = http.createServer((req, res) => {
    const p = path.join(LIB_ROOT, decodeURIComponent(req.url.split("?")[0]));
    if (!p.startsWith(LIB_ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) {
      return res.writeHead(404).end();
    }
    res.writeHead(200, { "Content-Type": MIME[path.extname(p).toLowerCase()] || "application/octet-stream" });
    fs.createReadStream(p).pipe(res);
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const port = server.address().port;

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  try {
    for (const biz of businesses) {
      const dir = path.join(LIB_ROOT, biz.slug, "juice");
      const htmlPath = path.join(dir, "index.html");
      if (!fs.existsSync(htmlPath)) continue;
      const html = fs.readFileSync(htmlPath, "utf8");
      const meta = JSON.parse(fs.readFileSync(path.join(dir, "meta.json"), "utf8"));

      const page = await browser.newPage();
      await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
      const pageErrors = [];
      page.on("pageerror", (e) => pageErrors.push(e.message));

      const url = `http://127.0.0.1:${port}/${biz.slug}/juice/index.html`;
      await page.goto(url, { waitUntil: "networkidle2", timeout: 30000 }).catch(() => {});
      await new Promise((r) => setTimeout(r, 800));

      // Compact high-quality JPEG captures to protect disk budget
      await page.screenshot({ path: path.join(dir, "desktop-fold.jpg"), type: "jpeg", quality: 84, fullPage: false });

      const anatomy = await page.evaluate(() => {
        const bodyCs = getComputedStyle(document.body);
        const h1 = document.querySelector("h1");
        const h1Cs = h1 ? getComputedStyle(h1) : null;
        const header = document.querySelector("header, nav");
        const headerCs = header ? getComputedStyle(header) : null;
        const headerRect = header ? header.getBoundingClientRect() : { height: 0, width: 0, top: 0 };
        const headerLinks = header ? [...header.querySelectorAll("a, button")].map((x) => x.textContent.replace(/\s+/g, " ").trim()).filter(Boolean) : [];
        const hero = document.querySelector("main > section, section, .hero, [class*='hero']") || document.body;
        const heroCs = getComputedStyle(hero);
        const heroRect = hero.getBoundingClientRect();

        // Check CSS design patterns: hairline borders vs shadows vs radii
        const allCards = [...document.querySelectorAll("section, article, div, button, a")].slice(0, 250);
        let shadowCount = 0;
        let hairlineBorderCount = 0;
        const radii = [];
        for (const el of allCards) {
          const cs = getComputedStyle(el);
          if (cs.boxShadow && cs.boxShadow !== "none") shadowCount++;
          if (
            ["1px", "0.5px"].includes(cs.borderTopWidth) ||
            ["1px", "0.5px"].includes(cs.borderBottomWidth)
          ) hairlineBorderCount++;
          const r = parseFloat(cs.borderRadius);
          if (r > 0 && r < 200) radii.push(Math.round(r));
        }

        const zeroOpacityBlocks = [...document.querySelectorAll("section *, article, .card")].filter((el) => {
          const cs = getComputedStyle(el);
          const r = el.getBoundingClientRect();
          return cs.opacity === "0" && r.height > 20 && r.width > 50;
        }).length;

        const imgs = [...document.querySelectorAll("img")].map((i) => ({
          src: i.getAttribute("src"),
          ok: i.complete && i.naturalWidth > 0,
          w: i.naturalWidth,
          h: i.naturalHeight,
        }));

        const sections = [...document.querySelectorAll("section")].map((s) => {
          const cs = getComputedStyle(s);
          const heading = s.querySelector("h1, h2, h3");
          return {
            bg: cs.backgroundColor,
            height: Math.round(s.getBoundingClientRect().height),
            heading: heading ? heading.textContent.replace(/\s+/g, " ").trim().slice(0, 60) : "",
          };
        });

        const colorCounts = new Map();
        for (const el of document.querySelectorAll("body, header, section, footer, a, button, h1, h2")) {
          const cs = getComputedStyle(el);
          for (const c of [cs.backgroundColor, cs.color]) {
            if (c && c !== "rgba(0, 0, 0, 0)") colorCounts.set(c, (colorCounts.get(c) || 0) + 1);
          }
        }
        const topColors = [...colorCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10).map(([c]) => c);

        const controls = document.querySelectorAll("button, input, select, textarea, [role='tab']").length;
        const scriptBytes = [...document.querySelectorAll("script")].reduce((a, s) => a + (s.textContent || "").length, 0);

        return {
          title: document.title,
          docHeight: document.documentElement.scrollHeight,
          overflowDesktopPx: Math.max(0, document.documentElement.scrollWidth - window.innerWidth),
          bodyBg: bodyCs.backgroundColor,
          bodyColor: bodyCs.color,
          bodyFont: bodyCs.fontFamily,
          bodySizePx: parseFloat(bodyCs.fontSize),
          heroBg: heroCs.backgroundColor,
          heroHeight: Math.round(heroRect.height),
          headerHeight: Math.round(headerRect.height),
          headerPosition: headerCs ? headerCs.position : "none",
          headerBg: headerCs ? headerCs.backgroundColor : "",
          headerLinks,
          h1Text: h1 ? h1.textContent.replace(/\s+/g, " ").trim().slice(0, 140) : "",
          h1Font: h1Cs ? h1Cs.fontFamily : "",
          h1SizePx: h1Cs ? parseFloat(h1Cs.fontSize) : 0,
          h1Weight: h1Cs ? h1Cs.fontWeight : "",
          h1LetterSpacing: h1Cs ? h1Cs.letterSpacing : "",
          h1LineHeight: h1Cs ? h1Cs.lineHeight : "",
          displayBodyRatio: h1Cs ? Number((parseFloat(h1Cs.fontSize) / Math.max(10, parseFloat(bodyCs.fontSize))).toFixed(2)) : 0,
          shadowCount,
          hairlineBorderCount,
          medianRadiusPx: radii.length ? radii.sort((a, b) => a - b)[Math.floor(radii.length / 2)] : 0,
          zeroOpacityBlocks,
          sectionCount: sections.length,
          sections,
          totalImages: imgs.length,
          brokenImageCount: imgs.filter((i) => !i.ok).length,
          controls,
          scriptBytes,
          topColors,
          visibleText: document.body.innerText || "",
        };
      });

      const capH = Math.min(anatomy.docHeight || 3000, 11000);
      await page.screenshot({
        path: path.join(dir, "desktop-full.jpg"),
        type: "jpeg",
        quality: 76,
        clip: { x: 0, y: 0, width: 1440, height: capH },
      });

      await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
      await page.goto(url, { waitUntil: "networkidle2", timeout: 30000 }).catch(() => {});
      await new Promise((r) => setTimeout(r, 600));
      await page.screenshot({ path: path.join(dir, "mobile-fold.jpg"), type: "jpeg", quality: 82, fullPage: false });
      const overflowMobilePx = await page.evaluate(() => Math.max(0, document.documentElement.scrollWidth - window.innerWidth));
      await page.close();

      const googleFonts = [...new Set([...html.matchAll(/family=([A-Za-z0-9+_-]+)(?::|&|"|')/g)].map((m) => decodeURIComponent(m[1].replace(/\+/g, " "))))];
      const bodyBgHex = rgbToHex(anatomy.bodyBg);
      const heroBgHex = rgbToHex(anatomy.heroBg) || bodyBgHex;
      const paletteHex = [...new Set(anatomy.topColors.map(rgbToHex).filter(Boolean))];
      const themeTone = trueLuminance(bodyBgHex) < 0.35 ? "dark" : "light";

      const audit = {
        slug: biz.slug,
        name: biz.name,
        trade: biz.trade,
        mode: biz.mode,
        googleFonts,
        themeTone,
        bodyBgHex,
        heroBgHex,
        paletteHex,
        h1Text: anatomy.h1Text,
        h1Font: anatomy.h1Font,
        h1SizePx: anatomy.h1SizePx,
        h1Weight: anatomy.h1Weight,
        h1LetterSpacing: anatomy.h1LetterSpacing,
        h1LineHeight: anatomy.h1LineHeight,
        bodySizePx: anatomy.bodySizePx,
        displayBodyRatio: anatomy.displayBodyRatio,
        headerHeight: anatomy.headerHeight,
        headerPosition: anatomy.headerPosition,
        headerLinkCount: anatomy.headerLinks.length,
        headerLinks: anatomy.headerLinks.slice(0, 10),
        heroHeight: anatomy.heroHeight,
        sectionCount: anatomy.sectionCount,
        sections: anatomy.sections,
        shadowCount: anatomy.shadowCount,
        hairlineBorderCount: anatomy.hairlineBorderCount,
        medianRadiusPx: anatomy.medianRadiusPx,
        zeroOpacityBlocks: anatomy.zeroOpacityBlocks,
        totalImages: anatomy.totalImages,
        brokenImageCount: anatomy.brokenImageCount,
        controls: anatomy.controls,
        scriptBytes: anatomy.scriptBytes,
        overflowDesktopPx: anatomy.overflowDesktopPx,
        overflowMobilePx,
        pageErrors,
        costUsd: meta.costUsd,
        latencyMs: meta.latencyMs,
        completionTokens: meta.completionTokens,
      };
      fs.writeFileSync(path.join(dir, "audit.json"), JSON.stringify(audit, null, 2));
      console.log(
        `AUDITED ${biz.slug.padEnd(28)} | ${themeTone.padEnd(5)} ${bodyBgHex} | H1:${anatomy.h1SizePx}px (${anatomy.displayBodyRatio}x) | fonts:[${googleFonts.join(",")}] | imgs:${anatomy.totalImages}(brk:${anatomy.brokenImageCount}) | zeroOp:${anatomy.zeroOpacityBlocks} | ovf:${anatomy.overflowDesktopPx}/${overflowMobilePx} | err:${pageErrors.length}`
      );
    }
  } finally {
    await browser.close();
    server.close();
  }
}

const filter = process.argv.slice(2);
const selected = filter.length ? LIB_DATA.businesses.filter((b) => filter.includes(b.slug)) : LIB_DATA.businesses;

console.log(`Generating 15-business Juice 1 Library (${selected.length} businesses, concurrency=5)...`);
await runPool(selected, 5, async (biz) => {
  const outMeta = path.join(LIB_ROOT, biz.slug, "juice", "meta.json");
  if (fs.existsSync(outMeta) && !process.env.FORCE) {
    console.log(`SKIP (exists): ${biz.slug}`);
    return JSON.parse(fs.readFileSync(outMeta, "utf8"));
  }
  const refs = biz.liveRef && fs.existsSync(path.join(ROOT, biz.liveRef)) ? [path.join(ROOT, biz.liveRef)] : [];
  console.log(`CALLING juice/juice-1 -> ${biz.slug} [${biz.mode}, refs=${refs.length}] ...`);
  try {
    const m = await runJuice({
      slug: biz.slug,
      variant: "juice",
      axis: biz.mode,
      prompt: buildPrompt(biz),
      referenceImages: refs,
      outRoot: LIB_ROOT,
    });
    console.log(`DONE ${biz.slug} | ${(m.latencyMs / 1000).toFixed(1)}s | $${m.costUsd} | ${m.tryjuiceImageCount} imgs`);
    return m;
  } catch (e) {
    console.error(`FAIL ${biz.slug}:`, e.message);
    return { slug: biz.slug, error: e.message };
  }
});

console.log("\nRunning deep CSS/DOM anatomy audit & compact JPEG capture on all 15 library alternatives...");
await auditLibrary(selected);
console.log("Library generation & audit complete!");
