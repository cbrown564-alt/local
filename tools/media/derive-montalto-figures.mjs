/**
 * Responsive derivatives for Montalto Estate Front Door below-the-fold editorial
 * photographs and botanical/architectural plates.
 *
 * Reads source masters from src/workbench/montalto-imagery/assets/, writes
 * lightweight AVIF derivatives plus a WebP fallback into
 * public/media/concepts/montalto-estate-front-door/, and records every file in
 * src/concepts/montalto-estate-front-door/figures.json so MfFigure.astro and
 * the orphan-media scan stay in lockstep.
 *
 *   node tools/media/derive-montalto-figures.mjs
 *   FORCE_MEDIA=1 node tools/media/derive-montalto-figures.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const root = path.resolve(import.meta.dirname, "..", "..");
const srcDir = path.join(root, "src", "workbench", "montalto-imagery", "assets");
const outDir = path.join(root, "public", "media", "concepts", "montalto-estate-front-door");
const require = createRequire(import.meta.url);
const pnpmDir = path.join(root, "node_modules", ".pnpm");
const sharpDir = fs
  .readdirSync(pnpmDir)
  .filter((entry) => entry.startsWith("sharp@"))
  .sort()
  .pop();

if (!sharpDir) throw new Error("Sharp was not found. Run pnpm install first.");

const sharp = require(path.join(pnpmDir, sharpDir, "node_modules", "sharp"));
const force = process.env.FORCE_MEDIA === "1";

const FIGURES = {
  "art-alpine-garden": { widths: [640, 1152], width: 1152, height: 864, quality: 58 },
  "art-winter-garden": { widths: [640, 1152], width: 1152, height: 864, quality: 58 },
  "art-walled-garden": { widths: [640, 1152], width: 1152, height: 864, quality: 58 },
  "art-carriage-etching": { widths: [640, 1152], width: 1152, height: 864, quality: 62 },
  "art-house-etching": { widths: [640, 1152], width: 1152, height: 864, quality: 62 },
  "photo-afternoon-tea": { widths: [640, 1152], width: 1152, height: 864, quality: 54 },
  "photo-chinese-room": { widths: [640, 1152], width: 1152, height: 864, quality: 54 },
  "photo-wedding-ceremony": { widths: [640, 1152], width: 1152, height: 864, quality: 54 },
  "photo-sawmill-evening": { widths: [640, 1152], width: 1152, height: 864, quality: 54 },
  "photo-estate-shop": { widths: [540, 864], width: 864, height: 1152, quality: 54 },
};

const isCurrent = (source, target) =>
  !force && fs.existsSync(target) && fs.statSync(target).mtimeMs >= fs.statSync(source).mtimeMs;

let written = 0;
let totalBytes = 0;
const manifest = {};

for (const [stem, cfg] of Object.entries(FIGURES)) {
  const source = path.join(srcDir, `${stem}.jpg`);
  if (!fs.existsSync(source)) throw new Error(`Missing source master: ${path.relative(root, source)}`);

  const fallbackFile = `fig-${stem}.webp`;
  const fallbackTarget = path.join(outDir, fallbackFile);
  if (!isCurrent(source, fallbackTarget)) {
    await sharp(source).webp({ quality: 82 }).toFile(fallbackTarget);
    written += 1;
  }

  const entry = {
    fallback: fallbackFile,
    width: cfg.width,
    height: cfg.height,
    avif: [],
  };

  for (const width of cfg.widths) {
    const file = `fig-${stem}-${width}.avif`;
    const target = path.join(outDir, file);
    entry.avif.push({ width, file });
    if (!isCurrent(source, target)) {
      await sharp(source).resize({ width }).avif({ quality: cfg.quality, effort: 5 }).toFile(target);
      written += 1;
    }
    totalBytes += fs.statSync(target).size;
  }

  manifest[stem] = entry;
}

const manifestPath = path.join(root, "src", "concepts", "montalto-estate-front-door", "figures.json");
fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);

console.log(
  `Montalto figures: ${written} file${written === 1 ? "" : "s"} written, ` +
    `${(totalBytes / 1024).toFixed(0)} KB across all AVIF derivatives.`,
);
