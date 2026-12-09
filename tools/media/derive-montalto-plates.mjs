/**
 * Responsive derivatives for the Montalto Estate front-door plates.
 *
 * The sixteen masters are 3840px WebP, and the pages used to hand that same
 * file to every device: a phone on the homepage fetched about 13.5 MB of
 * imagery, 3.4 MB of it before first paint. This writes what the pages
 * actually serve:
 *
 *   <stem>-960.avif / -1600.avif / -2560.avif   landscape, picked by srcset
 *   <stem>-p810.avif / -p1215.avif / -p1620.avif
 *                                               3:4 portrait crop for phones
 *                                               and upright tablets
 *
 * The 1215 crop is the ceiling for phones. A 3x handset asks for the 1620 crop
 * to fill a screen 400 CSS pixels wide, and on soft painted scenery the extra
 * pixels cost a second of 4G without being visible.
 *
 * The portrait crop is art direction, not just weight. A 16:9 plate in an
 * upright viewport shows only its middle third, which put Montalto House off
 * the right-hand edge of the phone cover. Each plate names the point the crop
 * should centre on instead.
 *
 * The masters stay in place as the <img src> fallback. Every file a plate has
 * is then listed by name in src/concepts/montalto-estate-front-door/plates.json,
 * which MfPlate.astro reads to build each srcset. That list is what lets the
 * orphan scan see the derivatives as used, so re-run this after changing PLATES.
 *
 *   node tools/media/derive-montalto-plates.mjs          # only missing or stale
 *   FORCE_MEDIA=1 node tools/media/derive-montalto-plates.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const root = path.resolve(import.meta.dirname, "..", "..");
const dir = path.join(root, "public", "media", "concepts", "montalto-estate-front-door");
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

const MASTER_WIDTH = 3840;
const MASTER_HEIGHT = 2160;
const PORTRAIT_RATIO = 3 / 4;
const PORTRAIT_WIDTHS = [810, 1215, 1620];

/**
 * `widths` are the landscape sizes worth keeping. Near-lens foliage sits out of
 * focus by design and never needs the largest size.
 *
 * `focus` is the horizontal centre of the portrait crop, as a fraction of the
 * master's width. A plate without one is never shown upright: the map keeps its
 * 16:9 frame at every width, and edge-framing foliage has nothing left to frame
 * once the edges are cropped away.
 */
const PLATES = {
  "estate-map": { widths: [960, 1600, 2560] },
  "s1-scene": { widths: [960, 1600, 2560], focus: 0.68 },
  "s1-mid": { widths: [960, 1600, 2560], focus: 0.3 },
  "s1-near": { widths: [960, 1600] },
  "s2-scene": { widths: [960, 1600, 2560], focus: 0.42 },
  "s2-mid": { widths: [960, 1600, 2560], focus: 0.79 },
  "s2-near": { widths: [960, 1600], focus: 0.72 },
  "s3-scene": { widths: [960, 1600, 2560], focus: 0.36 },
  "s3-mid": { widths: [960, 1600, 2560], focus: 0.25 },
  "s3-near": { widths: [960, 1600] },
  "s4-scene": { widths: [960, 1600, 2560], focus: 0.68 },
  "s4-mid": { widths: [960, 1600, 2560], focus: 0.79 },
  "s4-near": { widths: [960, 1600], focus: 0.72 },
  "s5-scene": { widths: [960, 1600, 2560], focus: 0.55 },
  "s5-near": { widths: [960, 1600] },
  "s6-corporate": { widths: [960, 1600, 2560], focus: 0.62 },
};

const isCurrent = (source, target) =>
  !force && fs.existsSync(target) && fs.statSync(target).mtimeMs >= fs.statSync(source).mtimeMs;

const encode = (pipeline) => pipeline.avif({ quality: 52, effort: 5 });

let written = 0;
let bytes = 0;
const manifest = {};

for (const [stem, plate] of Object.entries(PLATES)) {
  const source = path.join(dir, `${stem}-${MASTER_WIDTH}.webp`);
  if (!fs.existsSync(source)) throw new Error(`Missing master: ${path.relative(root, source)}`);

  const entry = { master: `${stem}-${MASTER_WIDTH}.webp`, landscape: [], portrait: [] };
  manifest[stem] = entry;

  for (const width of plate.widths) {
    const target = path.join(dir, `${stem}-${width}.avif`);
    entry.landscape.push({ width, file: path.basename(target) });
    if (!isCurrent(source, target)) {
      await encode(sharp(source).resize({ width })).toFile(target);
      written += 1;
    }
    bytes += fs.statSync(target).size;
  }

  if (plate.focus === undefined) continue;

  const cropWidth = Math.round(MASTER_HEIGHT * PORTRAIT_RATIO);
  const left = Math.max(
    0,
    Math.min(MASTER_WIDTH - cropWidth, Math.round(plate.focus * MASTER_WIDTH - cropWidth / 2)),
  );

  for (const width of PORTRAIT_WIDTHS) {
    const target = path.join(dir, `${stem}-p${width}.avif`);
    entry.portrait.push({ width, file: path.basename(target) });
    if (!isCurrent(source, target)) {
      await encode(
        sharp(source)
          .extract({ left, top: 0, width: cropWidth, height: MASTER_HEIGHT })
          .resize({ width }),
      ).toFile(target);
      written += 1;
    }
    bytes += fs.statSync(target).size;
  }
}

const manifestPath = path.join(root, "src", "concepts", "montalto-estate-front-door", "plates.json");
fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);

console.log(
  `Montalto plates: ${written} derivative${written === 1 ? "" : "s"} written, ` +
    `${(bytes / 1e6).toFixed(2)} MB across the full derivative set.`,
);
