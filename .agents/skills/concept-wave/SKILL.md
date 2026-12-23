---
name: concept-wave
description: End-to-end workflow and verification contract for building bespoke local business concept waves (Waves 9–10+ style) in Mourne Made. Use when creating a new concept wave, adding a standalone business concept, or upgrading an existing concept with new heroes, interactive tools, or media.
---

# Concept Wave Workflow

Build each business concept as a bespoke, live-verified front door — never a reused template — and close the loop with every automated guard before committing.

## 1. Shortlist & Live-Site Verification

1. Record the wave shortlist under `research/demand/<wave>-shortlist.md` with verified URLs, trading details, locations, hours, services, and phone/email contacts checked directly against each business's live site or primary public listings.
2. Never invent prices, staff names, awards, accreditations, or opening hours. If a figure is omitted on the live site, omit it or use a clearly interactive estimator/enquiry prompt.
3. Follow the three-layer honesty split in `docs/the-elevation-method.md`:
   - **Guest layer** (`src/concepts/<slug>/`): speaks purely as the business (enforced by `pnpm test:guest-voice`). No studio meta-narration, research read-stamps, or "this concept demonstrates" phrasing.
   - **Shell disclosure layer**: `ConceptLayout` banner and `bannerNote` prop (plus a visible caption/footer disclosure wherever generated imagery is used).
   - **Provenance & research layer**: `research/image-provenance.md` and `research/demand/`.

## 2. File Topology per Concept

Each concept `<slug>` ships with:

- `src/concepts/<slug>/Page.astro` (or `home.astro` — both are recognised by `tools/check/check-concept-craft.mjs`; never invent a third entry filename without updating the checker).
- `src/concepts/<slug>/content.ts` — typed business facts and domain data.
- `src/concepts/<slug>/styles.css` — concept-scoped tokens and layout styles.
- `src/pages/concepts/<slug>/index.astro` — internal concept route.
- `src/pages/for/<short-slug>-<token>/index.astro` — private outreach route.
- `public/media/concepts/<slug>/` — hero and supporting plates (responsive WebP/AVIF derivatives alongside fallbacks).
- `public/media/og/<slug>.jpg` — 1200×630 Open Graph share card, registered in `src/site/data/og-images.ts` (`conceptOgCards`).

## 3. Craft, Composition & Typography Diversity

Pair this skill with `gemini-frontend-design`, `docs/concept-craft-standards.md`, and `docs/design-archetype-library.md`:

- **Break the house uniform across every wave:**
  - **Rotate ≥ 4 distinct header anatomies per 10-site wave** (2-corner minimalist edge, floating pill cluster, centered crest split, technical monospace rail, retail department/search bar; cap the classic 3-slot `Brand | Nav | Phone+CTA` bar to ≤ 3 per wave).
  - **Vary hero architectures** across the 8 documented patterns (botanical 3-column specimen frame, exposed 34/66 architectural spine, 2-corner poster + 4-column practical ledger, inline-photo display headline, chromatic scalloped/collage poster, film-still into bold chromatic essay band, floodlit horizon + hairline index, centered monograph).
  - **Use `1px` hairlines & tonal surface inversions over drop-shadowed cards**, and vary below-the-fold pacing (hairline numbered ledgers, exposed specimen grids, overlapping split-photo seam cards, oversized `tabular-nums` stats, sticky filter rails, monumental wordmark footers) instead of repeating `Hero → 3 Cards → About → Form`.
