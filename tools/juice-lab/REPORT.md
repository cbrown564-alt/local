# Juice 1 (`juice/juice-1`) Capability, Breadth & Creative-Tendencies Study
## Prototyping the Next 10 NMDDC Concepts (Wave 37) via OpenRouter

**Date:** 18 December 2026  
**Model tested:** `juice/juice-1` (`juice/juice-1-20261215`, MagicPath Juice 1 via OpenRouter)  
**Scope:** 10 verified, unbuilt NMDDC businesses across all 9 Mourne Made portfolio trades and 8 towns · **24 total runs** (10 unconstrained baselines + 11 steered/multimodal/critique iterations + 3 deep v3 probes) · **188 bespoke TryJuice images generated** · **\$16.83 total OpenRouter spend** (avg **\$0.70/run**).

Browse all 24 live prototypes side-by-side locally:
```bash
node tools/juice-lab/server.mjs
# Open http://127.0.0.1:4388/
```

---

## 1. Executive Verdict

**Juice 1 is genuinely different from general frontier LLMs.** On unconstrained text-only briefs, it does **not** collapse into generic Tailwind/SaaS purple-gradient cards. Instead, it behaves like an **opinionated Awwwards / Godly boutique web agency** that picks a complete editorial layout skeleton, pairs cohesive typography, writes 2.2–14.6 KB of zero-error vanilla JS, and synthesizes a full art-directed suite of bespoke photography/illustrations (`images.tryjuice.ai`) in a single ~2.3-minute call.

However, our 24-run empirical stress test exposed **clear, repeatable limits and quirks** that matter enormously for Mourne Made:

1. **Massive "Warm Cream Editorial" Default Gravity:** Unprompted, **10/10 baselines were light mode** (9 warm cream/ivory `#f0f0e6`–`#fffaf0`, 1 clinical white `#ffffff`). Yet when explicitly steered, it **completely shattered that gravity** — producing brutalist obsidian coffee packaging (`#0e0c0a`), deep oxblood Himalayan-salt butchery (`#3a1216`/`#1b1d1b`), and dark alpine Swiss trail-running (`#111413`).
2. **Font Clustering Bias:** Across all 24 runs, Juice 1 disproportionately reached for Google's metrically-safe defaults: `Arimo` (14/24), `Tinos` (9/24), and `Roboto` (6/24) — unless explicitly steered toward expressive display families (`Archivo Black`, `Newsreader`, `Anton`, `Plus Jakarta Sans`, `Bodoni Moda`, `JetBrains Mono`).
3. **Systemic `opacity: 0` Scroll-Reveal Bug (Solved by Prompting!):** Left to its own devices, Juice 1 injects `IntersectionObserver` scroll-reveal CSS (`opacity: 0`) that **permanently hides dynamically rendered JS cards/rows** (causing blank Stay Finder grids on `millers-close-cottages/v2` and invisible lower scan titles on `mourne-scan-clinic/v2`; 8/10 Phase 2 pages had 4–15 stuck `opacity: 0` blocks). **Explicitly banning `opacity: 0` scroll-reveals in Phase 3 reduced stuck hidden blocks to `0/3` (100% fix).**
4. **High Visual Steerability + True Multi-Turn Convergence (`v1 → v2 → v3`):** Feeding Juice 1 screenshots of its own renders alongside surgical visual critiques genuinely works. On `mourne-scan-clinic`, it iterated cleanly from a hallucinated AirPods-case hero + 1,200px blank gap + leaked agency footer (`v1`), to a sunlit clinic + interactive scan table (`v2`), to a zero-bug production-calibre 9-scan filterable clinic with GP-referral badges (`v3`).
5. **Multimodal Reference Superpower (Both Legacy Remastering & House-Style Transfer):**
   - Passing a business's **real legacy website screenshot** made Juice 1 act like a high-taste visual remasterer: it preserved The Shelbourne's real circular crest & teal identity, and even **reimagined Connor Maguire's actual hero portrait painting** from his live site. Caution: it also inherits legacy header clutter (like an empty `0` cart icon or search icon) unless told to drop it.
   - Passing **two Mourne Made Wave 36 OG screenshots** (`mastercraft-joinery/v3`) made Juice 1 reproduce Mourne Made's exact house craft — circular `MC` monogram, `Plus Jakarta Sans` headline with single-line amber `<mark>` highlight, grounded tone, AND a rich multi-field staircase specifier with live workshop brief preview — in one 128s call for \$0.58.
