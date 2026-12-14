# Mourne Made

A working Astro site for a Dundrum-based local digital studio serving Newry, Mourne and Down. The first complete loop lets a visitor browse a concept transformation, compare the before and after opening screens, reveal the design reasoning, and submit a no-obligation before-and-after request.

## Run locally

```powershell
pnpm install
pnpm dev
```

Production check:

```powershell
pnpm build
```

CI and local verification (build, then every suite — the request handler, the
printed-QR attribution chain, the orphan-media scan, the rebuild-canvas guard
and the nine per-page pins). A failing suite does not stop the rest, so one run
reports the whole picture:

```powershell
pnpm test
```

The build starts by checking prose public-count claims against
`publicTransformationSlugs`, then every slug in the public transformation list
against `research/publication.json`. Run the focused publication
check with:

```powershell
pnpm test:reviews
```

Assemble a working publication packet for one concept. The packet gathers the
canonical business evidence, publication review, transformation records,
provenance and media checks; it does not add the concept to the public list:

```powershell
pnpm publication:pack hugh-mccanns
pnpm publication:pack hugh-mccanns --check
```

Packets are written to `research/concepts/<slug>/publication-packet.md`.

Regenerate responsive image and video derivatives after changing a capture:

```powershell
pnpm optimize:media
```

## Main routes

- `/` — product-stage landing page (hero before/after with the load sweep, transformation rail, town map)
- `/prototypes/home/` — internal homepage alternatives explored before shipping Product Stage
- `/prototypes/futures/` — five developed future-work prototypes: the living storefront, evidence-bounded instant intake, business rituals, transformation performance and the field publication
- `/prototypes/operating-page/` — representative owner-operated weekly page with a visitor request loop; the private prototype link is `/prototypes/operating-page/edit/`
- `/prototypes/impossible-local/` — a five-chapter synthetic workshop journey in which attributed Mourne elevation becomes the navigation, pacing and enquiry context
- `/prototypes/chamber/` — internal full-site exploration for Newcastle Chamber (research + three multi-page directions)
- `/prototypes/showcase/` — internal grid of eight miniature demonstrations of generated film, generated voice, real terrain and real-time graphics (`docs/sensory-system-plan.md`)
- `research/chamber-website-brief.md` — chamber website best-practice brief and peer examples
- `/transformations/` — public concept index
- `/transformations/<slug>/` — generated for slugs that pass the five
  publication checks in `research/publication.json`
- `/about/` — local and community commitment
- `/where-it-fails/` — where visitors get stuck on a local site, walked on made-up phones
- `/how-its-made/` — one site put together in front of you, part by part, until it has to be yours
- `/why-its-yours/` — why a hotel site and a food-bar site shouldn’t work the same way, drawn as annotated plates
- `/request/` — request form with error and success states
- `/privacy/` — plain-language privacy notice linked at the point of collection
- `/concepts/<slug>/` — standalone proposed screens used in the comparisons
- `/gallery/` — nine selected designs followed by the full collection. Visitors can filter by trade, town and nearby places. Search terms live in `src/site/scripts/gallery.ts` and town groups in `src/site/data/gallery-regions.ts`. The header, homepage and footer link here. Edit the selection and captions in `src/site/components/GalleryGrid.astro`.
- `/portfolio/` — every concept route on one wall, arranged by date, by town or by trade, with a viewer that walks through each site in place. Public and linked from the gallery and listed in the sitemap, while the concept routes it opens stay `noindex`. The record is `src/site/data/portfolio.json`; after adding or removing a concept route run `pnpm exec astro build`, then `pnpm portfolio --tiles`, and fill in the place, trade and one-line description it asks for. The build fails if a route has no entry
- `/concepts/newcastle-chamber/` — full linked Chamber concept (Home · Members · Events · Join · About · Contact)

