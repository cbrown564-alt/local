#!/usr/bin/env node
/**
 * Rendered header and mobile action bar check for every built concept.
 *
 * Usage (after a build):
 *   pnpm test:headers                     # every concept; part of `pnpm test`
 *   pnpm test:headers <slug> [<slug>...]  # chosen concepts, listing known faults too
 *   pnpm test:headers --prune             # drop baseline entries that are now fixed
 *   pnpm test:headers --accept <slug>...  # record a concept's current faults as known
 *
 * Loads each page once and measures it from 320 to 1440px. A concept fails when:
 *   - header text or buttons overlap, spill out of their row or run off the screen
 *   - a header link, button or phone number wraps onto a second line
 *   - a header name or label is cut off
 *   - the mobile bar is hard-coded, stays hidden past the hero, is hard to read,
 *     or links to nothing
 *   - the header is nested, so the shared menu and mobile bar never start
 *
 * Faults that predate this check are listed in header-baseline.json. The list
 * should only shrink: fix the page rather than accepting a new fault.
 */
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import puppeteer from "puppeteer-core";
import { findChrome } from "../lib/chrome.mjs";
import { auditHeader } from "../lib/header-audit.mjs";
import { projectRoot } from "../lib/public-slugs.mjs";

const distDir = path.join(projectRoot, "dist");
const conceptsDist = path.join(distDir, "concepts");
const baselinePath = path.join(projectRoot, "tools", "check", "header-baseline.json");

const args = process.argv.slice(2);
const prune = args.includes("--prune");
const accept = args.includes("--accept");
const chosen = args.filter((arg) => !arg.startsWith("--"));

const fail = (message) => {
  console.error(message);
  process.exit(1);
};

if (!fs.existsSync(conceptsDist)) fail("dist/concepts/ not found. Run `pnpm build` first.");
if (accept && !chosen.length) fail("--accept needs the concepts to accept, for example: pnpm test:headers --accept <slug>");

const isBuilt = (slug) => fs.existsSync(path.join(conceptsDist, slug, "index.html"));
const unknown = chosen.filter((slug) => !isBuilt(slug));
if (unknown.length) fail(`Not a built concept: ${unknown.join(", ")}`);

const slugs = chosen.length ? chosen : fs.readdirSync(conceptsDist).filter(isBuilt).sort();
const baseline = fs.existsSync(baselinePath) ? JSON.parse(fs.readFileSync(baselinePath, "utf8")) : {};

const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".woff2": "font/woff2",
};

const server = http.createServer((req, res) => {
  let file = path.join(distDir, decodeURIComponent((req.url || "/").split("?")[0]));
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
  if (!fs.existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { "Content-Type": mime[path.extname(file).toLowerCase()] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const base = `http://127.0.0.1:${server.address().port}`;

// Fallback fonts have other widths, so a page without its web fonts proves nothing.
const fontsLoaded = (page) =>
  page.evaluate(async () => {
    await document.fonts.ready;
    const sheets = [...document.querySelectorAll("link[rel='stylesheet'][href*='fonts.googleapis.com']")];
    return sheets.every((link) => link.sheet) && [...document.fonts].every((face) => face.status !== "error");
  });

const found = new Map();
const unmeasured = [];

const measure = async (page, slug) => {
  let problem = "";
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      await page.setViewport({ width: 1440, height: 844 });
      await page.goto(`${base}/concepts/${slug}/`, { waitUntil: "load", timeout: 30000 });
      if (await fontsLoaded(page)) return found.set(slug, await auditHeader(page));
      problem = "web fonts did not load";
    } catch (error) {
      problem = error.message.split("\n")[0];
    }
  }
  unmeasured.push(`${slug}: ${problem}`);
};

// One browser per worker: the mobile bar is only revealed in a foreground tab.
const executablePath = findChrome();
const queue = [...slugs];
const workers = Math.min(4, os.availableParallelism(), slugs.length);
await Promise.all(
  Array.from({ length: workers }, async () => {
    const browser = await puppeteer.launch({
      executablePath,
      args: process.env.CHROME_NO_SANDBOX ? ["--no-sandbox"] : [],
    });
    try {
      const page = await browser.newPage();
      for (let slug = queue.shift(); slug; slug = queue.shift()) await measure(page, slug);
    } finally {
      await browser.close();
    }
  }),
);
server.close();

const describe = (fault, widths) =>
  `${fault}${widths.some(Boolean) ? ` (at ${widths.join(", ")}px)` : ""}`;

const failures = [];
let known = 0;
let fixed = 0;
for (const slug of slugs) {
  const faults = found.get(slug);
  if (!faults) continue;
  const recorded = baseline[slug] ?? [];
  const fresh = [...faults.keys()].filter((fault) => !recorded.includes(fault));
  const present = recorded.filter((fault) => faults.has(fault));
  known += present.length;
  fixed += recorded.length - present.length;

  if (accept) baseline[slug] = [...faults.keys()].sort();
  else if (prune) baseline[slug] = present;
  if (!accept && fresh.length) failures.push({ slug, lines: fresh.map((f) => describe(f, faults.get(f))) });
  if (chosen.length && present.length && !accept) {
    console.log(`${slug}, already known:\n${present.map((f) => `  - ${describe(f, faults.get(f))}`).join("\n")}`);
  }
}

if (accept || prune) {
  const kept = Object.entries(baseline)
    .filter(([slug, faults]) => faults.length && isBuilt(slug))
    .sort(([a], [b]) => (a < b ? -1 : 1));
  fs.writeFileSync(baselinePath, `${JSON.stringify(Object.fromEntries(kept), null, 2)}\n`);
  console.log(`Baseline now lists ${kept.length} concepts.`);
}

if (failures.length) {
  console.error(`Concept header check failed (${failures.length} concept${failures.length === 1 ? "" : "s"}):\n`);
  for (const { slug, lines } of failures) console.error(`  ${slug}\n${lines.map((l) => `    - ${l}`).join("\n")}\n`);
  console.error("Fix the page's header styles. See docs/concept-craft-standards.md, \"Headers and the mobile bar\".");
}
if (unmeasured.length) {
  console.error(`Could not measure ${unmeasured.length} concept(s):\n${unmeasured.map((l) => `  - ${l}`).join("\n")}`);
}
if (failures.length || unmeasured.length) process.exit(1);

console.log(
  `Concept header check passed (${slugs.length} measured, no new faults; ${known} older faults still listed` +
    `${fixed && !prune && !accept ? `, ${fixed} no longer found: run \`pnpm test:headers --prune\`` : ""}).`,
);