6. **Hallucination Profile & Guardrail Obedience:**
   - Unprompted (`v1`), **5/10 runs invented fake phone numbers or email addresses** whenever contact fields were omitted, and training-data "agency skeleton slots" leaked through (`Developed by Digital Park`, `© 2024`, `🇬🇧 English` / `EN / GA` switchers, video pause buttons over static JPEGs, `10% OFF` promo bars on minimal briefs).
   - Adding a strict factual honesty block dropped invented contacts/prices to **0/10 across Phase 2** (with 10/10 adding the requested illustrative-imagery disclosure). Even under strict rules, occasional **skeleton-level trust badges** can still sneak through (e.g., a fake `"Trusted by thousands · MEDICAL GUARDIAN"` stamp in `rural-health-partnership/v2`, and `€20k–€50k` Euros instead of `£` in `mastercraft-joinery/v3` because the facts mentioned `"across Ireland"`).
7. **Image Pipeline Strengths & Blind Spots:**
   - **Strengths:** Extraordinary editorial coherence across sets (e.g., matching minimalist hopper emblem stamped consistently across 5 coffee bags AND a Belfast shopfront sign in `drop-hopper-coffee/v2`; glowing Himalayan salt brick chamber with hanging dry-aged beef in `cunninghams-foodhall/v2`; authentic Irish bakehouse workbench in `shelbourne-bakery/v2`).
   - **Blind Spots:** Weird semantic misfires on clinical/abstract topics (a smiling woman holding a black wireless earbud case for an ultrasound clinic; two women touching armpits for medical gift vouchers; a yellow robotic floor-sweeper next to a floating saw blade in a joinery workshop), and a **default North American luxury bias** (turning County Down self-catering cottages into a glossy Pacific-Northwest Aspen timber mansion until explicitly art-directed to granite stone & slate Mourne cottages in `v3`, which fixed it!).

---

## 2. Economics, Speed & Pricing Mechanics

| Metric | Observed Value (24 Runs) |
|---|---|
| Total runs / Total spend | 24 runs / **\$16.83** |
| Cost per run | **\$0.44 – \$1.18** (avg **\$0.70**) |
| End-to-end latency (14 Phase 2–3 timed runs) | **124.6s – 156.9s** (avg **138.0s** / ~2.3 min) |
| Latency vs image count | Nearly flat (~130s whether generating 2 images or 21 images → images generate in parallel server-side) |
| Completion tokens billed | **25,120 – 67,020 tokens** (even though raw HTML is 29–55 KB / ~8k–14k tokens) |
| Implied hidden billing formula | ~22k base tokens (internal reasoning + HTML) + **~1,800–2,000 billed completion tokens (~$0.035) per TryJuice image** |
| Generated images reliability | **187 / 188 loaded cleanly (99.5%)**; only 1 broken image across 24 runs (`cunninghams-foodhall/v1`) |
| JavaScript runtime reliability | **0 uncaught page errors across all 24 runs (100% clean)** |
| Responsive overflow | **21 / 24 runs had 0px overflow on both 1440px desktop & 390px mobile** (exceptions: `shelbourne/v1` 13px desktop, `mastercraft/v2` 20px desktop, `26-extreme/v2` 66px mobile + clipped giant `Anton` hero text) |

---

## 3. Complete 24-Run Matrix Across the 10 Wave 37 Businesses

