# Mourne Made Design Archetype & Reimagining Playbook

Distilled from **39 empirical prototypes across 25 County Down and Northern Ireland businesses** (10 Wave 37 greenfield concepts iterated across 24 runs + 15 existing Mourne Made concepts reimagined across all 9 portfolio trades in `tools/juice-lab/`).

Its purpose is straightforward: capture the creative breadth, structural restraint, and live-brand remastering craft we observed in Juice 1 and **embed it directly into Mourne Made's standard Astro workflow — without needing Juice 1 in the loop going forward.**

---

## 1. Eight Core Design Principles Distilled from the 39-Site Study

Quantitative CSS and visual analysis across the 15-business library and 24 Wave 37 prototypes revealed eight structural habits that separate high-craft bespoke sites from templated "one-studio uniform" waves:

1. **Hairlines over drop shadows (`21.4` hairlines vs. `0.6` shadows per page)**
   - 12 of 14 audited library sites used **zero `box-shadow` declarations**.
   - Structure, grouping, and hierarchy come from crisp **`1px` hairline rules**, **tonal surface shifts** (e.g., `#111113` obsidian flipping to `#e8e6df` architectural stone), and generous whitespace — not rounded white cards floating on grey backgrounds.
   - Use sharp `border-radius: 0` on engineering, legal, architectural, and specification grids; reserve soft radii (`12px–24px`) selectively for warm clinical or family hospitality interfaces.

2. **Display scale & *light/regular* weight contrast — retire the `<mark>` box reflex**
   - Median display-to-body ratio across the library was **`4.0×`** (range `2.8×–7.2×`, e.g., `60px–115px` headlines over `14px–16px` body).
   - **12 of 14 library heroes used `font-weight: 300` or `400`** (even on condensed `Anton` or modern sans faces like `Inter` / `Arimo` / `Cormorant Garamond`) with tight negative tracking (`-0.025em` to `-0.04em`), rather than defaulting to `700–800` bold sans + a yellow/orange `<mark>` rectangle.
   - **Wave quota change:** Cap solid `<mark>` highlight blocks to **at most 2–3 concepts per 10-site wave** (down from 6/10). Let clean typographic scale, weight contrast (`300` light display vs. `400` body), two-tone opacity/colour splits (`Baked to last / a lifetime.`), or inline-image headlines carry emphasis on the other 7–8.

3. **Break the single 3-slot header uniform**
   - Waves 21–39 converged onto one recognisable navbar (`Brand + Est./Town` | `4–5 centered links` | `Phone + solid CTA`).
   - Across any 10-site wave, rotate through **at least 4 of the 6 Header Anatomies** below (all compatible with `concept-shell.css` when `<header>` sets `display: block` and explicit container width).

4. **Vary hero architectures beyond `50/50 split` and `full-bleed + <mark>`**
   - Avoid putting every headline inside a left half-column or over a muddy dark gradient scrim. Use the **8 Hero Architectures** in Section 3 below to match the subject's real energy.

5. **Eliminate the "Hero → 3-Card Grid → 2-Col About → Form" monotony below the fold**
   - High-craft pages sustain architectural tension all the way to the footer by alternating **continuous exposed vertical spines**, **hairline specification/menu ledgers**, **overlapping split-photo seam cards**, **oversized tabular stat bands**, and **surface-inversion footers**.

6. **Chromatic conviction beyond warm cream and safe charcoal**
   - Commit to **1 dominant ground + 1 deliberate surface-inversion band + 1 razor accent**:
     - *Oxblood butcher ledger:* `#3A1216` hero + `#1B1D1B` slate + `#F4EDE4` butcher paper + `#D89A8E` salt-pink (`cunninghams-foodhall`)
     - *Aerospace precision slate:* `#1A202C` deep steel + `#11151D` navy hairline grid + `#B8A35A` brushed brass (`bradfor-rostrevor`)
     - *Seaside carnival pop:* `#0B00B8` electric cobalt + `#FFFDE7` butter cream + `#E61E2A` candy red (`kent-amusements`)
     - *Forest sanctuary inversion:* Misty dark birch photograph dropping straight onto `#FFF89C` warm butter-yellow editorial prose (`escape-glamping`)
     - *Private-bank coastal stone:* `#EEEDE8` architectural limestone + overcast sea photography + `#2A2D2C` charcoal ink (`hlb-mcgrady`)
     - *Obsidian roastery:* `#0E0C0A` espresso black + `#D95D2E` roaster-drum copper + `#FFFFFF` chalk (`drop-hopper-coffee`)

