# AGENTS.md

## Cursor Cloud specific instructions

Mourne Made is a single static [Astro](https://astro.build/) site (no backend, no database). The whole product is the site itself; there is no separate service to run.

### Services

There is one service: the Astro site. Standard commands live in `package.json`:
- Dev server: `pnpm dev` (serves `http://localhost:4321/`; pass `--host` to expose on the network). This is the command to use for development.
- Lint/typecheck + build: `pnpm build` runs `astro check && astro build`.
- CI and local check: `pnpm test` runs `pnpm build`, then ten verification suites via `tools/test/run-verification.mjs` — business designs and routes (`test:designs`), request handler (`test:request`), concept guest-voice (`test:guest-voice`), concept craft (`test:craft`), rendered concept headers and mobile bars (`test:headers`, needs Chrome), public deploy boundary & asset references (`test:public-boundary`), forward & reverse image provenance (`test:provenance`), Open Graph cards (`test:og`), publication reviews (`test:reviews`), and prose counts (`test:prose-counts`). Every suite runs even when an earlier one fails, so the report is the whole picture rather than the first casualty. `SKIP_BUILD=1 pnpm test` reuses the existing `dist/` for the inner loop, and is not a full verification. Run `pnpm test:public-assets` separately for the full unreferenced-orphan scan.
- Preview the production build: `pnpm preview` (needed by the capture scripts).

Key routes are documented in `README.md`. The core user flow is the request form at `/request/`. It posts to `/api/request`. `api/request.ts` owns shared validation, attribution and email formatting; `deploy/cloudflare-worker.ts` adapts it to Workers and owns the persistent address counter. The Vercel-compatible default handler remains for rollback during migration. See README.md for the current hosting commands and promotion status. Cloudflare production uses the restricted native Email Service binding and a rate-limit salt. The Vercel recovery transport needs `GMAIL_USER` and `GMAIL_APP_PASSWORD`; without delivery credentials, the endpoint validates but cannot deliver; `pnpm test:request` exercises input handling without sending anything. `pnpm test:cloudflare` runs the Worker and SQLite counter tests in the Workers runtime. `pnpm build:cloudflare` packages a delivery-disabled, noindex preview; production needs an explicit mode.

### Concept guest voice

Guest-visible concept copy must speak as the business. Do not narrate the website, the concept, the prototype, the elevation method, or studio process in headings, body, notices, captions, alts, aria-labels, or footers.

Trust is not research chrome. Guest attribution stays light (who spoke + a reasonable month/year or era). Studio read stamps, relative "shown as N months ago" dates, "their words, not ours", and dual-name findings phrased as research notes belong in `research/`, code comments, banners, and case-study Sources & limits — not on the guest page. See the three-layer honesty split in [`docs/the-elevation-method.md`](docs/the-elevation-method.md).

Studio / meta voice belongs only in:
- `ConceptLayout` banner text and `bannerNote` props
- `research/`
- code comments
- transformation case-study Sources & limits

`pnpm test` runs `tools/check/check-concept-guest-voice.mjs` against `src/concepts/` (excluding `_shell/`). Keep that denylist honest when new failure phrases appear.

### Concept craft & visual standards

Apply visual craft principles without reusing one template across concepts. See [`docs/concept-craft-standards.md`](docs/concept-craft-standards.md), [`docs/design-archetype-library.md`](docs/design-archetype-library.md), `.cursor/rules/concept-craft.mdc`, and `.agents/skills/concept-wave/SKILL.md`:
- Rotate across ≥ 4 header anatomies per 10-site wave (cap the classic 3-slot `Brand | Nav | Phone+CTA` bar to ≤ 3), vary hero compositions and below-the-fold rhythms, prefer `1px` hairlines and tonal surface inversions over drop-shadowed cards, cap solid `<mark>` highlights to ≤ 3 per wave, and never hide dynamic content behind `opacity: 0` scroll-reveal traps.
- Add visual preview nav dropdowns selectively only where a business has multiple distinct families or locations to browse.
- Defeat the `concept-shell.css` header flex-shrink trap (`display: block` on `<header>` wrappers), never override a `*-wrap` rail with `width: 100%`, declare `font-family` explicitly on hero `<h1>` (and load the `ital` font axis when using `<em>`), add `:focus-visible` rules whenever hiding `<input>` with `opacity: 0`, and dispatch `mm:enquiry` on `window`.
- `src/concepts/_shell/visitor-tools.css` (`body.vt`) and `620×620` sliced contact sheets are retired (frozen to grandfathered Wave 17–18 concepts). New concepts must keep Waves 17–18's crisp above-the-fold hero art direction, replayable Overture enrichment, and Playwright E2E journey tests while restoring bespoke multi-section depth (`>= 3` `<section>` bands) and high-resolution multi-image budgets (`>= 2` distinct scenes, hero `>= 1000px` wide) — enforced by `pnpm test:craft`.
- `pnpm test:headers` measures every built concept's header from 320 to 1440px and fails on overlaps, wrapped links or phone numbers, cut-off names, and hidden or unreadable mobile bars. `tools/check/header-baseline.json` lists the faults that predate it: only shrink it (`--prune`), never add a new page's faults to get past the check. Never write a `mm-mobile-dock` by hand, and set `--cp-*` tokens on `body.concept-page.<page>`.
- Run `pnpm test:craft` (wired into `pnpm test`) and `pnpm audit:renders <slug>` (headless Chromium overflow, rail skew, and `<mark>` collision audit) before pushing; recapture stale `public/media/og/<slug>.jpg` cards whenever hero layout or typography changes.

### Non-obvious notes

- Directory layout: see [`docs/REPO_MAP.md`](docs/REPO_MAP.md). Edit `public/`, never `dist/`. Concept work lives under `src/concepts/<slug>/`, `public/media/concepts/<slug>/`, and `research/concepts/<slug>/`. Archived packs live in `archive/concepts/<slug>/`, outside the build; see `archive/README.md` before restoring one.
- Current priority is the demand workstream in [`research/demand/`](research/demand/README.md), not new concepts. The portfolio was cut to ten businesses on 27 September 2026 ([`research/portfolio-review/`](research/portfolio-review/portfolio-review-2026-09-27.md)).
- For every new prospect batch, check [business identities and existing designs](docs/REPO_MAP.md#business-identities-and-designs) with `pnpm check:businesses <prospects.json>` and record decisions for matches. Then run [early Overture enrichment](research/demand/overture-enrichment.md) after capturing business identities and known contacts, before manual contact hunting or final shortlist scoring. Use the arbitrary-batch preparer, a pinned regional extract and explicit contact approvals; record unavailable/no-match outcomes and continue manual research. Matching a place is not contact verification, trading evidence or permission to send outreach.
- The portfolio wall at `/portfolio/` must list every route under `src/pages/concepts/`; the build throws otherwise. After adding, removing or visibly restyling a concept, run `pnpm exec astro build` then `pnpm portfolio --tiles [<slug>]`, and complete the new entry's `place`, `trade` and `line` in `src/site/data/portfolio.json` by hand. A new `place` also needs a region in `src/pages/portfolio.astro`. The page is public (header and homepage links, sitemap) by the owner's decision of 11 December 2026; the concept routes it opens stay `noindex`, and its header must keep saying that each site is an independent concept and not the business's own website.
- Capture tools live in `tools/capture/` and need `puppeteer-core` + system Chrome/Chromium plus a running `pnpm preview` server. `ffmpeg-static` is bundled for media capture.
- `tools/pipeline/normalize-businesses.mjs` regenerates `src/site/data/businesses.json` from `research/pipeline/verifications.json`; re-run it after editing verification data.
- Generated media — video, imagery **and synthetic speech** — needs an entry in `research/image-provenance.md` before it is committed, whether it ships or serves an internal prototype only. Guest-facing generated media also needs a disclosure in the visible layer, not only in an `alt` or `aria-label`.
- Canvas and WebGL effects live in `src/site/scripts/`. Every one of them is decorative and `aria-hidden`: the meaning belongs in the DOM beneath, and each needs a designed settled frame under `prefers-reduced-motion` rather than being switched off. Planned work: [`docs/sensory-system-plan.md`](docs/sensory-system-plan.md).