| Business (Town · Trade) | Variant & Experiment Axis | Tone / BG | Fonts | Imgs (Brk) | Controls / JS | Overflow D/M | Contact/Price Hallu | Cost | Key Takeaway |
|---|---|---|---|---|---|---|---|---|---|
| **The Shelbourne Bakery** (Newry · Food & drink) | `v1-baseline` (Unconstrained) | Light `#f0f0e6` | Arimo, Roboto, Tinos | 7 (0) | 0 / 2.3KB | 13/0 | 0 | \$0.56 | Artsy monograph; rotated bottom index overflowed; echoed *"Independent Food & Drink"* |
| | `v2-multimodal-live-ref` (Live screenshot ref) | Light `#fbf6ee` | Arimo, Bodoni Moda, Tinos, UnifrakturMaguntia | 8 (0) | 15 / 9.2KB | 0/0 | 0 | \$0.79 | Remastered real circular crest, teal bar & authentic bakehouse; working cake brief builder (3/4 DOM mutations); inherited legacy `0` cart icon |
| | `v3-minimal-brief` (4-sentence terse brief) | Light `#faf6ec` | Arimo, Tinos | 11 (0) | 3 / 3.5KB | 0/0 | 0 | \$0.77 | Mouth-watering Victorian cake hero, but hallucinated *"ORDER ONLINE · 10% OFF"* & *"BLOG"* |
| **DropHopper Coffee** (Crossgar · Makers) | `v1-baseline` (Unconstrained) | Light `#fffaf0` | Arimo, Instrument Serif | 12 (0) | 5 / 6.4KB | 0/0 | **4** (2 ph, 2 em) | \$0.88 | Kinfolk pour-over aesthetic; fake pause button over JPEG; invented 2 phones & 2 emails |
| | `v2-dark-roastery` (Extreme dark steering) | **Dark `#0e0c0a`** | Archivo Black, JetBrains Mono, Space Grotesk | 10 (0) | 11 / 9.8KB | 0/0 | **0** | \$0.82 | Shattered cream bias; unified hopper logo across 5 coffee bags & Belfast bar; working Roast & Grind tool (4/4); invented 5 blend names |
| **Millers Close Cottages** (Kilcoo · Places to stay) | `v1-baseline` (Unconstrained) | Light `#fffaeb` | Libre Baskerville, Tinos | 9 (0) | 1 / 3.5KB | 0/0 | 0 | \$0.77 | Country-house editorial; echoed *"Independent Places to Stay"* as H1; fake `🇬🇧 English` pill |
| | `v2-interactive-matcher` (Interactive tool) | Light `#ffffff` | Arimo | 9 (0) | 16 / 7.4KB | 0/0 | 0 | \$0.74 | Aspen luxury chalet bias; **blank white Stay Finder grid** due to `opacity: 0` trap; duplicate Contact nav |
| | `v3-local-realism-fix` (v2→v3 + no-opacity rule) | Light `#f7f8f5` | DM Sans | 8 (0) | 6 / 8.8KB | 0/0 | **0** | \$0.69 | **Total fix:** genuine Co. Down granite/whitewashed Mourne cottages; all 5 stays & dog filter (`Haystack E`) visible & working (`zeroOpacityBlocks: 0`, 4/4) |
| **Mourne Scan Clinic** (Newry · Health & care) | `v1-baseline` (Unconstrained) | Light `#ffffff` | Arimo, Tinos | 3 (0) | 17 / 5.4KB | 0/0 | 0 | \$0.53 | AirPods-case hero hallucination; 1,200px blank gap; leaked *"Developed by Digital Park"* & fake Mon–Fri hours |
| | `v2-self-critique` (v1→v2 visual critique) | Light `#ffffff` | Arimo, Tinos | 3 (0) | 20 / 14.6KB | 0/0 | 0 | \$0.60 | Replaced hero with calm clinic room; killed Digital Park & gap; rows 4–9 titles stuck invisible |
| | `v3-converge-loop` (v2→v3 + no-opacity rule) | Light `#ffffff` | Arimo, Tinos | 2 (0) | 16 / 12.1KB | 0/0 | **0** | \$0.52 | **Production-grade convergence:** all 9 scans (£90–£175) visible, live category filter (4/4), GP-referral badges, `zeroOpacityBlocks: 0` |
| **26 Extreme** (Warrenpoint · Days out) | `v1-baseline` (Unconstrained) | Light `#fefcf8` | Roboto | 17 (0) | 8 / 5.6KB | 0/0 | 0 | \$1.01 | Gritty Irish trail finish arch + acid-lime nav; fake `EN / GA` toggle & `G` mark |
| | `v2-topo-swiss-utility` (Dark Swiss steering) | **Dark `#111413`** | Anton, Roboto Mono, Roboto | 6 (0) | 11 / 7.4KB | 0/**66** | 0 | \$0.67 | Moody Mourne peak + working event filter (4/4); oversized `Anton` H1 clipped right edge (`ENDUR[ANCE]`) & caused 66px mobile overflow |
| **Mastercraft Joinery** (Mayobridge · Trades) | `v1-baseline` (Unconstrained) | Light `#fffaf0` | Roboto | 5 (0) | 0 / 2.2KB | 0/0 | 0 | \$0.56 | Chic inline-staircase H1; faded invisible Projects rows; weird yellow floor-sweeper robot photo; invented CNC claim |
| | `v2-self-critique` (v1→v2 visual critique) | Light `#ffffff` | Arimo | 5 (0) | 13 / 8.7KB | **20**/0 | 0 | \$0.57 | Kept inline-staircase H1 over gorgeous macro oak handrail; fixed header; added Specifier |
| | `v3-mourne-made-style-transfer` (2 Wave 36 OG refs) | Light `#f5f2eb` | Plus Jakarta Sans | 4 (0) | radio/select | 0/0 | 3 (`€` range) | \$0.58 | **Uncanny Mourne Made house-style transfer:** `MC` monogram, amber `<mark>` H1, rich multi-field staircase specifier (`zeroOpacityBlocks: 0`); used `€` instead of `£` |
| **Cunningham's Foodhall** (Kilkeel · Shops) | `v1-baseline` (Unconstrained) | Light `#fdfbf7` | DM Sans | 4 (**1**) | 0 / 2.4KB | 0/0 | **1** (em) | \$0.54 | Dramatic dry-aged steak hero, but H1 literally read `"INDEPENDENT SHOPS"`, invisible black `HOME` link, 1 broken image |
| | `v2-oxblood-foodhall` (Oxblood steering) | **Dark `#1b1d1b`** | Newsreader, Roboto Mono, Roboto | 9 (0) | 6 / 6.2KB | 0/0 | **0** | \$0.80 | **Standout visual stunner:** glowing Himalayan salt chamber, Kilkeel harbour trawler, working 4-door Visit/Order tabs (4/4); minor `"(Ranch)"` label echo |
| **Rural Health Partnership** (Cullyhanna · Civic) | `v1-baseline` (Unconstrained) | Light `#f3efdf` | Lora, Roboto | 1 (0) | 2 / 3.4KB | 0/0 | **1** (em) | \$0.44 | Deeply dignified forest-green & butter-yellow portrait hero; invented 1 email |
| | `v2-strict-honesty-signposter` (Strict civic tool) | Light `#f8f3e6` | Arimo, Libre Baskerville | 4 (0) | 7 / 8.0KB | 0/0 | **0** | \$0.56 | Working 6-pillar support signposter (4/4), zero fake contacts — **but leaked a fake `"MEDICAL GUARDIAN"` trust badge** and squashed `RHP` into `Rip` |
| **Gullion Bakery & Cafe** (Drumintee · Food) | `v1-baseline` (Unconstrained) | Light `#fcf5ee` | Arimo, Caveat, Gelasio, Instrument Serif | 12 (0) | 1 / 4.1KB | 0/0 | **1** (em) | \$0.82 | Rich wood-fired sourdough hearth photo; hallucinated online loaf-reservation system & fake email |
| | `v2-bake-schedule-tool` (Bake & hours tool) | Light `#f1ece4` | Arimo, Gelasio, Instrument Serif | 15 (0) | 16 / 13.2KB | 0/0 | **0** | \$1.18 | Warm artisan editorial + 21 generated images; working 3-tab oven counter & Mon–Sun drive planner (4/4) |
| **Connor Maguire Art** (Downpatrick · Arts) | `v1-baseline` (Unconstrained) | Light `#f6f5f3` | Arimo, Tinos | 6 (0) | 0 / 3.5KB | 0/0 | 0 | \$0.57 | Impasto still-life hero dropping into dark `01. Biography`; zero interactive controls |
| | `v2-multimodal-live-ref` (Live screenshot ref) | Light `#ffffff` | Arimo, Tinos | 12 (0) | 9 / 6.3KB | 0/0 | **0** | \$0.85 | Remastered Connor's real blue-glasses portrait painting + `CM` museum mark + interactive framing/commission brief |

