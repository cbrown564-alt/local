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