7. **Style interactive tools as native architectural surfaces, not bolted-on forms**
   - The interactive customer tool (planner, specifier, filter, stay matcher, menu switcher) must speak the **same visual grammar** as the hero: a `1px` hairline ledger with inline `[Add]` toggles (`papervale-trees`), a dark 4-column radio specification matrix (`bradfor-rostrevor`), a sticky left-column category rail (`mourne-scan-clinic`), or a compact day-of-week pill strip (`the-oliver-restaurant`).

8. **Keep Mourne Made's non-negotiable honesty & engineering guards**
   - Never import Juice 1's failure modes: **zero `opacity: 0` scroll-reveal traps** on dynamic DOM, **zero prompt/taxonomy echoes** (`"independent shops"`), **zero fake promo bars or trust stamps**, **zero static video pause icons**, **zero agency credits**, and **always art-direct Northern Ireland / County Down vernacular** for rural & architectural photography (granite stone, whitewashed cottages, slate roofs, dry-stone walls, Mourne hills — never generic North American luxury lodges).

---

## 2. Six Header Anatomies (Use ≥ 4 per 10-Site Wave)

| # | Anatomy | Structure & Visual Signature | Best Suited For |
|---|---|---|---|
| **H1** | **2-Corner Minimalist Edge** | Wordmark top-left, single pill/square action (`Contact` or `Book`) top-right; zero mid-bar links (or a single compact menu button). Lets hero photography own `y = 0`. | Contemporary restaurants, glamping sanctuaries, architectural monographs (`the-oliver`, `escape-glamping`) |
| **H2** | **Floating Bordered Pill Cluster** | Subtle wordmark left + compact pill capsule containing 4 links (`border: 1px solid`; active link filled dark pill), open negative space right. | Nurseries, botanical makers, craft studios, boutique stays (`papervale-trees`, `26-extreme`) |
| **H3** | **Centered Crest / Wordmark Split** | Quiet text links left (3–4), centered serif wordmark or circular monogram emblem, single hairline action right (`Visit Us →` or `Book`). | Heritage pubs, distilleries, coastal inns, traditional foodhalls (`cunninghams`, `shelbourne`) |
| **H4** | **Technical Monospace Utility Rail** | Ultra-light or bold wordmark flush left (`BRADFOR`, `DROP HOPPER`), right-aligned `11px–12px` tracked uppercase/monospace nav links separated by a `1px` bottom rule. No heavy CTA box in header. | Aerospace/engineering B2B, roasteries, architects, civil contractors (`bradfor`, `drop-hopper`) |
| **H5** | **Retail Department / Search Bar** | Compact top delivery strip + two-tier header: monogram left, clean search or department jump bar center, single showroom/booking action right. | Multi-department showrooms, hardware/DIY stores, nurseries (`whytes-of-crossgar`, `kellys`) |
| **H6** | **Classic 3-Slot Studio Bar** | Brand + town left \| 4 nav links center \| phone + CTA right. Use selectively (**≤ 3 concepts per 10-site wave**), no longer as the default for all 10. | Phone-first clinics, solicitors, urgent local trades (`ashwood-vets`, `hlb-mcgrady`) |

---

## 3. Eight Hero Architectures (No Adjacent Repeats in a Wave)

### A1. Botanical / Editorial 3-Column Specimen Frame (`papervale-trees`)
- **Geometry:** Light stone/cream canvas. Left 18% margin holds 2-line micro-metadata (`SEASON / Nov–Mar / Bare root`); center 60% holds a crisp unrounded `4:3` or `1:1` hero photograph with a dark-toned serif headline set cleanly in the open sky/negative space; right 18% margin holds stock/status metadata top-right and a single pill CTA anchored bottom-right; full-width `1px` hairline rule underneath into a centered thesis sentence.
- **Best for:** Nurseries, makers, craft producers, florists, galleries.

### A2. Exposed 34/66 Continuous Architectural Spine (`bradfor-rostrevor`)
- **Geometry:** Dark steel/slate canvas. Hero shows edge-to-edge macro craft photography on the right with subtle technical spec metadata top-left (`SUBSTRATE / COMPLIANCE`), light (`300`) sans display headline left-mid, and a sharp unrounded accent button. A **`1px` vertical border at 34%** runs continuously from hero bottom down through every division section (text left, edge-to-edge unpadded photo right).
- **Best for:** Regulated B2B manufacturing, precision engineering, joinery, architects, civil contractors.

