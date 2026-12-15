#!/usr/bin/env node
/**
 * Keeps the portfolio wall (`/portfolio/`) in step with the concept routes.
 *
 *   node tools/pipeline/build-portfolio.mjs            sync the record only
 *   node tools/pipeline/build-portfolio.mjs --tiles    also capture missing tiles
 *   node tools/pipeline/build-portfolio.mjs --tiles --all   recapture every tile
 *   node tools/pipeline/build-portfolio.mjs --tiles <slug> [<slug>…]
 *
 * The record is `src/site/data/portfolio.json`: one entry per directory under
 * `src/pages/concepts/`, in the order the sites were built. Names, towns,
 * trades and dates in it are curated by hand and never overwritten here. This
 * script only adds a route that has no entry yet (name and town read from the
 * pack, build date from git, trade left empty for a person to fill in), drops
 * an entry whose route has gone, and refreshes each tile's tint.
 *
 * Build dates are committed rather than read from git at build time because
 * CI and fresh cloud checkouts are shallow, and a shallow clone reports every
 * file as born in its oldest commit.
 *
 * Tiles are 640×360 WebP captures of each concept's opening screen with the
 * studio banner hidden. Run `pnpm exec astro build` first: the capture drives
 * `pnpm preview`, like the Open Graph card tools beside it.
 */

import { execFileSync, spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const root = path.resolve(import.meta.dirname, "..", "..");
const routesDir = path.join(root, "src", "pages", "concepts");
const recordPath = path.join(root, "src", "site", "data", "portfolio.json");
const tilesDir = path.join(root, "public", "media", "portfolio");
const ogDir = path.join(root, "public", "media", "og");

const args = process.argv.slice(2);
const wantTiles = args.includes("--tiles");
const recaptureAll = args.includes("--all");
const namedSlugs = args.filter((arg) => !arg.startsWith("--"));

const require = createRequire(import.meta.url);
const pnpmDir = path.join(root, "node_modules", ".pnpm");
const sharpDir = fs.readdirSync(pnpmDir).find((entry) => entry.startsWith("sharp@"));
if (!sharpDir) throw new Error("Sharp was not found. Run pnpm install first.");
const sharp = require(path.join(pnpmDir, sharpDir, "node_modules", "sharp"));

const routeSlugs = fs
  .readdirSync(routesDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

const record = fs.existsSync(recordPath) ? JSON.parse(fs.readFileSync(recordPath, "utf8")) : [];
const known = new Map(record.map((entry) => [entry.slug, entry]));

/** The pack page a route re-exports, for reading its name and town props. */
function packSource(slug) {
  const index = fs.readFileSync(path.join(routesDir, slug, "index.astro"), "utf8");
  const match = index.match(/from\s+"([^"]+\.astro)"/);
  if (!match) return index;
  const file = path.resolve(path.join(routesDir, slug), match[1]);
  return fs.existsSync(file) ? fs.readFileSync(file, "utf8") : index;
}

const prop = (source, name) => {
  const match = source.match(new RegExp(`${name}=(?:"([^"]*)"|\\{"([^"]*)"\\})`));
  return match ? (match[1] ?? match[2]) : null;
};

function firstBuilt(slug) {
  try {
    const out = execFileSync(
      "git",
      ["log", "--format=%ad", "--date=short", "--reverse", "--", `:(glob)src/**/${slug}/**`],
      { cwd: root, encoding: "utf8" },
    );
    return out.split("\n")[0] || null;
  } catch {
    return null;
  }
}

const added = [];
for (const slug of routeSlugs) {
  if (known.has(slug)) continue;
  const source = packSource(slug);
  const title = prop(source, "title") ?? slug;
  const town = prop(source, "town");
  const entry = {
    slug,
    name: prop(source, "businessName") ?? title.split(/\s+[—–|:]\s+/)[0],
    town,
    place: town,
    trade: null,
    line: null,
    built: firstBuilt(slug) ?? new Date().toISOString().slice(0, 10),
  };
  record.push(entry);
  known.set(slug, entry);
  added.push(slug);
}

const routed = new Set(routeSlugs);
const dropped = record.filter((entry) => !routed.has(entry.slug)).map((entry) => entry.slug);
const kept = record.filter((entry) => routed.has(entry.slug));

/* Chronological, but stable: entries that share a build day keep the order
   they already have, so a hand-arranged batch stays as arranged. */
const position = new Map(kept.map((entry, index) => [entry.slug, index]));
kept.sort((a, b) => a.built.localeCompare(b.built) || position.get(a.slug) - position.get(b.slug));

if (wantTiles) {
  fs.mkdirSync(tilesDir, { recursive: true });
  const tilePath = (slug) => path.join(tilesDir, `${slug}.webp`);
  const targets = namedSlugs.length
    ? namedSlugs
    : kept.map((entry) => entry.slug).filter((slug) => recaptureAll || !fs.existsSync(tilePath(slug)));

  if (targets.length) {
    const { default: puppeteer } = await import("puppeteer-core");
    const { findChrome } = await import("../lib/chrome.mjs");
    const port = 4393;
    const base = `http://127.0.0.1:${port}`;
    const server = spawn("pnpm", ["preview", "--host", "127.0.0.1", "--port", String(port)], {
      stdio: ["ignore", "ignore", "pipe"],
      shell: process.platform === "win32",
    });
    server.stderr.on("data", (data) => process.stderr.write(data));

    let browser;
    try {
      for (let attempt = 0; ; attempt++) {
        try {
          if ((await fetch(`${base}/concepts/${targets[0]}/`)).ok) break;
        } catch {}
        if (attempt > 80) throw new Error("Preview did not start. Run `pnpm exec astro build` first.");
        await new Promise((resolve) => setTimeout(resolve, 250));
      }

      browser = await puppeteer.launch({
        executablePath: findChrome(),
        headless: true,
        args: ["--no-sandbox"],
      });
      const page = await browser.newPage();
      await page.setViewport({ width: 1280, height: 720, deviceScaleFactor: 1 });
      await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);

      for (const [index, slug] of targets.entries()) {
        try {
          await page.goto(`${base}/concepts/${slug}/`, { waitUntil: "networkidle2", timeout: 30000 });
        } catch (error) {
          console.warn(`  ${slug}: ${error.message.split("\n")[0]} — capturing what loaded.`);
        }
        await page.evaluate(() => {
          const banner = document.querySelector(".mm-concept-banner");
          if (banner instanceof HTMLElement) banner.style.display = "none";
        });
        await new Promise((resolve) => setTimeout(resolve, 500));
        const shot = await page.screenshot({ type: "png" });
        await sharp(shot).resize(640, 360).webp({ quality: 74, effort: 5 }).toFile(tilePath(slug));
        console.log(`  ${String(index + 1).padStart(3)}/${targets.length}  ${slug}`);
      }
    } finally {
      if (browser) await browser.close();
      // On Windows the shell exits without its preview process, leaving the pipe open.
      if (process.platform === "win32" && server.pid && server.exitCode === null) {
        execFileSync("taskkill", ["/pid", String(server.pid), "/T", "/F"], { stdio: "ignore" });
      } else {
        server.kill("SIGTERM");
      }
    }
  }
}

