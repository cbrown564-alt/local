#!/usr/bin/env node
/**
 * Static craft & structural guard for concept packs in src/concepts/.
 *
 * Enforces objective mechanical invariants without imposing a single template:
 *   1. mm:enquiry events must dispatch on `window`, never `document`.
 *   2. Elements combining a `*-wrap` rail class with a second class must not
 *      have that second class override width with `width: 100%`.
 *   3. Concept headers (with or without a class) wrapping a single inner
 *      wrapper must override concept-shell.css's `header { display: flex }`
 *      (with `display: block` or `display: grid`) or give the inner wrapper
 *      explicit `width` so flex item sizing does not shrink-wrap the header.
 *   4. Hero `h1` rules in styles.css should declare an explicit `font-family`
 *      so they never silently inherit global.css's fallback display font.
 *   5. RETIRED CHASSIS GUARD (Wave 19+): `visitor-tools.css` / `body.vt` is
 *      frozen to grandfathered Wave 17–18 concepts only; new concepts must ship
 *      bespoke multi-section layouts (>= 3 `<section>` bands).
 *   6. MEDIA BUDGET GUARD (Wave 19+): New concepts must ship >= 2 distinct
 *      image bases in `public/media/concepts/<slug>/` with hero/primary width
 *      >= 1000px (retiring `620×620` sliced contact sheets).
 *   7. ITALIC FONT AXIS GUARD: Hero `<h1>` using `<em>` must load an `ital`
 *      axis in its Google Fonts URL (preventing faux-oblique synthesis).
 *   8. HIDDEN INPUT FOCUS GUARD: Concepts hiding `<input>` with `opacity: 0`
 *      must declare a `:focus-visible` rule in `styles.css`.
 *   9. MOBILE BAR GUARD: Concepts must not write their own `mm-mobile-dock`;
 *      only the one built by concept-polish.ts is ever revealed.
 *  10. SHARED TOKEN GUARD: `--cp-*` tokens must be set on
 *      `body.concept-page.<page>`, or concept-pickers.css overrides them and
 *      the mobile bar and dialogs lose the business's colours.
 *
 * Rendered header faults (overlaps, wrapping, cut-off names) are covered by
 * check-concept-headers.mjs.
 *
 * Also prints a non-blocking portfolio typography diversity report (serif vs.
 * sans-serif display faces, `<mark>` vs. `<em>` headline emphasis).
 *
 * See docs/concept-craft-standards.md and .cursor/rules/concept-craft.mdc.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { projectRoot } from "../lib/public-slugs.mjs";

const conceptsRoot = path.join(projectRoot, "src", "concepts");
const mediaConceptsRoot = path.join(projectRoot, "public", "media", "concepts");
const layoutSrc = readFileSync(path.join(conceptsRoot, "_shell", "ConceptLayout.astro"), "utf8");
const strictAll = process.argv.includes("--all");

// Frozen grandfathered allowlists (13 December 2026) — never add new Wave 19+ slugs.
// Remove slugs as legacy concepts are elevated (as done for royal-county-down-golf-club
// and killeavy-castle-estate).
const LEGACY_VT_SLUGS = new Set([
  // Wave 17 (8 remaining; royal-county-down-golf-club & killeavy-castle-estate elevated)
  "hillen-architects",
  "lick-gelato",
  "mourne-dew-distillery",
  "mourne-fishbox",
  "newcastle-community-cinema",
  "newry-city-afc",
  "south-down-signs",
  "the-gadget-xchange",
  // Wave 18 (10)
  "castlescreen-farm",
  "down-tents",
  "granite-podcast-studio",
  "muddy-hands-pottery",
  "oakwood-glamping",
  "old-court-strangford",
  "seahorse-polo",
  "slievenaman-goat-trail",
  "strangford-sailing-club",
  "two-guys-coffee",
]);

const LEGACY_LOW_RES_HERO_SLUGS = new Set([
  "castlescreen-farm",
  "down-tents",
  "granite-podcast-studio",
  "hillen-architects",
  "lick-gelato",
  "mourne-dew-distillery",
  "mourne-fishbox",
  "muddy-hands-pottery",
  "newcastle-community-cinema",
  "newry-city-afc",
  "oakwood-glamping",
  "old-court-strangford",
  "slievenaman-goat-trail",
  "south-down-signs",
  "the-gadget-xchange",
  "two-guys-coffee",
]);

const LEGACY_SINGLE_IMAGE_SLUGS = new Set([
  "castlescreen-farm",
  "charles-digney-and-sons",
  "down-tents",
  "downpatrick-racecourse",
  "east-coast-coaches",
  "g-smyth-boats",
  "gilmores-garage",
  "granite-podcast-studio",
  "hillen-architects",
  "joseph-walls",
  "lick-gelato",
  "mark-skip-hire",
  "mourne-dew-distillery",
  "mourne-fishbox",
  "muddy-hands-pottery",
  "newcastle-community-cinema",
  "newry-city-afc",
  "nicola-campbell-school-of-ballet",
  "oakwood-glamping",
  "old-court-strangford",
  "seahorse-polo",
  "slievenaman-goat-trail",
  "south-down-signs",
  "strangford-sailing-club",
  "the-gadget-xchange",
  "two-guys-coffee",
]);

const LEGACY_SHALLOW_SECTION_SLUGS = new Set([
  "lee-opticians",
  "marine-wellness",
  "montalto-estate-front-door",
  "newcastle-chamber",
  "newcastle-community-cinema",
]);

const LEGACY_MISSING_ITALIC_SLUGS = new Set(["kent-amusements", "scopers"]);
const LEGACY_HIDDEN_INPUT_FOCUS_SLUGS = new Set(["binghams-menswear", "petals-and-pots"]);

// Set their tokens on `body.<page>` alone before rule 10 existed. Only remove from this list.
const LEGACY_WEAK_TOKEN_SLUGS = new Set([
  "aj-elite-bathrooms",
  "an-tobar-wellness",
  "art-bar-funkel",
  "aspire-newcastle",
  "avoca-hotel",
  "bay-interiors",
  "black-box-donuts",
  "bright-castle-golf-club",
  "brunels",
  "bsw-autohouse",
  "cafe-mon-abri",
  "cd-architects-newry",
  "cherryhill-lodge",
  "clark-hill-farm",
  "clay-project",
  "cocos-adventure-playground",
  "colours-pottery-studio",
  "crockard-building-design",
  "donnelly-neary-donnelly",
  "downpatrick-railway",
  "dundrum-physio",
  "elizabeth-frances-bridal",
  "escape-glamping",
  "faith-donaldson-opticians",
  "fastyre-downpatrick",
  "first-and-last-bar",
  "harbour-house",
  "hardys-of-kilkeel",
  "idanceirish",
  "kilhorne-bay-seafoods",
  "kribben-cottages",
  "life-adventure-castlewellan",
  "mackins-newry",
  "maggies-wine-bar",
  "mayobridge-golf-club",
  "mcshane-and-co",
  "mcveigh-property",
  "mcwhirter-the-jeweller",
  "millbank-farm-shop",
  "mount-panther-farm",
  "mourne-luxury-glamping",
  "mourne-seafood-dundrum",
  "mourne-veg",
  "mourne-veterinary-clinic",
  "mullan-gallagher-dental",
  "murlands-solicitors",
  "murlough-house",
  "newry-foot-clinic",
  "nutgrove-house",
  "pine-tree-hollow-glamping",
  "quaypoint-locksmiths",
  "quinns-bar-newcastle",
  "rex-detail",
  "robsons-family-karate",
  "rockvale-equestrian",
  "rw-massey-saintfield",
  "saintfield-physiotherapy",
  "seamus-fitzsimons",
  "seaview-guesthouse",
  "seeconnell-saddlery",
  "serene-skincare-killyleagh",
  "soak-seaweed-baths",
  "the-anchor-bar",
  "the-galley-annalong",
  "the-mourne-lodge",
  "the-sands-rostrevor",
  "the-white-gallery",
  "the-wild-hare-bar",
  "thereses-florist",
  "top-floor-art",
  "tranquil-waters-spa",
  "tullyveery-house",
  "tyrella-house",
  "white-horse-inn-saintfield",
  "whytes-of-crossgar",
  "wild-river-dog-park",
  "willowtree-retreats",
  "zen-orthodontics",
]);

const stripCssComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, "");
const stripCodeComments = (src) =>
  src
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/(^|[^:])\/\/.*$/gm, "$1");

const parseCssBlocks = (css) => {
  const cleaned = stripCssComments(css);
  const blocks = [];
  const re = /([^{}@]+)\{([^{}]+)\}/g;
  let match;
  while ((match = re.exec(cleaned)) !== null) {
    const selectors = match[1]
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    blocks.push({ selectors, body: match[2] });
  }
  return blocks;
};

/** Pure-Node binary header width reader for JPEG, PNG, and WebP. */
const readImageWidth = (filePath) => {
  const buf = readFileSync(filePath);
  const ext = path.extname(filePath).toLowerCase();
  if (ext === ".png" && buf.length >= 24) {
    return buf.readUInt32BE(16);
  }
  if (ext === ".jpg" || ext === ".jpeg") {
    let i = 2;
    while (i + 9 < buf.length) {
      while (i < buf.length && buf[i] !== 0xff) i++;
      while (i < buf.length && buf[i] === 0xff) i++;
      const marker = buf[i++];
      if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2 || marker === 0xc3) {
        return buf.readUInt16BE(i + 5);
      }
      if (i + 2 > buf.length) break;
      const len = buf.readUInt16BE(i);
      if (len < 2) break;
      i += len;
    }
  }
  if (ext === ".webp" && buf.length >= 30) {
    const chunk = buf.toString("ascii", 12, 16);
    if (chunk === "VP8X") {
      return 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16));
    }
    if (chunk === "VP8 ") {
      return buf.readUInt16LE(26) & 0x3fff;
    }
    if (chunk === "VP8L") {
      return (buf.readUInt32LE(21) & 0x3fff) + 1;
    }
  }
  return null;
};