`src/pages/transformations/[slug].astro` renders public case studies from the
public slug list in `src/site/data/transformations.ts` and the shared records in
`src/site/data/transformation-details.ts`. Unreleased records remain in
`transformationCandidates` so internal concept routes keep their names and
towns without becoming public. Standalone concepts use
`src/layouts/ConceptLayout.astro` for their metadata, disclosure, case-study
return and pre-filled claim action while retaining their subject-specific
visual identity. Shared concept chrome lives in `src/styles/concept-shell.css`;
identity sheets provide navigation tokens and the genuinely distinct page
rules.

The request form posts to `/api/request`. The Cloudflare Worker serves this endpoint alongside the static Astro export; the Vercel-compatible handler remains available during the migration. Production runs at `mournemade.co.uk`; `www` redirects to the apex with the path and query preserved. Native Email Service accepted the approved synthetic enquiry. Concept work is labelled as independent
and uncommissioned. Concept and prototype routes are intentionally omitted from
the public sitemap; concept routes are `noindex`, and prototype routes are
disallowed in `robots.txt`.

## Cloudflare hosting and request email

The Cloudflare request route sends through the native Email Service binding from `hello@mournemade.co.uk` to the verified `cbrown564@gmail.com` inbox. The binding restricts both addresses. The same domain address forwards incoming mail to that inbox through Email Routing. No Gmail password is needed on Cloudflare; the preserved Vercel fallback retains its existing SMTP transport.

Build and verify the migration without delivering email:

```sh
pnpm test
pnpm test:cloudflare
pnpm build:cloudflare
pnpm exec cf deploy --prebuilt --mode migration-preview --dry-run
pnpm exec cf deploy --prebuilt --mode migration-preview
```

`build:cloudflare` runs generated Worker types, strict Worker types and the existing full Astro build guards, then packages `dist/`. `cf deploy` does not run those package scripts, so always build first. The default mode is `migration-preview`: no production domains, no email binding, delivery disabled and `X-Robots-Tag: noindex, nofollow`. A valid preview submission returns 503 and retains the visitor's fields for retry; it never claims an email was delivered.

Production preparation uses `pnpm build:cloudflare production`, followed by a matching `cf deploy --prebuilt --mode production`. Attach the existing domains only after a deployed delivery check succeeds. Preserve DNS mail and verification records, the apex/www policy, and the old deployment for rollback. Connect `master` through Workers Builds using `pnpm build:cloudflare production` and `pnpm exec cf deploy --prebuilt --mode production`; disconnect Vercel Git only after the native deployment and live site are verified.

Production needs only the `REQUEST_RATE_SALT` secret. Sender and recipient are
explicit text bindings; `EMAIL` is a native send binding restricted to those
addresses. Incoming mail to `hello@mournemade.co.uk` forwards to the same verified
inbox. Verified-destination sending is free on the current Workers plan.

The shared request validation, subject, plain-text message and visitor Reply-To
are preserved. The Cloudflare adapter also supplies escaped HTML. It awaits
provider acceptance before returning success and logs only the message ID. A
synthetic delivery test still requires explicit authorization. Gmail credentials
remain relevant only to the existing Vercel fallback and must never be committed.

`REQUEST_RATE` is a SQLite-backed Durable Object with a separate counter per salted address digest. It allows five attempts in an hour, persists across Worker restarts and removes expired counters by alarm. Neither raw addresses nor form contents are written to the counter. A store outage preserves the existing fail-open delivery policy and logs an operational event without submitted contents. Origin checks use the actual URL and Cloudflare's caller address rather than untrusted forwarding headers; only JSON objects up to 16 KiB are accepted.

The shared handler still supports the Vercel fallback's optional Upstash-compatible rate store and `REQUEST_ALERT_WEBHOOK`. No such variables were configured in the source deployment inventory. Future alert configuration must continue to exclude submitted names, email addresses, business names and messages.