### A3. 2-Corner Poster + Immediate 4-Column Practical Ledger (`the-oliver-restaurant`)
- **Geometry:** Full-bleed `72–78vh` atmospheric interior/venue photo behind a 2-corner minimalist header (`Brand` left | `Contact` right), stacked condensed display headline pinned bottom-left, followed **immediately above/at the fold** by a warm paper band divided into a crisp 4-column practical metadata ledger (Dining hours | Bar hours | Signature space | Direct phone) closed by a `1px` bottom hairline.
- **Best for:** Restaurants, bars, cafés, live venues, bakeries where practical hours/location are the #1 visitor job.

### A4. Inline-Photo Display Headline (`mastercraft-joinery`)
- **Geometry:** Generous open canvas (or subtle full-bleed wood/stone macro), oversized light/regular grotesque headline spanning 85% width with a small sharp `16:10` craft photograph embedded **inline between words** (`Timeless craftsmanship, time-honoured [stair] joinery`), concise 2-line subhead + underlined text CTA below.
- **Best for:** Bespoke joinery, interior design, stone masonry, furniture makers, photographers.

### A5. Chromatic Scalloped-Edge Collage (`kent-amusements`, `dunmore-off-road`)
- **Geometry:** Bold saturated chromatic hero ground (electric cobalt, deep emerald, or warm ochre — zero beige) with giant condensed uppercase display type (`6×–7×` body size) flanked by 2–3 slightly tilted framed action photos (`rotate(-3deg)` / `rotate(2.5deg)`), hard-offset solid drop-shadow CTA (`box-shadow: 4px 4px 0 accent1, 8px 8px 0 accent2`), and an SVG scalloped/ticket-cut or ticker-band transition onto a pale cream body.
- **Best for:** Family attractions, seaside venues, off-road/motorsport parks, festivals, playful bakeries.

### A6. Film-Still Horizon into Bold Chromatic Essay Band (`escape-glamping`, `hlb-mcgrady`)
- **Geometry:** Quiet, uncrowded full-bleed landscape/atmospheric photograph (`78vh`) with either a minimal centered serif statement (`Clarity and calm in a complex world.`) or top-left masthead only — **no paragraph, no secondary links, no stat strip in the hero** — breaking sharply onto a bold solid chromatic band (e.g., butter-yellow `#FFF89C` or cool architectural limestone `#EEEDE8`) carrying a calm 3-line editorial introduction.
- **Best for:** Glamping, coastal stays, heritage estates, wealth/accounting advisory, retreat venues.

### A7. Floodlit Horizon + Hairline Tabular Index (`tony-patterson-sportsgrounds`, `cunninghams-foodhall`)
- **Geometry:** Full-bleed dusk/moody architectural or craft photograph (or 50/50 oxblood split-horizon where left half is solid deep brand colour and right half is a glowing hero plate flush to the right edge), bottom-left crisp headline, dropping immediately into a dark hairline-divided **numbered index strip** (`01 / 06 FIFA QUALIFIED` or `01 Butchery Counter · 02 Hot Deli · 03 Steak House · 04 Catering`).
- **Best for:** Multi-pillar foodhalls, civil engineering, distilleries, estate venues.

### A8. Centered Monograph with Quiet Perimeter Index (`shelbourne-bakery/v1`, `killowen-distillery`)
- **Geometry:** Deep atmospheric or gallery-paper ground; centered compact focal plate above a large two-tone serif headline (`Baked to last` in `#111` / `a lifetime.` in `#8b8b84`), single pill CTA, and optional crisp subtle chapter index along one clean margin (never overflowing horizontally).
- **Best for:** Historic 100+ year family institutions, distilleries, fine artists, literary/cultural hubs.

---

## 4. Seven Below-the-Fold Editorial Pacing Recipes

Stop defaulting to `Hero → 3-Column Card Grid → 2-Column About → Boxed Form → Dark Footer`. Mix 3–4 of these band patterns per concept:

