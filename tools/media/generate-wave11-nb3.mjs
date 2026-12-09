#!/usr/bin/env node
/**
 * Wave 11 — Nano Banana 3 (`gemini-nano-banana-3`) experimental asset pipeline.
 *
 * Exercises every verified Nano Banana 3 capability across 10 NMDDC concepts:
 *   - Native 4-channel RGBA transparent cutouts (`background: "transparent"`)
 *   - Camera-space 3D surface normal maps (pixel-aligned to base plate)
 *   - Continuous grayscale depth maps (pixel-aligned to base plate)
 *   - Pixel-locked multi-turn lighting, hearth, twilight & HEX-code finish edits
 *   - Multi-plane 2.5D parallax layers (`hero-scene`, `hero-mid`, `hero-near`)
 *   - Layered SVG generation (`task: "SVG_LAYERING"`)
 *
 * Resumable by default (skips existing outputs); pass FORCE=1 to regenerate.
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const root = path.resolve(import.meta.dirname, "..", "..");
const envPath = path.join(root, ".env");
const envText = fs.readFileSync(envPath, "utf8");
const apiKey = envText.match(/^GEMINI_API_KEY=(.+)$/m)?.[1]?.trim().replace(/^["']|["']$/g, "");
if (!apiKey) throw new Error("GEMINI_API_KEY not found in .env");

const pnpmDir = path.join(root, "node_modules", ".pnpm");
const sharpDir = fs.readdirSync(pnpmDir).filter((e) => e.startsWith("sharp@")).sort().pop();
if (!sharpDir) throw new Error("sharp not found in node_modules/.pnpm");
const sharp = createRequire(import.meta.url)(path.join(pnpmDir, sharpDir, "node_modules", "sharp"));

const force = process.env.FORCE === "1";
const filterSlug = process.argv[2] || "";
const MODEL_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-nano-banana-3:generateContent";

async function callNB3(parts, imageConfig, retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(MODEL_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify({
          contents: [{ parts }],
          generationConfig: {
            responseModalities: ["IMAGE"],
            imageConfig,
          },
        }),
      });
      const text = await res.text();
      const json = JSON.parse(text);
      if (!res.ok) {
        const msg = json.error?.message || `HTTP ${res.status}`;
        if (attempt < retries && (res.status === 429 || res.status >= 500)) {
          await new Promise((r) => setTimeout(r, 2000 * attempt));
          continue;
        }
        throw new Error(`NB3 API error (${res.status}): ${msg}`);
      }
      const outParts = json.candidates?.[0]?.content?.parts || [];
      const inlineParts = outParts.filter((p) => p.inlineData);
      if (!inlineParts.length) throw new Error("No inlineData returned by NB3");
      return inlineParts;
    } catch (err) {
      if (attempt >= retries) throw err;
      await new Promise((r) => setTimeout(r, 2000 * attempt));
    }
  }
}

async function saveWebp(buf, outPath, { width, transparent = false, quality = 82 }) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  let pipeline = sharp(buf);
  if (width) pipeline = pipeline.resize({ width, withoutEnlargement: true });
  if (transparent) {
    pipeline = pipeline.ensureAlpha().webp({ quality, alphaQuality: 92, effort: 4 });
  } else {
    pipeline = pipeline.webp({ quality, effort: 4 });
  }
  await pipeline.toFile(outPath);
  const meta = await sharp(outPath).metadata();
  return `${meta.width}x${meta.height} ch=${meta.channels} ${Math.round(fs.statSync(outPath).size / 1024)}KB`;
}

function readAsInlinePart(filePath) {
  const buf = fs.readFileSync(filePath);
  const ext = path.extname(filePath).toLowerCase();
  const mimeType = ext === ".png" ? "image/png" : ext === ".webp" ? "image/webp" : "image/jpeg";
  return { inlineData: { mimeType, data: buf.toString("base64") } };
}

/**
 * Each concept defines an ordered pipeline of jobs (dependencies run sequentially
 * within a concept; concepts themselves run in parallel!).
 */