The site keeps an aggregate, cookieless page counter (day, path and campaign or referrer source) in the production `mournemade-visits` D1 database. It stores no cookies, IP addresses or device identifiers; the privacy notice describes this, the Cloudflare host and the abuse counter. To read outreach prototype visits, run `pnpm visits` (or `pnpm exec cf d1 query c57334ef-1675-4063-b825-9f1680797eaf --sql="$(cat scripts/visits.sql)"`). The input, mail-formatting and failure-alert tests stub delivery and send nothing. The Workers-runtime tests cover concurrent attempts, persistence after restart, separate addresses, expiry/cleanup, bounded bodies, origin checks, forwarding-header spoofing, disabled preview delivery and visit counting.

## Where things live

See [`docs/REPO_MAP.md`](docs/REPO_MAP.md) for the directory map (public vs dist,
concept packs, media URLs, scratch). Edit `public/`, never `dist/`.

## Documents and ownership

Each fact has one owner. Do not restate a number that another document owns —
link to the owner instead. Counts drifted twelve concepts out of date once
because three documents each kept their own copy.

| Document | Owns |
|---|---|
| `docs/REPO_MAP.md` | Directory layout and asset provenance rules |
| `PRODUCT.md` | Company positioning, audience, offer, product principles and evidence boundaries |
| `PROSPECTS.md` | Pipeline state: every business's stage, the public list and the held list |
| `PLAN.md` | Current milestone and the next actions |
| `docs/software-factory-proposals.md` | Software-factory research, agency scope ladder, launch horizon, ordinary-counter doctrine, and decision-discipline proposals |
| `docs/decision-register.md` | What is standing, current, superseded, experiment, or open — plus the rework queue |
| `docs/REVIEW.md` | The dated 23 July 2026 site review and its P0–P4 backlog |
| `docs/CONCEPT_DESIGN_REVIEW.md` | The publication standard (the five checks) |
| `docs/shell-elevation-brief.md` | The studio shell elevation brief (1 August 2026 decisions and build order) |
| `docs/sensory-system-plan.md` | The sensory-system phases, gates and acceptance criteria (film, voice, terrain, real-time graphics) |
| `docs/owners-operating-page-spec.md` | Full specification for the first new representative prototype: a public page and its owner upkeep loop |
| `docs/impossible-local-website-spec.md` | Full specification for the second new representative prototype: a singular place-and-trade experience built from a blank canvas |
| `docs/owner-operated-impossible-site-brief.md` | Deferred brief and entry gate for combining the first two forms after both are built |
| `research/studio-storytelling.md` | Studio product showcases & explainers workstream (claymation, kinetic type, humour, belief-sequence film/audio) |
| `research/concept-essence-media-brief.md` | The signature image or short-film idea that expresses the essence of each concept site |
| `docs/DESIGN.md` | Brand, visual language and concept identities |
| `docs/TRANSFERABLE-WEB-DESIGN-PLAYBOOK.md` | Reusable, evidence-backed web design guidance for work outside Mourne Made |
| `docs/CONTEXT.md` | Project vocabulary |
| `docs/MEDIA_CAPTURE.md` | Capture, optimisation and print procedures |
| `docs/RESEARCH_METHOD.md` | Source and geographic methodology |
| `README.md` (this file) | How to run the project and where things live |
| `docs/dependency-advisories.md` | Accepted/overrides for known dependency advisories |

Machine-readable sources of truth, which override any prose:

| File | Owns |
|---|---|
| `src/site/data/transformations.ts` | `publicTransformationSlugs` — exactly what is public — and the town-map pin per record |
| `research/publication.json` | The five-check answers per public concept |
| `research/pipeline/verifications.json` | Per-business evidence, corrections and stage |

`pnpm build` fails if a slug in `publicTransformationSlugs` has no publication
record, a false check, or an unresolved blocker.

`docs/REVIEW.md` — critical site review (23 July 2026): verified findings with file references and the prioritised P0–P4 backlog plus bold ideas. P0 items are fixed; work the rest top-down and tick them off in the same commit as each fix.

