# Repository map

Where things live after the A→D restructure (31 July 2026).

## Three rules

1. **Edit `public/`, never `dist/`.** `dist/` is rebuildable output from `pnpm build`. Static files you care about live under `public/` and are copied into `dist/` on build.
2. **Keep concept code, deployed assets and research separate:** `src/concepts/<slug>/`, `public/media/concepts/<slug>/`, `research/concepts/<slug>/`. Retired binary assets belong under `media/held/concepts/<slug>/`, outside the deployment.
3. **Scratch is disposable.** Anything under `.scratch/` can be deleted; capture/print tools recreate what they need.

## Top level

| Path | Role |
|---|---|
| `src/pages/` | Thin URL map (Astro file routes). Concept routes re-export pack pages. |
| `src/site/` | Mourne Made product UI: shared components, layouts, styles, data. |
| `src/concepts/` | Concept packs (`_shell/` + one folder per slug). |
| `src/prototypes/` | Internal explorations (chamber shells, etc.). |
| `archive/concepts/<slug>/` | Archived concept packs (code, routes, pin, cut records). Outside the build and `astro check`. See `archive/README.md`. |
| `src/workbench/` | Dev-only routes injected by `astro.config.mjs`. |
| `media/held/` | Local, gitignored copies of retired deployment assets; tracked `MANIFEST.md` records paths and checksums. |
| `public/` | **Deploy boundary** — only static assets that may ship. |
| `public/media/concepts/<slug>/` | Comparison stills, concept imagery, videos for that slug. |
| `public/media/place/` | CC place photographs + `ATTRIBUTION.md`. |
| `public/media/portfolio/` | One 640×360 tile per concept route for the `/portfolio/` wall. Derived captures: regenerate with `pnpm portfolio --tiles`, never edit by hand. |
| `src/site/data/portfolio.json` | The wall's record: name, town, place, trade, one-line description and build date per concept route. Curated by hand; `pnpm portfolio` only adds and removes entries. |
| `public/brand/` | Studio and concept marks. |
| `src/site/scripts/` | Client modules for canvas/WebGL effects (`lit-town-hero.ts`, `showcase-demos.ts`). |
| `public/media/prototypes/<name>/` | Assets used only by an internal prototype route. Generated audio and video here still need a `research/image-provenance.md` entry. |
| `research/publication.json` | Central five-check publication gate. |
| `research/image-provenance.md` | How each concept image was made / whether it ships. |
| `research/pipeline/` | `verifications.json`, discovery summaries, landscape PDF. |
| `research/concepts/<slug>/` | Briefs, triage, pitches; `evidence/` is gitignored. |
| `research/portfolio-review/` | Whole-portfolio reviews: the 27 September 2026 review and its per-concept verdicts. |
| `research/demand/` | The demand workstream: control doc, interview guide, one dossier per kept business. |
| `research/audits/` | Internal design audits (screenshots gitignored). |
| `docs/` | DESIGN, MEDIA_CAPTURE, CONCEPT_DESIGN_REVIEW, REVIEW, ADRs (0006 is current civic-map decision), archive. Software-factory research: `docs/software-factory-proposals.md`. Living decision index: `docs/decision-register.md`. |
| `tools/` | Capture, media, check, test, print, pipeline scripts. |
| `.scratch/` | Probes, print PDFs, journey renders — not committed. |
| `api/` | Shared request validation/email handler and Vercel fallback. |
| `deploy/` | Cloudflare Worker and persistent request counter. |
| `deploy-tests/` | Workers-runtime verification. |

## Root control-plane docs (stay at root)

`README.md`, `AGENTS.md`, `PRODUCT.md`, `PLAN.md`, `PROSPECTS.md`

## Business identities and designs

A portfolio slug identifies one business across the gallery, portfolio, CRM Records and Studio collections. Keep that ID stable when changing the design. The gallery and outreach URLs can render the same source. Count that as one design.

- [Designs](../src/site/data/designs.js) owns named alternatives, older source names and exceptional outreach routes. Ordinary businesses inherit one gallery design. The first public design opens from the gallery. The portfolio wall always opens the corresponding `/concepts/` route.
- [Inventory](../tools/lib/design-inventory.mjs) joins the portfolio to the outreach routes and supplies CRM Records. The first outreach route remains the demonstration link. Preserve earlier routes for visit and correspondence attribution. CRM data never supplies public content.
- Run `pnpm dev` and open [Compare designs](http://localhost:4321/workbench/designs/) to review alternatives at desktop and phone widths. Use the business links to share a comparison locally. Only gallery and featured entries may be linked from the public collection. Unlisted links are accessible to anyone with the URL. Studies are development only.
- Before a new wave, [check for existing businesses](../research/demand/overture-enrichment.md). After changing routes, run `pnpm test`. Refresh affected tiles, share cards and private Studio players. The [CRM README](../apps/crm/README.md) covers the separate private build.

On 15 December 2026 the four-page hotel design replaced Wave 21 to keep one source for rooms, dining and booking. Front Door replaced the shorter Montalto page because it covers the same visit and offers five onward journeys. Atlas leads Newry with the foot finder and detailed patient pages. The original Newry pitch retains its address. Scopers and NearyNógs lead with the films already on the homepage and offer their earlier sites from the same cards.

## Media URLs

Shipped assets are served as:

- `/media/concepts/<slug>/<file>`
- `/media/place/<file>`
- `/brand/<file>`

`ResponsiveImage` derives `/media/.../<stem>-640.webp` and `-1265.webp` beside the JPEG master. Regenerate with `pnpm optimize:media`.

## What not to do

- Do not put internal HTML, markdown, JSON datasets, or audits under `public/`.
- Do not commit `research/concepts/*/evidence/` (private masters).
- Do not hand-edit `dist/`.
