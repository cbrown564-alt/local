# Concept craft standards

Practical visual, typographic, and structural standards distilled from the
Waves 1–5 concept builds and design reviews (November 2026). These sit
alongside [`docs/the-elevation-method.md`](the-elevation-method.md) (business
recognition & honesty) and [`docs/CONCEPT_DESIGN_REVIEW.md`](CONCEPT_DESIGN_REVIEW.md)
(the five publication checks).

## 1. Apply the craft principles — never copy a template

Every concept must feel designed for one specific business, not stamped from a
shared blueprint. Apply the seven craft principles to each business's own
layout architecture:

1. **Declutter** — one primary job above the fold. Strip redundant badges,
   secondary promos, and decorative chrome.
2. **Spacing** — generous, consistent vertical rhythm and edge gutters
   (`clamp(20px, 4.5vw, 56px)` or wider on editorial pages). Never cram text
   against viewport edges or photography borders.
3. **Copy** — short, grounded headlines and leads. Avoid em-dash clutter in
   display headlines (`"X, Y — built for Z"`). Speak as the business (see
   `.cursor/rules/concept-guest-voice.mdc`).
4. **Alignment** — every band on a page shares one crisp vertical rail
   (typically `1240px`, or an explicit full-bleed Swiss grid where intentional).
   Header logo, hero headline, body copy, and interactive planners must share
   the same left and right optical lines.
5. **Font** — deliberate display + body pairing registered in
   `ConceptLayout.astro` (`conceptFonts`) or `fontHref`. Never let an `<h1>`
   silently inherit `global.css`'s fallback display face.
6. **Font size & scale** — clear display-to-body contrast with tight tracking
   (`-0.025em` to `-0.035em` on geometric/grotesque sans) and clean line
   heights (`1.08`–`1.18` when phrases are highlighted).
7. **Imagery** — honest, subject-specific scenes with clear visible disclosure
   for generated visualisations and `loading="eager"` on the hero plate.

## 2. Composition, header & below-the-fold diversity across any wave

Do not repeat the same header anatomy, hero layout, or below-the-fold cadence across adjacent concepts in a wave. See the full recipe book in [`docs/design-archetype-library.md`](design-archetype-library.md) (distilled from 39 cross-trade visual studies).

### Header anatomy rotation (use ≥ 4 distinct anatomies per 10-site wave)
Stop defaulting every site to the 3-slot `Brand + Town | 4–5 Nav Links | Phone + Solid CTA` bar (limit that classic layout to **≤ 3 concepts per 10-site wave**). Rotate across:
- **2-Corner Minimalist Edge** (`Wordmark` left | single `Contact` / `Book` action right, letting photography own `y = 0`)
- **Floating Bordered Pill Cluster** (`Wordmark` left + compact `1px`-bordered pill capsule containing 4 links)
- **Centered Crest / Wordmark Split** (quiet links left, centered serif wordmark or circular monogram, hairline action right)
- **Technical Monospace Utility Rail** (flush-left wordmark + right-aligned `11px–12px` tracked uppercase/monospace nav over a `1px` bottom hairline)
- **Retail Department / Search Bar** (delivery ribbon + monogram + department jump/search bar + showroom CTA)
- **Classic 3-Slot Studio Bar** (reserved selectively for phone-first clinics, solicitors, and urgent trades)

### Hero composition repertoire
Match the opening screen to the business's real shape rather than defaulting to `50/50 split` or `full-bleed + <mark>`:
- **Botanical / editorial 3-column specimen frame** (margin metadata left/right around a crisp centered plate)
- **Exposed 34/66 continuous architectural spine** (`1px` vertical rail running continuously down the page; text left, edge-to-edge macro photo right)
- **2-corner poster + immediate 4-column practical ledger** (hours/terrace/phone strip directly beneath hero photo)
- **Inline-photo display headline** (small craft plate embedded inline between words of an oversized headline)
- **Chromatic scalloped-edge or collage poster** (saturated cobalt/emerald/ochre hero ground, tilted framed action shots, hard-offset CTA)
- **Film-still horizon into bold chromatic essay band** (quiet full-bleed photograph dropping onto butter-yellow or cool stone prose)
- **Floodlit horizon or split-horizon into hairline numbered index** (deep brand ground + glowing plate + `01..04` ledger strip)
- **Centred monograph / broadsheet** (gallery paper or dark atmospheric ground + two-tone display serif)

