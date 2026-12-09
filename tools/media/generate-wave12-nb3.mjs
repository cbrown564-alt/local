#!/usr/bin/env node
/**
 * Wave 12 — Nano Banana 3 (`gemini-nano-banana-3`) studio asset pipeline.
 *
 * Applies the three commercially proven Nano Banana 3 patterns across 10 NMDDC concepts:
 *   - Pixel-locked multi-turn HEX, timber, patina, and lighting/atmosphere morph plates
 *   - Native 4-channel RGBA transparent cutouts (`background: "transparent"`)
 *   - Interactive layered SVG diagram (`task: "SVG_LAYERING"`) with extracted WebP wash
 *   - Art-directed editorial gallery photography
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
          await new Promise((r) => setTimeout(r, 2500 * attempt));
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
      await new Promise((r) => setTimeout(r, 2500 * attempt));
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

const CONCEPTS = [
  {
    slug: "rw-massey-saintfield",
    jobs: [
      {
        file: "room-moss.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Architectural interior editorial photograph of a sunlit Georgian County Down drawing room with tall white timber sash window, panelled lower wainscot woodwork in crisp off-white, pale oak parquet floor, linen armchair, and the main plaster walls freshly painted in rich matte Lecale Moss Green (#3E5649). Natural morning daylight across the wall texture, crisp moulding shadows, zero text, zero people.",
      },
      {
        file: "room-linen.webp",
        from: "room-moss.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Keep the exact camera angle, window, white timber sash, wainscot woodwork, oak parquet floor, linen armchair, lighting, and shadows 100% pixel-identical. Repaint ONLY the main upper plaster walls in Warm Chalk Linen Stone (#C9B9A6) matte emulsion with authentic soft daylight roll-off.",
      },
      {
        file: "room-navy.webp",
        from: "room-moss.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Keep the exact camera angle, window, white timber sash, wainscot woodwork, oak parquet floor, linen armchair, lighting, and shadows 100% pixel-identical. Repaint ONLY the main upper plaster walls in Deep Strangford Navy (#2B3B4B) dead-flat heritage matte emulsion.",
      },
      {
        file: "room-ochre.webp",
        from: "room-moss.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Keep the exact camera angle, window, white timber sash, wainscot woodwork, oak parquet floor, linen armchair, lighting, and shadows 100% pixel-identical. Repaint ONLY the main upper plaster walls in Warm Terracotta Ochre (#9B5642) matte mineral paint.",
      },
    ],
  },
  {
    slug: "soak-seaweed-baths",
    jobs: [
      {
        file: "bath-morning.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Serene architectural spa interior photograph inside a coastal Irish seaweed bathhouse overlooking the Irish Sea: a deep freestanding Victorian cast-iron roll-top bathtub filled with clear warm water and glossy hand-harvested Atlantic Fucus serratus kelp fronds beside a handcrafted timber personal steam cabinet and natural slate wall. Soft cool silvery coastal morning light filtering through a frosted sea-facing window, folded stone-grey linen towels on a cedar bench, zero text, zero people.",
      },
      {
        file: "bath-steam.webp",
        from: "bath-morning.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Keep the freestanding roll-top bathtub, timber steam cabinet, slate wall, cedar bench, folded towels, window, and camera angle 100% pixel-identical. Transform the bath state into a freshly drawn hot amber-gold mineral seaweed infusion with delicate luminous white steam rising gently off the water surface and warm afternoon sunbeams catching the mist.",
      },
      {
        file: "bath-evening.webp",
        from: "bath-morning.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Keep the freestanding roll-top bathtub, timber steam cabinet, slate wall, cedar bench, folded towels, window, and camera angle 100% pixel-identical. Transform the lighting to an intimate coastal evening sanctuary: deep dusk blue through the window, soft warm amber candlelight glowing on the slate shelf beside the steaming mineral-rich amber seaweed bath, tranquil low-glare shadows.",
      },
    ],
  },
  {
    slug: "ballinliss-forge",
    jobs: [
      {
        file: "gate-black.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Architectural editorial photograph of a pair of bespoke traditional hand-forged wrought-iron estate entrance gates hung between weathered Mourne granite stone piers on a misty County Down country lane: intricate hot-riveted collars, hand-forged scrollwork, and hammered oak-leaf finials finished in traditional matte forged blacksmith black (#1E2022). Soft raking overcast daylight, crisp metalwork detail, zero text, zero people.",
      },
      {
        file: "gate-graphite.webp",
        from: "gate-black.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Keep the granite stone piers, driveway, trees, sky, ironwork geometry, rivets, scrolls, and camera angle 100% pixel-identical. Change ONLY the painted/waxed metal finish of the wrought-iron gates to Hand-Burnished Graphite Pewter (#4A5056) with subtle metallic lustre on the hammered edges.",
      },
      {
        file: "gate-verdigris.webp",
        from: "gate-black.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Keep the granite stone piers, driveway, trees, sky, ironwork geometry, rivets, scrolls, and camera angle 100% pixel-identical. Change ONLY the finish of the wrought-iron gates to Heritage Verdigris Bronze-Green (#3D5A50) with authentic satin architectural ironwork patina.",
      },
      {
        file: "forge-anvil.webp",
        aspectRatio: "4:3",
        imageSize: "1K",
        width: 1200,
        prompt:
          "Atmospheric documentary photograph inside a traditional Irish blacksmith's workshop: glowing coke hearth in the soft background, heavy London-pattern anvil in sharp foreground with hand-forged scroll ironwork, tongs, and rounding hammers resting beside it, natural workshop side light, zero text, zero people.",
      },
    ],
  },
  {
    slug: "mckernan-joinery",
    jobs: [
      {
        file: "stair-oak.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Architectural interior photograph of a bespoke handcrafted sweeping timber staircase rising inside a bright contemporary County Down home hallway with smooth off-white lime-plaster walls and limestone floor tiles: continuous curved handrail, turned spindles, solid treads, and sculpted newel post all crafted in warm satin-oiled Prime European White Oak. Clean architectural sunlight, crisp joinery edges, zero text, zero people.",
      },
      {
        file: "stair-walnut.webp",
        from: "stair-oak.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Keep the exact staircase geometry, plaster walls, limestone floor, lighting, shadows, and camera angle 100% pixel-identical. Change ONLY the staircase timber finish (treads, risers, stringers, spindles, newel post, and handrail) to rich dark satin-oiled Smoked American Black Walnut with authentic wood grain.",
      },
      {
        file: "stair-painted.webp",
        from: "stair-oak.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Keep the exact staircase geometry, plaster walls, limestone floor, lighting, shadows, and camera angle 100% pixel-identical. Refinish ONLY the staircase strings, spindles, risers, and newel post in crisp Heritage Painted Soft Slate-Grey (#6B7278) eggshell joinery paint while keeping the treads and swept handrail in warm natural European White Oak.",
      },
    ],
  },
  {
    slug: "the-white-gallery",
    jobs: [
      {
        file: "salon-hero.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "High-fashion editorial architectural photograph of a serene luxury bridal couture boutique interior: tall arched sunlit windows streaming soft morning light onto warm pale alabaster limewash walls, a minimalist brushed-brass garment rail holding three sculptural ivory silk duchesse and draped crepe couture wedding gowns, a low bouclé lounge sofa, and a travertine plinth with a single white calla lily branch. Calm gallery stillness, Vogue Living aesthetic, zero text, zero people.",
      },
      {
        file: "silk-detail.webp",
        aspectRatio: "4:5",
        imageSize: "1K",
        width: 1000,
        prompt:
          "Close-up fashion atelier still-life photograph of sculptural hand-draped heavy ivory silk satin bridal bodice folds and delicate French Chantilly lace veil resting gracefully on a bespoke linen tailoring form beside soft window light, crisp monochrome-warm editorial tones, zero text, zero people.",
      },
    ],
  },
  {
    slug: "colours-pottery-studio",
    jobs: [
      {
        file: "studio-hero.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Bright sunlit editorial photograph of a cheerful open-plan paint-your-own pottery studio workbench: clean pale birch wooden table arranged neatly with unglazed white ceramic bisque mugs and bowls, glass jars of fine sable brushes, ceramic paint palettes dotted with cobalt blue, coral red, sage green, and sunflower yellow underglazes, and glazed stoneware vessels drying on wooden shelving behind. Crisp natural daylight, zero text, zero people.",
      },
      {
        file: "cutout-mug.webp",
        aspectRatio: "1:1",
        imageSize: "1K",
        width: 720,
        transparent: true,
        prompt:
          "Studio product photograph of a single hand-painted glazed stoneware pottery mug decorated with cheerful cobalt blue and terracotta botanical brushstrokes, crisp glossy ceramic rim, isolated on a completely transparent background with zero drop shadow and zero table surface.",
      },
      {
        file: "cutout-bowl.webp",
        aspectRatio: "1:1",
        imageSize: "1K",
        width: 720,
        transparent: true,
        prompt:
          "Studio three-quarter angle product photograph of a single hand-painted glazed ceramic cereal and ramen bowl with sunny ochre yellow rim and hand-painted teal speckle glaze inside, crisp silhouette, isolated on a completely transparent background with zero drop shadow.",
      },
      {
        file: "cutout-jug.webp",
        aspectRatio: "1:1",
        imageSize: "1K",
        width: 720,
        transparent: true,
        prompt:
          "Studio product photograph of a single hand-painted ceramic milk pitcher jug with soft sage green and coral floral hand-painted strokes and glossy kiln glaze, crisp edges, isolated on a completely transparent background with zero drop shadow.",
      },
      {
        file: "cutout-plate.webp",
        aspectRatio: "1:1",
        imageSize: "1K",
        width: 720,
        transparent: true,
        prompt:
          "Studio overhead-angled product photograph of a single hand-painted ceramic dinner plate featuring hand-brushed Mediterranean cobalt blue concentric rings and coral dots on glossy cream glaze, crisp round edges, isolated on a completely transparent background with zero drop shadow.",
      },
      {
        file: "cutout-keepsake.webp",
        aspectRatio: "1:1",
        imageSize: "1K",
        width: 720,
        transparent: true,
        prompt:
          "Studio product photograph of a single glossy glazed ceramic keepsake tile plaque decorated with delicate hand-painted pastel meadow wildflowers and botanical stems, crisp square bevelled edges, isolated on a completely transparent background with zero drop shadow and zero text.",
      },
    ],
  },
  {
    slug: "maggies-wine-bar",
    jobs: [
      {
        file: "room-morning.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Warm editorial interior photograph of an intimate European-style village café and wine bar on a County Down high street: exposed warm plaster and dark timber wainscot walls, tall timber bottle shelving lined with curated wine bottles, bentwood chairs around a scrubbed oak table set with two ceramic flat-white espresso cups, flaky morning pastries on stoneware plates, and crisp 9am natural daylight streaming through the front street window. Zero text, zero people.",
      },
      {
        file: "room-evening.webp",
        from: "room-morning.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Keep the exact architecture, walls, timber wine shelving, bentwood chairs, oak table, front window, and camera angle 100% pixel-identical. Transform the time of day to a cosy candlelit evening wine bar: deep indigo twilight outside the street window, warm glowing brass wall sconces, flickering beeswax taper candles on the oak table, replacing the coffee cups and pastries with two crystal wine glasses poured with ruby red wine and an artisan sharing board of cheeses and olives.",
      },
    ],
  },
  {
    slug: "hardys-of-kilkeel",
    jobs: [
      {
        file: "showroom-hero.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Crisp contemporary architectural showroom photograph of an independent kitchen appliance and television gallery: gleaming slate-blue and stainless steel 110cm range cooker displayed beside integrated matte-graphite built-in ovens and a tall brushed-steel American fridge-freezer on a pale poured-concrete floor under clean gallery track lighting. Crisp Swiss retail clarity, zero text, zero logos, zero people.",
      },
      {
        file: "cutout-range.webp",
        aspectRatio: "1:1",
        imageSize: "1K",
        width: 720,
        transparent: true,
        prompt:
          "Clean three-quarter studio product photograph of a modern 110cm dual-fuel range cooker finished in deep marine navy enamel with brushed chrome knobs and glass oven doors, zero brand logos, crisp edges, isolated on a completely transparent background with zero drop shadow.",
      },
      {
        file: "cutout-washer.webp",
        aspectRatio: "1:1",
        imageSize: "1K",
        width: 720,
        transparent: true,
        prompt:
          "Clean three-quarter studio product photograph of a contemporary graphite-silver front-loading washing machine with sleek dark tinted porthole door and minimalist rotary dial, zero brand logos, crisp edges, isolated on a completely transparent background with zero drop shadow.",
      },
      {
        file: "cutout-fridge.webp",
        aspectRatio: "1:1",
        imageSize: "1K",
        width: 720,
        transparent: true,
        prompt:
          "Clean three-quarter studio product photograph of a tall brushed stainless-steel French-door fridge-freezer with recessed vertical handles, zero brand logos, crisp silhouette, isolated on a completely transparent background with zero drop shadow.",
      },
      {
        file: "cutout-oled.webp",
        aspectRatio: "1:1",
        imageSize: "1K",
        width: 720,
        transparent: true,
        prompt:
          "Clean slight three-quarter studio product photograph of an ultra-thin frameless 65-inch OLED television on a minimal central brushed-aluminium stand displaying a crisp calm coastal Mourne Mountains twilight landscape on screen, zero brand logos, isolated on a completely transparent background with zero drop shadow.",
      },
    ],
  },
  {
    slug: "lakeview-furniture",
    jobs: [
      {
        file: "sofa-emerald.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Architectural interior living room photograph of a serene County Down lakeside home overlooking Strangford Lough: a generously proportioned contemporary three-seater deep-cushioned sofa upholstered in rich matte Lough Emerald Green velvet (#39534B) with tapered smoked-oak legs, resting on a natural woven wool rug beside a sculpted oak coffee table and soft coastal morning light through tall windows. Zero text, zero people.",
      },
      {
        file: "sofa-boucle.webp",
        from: "sofa-emerald.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Keep the exact room, rug, oak coffee table, windows, cushions placement, sofa legs, lighting, and camera angle 100% pixel-identical. Re-upholster ONLY the three-seater sofa fabric in tactile Warm Oat Bouclé (#C4B6A4) weave with soft natural daylight highlights.",
      },
      {
        file: "sofa-cognac.webp",
        from: "sofa-emerald.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Keep the exact room, rug, oak coffee table, windows, sofa legs, lighting, and camera angle 100% pixel-identical. Re-upholster ONLY the three-seater sofa in supple full-grain Cognac Saddle Leather (#7D4D3A) with natural soft sheen and stitch lines.",
      },
      {
        file: "sofa-slate.webp",
        from: "sofa-emerald.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Keep the exact room, rug, oak coffee table, windows, sofa legs, lighting, and camera angle 100% pixel-identical. Re-upholster ONLY the three-seater sofa in tailored Strangford Slate Blue-Grey Linen (#313F52) with authentic woven fabric grain.",
      },
    ],
  },
  {
    slug: "down-hire-centre",
    jobs: [
      {
        file: "depot-hero.webp",
        aspectRatio: "16:9",
        imageSize: "2K",
        width: 1600,
        prompt:
          "Crisp industrial documentary photograph at a well-kept County Down plant and tool hire depot yard at early morning: a clean yellow 3-tonne mini excavator and compact high-lift site dumper parked neatly in sharp alignment on clean swept concrete in front of a dark charcoal steel workshop bay, crisp overcast daylight with dramatic sky contrast, zero brand logos, zero text, zero people.",
      },
      {
        file: "site-diagram.svg",
        svgMode: true,
        aspectRatio: "16:9",
        imageSize: "1K",
        prompt:
          "Clean technical architectural isometric site diagram illustration on crisp warm concrete light-grey (#F2F3F4) with industrial charcoal (#181C20) and safety ochre-amber (#E59F1A) linework showing a County Down residential build site divided into four clearly labelled zones: EXCAVATION, ACCESS LIFT, CONCRETE PAD, and LANDSCAPING, with crisp minimal icons of a mini digger, scissor lift, plate compactor, and timber fence post. Clean legible vector technical illustration, minimal aesthetic.",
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
        let svgText = Buffer.from(svgPart.inlineData.data, "base64").toString("utf8");
        // Extract any large embedded base64 raster wash into a lightweight sibling WebP
        const dataUriMatch = svgText.match(
          /(href|xlink:href)=["']data:image\/(png|jpeg|jpg|webp);base64,([A-Za-z0-9+/=\s]+)["']/i,
        );
        if (dataUriMatch) {
          const rawB64 = dataUriMatch[3].replace(/\s+/g, "");
          const washBuf = Buffer.from(rawB64, "base64");
          const washFile = job.file.replace(/\.svg$/i, "-backdrop.webp");
          const washPath = path.join(dir, washFile);
          const washInfo = await saveWebp(washBuf, washPath, { width: 1400, quality: 78 });
          console.log(`OK    ${concept.slug}/${washFile} (extracted wash ${washInfo})`);
          svgText = svgText.replace(
            dataUriMatch[0],
            `href="/media/concepts/${concept.slug}/${washFile}"`,
          );
        }
        fs.writeFileSync(outPath, svgText, "utf8");
        console.log(
          `OK    ${concept.slug}/${job.file} (SVG ${Math.round(Buffer.byteLength(svgText) / 1024)}KB, ${((Date.now() - t0) / 1000).toFixed(1)}s)`,
        );
      } else if (pngPart) {
        const fallbackPath = outPath.replace(/\.svg$/i, "-preview.webp");
        const info = await saveWebp(Buffer.from(pngPart.inlineData.data, "base64"), fallbackPath, {
          width: 1400,
          quality: 84,
        });
        console.log(`OK    ${concept.slug}/${path.basename(fallbackPath)} (${info})`);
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
  console.error(`No Wave 12 concept matched "${filterSlug}"`);
  process.exit(1);
}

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
  console.error(`\nWave 12 asset generation finished with ${failures.length} failure(s).`);
  process.exit(1);
}
console.log(`\nWave 12 asset generation complete (${selected.length} concepts).`);