const CONCEPTS = [
  {
    slug: "s-mcconnell-and-sons",
    jobs: [
      {
        file: "granite-wall-albedo.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Architectural macro editorial photograph of a monumental hand-dressed Mourne Granite ashlar stonework wall with a deeply carved recessed architectural stone frieze panel in the center featuring subtle geometric fluted stonework channels, crisp chisel tooling marks, natural crystalline mica and quartz flecks, soft neutral raking daylight from top-left, zero text, zero watermarks, ultra-sharp architectural photography.",
      },
      {
        file: "granite-wall-normal.webp",
        from: "granite-wall-albedo.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        quality: 90,
        prompt:
          "Generate a pixel-aligned camera-space 3D surface normal map (standard tangent/camera RGB normal encoding where flat surfaces facing the camera are #8080FF) for this exact Mourne Granite stonework image. Match every stone block edge, recessed mortar joint, chisel mark, and carved flute pixel-for-pixel with zero shift.",
      },
      {
        file: "quarry-craft.webp",
        aspectRatio: "4:3",
        imageSize: "1K",
        width: 1200,
        prompt:
          "Editorial architectural documentary photograph inside a sunlit County Down natural stone masonry workshop: freshly sawn pale-grey Mourne granite ashlar blocks resting on heavy timber bearers beside steel pitching tools and brass mason's square, clean shafts of morning light, no people, no text.",
      },
    ],
  },
  {
    slug: "jr-lighting",
    jobs: [
      {
        file: "showroom-daylight.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Architectural interior photograph of a refined contemporary dining and living gallery featuring a sculptural brushed-brass multi-globe linear chandelier suspended over a pale oak dining table, two fluted plaster wall sconces on a warm limestone wall, and tall black-framed garden windows pouring crisp 5000K cool natural daylight into the room. Lights switched off, clean balanced architectural framing, no people, no text.",
      },
      {
        file: "showroom-warm-2700k.webp",
        from: "showroom-daylight.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Keep every piece of furniture, chandelier arm, wall sconce, window mullion, and camera angle 100% pixel-identical to the input image. Change only the lighting state to dusk outside the tall windows and turn on the brushed-brass chandelier and plaster wall sconces at warm 2700K golden domestic glow, casting soft warm pools onto the oak table and limestone plaster wall.",
      },
      {
        file: "showroom-evening-2200k.webp",
        from: "showroom-daylight.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Keep every piece of furniture, chandelier arm, wall sconce, window mullion, and camera angle 100% pixel-identical to the input image. Change only the lighting state to deep midnight-blue night outside the windows, dimming the brushed-brass chandelier and fluted plaster wall sconces to an intimate, rich 2200K candlelit amber architectural glow with dramatic warm shadows.",
      },
    ],
  },
  {
    slug: "woodstoves-ireland",
    jobs: [
      {
        file: "hearth-cold.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Editorial architectural interior photograph of a freestanding Scandinavian cast-iron wood-burning stove finished in matte charcoal black (#1E2022) standing inside a hand-dressed Mourne granite inglenook fireplace with a slate hearth slab and neatly stacked split silver-birch logs in a log recess beside it. Unlit stove with clean clear glass door and dry stacked logs inside, calm daylight, zero text, zero people.",
      },
      {
        file: "hearth-embers.webp",
        from: "hearth-cold.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Keep the stove silhouette, Mourne granite fireplace, slate hearth, stacked birch logs, and camera angle 100% pixel-identical. Change only the firebox interior and ambient light: show glowing deep-orange hardwood embers behind the clear stove glass, casting a soft warm amber reflection across the dark slate hearth and granite stones.",
      },
      {
        file: "hearth-roaring.webp",
        from: "hearth-cold.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Keep the stove silhouette, Mourne granite fireplace, slate hearth, stacked birch logs, and camera angle 100% pixel-identical. Change only the firebox interior and ambient light: show a lively, clean-burning golden wood fire with bright dancing flames behind the clear glass door, bathing the granite inglenook and slate hearth in rich warm firelight.",
      },
      {
        file: "hearth-pine-enamel.webp",
        from: "hearth-roaring.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Keep the roaring fire, Mourne granite inglenook, slate hearth, birch logs, lighting, and camera angle 100% pixel-identical. Change ONLY the painted cast-iron exterior casing of the wood-burning stove to a deep Heritage Pine enamel finish (#2B463C) with authentic satin cast-iron reflections.",
      },
      {
        file: "hearth-slate-enamel.webp",
        from: "hearth-roaring.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Keep the roaring fire, Mourne granite inglenook, slate hearth, birch logs, lighting, and camera angle 100% pixel-identical. Change ONLY the painted cast-iron exterior casing of the wood-burning stove to a cool Mourne Slate blue-grey finish (#475563) with authentic satin cast-iron reflections.",
      },
    ],
  },
  {
    slug: "aj-elite-bathrooms",
    jobs: [
      {
        file: "suite-sage.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Architectural luxury bathroom interior photograph: custom fluted double vanity unit finished in muted Heritage Sage Green (#4E6256) with twin sculpted stone vessel basins, brushed-brass wall-mounted taps, a warm backlit oval mirror, fluted glass walk-in shower enclosure, and matte sage-toned vertical feature tiles on the vanity wall. Soft natural morning window light, crisp architectural geometry, zero text, zero people.",
      },
      {
        file: "suite-travertine.webp",
        from: "suite-sage.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Keep the exact camera angle, basins, brushed-brass taps, oval mirror, shower glass, floor, and lighting 100% pixel-identical. Change ONLY the fluted vanity cabinetry and the vertical vanity feature wall tiles to Warm Honed Travertine Limestone (#D9CFC0) with natural matte stone texture.",
      },
      {
        file: "suite-slate.webp",
        from: "suite-sage.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Keep the exact camera angle, basins, brushed-brass taps, oval mirror, shower glass, floor, and lighting 100% pixel-identical. Change ONLY the fluted vanity cabinetry and the vertical vanity feature wall tiles to deep Architectural Charcoal Slate (#2B343D) so the brushed-brass taps contrast sharply.",
      },
      {
        file: "suite-terracotta.webp",
        from: "suite-sage.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Keep the exact camera angle, basins, brushed-brass taps, oval mirror, shower glass, floor, and lighting 100% pixel-identical. Change ONLY the fluted vanity cabinetry and the vertical vanity feature wall tiles to warm Matte Clay Terracotta (#9E543E) with subtle handmade ceramic glaze variation.",
      },
    ],
  },
  {
    slug: "millbank-farm-shop",
    jobs: [
      {
        file: "farm-hero.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Warm sunlit editorial photograph of an abundant County Down country farm shop wooden market table piled with freshly harvested organic vegetables, leafy greens, heritage potatoes, linen-wrapped soda bread, and woven wicker baskets by an open barn door overlooking rolling green Killinchy fields, natural morning light, no people, no text.",
      },
      {
        file: "cutout-wheaten.webp",
        aspectRatio: "1:1",
        imageSize: "1K",
        width: 800,
        transparent: true,
        prompt:
          "Studio overhead-angled food photograph of a single rustic flour-dusted Irish brown wheaten bread loaf with a cracked golden crust, crisp sharp edges, isolated on a completely transparent background with zero drop shadow and zero table surface.",
      },
      {
        file: "cutout-cheese.webp",
        aspectRatio: "1:1",
        imageSize: "1K",
        width: 800,
        transparent: true,
        prompt:
          "Studio food photograph of a single artisan clothbound County Down farmhouse cheddar cheese wedge with natural waxed rind, crisp edges, isolated on a completely transparent background with zero drop shadow.",
      },
      {
        file: "cutout-carrots.webp",
        aspectRatio: "1:1",
        imageSize: "1K",
        width: 800,
        transparent: true,
        prompt:
          "Studio botanical food photograph of a freshly harvested bunch of heirloom orange and purple carrots with lush feathery green tops tied with natural jute twine, crisp edges, isolated on a completely transparent background with zero drop shadow.",
      },
      {
        file: "cutout-jam.webp",
        aspectRatio: "1:1",
        imageSize: "1K",
        width: 800,
        transparent: true,
        prompt:
          "Studio product photograph of a single glass jar of jewel-red County Down raspberry jam topped with a gingham linen cloth cap tied with twine, blank cream paper label with no text, crisp silhouette, isolated on a completely transparent background with zero drop shadow.",
      },
      {
        file: "cutout-apples.webp",
        aspectRatio: "1:1",
        imageSize: "1K",
        width: 800,
        transparent: true,
        prompt:
          "Studio food photograph of three crisp green-and-blush Irish orchard Bramley apples clustered on a short woody branch with two fresh green leaves, crisp edges, isolated on a completely transparent background with zero drop shadow.",
      },
    ],
  },
  {
    slug: "downpatrick-railway",
    jobs: [
      {
        file: "hero-scene.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1920,
        prompt:
          "Wide cinematic landscape photograph of golden morning sunlight over County Down drumlin hills and the Quoile River valley near Inch Abbey, a weathered stone railway embankment and gleaming twin steel 5ft 3in gauge tracks curving into gentle mist across the lower third, luminous open warm pale-gold sky across the upper half, zero trains, zero text, zero people.",
      },
      {
        file: "hero-mid.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1920,
        transparent: true,
        prompt:
          "A classic Irish heritage black-and-crimson steam tank locomotive with polished brass dome and glowing headlamp positioned in the lower-right third of the 16:9 frame angled slightly left, with a soft trailing wisp of white steam, keeping the entire upper-left and center sky completely empty and transparent. Crisp silhouette on a completely transparent background with zero ground plane and zero text.",
      },
      {
        file: "hero-near.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1920,
        transparent: true,
        prompt:
          "A weathered red-and-white painted timber and cast-iron Victorian railway semaphore signal post framing only the far-left edge of the 16:9 canvas, with 85% of the frame completely empty transparent space, crisp silhouette on a completely transparent background with zero text.",
      },
      {
        file: "railway-diagram.svg",
        svgMode: true,
        aspectRatio: "16:9",
        imageSize: "1K",
        prompt:
          "Clean heritage railway route diagram illustration in vintage British/Irish railway poster style on warm cream parchment (#F6F1E6) with crimson (#8E2420) and brass-gold (#B58938) linework showing a single historic branch line connecting three stops from left to right: INCH ABBEY, DOWNPATRICK STATION, and MAGNUS VIKING HALT, with subtle drumlin hills and Quoile River curve. Clean legible typography, balanced editorial diagram.",
      },
    ],
  },
  {
    slug: "life-adventure-castlewellan",
    jobs: [
      {
        file: "forest-lake-scene.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Crisp wide-angle outdoor adventure editorial photograph at Castlewellan Forest Park, County Down: in the sharp close foreground on the left stands a matte-forest-green trail mountain bike leaning by a granite boulder and mossy fern edge; in the sunlit midground lies the mirror-calm waters of Castlewellan Lake with two open red Canadian canoes gliding across; rising cleanly in the far background are dark spruce woodland slopes and the dramatic blue-grey peaks of the Mourne Mountains under clear morning sky. Distinct three-layer spatial depth, zero text, zero people faces.",
      },
      {
        file: "forest-lake-depth.webp",
        from: "forest-lake-scene.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        quality: 88,
        prompt:
          "Generate a smooth, continuous, pixel-aligned grayscale depth map of this exact photograph. Closest foreground elements (the mountain bike, granite boulder, and foreground ferns) must be bright white (#FFFFFF); the midground lake shore and canoes must be medium gray (#808080); the distant pine forest, Mourne Mountains, and sky must smoothly recede to dark charcoal and black (#101010 to #000000). Match every silhouette pixel-for-pixel.",
      },
      {
        file: "lake-canoe.webp",
        aspectRatio: "4:3",
        imageSize: "1K",
        width: 1200,
        prompt:
          "Editorial outdoor photograph of wooden paddles resting across the gunwales of two open expedition canoes pulled up on the pebbly shore of Castlewellan Lake with conifer forest reflected in still morning water, warm daylight, no text.",
      },
    ],
  },
  {
    slug: "willowtree-retreats",
    jobs: [
      {
        file: "hero-scene.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1920,
        prompt:
          "Wide serene atmospheric landscape photograph of the Mourne Mountains above Annalong, County Down at misty silver-rose dawn: soft heather hillsides and granite peaks rising in the distance beneath an expansive luminous pale mist-blue sky across the upper half, peaceful meadow in the lower third, zero cabins, zero people, zero text.",
      },
      {
        file: "hero-mid.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1920,
        transparent: true,
        prompt:
          "A handcrafted Nordic Western Red Cedar luxury woodland cabin and barrel Sweat House sauna with warm glowing interior window light positioned neatly in the lower-right third of the 16:9 canvas, with 75% of the canvas completely empty transparent space above and left. Crisp architectural silhouette on a completely transparent background, zero sky, zero text.",
      },
      {
        file: "hero-near.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1920,
        transparent: true,
        prompt:
          "Delicate weeping willow fronds and silver-birch leaves gently framing only the extreme far-left and far-right margins of a 16:9 frame, leaving the entire middle 80% completely empty transparent space. Crisp botanical silhouette on a completely transparent background.",
      },
      {
        file: "cabin-dawn.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Editorial architectural wellness photograph from a private timber retreat deck looking out toward the Mourne Mountains: on the left a steaming cedar wood-fired hot tub with natural timber bench and folded linen towels, beside a glass-fronted Nordic cedar cabin on the right. Soft cool morning mist and pale dawn sunlight over the mountains, zero people, zero text.",
      },
      {
        file: "cabin-twilight.webp",
        from: "cabin-dawn.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Keep the timber deck, cedar hot tub, folded towels, cabin structure, Mourne Mountains silhouette, and camera angle 100% pixel-identical to the input image. Transform only the time of day and lighting to a magical clear blue-hour starry twilight: deep indigo star-flecked sky above the dark mountain ridge, warm golden amber interior light glowing from the cedar cabin window, soft warm lantern lights along the deck edge, and gentle glowing mist rising off the hot tub water.",
      },
    ],
  },
  {
    slug: "clark-hill-farm",
    jobs: [
      {
        file: "pasture-hero.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Wide pastoral editorial landscape photograph in Mullaghbawn within the Ring of Gullion, South Armagh: a weathered mossy dry-stone field wall and wildflowers in the sharp close foreground, lush green clover pasture with native grass-fed Angus cattle grazing peacefully in the sunlit midground, and the unmistakable heather-clad ridge of Slieve Gullion rising in the far background under soft morning light. Strong foreground-midground-background depth, zero text.",
      },
      {
        file: "pasture-depth.webp",
        from: "pasture-hero.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        quality: 88,
        prompt:
          "Generate a smooth continuous pixel-aligned grayscale depth map of this exact photograph: the close dry-stone field wall and foreground grass pure white (#FFFFFF), the midground pasture and cattle medium gray (#808080), and the distant Slieve Gullion ridge and sky receding smoothly to dark charcoal and black (#101010 to #000000). Match every contour pixel-for-pixel.",
      },
      {
        file: "cutout-ribeye.webp",
        aspectRatio: "1:1",
        imageSize: "1K",
        width: 800,
        transparent: true,
        prompt:
          "High-end artisan butcher studio photograph of a single thick dry-aged grass-fed bone-in ribeye beef steak with rich natural marbling and one sprig of fresh rosemary, crisp clean silhouette, isolated on a completely transparent background with zero drop shadow.",
      },
      {
        file: "cutout-lamb.webp",
        aspectRatio: "1:1",
        imageSize: "1K",
        width: 800,
        transparent: true,
        prompt:
          "High-end artisan butcher studio photograph of a single French-trimmed rack of fresh grass-fed Irish lamb with neat clean bones and thyme sprig, crisp clean silhouette, isolated on a completely transparent background with zero drop shadow.",
      },
      {
        file: "cutout-roast.webp",
        aspectRatio: "1:1",
        imageSize: "1K",
        width: 800,
        transparent: true,
        prompt:
          "High-end artisan butcher studio photograph of a single rolled grass-fed sirloin beef roasting joint neatly tied with white cotton butcher's twine, crisp clean silhouette, isolated on a completely transparent background with zero drop shadow.",
      },
    ],
  },
  {
    slug: "kilhorne-bay-seafoods",
    jobs: [
      {
        file: "scallops-albedo.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Overhead macro culinary editorial photograph on wet dark blue-grey Mourne slate: four freshly landed Irish Sea King Scallops resting in deeply fluted pearlescent half-shells with plump white meat and bright coral roe, arranged alongside three gleaming fresh pink-orange Dublin Bay langoustines and a few sea-salt crystals. Directional cool harbour daylight from upper-left highlighting every shell ridge and iridescent sheen, zero text, zero watermarks.",
      },
      {
        file: "scallops-normal.webp",
        from: "scallops-albedo.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        quality: 90,
        prompt:
          "Generate a pixel-aligned camera-space 3D surface normal map (standard RGB normal encoding where flat surfaces facing camera are #8080FF) for this exact shellfish on slate photograph. Capture every fluted scallop shell rib, curved scallop meat contour, segmented langoustine shell, and wet slate cleft pixel-for-pixel with zero shift.",
      },
      {
        file: "cutout-scallop.webp",
        aspectRatio: "1:1",
        imageSize: "1K",
        width: 800,
        transparent: true,
        prompt:
          "Macro studio food photograph of a single freshly shucked Irish Sea King Scallop with plump white meat and coral roe resting in its fluted natural half-shell, crisp edges, isolated on a completely transparent background with zero drop shadow.",
      },
      {
        file: "cutout-scampi.webp",
        aspectRatio: "1:1",
        imageSize: "1K",
        width: 800,
        transparent: true,
        prompt:
          "Macro studio food photograph of a neat small fan of five gleaming raw hand-peeled Irish Sea langoustine scampi tails, translucent pearlescent pink-white, crisp edges, isolated on a completely transparent background with zero drop shadow.",
      },
      {
        file: "cutout-panko.webp",
        aspectRatio: "1:1",
        imageSize: "1K",
        width: 800,
        transparent: true,
        prompt:
          "Macro studio food photograph of three golden crisp whole-tail panko-breaded scampi pieces beside one fresh wedge of yellow lemon, crisp edges, isolated on a completely transparent background with zero drop shadow.",
      },
    ],
  },
];