### Surface craft & below-the-fold rhythm
- **Prefer `1px` hairlines and tonal surface inversions over drop-shadowed cards.** Use sharp `border-radius: 0` on engineering, architectural, and specification grids; reserve rounded surfaces selectively for warm clinics and family venues.
- **Vary below-the-fold bands** instead of repeating `Hero → 3 Cards → About → Form → Footer`: mix hairline numbered division ledgers, exposed specimen grids, overlapping split-photo seam cards, oversized `tabular-nums` stat cells, sticky left-rail filter lists, and surface-inversion footers with monumental wordmarks.
- **Style interactive tools as native architectural surfaces** (hairline ledgers, dark spec matrices, inline pill strips) so they feel integral to the site rather than bolted-on forms.
- **Live-site reimagining discipline:** Before designing, inspect the business's live site and choose **Quiet Remaster** (preserve strong colour DNA/emblems), **Architectural Elevation** (rescue 1–2 genuine heritage anchors, discard legacy layout), or **Pure Brand Invention** (for zero-website businesses). Always strip legacy platform clutter (empty `0` carts, WordPress search bars, login links) and repair legacy text-over-photo contrast failures.

## 3. Typography & headline emphasis variety

Avoid BOTH serif-italic monotony AND `<mark>`-box monotony:
- **Cap solid `<mark>` highlight blocks to ≤ 3 concepts per 10-site wave.** On the remaining 7+ concepts, let **display scale (`3.5×–7×` body size), light/regular display weights (`300` or `400` with tight `-0.025em` to `-0.04em` tracking), two-tone colour/opacity splits, clean italic `<em>` on heritage serifs, or inline-photo headlines** carry visual impact without needing a coloured highlight rectangle.
- Reserve serif + true italic `<em>` emphasis for heritage, legal, estate, hospitality, and classic broadsheet businesses (`murlands-solicitors`, `denvirs-downpatrick`, `millbrook-lodge`, `mulberry-tree-seaforde`).
- When a modern trade, clinic, venue, or park DOES earn a `<mark>` phrase, vary its treatment (low-half editorial marker sweep, solid ink block, translucent glass band, framed callout, or soft surface tint) and keep solid/bordered `<mark>` phrases on **one clean unbroken line** (`box-decoration-break: clone; -webkit-box-decoration-break: clone;`).

## 4. Selective interactive richness

Rich navigation widgets — such as visual preview dropdown panels (`Glazing
Systems ▾` on `mourne-windows`, `Our 4 Parks ▾` on `chestnutt-holiday-parks`)
— belong only where a business genuinely has multiple distinct product families
or locations that benefit from visual browsing. Do not stamp preview dropdowns
onto single-focus venues.

## 5. Structural invariants (enforced by automated checks)

These recurring CSS/JS/media defects are checked automatically by
`tools/check/check-concept-craft.mjs`:

1. **Defeat the `concept-shell.css` header flex-shrink trap & `1fr auto 1fr` clip trap:**
   `src/concepts/_shell/concept-shell.css` applies
   `:where(body.concept-page) > :where(header) { display: flex; justify-content: space-between; }`.
   Whenever `<header>` (with or without a class) wraps a single inner container
   (`.xx-wrap` or `.xx-header-inner`), explicitly set `display: block;` on the
   header and give the inner container a definite `width: min(var(--max), calc(100% - gutter * 2))`.
   Prefer `display: flex; justify-content: space-between;` over
   `grid-template-columns: 1fr auto 1fr` inside `.xx-header-inner` so wide brand
   or action groups never push nav CTAs off-screen at `1024px`–`1150px` laptop widths.
2. **Never override a `.xx-wrap` rail with `width: 100%`:**
   On hero overlays (`class="xx-wrap xx-hero-inner"`), a later rule setting
   `width: 100%` silently cancels the `1240px` rail and pushes hero text flush
   against the left viewport edge.