const entryFileFor = (slug) => {
  for (const name of ["home.astro", "Page.astro"]) {
    const candidate = path.join(conceptsRoot, slug, name);
    if (existsSync(candidate)) return candidate;
  }
  return null;
};

const conceptDirs = readdirSync(conceptsRoot, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && !entry.name.startsWith("_"))
  .map((entry) => entry.name)
  .sort();

const slugs = [];
const errors = [];
const warnings = [];

for (const slug of conceptDirs) {
  const entry = entryFileFor(slug);
  if (entry) {
    slugs.push(slug);
    continue;
  }
  const hasAstro = readdirSync(path.join(conceptsRoot, slug)).some((f) => f.endsWith(".astro"));
  if (hasAstro) {
    errors.push({
      file: path.join("src", "concepts", slug),
      rule: "entry-file-unrecognised",
      message:
        "Concept directory contains `.astro` files but neither `home.astro` nor `Page.astro`; add its entry filename to check-concept-craft.mjs so it cannot silently bypass craft checks.",
    });
  }
}

const stats = {
  total: 0,
  serif: 0,
  sans: 0,
  monoOrUnknown: 0,
  withMark: 0,
  withEm: 0,
  plain: 0,
  legacyVt: 0,
};

for (const slug of slugs) {
  const dir = path.join(conceptsRoot, slug);
  const homePath = entryFileFor(slug);
  const cssPath = path.join(dir, "styles.css");
  const relHome = path.relative(projectRoot, homePath);
  const relCss = path.relative(projectRoot, cssPath);

  const homeRaw = readFileSync(homePath, "utf8");
  const home = stripCodeComments(homeRaw);
  const css = existsSync(cssPath) ? readFileSync(cssPath, "utf8") : "";
  const cssBlocks = css ? parseCssBlocks(css) : [];
  const usesVt =
    /visitor-tools\.css/.test(home) ||
    /visitor-tools\.css/.test(css) ||
    /bodyClass="[^"]*\bvt\b[^"]*"/.test(home);

  if (usesVt) {
    stats.legacyVt++;
    if (!LEGACY_VT_SLUGS.has(slug)) {
      errors.push({
        file: relHome,
        rule: "no-shared-vt-chassis",
        message:
          "`visitor-tools.css` / `body.vt` is retired and frozen to grandfathered Wave 17–18 concepts. Build a bespoke multi-section layout and stylesheet for this business (see docs/concept-craft-standards.md).",
      });
    }
  }

  // 1. Check mm:enquiry event target across all .astro/.ts files in the concept folder
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".astro") || f.endsWith(".ts"))) {
    const full = path.join(dir, file);
    const content = stripCodeComments(readFileSync(full, "utf8"));
    if (
      /document\.dispatchEvent\s*\([^)]*mm:enquiry/.test(content) ||
      (/new\s+CustomEvent\s*\(\s*["']mm:enquiry["']/.test(content) &&
        /document\.dispatchEvent\s*\(/.test(content) &&
        !/window\.dispatchEvent\s*\(/.test(content))
    ) {
      errors.push({
        file: path.relative(projectRoot, full),
        rule: "enquiry-dispatch-target",
        message:
          'Dispatches `mm:enquiry` on `document` instead of `window`. Use `window.dispatchEvent(...)` so ConceptLayout catches it.',
      });
    }
  }

  // 2. Check for `width: 100%` on a secondary class paired with a `*-wrap` rail class
  if (cssBlocks.length > 0) {
    const wrapClassPairs = new Set();
    for (const m of home.matchAll(/class="([^"]+)"/g)) {
      const classes = m[1].trim().split(/\s+/);
      const hasWrap = classes.some((c) => /(?:^|-)wrap$/.test(c));
      if (!hasWrap || classes.length < 2) continue;
      for (const cls of classes) {
        if (!/(?:^|-)wrap$/.test(cls)) wrapClassPairs.add(cls);
      }
    }
    for (const cls of wrapClassPairs) {
      const escaped = cls.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const exactSelRe = new RegExp(`^\\.${escaped}$`);
      const clobbersWidth = cssBlocks.some(
        (b) =>
          b.selectors.some((s) => exactSelRe.test(s)) &&
          /(?:^|;)\s*width\s*:\s*100%\s*(?:;|$)/.test(b.body),
      );
      if (clobbersWidth) {
        errors.push({
          file: relCss,
          rule: "wrap-width-override",
          message: `Selector \`.${cls}\` sets \`width: 100%\` on an element that also carries a \`*-wrap\` rail class, breaking horizontal alignment.`,
        });
      }
    }
  }

  // 3. Check for <header> (with or without class) wrapping a single inner container
  //    without overriding concept-shell.css's `header { display: flex }`
  const headerMatch = home.match(/<header\b([^>]*)>([\s\S]*?)<\/header>/i);
  if (headerMatch && cssBlocks.length > 0 && !usesVt) {
    const headerAttrs = headerMatch[1] || "";
    const classMatch = headerAttrs.match(/class="([^"]+)"/i);
    const headerClasses = classMatch ? classMatch[1].trim().split(/\s+/) : [];
    const innerHtml = headerMatch[2].trim();
    const startsWithSingleWrapper =
      /^<div\b[^>]*class="[^"]*(?:wrap|inner|grid|rail)[^"]*"[^>]*>/i.test(innerHtml);
    if (startsWithSingleWrapper) {
      const hasTagDisplayOverride = cssBlocks.some(
        (b) =>
          b.selectors.some((s) => /(?:^|\s|>)header$/.test(s)) &&
          /(?:^|;)\s*display\s*:\s*(?:block|grid)\b/.test(b.body),
      );
      const hasClassDisplayOverride = headerClasses.some((cls) => {
        const escaped = cls.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const selRe = new RegExp(`(?:^|\\s)\\.${escaped}$`);
        return cssBlocks.some(
          (b) =>
            b.selectors.some((s) => selRe.test(s)) &&
            /(?:^|;)\s*display\s*:\s*(?:block|grid)\b/.test(b.body),
        );
      });
      const innerClassMatch = innerHtml.match(/^<div\b[^>]*class="([^"]+)"/i);
      const innerClasses = innerClassMatch ? innerClassMatch[1].trim().split(/\s+/) : [];
      const innerHasExplicitWidth = innerClasses.some((cls) => {
        const escaped = cls.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const selRe = new RegExp(`(?:^|\\s)\\.${escaped}$`);
        return cssBlocks.some(
          (b) =>
            b.selectors.some((s) => selRe.test(s)) &&
            /(?:^|;)\s*width\s*:\s*(?:min\(|100%)/.test(b.body),
        );
      });

      if (!hasTagDisplayOverride && !hasClassDisplayOverride && !innerHasExplicitWidth) {
        errors.push({
          file: relCss,
          rule: "header-flex-shrink",
          message: `<header${classMatch ? ` class="${classMatch[1]}"` : ""}> wraps a single inner container without \`display: block\` (or explicit inner \`width\`), causing concept-shell.css to shrink-wrap it.`,
        });
      }
    }
  }

  // 4. Typography & H1 emphasis stats + font-family & italic-axis check
  const h1Match = home.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  if (h1Match) {
    stats.total++;
    const h1Inner = h1Match[1];
    const hasMark = /<mark\b/i.test(h1Inner);
    const hasEm = /<em\b/i.test(h1Inner);
    if (hasMark) stats.withMark++;
    else if (hasEm) stats.withEm++;
    else stats.plain++;

    const h1Blocks = cssBlocks.filter((b) =>
      b.selectors.some((s) => /\bh1\b/.test(s) && !/\bh1\s+(?:em|mark|span)\b/.test(s)),
    );
    let declaredFont = null;
    for (const b of h1Blocks) {
      const fm = b.body.match(/font-family\s*:\s*([^;]+)/i);
      if (fm) {
        declaredFont = fm[1].trim();
        break;
      }
    }

    if (!declaredFont && cssBlocks.length > 0 && h1Blocks.length > 0) {
      const target = strictAll ? errors : warnings;
      target.push({
        file: relCss,
        rule: "h1-explicit-font",
        message:
          "Hero `h1` rule does not explicitly declare `font-family` and may silently inherit `global.css`'s fallback display font.",
      });
    }

    // 7. Italic font axis check when hero H1 uses <em>
    if (hasEm) {
      const inlineFont = home.match(/fontHref="([^"]+)"/)?.[1];
      const regFont = layoutSrc.match(new RegExp(`"${slug}"\\s*:\\s*"([^"]+)"`))?.[1];
      const fontUrl = inlineFont || regFont || "";
      if (fontUrl && !/ital/i.test(fontUrl)) {
        const target = strictAll || !LEGACY_MISSING_ITALIC_SLUGS.has(slug) ? errors : warnings;
        target.push({
          file: relHome,
          rule: "missing-italic-font-axis",
          message:
            "Hero `<h1>` uses `<em>` italic emphasis, but its Google Fonts URL omits the `ital` axis (causing faux-oblique browser synthesis).",
        });
      }
    }

    // Resolve CSS custom property if var(--...)
    let resolvedFont = declaredFont || "";
    const varMatch = resolvedFont.match(/var\(\s*(--[a-z0-9-]+)\s*\)/i);
    if (varMatch) {
      const varRe = new RegExp(`${varMatch[1]}\\s*:\\s*([^;]+);`);
      const vm = css.match(varRe);
      if (vm) resolvedFont = vm[1].trim();
    }
    if (!resolvedFont) {
      const displayVar =
        css.match(/--[a-z0-9-]*(?:display|serif|head)[a-z0-9-]*\s*:\s*([^;]+);/i) ||
        css.match(/--[a-z0-9-]*sans[a-z0-9-]*\s*:\s*([^;]+);/i);
      if (displayVar) resolvedFont = displayVar[1].trim();
    }

    if (/\bsans-serif\b/i.test(resolvedFont)) {
      stats.sans++;
    } else if (/\bserif\b/i.test(resolvedFont)) {
      stats.serif++;
    } else {
      stats.monoOrUnknown++;
    }
  }

  // 5b. Multi-section depth guard (>= 3 <section> elements on new concepts)
  const sectionCount = (home.match(/<section\b/gi) || []).length;
  if (sectionCount < 3 && !LEGACY_SHALLOW_SECTION_SLUGS.has(slug)) {
    errors.push({
      file: relHome,
      rule: "shallow-section-depth",
      message: `Concept renders only ${sectionCount} <section> band(s). New concepts require >= 3 tailored sections for genuine business depth.`,
    });
  }

  // 6. Media resolution & multi-image budget guard (retires 620×620 single-image contact sheets)
  const mediaDir = path.join(mediaConceptsRoot, slug);
  if (existsSync(mediaDir)) {
    const rasterFiles = readdirSync(mediaDir).filter((f) =>
      /\.(jpe?g|png|webp|avif)$/i.test(f),
    );
    if (rasterFiles.length > 0) {
      const bases = new Set(
        rasterFiles.map((f) =>
          f
            .replace(
              /-(310|320|480|620|623|640|768|800|960|1024|1200|1246|1265|1440|1600)\.(webp|avif|jpe?g|png)$/i,
              "",
            )
            .replace(/\.(webp|avif|jpe?g|png)$/i, ""),
        ),
      );

      if (bases.size < 2 && !LEGACY_SINGLE_IMAGE_SLUGS.has(slug)) {
        errors.push({
          file: path.relative(projectRoot, mediaDir),
          rule: "single-image-budget",
          message: `Found only ${bases.size} unique image base in public/media/concepts/${slug}/. New concepts require >= 2 bespoke scenes (hero + supporting plate).`,
        });
      }

      let maxWidth = 0;
      for (const file of rasterFiles) {
        const w = readImageWidth(path.join(mediaDir, file));
        if (w && w > maxWidth) maxWidth = w;
      }
      if (maxWidth > 0 && maxWidth < 1000 && !LEGACY_LOW_RES_HERO_SLUGS.has(slug)) {
        errors.push({
          file: path.relative(projectRoot, mediaDir),
          rule: "hero-resolution-too-low",
          message: `Widest concept image is only ${maxWidth}px wide. Sliced 620×620 contact sheets are retired; hero imagery must be >= 1000px wide (recommended 1600px master + 1265w/640w WebP).`,
        });
      }
    }
  }

  // 8. Hidden input keyboard focus guard
  const hasHiddenInput = cssBlocks.some(
    (b) =>
      b.selectors.some((s) => /\binput\b/i.test(s)) &&
      /(?:^|;)\s*opacity\s*:\s*0(?:\s*;|\s*$)/i.test(b.body),
  );
  if (hasHiddenInput && !/:focus-visible\b/.test(css)) {
    const target = strictAll || !LEGACY_HIDDEN_INPUT_FOCUS_SLUGS.has(slug) ? errors : warnings;
    target.push({
      file: relCss,
      rule: "hidden-input-missing-focus",
      message:
        "Stylesheet hides `<input>` controls with `opacity: 0` without declaring a `:focus-visible` rule for keyboard navigation.",
    });
  }

  // 9. Hard-coded mobile bar guard
  if (/class(?::list)?=["'{][^>]*\bmm-mobile-dock\b/.test(home)) {
    errors.push({
      file: relHome,
      rule: "hard-coded-mobile-dock",
      message:
        "Writes its own `mm-mobile-dock`, which never becomes visible. Remove it and give the page's main tool section `id=\"enquire\"` (or `book`, `survey`, `visit`) so concept-polish.ts builds the bar.",
    });
  }

  // 10. Shared token specificity guard
  const hasWeakTokens = cssBlocks.some(
    (b) =>
      /--cp-[a-z-]+\s*:/.test(b.body) &&
      b.selectors.some((s) => /^body\.[\w-]+$/.test(s) && s !== "body.concept-page"),
  );
  if (hasWeakTokens && !LEGACY_WEAK_TOKEN_SLUGS.has(slug)) {
    errors.push({
      file: relCss,
      rule: "weak-shared-tokens",
      message:
        "Sets `--cp-*` tokens on `body.<page>`, which concept-pickers.css overrides. Use `body.concept-page.<page>` so the mobile bar and dialogs keep the business's colours.",
    });
  }
}

if (warnings.length > 0) {
  console.warn(`Concept craft warnings (${warnings.length}):`);
  for (const w of warnings) {
    console.warn(`  [warn:${w.rule}] ${w.file}: ${w.message}`);
  }
  console.warn("");
}

if (errors.length > 0) {
  console.error(
    `Concept craft check failed (${errors.length} defect${errors.length === 1 ? "" : "s"}):\n`,
  );
  for (const e of errors) {
    console.error(`  [error:${e.rule}] ${e.file}\n    ${e.message}\n`);
  }
  process.exit(1);
}

const serifPct = stats.total ? Math.round((stats.serif / stats.total) * 100) : 0;
const sansPct = stats.total ? Math.round((stats.sans / stats.total) * 100) : 0;

console.log(
  `Concept craft check passed (${slugs.length} concepts · 0 defects${warnings.length ? `, ${warnings.length} legacy warnings` : ""}; ${stats.legacyVt} grandfathered legacy visitor-tools concepts).`,
);
console.log(
  `Typography mix (${stats.total} H1s): ${stats.serif} serif (${serifPct}%), ${stats.sans} sans-serif (${sansPct}%)${stats.monoOrUnknown ? `, ${stats.monoOrUnknown} other` : ""} · emphasis: ${stats.withMark} <mark>, ${stats.withEm} <em>, ${stats.plain} plain.`,
);
if (serifPct > 72) {
  console.log(
    `Advisory: serif H1 share is ${serifPct}% — consider highlighted sans-serif headlines on upcoming modern trades/venues (see docs/concept-craft-standards.md).`,
  );
}