async function runConcept(concept) {
  const dir = path.join(root, "public", "media", "concepts", concept.slug);
  fs.mkdirSync(dir, { recursive: true });

  for (const job of concept.jobs) {
    const outPath = path.join(dir, job.file);
    if (!force && fs.existsSync(outPath)) {
      console.log(`SKIP  ${concept.slug}/${job.file}`);
      continue;
    }

    const parts = [];
    if (job.from) {
      const srcPath = path.join(dir, job.from);
      if (!fs.existsSync(srcPath)) {
        throw new Error(`Missing prerequisite ${srcPath} for ${concept.slug}/${job.file}`);
      }
      parts.push(readAsInlinePart(srcPath));
    }
    parts.push({ text: job.prompt });

    const imageConfig = {
      aspectRatio: job.aspectRatio || "16:9",
      imageSize: job.imageSize || "1K",
    };
    if (job.transparent) imageConfig.background = "transparent";
    if (job.svgMode) imageConfig.task = "SVG_LAYERING";

    const t0 = Date.now();
    const inlineParts = await callNB3(parts, imageConfig);

    if (job.svgMode) {
      const svgPart = inlineParts.find((p) => p.inlineData.mimeType?.includes("svg"));
      const pngPart = inlineParts.find((p) => p.inlineData.mimeType?.includes("png"));
      if (svgPart) {
        const svgBuf = Buffer.from(svgPart.inlineData.data, "base64");
        fs.writeFileSync(outPath, svgBuf);
        console.log(
          `OK    ${concept.slug}/${job.file} (SVG ${Math.round(svgBuf.length / 1024)}KB, ${((Date.now() - t0) / 1000).toFixed(1)}s)`,
        );
      }
      if (pngPart) {
        const prevPath = outPath.replace(/\.svg$/i, "-preview.webp");
        const info = await saveWebp(Buffer.from(pngPart.inlineData.data, "base64"), prevPath, {
          width: 1400,
          quality: 84,
        });
        console.log(`OK    ${concept.slug}/${path.basename(prevPath)} (${info})`);
      }
      continue;
    }

    const imgPart = inlineParts[0];
    const buf = Buffer.from(imgPart.inlineData.data, "base64");
    const info = await saveWebp(buf, outPath, {
      width: job.width,
      transparent: Boolean(job.transparent),
      quality: job.quality || 82,
    });
    console.log(
      `OK    ${concept.slug}/${job.file} (${info}, ${((Date.now() - t0) / 1000).toFixed(1)}s)`,
    );
  }
}

const selected = filterSlug ? CONCEPTS.filter((c) => c.slug === filterSlug) : CONCEPTS;
if (!selected.length) {
  console.error(`No Wave 11 concept matched "${filterSlug}"`);
  process.exit(1);
}

// Run 4 concepts concurrently so we respect rate limits while staying fast
const CONCURRENCY = 4;
let cursor = 0;
const failures = [];

async function worker() {
  while (cursor < selected.length) {
    const concept = selected[cursor++];
    try {
      await runConcept(concept);
    } catch (err) {
      failures.push({ slug: concept.slug, message: err.message });
      console.error(`FAIL  ${concept.slug}: ${err.message}`);
    }
  }
}

await Promise.all(Array.from({ length: Math.min(CONCURRENCY, selected.length) }, worker));

if (failures.length) {
  console.error(`\nWave 11 asset generation finished with ${failures.length} failure(s).`);
  process.exit(1);
}
console.log(`\nWave 11 asset generation complete (${selected.length} concepts).`);