3. **Explicit `font-family` on `<h1>` & true `ital` axis for `<em>`:**
   `global.css` sets a default display font on headings. Every concept's hero
   `h1` must declare its own `font-family` token explicitly, and any hero `<h1>`
   using `<em>` italic emphasis must load the `ital` axis in its Google Fonts URL
   so browsers never synthesise faux-oblique type.
4. **Enquiry event bus uses `window`:**
   Dispatch `mm:enquiry` on `window.dispatchEvent(ev)`, never `document.dispatchEvent(ev)`.
5. **No hidden inputs without `:focus-visible`:**
   Whenever `styles.css` hides `<input>` controls with `opacity: 0` for custom
   radios/checkboxes, it must declare a visible `:focus-visible` rule on the
   adjacent control so keyboard navigation stays legible.
6. **Retired single-chassis `visitor-tools.css` & `620×620` sliced-sheet patterns (Wave 19+):**
   `src/concepts/_shell/visitor-tools.css` (`body.vt`) is **retired and frozen**
   to the 18 grandfathered Wave 17–18 concepts (Royal County Down Golf Club and
   Killeavy Castle Estate were elevated off it on 13 December 2026). All new
   concepts must combine the best of Waves 16–18:
   - **Keep from Waves 17–18:** crisp above-the-fold hero art direction, early
     replayable Overture contact enrichment, and a Playwright E2E journey test
     script (`tools/test/test-wave<N>.mjs`) exercising every `/concepts/` and
     `/for/` route.
   - **Restore from Wave 16:** bespoke per-concept multi-section layouts (`>= 3`
     tailored `<section>` bands, never a shared chassis), and high-resolution
     multi-image budgets (`>= 2` distinct image scenes per concept with hero
     masters `>= 1000px` wide — recommended `1600px` master + `1265w`/`640w`
     WebP derivatives; never `620×620` sliced contact sheets).

7. **Headers and the mobile bar (enforced by `pnpm test:headers` and `pnpm test:craft`):**
   - From 320 to 1440px, header text and buttons must not overlap or run off
     the screen, names must not be cut off, and links, buttons and phone numbers
     must stay on one line. A long business name may stack over two lines.
   - The usual cause on phones is doubled padding: `concept-polish.css` adds
     14px to the header and to its inner wrapper. Reset both with
     `body.<page> .<xx>-header { padding-inline: 0 }`, then use
     `white-space: nowrap` and `flex-shrink: 0` on the header action.
   - On tablets, hide the menu links earlier so the menu button takes over.
   - Never write an `mm-mobile-dock` by hand. Give the main tool section
     `id="enquire"` (or `book`, `survey`, `visit`) and keep `<header>` a direct
     child of `<body>`, so `concept-polish.ts` can build the bar.
   - Set `--cp-*` tokens on `body.concept-page.<page>`. On `body.<page>` alone
     the shared defaults win and the bar and dialogs lose the brand colours.
     Dark pages also need `--cp-panel` and `--cp-accent-ink`.
   - `tools/check/header-baseline.json` lists faults that predate the check.
     After fixing one, run `pnpm test:headers --prune`. Do not add new pages.

## 6. Verification workflow before pushing

```bash
pnpm test:craft          # Fast static guard (home.astro + Page.astro, retired chassis, media budget, italic axis, focus-visible) + portfolio typography mix
pnpm test:headers <slug> # Rendered header and mobile bar check, 320 to 1440px (all concepts without a slug)
pnpm test                # Build + every suite, including craft and headers
pnpm audit:renders       # Headless Chromium check (0px desktop/mobile overflow, rails, <mark> overlap, 0 errors)
pnpm test:cloudflare     # Workers runtime suite
```

When hero layout, typography, or imagery changes on any concept, delete its
stale `public/media/og/<slug>.jpg` and recapture with:

```bash
node tools/capture/capture-concept-og-cards.mjs
```

Finally, visually inspect desktop renders (`pnpm audit:renders <slug> --capture=.scratch/review`)
before committing. Automated checks catch overflow and alignment regressions;
only eyes catch awkward line breaks, contrast, and composition fatigue.