/* Each entry carries its concrete asset paths so the deploy guard can see the
   reference, and a tint so the wall has colour before any image arrives. */
const missingTiles = [];
for (const entry of kept) {
  const file = path.join(tilesDir, `${entry.slug}.webp`);
  if (!fs.existsSync(file)) {
    missingTiles.push(entry.slug);
    continue;
  }
  entry.tile = `/media/portfolio/${entry.slug}.webp`;
  const { data } = await sharp(file).resize(1, 1, { fit: "fill" }).raw().toBuffer({ resolveWithObject: true });
  entry.tint = `#${[data[0], data[1], data[2]].map((value) => value.toString(16).padStart(2, "0")).join("")}`;
  if (fs.existsSync(path.join(ogDir, `${entry.slug}.jpg`))) entry.card = `/media/og/${entry.slug}.jpg`;
  else delete entry.card;
}

fs.writeFileSync(recordPath, `${JSON.stringify(kept, null, 2)}\n`);

console.log(`Portfolio record: ${kept.length} sites.`);
if (added.length) console.log(`Added: ${added.join(", ")}`);
if (dropped.length) console.log(`Dropped (route gone): ${dropped.join(", ")}`);

const untraded = kept.filter((entry) => !entry.trade || !entry.line || !entry.place).map((entry) => entry.slug);
if (untraded.length) {
  console.log(`\nNeeds a place, trade and one-line description by hand:\n  ${untraded.join("\n  ")}`);
}
if (missingTiles.length) {
  console.log(`\nNo tile yet (run with --tiles after a build):\n  ${missingTiles.join("\n  ")}`);
}
if (untraded.length || missingTiles.length) process.exitCode = 1;
