#!/usr/bin/env node
/**
 * Ensures every fixed route card, public transformation slug, and concept card
 * registered in src/site/data/og-images.ts (conceptOgCards) has a committed,
 * non-empty Open Graph JPEG under public/media/og/.
 */

import fs from "node:fs";
import path from "node:path";
import { projectRoot, readPublicTransformationSlugs } from "../lib/public-slugs.mjs";

const ogDir = path.join(projectRoot, "public", "media", "og");
const ogDataPath = path.join(projectRoot, "src", "site", "data", "og-images.ts");
const MIN_BYTES = 5_000;

const fixed = ["studio", "home", "request", "transformations"];
const publicSlugs = readPublicTransformationSlugs();

const ogSrc = fs.readFileSync(ogDataPath, "utf8");
const conceptCards = [
  ...ogSrc.matchAll(/"([a-z0-9-]+)":\s*"\/media\/og\/([a-z0-9-]+)\.jpg"/g),
].map((m) => m[2]);

const required = [...new Set([...fixed, ...publicSlugs, ...conceptCards])].sort();

const missing = [];
const tooSmall = [];

for (const name of required) {
  const cardPath = path.join(ogDir, `${name}.jpg`);
  if (!fs.existsSync(cardPath)) {
    missing.push(name);
    continue;
  }
  const size = fs.statSync(cardPath).size;
  if (size < MIN_BYTES) {
    tooSmall.push({ name, size });
  }
}

if (missing.length > 0 || tooSmall.length > 0) {
  console.error("Open Graph asset check failed.\n");
  if (missing.length > 0) {
    console.error("Missing share cards:");
    for (const name of missing) {
      console.error(`  - public/media/og/${name}.jpg`);
    }
  }
  if (tooSmall.length > 0) {
    console.error(`Share cards smaller than ${MIN_BYTES} bytes (likely blank/corrupt):`);
    for (const item of tooSmall) {
      console.error(`  - public/media/og/${item.name}.jpg (${item.size} bytes)`);
    }
  }
  console.error(
    "\nRegenerate with:\n  node tools/capture/capture-og-cards.mjs\n  node tools/capture/capture-concept-og-cards.mjs\n",
  );
  process.exit(1);
}

console.log(
  `Open Graph asset check passed (${required.length} cards: ${fixed.length} fixed, ${publicSlugs.length} public transformations, ${conceptCards.length} concept cards).`,
);