1. **Hairline Numbered Division Ledger** — Full-width horizontal rows (`border-top: 1px solid`) with `01` index, bold/serif title, concise middle summary, and subtle `→` action right (`cunninghams`, `tony-patterson`).
2. **Exposed Specimen Crosshair Grid** — Multi-column un-shadowed cells separated by `1px` vertical & horizontal rules on a quiet tinted ground (`#e6e7df`), showcasing products/trees/cuts with clean prices below (`papervale-trees`).
3. **Overlapping Split-Photo Seam Card** — Two complementary photographs offset diagonally (upper-left + lower-right) with a clean solid-paper editorial callout card overlapping the center seam (`papervale-trees`).
4. **Oversized Tabular Stat Monoliths** — Huge `72px–96px` regular-weight `tabular-nums` verified figures (`60,000 m²`, `120,000 m²`, `290`) set inside bare `1px` grid cells with zero decorative icons (`tony-patterson`, `oh-yeah`).
5. **Cropped Kinetic Section Word-Band** — Full-bleed tight uppercase display divider (`ROOF TOP TERRACE`, `SEASONAL SPECIALTY`) clipped cleanly inside `overflow: hidden` between photographic and interactive bands (`the-oliver`, `drop-hopper`).
6. **Sticky Left-Rail Filter + Right-Column Spec Rows** — Sticky category index on the left (`220px–260px`), hairline-separated pricing/service rows on the right with status pills (`Self-Booking` vs. `GP Referral Required`) and live selection summary (`mourne-scan-clinic/v3`).
7. **Surface-Inversion Footer + Monumental Wordmark** — Flip dark → light (or light → deep brand colour) for the final contact band, closing with an oversized edge-to-edge brand wordmark (`The Oliver`, `DROP HOPPER`, `TONY PATTERSON`) rather than a cramped 4-column grey footer.

---

## 5. Five-Step Live-Site Reimagining & Refinement Playbook

Distilled from our 8 live-site multimodal remasters (`shelbourne-bakery`, `connor-maguire-art`, `killowen-distillery`, `bradfor-rostrevor`, `whytes-of-crossgar`, `gary-patterson-architects`, `oh-yeah-music-centre`, `ashwood-vets-saintfield`):

1. **Choose the right intervention tier before designing:**
   - **Quiet Remaster** (strong existing brand: e.g., `killowen-distillery`, `oh-yeah-music-centre`, `ashwood-vets`): preserve their real colour DNA, emblem geometry, and signature voice; focus on layout elevation, clarity, and interactive conversion.
   - **Architectural Elevation** (dated heritage/industrial site: e.g., `bradfor-rostrevor`, `whytes-of-crossgar`, `shelbourne-bakery`): rescue 1–2 genuine heritage anchors (a crest, plum/teal hue, century-old trading date, accreditation badges) and discard the entire legacy layout structure.
   - **Pure Brand Invention** (no website or dead social-only presence: e.g., `kent-amusements`): invent a joyful, unmistakably local chromatic and typographic identity grounded purely in verified geography and trade culture.
2. **Harvest real identity anchors first:** Inspect the live site for actual colour palettes (`Whytes` aubergine/sage, `Oh Yeah` black/crimson, `Ashwood` blush/slate, `Shelbourne` heritage teal), real emblems/monograms, real artwork motifs (`Connor Maguire`), and real institutional marks (`ARB`, `RSUA`, `RIBA`, `UKISG`, `CAA Part 21G`).
3. **Ruthlessly strip legacy platform clutter:** Never carry over empty WooCommerce `0` cart icons, WordPress search bars, member login buttons, broken AdSense snippets, `Lorem ipsum`, or bloated 9-link dropdown trees.
4. **Repair inherited contrast & hierarchy traps (The Gary Patterson Rule):** Legacy sites frequently place dark serif text directly over un-scrimmed bright roofs or busy photos. Keep the brand's restraint and photography subject, **never** its contrast failure — either move the headline into clean sky/negative space, split the hero, or add a calibrated surface backing.
5. **Turn mundane verified facts into hero architecture:** Instead of burying opening hours, capacities, seasons, or accreditations in paragraph four, elevate them into structural typography — e.g., `SEASON: Nov–Mar Bare root` in the hero margin (`papervale-trees`), a 4-column Restaurant/Bar/Terrace/Phone ledger right under the hero (`the-oliver`), or `SUBSTRATE / COMPLIANCE` engineering tags top-left (`bradfor`).