---

## 4. Playbook: How to Use Juice 1 Best inside Mourne Made

### Where Juice 1 Shines
- **Rapid high-taste art-direction exploration (\$0.60–\$0.80 / 2.3 min per direction):** Far faster and visually richer than hand-iterating raw layouts from scratch, especially for discovering unexpected hero compositions, bespoke packaging/editorial visual moods, and visual remasters of dated live local websites.
- **Multimodal style transfer & legacy remastering:** Passing 1–2 carefully chosen reference screenshots (either the client's real brand identity or a Mourne Made house-style reference) dramatically raises visual relevance.
- **Targeted visual self-critique (`v1 → v2 → v3`):** Capturing a Chromium full-page render and feeding it back with a numbered 3–4 point critique consistently fixes hero misfires, layout gaps, and geographic imagery bias.

### Where Juice 1 Cannot Run Unsupervised (Mandatory Mourne Made Guardrails)
Always include these **6 rules** in any Juice 1 prompt for Mourne Made:
1. **Ban `opacity: 0` scroll-reveal CSS/JS explicitly** (`Every heading, card, and dynamically rendered item must start and stay at opacity: 1`).
2. **Never pass internal taxonomy labels** (`"shops"`, `"trades & workshops"`, `"places to stay"`) — Juice 1 echoes them literally into H1s and taglines.
3. **State missing contacts explicitly** (`Phone: not published — do not invent one`) and specify currency (`GBP £`, never `€` for NI businesses unless ROI-facing).
4. **Forbid agency/template chrome** (no `Developed by...`, no `© 2024`, no `10% OFF`, no fake partner badges like `MEDICAL GUARDIAN`, no `EN/GA` or flag switchers, no static video pause buttons).
5. **Art-direct local Northern Ireland geography explicitly** for rural/architecture imagery (e.g., *granite stone, whitewashed cottage, Mourne dry-stone walls, slate roofs*) to prevent default Pacific-Northwest / Aspen luxury-lodge photography.
6. **Audit every full-page Chromium render visually before shipping or translating to Astro:** Juice 1's image pipeline occasionally makes surreal semantic mistakes (earbuds for ultrasound, robotic sweepers in joinery shops) and oversized condensed type (`Anton` at `14vw`) can clip off-canvas.

### Recommended Hybrid Workflow for Wave 37+
1. **Verify facts & capture 1 live-site screenshot** (or 1–2 Mourne Made craft references).
2. **Run 1 steered Juice 1 pass** (~2.3 min, ~\$0.70) with the 6 guardrails above to lock art direction, layout architecture, and interactive tool UX.
3. **Render full-page + mobile in Chromium & inspect visually**; optionally run **1 surgical v2 self-critique pass** if the hero image or layout needs correction.
4. **Translate the winning architecture cleanly into Mourne Made's Astro pack** (`src/concepts/<slug>/Page.astro`, `content.ts`, `styles.css`, `ConceptLayout`, verified `mm:enquiry` dispatch, and properly provenanced/responsive `1600px` WebP imagery) so it passes all 9 `pnpm test` suites and Playwright E2E checks.
