#!/usr/bin/env node
/**
 * Headless Chromium layout & craft audit for built concept pages in dist/.
 *
 * Usage:
 *   pnpm audit:renders                                 # audit all concepts in dist/
 *   pnpm audit:renders mourne-windows the-yellow-heifer # audit specific slugs
 *   pnpm audit:renders mourne-windows --capture=.scratch/review
 *   pnpm audit:renders --check-og                      # also assert public/media/og/<slug>.jpg > 10KB
 *
 * Checks per concept:
 *   - 0px horizontal overflow at desktop (1440x900) and mobile (390x844)
 *   - 0 uncaught pageerror exceptions
 *   - Symmetric desktop header inner rail (|left - right| <= 2px) when centred
 *   - Non-colliding solid/bordered <mark> highlight line boxes on <h1>
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";
import { findChrome } from "../lib/chrome.mjs";
import { projectRoot } from "../lib/public-slugs.mjs";

const distDir = path.join(projectRoot, "dist");
const conceptsDist = path.join(distDir, "concepts");

if (!fs.existsSync(conceptsDist)) {
  console.error("dist/concepts/ not found. Run `pnpm build` first.");
  process.exit(1);
}

const args = process.argv.slice(2);
const checkOg = args.includes("--check-og");
const captureArg = args.find((a) => a.startsWith("--capture="));
const captureDir = captureArg ? path.resolve(projectRoot, captureArg.slice("--capture=".length)) : null;
const explicitSlugs = args.filter((a) => !a.startsWith("--"));

const slugs = explicitSlugs.length
  ? explicitSlugs
  : fs
      .readdirSync(conceptsDist, { withFileTypes: true })
      .filter((e) => e.isDirectory() && fs.existsSync(path.join(conceptsDist, e.name, "index.html")))
      .map((e) => e.name)
      .sort();

if (captureDir) fs.mkdirSync(captureDir, { recursive: true });

const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".woff2": "font/woff2",
  ".json": "application/json",
};

const server = http.createServer((req, res) => {
  const urlPath = (req.url || "/").split("?")[0];
  let filePath = path.join(distDir, urlPath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, "index.html");
  }
  if (!fs.existsSync(filePath)) {
    res.writeHead(404);
    res.end("Not found");
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { "Content-Type": mime[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const port = server.address().port;

let executablePath;
try {
  executablePath = findChrome();
} catch (error) {
  console.error(error.message);
  server.close();
  process.exit(1);
}

const browser = await puppeteer.launch({
  executablePath,
  headless: "new",
  args: process.env.CHROME_NO_SANDBOX ? ["--no-sandbox"] : [],
});
const page = await browser.newPage();

const failures = [];

for (const slug of slugs) {
  const pageErrors = [];
  const onPageError = (err) => pageErrors.push(err.message);
  page.on("pageerror", onPageError);

  const viewports = [
    { name: "desktop-1440", width: 1440, height: 900 },
    { name: "laptop-1150", width: 1150, height: 800 },
    { name: "tablet-1024", width: 1024, height: 768 },
    { name: "split-900", width: 900, height: 800 },
    { name: "tablet-768", width: 768, height: 1024 },
    { name: "mobile-390", width: 390, height: 844 },
  ];

  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  const resp = await page.goto(`http://127.0.0.1:${port}/concepts/${slug}/`, {
    waitUntil: "networkidle2",
    timeout: 30000,
  });
  await page.evaluate(async () => {
    await document.fonts.ready;
  });

  const measureViewport = () =>
    page.evaluate(() => {
      const vw = window.innerWidth;
      const overflow = Math.max(0, document.documentElement.scrollWidth - vw);
      const header = document.querySelector("body.concept-page header");
      let headerSkew = 0;
      let headerClip = 0;
      if (header) {
        const hs = getComputedStyle(header);
        const headerVisible =
          hs.display !== "none" && hs.visibility !== "hidden" && parseFloat(hs.opacity || "1") > 0.05;
        const inner = header.firstElementChild;
        if (headerVisible && inner && header.children.length === 1) {
          const r = inner.getBoundingClientRect();
          const rightGap = Math.max(0, vw - r.right);
          headerSkew = Math.round(Math.abs(r.left - rightGap));
        }
        if (headerVisible) {
          headerClip = Math.max(headerClip, Math.round(header.scrollWidth - header.clientWidth));
          const items = header.querySelectorAll("a, button, nav, .brand, [class*='brand'], [class*='cta'], [class*='actions']");
          for (const el of items) {
            const cs = getComputedStyle(el);
            if (cs.display === "none" || cs.visibility === "hidden") continue;
            const r = el.getBoundingClientRect();
            if (r.width < 1 || r.height < 1) continue;
            if (r.right > vw + 1) headerClip = Math.max(headerClip, Math.round(r.right - vw));
            if (r.left < -1) headerClip = Math.max(headerClip, Math.round(-r.left));
          }
        }
      }
      const mark = document.querySelector("h1 mark");
      let markOverlap = false;
      if (mark) {
        const cs = getComputedStyle(mark);
        const hasBoxFill =
          cs.backgroundColor !== "rgba(0, 0, 0, 0)" && cs.backgroundColor !== "transparent";
        const rects = Array.from(mark.getClientRects()).filter((r) => r.width > 2 && r.height > 2);
        if (hasBoxFill && rects.length > 1) {
          for (let i = 1; i < rects.length; i++) {
            if (rects[i].top < rects[i - 1].bottom - 1) {
              markOverlap = true;
              break;
            }
          }
        }
      }
      return { overflow, headerSkew, headerClip, markOverlap };
    });

  const results = {};
  results["desktop-1440"] = await measureViewport();

  if (captureDir) {
    await page.screenshot({
      path: path.join(captureDir, `${slug}.jpg`),
      type: "jpeg",
      quality: 86,
    });
  }

  for (const vp of viewports.slice(1)) {
    await page.setViewport({ width: vp.width, height: vp.height, deviceScaleFactor: 1 });
    await new Promise((r) => setTimeout(r, 70));
    results[vp.name] = await measureViewport();
  }

  page.off("pageerror", onPageError);

  const desktop = results["desktop-1440"];
  const issues = [];
  if (!resp || resp.status() >= 400) issues.push(`HTTP ${resp?.status() ?? "ERR"}`);
  if (pageErrors.length) issues.push(`pageerror: ${pageErrors[0]}`);
  for (const vp of viewports) {
    const r = results[vp.name];
    if (r.overflow > 0) issues.push(`${vp.name} overflow ${r.overflow}px`);
    if (r.headerClip > 1) issues.push(`${vp.name} header clip ${r.headerClip}px`);
  }
  if (desktop.headerSkew > 2) issues.push(`header rail skew ${desktop.headerSkew}px`);
  if (desktop.markOverlap) issues.push(`h1 <mark> line-box vertical overlap`);

  if (checkOg) {
    const ogPath = path.join(projectRoot, "public", "media", "og", `${slug}.jpg`);
    if (!fs.existsSync(ogPath) || fs.statSync(ogPath).size < 10_000) {
      issues.push("missing/small OG card");
    }
  }

  if (issues.length) {
    failures.push({ slug, issues });
    console.error(`FAIL  ${slug.padEnd(28)} | ${issues.join("; ")}`);
  } else {
    console.log(
      `PASS  ${slug.padEnd(28)} | 1440/1150/1024/900/768/390=0px clip=0px skew=${desktop.headerSkew}px`,
    );
  }
}

await browser.close();
server.close();

if (failures.length) {
  console.error(`\nRender audit failed: ${failures.length}/${slugs.length} concepts had defects.`);
  process.exit(1);
}

console.log(`\nRender audit passed (${slugs.length}/${slugs.length} concepts).`);