`docs/CONCEPT_DESIGN_REVIEW.md` owns the five publication checks: truthful and
respectful, clear and specific, works as presented, safe to publish, and the
owner would recognise themselves in it. Public concepts are recorded in
`research/publication.json`; the build checks those answers and
any remaining blocker. The fifth check is required from 27 July 2026; the
seventeen concepts published before it were re-reviewed on that date. Twelve
are public and five are recorded as `Fix blocker` outside the public list.
Optional improvements do not remove a useful concept from the portfolio. The
retired v1.1 score system and its plan are preserved under `docs/archive/`.

## Nothing internal in `public/`

Everything under `public/` is copied verbatim into the deployed site, with no
`noindex` and no `robots.txt` entry unless one is added by hand. This has caused
two leaks: the scored prospect dataset at `/opportunities/` (P0, 23 July 2026)
and an internal concept-imagery audit at `/audits/` (26 July 2026). Internal
working artifacts belong under `research/`, `docs/` or `src/workbench/` —
never `public/`.

`pnpm build` now enforces this. `tools/check/check-public-assets.mjs` fails the
build on an unexpected top-level entry in `public/`, and on any document
extension (`.md`, `.html`, `.json`, `.csv`, `.pdf`, …) anywhere beneath it.
Adding something genuinely public means adding it to `ALLOWED_TOP_LEVEL` or
`ALLOWED_DOCUMENTS` in that script, with the reason it must ship — the
allowlist is the record of what belongs on the site.

The same check reports held images and videos that nothing in `src/`
references any more:

```powershell
pnpm test:public-assets
```

An unused file is not a leak, so this never fails the build. It matters
because a withdrawn image makes any "Sources & limits" copy describing it
false — which is exactly how three public case studies came to carry untrue
sourcing claims on 26 July 2026.

## Research artifacts

- `src/site/data/businesses.json` — consolidated public-source dataset (379 records)
- `/opportunities` — internal prospecting workbench (`src/workbench/opportunities.astro`); served by `pnpm dev` only and deliberately excluded from production builds because it embeds the full scored dataset
- `research/pipeline/verifications.json` — accumulated per-business verification knowledge: dated trading evidence, census corrections, shortlist decisions and design tasks
- `research/publication.json` — five-check publication record
  for concepts shown on the public site
- `research/concepts/<slug>/triage.json` — per-concept triage records, including the
  retirement reason for a concept that has been withdrawn
- `research/concepts/<slug>/` — briefs, pitches, and gitignored `evidence/` masters
- `research/audits/` — internal design audits kept as
  standalone HTML. Open them directly from disk; they are deliberately outside
  `public/` so they are never deployed
- `research/image-provenance.md` — how each concept image was
  made and whether a concept still uses it. Read it before writing a sourcing
  claim; the public credits for third-party photographs are separate, in
  `public/media/place/ATTRIBUTION.md`, which ships with the site because the
  CC BY-SA licences require it
- `tools/check/check-public-assets.mjs` — guards the deploy boundary and reports
  unreferenced held assets
- `tools/check/check-concept-publication.mjs` — verifies that every public concept
  has positive answers and no blocker, and names the concepts that predate the
  fifth check
- `PROSPECTS.md` — human-readable pipeline state: current shortlist, caveats, and the repeatable select → verify → normalise → build → record cycle
- `docs/RESEARCH_METHOD.md` — source and geographic methodology, plus the verification protocol
- `tools/pipeline/research-businesses.mjs` — repeatable discovery pipeline
- `tools/pipeline/normalize-businesses.mjs` — deterministic deduplication, enrichment, verification merge and scoring; re-run after editing `research/pipeline/verifications.json`
- `tools/capture/capture-concept-screens.mjs` — matched before/after screenshots via system Chrome; run `pnpm build && pnpm preview` first, then `node tools/capture/capture-concept-screens.mjs <slug>`
- `tools/media/optimize-public-media.mjs` — derives two responsive WebP sizes and a WebM clip from each committed JPEG/MP4 master
- `tools/test/test-request-function.ts` — validates the request API handler without sending mail
- `docs/dependency-advisories.md` — overrides and exposure boundaries for known
  dependency advisories
- `tools/spreadsheet/build-business-workbook.mjs` — workbook builder and checks