- **Live-site reimagining rubric:** Before designing, inspect the live site and choose **Quiet Remaster** (strong brand), **Architectural Elevation** (dated heritage/trade site), or **Pure Brand Invention** (no website). Preserve real colours/monograms/accreditations, strip legacy cart/search/WP clutter, elevate practical facts into hero structure, and never copy legacy contrast traps.
- **Avoid BOTH serif-italic AND `<mark>`-box monotony:** Cap solid `<mark>` highlight blocks to **≤ 3 concepts per 10-site wave**. Balance bold sans display faces, light/regular (`300`/`400`) architectural display type at `3.5×–7×` scale, two-tone splits, and serif + true-italic `<em>` reserved for heritage, estate, legal, and craft subjects.
- **Give each trade a genuine interactive tool styled as a native architectural surface** (hairline ledger, dark spec matrix, sticky filter rail, planner, estimator, or `LocalAreaMap`), never a generic bolted-on form box or decorative fake widget.
- **No `opacity: 0` scroll-reveal traps:** Never hide headings, cards, or dynamically rendered JS items at `opacity: 0` waiting for `IntersectionObserver` — every content block must start and stay visible at `opacity: 1`.
- **Structural invariants (enforced by `pnpm test:craft`):**
  1. Override `concept-shell.css`'s `header { display: flex }` with `display: block` (or explicit inner wrapper width) on `<header>` elements wrapping a single `.xx-wrap` / `.xx-header-inner` container. Use `display: flex; justify-content: space-between;` (not `grid-template-columns: 1fr auto 1fr`, which doubles the wider side column and clips CTAs at `1024px`) and hide duplicate header phone links below `1140px`.
  2. Never put `width: 100%` on a secondary class paired with a `*-wrap` rail class.
  3. Explicitly declare `font-family` on hero `h1`, load the font via `ConceptLayout` (`conceptFonts` or `fontHref`), and include the `ital` axis whenever `<h1>` uses `<em>`.
  4. Dispatch `mm:enquiry` on `window.dispatchEvent(ev)`, never `document.dispatchEvent(ev)`.
  5. Keep solid/bordered `<mark>` highlights on a single unbroken line with `box-decoration-break: clone`.
  6. Never hide `<input>` controls with `opacity: 0` without declaring a `:focus-visible` rule on the adjacent styled control.
  7. **Retired single-chassis pattern (Wave 19+):** Do **not** import `src/concepts/_shell/visitor-tools.css` (`body.vt`) on new concepts. Keep Waves 17–18's crisp above-the-fold hero art direction, early replayable Overture enrichment, and per-wave Playwright E2E journey tests (`tools/test/test-wave<N>.mjs`), while restoring Wave 16's bespoke multi-section layouts (`>= 3` `<section>` bands) and high-resolution multi-image budgets.
  8. Headers must hold from 320 to 1440px with no overlaps, wrapped links or cut-off names (`pnpm test:headers <slug>`). Never write an `mm-mobile-dock` by hand, keep `<header>` a direct child of `<body>`, give the tool section `id="enquire"` (or `book`/`survey`/`visit`), and set `--cp-*` tokens on `body.concept-page.<page>`. Never add a new page to `header-baseline.json`.

## 4. Media, Provenance & Open Graph Cards

1. **High-resolution multi-image budget & proven Nano Banana 3 patterns (enforced by `pnpm test:craft`):** Every new concept must ship **`>= 2` distinct bespoke scenes** (hero + supporting detail/interior plate) with hero masters **`>= 1000px` wide** (recommended `1600×900` hero + `1600×1200` supporting plates with `-1265.webp` and `-640.webp` derivatives) and `loading="eager"` on the hero plate. **Never** slice `620×620` multi-panel contact sheets. When using `gemini-nano-banana-3`, prefer the **three commercially proven patterns** (see `research/nano-banana-3-capabilities.md`):
   - **Pixel-locked multi-turn state & HEX configurators** (`StateMorphStage.astro`) for lighting warmth, stove/hearth states, dawn-to-twilight atmosphere, or architectural material/finish swaps.
   - **Box-free native 4-channel RGBA cutouts** (`background: "transparent"`) floating directly on editorial paper/slate surfaces with contour `drop-shadow()` to power basket, hamper, cut, or trade-grade builders.
   - **Interactive inline `SVG_LAYERING` diagrams** (`task: "SVG_LAYERING"`) with any embedded base64 wash extracted to a small `.webp` backdrop and semantic `<g>` nodes wired to live click/tab states.
   - Reserve `ParallaxHero.astro` sparingly for destination attractions where atmosphere is the core product. **Avoid** WebGL normal-map relighting, depth-map UV wobble, and `"Peek Normal/Depth Map"` developer chrome on client pages.
2. **Provenance record (enforced by `pnpm test:provenance`):** every generated image, parallax layer, video, or synthetic audio file under `public/media/concepts/<slug>/` MUST have an entry in `research/image-provenance.md` citing its exact repo paths and visible-disclosure limits.
3. **No dead references or stray docs (enforced by `pnpm test:public-boundary`):** every `/media/` or `/brand/` literal in `src/` must exist in `public/`, and no working documents (`.md`, `.json`, `.pdf`, `.html`, etc.) may sit under `public/`.
4. **Open Graph cards (enforced by `pnpm test:og`):** register `<slug>` in `src/site/data/og-images.ts` (`conceptOgCards`) and capture `public/media/og/<slug>.jpg` after building:
   ```bash
   pnpm build
   node tools/capture/capture-concept-og-cards.mjs
   ```
   When updating an existing concept's hero layout, typography, or imagery, delete its stale `public/media/og/<slug>.jpg` and recapture.

## 5. Mandatory Verification Before Commit

Run all checks and resolve every failure:

```bash
pnpm test                              # astro check + build + every verification suite, including test:headers
pnpm audit:renders <slug1> <slug2> ... # headless Chromium: 0px desktop/mobile overflow, rail symmetry, <mark> overlap, 0 pageerrors
pnpm audit:renders <slug1> --check-og  # also verifies OG card exists and is > 10 KB
node tools/test/test-wave<N>.mjs       # Playwright E2E journey test covering every /concepts/ and /for/ route in the wave
```

For waves touching Cloudflare Worker code or deployment packaging, also run `pnpm test:cloudflare`. Visually inspect captured desktop/mobile renders (`--capture=.scratch/review`, gitignored) before pushing.
