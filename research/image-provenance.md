# Concept image provenance

## Homepage clay phone film — 12 August 2026

- `public/media/home/clay-phone-homepage.mp4` — supplied by the user on 12
  August 2026 as a 10-second, 1280×720 generated clay object-theatre film for
  the homepage. It shows an abstract shop page on a clay phone over wet slate;
  it contains no real business, readable UI, lettering or identifiable person.
  The film is shown muted and looping below the homepage map. It remains an
  illustrative concept, not a client result.
- `public/media/home/clay-phone-homepage-poster.jpg` — first-frame poster
  extracted from the supplied MP4 for reduced-motion and no-script fallback.

Internal record of how each concept image was made and whether a concept still
uses it. Not deployed — the public credits for third-party photographs live in
`public/media/place/ATTRIBUTION.md`, which is served with the site to honour
those licences.

**Check this file before writing a sourcing claim.** The "Sources & limits"
block on a transformation page describes the imagery inside its concept, so a
withdrawn image makes that copy false. On 26 July 2026, three public case
studies were found describing photography that had already been removed —
Mourne Cycles, Donard Veterinary and Castle Farm — because commit `b9e28aa`
replaced concept hero imagery with drawn service panels and nothing re-read the
sourcing copy afterwards.

`node tools/check/check-public-assets.mjs` rejects unreferenced media under
`public/`. Archive retired assets outside the deployment and record their
location here.

## About page postcards — 30 November 2026

- `public/media/studio/carlingford.webp` — photograph supplied by Conor for
  the About page. Resized to 720 × 960 and encoded as WebP with metadata removed.
- The Tollymore Forest photograph and its WebP variants were retired from the
  About page. Their archive paths and checksums are in the
  [archive manifest](../media/held/MANIFEST.md). The originals are recoverable
  from Git history.

## Deployment media cleanup — 10 September 2026

Unused public media now lives under `media/held/`, outside the deployment.
The [archive manifest](../media/held/MANIFEST.md) records every moved file, its
previous path, size and SHA-256. These are local, gitignored research copies;
the original committed files also remain recoverable from Git history. Earlier
“in use” labels below describe their status at the time of those entries; the
manifest records their current archived status. Town film mobile encodes and
ambience remain deployed because the film prototype uses them dynamically.

The two desktop town MP4s were re-encoded with H.264 CRF 24, slow preset,
no audio and fast-start metadata. This reduced their combined size from
37,274,389 to 31,441,722 bytes, with unchanged 1920×1080 resolution and
duration. Full-film SSIM against the previous encodes was 0.9922 (Dundrum)
and 0.9919 (Newcastle); side-by-side frame inspection found no visible issue.
Original encodes are preserved in `media/held/home/originals/`, with checksums
in the archive manifest. This is compression of existing generated media,
not newly generated content.

## Codex image recovery archive (10 August 2026)

- `media/media-sprint/codex-generated/2026-08-03--2026-08-10/` — **research
  masters only**, recovered from the local Codex generated-image cache. It
  contains 131 PNG outputs from ten Mourne Made Codex threads covering the
  coastal sequence, X25, studio references, concept move images, the owner
  operating-page prototype, the media sprint, reserved video integration and
  the concept essence work. The folder's `MANIFEST.md` records each source
  thread ID and count. Other-project threads, uploaded photographs and browser
  screenshots were excluded. These copies are not product approval and are
  not wired to guest routes.

## Shorts snags — S1 still pass (11 August 2026)

- `media/film/stills/shorts-snags/S1/s1-03-double-frost-v0.png` and
  `s1-04-boots-turn-away-v0.png`, `s1-05-owner-counter-v0.png`,
  `s1-06-neighbour-open-v0.png`, `s1-07-stripped-away-v0.png` and
  `s1-08-clear-pane-v1.png` — **research masters only**, generated with the
  built-in Codex image tool on 11 August 2026 as the first still pass for S1 —
  “The login at the door” — from
  [`research/film/shorts-snags-visuals-brief.md`](film/shorts-snags-visuals-brief.md).
  The prompts were anchored to the existing trailer stills
  `media/film/stills/trailer/03-reimagined.png` and
  `04-frosted-login-wall.png`. They depict an imagined miniature clay and
  paper-craft shopfront, not a real business, place, person, website or
  customer interaction. Shot 08 is a reroll of a frame with a stray corner
  mark; the selected v1 frame has no visible mark, text, logo or identifiable
  signage.
  These frames are not deployed, approved for motion, or approved for
  guest-facing use.

- `media/film/clips/shorts-snags/S1/S1-stills-v0.mp4` — **research-only
  slideshow edit**, assembled 11 August 2026 with FFmpeg from the eight S1
  stills and `media/narration/shorts-snags/S1-login-at-the-door.mp3`, timed to
  the brief's 57.4-second spine. This is a still-under-voice proof, not motion
  footage and not approved for guest-facing use.

## Shorts snags — S2 first still pass (11 August 2026)

- `media/film/stills/shorts-snags/S2/s2-01-closed-umbrella-v0.png` and
  `s2-02-translate-strip-poster-v0.png`, plus the six remaining S2 stills —
  **research masters only**, generated
  with the built-in Codex image tool on 11 August 2026 as the first continuity
  pass for S2 — “Nobody answers ‘are you open?’” — from
  [`research/film/shorts-snags-visuals-brief.md`](film/shorts-snags-visuals-brief.md)
  and the working prompts in
  [`research/film/shorts-snags-s2-prompts.md`](film/shorts-snags-s2-prompts.md).
  The new object is a generic hours-board / clock-world shopfront, kept
  consistent with the existing T04 controls. The frames depict an imagined
  miniature clay set, not a real business, place, person or customer
  interaction. No text, logos or identifiable signage are present. Shots 07
  and 08 use targeted v1 replacements to remove the old strip from the fixed
  fascia. These frames are not deployed, approved for motion, or approved for
  guest-facing use.

- `media/film/clips/shorts-snags/S2/S2-stills-v0.mp4` — **research-only
  slideshow edit**, assembled 11 August 2026 with FFmpeg from the eight S2
  stills and `media/narration/shorts-snags/S2-are-you-open.mp3`, timed to the
  brief's 60.8-second spine. This is a still-under-voice proof, not motion
  footage and not approved for guest-facing use.

## Shorts snags — S3 first continuity test (11 August 2026)

- `media/film/stills/shorts-snags/S3/s3-02-bell-tap-v0.png` and
  `s3-02-bell-tap-v1.png` — **research masters only**, generated with the
  built-in Codex image tool on 11 August
  2026 as the first continuity test for S3 — “The bell with no clapper” — from
  [`research/film/shorts-snags-s3-prompts.md`](film/shorts-snags-s3-prompts.md).
  Both frames use `media/film/stills/trailer/08-silent-bell.png` as a visual
  reference for the recurring brass bell, slate ledge and clay object-theatre
  palette. It depicts an imagined miniature shopfront, not a real business,
  place, person, website or customer interaction. No text, logos or readable
  signage are present. This frame is not deployed, approved for motion, or
  approved for guest-facing use.

## Shorts snags — S3 first still pass (11 August 2026)

- `media/film/stills/shorts-snags/S3/s3-01-note-at-door-v0.png` and
  `s3-03-disconnected-clapper-v0.png` through
  `s3-08-clapper-returned-v0.png` — **research masters only**, generated with
  the built-in Codex image tool on 11 August 2026 for the first full S3 still
  pass. The frames use the trailer bell still and S3 shot 02 v1 as continuity
  references. They depict an imagined miniature clay and paper-craft
  shopfront, not a real business, place, person, website or customer
  interaction. No text, logos or readable signage are present. These frames
  are not deployed, approved for motion, or approved for guest-facing use.
  Shots 03 and 05 are held as composition tests and may need a cleanup pass if
  the cord motif reads too literally.

- `media/film/clips/shorts-snags/S3/S3-stills-v0.mp4` — **research-only
  slideshow edit**, assembled 11 August 2026 with FFmpeg from the eight S3
  stills and `media/narration/shorts-snags/S3-bell-with-no-clapper.mp3`, timed
  to the brief's 57.2-second spine. This is a still-under-voice proof, not
  motion footage and not approved for guest-facing use.

- `media/film/clips/shorts-snags/S3/S3-stills-v1.mp4` — **research-only
  slideshow edit**, rebuilt 11 August 2026 with the two cord-motif cleanup
  frames and the same narration/timing. This remains a still-under-voice
  proof, not motion footage and not approved for guest-facing use.

## Shorts snags — S3 cord-motif cleanup (11 August 2026)

- `media/film/stills/shorts-snags/S3/s3-03-disconnected-clapper-v1.png` and
  `s3-05-cord-plate-v1.png` — **research masters only**, generated with the
  built-in Codex image tool as a cleanup pass on the first S3 still sequence.
  The literal cord/telephone suggestion was replaced with a simple abstract
  brass loop. These frames remain imagined miniature clay object theatre, not
  a real business, place, person, website or customer interaction. They are
  not deployed, approved for motion, or approved for guest-facing use.

## Shorts snags — S3 literal-phone revision (11 August 2026)

- `media/film/stills/shorts-snags/S3/s3-03-disconnected-clapper-v2.png` and
  `s3-05-phone-v1.png` — **research masters only**, generated with the built-in
  Codex image tool as a direction change after review. The abstract brass-loop
  motif was replaced with a recognisable vintage telephone, while dial details
  remain unreadable and contain no visible lettering. These frames remain
  imagined miniature clay object theatre, not a real business, place, person,
  website or customer interaction. They are not deployed, approved for motion,
  or approved for guest-facing use.

## Shorts snags — S3 literal-phone revision (11 August 2026)

- `media/film/stills/shorts-snags/S3/s3-03-disconnected-clapper-v2.png` and
  `s3-05-phone-v1.png` — **research masters only**, generated with the built-in
  Codex image tool as a direction change after review. The abstract brass-loop
  motif was replaced with a recognisable vintage telephone, while dial details
  remain unreadable and contain no visible lettering. These frames remain
  imagined miniature clay object theatre, not a real business, place, person,
  website or customer interaction. They are not deployed, approved for motion,
  or approved for guest-facing use.

- `media/film/clips/shorts-snags/S3/S3-stills-v2.mp4` — **research-only
  slideshow edit**, rebuilt 11 August 2026 with the literal-phone frames and
  the same narration/timing. This remains a still-under-voice proof, not motion
  footage and not approved for guest-facing use.

## Shorts snags — S4 first continuity test (11 August 2026)

- `media/film/stills/shorts-snags/S4/s4-01-three-shopfronts-v0.png`,
  `s4-02-paper-card-v0.png`, `s4-03-scroll-past-v0.png`,
  `s4-04-low-plaque-v0.png`, `s4-05-plaque-dark-v0.png`,
  `s4-06-medal-shelf-v0.png`, `s4-07-note-between-v0.png` and
  `s4-08-plaque-window-v0.png` — **research masters only**, generated with the
  built-in Codex image tool on 11 August 2026 as the first continuity test for
  S4 — “The best thing about you is in the footer” — from
  [`research/film/shorts-snags-visuals-brief.md`](film/shorts-snags-visuals-brief.md)
  and the working prompts in
  [`research/film/shorts-snags-s4-prompts.md`](film/shorts-snags-s4-prompts.md).
  The frames depict an imagined miniature clay set, not a real business,
  place, person, website or customer interaction. No text, logos or readable
  signage are present. These frames are not deployed, approved for motion, or
  approved for guest-facing use.

- `media/film/clips/shorts-snags/S4/S4-stills-v0.mp4` — **research-only
  slideshow edit**, assembled 11 August 2026 with FFmpeg from the eight S4
  stills and `media/narration/shorts-snags/S4-best-thing-in-the-footer.mp3`,
  timed to the brief's 62.1-second spine. This is a still-under-voice proof,
  not motion footage and not approved for guest-facing use.

## Shorts snags — S5 first continuity test (11 August 2026)

- `media/film/stills/shorts-snags/S5/s5-01-bare-fascia-v1.png` and
  `s5-03-nameplate-lifting-v1.png` — **research masters only**, generated with
  the built-in Codex image tool on 11 August 2026 as the selected reroll of the
  first continuity test for S5 — “The swap test” — from
  [`research/film/shorts-snags-visuals-brief.md`](film/shorts-snags-visuals-brief.md)
  and the working prompts in
  [`research/film/shorts-snags-s5-prompts.md`](film/shorts-snags-s5-prompts.md).
  The frames use the trailer’s blank-nameplate stills and T10 studio stills as
  visual references for the recurring clay shopfront world. They depict an
  imagined miniature clay set, not a real business, place, person, website or
  customer interaction. No text, logos or identifiable signage are present.
  These frames are not deployed, approved for motion, or approved for
  guest-facing use. The v0 attempts are retained beside them as failed
  continuity tests: shot 01 retained the brass plate and shot 03 omitted it.

- `media/film/stills/shorts-snags/S5/s5-02-paper-card-v0.png`,
  `s5-04-paper-card-unchanged-v0.png`, `s5-05-nameplate-marginal-v0.png`,
  `s5-06-finished-shopfront-v0.png`, `s5-07-three-shopfronts-v0.png`,
  `s5-08-distinctive-fold-v0.png` and `s5-09-fold-and-nameplate-v0.png` —
  **research masters only**, generated with the built-in Codex image tool on
  11 August 2026 for the remaining S5 still pass. They use the selected S5
  continuity pair as references and depict an imagined miniature clay set,
  not a real business, place, person, website or customer interaction. No
  text, logos or identifiable signage are present. These frames are not
  deployed, approved for motion, or approved for guest-facing use.

- `media/film/clips/shorts-snags/S5/S5-stills-v0.mp4` — **research-only
  slideshow edit**, assembled 11 August 2026 with FFmpeg from the nine S5
  stills and `media/narration/shorts-snags/S5-swap-test.mp3`, timed to the
  brief’s 59.4-second spine. The source stills are held for roughly 0:00,
  0:04, 0:10, 0:15, 0:18, 0:24, 0:32, 0:38 and 0:52. This is a still-under-
  voice proof, not motion footage and not approved for guest-facing use.

## Site films ("One Day, Made Here")

- `media/home/<town>-film.{mp4,webm}`, `<town>-film-mobile.{mp4,webm}`,
  `<town>-film-poster.*`, `<town>-ambience.mp3` — **Gemini Omni clips assembled**
  (5 August 2026). Town hero films, one per town (Dundrum, Newcastle), shown in
  prototype E at `/prototypes/home/film/`. Assembled by
  `tools/pipeline/assemble-hero-film.mjs` from twelve Gemini Omni exports
  (~6s each, padded to 8s) dropped into `media/film/clips/<town>/01–06-*.mp4`
  (treatment and prompts: `research/film/one-day-made-here.md`). Demo
  tone-gradient stand-ins and `.demo` markers removed. The films are
  **generated, not footage**: the hero carries an on-page disclosure
  ("An imagined day … not footage") and the video aria-labels say the same.
  Ambience stems generated 5 August 2026 with ElevenLabs Sound Effects
  (`eleven_text_to_sound_v2`, 10s, `loop: true`) via
  `pnpm generate:ambience` into `media/film/audio/<town>/`, then mixed to
  ~60s `<town>-ambience.mp3` beds by `pnpm assemble:film`. Review notes
  before any promotion off the prototype: (1) Newcastle 03 reads as a
  bike-shop promenade rather than the gardens still in
  `media/film/stills/newcastle/03-morning-promenade.png`; (2) Dundrum 06
  and Newcastle 06 were replaced 5 August 2026 evening with still-locked Omni
  re-renders (`Quiet_village_street_at_blue_…`,
  `Arcade_frontage_during_blue_hour_…`).

## Generated narration

- `media/prototypes/showcase/showcase-narration-hugh-mccanns.mp3` — **internal
  prototype only** (4 August 2026). 24 seconds of synthetic speech generated
  with ElevenLabs (`eleven_multilingual_v2`, voice "Irish Cultural Guide",
  `NPWroowF4phQhaPWjXPj`) for demonstration 05 on `/prototypes/showcase/`. It
  is **not a recording of anyone**, and no real person's voice was cloned. The
  script describes the published Hugh McCann's concept and makes no claim the
  concept does not already make. If narration ever ships on a guest-facing
  page it must be disclosed as synthetic on that page, and the script must be
  checked against the concept's own copy the same way the "Sources & limits"
  block is.

- `research/narration/audition/` — **held / research only** (10 August 2026).
  Five ~34-second takes of one ~450-character audition script, for casting the
  long-form narrator in
  [`narrative-audio-plan.md`](narrative-audio-plan.md) §5. ElevenLabs
  `eleven_v3` (`stability` 0.5). Two existing designed voices — MM Slate
  Narrator (`5vykio5nGgdGfnCLEAJ3`) and MM Harbour Brass
  (`UDLQOECmLD4JOGNJYCNd`) — plus three unsaved voice-design previews for a
  County Down long-form narrator (`azdpqdBfa91lH9AfZglr`,
  `uxNnEZY19YXVgxaDYabn`, `5D9bboiw6vTiK5plwIve`). None of the five **is a
  recording of anyone**, and no real person's voice was cloned; the three
  designed previews were generated from a written description of an accent and
  a manner, not from any person's audio. The script is the studio's own copy
  from [`the-elevation-method.md`](../docs/the-elevation-method.md) and makes
  no claim about any business. Names no place, per the plan's §3 policy.
  Unmastered — the five span 2.8 LU and two exceed the −1.5 dBTP ceiling, so
  none is fit for use as-is. Casting is undecided; nothing here advances to
  production, and the two unchosen designed previews expire unsaved.

  **Cast 10 August:** preview `5D9bboiw6vTiK5plwIve` (A5) was saved as
  **MM Down Narrator**, keeping the same ID. It is a designed voice, generated
  from a written description of a County Down accent and manner — **not a
  clone, and not a recording of anyone**. The two unchosen previews were left
  to expire.

- `research/narration/trailer/` — **held / research only** (10 August 2026).
  One 1 min 20s studio trailer, `trailer.mp3` (mastered) and `trailer-raw.mp3`
  (as generated). ElevenLabs `eleven_v3`, voice MM Down Narrator
  (`5D9bboiw6vTiK5plwIve`), `stability` 0.5, five audio tags. Script and its
  honesty check: `trailer/script.md`. Speaks in studio voice about the studio's
  own method; names no business, no client and no place. The two figures it
  states — twenty businesses looked at, roughly sixty faults found — are
  auditable to `src/site/data/transformation-details.ts`. No testimonial, no
  ranking, no measured result, no prevalence claim. Mastered to −16.4 LUFS /
  −1.7 dBTP with `loudnorm`, the first file in this workstream to meet the
  level spec. If it ever goes guest-facing it needs a visible synthetic-speech
  disclosure in the visible layer, not only in an `alt` or `aria-label`.

  **Recast 10 August.** `trailer.mp3` is now the same script in **Old Irish
  Village Elder** (`eEzkfaTvgdaH5to7Cn0M`), 2 min 4s, −17.4 LUFS / −1.8 dBTP,
  so the trailer shares the five snags' voice once the set settled on a single
  owner audience. The MM Down Narrator cut is kept as
  `trailer-down-narrator-superseded.mp3`; both raws are in `raw/`. Same script,
  same honesty check — only the casting changed.

  **Trimmed 10 August.** `trailer-trim.mp3` is the same piece with six cuts —
  1,134 characters against 1,382, **1:35.6**, −17.2 LUFS / −1.8 dBTP, raw in
  `raw/trailer-trim-raw.mp3`. Same voice, model and settings as the 2:04 cut;
  candidates and reasoning in `trailer/trim-candidates.md`. Every cut removed
  words already said elsewhere in the piece — **no claim, figure or source
  changed**, so the honesty check in `trailer/script.md` carries over intact.
  Not yet promoted over `trailer.mp3`; both stand until the trim is heard.

- `research/narration/shorts-snags/` — **held / research only** (10 August
  2026). Five 57–62 second snag explainers, mastered in the folder with
  generator output in `raw/`. ElevenLabs `eleven_v3`, voice **Old Irish Village
  Elder** (`eEzkfaTvgdaH5to7Cn0M`, a 7 August bakeoff control), `stability`
  0.5. It is a designed voice, **not a recording of anyone**, and no real
  person's voice was cloned. Scripts and sourcing: `shorts-snags/script.md`.
  Every beat derives from `src/site/data/fault-walks.ts`, the same five entries
  `/where-it-fails/` walks, using each entry's `errand`, `decision` and
  `check`. The visitor in each is an invented visitor on a named errand,
  matching the page's invented-mock rule. Names no business, no client and no
  place; makes no prevalence claim and promises no result. Mastered to −16.9 to
  −17.5 LUFS / −1.8 dBTP, 0.6 LU spread across the set. Casting is unresolved —
  the voice's folklore-storyteller brief may not suit practical explainers —
  and `S5` duplicates the swap test used in the trailer, so at most one of the
  two survives. Guest-facing use needs a visible synthetic-speech disclosure.

- `research/narration/long-a-elevation/` — **held / research only** (10 August
  2026). One 8 min 31s studio essay, `long-a-elevation-method.mp3`, built from
  eight separately generated sections kept in `raw/`. ElevenLabs `eleven_v3`,
  voice **Irish Cultural Guide** (`NPWroowF4phQhaPWjXPj`), `stability` 0.5. Not
  a recording of anyone; no real person's voice was cloned. Script and sourcing:
  `long-a-elevation/script.md`. Every claim derives from
  [`docs/the-elevation-method.md`](../docs/the-elevation-method.md) — the four
  paradoxes, five shapes, six tests and honesty boundary are verbatim or
  lightly recast from it. **Names no business at all**, only shapes (a country
  house hotel, a zero-waste hot food bar, a shop whose shelf was never
  stocked), which goes beyond the place-name rule in
  [`narrative-audio-plan.md`](narrative-audio-plan.md) §3. No client, no
  testimonial, no ranking, no measured result, no prevalence claim; the opening
  scene of an owner reading a link at nine at night is explicitly a scene and
  reports no actual event. Mastered to −16.6 LUFS / −1.8 dBTP. Guest-facing use
  needs a visible synthetic-speech disclosure in the visible layer.

## Owner's operating page prototype (9 August 2026)

- `media/prototypes/operating-page/tomato-fennel-galette.webp`,
  `blackberry-rye-buns.webp` and `lemon-herb-chicken.webp` — **in use on an
  internal representative prototype.** Generated with the built-in Codex
  image tool (GPT Image) as serving imagery for the clearly synthetic Salt &
  Stem seasonal food-and-delivery business. The three square overhead images
  show, respectively, a tomato and fennel galette, six blackberry rye buns,
  and a lemon-herb chicken tray on cobalt enamel trays. They do not depict a
  real maker, product range, premises or fulfilled order. The public prototype
  labels both the business and the serving imagery as synthetic/generated in
  the masthead and trust footer. Source outputs remain under the session's
  Codex generated-images directory; project copies are 1200px WebP derivatives.

## Impossible local website prototype (9 August 2026)

- **No generated media is in use.** The selected `IW-MATERIALS` and
  `IW-CHAPTERS` studies remain under
  `media/media-sprint/masters/impossible-local-website/` and are not loaded
  by `/prototypes/impossible-local/`. They informed the reflective material
  direction only. The shipped visual is Canvas/SVG geometry derived from the
  attributed terrain samples recorded in
  `research/prototypes/impossible-local/SOURCES.md`.

## Studio storytelling bakeoff (7 August 2026)

- `media/film/clips/studio/T*.mp4`, `X*.{png,mp4}` — **held / research only**
  (7 August 2026). Format-bakeoff stills and Gemini Omni clips for
  [`research/film/studio-media-experiments.md`](film/studio-media-experiments.md)
  and theme controls from
  [`research/film/studio-recurring-themes.md`](film/studio-recurring-themes.md).
  Stills from GPT-Image (Codex Image downloads); videos from Gemini Omni
  (Flow exports). Object theatre only — no real businesses, no faces, no
  lettering intended. Inventory and source download names:
  [`research/film/clips/studio/MANIFEST.md`](film/clips/studio/MANIFEST.md).
  Not wired to guest routes; any later prototype use needs on-page disclosure
  ("imagined, not footage") and a reduced-motion poster. Includes X26
  (`X26-choir-of-clocks.{png,mp4}`) and X27 (`X27-nicer-dissolve.mp4`) from
  the same bakeoff evening.
- `media/film/clips/studio/studio-reel-v0.mp4` — **internal sequence proof**
  (7 August 2026). A silent FFmpeg concatenation of the existing T01, T04 and
  X18 research exports; no generated frames were added. It tests pacing while
  the source corrections remain open and must not be copied to `public/`.
  Sidecar: `research/film/clips/studio/studio-reel-v0.md`.
- `media/film/clips/studio/X23-coastal-sequence/X23-*.png` — **retired /
  research only** (7 August 2026). Twelve GPT-Image stills for X23's proposed
  day-in-the-town mosaic. The fictional generic coastal street weakened the
  studio's local-trust claim, so the set was moved out of `public/` and the
  assembled film was cancelled. Do not promote or regenerate it.
- `media/film/clips/studio/X25-postcard-fronts/X25-T*.png` — **held /
  research only** (7 August 2026). Ten GPT-Image 2 departure-beat postcard
  fronts for experiment X25 (one per theme T1–T10), plus contact sheets and
  an unselected T6 v1. Sidecar:
  `research/film/clips/studio/X25-postcard-fronts/X25-postcard-fronts.md`.
  Object theatre only; no real businesses. Curation advances T04 and T07 to
  A6 print proof and T10 to a hand-delivered leave-behind; T01 is held for a
  face-to-face tone check. The remaining fronts stay research-only.
- `media/film/clips/studio/X25-postcard-fronts/X25-T*.mp3` — **retired /
  research only** (7 August 2026). Ten synthetic whispers (theme messages)
  for the matching postcard QR tap-to-hear. ElevenLabs
  `eleven_multilingual_v2`; cast from voice bake-off —
  MM Harbour Whisper default, MM Rain Glass for T02/T09. Scripts:
  `X25-whispers.md`; generator
  `tools/pipeline/generate-x25-whispers.mjs`. Disclose as synthetic wherever
  guest-facing. The 7 August curation cut the audio companion; postcard QR
  destinations must not use these files.
- `media/film/clips/studio/audio/` — **held / research only** (7 August
  2026). Studio bakeoff VO + Foley for X6–X9, X17, X18, X26. ElevenLabs
  `eleven_multilingual_v2` (speech) and `eleven_text_to_sound_v2` (beds).
  Voices: MM Harbour Whisper, MM Rain Glass, MM Slate Narrator, MM Harbour
  Brass, MM Consent Bot (UI antagonist). Index `AUDIO.md`; generator
  `tools/pipeline/generate-studio-audio.mjs`. Disclose as synthetic wherever
  guest-facing.

## Studio-drawn concept assets

Neither photographed nor generated: vector artwork drawn by hand for a concept.
The distinction matters because a mark reads as a business's identity, and none
of these businesses supplied one.

- `brand/enniskeen-favicon.png` — **in use** from 15 October 2026 as the
  favicon of the private Enniskeen concept. Not generated: the hotel's own
  oval logo (`public/media/concepts/hotel-enniskeen/enniskeen-logo.png`, from
  its current site) trimmed and centred on a transparent 96px square.
- `brand/enniskeen-mark.svg` — **retired and deleted on 15 October 2026**, when
  the hotel's own logo replaced it in the header, footer and favicon. Made 31 July 2026. A line monogram drawn
  for the Enniskeen concept: an "E" beneath the conical turret roofline and
  weathervane finial taken from the building's own silhouette. Used as the
  concept's favicon, header lockup, section ornament and footer seal; the
  drawing formerly lived in `EnkMark.astro` (retired and deleted with this file) and this file was
  the favicon copy of it, kept in step by hand. **This is not Enniskeen's
  logo.** The hotel publishes no mark of its own; nothing on the concept
  presents this as the hotel's existing identity, and the concept's header
  keeps the text wordmark beside it. Withdraw it if the hotel ever supplies a
  real mark.

- Donard Veterinary pet illustrations and catchment map — **retired** (31 July
  2026; removed 11 October 2026). Inline SVG line drawings in
  `DvPetIllustrations.astro` and `DvCatchmentMap.astro`, deleted when the
  prototype became a single page. Superseded by the trio mark below.

- Donard Veterinary trio mark — **in use** (11 October 2026). Hand-authored
  inline SVG in `src/concepts/donard-veterinary/components/DvTrioParts.astro`:
  a dog, cat and rabbit drawn after the practice's own window decal and
  fascia mark on 8 Railway Street (reference photographs supplied by the
  studio, not shipped), in the shopfront teal, slate and white. Not
  generated; no third-party artwork traced. The same paths are reused in the
  hero scene (`DvHeroScene.astro`), the action glyphs (`DvGlyph.astro`) and
  the booking form's pet choices. Replaces the 31 July line cast as the
  concept's pet imagery.

- Donard Veterinary area map — **in use** (11 October 2026). Hand-authored
  inline SVG in `src/concepts/donard-veterinary/components/DvAreaMap.astro`.
  Village and practice positions are projected from approximate WGS84
  coordinates held in `content.ts`; the coast and Mourne massif are simplified
  outlines drawn by hand, not traced from any map product or tile set. Captioned
  on the page as approximate and simplified. Not generated.

- `public/media/concepts/donard-veterinary/donard-veterinary-logo.png` — **in use**
  (13 October 2026). User-supplied `frame_01.jpg` from the held hero-transformation
  masters, edited with the built-in image generation tool for the top-left
  header logo at the user's request. The blue background and white oval are
  replaced with transparency; the dog, cat and white rabbit silhouettes remain.
  Final prompt: remove the entire white oval backdrop; retain only the grey
  dog, teal cat and white rabbit with their arrangement, shapes and proportions;
  make all empty areas transparent, including the tail loop and ear cutout;
  output a transparent PNG without text, shadows or redesign.

- `public/media/concepts/donard-veterinary/donard-veterinary-emblem.png` — **in use**
  (18 August 2026). Generated concept emblem asset exploring a refined brand
  emblem combining Slieve Donard with a nestled dog and cat companion silhouette,
  transparent cutout for the header lockup. Disclosed as an independent concept
  exercise.

- `public/media/concepts/donard-veterinary/donard-veterinary-hero.mp4`,
  `public/media/concepts/donard-veterinary/donard-veterinary-hero.webm`,
  `public/media/concepts/donard-veterinary/donard-veterinary-hero.jpg`,
  `public/media/concepts/donard-veterinary/donard-veterinary-hero-1265.webp` and
  `public/media/concepts/donard-veterinary/donard-veterinary-hero-640.webp` —
  **in use** (12 October 2026). Hero visual in `DvHeroScene.astro`: an
  ambient 30fps transition dissolving from the practice's 2D silhouette emblem
  into the living trio settled inside Donard Veterinary Clinic reception.
  Derived from diffusion reference generations matching the 8 Railway Street
  shopfront identity. The hero overlay disclosure was removed at the user's
  request on 13 October 2026. The video plays twice, then reveals the final
  photograph. Under `prefers-reduced-motion: reduce`, the video
  layer is hidden and settles on the photograph. Research masters preserved in
  `media/held/concepts/donard-veterinary/hero-transformation/`.

## Business-owned site assets

- `douglas-cromie-logo.png` and `douglas-cromie-forecourt.jpg` — **in use.**
  Recovered on 27 July 2026 from Douglas & Cromie's archived January 2024
  public homepage. The first is the dealer's slate wordmark; the second is one
  of the vehicle photographs the business selected for its homepage slider.
  The concept does not present the photographed cars as current inventory.
- `kmb-logo.png`, `kmb-saint-patricks-ronans.jpg` and
  `kmb-rowallane-credit-union.jpg` — **in use.** Downloaded from the Kelly,
  McEvoy & Brown public site and the matching Magheralin ecclesiastical and
  Saintfield commercial project pages on 27 July 2026. The concept uses the
  firm's mark directly. Each photograph is attached only to its named project;
  the other register entries remain text-only rather than implying an
  unsourced image match.
- `scopers-badge.png` and `scopers-logo.jpg` — **in use / held.** The bar's own
  badge: the purple pin reading "SCOPERS", a circular produce motif and
  "DUNDRUM · CO. DOWN". The concept header uses it directly in place of the
  redrawn stamp mark it previously carried. `scopers-logo.jpg` is the
  higher-resolution copy supplied to the repository on 31 July 2026;
  `scopers-badge.png` is that file trimmed, with its white ground keyed out so
  the pin sits on the concept's buttermilk. A first copy had been downloaded
  from the logged-out Instagram profile the same day at the only size it
  serves, 100x100, and was replaced by the larger file. **Confirm where the
  larger copy came from before making any sourcing claim about it**, and before
  using the mark in print.
- `bettys-butters-brand-mark.png` and `bettys-butters-source-butter.jpg` —
  **in use (mark) / held (source butter).** Downloaded from the Betty's Better
  Butters public homepage on 27 July 2026. The mark remains the concept
  favicon, header seal and ornaments. The butter-on-a-board photograph stays
  in `media/held/` as provenance for the maker's own visual language; the live
  melt hero now uses the generated plate below rather than this file.
- `bettys-butters-generated-melt.jpg`, `bettys-butters-generated-treat.jpg`
  and `bettys-butters-generated-staple.jpg` — **in use** (1 August 2026).
  AI-generated illustrative visualisations in the table register: a knife
  through soft butter on a wooden board (melt hero), steak with a melting
  herb-butter knob (treat / Café de Paris), and new potatoes with herb butter
  melting through (staple / Garlic & Herb). None depicts the maker's real
  range, packaging or premises. Guest captions describe the plate only; the
  concept banner states "Serving imagery is AI-generated." Flavour names
  beside the plates remain illustrative placeholders. Responsive WebP
  derivatives at 640 and 1265.
- `bettys-butters-melt-loop.mp4` — **held / not wired** (Gemini Omni, 5 August
  2026). Image-to-video of the melt still: knife finishing a cut through soft
  butter. Soft-body physics land; a hand appears in frame and is accepted for
  this pass. Still remains the reduced-motion default if this ever wires in.

### Held Omni concept loops (5 August 2026 evening slate)

Judged “worked reasonably well” from backlog A3–A11; **not wired**. Stills
remain reduced-motion defaults. Prompts in `research/film/omni-clip-backlog.md`.

- `hotel-enniskeen/enniskeen-house-day-dusk-loop.mp4` — A6; day→dusk on the
  faithful house plate.
- `hugh-mccanns/hugh-mccanns-table-setting-loop.mp4` — A7; quiet table-setting
  in the faithful dining room.
- `dundrum-inn/dundrum-inn-blue-hour-loop.mp4` — A8; façade loop after a
  signage-correction edit pass (`Correcting_text_on_sign_…`).
- `castle-farm/castle-farm-weekly-table-loop.mp4` — A9 theatre still-life.
- `castle-farm/castle-farm-delivery-round-loop.mp4` — A9 delivery-round plate
  with gentle van drift.
- `newcastle-chamber/newcastle-chamber-harbour-loop.mp4` — A11; harbour photo
  to motion. Guest wire must keep Eric Jones / place attribution chain.
- `bettys-butters-generated-cube-herb.jpg`,
  `bettys-butters-generated-cube-chilli.jpg`,
  `bettys-butters-generated-cube-paris.jpg` and
  `bettys-butters-generated-cube-maple.jpg` — **in use** (1 August 2026).
  AI-generated illustrative butter-cube stills for the Tuesday range wheel
  (Garlic & Herb, Chilli & Lime, Café de Paris, Maple & Sea Salt). Same
  disclosure boundary as the serving plates: not the maker's real products;
  flavour names remain placeholders. Responsive WebP at 640 and 1265.

## Generated imagery

### Generated map previews

- `public/media/maps/town-coverage-generated.png` — **in use** (5 August
  2026). AI-generated illustrative map of Dundrum and
  Newcastle, revised to place Dundrum Castle above Dundrum village, Murlough
  Beach between the towns, Royal County Down Golf Course south-east of
  Newcastle, and Tollymore Forest inland south-west of Newcastle. The saved
  version has all generated pin markers removed. Town labels, business pins,
  focus states, hover cards and links are HTML overlays on the interactive
  site map. The page labels the artwork as AI-generated and indicative; it is
  not a survey or navigational map.
- `public/media/maps/enniskeen-estate-generated.png`,
  `donard-catchment-generated.png`, `mourne-cycles-trails-generated.png`,
  `scopers-larder-generated.png` and `dundrum-inn-place-generated.png` —
  **in use** (5 August 2026). AI-generated illustrative
  map previews made with the built-in OpenAI image generation tool. They show
  the published place relationships and visual themes described by their
  corresponding concepts, but are indicative drawings rather than surveys,
  exact site plans, navigational routes, or evidence of current business
  operations. Their readable labels and legends are HTML overlays, with a
  separate text key on small screens. Each figure visibly labels the artwork
  as AI-generated and states its concept-specific evidence boundary.
- `media/held/maps/arley-house-village-generated.png` — **in use** (23 August
  2026). AI-generated indicative map artwork for the Arley House village and
  bay plate, made with the built-in OpenAI image generation tool. It keeps only
  the sourced relationships between Arley House, Belfast Road, Dundrum,
  Dundrum Castle, Dundrum Bay, Newcastle and the Mournes; it is not a survey,
  navigational map, exact coastline, or evidence of buildings or roads. The
  readable labels remain HTML overlays and the figure discloses the generated
  artwork visibly.
- `media/held/maps/bear-necessities-circuit-generated.png` — **in use** (23
  August 2026). AI-generated indicative County Down route artwork made with the
  built-in OpenAI image generation tool. It shows only the sourced regional
  relationships for Newcastle, Downpatrick Racecourse, Rathfriland,
  Warrenpoint Town Square and the Mournes; the private hall remains unlocated.
  It is not a survey, route planner, exact road map or evidence of event
  operations. Labels, pins and the mobile key are HTML overlays.
- `media/held/maps/binghams-school-roll-generated.png` — **in use** (23 August
  2026). AI-generated indicative County Down school-roll artwork made with the
  built-in OpenAI image generation tool. It shows the published town
  relationships for the shop's fourteen-school uniform list; it is not a
  survey, road map, school catchment map, or evidence of any school's current
  relationship with the shop. Town labels and the full school roll are HTML.
- `public/media/concepts/arley-house/arley-house-exterior-generated.jpg` and
  `arley-house-breakfast-generated.jpg` — **in use** (23 August 2026). AI-generated
  indicative visualisations made with the built-in OpenAI image generation tool
  after reviewing public accommodation listings for the property's modest
  rendered house, slate roof, driveway, grounds, breakfast and loaner-bike
  cues. They are not documentary photographs of the property or its interior.

### Castle Farm and Newcastle Family Dental concept plates

### Kent Amusements concept plates

- `media/held/concepts/kent-amusements/kent-amusements-afternoon-storyboard.png` — **concept asset** (generated 5 August 2026). AI-generated single wide six-panel ink-and-gouache storyboard made with the built-in OpenAI image generation tool for Kent Amusements move 3 / the staged afternoon. It follows the promenade, change, arcade floor, dodgems, VR and return to the sea in one continuous indicative scene. It is not a photograph, map, floorplan, exact interior survey, or evidence of current signage, attractions beyond the published list, opening hours, prices, or premises detail; the panel numbers are the only text in the artwork.
- `media/held/concepts/kent-amusements/kent-amusements-afternoon-storyboard-2x3.png` — **concept asset / alternate composition** (generated 5 August 2026). AI-generated 2-row × 3-column version of the six-panel ink-and-gouache storyboard above, made with the built-in OpenAI image generation tool from that plate as a composition reference. It keeps the same scene order, numbering, palette and indicative geography; it is not a photograph, map, floorplan, exact interior survey, or evidence of current signage, opening hours, prices, or premises detail.
- `media/held/concepts/kent-amusements/kent-amusements-afternoon-storyboard-2x3-researched.png` — **concept asset / researched revision** (generated 5 August 2026). AI-generated revision of the 2-row × 3-column storyboard, made with the built-in OpenAI image generation tool after reviewing the current seafront frontage references, the public business-page mirror's recent posts, and public visitor-photo descriptions. It carries researched cues — long glazed red-grey terrace, promenade railings, front cash desk, broad machine floor, distinct windowed dodgem room and compact VR island — without copying signage or claiming an exact interior survey. It remains indicative comic-book artwork, not a photograph, map, floorplan, or evidence of current premises detail.
- `media/held/concepts/kent-amusements/kent-amusements-promenade-day.png` and
  `kent-amusements-promenade-dusk.png` — **concept assets** (generated 5 August
  2026). AI-generated hand-drawn ink-and-gouache promenade plates made with the
  built-in OpenAI image generation tool for Kent Amusements move 5. The day
  plate shows an indicative illustration of a modest arcade frontage on
  Newcastle's Central Promenade with the sea and Mourne Mountains; the dusk
  plate is a lighting-only edit of the same composition with warm interior
  light. They are not photographs, an exact architectural reconstruction, a
  survey, a navigational map, or evidence of current signage, opening hours,
  attractions, or premises detail. The frontage is drawn rather than based on
  the withdrawn 2023 exterior photograph; any guest-facing use must disclose
  the generated illustrative boundary and keep the day plate as the reduced-
  motion/no-JavaScript default.
- `media/held/concepts/kent-amusements/kent-amusements-promenade-lights.mp4`
  — **held / not wired** (Gemini Omni, 5 August 2026; lettering edit same day).
  Image-to-video day→dusk transition from the day promenade plate. First pass
  invented a "VARIETY" fascia; conversational edit removed fascia lettering and
  kept the yellow panels blank. Day plate remains the reduced-motion default if
  this ever wires in.
- `media/held/concepts/kent-amusements/kent-amusements-hero-video-source.png`
  — **in use.** AI-generated edit created 9 August 2026 for a
  stylised human-motion capability test. The in-use day promenade plate was
  the edit target; one anonymous adult, one child and a plain red balloon were
  added in the same ink-and-gouache style, walking toward the indicative
  arcade. They do not depict identified customers or a recorded event. The
  building, blank fascia panels and place remain subject to the day plate's
  indicative-not-a-survey boundary. Generated with the built-in image tool at
  1672 × 941. It is the poster and reduced-motion fallback for the hero video.
- `public/media/concepts/kent-amusements/kent-amusements-hero.{mp4,webm}` —
  **in use.** Six-second image-to-video derivative of the source above: the
  anonymous adult and child walk into the indicative arcade while the balloon
  trails behind. Selected 9 August 2026 after review found stable architecture,
  coherent figures and a clean ending; it plays once and holds rather than
  forcing a narrative action to loop. Both web files are stripped of audio.
  The visible in-frame generated-scene label covers the generator mark while
  preserving explicit disclosure.
- `kent-amusements-afternoon-comic-01-03.mp4` and
  `kent-amusements-afternoon-comic-04-06.mp4` — **held / not wired** (Gemini
  Omni, 5 August 2026). Image-to-video of the researched storyboard strips
  (backlog A3). Indicative comic motion only; still strips remain the
  reduced-motion default.
- `media/held/concepts/kent-amusements/kent-amusements-afternoon-storyboard-2x3-researched.png`
  — **source master** (generated 5 August 2026). AI-generated six-panel 2×3
  comic storyboard made with GPT image generation for Kent Amusements move 3.
  Panels follow the verified afternoon in order: promenade, change, machine
  floor, indoor dodgems, VR, back out to the sea. It is not a photograph,
  floorplan, survey, or evidence of the arcade's real interior layout,
  equipment, signage or hours.
- `media/held/concepts/kent-amusements/kent-amusements-afternoon-storyboard-01-03.png`
  and `kent-amusements-afternoon-storyboard-04-06.png` — **in use** (cropped
  5 August 2026 from the researched 2×3 master). Top and bottom three-panel
  strips served on the concept with captions under each strip; same honesty
  boundary as the master, disclosed on the page.
- `media/held/concepts/kent-amusements/kent-amusements-afternoon-journey.png`,
  `kent-amusements-afternoon-storyboard.png` and
  `kent-amusements-afternoon-storyboard-2x3.png` — **held** (generated 5 August
  2026). Earlier afternoon-journey and storyboard attempts kept for reference;
  not linked from the concept.

- `media/held/concepts/castle-farm/castle-farm-weekly-table-illustration.png` — **in use** (generated 5 August 2026). AI-generated hand-painted editorial still-life made with the built-in OpenAI image generation tool for Castle Farm move 4, showing a possible week's table from the published food categories. It is an illustrative visualisation, not a photograph of Castle Farm, its kitchen or an exact current box, and carries no brand, packaging or availability claim.
- `media/held/concepts/castle-farm/castle-farm-hero-video-source.png` —
  **in use.** AI-generated edit created 9 August 2026 for a
  hand-and-object interaction capability test. The in-use weekly-table
  illustration was the edit target; one anonymous partial arm and hand holding
  a small bunch of carrots were added in the same painted style. The generator
  produced four carrots despite a request for exactly three; that miss is
  retained as evidence for the capability test. The image remains a possible
  week's table, not Castle Farm's current box, kitchen, produce selection or a
  real person. Generated with the built-in image tool at 1672 × 941. It is the
  poster and reduced-motion fallback for the hero video.
- `public/media/concepts/castle-farm/castle-farm-hero.{mp4,webm}` — **in
  use.** Six-second image-to-video derivative of the source above: one
  anonymous hand sets the four visible carrots into the illustrative box and
  withdraws. Selected 9 August 2026 after frame review found coherent contact,
  a stable table and a clean final arrangement. It plays once and holds; both
  web files are stripped of audio. The visible in-frame generated-scene label
  covers the generator mark while preserving explicit disclosure.
- `media/held/concepts/castle-farm/castle-farm-delivery-round-plate.png` — **in use** (generated and revised 5 August 2026). AI-generated hand-drawn ink-and-gouache route plate made with the built-in OpenAI image generation tool for Castle Farm move 5. It uses only towns named in the farm's published schedule and arranges Tuesday, Wednesday, Thursday and Friday clockwise; it is an indicative drawing, not a survey, navigational map or exact route record.
- `public/media/concepts/newcastle-dental/newcastle-dental-calm-room-plate.png` — **concept asset** (generated 5 August 2026). AI-generated hand-drawn periwinkle room illustration made with the built-in OpenAI image generation tool for Newcastle Family Dental Care move 4. It imagines a calm treatment room with a chair by a window and plants; it is not a photograph or evidence of the practice's actual interior, facilities or furnishings.

- `media/film/stills/dundrum/01-pre-dawn-bay.png`, `02-first-light-mudflats.png`, `04-cafe-window-bay.png` and `05-golden-hour-castle.png` — **internal film reference stills** (regenerated 5 August 2026). AI-generated with the built-in OpenAI image generation tool, grounded in Colin Park's real view "Dundrum Inner Bay from east of Downshire Bridge with view towards Dundrum" (Geograph 7677782, CC BY-SA 2.0) and Eschadew's supporting castle detail "Dundrum Castle from outside" (CC BY-SA 4.0). The frames preserve the real camera direction, tidal-channel pattern, village placement, wooded hill and the castle's small distant relationship to the bay while changing light, mist, birds, a tiny walker and, for 04, adding a generic café interior. Shots 02 and 05 were edited from the new 01 master for continuity. They remain generated visualisations, not documentary photographs or evidence of exact weather, activity or a real café view.
- `media/film/stills/dundrum/03-morning-main-street.png` and `06-blue-hour-street.png` — **internal film reference stills** (regenerated twice 5 August 2026 after local-accuracy review). AI-generated with the built-in OpenAI image generation tool, grounded in Eric Jones's real photograph "Crawling Sunday afternoon traffic in Main Street, Dundrum" (Geograph 4140783, CC BY-SA 2.0). They preserve one documented camera position: the bus-stop and road markings, exact stepped building row, grey three-storey quoined house, roofs, chimneys, doors, windows, church tower, lamps and overhead wires. Shot 03 changes traffic, rain and early-morning light; 06 is a blue-hour edit of 03. The tool followed the source's 4:3 frame, so both were centre-cropped identically to 1440×810 after generation; the crop added no content. Four Eric Jones photographs from 11 April 2025 were also checked to identify the rejected first pair's errors: it had conflated separate stretches of Main Street, invented a continuous shop row, and changed locally recognisable façades. Those 2025 images were not composited into the replacement pair. The fictional castle-at-the-end-of-the-street geography remains explicitly removed because the castle is not visible from this viewpoint. These are generated visualisations, not documentary photographs or evidence of exact businesses or activity. Source files and attribution: `research/film/stills/dundrum/sources/README.md`.
- `media/film/stills/newcastle/01-pre-dawn-beach.png`, `02-first-light-ridge.png` and `04-midday-beach.png` — **internal film reference stills** (generated 5 August 2026). AI-generated with the built-in OpenAI image generation tool, grounded in Colin Park's real photograph "Beach and old groynes with view towards Newcastle, Co Down" (Geograph 7677784, CC BY-SA 2.0). The frames preserve one southwest beach camera position: old groyne posts, low-tide pools and sand, Murlough dune edge and rock armour, distant town skyline and the true Mourne profile. Shots 02 and 04 are atmosphere edits of 01. The old prompt's fictional open surf and enlarged Victorian town are explicitly removed. These remain generated visualisations, not documentary photographs or evidence of exact weather or activity.
- `media/film/stills/newcastle/03-morning-promenade.png` — **internal film reference still** (generated 5 August 2026). AI-generated with the built-in OpenAI image generation tool, grounded in Eric Jones's March 2025 photograph "Public gardens on the Central Promenade at Newcastle" (Geograph 8011492, CC BY-SA 2.0). It preserves the real gardens, railings, path, mature trees, modern lamp columns, breakwater, road, houses and mountain relationship while changing rain, traffic and early-morning light. It does not invent the old prompt's Victorian shop row, bike shop or ornate lamps.
- `media/film/stills/newcastle/05-golden-harbour.png` — **internal film reference still** (generated 5 August 2026). AI-generated with the built-in OpenAI image generation tool, using Eric Jones's 2019 Newcastle Harbour photographs (Geograph 6138550 as the primary camera position and 6138558 as a boat-and-wall reference, CC BY-SA 2.0). It preserves the strongly tidal low-water basin, grounded boats, harbour walls, houses and steep wooded mountain instead of replacing them with boats floating on generic calm water.
- `media/film/stills/newcastle/06-dusk-amusements.png` — **internal film reference still** (generated 5 August 2026). AI-generated with the built-in OpenAI image generation tool, grounded in Eric Jones's October 2025 photograph "Kent Amusements overlooking the Central Promenade, Newcastle" (Geograph 8170874, CC BY-SA 2.0). It preserves the current red-and-grey façade, fascia, glass frontage, yellow accessibility ramp, signs, road and perspective while changing only traffic, rain and blue-hour light. It intentionally uses a separate real camera position from 03 rather than inserting a fictional arcade into the promenade gardens. All six Newcastle outputs were cropped without content addition and normalised to 1600×900. Full source roles and attribution: `research/film/stills/newcastle/sources/README.md`.

Every page carrying one of these labels it as generated on the page itself.

- `donard-hotel-exterior-visualisation.jpg` — **in use.** AI-generated faithful
  visualisation based on Eric Jones's 24 March 2023 photograph of The Donard's
  Main Street facade, licensed CC BY-SA 2.0 and retained at
  `media/concepts/donard-hotel/evidence/source-eric-jones-2023.jpg`.
  The prompt preserved the brick facade, corner turret, roofline, window rhythm,
  perspective and neighbouring edges; it raised the winter shutters, removed
  parked cars and changed the light to a clear late-summer afternoon. The first
  viewport labels it a faithful visualisation and links both the source and
  licence.
- `castle-farm-weekly-box-faithful.webp` — **not in use since 5 August 2026.** AI-generated faithful visualisation based on Castle Farm's published mixed-box photograph retained at `media/concepts/castle-farm/evidence/castle-farm-box.jpg`. Replaced on the concept by `castle-farm-weekly-table-illustration.png` when move 4 made the week's table the theatre; still held as the earlier box-still reference.
- `dundrum-inn-faithful-exterior.jpg` — **in use.** AI-generated faithful visualisation based on the Inn's own exterior hero photograph, downloaded from its GuestDiary CDN on 26 July 2026 and held privately at `.tmp/concept-subject-references/dundrum-inn-exterior-reference.jpg`. The prompt preserved the yellow-and-black terraced façade, shopfront, roof and window rhythm, blue-edged awning, hanging sign, benches, barrels, baskets, toucan feature and neighbouring blue/purple fronts. It changed only lighting, minor street clutter and framing; it expressly forbade an invented bay view, mountains, garden, hotel extension or new architecture. The concept labels the image as generated in the first viewport and its alt text repeats the reference boundary. The rejected first attempt (`dundrum-inn-hero-generated-v1.png`) invented a cream country inn and false bay setting and was removed.
- `dundrum-inn-faithful-exterior-blue-hour.jpg` — **in use** (1 August 2026).
  AI-generated blue-hour sibling of the faithful exterior visualisation above,
  made for the concept's day-part hero. The reference was that existing daytime
  plate rather than the original GuestDiary photograph, so the same reference
  boundary and prohibitions carry over — no invented bay view, mountains,
  garden, hotel extension or new architecture — and the façade, awning, signs,
  benches, barrels, baskets, toucan and neighbouring fronts stay fixed between
  day parts. The prompt changed only the sky, street light and warm interior
  glow, and expressly forbade people or new signage. The second frame changes
  atmosphere only and never represents whether the bar is open: it is
  decorative, carries an empty alt, and sits behind the same first-viewport
  generated-image disclosure as the daytime plate, which names the blue-hour
  state. Responsive WebP at 640 and 1265.
- `hugh-mccanns-faithful-room.jpg` — **in use.** AI-generated faithful visualisation based on the venue's own dining-room photograph from its public site, downloaded on 27 July 2026 and held privately at `.tmp/hugh-reference-venue.jpg`. The prompt preserved the broad window bays, room scale, table settings, garden character and Mourne mountain profile while forbidding people, invented architecture, a ballroom, ceremony dressing, a terrace or a sea view. The concept labels the image as a faithful visualisation in the first viewport and its alt text repeats the reference boundary.
- `hugh-mccanns-faithful-room-dusk.jpg` — **in use** (4 August 2026). AI-generated dusk sibling of the faithful room visualisation above, edited from the existing daytime plate so the broad window bays, table settings, garden edge and Mourne profile stay fixed. The prompt changed only the time of day and warm interior illumination, and forbade people, new furniture, ceremony dressing, signage, terrace, sea view or extra windows. The page keeps the daytime plate as its no-JS and reduced-motion default, then swaps to dusk during the visitor's local evening hours; both states carry the same faithful-visualisation boundary in alt text and the visible caption.
- `hugh-mccanns-where-your-day-happens.jpg` — **in use** (4 August 2026). AI-generated illustrative hand-drawn geography plate showing only the published relationship between Hugh McCann's on Central Promenade, the Secret Garden, the Mourne Mountains, Dundrum Bay, Little Haven and The Avoca Hotel. It is an indicative drawing rather than a survey: no scale, route time, street network, extra building, garden, terrace or unsupported sightline is claimed. The page labels it "Indicative · not a survey" and repeats the boundary in alt text.
- `media/held/concepts/hotel-enniskeen/time-travel-v1/` — **in use** from 15 October 2026 as the home hero of the private Enniskeen concept (`/for/enniskeen-dysn/` and `-blue/`); first held as an internal exploration the same day. Six exactly aligned photographic treatments (`frame_01.png` through `frame_06.png`) and a silent 17-second, 1536×1024, 30fps H.264 film (`enniskeen-through-time.mp4`), with a GIF preview. The built-in imagegen tool produced `master.png` using the hotel's existing oval photographic logo from `https://enniskeenhotel.co.uk/images/Enniskeen%20Logo.png` (retained as `source-logo.png`) as the architectural reference. Prompt: create one full rectangular contemporary photographic interpretation; remove the oval, extend the scene naturally, retain the turret, roof, chimneys, window layout, ivy, lawn slope and camera angle; no people, cars, text or branding. FFmpeg applies six photographic treatments to that single master, from soft archival monochrome through contrasty monochrome, faded early colour, warm film and nineties colour print to contemporary colour. Frozen grain and identical geometry avoid flicker and architectural drift. Five 1.6-second crossfades connect the frames; the final image holds for 3.4 seconds. The local `render.mjs` and `treatments.json` record the exact filters and timing. These are simulated photographic eras, not authentic historical photographs or verified present-day documentation. Any guest-facing use needs visible generated-media disclosure. Video frames were visually inspected and browser playback checked. Deployed derivatives in `public/media/concepts/hotel-enniskeen/`: `enniskeen-through-time.mp4` (1280 wide, H.264, silent, faststart) and its VP9 `.webm`, `enniskeen-through-time-start.jpg` (first frame, the poster) and `enniskeen-through-time-end.jpg` (last frame, the present-day treatment) with its WebP derivatives. The end frame is the still for no-JS and reduced-motion visits; the film plays once over it and stops there, with a pause control. The visible caption reads "Through the years"; the disclosure is the "Imagery is AI-generated" line at the foot of every page, since the passage from monochrome to colour over one identical view shows itself as a treatment of one picture rather than a set of archive photographs. The header and footer logo of the concept, `public/media/concepts/hotel-enniskeen/enniskeen-logo.png`, is a copy of `source-logo.png`: the hotel's own logo from its current site, not generated, so the header rhymes with the film's opening frame. It replaces the drawn `EnkMark` in the header and footer; the favicon is still the drawn `/brand/enniskeen-mark.svg`.

- `enniskeen-faithful-house.png` — **in use.** AI-generated faithful visualisation based on a reference photograph of the real Enniskeen Country House Hotel. The prompt preserved the painted-render gabled façade, turret, chimney placement, window rhythm and ivy while removing parked cars and a streetlamp.
- `enniskeen-faithful-house-dawn.jpg` and `enniskeen-faithful-house-dusk.jpg` —
  **retired from the hero on 15 October 2026**, when the time-travel film
  replaced the day-part swap; deleted from `public/` the same day with their WebP derivatives. Made 31 July 2026. AI-generated faithful visualisations of the same
  view as `enniskeen-faithful-house.png`, at first light and at dusk, made for
  the concept's day-part hero. The reference was the existing
  `enniskeen-faithful-house.png` plate rather than the original photograph, so
  the three frames share one composition and the house does not appear to move
  when the hero swaps. The prompts preserved the painted-render gabled façade,
  conical slate turret and weathervane, chimneys, window rhythm and ivy, and
  changed only light and atmosphere — dawn mist and unlit windows; dusk sky
  with warm domestic lamplight in the lower windows. Both expressly forbade
  architectural change, people, cars, signage, exterior floodlighting and
  invented grounds. Delivered as PNG and converted to JPEG so the responsive
  WebP derivatives generate. Each variant carries its own
  "Provisional visualisation" caption on the page, and the daytime plate
  remains the pre-script state. Prompts and boundary: `research/concepts/hotel-enniskeen/enniskeen-day-part-hero-brief.md`.
- `enniskeen-hero-video-source.png` — **held, not in use.** AI-generated
  weather-only edit created 9 August 2026 for a near-static atmospheric-loop
  capability test. The in-use faithful dawn plate was the edit target; the
  generation refined only the mist into two thin ribbons over the left lawn
  and distant trees. The house architecture, grounds, camera, dawn light and
  empty windows retain the faithful dawn plate's boundary. Generated with the
  built-in image tool at 1821 × 864. Record any video derivative separately,
  strip its audio and keep the existing dawn still as the reduced-motion
  fallback.
- `enniskeen-faithful-room6.png` — **in use.** AI-generated faithful visualisation based on the hotel's reference photograph of Room 6's distinctive matching pink basin and bath. The prompt preserved the fixture colour, forms and chrome cross-head tap arrangement and forbade invented luxury features.
- `bucks-head-faithful-hearth.png` — **in use.** AI-generated faithful visualisation based on the pub's reference photograph of its real hearth. The prompt preserved the rounded arch, brick chimney breast, stove, antlers, wall colours, seating and floor materials while forbidding redesign or invented amenities.
- `bucks-head-hero-video-source.png` — **in use.** AI-generated
  edit created 9 August 2026 as the source frame for a restrained hearth-loop
  experiment. The in-use `bucks-head-faithful-hearth.png` was the edit target;
  the generation changed only the existing stove from dark to a small fire
  visible behind its closed glass door. The rounded arch, brick chimney
  breast, antlers, wall colours, lighting, seating, shelving, floor and empty
  room remain based on that faithful visualisation. Generated with the
  built-in image tool at the original 992 × 1586 dimensions. It is the poster
  and reduced-motion fallback for the hero video.
- `bucks-head-hero.{mp4,webm}` — **in use.** Ten-second image-to-video
  derivative of the source above, added 9 August 2026 after review found the
  room stable and the low fire naturally contained behind the stove glass.
  It loops in the hero; both web files are stripped of audio. The visible
  in-frame generated-scene label covers the generator mark while preserving
  explicit disclosure.
- `enniskeen-generated-estate.jpg`, `enniskeen-generated-balcony.jpg`,
  `enniskeen-generated-afternoon-tea.jpg`, `enniskeen-generated-walker.jpg`,
  `enniskeen-generated-restaurant.jpg` and `enniskeen-generated-lounge.jpg` —
  **in use.** AI-generated illustrative visualisations. Unlike the `-faithful-`
  files above, these were not made from a reference photograph of the hotel:
  they depict generic country-house and Mourne estate scenes, which their alt
  text states ("a fictional country house in a wooded Mourne estate"). They
  carry no claim to show the real property, its rooms or its grounds. Recorded
  28 July 2026 from the repository's own `generatedVisuals` definitions in
  `src/concepts/hotel-enniskeen/content.ts` after the journey suite found them rendered with
  no provenance entry; confirm the generation details before relying on this
  record for a sourcing claim.
- `scopers-generated-chicken-burger.jpg`, `scopers-generated-loaded-fries.jpg`,
  `scopers-generated-carrots.jpg`, `scopers-generated-bread.jpg`,
  `scopers-generated-counter.jpg` and `scopers-generated-supper-table.jpg` —
  **in use.** AI-generated illustrative visualisations, generated 31 July 2026
  to the prompts in `research/concepts/scopers/scopers-image-brief.md` and delivered as 1402x1122
  PNGs, converted to JPEG for the site (originals held outside the repo at
  `.tmp/scopers-source-images/`). Unlike the `-faithful-` files elsewhere in
  this record, **none was made from a reference photograph** of Scopers, their
  food or their premises: they depict the *kind* of dish, counter and
  supper-club table described, not the real ones. The dish names and
  descriptions beside them are quoted from Scopers' own public Instagram
  captions, read 31 July 2026 — the words are theirs, the pictures are not.
  That boundary is carried in the lightened register settled 31 July 2026:
  each generated plate is captioned as a riff on the bar's own post, the
  concept banner states the imagery is AI-generated, and the case study's
  Sources & limits block says it in full. The prompts forbade faces,
  hands, logos, text and any recognisable Dundrum premises. The bar's own
  photography stays off the public site by the privacy decision of 31 July 2026
  and is reserved for personal outreach material.
- `risograph-chicken-burger.jpg`, `risograph-chicken-burger.mp4` and
  `risograph-chicken-burger.webm` — **in use.** AI-generated risograph-style
  illustration of the buttermilk chicken burger (dish and caption from the
  bar's 14 March Instagram post) plus a four-second animated loop made from
  it, delivered 7 August 2026 to the menu-cover spec in
  `research/concepts/scopers/scopers-image-brief.md` §7 and chosen over the
  photoreal macro originally specced there — an illustration is its own
  disclosure. Not a depiction of the real dish. The still is the midday
  day-part hero on `/concepts/scopers/` and the video's poster; the loop
  plays only in that frame, is stripped of audio, and falls back to the
  still under `prefers-reduced-motion`. The 1536x1024 PNG master
  (`risograph-chicken-burger.png`) sits alongside as the print-resolution
  source; webp derivatives and the webm are pipeline products of the jpg
  and mp4.
- `scopers-hero-video-source.png` — **held, not in use.** AI-generated
  photoreal source frame created 9 August 2026 for a quieter alternative to
  the in-use risograph hero loop. The generated
  `scopers-generated-chicken-burger.jpg` was supplied as a dish reference;
  the wide pass composition, spoon and anonymous partial hand are newly
  generated. It depicts the kind of buttermilk chicken burger described in
  Scopers' public post, not the real dish, premises, chef or service. Generated
  with the built-in image tool at 1672 × 941. If a video derivative ships,
  record it separately here, strip its audio and retain the concept's visible
  generated-media disclosure.
- `castle-farm-produce.jpg` — **not in use since 5 August 2026.** AI-generated.
  It was cropped by CSS to a 190×43 window and shown as the concept's wordmark
  in the page header, so the visible slice read as a brand mark rather than as
  photography. It was never the farm's own mark, which is why the elevation
  retired it: `research/concepts/castle-farm/castle-farm-elevation-brief.md`
  asks for plain type until the farm's production wordmark is cleared. Recorded
  28 July 2026 after the journey suite found it rendered with no provenance
  entry; withdrawn from the page 5 August 2026.
- `enniskeen-generated-house.jpg` and `enniskeen-generated-bath-green.jpg` —
  **held, not in use.** Two more of the AI-generated *illustrative* Enniskeen
  visuals described in the `enniskeen-generated-*` entry above, dropped from
  `src/concepts/hotel-enniskeen/content.ts` by the 25 July 2026 public pass and
  never re-wired. Like their siblings they were not made from a reference
  photograph and depict a generic country house and bathroom, so neither may
  ever be captioned as the hotel's own property or its rooms. Held rather than
  deleted because Enniskeen is the batch-two flagship and its `generatedVisuals`
  set is still being chosen; recorded 6 August 2026. Confirm the generation
  details before relying on this record for a sourcing claim.
- `hotel-enniskeen-outreach-reel.{mp4,webm}` — **held, not in use.** A short
  reel assembled by `tools/capture/capture-concept-media.mjs` for the Enniskeen
  outreach one-sheet, which ships as a printed PDF and shows no video. Nothing
  on the site has ever referenced it. Held because the Enniskeen outreach
  conversation has not happened yet and a reel is the obvious thing to want on
  a phone during it; recorded 6 August 2026. It is assembled from the concept's
  own generated and faithful visuals, so the disclosure that governs them
  governs it.
- `painted-earth-originals-after.jpg` — **held, not in use.** An after-state
  capture of the Painted Earth originals view, superseded by the 6 August 2026
  elevation (makers' roll, handover, waiting list) before it was ever wired to
  a page. Held because the concept is public and this is a capture of the
  studio's own concept rather than of anyone's live site; recorded 6 August
  2026. It shows the drawn placeholder tiles, so it must never be presented as
  the gallery's artwork.
- `enniskeen-faithful-room9.png` — **not in use since 26 July 2026.** AI-generated faithful visualisation based on the hotel's reference photograph of Room 9's compact beige-tiled en-suite. The prompt preserved the wall-mounted basin, mirror, magnifying mirror and towel-ring arrangement and forbade an invented bath or spa setting.
- `cupla-faithful-visualisation.jpg` — **in use** on `/concepts/cupla/` again since 5 August 2026, having dropped off the route in the repo restructure. AI-generated faithful visualisation based on the photographed frontage at 105 Main Street, Dundrum. The source reference was an August 2024 Google Maps user photo; the prompt forbade invented seating, people, products or amenities. Verified feature by feature against the reference in the 25 July 2026 review: same three-bay white-render frontage with navy joinery, same CÚPLA fascia board with the Facebook and Instagram glyphs, same hanging baskets, window boxes and "CÚPLA COFFEE SHOP Est. 2024" door decal.
  **Rights position (recorded 5 August 2026, the question the July review left open).** The reference photograph is a third-party Google Maps user photo, held privately at `.tmp/concept-subject-references/cupla-exterior-google-2024.jpg` and never published, redistributed or shipped. No licence to it has been obtained, and the studio does not hold one. The visualisation is a close derivative of that specific photograph of a building elevation visible from a public street, and it is used on an internal, `noindex` concept route and in the concept's own case-study comparison. That is the position as it stands, not a clearance: **before any external use — client pitch material, print, or any surface outside the concept routes and their case study — either the photographer's permission is obtained, or the image is replaced by a visualisation generated from a reference the studio owns.** The generation boundary above still applies: nothing in the frame is invented.
- `cupla-twin-cups.png` — **in use on `/concepts/cupla/` since 5 August 2026; generated as the A12 image-to-video source still.** AI-generated illustrative still of two identical petrol-blue ceramic cups and oat saucers, with matching caramel coffee fill levels on a plain oat table. The existing frontage visualisation was supplied as a palette reference only; the prompt explicitly excluded its shopfront, lettering, flowers, architecture and logos. The image stages the verified twins motif symbolically and does not depict the owners, premises, products or current menu. Generated with the built-in image tool, then centre-cropped to an exact 16:9 frame. The concept banner and the image's own caption visibly disclose its generated origin. The `-640.webp` and `-1265.webp` files are responsive derivatives of the PNG master.
- `mourne-cycles-faithful-visualisation.jpg` — **not in use since 26 July 2026.** AI-generated faithful visualisation based on an April 2026 Mourne Cycles customer photo. The prompt preserved the photographed bicycle, red fence, paving and numbered blue bin while forbidding invented shop, rider, trail or product context. The reference evidences the bicycle and its surroundings only, not the ownership of the yard, so neither the caption nor the alt text called the fence the shop's own premises (corrected 25 July 2026 after the re-review flagged the alt text as an unsourced premises claim).
- `mourne-cycles-bike-electric.jpg`, `mourne-cycles-bike-road.jpg` and `mourne-cycles-bike-mountain.jpg` — **in use.** AI-generated illustrative bike-category visuals added 31 July 2026 for the Electric, Road and Mountain terrain panels. They show the kind of bike and riding context named by each panel, not stock held by the shop or its premises; no product model, price or availability claim is attached to them.
- `mourne-cycles-hero.jpg` — **in use.** AI-generated illustrative landscape visual added 31 July 2026 for the concept's hero. It is a drawn riding context for the Mourne/Castlewellan route, not a photograph of the shop, its premises or a specific current trail condition.
- `mourne-cycles-hero-video-source.png` — **in use.** AI-generated
  illustrative source frame created 9 August 2026 for a possible short hero
  loop. The in-use `mourne-cycles-hero.jpg` was supplied as a visual reference
  for its cool overcast light, forest texture, muted grade and Mourne setting;
  the composition and anonymous rider are newly generated. It does not depict
  a customer, shop premises, a stocked bike or a specific current trail
  condition. Generated with the built-in image tool at 1672 × 941. It is the
  hero poster and reduced-motion fallback.
- `mourne-cycles-hero.{mp4,webm}` — **in use.** Six-second image-to-video
  derivative of the source above: the anonymous rider crosses the locked-off
  trail view and exits behind the edge trees. Added 9 August 2026 after review
  found stable landscape geometry, coherent bicycle movement and a quiet loop
  point. Both web files are stripped of audio. The visible in-frame
  generated-scene label covers the generator mark while preserving explicit
  disclosure.

## Third-party photographs

Credited publicly in `public/media/place/ATTRIBUTION.md`. Status here.

- `mournes-newcastle.jpg`, `businesses-main-street-dundrum.jpg`, `main-street-1.jpg`, `houses.jpg`, `boats-moored-at-newcastle-harbour.jpg`, `central-promenade.jpg` — **in use** on the public site.
- `kent-amusements-exterior-2023.jpg` — **not in use since 26 July 2026.** Still held, so its CC BY-SA 2.0 credit stays in the public file.
- `donard-veterinary-exterior-2023.jpg` — **not in use since 26 July 2026.** Still held, so its CC BY-SA 2.0 credit stays in the public file.
- `source-eric-jones-2023.jpg` — **source for an in-use visualisation.** Eric
  Jones, “The Main Street facade of the Donard Hotel,” 24 March 2023, CC BY-SA
  2.0. The public concept credits the photographer and licence beside the hero;
  the source file is held under
  `media/concepts/donard-hotel/evidence/`, not shipped as concept
  photography.

## Withdrawn from the deploy boundary, still held

Moved out of `public/` on 31 July 2026 and held under
`research/evidence/<slug>/`. All of these were businesses' own
photographs that no concept referenced any more, so they were being served at
guessable production URLs for no purpose — against the 31 July privacy
decision that the public site carries AI imagery only and a business's own
photographs are reserved for personal outreach. The masters are kept because
outreach material and future faithful visualisations still need them; the
`-640.webp` and `-1265.webp` derivatives were deleted rather than moved, since
they regenerate from the master with `pnpm optimize:media`.

Being out of `public/` stops them being served from here on. Git history was
rewritten on 31 July 2026 to drop the earlier `public/` copies, the mistaken
`evidence/` commit, and historical versions of the scored datasets — see
`docs/adr/0003-master-storage-and-history-purge.md`. That does not undo clones
or caches from the public period.

- **Enniskeen, 19 photographs** — `enniskeen-aerial`, `-afternoon-tea`,
  `-balcony`, `-bedroom`, `-bencrom-walker`, `-bike-hire`, `-dining-fire`,
  `-entrance`, `-gardens`, `-house`, `-lawn-view`, `-lounge`, `-mournes`,
  `-oak-restaurant`, `-old-house`, `-picnic-sign`, `-room6-bathroom`,
  `-room9-bathroom`, `-terrace-view`. The hotel's own published photography,
  harvested with the rest of its site on 23 July 2026. `enniskeen-house.jpg`
  is the reference behind `enniskeen-faithful-house.png`; the room and
  interior frames are the references behind the faithful Room 6 and Room 9
  visualisations. Held at
  `media/concepts/hotel-enniskeen/evidence/`.
- `bucks-head-hearth.jpg` — the pub's own hearth photograph, copied from its
  public site, and the reference behind `bucks-head-faithful-hearth.png`. The
  v1.1 evidence note already recorded that public-use permission was never
  documented, which made its presence in `public/` the weaker position. Held
  at `media/concepts/bucks-head/evidence/`.
- `castle-farm-box.jpg` — Castle Farm's published mixed-box photograph, the
  reference behind `castle-farm-weekly-box-faithful.webp`. Held at
  `media/concepts/castle-farm/evidence/`. The sourcing sentence in
  the Generated imagery entry above was updated to the new path in the same
  commit.

## Withdrawn

- `mourne-cycles-ebike.jpg` — **deleted 31 July 2026.** Trek dealer marketing
  photography of an electric bike, the same class of asset as
  `mourne-cycles-trail.jpg` below and reused from the same source with no
  recorded licence. It was missed by the 25 July removal and sat unreferenced
  in `public/` for six days afterwards, so the claim that the 25 July deletion
  "cleared the only outstanding asset-rights blocker on that concept" was not
  quite true when written. Deleted rather than held: unlike a business's own
  photograph there is no legitimate future use for it here.
- `mourne-cycles-trail.jpg` — **deleted 25 July 2026.** Trek/Bontrager dealer marketing photography reused from the shop's own site, used decoratively at 20% opacity behind a hire panel with no recorded licence. Removing it cleared the only outstanding asset-rights blocker on that concept. The Mourne Cycles case study went on claiming the concept reused this imagery until 26 July 2026.

### Journey captures — deleted 6 August 2026

Seventeen groups, 51 files, 5.5 MB. Every one is a capture of a real
business's own live website, made for a before/after journey comparison, that
no page had referenced for days or weeks. They were found when the orphan scan
was made fatal (`PLAN.md` section 1c) — the scan itself had been running
nowhere since 4 August, so nothing reported them.

Deleted rather than held, because holding was the weaker of the two outcomes
`PLAN.md` section 6.1 allows. A screenshot of a named business's website, used
by nothing, still answers at a guessable production URL. The Buck's Head
captures document a site the business is in the middle of replacing, and the
Murdock Brothers pair belongs to a concept with no public transformation page
at all. The evidence they were made from is unaffected —
it lives under `media/concepts/<slug>/evidence/` per ADR-0003, and the walk
counts they support are quoted from `research/pipeline/verifications.json` and
`.scratch/renders/`, not from these files.

Git first-appearance dates are not capture dates for anything here: the history
purge of 31 July 2026 (ADR-0003) rewrote every earlier commit, so a blob that
predates it reads as added that day. Dates below are given only where a source
outside git records them.

- `scopers-journey-hours-before-{1,2}`, `-hours-after-{1,2}`,
  `-supper-before-{1,2,3}`, `-supper-after-{1,2}` (nine groups) — frames from
  the phone walk of Scoper's public Facebook and Instagram pages, and of the
  concept beside them. `research/pipeline/verifications.json` dates that walk
  to 31 July 2026 and holds its counts; the frames are in
  `.scratch/renders/scopers-journey/2026-07-31/`.
- `bucks-head-journey-before`, `-journey-after` (mp4/webm) and
  `bucks-head-menus-before` — the booking and menu journeys on
  `thebucksheaddundrum.com`. The pub replied on 3 August 2026 that a
  replacement site is already built and waiting on accommodation readiness, so
  these capture a site that is about to stop existing. The still frames the
  Buck's Head one-sheet uses (`bucks-head-journey-booking-*`) are referenced
  and stay.
- `donard-veterinary-appointments-before`, `hotel-enniskeen-rooms-before`,
  `mourne-cycles-hire-before` — single before-captures, each dropped when its
  concept was reworked on 1 August 2026.
- `murdock-brothers-before`, `-after` — before/after pair for a concept that
  has no public transformation page.

## Concept essence production seeds — approved for publication

Generated 10 August 2026 with the built-in OpenAI image tool and held under
`media/concepts/*/essence-media/`. The set contains ten 16:9 film source
stills and nine complete composition-matched sequences totalling thirty-four
frames. The Cúpla seed is a research copy of the already recorded
`media/held/concepts/cupla/cupla-twin-cups.png`; the other forty-three images
were generated for this brief. The prompts and direct asset links are owned by
`research/concept-essence-media-brief.md`.

For each sequence, the opening composition was generated from its complete
prompt and each later frame was edited from the preceding image to retain the
camera, layout, materials and visual language. Workspace copies were
centre-cropped to 1664 × 936; uncropped generation masters remain in Codex's
generated-image store. The project owner reviewed the complete set and
approved it for publication on 10 August 2026. These remain generated
illustrations, not documentary photographs or evidence of real premises,
products, people, routes, projects, patients, stock, menus or results. The
indicative maps and views are not surveys. Guest-facing use needs a visible
generated-media disclosure and the normal factual, crop and reduced-motion
checks.

Publication copies were made on 10 August 2026 as quality-88 JPEG masters at
`public/media/concepts/<slug>/essence-video-seed.jpg` and
`public/media/concepts/<slug>/essence-sequence-*.jpg`. They are rendered by the
shared `EssenceMedia` section on eighteen concept home pages, with an adjacent
visible generated-media label and user-controlled sequence navigation. Cúpla
continues to use its established twin-cup section, now with the approved still
as the poster for its essence film rather than publishing a duplicate section.

Three owner-supplied generated films were reviewed and integrated on 10 August
2026. Their supplied AAC tracks were removed for silent page playback; the
H.264 video streams were copied without visual re-encoding and moved to the
start of each MP4 for fast loading. Responsive WebM alternatives are generated
by the normal media optimiser. All three use the approved still as their
poster and reduced-motion frame, carry an adjacent visible AI-generated-film
disclosure, and provide an explicit play/pause control.

- `media/held/concepts/cupla/essence-twin-pour.mp4` — six seconds, 1920 ×
  1080; supplied as
  `/Users/cobro/Downloads/Steel_jugs_pouring_steamed_milk_202608100849.mp4`.
- `public/media/concepts/scopers/essence-whole-carrot.mp4` — eight seconds,
  1280 × 720; supplied as
  `/Users/cobro/Downloads/Stop-motion_carrot_food_film_202608100959.mp4`.
- `media/held/concepts/donard-hotel/essence-open-newcastle.mp4` — eight
  seconds, 1280 × 720; supplied as
  `/Users/cobro/Downloads/Curtains_opening_to_reveal_Newca…_202608100958.mp4`.

## Two-day media sprint research masters — held outside public

Generated 9–10 August 2026 with the built-in OpenAI image tool and held under
`media/media-sprint/masters/`. These are synthetic prototype or general
studio research ingredients, not evidence about a real business, customer,
stock level, route, current condition or commercial result. The job prompts,
reference roles, dimensions and advance/reserve decisions live beside them in
`research/media-sprint/jobs/`; `research/media-sprint/MANIFEST.md` owns the
batch boundary. None is guest-facing or referenced from `src/`.

- **Studio object theatre:** `T04-corrected-poster-v1.png`,
  `X18-reworked-before-v1.png`, `X18-reworked-after-v1.png`,
  `T05-bell-no-clapper-reference-v1.png`,
  `T05-bell-no-clapper-reference-v2.png`. The first removes generated clock
  marks from a generalised opening-hours scene. The X18 pair is a blank
  paper-envelope metaphor for showing a change before a decision. T05 is a
  16:9 clay-object-theatre video reference: one brass counter bell and waiting
  boots in front of an unanswered telephone, empty chair and lamp. T05 v2 is
  the selected reference with the lamp off; v1 is reserve because the lit lamp
  spent the scene's final response beat in the opening frame. No named
  business or realised result is represented. Existing extracted frames in
  the same folder are references, not new generated masters.
- **Synthetic owner-operating-page:** `weekly-offering-source-v1.png`,
  `week-reset-source-v2.png`, `packing-requests-source-v1.png`,
  `next-week-blank-source-v1.png`, `open-week-finite-row-source-v1.png`,
  `close-consequence-source-v1.png`. A fictional weekly food business shown on a
  cool-steel working surface. No menu, stock, order or fulfilment is real.
  `week-reset-source-v2.png` remains reserve-only because a faint generator
  trace survived cleanup; the other three advanced as source ingredients.
- **Synthetic impossible local website:**
  `reflective-elevation-material-source-v1.png`,
  `high-ground-settled-source-v1.png`, `street-settled-source-v1.png`,
  `descent-settled-source-v1.png`, `workshop-settled-source-v1.png`,
  `bench-to-terrain-transition-source-v1.png`,
  `forest-settled-source-v1.png`. These use
  a reflective bicycle-tape elevation instrument across fictional workshop
  and mineral scenes. They own material and pacing exploration only. They are
  not terrain data, a route, a survey, safety advice, current conditions, a
  real workshop or evidence of stock/services.

Any future guest-facing use needs a visible generated-media disclosure, live
DOM copy, and the normal reduced-motion and publication checks. The impossible
site's actual elevation must remain derived from attributed source data rather
than from these plates.

### Studio sprint selections published as illustrations and films — 10 August 2026

Four approved studio object-theatre still derivatives are in use on
`/where-it-fails/`:

- `public/media/studio/login-at-the-door-settled.png`, copied from
  `media/media-sprint/masters/studio-film/T01-existing-final.png`;
- `public/media/studio/are-you-open-settled.png`, copied from
  `media/media-sprint/masters/studio-film/T04-corrected-poster-v1.png`;
- `public/media/studio/show-the-change-closed.png` and
  `show-the-change-open.png`, copied from the matching
  `X18-reworked-{before,after}-v1.png` masters.

Five silent public page trials were prepared on 10 August 2026:

- `public/media/studio/login-at-the-door.{mp4,webm}`, derived from
  `media/film/clips/studio/T01-login-at-the-door.mp4`;
- `public/media/studio/are-you-open.{mp4,webm}`, the corrected T04 edit that
  resolves onto the numeral-free settled frame;
- `public/media/studio/bell-no-clapper.{mp4,webm}`, derived from
  `media/film/clips/studio/T05-bell-no-clapper.mp4`, with
  `bell-no-clapper-settled.png` extracted from its final half-second. The
  research master was generated from `T05-bell-no-clapper-reference-v2.png`;
  its generated audio is retained only in research and removed from public
  delivery;
- `public/media/studio/best-thing-hidden.{mp4,webm}`, derived from
  `media/film/clips/studio/T07-best-thing-hidden.mp4`, with
  `best-thing-hidden-settled.png` extracted from its final half-second;
- `public/media/studio/swap-test.{mp4,webm}`, derived from
  `media/film/clips/studio/T10-swap-test.mp4`, with
  `swap-test-settled.png` extracted from frame 120 at 5.00 seconds. The public
  edit ends on that seated nameplate and excludes the incorrect movement in
  the source's final three seconds.

All five use the settled poster as the default and reduced-motion experience;
the page requests no video source until the visitor presses “Watch the scene.”
The compact “AI-made” corner mark on each player is the visible generated-media
disclosure. T07 retains its intake clarity caveat, and T10 remains supporting
material beneath the interactive swap test rather than a replacement for it.

They depict general synthetic object theatre, no named business, owner,
customer or realised result. The X18 pair remains labelled as a synthetic
paper study. The five films use the compact disclosure described above; T04
is the one corrected motion edit. Source hashes and job prompts remain in the
media-sprint records.

### Reusable tactile transition components

Also generated 9 August 2026 with the built-in OpenAI image tool and held under
`media/media-sprint/masters/transition-components/`:

- `paper-to-steel-reveal-source-v1.png` — blank fibrous paper curling away
  from a cool steel plane, intended as a draft/live wipe or compositing mask;
- `brass-rail-reversal-source-v1.png` — three blank tabs on a bounded brass
  rail, intended as a reversible state-transition ingredient;
- `inspection-aperture-source-v1.png` — the synthetic reflective elevation
  instrument passing through a black mechanical light slot, intended as a
  chapter/scale handoff mask.

They depict no location, business, owner, customer, product, testimony or
result. They are research-only material plates, not interface screenshots or
evidence. Their job prompts and reviews live in `research/media-sprint/jobs/`.


## First-50 ten publish — 23 August 2026

Ten built concept grafts published to the public transformations index.

### Generated concept plates (guest-disclosed)

- `media/held/concepts/bear-necessities/party-moment.jpg` — generated concept plate of a child with their newly made teddy bear and adoption certificate at a party; disclosed on the concept banner. Not a photograph of a real child or customer party.
- `media/held/concepts/bear-necessities/workshop-table.jpg` — generated concept plate of a teddy bear workshop table setup with plush skins, hearts, shirts, and certificate scrolls; disclosed on the concept banner. Not a photograph of the premises or stock.
- `media/held/concepts/bear-necessities/machine.jpg` — generated concept plate shipped with the Day 1/Day 2 graft; disclosed on the concept banner. Not a photograph of the premises or stock.
- `public/media/concepts/arley-house/morning-door.jpg` — generated concept plate of the morning doorway with bicycles and floorboards; disclosed on the concept banner. Not a photograph of the premises or stock.
- `media/held/concepts/arley-house/breakfast-table.jpg` — generated concept plate of the breakfast table overlooking the bay; disclosed on the concept banner. Not a photograph of the premises or stock.
- `public/media/concepts/arley-house/windows-dusk.jpg` — generated concept plate shipped with the Day 1/Day 2 graft; disclosed on the concept banner. Not a photograph of the premises or stock.
- `media/held/concepts/armstrong-opticians/frame-wall.jpg` — generated concept plate of the optical choosing wall and consultation counter on Railway Street; disclosed on the concept banner. Not a photograph of the premises or stock.
- `media/held/concepts/armstrong-opticians/eyewear-tray.jpg` — generated concept plate of curated frames and optometry dispensing tools; disclosed on the concept banner. Not a photograph of the premises or stock.
- `media/held/concepts/armstrong-opticians/consulting-room.jpg` — generated concept plate of the quiet consulting suite on Railway Street; disclosed on the concept banner. Not a photograph of the premises or stock.
- `media/held/concepts/armstrong-opticians/calm.jpg` — generated concept plate shipped with the Day 1/Day 2 graft; disclosed on the concept banner. Not a photograph of the premises or stock.
- `media/held/concepts/irelands-appliance-centre/kitchen.jpg` — generated concept plate shipped with the Day 1/Day 2 graft; disclosed on the concept banner. Not a photograph of the premises or stock.
- `media/held/concepts/villa-vinci/dish.jpg` — generated concept plate shipped with the Day 1/Day 2 graft; disclosed on the concept banner. Not a photograph of the premises or stock.
- `public/media/concepts/conlyn-house/windows-dusk.jpg` — generated concept plate of the Victorian seaside guesthouse with purple door on Central Promenade overlooking Dundrum Bay and the Mournes; disclosed on the concept banner. Not a photograph of the premises or stock.
- `media/held/concepts/binghams-menswear/fitting-session.jpg` — generated concept plate of the fitting scene with herringbone tweed, tailor's tape, shears and chalk on Main Street; disclosed on the concept banner. Not a photograph of the premises or stock.
- `media/held/concepts/binghams-menswear/two-blazers.jpg` — generated concept plate showing the two measured days (junior school blazer and groom's three-piece suit side by side); disclosed on the concept banner. Not a photograph of the premises or stock.
- `media/held/concepts/binghams-menswear/hire-rail.jpg` — generated concept plate of the hire rail and suiting cloths; disclosed on the concept banner. Not a photograph of the premises or stock.
- `media/held/concepts/binghams-menswear/jacket.jpg` — generated concept plate shipped with the Day 1/Day 2 graft; disclosed on the concept banner. Not a photograph of the premises or stock.
- `media/held/concepts/cafe-mauds/dish.jpg` — generated concept plate of fresh Belgian waffles, artisan espresso, and Mauds honeycomb and chocolate ice cream by the Waterfoot promenade window; disclosed on the concept banner. Not a photograph of the premises or stock.
- `public/media/concepts/cocos-adventure-playground/play.jpg` — generated concept plate of the multi-level adventure play kingdom, spiral slides, ball pits, and elevated mezzanine viewing café on Central Promenade; disclosed on the concept banner. Not a photograph of the premises or stock.
- `media/held/concepts/marine-wellness/calm.jpg` — generated concept plate of a calm, sunlit holistic treatment room with a massage bed, folded linen and coastal light; disclosed on the concept banner. Not a photograph of the premises.
- `media/held/concepts/marine-wellness/hands.jpg` — generated concept plate of therapist hands beside warm massage stones and botanical oils on natural linen; disclosed on the concept banner. Not a photograph of the therapists or premises.
- `media/held/concepts/railway-street/railway-street-hero.jpg` — generated concept plate of Third Wave coffee extraction, Kalita pour-over dripper, and flat white on Mourne slate; disclosed on the concept banner. Not a photograph of the premises or menu.
- `media/held/concepts/nikis-kitchen-cafe/nikis-kitchen-hero.jpg` — generated concept plate of traditional skillet fry with soda farl and tea by the promenade window; disclosed on the concept banner. Not a photograph of the premises or menu.
- `media/held/concepts/cafe-67/cafe-67-hero.jpg` — generated concept plate of poached egg sourdough toast and terracotta 3fe coffee cup; disclosed on the concept banner. Not a photograph of the premises or menu.
- `media/held/concepts/birch/birch-hero.jpg` — generated concept plate of oat flat white in seafoam ceramic with cardamom pastry overlooking the misty Mourne coastline; disclosed on the concept banner. Not a photograph of the premises or menu.
- `media/held/concepts/tip-top/tip-top-hero.jpg` — generated concept plate of traditional sweet shop interior with glowing glass jars and brass balance scale; disclosed on the concept banner. Not a photograph of the premises or stock.

### Comparison and share media

- `media/held/concepts/bear-necessities/bear-necessities-before.jpg` — labelled placeholder for the current public presence; not a live-site screenshot.
- `media/held/concepts/bear-necessities/bear-necessities-after.jpg` — capture of the local concept opening screen for the 23 August 2026 publish.
- `media/held/concepts/bear-necessities/bear-necessities-after.mp4` / `.webm` — short hold of that after still (full interactive visit demo not filed).
- `media/held/og/bear-necessities.jpg` — Open Graph share card generated from the workbench route.
- `public/media/concepts/arley-house/arley-house-before.jpg` — labelled placeholder for the current public presence; not a live-site screenshot.
- `public/media/concepts/arley-house/arley-house-after.jpg` — capture of the local concept opening screen for the 23 August 2026 publish.
- `public/media/concepts/arley-house/arley-house-after.mp4` / `.webm` — short hold of that after still (full interactive visit demo not filed).
- `public/media/og/arley-house.jpg` — Open Graph share card generated from the workbench route.
- `media/held/concepts/armstrong-opticians/armstrong-opticians-before.jpg` — labelled placeholder for the current public presence; not a live-site screenshot.
- `media/held/concepts/armstrong-opticians/armstrong-opticians-after.jpg` — capture of the local concept opening screen for the 23 August 2026 publish.
- `media/held/concepts/armstrong-opticians/armstrong-opticians-after.mp4` / `.webm` — short hold of that after still (full interactive visit demo not filed).
- `media/held/og/armstrong-opticians.jpg` — Open Graph share card generated from the workbench route.
- `media/held/concepts/irelands-appliance-centre/irelands-appliance-centre-before.jpg` — labelled placeholder for the current public presence; not a live-site screenshot.
- `media/held/concepts/irelands-appliance-centre/irelands-appliance-centre-after.jpg` — capture of the local concept opening screen for the 23 August 2026 publish.
- `media/held/concepts/irelands-appliance-centre/irelands-appliance-centre-after.mp4` / `.webm` — short hold of that after still (full interactive visit demo not filed).
- `media/held/og/irelands-appliance-centre.jpg` — Open Graph share card generated from the workbench route.
- `media/held/concepts/villa-vinci/villa-vinci-before.jpg` — labelled placeholder for the current public presence; not a live-site screenshot.
- `media/held/concepts/villa-vinci/villa-vinci-after.jpg` — capture of the local concept opening screen for the 23 August 2026 publish.
- `media/held/concepts/villa-vinci/villa-vinci-after.mp4` / `.webm` — short hold of that after still (full interactive visit demo not filed).
- `media/held/og/villa-vinci.jpg` — Open Graph share card generated from the workbench route.
- `public/media/concepts/conlyn-house/conlyn-house-before.jpg` — labelled placeholder for the current public presence; not a live-site screenshot.
- `public/media/concepts/conlyn-house/conlyn-house-after.jpg` — capture of the local concept opening screen for the 23 August 2026 publish.
- `public/media/concepts/conlyn-house/conlyn-house-after.mp4` / `.webm` — short hold of that after still (full interactive visit demo not filed).
- `public/media/og/conlyn-house.jpg` — Open Graph share card generated from the workbench route.
- `media/held/concepts/binghams-menswear/binghams-menswear-before.jpg` — labelled placeholder for the current public presence; not a live-site screenshot.
- `media/held/concepts/binghams-menswear/binghams-menswear-after.jpg` — capture of the local concept opening screen for the 23 August 2026 publish.
- `media/held/concepts/binghams-menswear/binghams-menswear-after.mp4` / `.webm` — short hold of that after still (full interactive visit demo not filed).
- `media/held/og/binghams-menswear.jpg` — Open Graph share card generated from the workbench route.
- `media/held/concepts/cafe-mauds/cafe-mauds-before.jpg` — labelled placeholder for the current public presence; not a live-site screenshot.
- `media/held/concepts/cafe-mauds/cafe-mauds-after.jpg` — capture of the local concept opening screen for the 23 August 2026 publish.
- `media/held/concepts/cafe-mauds/cafe-mauds-after.mp4` / `.webm` — short hold of that after still (full interactive visit demo not filed).
- `media/held/og/cafe-mauds.jpg` — Open Graph share card generated from the workbench route.
- `public/media/concepts/cocos-adventure-playground/cocos-adventure-playground-before.jpg` — labelled placeholder for the current public presence; not a live-site screenshot.
- `public/media/concepts/cocos-adventure-playground/cocos-adventure-playground-after.jpg` — capture of the local concept opening screen for the 23 August 2026 publish.
- `public/media/concepts/cocos-adventure-playground/cocos-adventure-playground-after.mp4` / `.webm` — short hold of that after still (full interactive visit demo not filed).
- `public/media/og/cocos-adventure-playground.jpg` — Open Graph share card generated from the workbench route.
- `media/held/concepts/marine-wellness/marine-wellness-before.jpg` — labelled placeholder for the current public presence; not a live-site screenshot.
- `media/held/concepts/marine-wellness/marine-wellness-after.jpg` — capture of the local concept opening screen for the 23 August 2026 publish.
- `media/held/concepts/marine-wellness/marine-wellness-after.mp4` / `.webm` — short hold of that after still (full interactive visit demo not filed).
- `media/held/og/marine-wellness.jpg` — Open Graph share card generated from the workbench route.
- `media/held/concepts/birch/birch-before.jpg` — labelled placeholder for the current public presence; not a live-site screenshot.
- `media/held/concepts/birch/birch-after.jpg` — capture of the local concept opening screen for the 25 August 2026 publish.
- `media/held/concepts/birch/birch-after.mp4` / `.webm` — short hold of that after still (full interactive visit demo not filed).
- `media/held/og/birch.jpg` — Open Graph share card generated from the workbench route.
- `media/held/concepts/cafe-67/cafe-67-before.jpg` — labelled placeholder for the current public presence; not a live-site screenshot.
- `media/held/concepts/cafe-67/cafe-67-after.jpg` — capture of the local concept opening screen for the 25 August 2026 publish.
- `media/held/concepts/cafe-67/cafe-67-after.mp4` / `.webm` — short hold of that after still (full interactive visit demo not filed).
- `media/held/og/cafe-67.jpg` — Open Graph share card generated from the workbench route.
- `media/held/concepts/nikis-kitchen-cafe/nikis-kitchen-cafe-before.jpg` — labelled placeholder for the current public presence; not a live-site screenshot.
- `media/held/concepts/nikis-kitchen-cafe/nikis-kitchen-cafe-after.jpg` — capture of the local concept opening screen for the 25 August 2026 publish.
- `media/held/concepts/nikis-kitchen-cafe/nikis-kitchen-cafe-after.mp4` / `.webm` — short hold of that after still (full interactive visit demo not filed).
- `media/held/og/nikis-kitchen-cafe.jpg` — Open Graph share card generated from the workbench route.
- `media/held/concepts/railway-street/railway-street-before.jpg` — labelled placeholder for the current public presence; not a live-site screenshot.
- `media/held/concepts/railway-street/railway-street-after.jpg` — capture of the local concept opening screen for the 25 August 2026 publish.
- `media/held/concepts/railway-street/railway-street-after.mp4` / `.webm` — short hold of that after still (full interactive visit demo not filed).
- `media/held/og/railway-street.jpg` — Open Graph share card generated from the workbench route.
- `media/held/concepts/tip-top/tip-top-before.jpg` — labelled placeholder for the current public presence; not a live-site screenshot.
- `media/held/concepts/tip-top/tip-top-after.jpg` — capture of the local concept opening screen for the 25 August 2026 publish.
- `media/held/concepts/tip-top/tip-top-after.mp4` / `.webm` — short hold of that after still (full interactive visit demo not filed).
- `media/held/og/tip-top.jpg` — Open Graph share card generated from the workbench route.
- `media/held/concepts/serenity-newcastle/serenity-newcastle-before.jpg` — labelled placeholder for the current public presence; not a live-site screenshot.
- `media/held/concepts/serenity-newcastle/serenity-newcastle-after.jpg` — capture of the local concept opening screen for the 27 August 2026 publish.
- `media/held/concepts/serenity-newcastle/serenity-newcastle-after.mp4` / `.webm` — short hold of that after still (full interactive visit demo not filed).
- `media/held/og/serenity-newcastle.jpg` — Open Graph share card generated from the workbench route.
- `media/held/concepts/shimna-cafe/shimna-cafe-before.jpg` — labelled placeholder for the current public presence; not a live-site screenshot.
- `media/held/concepts/shimna-cafe/shimna-cafe-after.jpg` — capture of the local concept opening screen for the 27 August 2026 publish.
- `media/held/concepts/shimna-cafe/shimna-cafe-after.mp4` / `.webm` — short hold of that after still (full interactive visit demo not filed).
- `media/held/og/shimna-cafe.jpg` — Open Graph share card generated from the workbench route.
- `media/held/concepts/vintage-etc/vintage-etc-before.jpg` — labelled placeholder for the current public presence; not a live-site screenshot.
- `media/held/concepts/vintage-etc/vintage-etc-after.jpg` — capture of the local concept opening screen for the 27 August 2026 publish.
- `media/held/concepts/vintage-etc/vintage-etc-after.mp4` / `.webm` — short hold of that after still (full interactive visit demo not filed).
- `media/held/og/vintage-etc.jpg` — Open Graph share card generated from the workbench route.
- `media/held/concepts/smalls-butchers/smalls-butchers-before.jpg` — labelled placeholder for the current public presence; not a live-site screenshot.
- `media/held/concepts/smalls-butchers/smalls-butchers-after.jpg` — capture of the local concept opening screen for the 27 August 2026 publish.
- `media/held/concepts/smalls-butchers/smalls-butchers-after.mp4` / `.webm` — short hold of that after still (full interactive visit demo not filed).
- `media/held/og/smalls-butchers.jpg` — Open Graph share card generated from the workbench route.
- `media/held/concepts/cookie-jar/cookie-jar-before.jpg` — labelled placeholder for the current public presence; not a live-site screenshot.
- `media/held/concepts/cookie-jar/cookie-jar-after.jpg` — capture of the local concept opening screen for the 27 August 2026 publish.
- `media/held/concepts/cookie-jar/cookie-jar-after.mp4` / `.webm` — short hold of that after still (full interactive visit demo not filed).
- `media/held/og/cookie-jar.jpg` — Open Graph share card generated from the workbench route.
- `media/held/concepts/clay-project/clay-project-before.jpg` — labelled placeholder for the current public presence; not a live-site screenshot.
- `media/held/concepts/clay-project/clay-project-after.jpg` — capture of the local concept opening screen for the 27 August 2026 publish.
- `media/held/concepts/clay-project/clay-project-after.mp4` / `.webm` — short hold of that after still (full interactive visit demo not filed).
- `media/held/og/clay-project.jpg` — Open Graph share card generated from the workbench route.
- `media/held/concepts/dominic-mcinerney/dominic-mcinerney-before.jpg` — labelled placeholder for the current public presence; not a live-site screenshot.
- `media/held/concepts/dominic-mcinerney/dominic-mcinerney-after.jpg` — capture of the local concept opening screen for the 27 August 2026 publish.
- `media/held/concepts/dominic-mcinerney/dominic-mcinerney-after.mp4` / `.webm` — short hold of that after still (full interactive visit demo not filed).
- `media/held/og/dominic-mcinerney.jpg` — Open Graph share card generated from the workbench route.
- `media/held/concepts/hutt-hostel/hutt-hostel-before.jpg` — labelled placeholder for the current public presence; not a live-site screenshot.
- `media/held/concepts/hutt-hostel/hutt-hostel-after.jpg` — capture of the local concept opening screen for the 27 August 2026 publish.
- `media/held/concepts/hutt-hostel/hutt-hostel-after.mp4` / `.webm` — short hold of that after still (full interactive visit demo not filed).
- `media/held/og/hutt-hostel.jpg` — Open Graph share card generated from the workbench route.
- `media/held/concepts/stile-glass/stile-glass-before.jpg` — labelled placeholder for the current public presence; not a live-site screenshot.
- `media/held/concepts/stile-glass/stile-glass-after.jpg` — capture of the local concept opening screen for the 27 August 2026 publish.
- `media/held/concepts/stile-glass/stile-glass-after.mp4` / `.webm` — short hold of that after still (full interactive visit demo not filed).
- `media/held/og/stile-glass.jpg` — Open Graph share card generated from the workbench route.
- `media/held/concepts/terry-king/terry-king-before.jpg` — labelled placeholder for the current public presence; not a live-site screenshot.
- `media/held/concepts/terry-king/terry-king-after.jpg` — capture of the local concept opening screen for the 27 August 2026 publish.
- `media/held/concepts/terry-king/terry-king-after.mp4` / `.webm` — short hold of that after still (full interactive visit demo not filed).
- `media/held/og/terry-king.jpg` — Open Graph share card generated from the workbench route.


## The Clay Project concept plates (27 August 2026)

- `media/held/concepts/clay-project/clay-project-hero-studio.jpg` — **in use** (generated 27 August 2026). AI-generated illustrative photograph of a sun-drenched pottery studio on Newcastle Central Promenade with sash windows overlooking the Irish Sea, delicate handcrafted porcelain on timber shelves, natural brushes and glaze jars. It is an illustrative visual representation, not a documentary photograph of 85 Central Promenade's interior.
- `media/held/concepts/clay-project/clay-project-porcelain-wheel.jpg` — **in use** (generated 27 August 2026). AI-generated illustrative craft close-up showing artisan hands shaping raw porcelain clay on a potter's wheel. It illustrates the studio's in-house porcelain production; not a documentary photograph of the founders.
- `media/held/concepts/clay-project/clay-project-evening-session.jpg` — **in use** (generated 27 August 2026). AI-generated illustrative twilight workshop photograph depicting guests painting ceramic charcuterie boards over coffee and wine. Illustrative visualisation of evening BYOB sessions.

## The Hutt Hostel concept plates (27 August 2026)

- `media/held/concepts/hutt-hostel/hutt-hostel-hero-mountain.jpg` — **in use** (generated 27 August 2026). AI-generated illustrative photograph of hikers outside 30 Downs Road in Newcastle at dawn with mist swirling around the granite peak of Slieve Donard. Illustrative visualisation of the hostel's mountain trailhead setting.
- `media/held/concepts/hutt-hostel/hutt-hostel-lounge-interior.jpg` — **in use** (generated 27 August 2026). AI-generated illustrative interior of a cozy mountain hostel common room with topo maps, timber tables, and boots by the hearth. Not a documentary photograph of the interior.
- `media/held/concepts/hutt-hostel/hutt-hostel-padd-apartment.jpg` — **in use** (generated 27 August 2026). AI-generated illustrative visualisation of a self-contained holiday flat ("The Padd") with mountain views, fitted kitchenette, and lounge.

## Terry King & Sons concept plates (27 August 2026)

- `media/held/concepts/terry-king/terry-king-hero-bay.jpg` — **in use** (generated 27 August 2026). AI-generated illustrative photograph of an active commercial garage bay on Dundrum Road with a trade van on a 2-post hydraulic ramp, diagnostic equipment, and mechanics at work. Illustrative visualisation of 84 Dundrum Road workshop operations.
- `media/held/concepts/terry-king/terry-king-diagnostic-bay.jpg` — **in use** (generated 27 August 2026). AI-generated illustrative close-up of a digital diagnostic scanner console connected to an engine bay. Illustrative representation of electronic vehicle diagnostics.
- `media/held/concepts/terry-king/terry-king-mot-inspection.jpg` — **in use** (generated 27 August 2026). AI-generated illustrative vehicle underbody ramp inspection with mechanic checking suspension and brakes under inspection lamp.

## Dominic McInerney Solicitors concept plates (27 August 2026)

- `media/held/concepts/dominic-mcinerney/dominic-mcinerney-hero-chamber.jpg` — **in use** (generated 27 August 2026). AI-generated illustrative photograph of a quiet, dignified private legal consultation office on Newcastle Main Street with solid oak desk, traditional green banker's lamp, leather-bound statutes, and window view towards the Mournes. Illustrative representation of 123A Main Street chamber.
- `media/held/concepts/dominic-mcinerney/dominic-mcinerney-desk-detail.jpg` — **in use** (generated 27 August 2026). AI-generated illustrative close-up of a solicitor consultation desk with parchment document, fountain pen, and embossed legal seal.

## Stile Glass concept plates (27 August 2026)

- `media/held/concepts/stile-glass/stile-glass-hero-terrace.jpg` — **in use** (generated 27 August 2026). AI-generated illustrative photograph of a modern coastal architectural terrace in Newcastle with frameless structural glass balustrades overlooking the Irish Sea and the Mourne Mountains. Illustrative representation of bespoke architectural glazing.
- `media/held/concepts/stile-glass/stile-glass-balustrade-spigot.jpg` — **in use** (generated 27 August 2026). AI-generated illustrative macro architectural detail of an AISI 316 marine-grade stainless steel clamp fixing on granite coping holding laminated toughened structural glass.

## Serenity Day Spa concept plates (27 August 2026)

- `media/held/concepts/serenity-newcastle/serenity-newcastle-hero-spa.jpg` — **in use** (generated 27 August 2026). AI-generated illustrative photograph of a tranquil coastal day spa treatment suite on Newcastle Central Promenade with soft natural seaside morning light, crisp linen-draped massage table with warm basalt stones, and eucalyptus aromatherapy diffuser mist. Illustrative visualisation of 55–57 Central Promenade treatment rooms.
- `media/held/concepts/serenity-newcastle/serenity-newcastle-treatment-detail.jpg` — **in use** (generated 27 August 2026). AI-generated illustrative close-up of professional spa treatment ritual featuring Dermalogica skincare botanical serums, heated basalt stones, and fresh coastal lavender.
- `media/held/concepts/serenity-newcastle/serenity-newcastle-manicure-suite.jpg` — **in use** (generated 27 August 2026). AI-generated illustrative photograph of a quiet nail care and manicure suite with CND Shellac bottles, linen armchairs, and rear courtyard views.

## Shimna Café concept plates (27 August 2026)

- `media/held/concepts/shimna-cafe/shimna-cafe-hero-terrace.jpg` — **in use** (generated 27 August 2026). AI-generated illustrative photograph of sun-drenched morning breakfast café terrace on Newcastle Main Street by the Shimna River footbridge, with artisan sourdough breakfast and freshly poured flat white coffee. Illustrative visualisation of 2 Main Street dining atmosphere.
- `media/held/concepts/shimna-cafe/shimna-cafe-breakfast-fry.jpg` — **in use** (generated 27 August 2026). AI-generated illustrative food photograph of a traditional Mourne breakfast pass with griddled potato farls, soda bread, dry-cured bacon, and farm eggs.
- `media/held/concepts/shimna-cafe/shimna-cafe-catering-platter.jpg` — **in use** (generated 27 August 2026). AI-generated illustrative photograph of an artisan gourmet sandwich and scone catering platter on slate board for external council and event delivery.

## Vintage etc. concept plates (27 August 2026)

- `media/held/concepts/vintage-etc/vintage-etc-hero-trove.jpg` — **in use** (generated 27 August 2026). AI-generated illustrative photograph of an atmospheric antique and mid-century treasure trove interior on Newcastle Main Street with warm Danish teak credenza, 1960s glowing brass lamps, and vintage LP record crates. Illustrative visualisation of 4 Main Street trove.
- `media/held/concepts/vintage-etc/vintage-etc-teak-credenza.jpg` — **in use** (generated 27 August 2026). AI-generated illustrative close-up of a 1960s mid-century teak sideboard, vintage turntable, and retro brass curios.
- `media/held/concepts/vintage-etc/vintage-etc-vinyl-crates.jpg` — **in use** (generated 27 August 2026). AI-generated illustrative photograph of wooden crates packed with vintage vinyl records and collector LP pressings under warm antique shop lighting.

## Smalls Butchers+Deli concept plates (27 August 2026)

- `media/held/concepts/smalls-butchers/smalls-butchers-hero-counter.jpg` — **in use** (generated 27 August 2026). AI-generated illustrative photograph of a traditional master butchery counter in Newcastle Shopping Centre with marble counter, heavy butcher block, dry-aged prime beef rib roast, and artisan links. Illustrative visualisation of Smalls counter.
- `media/held/concepts/smalls-butchers/smalls-butchers-dry-aged-rib.jpg` — **in use** (generated 27 August 2026). AI-generated illustrative close-up of a prime dry-aged Mourne beef rib joint on a butcher's block with fresh rosemary and sea salt.
- `media/held/concepts/smalls-butchers/smalls-butchers-hot-carvery.jpg` — **in use** (generated 27 August 2026). AI-generated illustrative photograph of a freshly carved hot roast lunch deli roll with savory herb stuffing and gravy on butcher deli paper.

## Cookie Jar / Mourne and Bread concept plates (27 August 2026)

- `media/held/concepts/cookie-jar/cookie-jar-hero-bakery.jpg` — **in use** (generated 27 August 2026). AI-generated illustrative photograph of a traditional Irish home bakery counter at 121 Main Street in Newcastle with warm golden wheaten bread loaves, country butter slab, and flour-dusted wooden peel. Illustrative visualisation of Cookie Jar bakery.
- `media/held/concepts/cookie-jar/cookie-jar-wheaten-slice.jpg` — **in use** (generated 27 August 2026). AI-generated illustrative close-up of a thick slice of freshly baked Irish wheaten loaf with melting country butter on a ceramic plate.
- `media/held/concepts/cookie-jar/cookie-jar-bread-mix-pack.jpg` — **in use** (generated 27 August 2026). AI-generated illustrative photograph of Mourne and Bread kraft paper mail-order bread mix kits with wholesome ingredients and buttermilk jar.

## Chatterbox Day Nursery concept plates (14 September 2026)

- `media/held/concepts/chatterbox/chatterbox-hero-bryansford-road.jpg` — **in use** (generated 14 September 2026). AI-generated illustrative photograph of 75 Bryansford Road in Newcastle County Down with welcoming painted entrance door and garden path. It is an illustrative visual representation, not a documentary photograph of the premises.
- `media/held/concepts/chatterbox/chatterbox-garden-play.jpg` — **in use** (generated 14 September 2026). AI-generated illustrative photograph of an outdoor nature play garden behind a coastal nursery with timber balance beams and dry-stone boundary wall. Illustrative representation, no real children depicted.
- `media/held/concepts/chatterbox/chatterbox-hall-entry.jpg` — **in use** (generated 14 September 2026). AI-generated illustrative interior photograph of a calm nursery entrance hallway with coat pegs and timber flooring. Illustrative representation of the interior atmosphere.

## First 4 Floors concept plates (14 September 2026)

- `media/held/concepts/first-4-floors/first-4-floors-hero-showroom.jpg` — **in use** (generated 14 September 2026). AI-generated illustrative photograph of a trade flooring showroom interior with carpet rolls and timber plank displays. It is an illustrative visual representation, not a documentary photograph of Unit 2.
- `media/held/concepts/first-4-floors/first-4-floors-counter-samples.jpg` — **in use** (generated 14 September 2026). AI-generated illustrative close-up of flooring swatches and measuring tools on a showroom counter. Illustrative representation of physical sample selection.
- `media/held/concepts/first-4-floors/first-4-floors-caravan-refloor.jpg` — **in use** (generated 14 September 2026). AI-generated illustrative photograph of caravan interior flooring installation with tools and cut-to-fit carpet. Illustrative representation of bespoke mobile fitting work.

## Joe's Quality Meats concept plates (14 September 2026)

- `media/held/concepts/joes-quality-meats/joes-quality-meats-hero-main-street.jpg` — **in use** (generated 14 September 2026). AI-generated illustrative photograph of a traditional Irish butcher shopfront on Main Street in Newcastle County Down with deep oxblood fascia and awning. It is an illustrative visual representation, not a documentary photograph of 6 Main Street.
- `media/held/concepts/joes-quality-meats/joes-quality-meats-counter-case.jpg` — **in use** (generated 14 September 2026). AI-generated illustrative photograph of a butcher display case with fresh cuts laid on enamel trays against white metro tiles. Illustrative representation of the butchery counter.
- `media/held/concepts/joes-quality-meats/joes-quality-meats-deli-pasties.jpg` — **in use** (generated 14 September 2026). AI-generated illustrative food photograph of freshly baked golden Cornish pasties and savoury pies on greaseproof paper on a timber deli counter. Illustrative representation of the rear deli pass.

## Stephen Morgan Funeral Directors concept plates (14 September 2026)

- `media/held/concepts/stephen-morgan/stephen-morgan-hero-main-street.jpg` — **in use** (generated 14 September 2026). AI-generated illustrative photograph of a dignified independent funeral directors exterior at 14 Main Street in Newcastle County Down during blue hour twilight with a warm interior lamp glowing behind frosted windows. Illustrative representation, not a documentary photograph.
- `media/held/concepts/stephen-morgan/stephen-morgan-consultation-room.jpg` — **in use** (generated 14 September 2026). AI-generated illustrative photograph of a quiet, private family consultation room with muted linen armchairs and warm reading lamp. Illustrative representation of the consultation setting.
- `media/held/concepts/stephen-morgan/stephen-morgan-coastal-twilight.jpg` — **in use** (generated 14 September 2026). AI-generated illustrative landscape photograph of the quiet Newcastle coastline and Mourne mountains at peaceful twilight. Illustrative visual representation.

### Keown Nugent Solicitors
- `/media/concepts/keown-nugent/keown-nugent-hero-railway-street.jpg`
  - Mode: Illustrative visualization (Antigravity `generate_image`)
  - Subject: 26 Railway Street legal firm stone entrance with deep Brunswick green door and brass nameplate in calm Newcastle daylight
  - Usage: Concept hero visual

### Thumbelina
- `/media/concepts/thumbelina/thumbelina-hero-shopfront.jpg`
  - Mode: AI-generated concept illustration; built-in image_gen; generated 14 September 2026
  - Subject: Traditional independent toy shopfront at 10A Railway Street, Newcastle
  - Usage: Concept hero visual
  - Prompt: Use case: photorealistic-natural. Asset: landscape 3:2 website concept hero. Create an editorial photograph-style illustration of a small traditional Northern Irish toy shop exterior, warm walnut window framing, muted ballet rose painted fascia, inviting window full of wooden toys and teddies, tasteful small ballet dancer plaque beside the doorway with flowers beneath. Overcast coastal daylight, lovingly kept modest shop, tactile realism, eye-level architectural composition. Fascia text only 'Thumbelina'. No people, watermarks or extra text. This is an imagined concept scene, not a reconstruction of an actual premises.
  - Limits: Imagined scene without reference photographs; premises, views and products are not verified depictions. Visible disclosure in the concept banner.

- `/media/concepts/thumbelina/thumbelina-counter-shelves.jpg`
  - Mode: AI-generated concept illustration; built-in image_gen; generated 14 September 2026
  - Subject: Wooden toys, dolls and puzzle shelves inside Thumbelina
  - Usage: Concept counter/shop section
  - Prompt: Use case: photorealistic-natural. Asset: landscape 3:2 website image, single scene. Close editorial view inside a traditional toy shop: walnut shelves of wooden trains, puzzles without lettering, soft teddies, dolls, rose-painted wall, warm window light. Tactile editorial photographic realism. No watermark, no collages, no people unless specified, no text except specified fascia. Imagined concept illustration, not a verified depiction of an actual business or premises.
  - Limits: Imagined scene without reference photographs; premises, views and products are not verified depictions. Visible disclosure in the concept banner.

- `/media/concepts/thumbelina/thumbelina-window-display.jpg`
  - Mode: AI-generated concept illustration; built-in image_gen; generated 14 September 2026
  - Subject: Ballet dancer plaque and floral entrance on Railway Street
  - Usage: Concept entrance visual

### Bonny's Caravan Park
  - Prompt: Use case: photorealistic-natural. Asset: landscape 3:2 website image, single scene. Close-up of an oval vintage ballet dancer plaque on a dusty rose toy shop door, flowers below, walnut-framed toy display softly blurred beside it. Tactile editorial photographic realism. No watermark, no collages, no people unless specified, no text except specified fascia. Imagined concept illustration, not a verified depiction of an actual business or premises.
  - Limits: Imagined scene without reference photographs; premises, views and products are not verified depictions. Visible disclosure in the concept banner.

- `/media/concepts/bonnys/bonnys-hero-tullybrannigan.jpg`
  - Mode: AI-generated concept illustration; built-in image_gen; generated 14 September 2026
  - Subject: Bonny's Caravan Park on Tullybrannigan with Dundrum Bay in the view
  - Usage: Concept hero visual
  - Prompt: Use case: photorealistic-natural. Asset: landscape 3:2 website image, single scene. Small static caravan holiday park in rolling green County Down foothills, looking toward a misty coastal bay, pine trees, modest cream caravans, quiet morning. Mountain pine green and bay mist palette. Tactile editorial photographic realism. No watermark, no collages, no people unless specified, no text except specified fascia. Imagined concept illustration, not a verified depiction of an actual business or premises.
  - Limits: Imagined scene without reference photographs; premises, views and products are not verified depictions. Visible disclosure in the concept banner.

- `/media/concepts/bonnys/bonnys-cottage-exterior.jpg`
  - Mode: AI-generated concept illustration; built-in image_gen; generated 14 September 2026
  - Subject: Self-catering cottage on the park grounds
  - Usage: Concept accommodation section
  - Prompt: Use case: photorealistic-natural. Asset: landscape 3:2 website image, single scene. Modest whitewashed self-catering cottage in green Northern Irish foothills, slate pitched roof, pine green door, small gravel path and garden, misty morning. No luxury additions. Tactile editorial photographic realism. No watermark, no collages, no people unless specified, no text except specified fascia. Imagined concept illustration, not a verified depiction of an actual business or premises.
  - Limits: Imagined scene without reference photographs; premises, views and products are not verified depictions. Visible disclosure in the concept banner.

- `/media/concepts/bonnys/bonnys-log-pod-meadow.jpg`
  - Mode: AI-generated concept illustration; built-in image_gen; generated 14 September 2026
  - Subject: Timber log pod in mountain meadow setting
  - Usage: Concept pod feature

### Morelli's @ Newcastle
  - Prompt: Use case: photorealistic-natural. Asset: landscape 3:2 website image, single scene. Small cosy curved timber holiday sleeping pod in a peaceful green meadow, pine woods behind, simple doorway and small timber step, soft coastal mist. Tactile editorial photographic realism. No watermark, no collages, no people unless specified, no text except specified fascia. Imagined concept illustration, not a verified depiction of an actual business or premises.
  - Limits: Imagined scene without reference photographs; premises, views and products are not verified depictions. Visible disclosure in the concept banner.

- `/media/concepts/morellis/morellis-hero-promenade.jpg`
  - Mode: AI-generated concept illustration; built-in image_gen; generated 14 September 2026
  - Subject: 73 Central Promenade seafront awning and shop entrance
  - Usage: Concept hero visual
  - Prompt: Use case: photorealistic-natural. Asset: landscape 3:2 website image, single scene. Inviting modest ice cream parlour on a Northern Irish seaside high street, cyan awning, cream facade with restrained coral details, fascia text 'Morelli’s', soft sunny daylight, framed close to avoid invented landmarks. Tactile editorial photographic realism. No watermark, no collages, no people unless specified, no text except specified fascia. Imagined concept illustration, not a verified depiction of an actual business or premises.
  - Limits: Imagined scene without reference photographs; premises, views and products are not verified depictions. Visible disclosure in the concept banner.

- `/media/concepts/morellis/morellis-counter-gelato.jpg`
  - Mode: AI-generated concept illustration; built-in image_gen; generated 14 September 2026
  - Subject: Artisan gelato counter and scoop tubs
  - Usage: Concept scoop section
  - Prompt: Use case: photorealistic-natural. Asset: landscape 3:2 website image, single scene. Close-up of gelato in stainless steel display pans, creamy vanilla, pale strawberry and pistachio, cyan counter details, soft coral and cream palette, realistic modest scooping texture. Tactile editorial photographic realism. No watermark, no collages, no people unless specified, no text except specified fascia. Imagined concept illustration, not a verified depiction of an actual business or premises.
  - Limits: Imagined scene without reference photographs; premises, views and products are not verified depictions. Visible disclosure in the concept banner.

- `/media/concepts/morellis/morellis-promenade-cone.jpg`
  - Mode: AI-generated concept illustration; built-in image_gen; generated 14 September 2026
  - Subject: Fresh cone held against the Newcastle promenade, sea and Mournes
  - Usage: Concept promenade feature

### Harbour House Newcastle
  - Prompt: Use case: photorealistic-natural. Asset: landscape 3:2 website image, single scene. One adult hand holding a crisp waffle cone with vanilla and strawberry ice cream by seaside promenade railings, blue-green sea and soft rounded distant mountains, sunny breezy Northern Irish summer. Tactile editorial photographic realism. No watermark, no collages, no people unless specified, no text except specified fascia. Imagined concept illustration, not a verified depiction of an actual business or premises.
  - Limits: Imagined scene without reference photographs; premises, views and products are not verified depictions. Visible disclosure in the concept banner.

- `/media/concepts/harbour-house/harbour-house-hero-sea-wall.jpg`
  - Mode: AI-generated concept illustration; built-in image_gen; generated 14 September 2026
  - Subject: Harbour House exterior on the sea wall overlooking Newcastle harbour
  - Usage: Concept hero visual
  - Prompt: Use case: photorealistic-natural. Asset: landscape 3:2 website image, single scene. Modest coastal inn beside a weathered stone sea wall and small working harbour, white plaster and navy trim, warm windows in blue-hour light, discreet fascia 'Harbour House', rope and stone textures. Tactile editorial photographic realism. No watermark, no collages, no people unless specified, no text except specified fascia. Imagined concept illustration, not a verified depiction of an actual business or premises.
  - Limits: Imagined scene without reference photographs; premises, views and products are not verified depictions. Visible disclosure in the concept banner.

- `/media/concepts/harbour-house/harbour-house-seafood-platter.jpg`
  - Mode: AI-generated concept illustration; built-in image_gen; generated 14 September 2026
  - Subject: Fresh seasonal seafood and shellfish specials
  - Usage: Concept food feature
  - Prompt: Use case: photorealistic-natural. Asset: landscape 3:2 website image, single scene. Appetising seafood platter of mussels, prawns and lemon on ceramic plate on a dark timber table, linen napkin, navy accents, coastal window bokeh, natural food photography. Tactile editorial photographic realism. No watermark, no collages, no people unless specified, no text except specified fascia. Imagined concept illustration, not a verified depiction of an actual business or premises.
  - Limits: Imagined scene without reference photographs; premises, views and products are not verified depictions. Visible disclosure in the concept banner.

- `/media/concepts/harbour-house/harbour-house-bay-terrace.jpg`
  - Mode: AI-generated concept illustration; built-in image_gen; generated 14 September 2026
  - Subject: Water Edge Terrace overlooking Dundrum Bay
  - Usage: Concept house section

### Piccolo Kitchen
  - Prompt: Use case: photorealistic-natural. Asset: landscape 3:2 website image, single scene. Intimate coastal terrace above a stone harbour wall, two glasses on weathered timber table, navy chairs and restrained nautical rope detail, bay in background, soft evening light. Tactile editorial photographic realism. No watermark, no collages, no people unless specified, no text except specified fascia. Imagined concept illustration, not a verified depiction of an actual business or premises.
  - Limits: Imagined scene without reference photographs; premises, views and products are not verified depictions. Visible disclosure in the concept banner.

- `/media/concepts/piccolo-kitchen/piccolo-hero-main-street.jpg`
  - Mode: AI-generated concept illustration; built-in image_gen; generated 14 September 2026
  - Subject: 127 Main Street shopfront with warm ambient pizzeria glow
  - Usage: Concept hero visual
  - Prompt: Use case: photorealistic-natural. Asset: landscape 3:2 website image, single scene. Small wood-fired pizzeria exterior on a Northern Irish town high street at dusk, warm dining light, terracotta and charcoal facade, discreet fascia 'Piccolo Kitchen', inviting modest scale, close architectural framing. Tactile editorial photographic realism. No watermark, no collages, no people unless specified, no text except specified fascia. Imagined concept illustration, not a verified depiction of an actual business or premises.
  - Limits: Imagined scene without reference photographs; premises, views and products are not verified depictions. Visible disclosure in the concept banner.

- `/media/concepts/piccolo-kitchen/piccolo-woodfired-oven.jpg`
  - Mode: AI-generated concept illustration; built-in image_gen; generated 14 September 2026
  - Subject: Flaming wood-fired oven with pizza peel
  - Usage: Concept oven feature
  - Prompt: Use case: photorealistic-natural. Asset: landscape 3:2 website image, single scene. Close view of a working wood-fired pizza oven with glowing hardwood embers on one side, soot-darkened terracotta brick arch, metal pizza peel in foreground, convincing fire and warm texture. Tactile editorial photographic realism. No watermark, no collages, no people unless specified, no text except specified fascia. Imagined concept illustration, not a verified depiction of an actual business or premises.
  - Limits: Imagined scene without reference photographs; premises, views and products are not verified depictions. Visible disclosure in the concept banner.

- `/media/concepts/piccolo-kitchen/piccolo-fresh-pizza.jpg`
  - Mode: AI-generated concept illustration; built-in image_gen; generated 14 September 2026
  - Subject: Fresh blistered crust pizza on coastal table
  - Usage: Concept plate feature

### Savoy Cafe
  - Prompt: Use case: photorealistic-natural. Asset: landscape 3:2 website image, single scene. Fresh wood-fired margherita pizza with irregular blistered crust, melted mozzarella, tomato and basil on a ceramic plate, charcoal table, terracotta napkin, side-lit appetising editorial food photograph. Tactile editorial photographic realism. No watermark, no collages, no people unless specified, no text except specified fascia. Imagined concept illustration, not a verified depiction of an actual business or premises.
  - Limits: Imagined scene without reference photographs; premises, views and products are not verified depictions. Visible disclosure in the concept banner.

- `/media/concepts/savoy-cafe/savoy-cafe-hero-main-street.jpg`
  - Mode: AI-generated concept illustration; built-in image_gen; generated 14 September 2026
  - Subject: 22–24 Main Street cafe exterior with heritage signage
  - Usage: Concept hero visual
  - Prompt: Use case: photorealistic-natural. Asset: landscape 3:2 website image, single scene. Modest welcoming Northern Irish high street cafe exterior, heritage claret painted fascia with text 'Savoy Cafe', subtle aged brass details, cream plaster, warm morning window light, close architectural framing. Tactile editorial photographic realism. No watermark, no collages, no people unless specified, no text except specified fascia. Imagined concept illustration, not a verified depiction of an actual business or premises.
  - Limits: Imagined scene without reference photographs; premises, views and products are not verified depictions. Visible disclosure in the concept banner.

- `/media/concepts/savoy-cafe/savoy-cafe-counter-bakes.jpg`
  - Mode: AI-generated concept illustration; built-in image_gen; generated 14 September 2026
  - Subject: Homemade scones, traybakes and Fairtrade coffee at the counter
  - Usage: Concept counter section
  - Prompt: Use case: photorealistic-natural. Asset: landscape 3:2 website image, single scene. Fresh fruit scones and simple homemade traybakes on ceramic platters at a welcoming cafe counter, coffee cup, claret wall and pastry brass accents, warm natural morning light. Tactile editorial photographic realism. No watermark, no collages, no people unless specified, no text except specified fascia. Imagined concept illustration, not a verified depiction of an actual business or premises.
  - Limits: Imagined scene without reference photographs; premises, views and products are not verified depictions. Visible disclosure in the concept banner.

- `/media/concepts/savoy-cafe/savoy-cafe-hot-lunch.jpg`
  - Mode: AI-generated concept illustration; built-in image_gen; generated 14 September 2026
  - Subject: Fresh seasonal lunch and hot comfort food made to order
  - Usage: Concept food feature

  - Prompt: Use case: photorealistic-natural. Asset: landscape 3:2 website image, single scene. Hearty homemade vegetable soup in a cream ceramic bowl with a toasted sandwich on a cafe table, claret napkin, brass accents softly blurred, generous realistic lunch, natural window light. Tactile editorial photographic realism. No watermark, no collages, no people unless specified, no text except specified fascia. Imagined concept illustration, not a verified depiction of an actual business or premises.
  - Limits: Imagined scene without reference photographs; premises, views and products are not verified depictions. Visible disclosure in the concept banner.

### Sucos
- `/media/concepts/sucos/sucos-hero-promenade.jpg`
  - Mode: AI-generated concept illustration; built-in image_gen; generated 14 September 2026
  - Subject: 21 Central Promenade juice and smoothie bar frontage
  - Usage: Concept hero visual
  - Prompt: Contemporary independent fresh juice and smoothie bar on a Northern Irish seaside promenade at 21 Central Promenade Newcastle County Down, clean modern frontage with natural timber, crisp white and sea-green accents, large glass window with chalkboard menu, bright coastal daylight.
  - Limits: Imagined scene without reference photographs; premises, views and products are not verified depictions. Visible disclosure in the concept banner.

- `/media/concepts/sucos/sucos-counter-blender.jpg`
  - Mode: AI-generated concept illustration; built-in image_gen; generated 14 September 2026
  - Subject: Fresh fruit, high-power blender pitcher and ginger on counter
  - Usage: Concept blender section
  - Prompt: Close-up of modern juice and smoothie bar counter, stainless steel commercial high-power blender pitcher filled with vibrant green and orange fresh fruits, sliced ginger, limes, oranges and berries on light timber cutting board.
  - Limits: Imagined scene without reference photographs; premises, views and products are not verified depictions. Visible disclosure in the concept banner.

- `/media/concepts/sucos/sucos-promenade-cup.jpg`
  - Mode: AI-generated concept illustration; built-in image_gen; generated 14 September 2026
  - Subject: Smoothie cup held at Newcastle promenade railings facing Slieve Donard
  - Usage: Concept cup feature
  - Prompt: Close up of one hand holding a clear takeaway smoothie cup with rich berry and mango smoothie and a paper straw, held up against Newcastle County Down promenade railings, gentle Irish Sea waves and the foot of Slieve Donard mountain.
  - Limits: Imagined scene without reference photographs; premises, views and products are not verified depictions. Visible disclosure in the concept banner.

### Shimna Taxis
- `/media/concepts/shimna-taxis/shimna-taxis-hero-railway-street.jpg`
  - Mode: AI-generated concept illustration; built-in image_gen; generated 14 September 2026
  - Subject: 18 Railway Street local taxi dispatch office at evening dusk
  - Usage: Concept hero visual
  - Prompt: Exterior of independent local taxi office at 18 Railway Street Newcastle County Down, evening dusk light, modest black and gold painted fascia reading 'Shimna Taxis', amber glow through office window showing dispatch radio desk and telephone, clean silver saloon car parked discreetly outside.
  - Limits: Imagined scene without reference photographs; premises, views and vehicles are not verified depictions. Visible disclosure in the concept banner.

- `/media/concepts/shimna-taxis/shimna-taxis-dispatch-desk.jpg`
  - Mode: AI-generated concept illustration; built-in image_gen; generated 14 September 2026
  - Subject: Local taxi dispatch desk with receiver, logbook and radios
  - Usage: Concept desk feature
  - Prompt: Close-up inside local taxi dispatch office on Railway Street: wooden dispatch desk with landline receiver telephone, two-way radio base station microphone, notebook log with ballpoint pen, clipboards with printed booking sheets hanging on wall.
  - Limits: Imagined scene without reference photographs; premises, views and vehicles are not verified depictions. Visible disclosure in the concept banner.

- `/media/concepts/shimna-taxis/shimna-taxis-coastal-run.jpg`
  - Mode: AI-generated concept illustration; built-in image_gen; generated 14 September 2026
  - Subject: Silver estate taxi on scenic Mourne coastal drive
  - Usage: Concept ride feature
  - Prompt: A modern silver estate taxi car driving smoothly along scenic winding Mourne coastal road, Irish sea surf in background on one side and green mountain slopes on the other, soft late afternoon Northern Irish coastal light.
  - Limits: Imagined scene without reference photographs; premises, views and vehicles are not verified depictions. Visible disclosure in the concept banner.

### Fish & Farm
- `/media/concepts/fish-and-farm/fish-and-farm-hero-main-street.jpg`
  - Mode: AI-generated concept illustration; built-in image_gen; generated 14 September 2026
  - Subject: 18 Main Street fishmonger and farm kitchen shopfront
  - Usage: Concept hero visual
  - Prompt: Exterior of independent quality fishmonger and farm kitchen shop at 18 Main Street Newcastle County Down, deep slate blue and warm timber facade with neat signage 'Fish & Farm', warm window display showing artisan sourdough breads, smoked seafood and gourmet deli treats.
  - Limits: Imagined scene without reference photographs; premises, views and dishes are not verified depictions. Visible disclosure in the concept banner.

- `/media/concepts/fish-and-farm/fish-and-farm-take-home-counter.jpg`
  - Mode: AI-generated concept illustration; built-in image_gen; generated 14 September 2026
  - Subject: Fresh seafood chowder, fish pies and crusty bread on counter
  - Usage: Concept counter section
  - Prompt: Close-up inside high-end coastal farm kitchen counter: freshly baked seafood chowder in enamel pot, golden puff pastry fish pies, homemade sausage rolls, crusty artisan wheaten bread loaves, sprigs of fresh parsley.
  - Limits: Imagined scene without reference photographs; premises, views and dishes are not verified depictions. Visible disclosure in the concept banner.

- `/media/concepts/fish-and-farm/fish-and-farm-deli-table.jpg`
  - Mode: AI-generated concept illustration; built-in image_gen; generated 14 September 2026
  - Subject: Deli sit-in table with toasties, flat white coffee and fresh scones
  - Usage: Concept deli feature
  - Prompt: Coastal deli cafe table setting: warm golden toasted breakfast sandwich cut in halves, ceramic cup of flat white coffee, freshly baked fruit scone with clotted cream and jam on a side saucer, gentle morning light from shop window.
  - Limits: Imagined scene without reference photographs; premises, views and dishes are not verified depictions. Visible disclosure in the concept banner.

### John Mac's
- `/media/concepts/john-macs/john-macs-hero-promenade.jpg`
  - Mode: AI-generated concept illustration; built-in image_gen; generated 14 September 2026
  - Subject: 9 Central Promenade traditional fish & chip shop frontage
  - Usage: Concept hero visual
  - Prompt: Exterior of authentic traditional seaside fish and chip shop at 9 Central Promenade Newcastle County Down, deep navy blue and crisp white frontage with classic serif signage 'John Mac's', warm glowing window showing stainless steel fryers and patrons, damp coastal evening dusk pavement.
  - Limits: Imagined scene without reference photographs; premises, views and suppers are not verified depictions. Visible disclosure in the concept banner.

- `/media/concepts/john-macs/john-macs-fryer-counter.jpg`
  - Mode: AI-generated concept illustration; built-in image_gen; generated 14 September 2026
  - Subject: Golden haddock and chunky chips hot from the fryers
  - Usage: Concept fryer section
  - Prompt: Inside traditional fish and chip shop behind stainless steel counter: golden crispy battered haddock fillets draining above hot fryer, baskets of fresh chunky hand-cut chips, steam rising, salt shaker and vinegar bottle.
  - Limits: Imagined scene without reference photographs; premises, views and suppers are not verified depictions. Visible disclosure in the concept banner.

- `/media/concepts/john-macs/john-macs-paper-supper.jpg`
  - Mode: AI-generated concept illustration; built-in image_gen; generated 14 September 2026
  - Subject: Traditional paper wrap fish and chips on promenade sea wall bench
  - Usage: Concept supper feature
  - Prompt: Classic takeaway supper wrapped in traditional white chip paper: steaming crisp golden battered haddock fillet and chunky chips with salt and malt vinegar, paper open on rustic timber sea wall bench, dark blue sea and distant misty mountains.
  - Limits: Imagined scene without reference photographs; premises, views and suppers are not verified depictions. Visible disclosure in the concept banner.

### Deja Vu
- `/media/concepts/deja-vu/deja-vu-hero-promenade.jpg`
  - Mode: AI-generated concept illustration; built-in image_gen; generated 14 September 2026
  - Subject: 33 Central Promenade boutique hair salon frontage
  - Usage: Concept hero visual
  - Prompt: Exterior of independent hair salon at 33 Central Promenade Newcastle County Down, elegant minimalist charcoal and warm ivory facade with restrained discreet typography 'Deja Vu', clean coastal bay window revealing stylish salon mirrors, styling chairs and soft warm daylight.
  - Limits: Imagined scene without reference photographs; premises and salon setting are not verified depictions. Visible disclosure in the concept banner.


## Newry, Mourne and Down Wave 1 elevated concepts (26 November 2026)

Eighteen bespoke atmospheric visualisations (two per business) generated on 26 November 2026 with the Antigravity built-in image generator (`image-generator` subagents) to give each Wave 1 concept a distinct brand atmosphere, hero geometry, and editorial visual anchor. Every image was instructed and verified to contain **zero text, zero signage, zero logos, zero watermarks, and zero identifiable human faces**. Each image carries both an on-page visible disclosure (`<figcaption>` / caption text noting `Visualisation (AI-generated)`) and a disclosure in `ConceptLayout` `bannerNote`. Responsive `-640.webp` and `-1265.webp` derivatives are generated alongside each JPEG master.

### Flagstaff Lodge
- `public/media/concepts/flagstaff-lodge/flagstaff-lodge-hero-dusk.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Dusk country lodge with warm glowing windows beneath a brooding mountain ridge and valley mist
  - Usage: Full-bleed hero backdrop on `/concepts/flagstaff-lodge/` & `/for/flagstaff-lodge-f7m2/`
  - Limits: Atmospheric visualisation without reference photographs; premises and landscape are indicative, not verified depictions. Disclosed in visible hero caption and `ConceptLayout` bannerNote.
- `public/media/concepts/flagstaff-lodge/flagstaff-lodge-carvery-table.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Traditional Sunday roast dining table in a wood-panelled lounge with stoneware plates, roast vegetables, gravy boat and fireside glow
  - Usage: Edge-to-edge Sunday Carvery & Lounge split plate
  - Limits: Indicative culinary/interior visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### The Lobster Pot
- `public/media/concepts/the-lobster-pot/lobster-pot-harbour-supper.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Candlelit dark-wood coastal pub table with cooked red lobster, fresh mussels, sourdough, lemon and pint overlooking twilight lough waters
  - Usage: Asymmetric maritime poster hero plate on `/concepts/the-lobster-pot/` & `/for/lobster-pot-s4t8/`
  - Limits: Indicative harbour supper visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/the-lobster-pot/lobster-pot-stove-garden.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Cosy coastal pub corner with cast-iron wood-burning stove and open double timber doors looking onto a sheltered courtyard beer garden at twilight
  - Usage: Three-Room Floorwalk editorial plate
  - Limits: Indicative interior/courtyard visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Yew Wood Cottage
- `public/media/concepts/yew-wood-cottage/yew-wood-morning-view.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Sunlit stone patio with two ceramic coffee mugs overlooking green South Armagh fields and heather-toned Slieve Gullion in morning mist
  - Usage: Full-width panoramic hero plate on `/concepts/yew-wood-cottage/` & `/for/yew-wood-cottage-y6w3/`
  - Limits: Indicative morning patio visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/yew-wood-cottage/yew-wood-hearth-interior.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Bright open-plan country cottage living room with pale stone floors, oatmeal linen sofa, wood-burning stove and broad windows onto green hills
  - Usage: Single-level bungalow essay plate
  - Limits: Indicative interior visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### The Old School House (Rostrevor)
- `public/media/concepts/old-school-house-rostrevor/old-school-house-pizza-evening.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Blistered artisan sourdough pizza on dark slate over weathered oak beneath glowing amber bistro pendant lamps
  - Usage: Evening mode backdrop of the interactive Morning/Evening hero switcher on `/concepts/old-school-house-rostrevor/` & `/for/old-school-house-r9k4/`
  - Limits: Indicative culinary/evening service visualisation; disclosed in visible hero caption and `ConceptLayout` bannerNote.
- `public/media/concepts/old-school-house-rostrevor/old-school-house-morning-coffee.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Speckled ceramic flat white beside golden pancakes and freshly baked scones on pale oak by an arched schoolhouse window
  - Usage: Morning mode backdrop of the interactive Morning/Evening hero switcher
  - Limits: Indicative morning café visualisation; disclosed in visible hero caption and `ConceptLayout` bannerNote.

### Millers Close Holiday Accommodation
- `public/media/concepts/millers-close/millers-close-forest-edge.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Restored granite stone cottages with warm glowing windows beside evergreen pines beneath misty Mourne mountain slopes at dawn
  - Usage: 50/50 split architectural hero visual on `/concepts/millers-close/` & `/for/millers-close-m3c7/`
  - Limits: Indicative foothills setting visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/millers-close/millers-close-haystack-retreat.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Cosy timber cabin interior looking through wide glazed doors onto a private gravel firepit garden, drystone wall and green foothills
  - Usage: Featured Haystack E pet-friendly section plate
  - Limits: Indicative cabin/garden visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Crossgar Dental Practice
- `public/media/concepts/crossgar-dental/crossgar-dental-calm-suite.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Sunlit Scandinavian-minimalist reception lounge in porcelain white, pale eucalyptus green, warm oak joinery and travertine stone
  - Usage: Full-bleed sunlit hero backdrop on `/concepts/crossgar-dental/` & `/for/crossgar-dental-c5d2/`
  - Limits: Indicative calm reception visualisation; not a photograph of the clinic interior. Disclosed in visible hero caption and `ConceptLayout` bannerNote.
- `public/media/concepts/crossgar-dental/crossgar-dental-botanical-detail.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Ceramic cup and fresh eucalyptus sprig on honed limestone beside a sunlit window
  - Usage: Treatments section calm-sanctuary editorial plate
  - Limits: Indicative still-life visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Bridgend Studios
- `public/media/concepts/bridgend-studios/bridgend-studios-wedding-frame.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Warm silver-toned monochrome documentary wedding frame of bride and groom seen from behind walking down a misty County Down drystone lane at dusk
  - Usage: Full-bleed exhibition hero on `/concepts/bridgend-studios/` & `/for/bridgend-studios-b8s4/`
  - Limits: Indicative fine-art wedding visualisation; does not depict real clients or Michael Sheppard portfolio work. Disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/bridgend-studios/bridgend-studios-darkroom-portrait.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Photography studio and picture-framing workshop with black, brushed oak and antique brass frames beside an unbranded medium-format camera
  - Usage: Interactive in-house framing preview plate
  - Limits: Indicative studio/framing workshop visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.

### Belleek Country House
- `public/media/concepts/belleek-country-house/belleek-country-house-wedding-table.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Candlelit country-house wedding banquet table dressed in ivory linen, claret flowers, antique brass candlesticks and crystal glassware at twilight
  - Usage: Full-bleed formal wedding invitation hero backdrop on `/concepts/belleek-country-house/` & `/for/belleek-country-house-b2h9/`
  - Limits: Indicative country-house wedding visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/belleek-country-house/belleek-country-house-steak-night.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Candlelit walnut table with seared ribeye steak on dark stoneware, copper peppercorn sauce jug, charred greens and red wine
  - Usage: Friday 5pm Steak Night supper bill split plate
  - Limits: Indicative evening dining visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### The Mulberry Tree (Seaforde)
- `public/media/concepts/mulberry-tree-seaforde/mulberry-tree-woodland-table.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Sunlit upstairs bistro table beside a tall window overlooking green broadleaf woodland with blank unlabelled wine bottle, crystal glasses and pan-seared fish
  - Usage: Broadsheet front-page lead plate on `/concepts/mulberry-tree-seaforde/` & `/for/mulberry-tree-m7t5/`
  - Limits: Indicative woodland dining & BYOB visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/mulberry-tree-seaforde/mulberry-tree-larder-plate.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Overhead food still life of rosy pan-roasted venison medallions, blackberry jus, glazed root vegetables and rustic pear tart on pale stoneware
  - Usage: County Down Larder provenance trace plate
  - Limits: Indicative culinary visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.


## Newry, Mourne and Down Wave 2 elevated concepts (26 November 2026)

Twenty bespoke atmospheric visualisations (two per business) generated on 26 November 2026 with the Antigravity built-in image generator (`image-generator` subagents) across 10 independent Wave 2 businesses spanning Newry, Mourne and Down. Every image was instructed and verified to contain **zero text, zero signage, zero logos, zero watermarks, and zero identifiable human faces**, carries an on-page visible `<figcaption>` disclosure (`Visualisation (AI-generated)`), and is disclosed in `ConceptLayout` `bannerNote`. Responsive `-640.webp` and `-1265.webp` derivatives accompany each JPEG master.

### Ballymote House
- `public/media/concepts/ballymote-house/ballymote-house-georgian-facade.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: 18th-century Irish Georgian stone country house with sash windows, climbing roses and walled-garden lawns at golden hour
  - Usage: Framed album hero on `/concepts/ballymote-house/` & `/for/ballymote-house-b4m7/`
  - Limits: Indicative architectural visualisation without reference photographs; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/ballymote-house/ballymote-house-morning-table.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Sunlit Georgian breakfast table with linen cloth, vintage floral teapot, berries and Irish wheaten bread beside a tall window
  - Usage: Curtis Room & Lecale section plate
  - Limits: Indicative hospitality visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Slieve Croob Camping
- `public/media/concepts/slieve-croob-camping/slieve-croob-ridge-camp.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Lantern-lit canvas bell tent on a high green Dromara hillside beside drystone walls overlooking blue Mourne silhouettes at dusk
  - Usage: Full-bleed hero on `/concepts/slieve-croob-camping/` & `/for/slieve-croob-camping-s7c3/`
  - Limits: Indicative hillside camping visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/slieve-croob-camping/slieve-croob-farm-logs.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Stacked seasoned split ash firewood logs beside a fieldstone wall and glowing camp firepit overlooking misty hills
  - Usage: Farm facilities section plate
  - Limits: Indicative camping visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Saintfield Nursery Centre
- `public/media/concepts/saintfield-nursery/saintfield-nursery-glasshouse.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Sunlit timber-and-glass nursery conservatory lined with terracotta pots, flowering perennials and trailing evergreens
  - Usage: Split conservatory hero on `/concepts/saintfield-nursery/` & `/for/saintfield-nursery-s9n2/`
  - Limits: Indicative nursery visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/saintfield-nursery/saintfield-nursery-potting-bench.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Aged wooden potting bench with terracotta pots, jute twine, brass hand-trowel, secateurs and potted evergreens
  - Usage: Departments & visit column plate
  - Limits: Indicative botanical still-life visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Mourne Windows & Doors
- `public/media/concepts/mourne-windows/mourne-windows-bifold-view.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Contemporary Irish country home extension with slim anthracite aluminium bi-fold doors opened onto a granite patio overlooking green Mourne hills
  - Usage: Full-bleed architectural hero on `/concepts/mourne-windows/` & `/for/mourne-windows-m6w8/`
  - Limits: Indicative glazing visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/mourne-windows/mourne-windows-sash-craft.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Crisp white heritage vertical sliding sash window set in a sunlit lime-plaster reveal over a honed limestone sill
  - Usage: Craft & showroom section plate
  - Limits: Indicative architectural detail visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### DigiTech Repairs
- `public/media/concepts/digitech-repairs/digitech-repairs-workbench.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Organised electronics repair workbench with circuit board under task lamp, soldering iron, precision drivers and soft-focus oscilloscope waveform
  - Usage: Asymmetric workshop hero on `/concepts/digitech-repairs/` & `/for/digitech-repairs-d3r5/`
  - Limits: Indicative technical workshop visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/digitech-repairs/digitech-repairs-hifi-detail.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Unbranded brushed-aluminium stereo amplifier with knurled metal knobs and warm amber meter beside brass test probes
  - Usage: Bench capabilities section plate
  - Limits: Indicative audio repair visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### The Rostrevor Inn
- `public/media/concepts/the-rostrevor-inn/rostrevor-inn-fireside-session.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Candlelit 18th-century Irish pub snug with open peat fire, acoustic guitar, wooden fiddle, whiskey tumbler and stout pint
  - Usage: Full-bleed fireside hero on `/concepts/the-rostrevor-inn/` & `/for/rostrevor-inn-r4i8/`
  - Limits: Indicative traditional bar & session visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/the-rostrevor-inn/rostrevor-inn-stables-dining.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Candlelit weathered oak bistro table inside historic rubble-stone stables with roasted dish, crusty sourdough and red wine
  - Usage: Stables bistro & hours plate
  - Limits: Indicative dining visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### The Oaks Restaurant & Bar
- `public/media/concepts/the-oaks-saintfield/the-oaks-dining-room.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Sunlit modern country gastropub dining room with natural oak timber, sage-green banquettes, brass pendants and laid tables
  - Usage: Split country dining hero on `/concepts/the-oaks-saintfield/` & `/for/the-oaks-saintfield-o5k9/`
  - Limits: Indicative dining room visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/the-oaks-saintfield/the-oaks-chicken-chowder.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Seared chicken supreme over mash with charred asparagus beside creamy Irish seafood chowder and crusty bread on natural oak
  - Usage: Clip-board menu companion plate
  - Limits: Indicative culinary visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Kilmorey Arms Hotel
- `public/media/concepts/kilmorey-arms-hotel/kilmorey-arms-coastal-lounge.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Coastal Irish hotel dining room and lounge at blue hour with crisp white tablecloths and brass lamps overlooking Atlantic harbour waters and Mourne peaks
  - Usage: Full-bleed twilight hero on `/concepts/kilmorey-arms-hotel/` & `/for/kilmorey-arms-k2h6/`
  - Limits: Indicative coastal hotel visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/kilmorey-arms-hotel/kilmorey-arms-kilkeel-seafood.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Pan-roasted local white fish fillet and roasted langoustines with lemon herb butter and samphire on handmade pale porcelain
  - Usage: Under-one-mile Kilkeel Harbour seafood section plate
  - Limits: Indicative seafood plate visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### The Bridge Bar (Newry)
- `public/media/concepts/the-bridge-bar-newry/bridge-bar-cocktail-counter.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Moody copper and walnut bar counter with two crystal coupe cocktails and a rosemary-and-citrus botanical gin goblet under amber back-bar glow
  - Usage: Full-bleed cocktail hero on `/concepts/the-bridge-bar-newry/` & `/for/bridge-bar-newry-b9n4/`
  - Limits: Indicative bar counter visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/the-bridge-bar-newry/bridge-bar-evening-garden.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Festoon-lit brick-and-timber courtyard beer garden at dusk with sheltered booths, potted evergreens and warm table lanterns
  - Usage: Beer garden & 2026 celebration catering plate
  - Limits: Indicative courtyard visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Carrick Little Glamping
- `public/media/concepts/carrick-little-glamping/carrick-little-pods-twilight.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Three curved cedar glamping pods with warm amber doorway light beside Mourne granite drystone walls, purple heather, mountain peaks and distant sea
  - Usage: Full-bleed trailhead hero on `/concepts/carrick-little-glamping/` & `/for/carrick-little-glamping-c8g2/`
  - Limits: Indicative glamping pods visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/carrick-little-glamping/carrick-little-pod-interior.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Curved natural timber glamping pod interior at sunrise with wool throws and two ceramic mugs looking out the arched door to sunlit Mourne ridges
  - Usage: Pods & packing section plate
  - Limits: Indicative pod interior visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.


---

## Wave 3 NMDDC Concepts (26 November 2026)

### The Yellow Heifer (Camlough)
- `public/media/concepts/the-yellow-heifer/yellow-heifer-dining-room.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Warm evening rural Irish village bistro and steakhouse dining room with dark timber panelling, burnt-ochre banquettes, brass table lamps, and linen table settings
  - Usage: Full-bleed dining hero on `/concepts/the-yellow-heifer/` & `/for/yellow-heifer-y3h7/`
  - Limits: Indicative bistro dining room visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/the-yellow-heifer/yellow-heifer-chargrilled-steak.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Seared dry-aged Irish ribeye steak with melting herb butter, roasted vine tomatoes, copper pot of peppercorn jus, and hand-cut chips
  - Usage: Kitchen & chargrill section plate
  - Limits: Indicative dish visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Burford Lodge Guest House (Ardglass)
- `public/media/concepts/burford-lodge/burford-lodge-harbour-view.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Bright seafront guest-house window overlooking Ardglass-style stone marina walls, white sailboats, and Irish Sea morning light with crisp cotton linen
  - Usage: Full-bleed seafront hero and harbour-view stay panel on `/concepts/burford-lodge/` & `/for/burford-lodge-b5g4/`
  - Limits: Indicative coastal room visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/burford-lodge/burford-lodge-morning-breakfast.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Sunlit coastal breakfast table with smoked salmon on dark wheaten bread, poached eggs, lemon wedges, and stoneware coffee pot
  - Usage: Breakfast & coastal stay section plate
  - Limits: Indicative breakfast visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/burford-lodge/burford-lodge-family-room.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 28 November 2026
  - Subject: Bright coastal guest-house family and twin bedroom with oak headboards, white cotton linen, slate-blue wool throws, tea and kettle tray, and tall sash windows looking over the Irish Sea
  - Usage: Interactive Rooms & Stay explorer (Family and golf rooms tab) on `/concepts/burford-lodge/` & `/for/burford-lodge-b5g4/`
  - Limits: Indicative guest-house bedroom visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/burford-lodge/burford-lodge-coastal-walk.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 28 November 2026
  - Subject: Sunlit morning coastal walk with a golden-brown retriever beside a weathered granite stone harbour wall overlooking calm fishing boats and green clifftop links along the County Down coast
  - Usage: Interactive Rooms & Stay explorer (Dog-friendly stays tab) on `/concepts/burford-lodge/` & `/for/burford-lodge-b5g4/`
  - Limits: Indicative County Down coastal walk visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Meelmore Lodge (Bryansford)
- `public/media/concepts/meelmore-lodge/meelmore-lodge-trassey-trailhead.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Early morning stone-walled Mourne meadow campsite with pitched trekking tents looking up a granite track toward mist-wreathed peaks
  - Usage: Full-bleed trailhead hero on `/concepts/meelmore-lodge/` & `/for/meelmore-lodge-m8t2/`
  - Limits: Indicative Mourne trailhead visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/meelmore-lodge/meelmore-lodge-bistro-breakfast.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Timber-lined mountain bistro table with hearty Ulster fry, soda farls, steaming mug of tea, and folded hillwalking map
  - Usage: Hare's Gap Bistro section plate
  - Limits: Indicative bistro plate visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Raymie's Seafood Bar & Grill (Warrenpoint)
- `public/media/concepts/raymies-warrenpoint/raymies-seafood-platter.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Freshly landed Kilkeel langoustines and sea bass fillets with green chimichurri herb oil and charred lemon on dark glazed stoneware
  - Usage: Full-bleed seafood hero on `/concepts/raymies-warrenpoint/` & `/for/raymies-warrenpoint-r6s3/`
  - Limits: Indicative seafood dish visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/raymies-warrenpoint/raymies-lough-dining-room.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Intimate seaside evening dining room with deep navy walls, warm candlelight, crystal glassware, oak tables, and brass pendants
  - Usage: Evening dining room & Sunday lunch plate
  - Limits: Indicative dining room visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Mourne Mountains Brewery (Warrenpoint)
- `public/media/concepts/mourne-mountains-brewery/mmb-taproom-pours.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Tasting flight of four craft beers (NEIPA, helles lager, red ale, dark stout) on reclaimed oak bar counter with warm amber taproom light
  - Usage: Full-bleed taproom hero on `/concepts/mourne-mountains-brewery/` & `/for/mourne-brewery-m2b9/`
  - Limits: Indicative craft beer tasting visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/mourne-mountains-brewery/mmb-brewhouse-tanks.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Independent craft brewhouse interior with stainless fermentation vessels, copper pipework, and sacks of Irish malted barley
  - Usage: Brewhouse & ingredients section plate
  - Limits: Indicative brewhouse visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Millbrook Lodge Hotel (Ballynahinch)
- `public/media/concepts/millbrook-lodge/millbrook-georgian-gardens.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: 1800s Georgian country house hotel framed by emerald lawns, mature beech trees, white garden roses, and warm glowing sash windows at dusk
  - Usage: Full-bleed estate hero on `/concepts/millbrook-lodge/` & `/for/millbrook-lodge-m7w4/`
  - Limits: Indicative country estate visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/millbrook-lodge/millbrook-afternoon-tea.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Three-tier porcelain afternoon tea stand in a sunlit conservatory with finger sandwiches, buttermilk scones, pastries, and bone-china cups
  - Usage: The Gilmore Restaurant & Afternoon Tea plate
  - Limits: Indicative afternoon tea visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Denvir's Coaching Inn (Downpatrick)
- `public/media/concepts/denvirs-downpatrick/denvirs-hearth-snug.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Historic 17th-century Irish coaching inn snug bar with roaring open fire in a whitewashed stone hearth, dark beams, and aged oak booths
  - Usage: Full-bleed coaching inn hero on `/concepts/denvirs-downpatrick/` & `/for/denvirs-downpatrick-d4c8/`
  - Limits: Indicative historic snug visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/denvirs-downpatrick/denvirs-coaching-bedroom.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Restored coaching-inn boutique bedroom with exposed timber beams, oatmeal linen bedding, deep oxblood throw, and deep sash window light
  - Usage: Historic bedrooms section plate
  - Limits: Indicative bedroom visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### The Smugglers Table (Killyleagh)
- `public/media/concepts/the-smugglers-table/smugglers-strangford-chowder.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Rustic ceramic bowl of creamy Strangford seafood chowder with smoked haddock, prawns, and chives alongside homemade dark wheaten bread
  - Usage: Full-bleed chowder hero on `/concepts/the-smugglers-table/` & `/for/smugglers-table-s3k6/`
  - Limits: Indicative seafood chowder visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/the-smugglers-table/smugglers-waterside-tables.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Cosy coastal Irish dining room with sea-teal wainscoting, timber tables, and windows looking onto calm silvery Strangford Lough waters
  - Usage: Shore Street dining room plate
  - Limits: Indicative dining room visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Eamon McAuley Interior Design (Ballynahinch)
- `public/media/concepts/eamon-mcauley-interiors/eamon-mcauley-living-scheme.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Calm contemporary-classic County Down living room with bouclé upholstery, smoked walnut joinery, pleated silk drapery, and travertine table
  - Usage: Full-bleed interior scheme hero on `/concepts/eamon-mcauley-interiors/` & `/for/eamon-mcauley-e5d9/`
  - Limits: Indicative residential interior visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/eamon-mcauley-interiors/eamon-mcauley-fabric-atelier.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Interior design studio worktable with Irish linen, herringbone wool, brushed bronze hardware, limestone tiles, and hand-stitched pleats
  - Usage: High Street showroom & fabric atelier plate
  - Limits: Indicative design atelier visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### The Barn Bar & Country Kitchen (Saul, Downpatrick)
- `public/media/concepts/the-barn-saul/barn-saul-stone-tavern.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Whitewashed and stone-dressed rural County Down country tavern tucked among green drumlin hills at golden hour with glowing windows
  - Usage: Full-bleed tavern hero on `/concepts/the-barn-saul/` & `/for/the-barn-saul-b6s2/`
  - Limits: Indicative country tavern visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/the-barn-saul/barn-saul-sunday-roast.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Country kitchen Sunday roast of sliced sirloin beef, crisp roast potatoes, honey carrots, Yorkshire pudding, and rich gravy on oak
  - Usage: Country kitchen & Sunday roast plate
  - Limits: Indicative Sunday roast visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.


---

## Wave 4 NMDDC Concepts (26 November 2026)

### Murlands Solicitors (Ballynahinch & Downpatrick)
- `public/media/concepts/murlands-solicitors/murlands-chambers-hero.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Georgian County Down legal chambers with heritage-green panelling, mahogany bookshelves, walnut conference table and brass desk lamp
  - Usage: Hero on `/concepts/murlands-solicitors/` & `/for/murlands-solicitors-m4l8/`
  - Limits: Indicative legal chambers visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/murlands-solicitors/murlands-county-down-desk.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Solicitor's oak desk beside sunlit window with cream parchment deeds tied with green ribbon and brass paperweight
  - Usage: Practice areas & County Down heritage section plate
  - Limits: Indicative office detail visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### McVeigh Property Services (Newry)
- `public/media/concepts/mcveigh-property/mcveigh-property-hero.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Contemporary County Down stone-and-render family home overlooking green hills near Newry at golden hour
  - Usage: Hero on `/concepts/mcveigh-property/` & `/for/mcveigh-property-m5v2/`
  - Limits: Indicative residential property visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/mcveigh-property/mcveigh-keys-interior.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Bright modern Northern Ireland open-plan kitchen and living space with brass house key resting on travertine tray
  - Usage: Sales, lettings & valuation section plate
  - Limits: Indicative interior visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Tory Bush Cottages (Kilcoo / Tollymore)
- `public/media/concepts/tory-bush-cottages/tory-bush-cottages-hero.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Restored County Down stone holiday cottage with glowing windows and paddock fence overlooking forested Mourne foothills
  - Usage: Hero on `/concepts/tory-bush-cottages/` & `/for/tory-bush-t7c4/`
  - Limits: Indicative cottage exterior visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/tory-bush-cottages/tory-bush-hearth-interior.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Stone cottage living room with vaulted oak beams, wood-burning stove, Donegal wool throws and wide Mourne hill views
  - Usage: Cottages & Eco Loft section plate
  - Limits: Indicative cottage interior visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### The Cuan (Strangford)
- `public/media/concepts/the-cuan/the-cuan-harbour-dining.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Candlelit maritime-blue seafood dining room in Strangford village with fresh local oysters on ice and twilight harbour light
  - Usage: Hero on `/concepts/the-cuan/` & `/for/the-cuan-c6s9/`
  - Limits: Indicative harbour dining visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/the-cuan/the-cuan-luxury-room.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Coastal village boutique hotel bedroom with tailored oatmeal headboard, navy throw and Strangford Lough morning views
  - Usage: Luxury rooms & Cuan House section plate
  - Limits: Indicative bedroom visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Mount Panther Farm Park (Clough)
- `public/media/concepts/mount-panther-farm/mount-panther-farm-hero.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Sunlit County Down family farm park pastures with Highland calves and alpacas grazing near a timber barn and distant Mourne peaks
  - Usage: Hero on `/concepts/mount-panther-farm/` & `/for/mount-panther-m3p7/`
  - Limits: Indicative farm park visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/mount-panther-farm/mount-panther-orchard-play.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Rustic farm park courtyard with timber picnic tables, flowering borders and seasonal harvest crates under mature beech trees
  - Usage: Seasonal events & school trips section plate
  - Limits: Indicative courtyard visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Chestnutt Holiday Parks (Cranfield, Kilkeel)
- `public/media/concepts/chestnutt-holiday-parks/chestnutt-cranfield-beach.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Golden afternoon Cranfield Beach panorama with pale sand, sea-grass dunes, modern holiday lodges and Mourne mountain backdrop
  - Usage: Hero on `/concepts/chestnutt-holiday-parks/` & `/for/chestnutt-parks-c8k3/`
  - Limits: Indicative coastal park visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/chestnutt-holiday-parks/chestnutt-lodge-deck.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Sunlit cedar-clad holiday lodge deck with outdoor armchairs and panoramic views over Carlingford Lough
  - Usage: Holiday homes & Cranfield Sands Cottage section plate
  - Limits: Indicative lodge deck visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Carrive Grove Garden Centre (Forkhill)
- `public/media/concepts/carrive-grove-garden/carrive-grove-nursery.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Independent Ring of Gullion plant nursery with specimen hedging, flowering shrubs, terracotta pots and South Armagh hills
  - Usage: Hero on `/concepts/carrive-grove-garden/` & `/for/carrive-grove-c2g5/`
  - Limits: Indicative nursery visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/carrive-grove-garden/carrive-grove-hedging.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Sunlit close-up of pruned evergreen topiary, young fruit trees and earthenware planters along a gravel nursery walkway
  - Usage: Bare-root hedging & seasonal stock plate
  - Limits: Indicative plant stock visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Woodhill Kitchens (Drumaness)
- `public/media/concepts/woodhill-kitchens/woodhill-fitted-kitchen.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Handmade shaker kitchen in deep sage-charcoal cabinetry with honed quartz island, brass handles and smoked-oak shelving
  - Usage: Hero on `/concepts/woodhill-kitchens/` & `/for/woodhill-kitchens-w6k4/`
  - Limits: Indicative kitchen joinery visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/woodhill-kitchens/woodhill-sliderobe-bedroom.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Contemporary fitted bedroom with bespoke floor-to-ceiling sliding wardrobes in muted putty-linen and smoked oak trim
  - Usage: Sliderobes & fitted bedrooms plate
  - Limits: Indicative fitted bedroom visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Ross Cycles (Castlewellan)
- `public/media/concepts/ross-cycles/ross-cycles-workshop.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Independent bicycle workshop with electric mountain bike in repair stand, metric tool wall and racked trail tyres
  - Usage: Hero on `/concepts/ross-cycles/` & `/for/ross-cycles-r9b6/`
  - Limits: Indicative cycle workshop visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/ross-cycles/ross-cycles-castlewellan-trail.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Morning pine-forest singletrack trail in Castlewellan Forest Park with a full-suspension trail bike resting beside a stone wall
  - Usage: Castlewellan trails & Volt e-bike section plate
  - Limits: Indicative trail visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Guru Indian Cuisine (Newry)
- `public/media/concepts/guru-indian-newry/guru-indian-feast.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Evening Indian dining spread in hammered copper bowls with saffron butter chicken, tandoori lamb tikka, blistered garlic naan and basmati pilau
  - Usage: Hero on `/concepts/guru-indian-newry/` & `/for/guru-indian-g4n7/`
  - Limits: Indicative Indian feast visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/guru-indian-newry/guru-indian-dining-room.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 26 November 2026
  - Subject: Upscale modern Indian restaurant dining room with deep indigo walls, warm brass lattice lanterns and dark timber tables
  - Usage: Evening dining & gift cards section plate
  - Limits: Indicative dining room visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

---

## Wave 5 NMDDC Concept Visualisations (27 November 2026)

Twenty bespoke AI-generated editorial visualisations (2 per business, processed into `.jpg`, `-1265.webp`, and `-640.webp`) created for the 10 Wave 5 NMDDC concepts. Every image is explicitly disclosed in visible `<figcaption>` copy and the `ConceptLayout` `bannerNote`.

### The Kilbroney Centre (Rostrevor)
- `public/media/concepts/kilbroney-centre/kilbroney-woodland-retreat.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 27 November 2026
  - Subject: Stone-and-timber residential retreat building nestled in Rostrevor oak woodland with soft morning sunbeams and Mourne slopes behind
  - Usage: Hero on `/concepts/kilbroney-centre/` & `/for/kilbroney-centre-k5r3/`
  - Limits: Indicative woodland retreat visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/kilbroney-centre/kilbroney-outdoor-activity.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 27 November 2026
  - Subject: Woodland campfire clearing with timber benches beside a County Down forest trail and distant glimpse of Carlingford Lough
  - Usage: Outdoor grounds & youth camps section plate
  - Limits: Indicative grounds visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Maurice Murphy Car Sales (Newry)
- `public/media/concepts/maurice-murphy-cars/maurice-murphy-forecourt.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 27 November 2026
  - Subject: Independent County Down car dealership forecourt with modern SUVs and saloons parked cleanly along a stone wall at golden hour
  - Usage: Hero on `/concepts/maurice-murphy-cars/` & `/for/maurice-murphy-m8c4/`
  - Limits: Indicative forecourt visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/maurice-murphy-cars/maurice-murphy-interior.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 27 November 2026
  - Subject: Spotless modern vehicle cabin interior with stitched dark leather steering wheel and brushed metal trim in soft daylight
  - Usage: Prepared stock & hand-picked quality section plate
  - Limits: Indicative vehicle interior visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Evvrclean (Newry)
- `public/media/concepts/evvrclean-newry/evvrclean-commercial-space.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 27 November 2026
  - Subject: Sunlit modern office reception and glass-walled boardroom with gleaming oak floors and spotless surfaces
  - Usage: Hero on `/concepts/evvrclean-newry/` & `/for/evvrclean-newry-e7c2/`
  - Limits: Indicative commercial space visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/evvrclean-newry/evvrclean-laundrette-linens.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 27 November 2026
  - Subject: Crisp pressed stacks of white cotton towels and linens resting on a pale timber bench beside stainless commercial laundry drums
  - Usage: Commercial laundrette & linen care section plate
  - Limits: Indicative laundrette visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Whitewater Brewing Co. (Castlewellan)
- `public/media/concepts/whitewater-brewery/whitewater-brewhouse-taps.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 27 November 2026
  - Subject: Rural Irish craft brewery taproom with copper and stainless vessels visible behind timber-framed glass and three poured craft beers on oak
  - Usage: Hero on `/concepts/whitewater-brewery/` & `/for/whitewater-brewery-w4b8/`
  - Limits: Indicative brewhouse & taproom visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/whitewater-brewery/whitewater-beer-dough-pizza.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 27 November 2026
  - Subject: Wood-fired beer-dough sourdough pizza on a timber paddle beside a poured amber craft pint on a rustic oak table
  - Usage: Beer Dough Pizzeria & Tours section plate
  - Limits: Indicative pizzeria visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Beer Hut Brewing (Kilkeel)
- `public/media/concepts/beer-hut-brewing/beer-hut-taproom-evening.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 27 November 2026
  - Subject: Intimate industrial-craft Saturday brewery taproom under warm festoon bulbs with fermenters and poured hazy IPA and stout
  - Usage: Hero on `/concepts/beer-hut-brewing/` & `/for/beer-hut-brewing-b3h6/`
  - Limits: Indicative Saturday taproom visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/beer-hut-brewing/beer-hut-fermenters-pour.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 27 November 2026
  - Subject: Close-up pour of golden hazy IPA from a steel tap into a stemmed tasting glass against dark slate and stainless steel tanks
  - Usage: Small-batch brewhouse & Sub Club section plate
  - Limits: Indicative craft beer pour visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Ring of Gullion Cycles (Drumintee, Newry)
- `public/media/concepts/ring-of-gullion-cycles/gullion-cycles-showroom.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 27 November 2026
  - Subject: Modern independent cycle showroom displaying road, gravel and electric mountain bikes against dark slate and warm timber racks
  - Usage: Hero on `/concepts/ring-of-gullion-cycles/` & `/for/ring-gullion-cycles-r5g9/`
  - Limits: Indicative bike showroom visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/ring-of-gullion-cycles/gullion-cycles-mountain-road.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 27 November 2026
  - Subject: Gravel and mountain bike overlooking heather-clad Slieve Gullion hills and winding South Armagh country lanes at dawn
  - Usage: Ring of Gullion trails & e-bike fitting section plate
  - Limits: Indicative local riding visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### The Artisan Cookhouse (Strangford)
- `public/media/concepts/artisan-cookhouse/artisan-cookhouse-dining.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 27 November 2026
  - Subject: Refined coastal village bistro table set with seasonal County Down seafood plate, artisan sourdough and candlelight
  - Usage: Hero on `/concepts/artisan-cookhouse/` & `/for/artisan-cookhouse-a4c7/`
  - Limits: Indicative bistro dining visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/artisan-cookhouse/artisan-cookhouse-room.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 27 November 2026
  - Subject: Tranquil Strangford village guest bedroom with crisp white linen, coastal-blue wool throw and bright morning sash window
  - Usage: Stay on Kildare Street & culinary experiences section plate
  - Limits: Indicative bedroom visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Meadow Farm Shop (Crossgar / Downpatrick)
- `public/media/concepts/meadow-farm-shop/meadow-farm-harvest.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 27 November 2026
  - Subject: Sunlit County Down farm shop wooden crates overflowing with brushed soil-grown potatoes, root vegetables, seasonal greens and artisan jars
  - Usage: Hero on `/concepts/meadow-farm-shop/` & `/for/meadow-farm-shop-m9f4/`
  - Limits: Indicative farm shop visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/meadow-farm-shop/meadow-farm-tearoom.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 27 November 2026
  - Subject: Cosy country farm tearoom table with freshly baked buttermilk scones, berry jam, teapot and morning light overlooking green fields
  - Usage: Farm tearoom & local larder section plate
  - Limits: Indicative tearoom visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### The Maghera Inn (Maghera, Castlewellan)
- `public/media/concepts/the-maghera-inn/maghera-inn-hearth.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 27 November 2026
  - Subject: Warm atmospheric Irish country inn dining room with glowing hearth fire, dark oak tables, brass lamps and Mourne stone walls
  - Usage: Hero on `/concepts/the-maghera-inn/` & `/for/maghera-inn-m6i2/`
  - Limits: Indicative country inn visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/the-maghera-inn/maghera-inn-sunday-table.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 27 November 2026
  - Subject: Traditional County Down Sunday roast and pub supper spread with carved beef, seasonal vegetables and dark stout on dark oak
  - Usage: Kitchen menus & private receptions section plate
  - Limits: Indicative dining spread visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### East Down Yacht Club (Killyleagh)
- `public/media/concepts/east-down-yacht-club/east-down-sailing.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 27 November 2026
  - Subject: Crisp white sailing dinghies and keelboats tacking across sparkling Strangford Lough waters with green County Down drumlins behind
  - Usage: Hero on `/concepts/east-down-yacht-club/` & `/for/east-down-yc-e3y5/`
  - Limits: Indicative Strangford Lough sailing visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.
- `public/media/concepts/east-down-yacht-club/east-down-lough-shore.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 27 November 2026
  - Subject: Quiet lakeside shoreline club slipway and grassy coastal caravan pitch overlooking calm golden-hour waters on Strangford Lough
  - Usage: Caravan & camping park and RYA training section plate
  - Limits: Indicative shoreline & park visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.


## NMDDC Wave 6 — 29 November 2026

Ten live-verified independent businesses across Newry, Mourne and Down (Crossgar, Ardglass, Killyleagh, Kilkeel, Rathfriland, Warrenpoint, Rostrevor, and Newry). Each pair of 16:9 editorial visualisations was generated on 29 November 2026 with the built-in `image-generator`, converted into `.jpg`, `-1265.webp`, and `-640.webp`, and carries a visible disclosure in both `<figcaption>` / hero credit and the `ConceptLayout` `bannerNote`.

### Rademon Estate Distillery (Crossgar)
- `public/media/concepts/rademon-estate-distillery/rademon-still-house.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Stone-walled Irish country estate distillery still house at twilight with gleaming hand-hammered copper pot stills and atmospheric slate shadows
  - Usage: Hero on `/concepts/rademon-estate-distillery/` & `/for/rademon-estate-r6d2/`
  - Limits: Indicative still house visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/rademon-estate-distillery/rademon-tasting-bar.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Distillery tasting flight with cut-crystal botanical gin glass and Glencairn amber Irish whiskey glass on seasoned dark oak
  - Usage: Tasting experiences & bottle shop section plate
  - Limits: Indicative tasting flight visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Ardglass Golf Club (Ardglass)
- `public/media/concepts/ardglass-golf-club/ardglass-links-cliffs.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Morning coastal view of Irish Sea cliffside links fairways, fescue rough, dark coastal cliffs, and Atlantic-blue waters in County Down
  - Usage: Hero on `/concepts/ardglass-golf-club/` & `/for/ardglass-golf-a6g4/`
  - Limits: Indicative coastal links visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/ardglass-golf-club/ardglass-clubhouse-terrace.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Historic crenellated stone clubhouse terrace overlooking a coastal links green and harbour below in late-afternoon County Down light
  - Usage: 1405 clubhouse & hospitality section plate
  - Limits: Indicative clubhouse terrace visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### The Dufferin Arms (Killyleagh)
- `public/media/concepts/the-dufferin-arms/dufferin-arms-interior.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Warm dusk interior of a traditional County Down coaching inn pub with mahogany bar, brass sconces, and stone hearth fire
  - Usage: Hero on `/concepts/the-dufferin-arms/` & `/for/dufferin-arms-d4a9/`
  - Limits: Indicative coaching inn visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/the-dufferin-arms/dufferin-arms-kitchen.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Candlelit Irish pub supper with pan-seared local sea bass, slow-braised County Down beef, dark stout, and sourdough on dark oak
  - Usage: Kitchen & Sunday table section plate
  - Limits: Indicative pub supper visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Cunningham's Butchers, Foodhall & Bistro (Kilkeel)
- `public/media/concepts/cunninghams-kilkeel/cunninghams-salt-chamber.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Backlit Himalayan pink salt brick dry-aging chamber inside a dark slate and oak craft butchery hall
  - Usage: Hero on `/concepts/cunninghams-kilkeel/` & `/for/cunninghams-kilkeel-c8k5/`
  - Limits: Indicative dry-aging chamber visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/cunninghams-kilkeel/cunninghams-foodhall-bistro.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Bright morning Irish farm foodhall and bistro counter stocked with rustic sourdough, local cheeses, preserves, and cooked breakfast plates
  - Usage: Foodhall & Newcastle Street bistro section plate
  - Limits: Indicative foodhall & bistro visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Milestone Rathfriland (Rathfriland)
- `public/media/concepts/milestone-rathfriland/milestone-foodhall-bakery.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Sunlit interior of an independent County Down country foodhall and craft bakery counter with oak shelving, tarts, sourdough, and produce crates
  - Usage: Hero on `/concepts/milestone-rathfriland/` & `/for/milestone-rathfriland-m7r3/`
  - Limits: Indicative foodhall & bakery visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/milestone-rathfriland/milestone-loft-wine.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Afternoon café table with flat white coffees and celebration cake slices beside timber wine-cellar racks in gentle County Down sunlight
  - Usage: Loft 56 café, bakery & wine cellar section plate
  - Limits: Indicative café & wine cellar visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### The Whistledown Hotel (Warrenpoint)
- `public/media/concepts/whistledown-hotel/whistledown-lough-twilight.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Blue-hour twilight architectural view from a coastal seafront hotel terrace overlooking Carlingford Lough and the Cooley Mountains
  - Usage: Hero on `/concepts/whistledown-hotel/` & `/for/whistledown-hotel-w5h8/`
  - Limits: Indicative Carlingford Lough seafront visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/whistledown-hotel/whistledown-dining-suite.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Sunlit coastal hotel suite and dining table dressed with crisp white linen and champagne flutes overlooking Carlingford Lough
  - Usage: Rooms, Finn's Bar & wedding suites section plate
  - Limits: Indicative sea-view dining suite visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Wood Innovations (Newry & Warrenpoint)
- `public/media/concepts/wood-innovations/wood-innovations-showroom.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Sunlit contemporary flooring showroom with European herringbone oak floorboards, minimalist timber sample monoliths, and steel-framed windows
  - Usage: Hero on `/concepts/wood-innovations/` & `/for/wood-innovations-w9i4/`
  - Limits: Indicative flooring showroom visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/wood-innovations/wood-innovations-oak-detail.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Macro editorial study of hand-brushed wide-plank engineered oak, smoked walnut chevron, and matte hardwood samples beside brass rule and stone
  - Usage: Hardwood specification & trade collections section plate
  - Limits: Indicative timber flooring sample visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### The Sands B&B (Rostrevor)
- `public/media/concepts/the-sands-rostrevor/the-sands-coastal-room.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Serene coastal boutique guest bedroom in soft morning light with crisp white bedding, slate-blue wool throw, and sash windows overlooking Carlingford Lough
  - Usage: Hero on `/concepts/the-sands-rostrevor/` & `/for/the-sands-rostrevor-s4r6/`
  - Limits: Indicative guest bedroom visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/the-sands-rostrevor/the-sands-morning-table.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Sunlit coastal guesthouse breakfast table with sliced Irish wheaten bread, berries, ceramic teapot, and coffee overlooking bay waters
  - Usage: Morning breakfast & Rostrevor stay section plate
  - Limits: Indicative breakfast table visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### CD Architects (Newry)
- `public/media/concepts/cd-architects-newry/cd-architects-pavilion.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Contemporary Irish stone, warm timber, and frameless glass residential pavilion nestled into rolling County Down countryside under soft overcast sky
  - Usage: Hero on `/concepts/cd-architects-newry/` & `/for/cd-architects-c3a7/`
  - Limits: Indicative architectural project visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/cd-architects-newry/cd-architects-studio.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Minimalist architectural studio oak worktable in daylight with basswood scale model, rolled floor plans, limestone samples, and brass drafting tools
  - Usage: Practice approach & project management section plate
  - Limits: Indicative design studio visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Newry Foot Clinic (Newry)
- `public/media/concepts/newry-foot-clinic/newry-foot-clinic-suite.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Sunlit private podiatry reception and consultation space with pale porcelain walls, ash timber panelling, and indoor olive greenery
  - Usage: Hero on `/concepts/newry-foot-clinic/` & `/for/newry-foot-clinic-n6f2/`
  - Limits: Indicative clinical reception visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/newry-foot-clinic/newry-foot-clinic-orthotics.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Minimalist clinical studio close-up of a precision 3D-printed bespoke ergonomic orthotic insole beside a matte dark pressure-plate gait mat
  - Usage: Footscan gait analysis & Phits 3D orthotics section plate
  - Limits: Indicative clinical orthotics visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.


## NMDDC Wave 7 — 29 November 2026

Ten live-verified independent businesses across Newry, Mourne and Down (Ballynahinch, Downpatrick, Kilkeel, Newry, Warrenpoint, Crossmaglen, Camlough, and Saintfield). Each pair of 16:9 editorial visualisations was generated on 29 November 2026 with the built-in `image-generator`, converted into `.jpg`, `-1265.webp`, and `-640.webp`, and carries a visible disclosure in both `<figcaption>` / hero credit and the `ConceptLayout` `bannerNote`.

### Montalto Estate (Ballynahinch)
- `public/media/concepts/montalto-estate/montalto-gardens-dusk.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Golden-hour view across a historic County Down country estate walled garden, reflection lake, and copper beech parkland
  - Usage: Hero on `/concepts/montalto-estate/` & `/for/montalto-estate-m7e2/`
  - Limits: Indicative estate gardens visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/montalto-estate/montalto-cafe-terrace.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Sunlit Georgian carriage-house café table with seasonal afternoon tea, scones, and bone china teapot overlooking green estate lawns
  - Usage: The Café & afternoon tea section plate
  - Limits: Indicative café & afternoon tea visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Finnebrogue Woods (Downpatrick)
- `public/media/concepts/finnebrogue-woods/finnebrogue-tipi-dusk.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Twilight view of illuminated Nordic canvas tipis glowing beside a still woodland lake surrounded by tall County Down pines
  - Usage: Hero on `/concepts/finnebrogue-woods/` & `/for/finnebrogue-woods-f7w4/`
  - Limits: Indicative lakeside tipi venue visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/finnebrogue-woods/finnebrogue-wild-fire.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Woodland bushcraft and wild-cooking table under dappled oak canopy with cast-iron skillet over hardwood embers and timber benches
  - Usage: Bushcraft, wild cooking & Fodder in the Woods section plate
  - Limits: Indicative wild-cooking visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### The Primrose (Ballynahinch)
- `public/media/concepts/the-primrose-ballynahinch/primrose-dining-room.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Sunlit heritage Irish bistro dining room with sage panelling, oak tables, linen napkins, and Main Street daylight
  - Usage: Hero on `/concepts/the-primrose-ballynahinch/` & `/for/the-primrose-p7b6/`
  - Limits: Indicative dining room visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/the-primrose-ballynahinch/primrose-steak-supper.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Seared prime County Down steak with herb butter, seasonal greens, and creamy Irish seafood chowder on oak
  - Usage: Kitchen menus & Sunday dining section plate
  - Limits: Indicative restaurant dishes visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Kilkeel Golf Club (Kilkeel)
- `public/media/concepts/kilkeel-golf-club/kilkeel-parkland-mournes.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Early-morning parkland golf fairway and manicured green rising directly beneath the Mourne Mountains
  - Usage: Hero on `/concepts/kilkeel-golf-club/` & `/for/kilkeel-golf-k7g3/`
  - Limits: Indicative Mourne Parkland course visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/kilkeel-golf-club/kilkeel-clubhouse-green.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Sunlit parkland 18th green, bunker, and stone clubhouse veranda framed by mature oaks and Mourne foothills
  - Usage: Societies, Play & Stay & clubhouse section plate
  - Limits: Indicative clubhouse & green visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Tullymurry Equestrian Centre (Downpatrick)
- `public/media/concepts/tullymurry-equestrian/tullymurry-paddock-morning.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Rider on a bay Irish sport horse trotting across a morning sand arena framed by timber fencing and County Down drumlins
  - Usage: Hero on `/concepts/tullymurry-equestrian/` & `/for/tullymurry-equestrian-t7e5/`
  - Limits: Indicative riding arena visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/tullymurry-equestrian/tullymurry-stables-yard.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Traditional dark-green wooden stable doors in an Irish country equestrian yard with leather tack and a chestnut horse looking out
  - Usage: Livery, holiday camps & riding school section plate
  - Limits: Indicative stable yard visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Duality Healthcare (Newry)
- `public/media/concepts/duality-healthcare/duality-clinic-reception.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Sunlit architectural private medical clinic lounge with pale limestone walls, oak consultation doors, and calm greenery
  - Usage: Hero on `/concepts/duality-healthcare/` & `/for/duality-healthcare-d7h8/`
  - Limits: Indicative Newry clinic reception visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/duality-healthcare/duality-consultation-suite.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Bright private medical consultation suite with oak desk, stethoscope, examination couch, and tall frosted windows
  - Usage: Private GP & diagnostics clinics section plate
  - Limits: Indicative consultation room visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Luke Curran & Co. Solicitors (Newry)
- `public/media/concepts/luke-curran-solicitors/luke-curran-bank-buildings.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Overcast architectural elevation of a restored Georgian cut-granite corner townhouse and bank building on a quiet Irish market street
  - Usage: Hero on `/concepts/luke-curran-solicitors/` & `/for/luke-curran-l7s9/`
  - Limits: Indicative Hill Street granite architecture visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/luke-curran-solicitors/luke-curran-boardroom.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Quiet private legal consultation room with tall Georgian windows, walnut table, bound volumes, and brass lamp
  - Usage: Legal services & consultation section plate
  - Limits: Indicative consultation room visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Lee Opticians (Warrenpoint, Crossmaglen & Camlough)
- `public/media/concepts/lee-opticians/lee-opticians-gallery.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Sunlit independent optical showroom with brushed oak shelving holding tortoiseshell and titanium eyewear against pale plaster
  - Usage: Hero on `/concepts/lee-opticians/` & `/for/lee-opticians-l7o4/`
  - Limits: Indicative optical practice showroom visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/lee-opticians/lee-opticians-dispensing.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Handcrafted acetate and titanium eyeglasses laid cleanly on a pale travertine dispensing tray beside precision optical lenses
  - Usage: Eyewear & clinical eye care section plate
  - Limits: Indicative dispensing study visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Ashwood Veterinary Clinic (Saintfield)
- `public/media/concepts/ashwood-vets-saintfield/ashwood-vets-clinic.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Sunlit modern veterinary clinic waiting space with warm pale oak floor, greenery, and a calm golden retriever on the right
  - Usage: Hero on `/concepts/ashwood-vets-saintfield/` & `/for/ashwood-vets-a7v2/`
  - Limits: Indicative Saintfield clinic waiting area visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/ashwood-vets-saintfield/ashwood-vets-care.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Gentle close-up of a calm terrier dog on a clean veterinary examination table beside a stethoscope in soft window light
  - Usage: Preventive care & surgery section plate
  - Limits: Indicative veterinary care visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### The Corn Dolly Bakery & Café (Newry & Warrenpoint)
- `public/media/concepts/corn-dolly-bakery/corn-dolly-bakehouse.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Warm morning craft bakery counter with crusty wheaten loaves, glazed scones, and tiered fresh-cream sponge cakes on dark timber
  - Usage: Hero on `/concepts/corn-dolly-bakery/` & `/for/corn-dolly-c7b5/`
  - Limits: Indicative artisan bakehouse visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/corn-dolly-bakery/corn-dolly-cakes-cafe.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 29 November 2026
  - Subject: Sunlit bakery café table with sliced Irish soda bread, homemade lemon meringue tart, and fresh coffee on warm timber
  - Usage: Bakery café & celebration cakes section plate
  - Limits: Indicative bakery café visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.


## NMDDC Wave 8 — 30 November 2026

Ten live-verified independent businesses across Newry, Mourne and Down (Strangford, Castlewellan, Newry, Rathfriland, Mayobridge, Rostrevor, Annalong, and Kilkeel). Each pair of 16:9 editorial visualisations was generated on 30 November 2026 with the built-in `image-generator`, converted into `.jpg`, `-1265.webp`, and `-640.webp`, and carries a visible disclosure in both `<figcaption>` / hero credit and the `ConceptLayout` `bannerNote`.

### Strangford Boat Excursions (Strangford)
- `public/media/concepts/strangford-boat-excursions/strangford-rib-narrows.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 30 November 2026
  - Subject: Rigid inflatable excursion boat carving a white wake across Atlantic-blue Strangford Narrows with County Down shoreline and stone castle tower
  - Usage: Hero on `/concepts/strangford-boat-excursions/` & `/for/strangford-boats-s8b4/`
  - Limits: Indicative Strangford Narrows RIB excursion visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/strangford-boat-excursions/strangford-lough-wildlife.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 30 November 2026
  - Subject: Calm Strangford Lough rocky reefs with grey seals basking in coastal sunlight and emerald-blue tidal water
  - Usage: Wildlife & charter tours section plate
  - Limits: Indicative Strangford Lough marine wildlife visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Hillyard House Hotel (Castlewellan)
- `public/media/concepts/hillyard-house-hotel/hillyard-house-twilight.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 30 November 2026
  - Subject: Blue-hour twilight facade of a refined stone boutique hotel with glowing sash windows beside Castlewellan forest-park gates
  - Usage: Hero on `/concepts/hillyard-house-hotel/` & `/for/hillyard-house-h8c2/`
  - Limits: Indicative Castlewellan boutique hotel visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/hillyard-house-hotel/hillyard-yard-dining.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 30 November 2026
  - Subject: Warm-lit modern Irish hotel dining room and bar corner with brass lamps, linen tables, and plated County Down dishes
  - Usage: The Yard Restaurant & Mrs. Coleman's Bar section plate
  - Limits: Indicative hotel dining & bar visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Jack Murphy Jewellers (Newry)
- `public/media/concepts/jack-murphy-jewellers/jack-murphy-atelier.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 30 November 2026
  - Subject: Editorial still life of an 18ct gold Claddagh ring and solitaire diamond ring on pale honed travertine stone in gallery daylight
  - Usage: Hero on `/concepts/jack-murphy-jewellers/` & `/for/jack-murphy-j8m6/`
  - Limits: Indicative fine jewellery atelier visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/jack-murphy-jewellers/jack-murphy-showroom.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 30 November 2026
  - Subject: Sunlit fine jewellery consultation table in pale oak and brushed brass with velvet ring trays and jeweller's loupe
  - Usage: Hill Street showroom & bespoke appointments section plate
  - Limits: Indicative jewellery showroom visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### George Preston Florist (Newry)
- `public/media/concepts/george-preston-florist/george-preston-bench.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 30 November 2026
  - Subject: Sunlit botanical florist workbench overflowing with seasonal garden roses, eucalyptus, ranunculus, stoneware vases, and brass shears
  - Usage: Hero on `/concepts/george-preston-florist/` & `/for/george-preston-g8f3/`
  - Limits: Indicative Sugar Island florist studio visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/george-preston-florist/george-preston-gifts.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 30 November 2026
  - Subject: Sunlit shop shelf featuring hand-wrapped seasonal bouquets alongside artisanal scented candles, ceramic vessels, and ribbons
  - Usage: Weddings, sympathy & Irish gifts section plate
  - Limits: Indicative floral & gifting shelf visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### The Homeland Diner (Rathfriland)
- `public/media/concepts/the-homeland-diner/homeland-diner-mournes.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 30 November 2026
  - Subject: Golden-hour interior of a timber-and-stone hilltop Irish diner booth looking out toward the silhouettes of the Mourne Mountains
  - Usage: Hero on `/concepts/the-homeland-diner/` & `/for/homeland-diner-h8r5/`
  - Limits: Indicative Rathfriland hilltop diner visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/the-homeland-diner/homeland-diner-table.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 30 November 2026
  - Subject: Comforting freshly cooked County Down bistro and diner spread with homemade steak pie, chips, seasonal greens, and fruit crumble
  - Usage: Eat-in classics, evening bistro & catering section plate
  - Limits: Indicative diner dishes visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Michael Walsh Physio (Mayobridge)
- `public/media/concepts/michael-walsh-physio/walsh-performance-studio.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 30 November 2026
  - Subject: Dark architectural high-performance strength and physiotherapy training studio with turf sled lane, matte racks, and directional skylight
  - Usage: Hero on `/concepts/michael-walsh-physio/` & `/for/michael-walsh-m8p9/`
  - Limits: Indicative Mayobridge performance studio visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/michael-walsh-physio/walsh-physio-treatment.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 30 November 2026
  - Subject: Bright sports physiotherapy treatment and diagnostic screening suite with assessment plinth and force-plate equipment
  - Usage: Physiotherapy, athlete profiling & rehabilitation section plate
  - Limits: Indicative physiotherapy clinic visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### East Coast Adventure (Rostrevor)
- `public/media/concepts/east-coast-adventure/east-coast-rostrevor-trail.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 30 November 2026
  - Subject: Atmospheric County Down forest and mountain trail above Carlingford Lough in golden morning mist with mountain bikers and evergreen pines
  - Usage: Hero on `/concepts/east-coast-adventure/` & `/for/east-coast-e8a7/`
  - Limits: Indicative Rostrevor mountain adventure visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/east-coast-adventure/east-coast-revive-sauna.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 30 November 2026
  - Subject: Cedarwood outdoor barrel sauna steaming softly beside a clear rocky mountain plunge stream and pine woodland
  - Usage: Revive Saunas & Mountain Lodge stays section plate
  - Limits: Indicative outdoor sauna & lodge visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### A. Robinson & Son (Annalong)
- `public/media/concepts/a-robinson-stone/a-robinson-granite-yard.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 30 November 2026
  - Subject: Architectural study of hand-dressed silver-grey Mourne granite masonry blocks, chiselled stone sills, and sunlit stone workshop facade
  - Usage: Hero on `/concepts/a-robinson-stone/` & `/for/a-robinson-r8s4/`
  - Limits: Indicative Annalong granite masonry yard visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/a-robinson-stone/a-robinson-stone-craft.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 30 November 2026
  - Subject: Close-up architectural study of honed Mourne granite, dark Irish slate, and marble slab edge profiles beside mason's mallet and square
  - Usage: Stonework specification & restoration section plate
  - Limits: Indicative natural stone craft visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Strangford Coffee Roastery (Strangford Lough)
- `public/media/concepts/strangford-coffee-roastery/strangford-coffee-roaster.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 30 November 2026
  - Subject: Warm atmospheric small-batch cast-iron drum coffee roaster cooling freshly roasted bronze beans inside a timber-and-stone workshop
  - Usage: Hero on `/concepts/strangford-coffee-roastery/` & `/for/strangford-coffee-s8c3/`
  - Limits: Indicative small-batch roastery visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/strangford-coffee-roastery/strangford-coffee-pour.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 30 November 2026
  - Subject: Sunlit pour-over glass carafe and ceramic espresso cup beside roasted coffee beans on a weathered coastal oak bench
  - Usage: Brew guides, subscriptions & wholesale section plate
  - Limits: Indicative specialty coffee pour visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### NearyNógs Stoneground Chocolate (Kilkeel)
- `public/media/concepts/nearynogs-chocolate/nearynogs-cacao-atelier.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 30 November 2026
  - Subject: Atmospheric artisan stoneground chocolate workshop with glossy tempered dark chocolate flowing from a granite melanger beside roasted cacao nibs
  - Usage: Hero on `/concepts/nearynogs-chocolate/` & `/for/nearynogs-n8c6/`
  - Limits: Indicative Mourne Coast bean-to-bar atelier visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/nearynogs-chocolate/nearynogs-tasting-bars.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 30 November 2026
  - Subject: Editorial tasting flight of snapped dark craft chocolate squares, roasted cacao pods, and sea salt crystals on dark Mourne slate
  - Usage: Single-origin bars & chocolate tasting tours section plate
  - Limits: Indicative stoneground chocolate tasting visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.


## Wave 9 NMDDC concepts (9 December 2026)

### Annett's Garden Centre (Warrenpoint)
- `public/media/concepts/annetts-garden-centre/annetts-nursery-hero.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Independent Irish plant nursery and glasshouse walkway nestled in the foothills of the Mourne Mountains with terracotta pots, ornamental trees, and perennial borders
  - Usage: Hero on `/concepts/annetts-garden-centre/` & `/for/annetts-garden-a9g4/`
  - Limits: Indicative Warrenpoint nursery and Mourne foothills visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/annetts-garden-centre/annetts-garden-room.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Sunlit conservatory garden cafe and botanical gift boutique interior with timber tables, stoneware coffee cups, and indoor plants
  - Usage: The Garden Room cafe & The Aviary floral boutique section plate
  - Limits: Indicative garden cafe and botanical boutique visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Lawson Dental (Ballynahinch)
- `public/media/concepts/lawson-dental/lawson-dental-clinic.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Calm contemporary architectural dental practice reception with pale limestone walls, warm European oak cabinetry, eucalyptus foliage, and diffused northern daylight
  - Usage: Hero on `/concepts/lawson-dental/` & `/for/lawson-dental-l9d2/`
  - Limits: Indicative Ballynahinch dental clinic reception visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/lawson-dental/lawson-dental-suite.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Modern calm Nordic-inspired dental treatment suite in soft alabaster, muted eucalyptus, and brushed oak
  - Usage: Treatments index plate (preventive, restorative & cosmetic care)
  - Limits: Indicative dental surgery suite visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Walsh's Pharmacy (Warrenpoint)
- `public/media/concepts/walshs-pharmacy/walshs-pharmacy-dispensary.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Contemporary independent heritage community pharmacy interior with deep forest-teal timber shelving, amber glass vessels, and pale oak dispensary counter
  - Usage: Hero on `/concepts/walshs-pharmacy/` & `/for/walshs-pharmacy-w9p7/`
  - Limits: Indicative Warrenpoint community pharmacy visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/walshs-pharmacy/walshs-pharmacy-consult.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Calm private pharmacy consultation room with pale oak desk, sage-linen seating, and soft northern daylight through a frosted sash window
  - Usage: Private consultation room, Minor Ailments & travel clinic section plate
  - Limits: Indicative pharmacy consultation room visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### King's Inn Hotel (Castlewellan)
- `public/media/concepts/kings-inn-castlewellan/kings-inn-exterior.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Blue-hour twilight view of a historic Georgian-fronted County Down market-town coaching inn overlooking a leafy town square with warm glowing sash windows
  - Usage: Hero on `/concepts/kings-inn-castlewellan/` & `/for/kings-inn-k9c5/`
  - Limits: Indicative Castlewellan Lower Square coaching inn visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/kings-inn-castlewellan/kings-inn-dining.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Intimate traditional Irish country hotel dining room and lounge hearth at dusk with walnut tables, crisp linen, brass sconces, and glowing fire
  - Usage: Fi Fi's Restaurant, bar & 8 en-suite bedrooms section plate
  - Limits: Indicative restaurant and lounge hearth visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Bedwin Soft Furnishings (Kilkeel)
- `public/media/concepts/bedwin-soft-furnishings/bedwin-curtains-hero.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Sunlit Georgian drawing room dressed with floor-to-ceiling hand-pleated heavyweight herringbone linen drapes on a dark bronze pole and tailored Roman blinds
  - Usage: Hero on `/concepts/bedwin-soft-furnishings/` & `/for/bedwin-kilkeel-b9s3/`
  - Limits: Indicative made-to-measure curtains and blinds visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/bedwin-soft-furnishings/bedwin-atelier-fabrics.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Soft-furnishings workroom cutting table draped with folded British wool, botanical linen, velvet swatches, brass dressmaker shears, and wooden Venetian slats
  - Usage: In-house workshop & fabric houses section plate
  - Limits: Indicative Kilkeel soft-furnishings atelier visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### J.W. McCall (Clough, Downpatrick)
- `public/media/concepts/jw-mccall/jw-mccall-showroom.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Architectural bathroom and tile showroom featuring large-format limestone porcelain tiles, honed stone basin, warm oak vanity, and brushed brass brassware
  - Usage: Hero on `/concepts/jw-mccall/` & `/for/jw-mccall-j9m8/`
  - Limits: Indicative Clough tile and bathroom showroom visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/jw-mccall/jw-mccall-timber-yard.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Traditional County Down joinery machine shop and timber yard stacked with dressed European oak, redwood boards, and precision-machined timber mouldings
  - Usage: Blackstaff Road timber yard & joinery machining section plate
  - Limits: Indicative Clough timber yard and joinery visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Finney's Pram & Nursery Specialist (Newry)
- `public/media/concepts/finneys-newry/finneys-showroom-hero.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Bright warm independent nursery and pram showroom with oak shelving, woven Moses baskets, tailored neutral travel-system stroller, and soft oat textiles
  - Usage: Hero on `/concepts/finneys-newry/` & `/for/finneys-newry-f9n6/`
  - Limits: Indicative Newry pram and nursery showroom visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/finneys-newry/finneys-nursery-room.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Calm daylight baby nursery room styled with natural beech cot bed, knitted organic cotton blanket, and warm linen curtains
  - Usage: Nursery furniture, car seat fitting & curated brands section plate
  - Limits: Indicative nursery room styling visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### SMM Chartered Accountants (Saintfield)
- `public/media/concepts/smm-saintfield/smm-practice-study.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Restrained dark-panelled modern partner advisory office in a historic County Down market town with walnut conference table, brass desk lamp, and linen ledgers
  - Usage: Hero on `/concepts/smm-saintfield/` & `/for/smm-saintfield-s9a1/`
  - Limits: Indicative Saintfield accountancy practice visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/smm-saintfield/smm-county-down-farm.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Atmospheric golden-hour view across rolling County Down drumlin farmland, dry-stone field walls, and traditional farmstead near Saintfield
  - Usage: Agricultural & family business advisory section plate
  - Limits: Indicative County Down agricultural landscape visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Bessbrook Veterinary Clinic (Bessbrook)
- `public/media/concepts/bessbrook-vet-clinic/bessbrook-vet-hero.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Calm sunlit independent small-animal veterinary consultation room with warm timber joinery, clean stainless examination table, and soft sage-tinted walls
  - Usage: Hero on `/concepts/bessbrook-vet-clinic/` & `/for/bessbrook-vet-b9v4/`
  - Limits: Indicative Bessbrook veterinary clinic visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/bessbrook-vet-clinic/bessbrook-vet-diagnostics.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Bright modern veterinary diagnostic imaging and orthopaedic preparation suite with clean clinical cabinetry and precision surgical lighting
  - Usage: Specialist orthopaedic surgery & diagnostic imaging section plate
  - Limits: Indicative veterinary diagnostic suite visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Ardglass Marina (Ardglass)
- `public/media/concepts/ardglass-marina/ardglass-marina-harbour.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Atmospheric twilight coastal view of a sheltered County Down deep-water yacht marina with floating pontoons, moored cruising yachts, stone breakwater, and white harbour lighthouse beam
  - Usage: Hero on `/concepts/ardglass-marina/` & `/for/ardglass-marina-a9m2/`
  - Limits: Indicative Ardglass harbour and pontoon marina visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/ardglass-marina/ardglass-motorhome-quay.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Crisp coastal morning view of a landscaped harbourside motorhome touring park with timber picnic tables, stone wall, and Irish Sea horizon beyond the marina masts
  - Usage: Harbourside motorhome park & shore facilities section plate
  - Limits: Indicative Ardglass harbourside motorhome park visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.


## Wave 10 NMDDC concepts (9 December 2026)

### Jacksons of Saintfield (Saintfield)
- `public/media/concepts/jacksons-of-saintfield/jacksons-cookshop-hero.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Warm sunlit independent Irish country department store and cookware emporium interior with enamel cast-iron pots, stoneware tableware, and oak shelving
  - Usage: Hero on `/concepts/jacksons-of-saintfield/` & `/for/jacksons-saintfield-j0s4/`
  - Limits: Indicative Saintfield department store and Cooks Emporium visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/jacksons-of-saintfield/jacksons-boutique-garden.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Editorial lifestyle display pairing tailored country knitwear and leather boots beside a timber garden pergola courtyard display
  - Usage: Department directory plate, between the six departments and the brand index
  - Limits: Indicative boutique and lifestyle interiors visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Samuel's Antique Emporium (Ballynahinch)
- `public/media/concepts/samuels-antiques/samuels-salon-hero.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Atmospheric collector's antique salon with polished Victorian mahogany chest, gilded brass candlesticks, heirloom ceramics, and warm afternoon light
  - Usage: Hero on `/concepts/samuels-antiques/` & `/for/samuels-antiques-s0a8/`
  - Limits: Indicative Ballynahinch antiques salon visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/samuels-antiques/samuels-collectibles-detail.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Editorial still life of vintage silver, antique pocket watch, cut-crystal decanter, and leather-bound volumes on an aged walnut table
  - Usage: Antiques, vintage furniture & collectibles section plate
  - Limits: Indicative antique collectibles study visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### GIE Outdoor Furniture (Crossmaglen)
- `public/media/concepts/gie-outdoor/gie-rattan-patio-hero.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Sunlit Irish stone patio terrace styled with a woven all-weather rattan corner dining sofa set, neutral outdoor cushions, and lush green County Down hedging
  - Usage: Hero on `/concepts/gie-outdoor/` & `/for/gie-outdoor-g0x3/`
  - Limits: Indicative Crossmaglen rattan patio living visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/gie-outdoor/gie-showroom-detail.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Close-up architectural study of hand-woven natural-tone rattan dining chairs with powder-coated aluminium framing and tailored linen cushions in a bright showroom
  - Usage: Showroom range & Ireland-wide delivery section plate
  - Limits: Indicative rattan weave and showroom craft visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Quinns Carpets (Newry)
- `public/media/concepts/quinns-carpets/quinns-flooring-hero.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Sunlit architectural living space showcasing herringbone engineered oak flooring transitioning cleanly into heavyweight wool-loop carpet beside pale plaster walls
  - Usage: Hero on `/concepts/quinns-carpets/` & `/for/quinns-carpets-q0c5/`
  - Limits: Indicative Newry flooring and wool carpet interior visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/quinns-carpets/quinns-samples-bench.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Flooring showroom design bench displaying woven wool carpet swatches, brushed oak laminate planks, LVT stone tiles, and brass stair rods
  - Usage: Flooring departments & Quick-Step installation section plate
  - Limits: Indicative flooring showroom swatch bench visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### AM Rentals (Newry)
- `public/media/concepts/am-rentals/am-rentals-machinery-hero.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Dramatic crisp morning view of a clean modern ride-on lawn tractor parked beside freshly striped green Irish estate turf and a timber-and-steel machinery workshop
  - Usage: Hero on `/concepts/am-rentals/` & `/for/am-rentals-a0m7/`
  - Limits: Indicative Newry ride-on mower and turf care visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/am-rentals/am-rentals-workshop.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Organised professional garden machinery servicing workshop with diagnostic tool wall, precision workbenches, and battery-powered outdoor equipment
  - Usage: Newry servicing workshops & Ireland-wide sales section plate
  - Limits: Indicative garden machinery servicing workshop visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Annett's Picture Framing (Warrenpoint)
- `public/media/concepts/annetts-framing/annetts-framing-gallery-hero.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Minimalist architectural hotel and gallery corridor hung with large-format bespoke walnut-framed fine-art prints under crisp gallery lighting
  - Usage: Hero on `/concepts/annetts-framing/` & `/for/annetts-framing-a0f2/`
  - Limits: Indicative commercial and gallery framing installation visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/annetts-framing/annetts-framing-workshop.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Precision picture-framing workshop bench with mitred oak and black-ash frame mouldings, conservation mountboard stacks, and brass corner clamps
  - Usage: In-house Warrenpoint manufacturing & global logistics section plate
  - Limits: Indicative Warrenpoint framing workshop visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Margaret's Cottage (Ardglass)
- `public/media/concepts/margarets-cottage/margarets-cottage-harbour-hero.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Atmospheric dusk view of a whitewashed historic Irish coastal stone cottage with an inviting warm-lit doorway overlooking a quiet Ardglass harbour inlet
  - Usage: Hero on `/concepts/margarets-cottage/` & `/for/margarets-cottage-m0c9/`
  - Limits: Indicative Ardglass harbourside cottage visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/margarets-cottage/margarets-afternoon-tea.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Intimate coastal window table laid with vintage porcelain tiered afternoon tea stand, freshly baked scones, jam, pastries, and teapot overlooking the Irish Sea
  - Usage: Vintage afternoon tea & sea-view bedrooms section plate
  - Limits: Indicative vintage afternoon tea visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### J.J. Donnelly Menswear (Ballynahinch)
- `public/media/concepts/jj-donnelly/jj-donnelly-tailoring-hero.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Refined independent menswear tailoring salon with structured navy and tweed wool jackets on dark walnut rails, silk ties, and warm architectural lighting
  - Usage: Hero on `/concepts/jj-donnelly/` & `/for/jj-donnelly-j0d6/`
  - Limits: Indicative Ballynahinch menswear tailoring salon visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/jj-donnelly/jj-donnelly-wedding-hire.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Editorial detail of bespoke midnight-navy tuxedo lapel, crisp cotton shirt collar, leather brogues, and folded herringbone wool waistcoat on a tailor's table
  - Usage: Three departments section plate (suits, wedding & formal hire, casual wear)
  - Limits: Indicative formal tailoring and wedding hire visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Killyleagh Yacht Club (Killyleagh)
- `public/media/concepts/killyleagh-yacht-club/killyleagh-racing-hero.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Crisp bright coastal photograph of white keelboats and sailing dinghies heeled cleanly on sparkling blue Strangford Lough water beside green County Down drumlins
  - Usage: Hero on `/concepts/killyleagh-yacht-club/` & `/for/killyleagh-yc-k0y1/`
  - Limits: Indicative Strangford Lough keelboat racing visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/killyleagh-yacht-club/killyleagh-clubhouse-shore.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Welcoming timber-and-stone sailing club slipway and foreshore on Strangford Lough with neatly rigged training dinghies ready for afternoon youth sailing
  - Usage: RYA youth training, membership & Cuan Beach clubhouse section plate
  - Limits: Indicative Cuan Beach slipway and dinghy sailing visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.

### Petals & Pots (Downpatrick)
- `public/media/concepts/petals-and-pots/petals-and-pots-shop-hero.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Sunlit independent Irish high-street florist shopfilled with seasonal garden roses, eucalyptus, ranunculus, terracotta pots, and hand-tied bouquets on an oak workbench
  - Usage: Hero on `/concepts/petals-and-pots/` & `/for/petals-and-pots-p0p4/`
  - Limits: Indicative Downpatrick Market Street florist shop visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.
- `public/media/concepts/petals-and-pots/petals-wedding-floral.jpg`
  - Mode: AI-generated editorial visualisation; built-in `image-generator`; generated 9 December 2026
  - Subject: Editorial botanical study of a hand-tied bridal bouquet of cream garden roses, blush astilbe, olive foliage, and silk ribbon resting on warm linen
  - Usage: County Down wedding floristry & curated gifts section plate
  - Limits: Indicative bespoke wedding floristry visualisation; disclosed in visible `<figcaption>` and `ConceptLayout` bannerNote.


## Montalto Estate — Front-Door & Speed Pass (9 December 2026)

Generated via `gemini-nano-banana-3` (`@google/genai` `v1beta` Interactions API, `3840x2160` 4K native RGBA / opaque WebP export) for the dedicated `/for/montalto-estate-front-door/` 2.5D multi-plane parallax concept. Disclosed in `ConceptLayout` `bannerNote` and image `alt` descriptions.

- `public/media/concepts/montalto-estate-front-door/s1-scene-3840.webp` — Opening cover 4K base plate: County Down morning view across estate lake toward Georgian manor house.
- `public/media/concepts/montalto-estate-front-door/s1-mid-3840.webp` — Opening cover 4K RGBA midground: weathered Mourne stone garden terrace parapet with flowering lavender, hydrangeas, and boxwood.
- `public/media/concepts/montalto-estate-front-door/s1-near-3840.webp` — Opening cover 4K RGBA near-lens framing: sunlit beech leaves and woodland fern fronds along outer left/right edges.
- `public/media/concepts/montalto-estate-front-door/s2-scene-3840.webp` — Trails & Gardens 4K base plate: restored walled garden gravel path, timber footbridge, and lakeside woodland walk.
- `public/media/concepts/montalto-estate-front-door/s2-mid-3840.webp` — Trails & Gardens 4K RGBA midground: weathered oak estate trail signpost and mossy stone border.
- `public/media/concepts/montalto-estate-front-door/s2-near-3840.webp` — Trails & Gardens 4K RGBA near-lens framing: sunlit woodland fern fronds and garden foxgloves along right edge.
- `public/media/concepts/montalto-estate-front-door/s3-scene-3840.webp` — The Café & Afternoon Tea 4K base plate: sunlit stone courtyard, arched timber doorway, climbing white roses, and limewash wall.
- `public/media/concepts/montalto-estate-front-door/s3-mid-3840.webp` — The Café & Afternoon Tea 4K RGBA midground: rustic oak café table corner laid with stoneware teapot and scones on a tiered stand.
- `public/media/concepts/montalto-estate-front-door/s3-near-3840.webp` — The Café & Afternoon Tea 4K RGBA near-lens framing: climbing white roses, rosemary sprigs, and wrought-iron courtyard lantern along left edge.
- `public/media/concepts/montalto-estate-front-door/s4-scene-3840.webp` — Weddings & Montalto House 4K base plate: twilight Georgian manor house with glowing candlelit windows and stone courtyard string lights.
- `public/media/concepts/montalto-estate-front-door/s4-mid-3840.webp` — Weddings & Montalto House 4K RGBA midground: white-linen wedding reception table corner with garden roses and glass hurricane candles.
- `public/media/concepts/montalto-estate-front-door/s4-near-3840.webp` — Weddings & Montalto House 4K RGBA near-lens framing: white garden rose and eucalyptus floral arch bough along right edge.
- `public/media/concepts/montalto-estate-front-door/s5-scene-3840.webp` — Estate Overview Finale 4K base plate: panoramic twilight view from elevated garden balustrade overlooking the estate lake, woodland, valley house lights, and distant Mourne hills.
- `public/media/concepts/montalto-estate-front-door/s5-near-3840.webp` — Estate Overview Finale 4K RGBA near-lens framing: silhouetted dusk pine and beech boughs along far outer left/right borders.
- `public/media/concepts/montalto-estate-front-door/s6-corporate-3840.webp` — Private & Corporate 4K base plate: Georgian manor boardroom and private dining interior with decorative plaster ceiling and tall parkland sash windows.
- `public/media/concepts/montalto-estate-front-door/estate-map-3840.webp` — Interactive Estate Map 4K base illustration: hand-painted watercolor and gouache botanical bird's-eye map of Montalto Estate's lake, walled garden, woodland trails, cafe courtyard, Carriage Rooms, Montalto House, and Spa Road parking (zero baked-in text; interactive colour-coded signposts and SVG routes layered in code).

Responsive derivatives (added December 2026): each master above also ships as resized AVIF copies made by `tools/media/derive-montalto-plates.mjs` (sharp, quality 52), named `<stem>-<width>.avif` at 960, 1600 and 2560 wide, plus 3:4 upright crops named `<stem>-p810.avif`, `<stem>-p1215.avif` and `<stem>-p1620.avif` for the scene, mid and selected near plates. They are pixel-for-pixel resizes and crops of the generated masters with no new generation, so the entries and disclosure above cover them. The pages serve the derivatives through `src/concepts/montalto-estate-front-door/MfPlate.astro` and keep the 3840 WebP master as the fallback `src`.


## Waves 9 & 10 — 4K Multi-Plane 2.5D Parallax Hero Stacks (9 December 2026)

Generated via `nano-banana-parallax` (`layer_pipeline.mjs`, `gemini-nano-banana-3` 4K `3840x2160`, native 4-channel RGBA transparency for `z-mid` & `z-near`, cleaned via `clean-rgba` and verified via `inspect-alpha` and pixel-contrast QA):

### Ardglass Marina (Wave 9)
- `public/media/concepts/ardglass-marina/hero-scene-3840.webp` — 4K opaque blue-hour Ardglass harbour & glowing 10m stone lighthouse plate
- `public/media/concepts/ardglass-marina/hero-mid-3840.webp` — 4K native-alpha RGBA moored cruising sailboat & slender white mast layer
- `public/media/concepts/ardglass-marina/hero-near-3840.webp` — 4K native-alpha RGBA wet Mourne granite quay bollard & coiled hawser layer
- Limits: Indicative 4K multi-plane Ardglass harbour visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.

### Annett's Garden Centre (Wave 9)
- `public/media/concepts/annetts-garden-centre/hero-scene-3840.webp` — 4K opaque overcast County Down plant nursery walkway, Victorian glasshouse & misty Mourne foothills plate
- `public/media/concepts/annetts-garden-centre/hero-mid-3840.webp` — 4K native-alpha RGBA terracotta-potted multi-stem olive tree & lavender pots layer
- `public/media/concepts/annetts-garden-centre/hero-near-3840.webp` — 4K native-alpha RGBA overhanging Irish fern fronds & ivy canopy layer
- Limits: Indicative 4K multi-plane Warrenpoint nursery visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.

### Samuel's Antique Emporium (Wave 10)
- `public/media/concepts/samuels-antiques/hero-scene-3840.webp` — 4K opaque chiaroscuro Georgian panelled salon, sunlit sash window, Victorian mahogany chest & gilt mirror plate
- `public/media/concepts/samuels-antiques/hero-mid-3840.webp` — 4K native-alpha RGBA carved walnut pedestal table, five-branch antique brass candelabra & porcelain ginger jar layer
- `public/media/concepts/samuels-antiques/hero-near-3840.webp` — 4K native-alpha RGBA dark mahogany Georgian doorway architrave & olive-velvet drapery layer
- Limits: Indicative 4K multi-plane Ballynahinch antiques salon visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.

### Killyleagh Yacht Club (Wave 10)
- `public/media/concepts/killyleagh-yacht-club/hero-scene-3840.webp` — 4K opaque sunlit Strangford Lough water, green County Down drumlins & distant racing fleet plate
- `public/media/concepts/killyleagh-yacht-club/hero-mid-3840.webp` — 4K native-alpha RGBA heeled white racing keelboat & blank mainsail layer (left wake softly feathered)
- `public/media/concepts/killyleagh-yacht-club/hero-near-3840.webp` — 4K native-alpha RGBA weathered oak slipway post, stainless cleat & coiled regatta-red halyard layer
- Limits: Indicative 4K multi-plane Strangford Lough keelboat racing visualisation; disclosed in visible caption and `ConceptLayout` bannerNote.


## Montalto Estate — Below-the-Fold Editorial Art & Photography (9 December 2026)

Generated via built-in `image-generator` on 9 December 2026 to complement Montalto's 4K multi-plane hero plates, painted estate map, and custom SVG glyph library across all five inner pages (`/for/montalto-estate-front-door/`). Disclosed visibly in `ConceptLayout` `bannerNote`, the shared footer disclosure line, and image `alt` descriptions.

Source masters (also used by the dev-only workbench study at `/workbench/montalto-imagery/`, excluded from production builds):
- `src/workbench/montalto-imagery/assets/art-alpine-garden.jpg` — Hand-painted sepia-ink and watercolour botanical vignette: spring gentians, blush saxifrage, and mossy Mourne granite (white-point normalised for multiply blending).
- `src/workbench/montalto-imagery/assets/art-winter-garden.jpg` — Hand-painted sepia-ink and watercolour botanical vignette: nodding cream and plum hellebores, crimson dogwood twigs, and woodland fern fronds (white-point normalised).
- `src/workbench/montalto-imagery/assets/art-walled-garden.jpg` — Hand-painted sepia-ink and watercolour architectural vignette: weathered red-brick 1912 walled garden archway, Victorian glasshouse gable, terracotta pots, and climbing white roses (white-point normalised).
- `src/workbench/montalto-imagery/assets/art-carriage-etching.jpg` — Monochrome estate-pine dip-pen architectural elevation vignette: Georgian stone carriage-house arched gateway with fanlight and climbing rose stems (white-point normalised).
- `src/workbench/montalto-imagery/assets/art-house-etching.jpg` — Monochrome estate-pine dip-pen architectural front elevation: symmetrical 18th-century Georgian country manor facade, pedimented portico, fanlight doorway, and flanking copper beech boughs (white-point normalised).
- `src/workbench/montalto-imagery/assets/art-botanical-dark.jpg` — Symmetrical antique bookplate botanical engraving in muted gold and ivory lines on deep pine (`#13211a`); retained in the internal workbench study only (not shipped in `public/`).
- `src/workbench/montalto-imagery/assets/photo-afternoon-tea.jpg` — Indicative medium-format editorial photograph: Afternoon Tea with speckled stoneware teapot, warm scones, clotted cream, berry jam, and finger sandwiches on an oak courtyard table beside a Mourne stone wall.
- `src/workbench/montalto-imagery/assets/photo-chinese-room.jpg` — Indicative editorial architectural interior photograph: Georgian manor drawing room ("The Chinese Room") with 1758-style decorative plasterwork ceiling, chinoiserie panels, sash window overlooking parkland, and bone china tea setting.
- `src/workbench/montalto-imagery/assets/photo-wedding-ceremony.jpg` — Indicative medium-format editorial photograph: restored stone carriage-house wedding ceremony room with rubble stone walls, arched oak doors, bentwood chairs, white garden rose urn, and glowing candles.
- `src/workbench/montalto-imagery/assets/photo-sawmill-evening.jpg` — Indicative warm medium-format editorial photograph: The Sawmill evening reception room with polished timber dance floor, honey-grey rubble stone walls, exposed ceiling beams with warm fairy lights, candlelit tables, and glowing dark-oak bar.
- `src/workbench/montalto-imagery/assets/photo-estate-shop.jpg` — Indicative editorial still-life photograph: country estate artisan shop dark oak shelves with beeswax taper candles, folded Irish linen, stoneware jugs, ceramic mugs, dried lavender, and freshly harvested garden herbs.

Shipped responsive derivatives (produced by `tools/media/derive-montalto-figures.mjs` from the masters above via `sharp`, served through `src/concepts/montalto-estate-front-door/MfFigure.astro` and indexed in `src/concepts/montalto-estate-front-door/figures.json`):
- `public/media/concepts/montalto-estate-front-door/fig-art-alpine-garden.webp` (plus `-640.avif`, `-1152.avif`) — Trails & Gardens (`#gardens`)
- `public/media/concepts/montalto-estate-front-door/fig-art-winter-garden.webp` (plus `-640.avif`, `-1152.avif`) — Trails & Gardens (`#gardens`)
- `public/media/concepts/montalto-estate-front-door/fig-art-walled-garden.webp` (plus `-640.avif`, `-1152.avif`) — Trails & Gardens (`#gardens`)
- `public/media/concepts/montalto-estate-front-door/fig-art-carriage-etching.webp` (plus `-640.avif`, `-1152.avif`) — Weddings (`#reception`)
- `public/media/concepts/montalto-estate-front-door/fig-art-house-etching.webp` (plus `-640.avif`, `-1152.avif`) — Private & Corporate diptych
- `public/media/concepts/montalto-estate-front-door/fig-photo-afternoon-tea.webp` (plus `-640.avif`, `-1152.avif`) — The Café (`#dining-options`)
- `public/media/concepts/montalto-estate-front-door/fig-photo-chinese-room.webp` (plus `-640.avif`, `-1152.avif`) — The Café (`#dining-options`), Weddings (`#stay`), Private & Corporate diptych
- `public/media/concepts/montalto-estate-front-door/fig-photo-wedding-ceremony.webp` (plus `-640.avif`, `-1152.avif`) — Weddings (`#ceremony`)
- `public/media/concepts/montalto-estate-front-door/fig-photo-sawmill-evening.webp` (plus `-640.avif`, `-1152.avif`) — Weddings (`#evening`)
- `public/media/concepts/montalto-estate-front-door/fig-photo-estate-shop.webp` (plus `-540.avif`, `-864.avif`) — The Café provenance spread & Plan Your Visit (`#vouchers`)


## NMDDC Wave 11 — Nano Banana 3 Playground (10 concepts, 9 December 2026)

All Wave 11 assets were generated via `tools/media/generate-wave11-nb3.mjs` calling `models/gemini-nano-banana-3` (`generateContent`) on 9 December 2026, focusing on the three commercially proven Nano Banana 3 patterns — pixel-locked multi-turn lighting/hearth/twilight & HEX material edits, native 4-channel RGBA transparent cutouts (`background: "transparent"`), and `task: "SVG_LAYERING"` vector diagrams — plus selective 3-plane 2.5D parallax. Experimental WebGL normal/depth shader plates were evaluated and pruned before finalising Wave 11. Disclosed visibly on every concept in `ConceptLayout` `bannerNote` and on-page captions.

### S. McConnell & Sons (`s-mcconnell-and-sons`, Kilkeel)
- `public/media/concepts/s-mcconnell-and-sons/granite-wall-albedo.webp` — Indicative architectural macro of split-faced hand-dressed Mourne Granite ashlar stonework and recessed fluted panel.
- `public/media/concepts/s-mcconnell-and-sons/granite-wall-bush-hammered.webp` — Pixel-locked multi-turn finish edit of `granite-wall-albedo.webp` re-tooled to finely stippled bush-hammered silver Mourne Granite.
- `public/media/concepts/s-mcconnell-and-sons/granite-wall-honed.webp` — Pixel-locked multi-turn finish edit of `granite-wall-albedo.webp` finished as smooth satin-honed dark crystalline Mourne Granite.
- `public/media/concepts/s-mcconnell-and-sons/quarry-craft.webp` — Indicative Mourne granite masonry workshop plate.

### JR Lighting (`jr-lighting`, Newry)
- `public/media/concepts/jr-lighting/showroom-daylight.webp` — Indicative contemporary dining gallery in 5000K natural daylight with brushed-brass chandelier and fluted wall sconces.
- `public/media/concepts/jr-lighting/showroom-warm-2700k.webp` — Pixel-locked multi-turn edit of `showroom-daylight.webp` illuminated at 2700K warm evening glow.
- `public/media/concepts/jr-lighting/showroom-evening-2200k.webp` — Pixel-locked multi-turn edit of `showroom-daylight.webp` dimmed to 2200K candlelit twilight.

### Woodstoves Ireland (`woodstoves-ireland`, Annalong)
- `public/media/concepts/woodstoves-ireland/hearth-cold.webp` — Indicative Scandinavian matte-black (`#1E2022`) cast-iron wood-burning stove in a Mourne granite inglenook (unlit).
- `public/media/concepts/woodstoves-ireland/hearth-embers.webp` — Pixel-locked multi-turn edit of `hearth-cold.webp` with glowing hardwood embers.
- `public/media/concepts/woodstoves-ireland/hearth-roaring.webp` — Pixel-locked multi-turn edit of `hearth-cold.webp` with a roaring wood fire.
- `public/media/concepts/woodstoves-ireland/hearth-pine-enamel.webp` — Pixel-locked HEX regional edit of `hearth-roaring.webp` recolouring the cast-iron casing to Heritage Pine (`#2B463C`).
- `public/media/concepts/woodstoves-ireland/hearth-slate-enamel.webp` — Pixel-locked HEX regional edit of `hearth-roaring.webp` recolouring the cast-iron casing to Mourne Slate (`#475563`).

### AJ Elite Bathrooms (`aj-elite-bathrooms`, Newry)
- `public/media/concepts/aj-elite-bathrooms/suite-sage.webp` — Indicative architectural bathroom suite with fluted vanity and vertical tiles in Heritage Sage (`#4E6256`).
- `public/media/concepts/aj-elite-bathrooms/suite-travertine.webp` — Pixel-locked HEX regional edit of `suite-sage.webp` in Honed Travertine Limestone (`#D9CFC0`).
- `public/media/concepts/aj-elite-bathrooms/suite-slate.webp` — Pixel-locked HEX regional edit of `suite-sage.webp` in Architectural Charcoal Slate (`#2B343D`).
- `public/media/concepts/aj-elite-bathrooms/suite-terracotta.webp` — Pixel-locked HEX regional edit of `suite-sage.webp` in Matte Clay Terracotta (`#9E543E`).

### Millbank Farm Shop (`millbank-farm-shop`, Saintfield)
- `public/media/concepts/millbank-farm-shop/farm-hero.webp` — Indicative sunlit County Down farm shop market table overlooking Killinchy fields.
- `public/media/concepts/millbank-farm-shop/cutout-wheaten.webp` — Native 4-channel RGBA transparent cutout of an Irish brown wheaten loaf.
- `public/media/concepts/millbank-farm-shop/cutout-cheese.webp` — Native 4-channel RGBA transparent cutout of a clothbound farmhouse cheddar wedge.
- `public/media/concepts/millbank-farm-shop/cutout-carrots.webp` — Native 4-channel RGBA transparent cutout of heirloom carrots tied with twine.
- `public/media/concepts/millbank-farm-shop/cutout-jam.webp` — Native 4-channel RGBA transparent cutout of County Down raspberry preserve jar.
- `public/media/concepts/millbank-farm-shop/cutout-apples.webp` — Native 4-channel RGBA transparent cutout of orchard Bramley apples on a twig.

### Downpatrick & County Down Railway (`downpatrick-railway`, Downpatrick)
- `public/media/concepts/downpatrick-railway/hero-scene.webp` — Indicative County Down drumlin hills and 5ft 3in railway embankment base plate.
- `public/media/concepts/downpatrick-railway/hero-mid.webp` — Native 4-channel RGBA transparent mid-plane of a heritage Irish black-and-crimson steam tank locomotive.
- `public/media/concepts/downpatrick-railway/hero-near.webp` — Native 4-channel RGBA transparent near-plane of a Victorian semaphore railway signal post.
- `public/media/concepts/downpatrick-railway/railway-diagram.svg` — Layered SVG route diagram generated via `task: "SVG_LAYERING"` (10 KB after extracting the background wash), with semantic station `<g>` groups (`stop-inch-abbey`, `stop-downpatrick`, `stop-magnus-viking`) wired inline for interactive selection.
- `public/media/concepts/downpatrick-railway/railway-diagram-backdrop.webp` — 14 KB WebP drumlin-and-Quoile watercolour wash extracted from `railway-diagram.svg`'s `<g id="background-plate">`.

### Life Adventure Centre (`life-adventure-castlewellan`, Castlewellan)
- `public/media/concepts/life-adventure-castlewellan/forest-lake-scene.webp` — Indicative three-plane vista of Castlewellan Forest Park trailhead bike, Castlewellan Lake canoes, and Mourne Mountains ridge.
- `public/media/concepts/life-adventure-castlewellan/lake-canoe.webp` — Indicative open Canadian canoes resting on Castlewellan Lake shore.

### Willowtree Retreats (`willowtree-retreats`, Mullartown / Annalong)
- `public/media/concepts/willowtree-retreats/cabin-dawn.webp` — Indicative cedar cabin deck and steaming wood-fired hot tub overlooking the Mournes at misty dawn.
- `public/media/concepts/willowtree-retreats/cabin-twilight.webp` — Pixel-locked multi-turn edit of `cabin-dawn.webp` transformed to starry blue-hour twilight with warm glowing cabin windows and deck lanterns.

### Clark Hill Farm Shop (`clark-hill-farm`, Mullaghbawn)
- `public/media/concepts/clark-hill-farm/pasture-hero.webp` — Indicative Ring of Gullion dry-stone wall, grass-fed cattle pasture, and Slieve Gullion heather ridge.
- `public/media/concepts/clark-hill-farm/cutout-ribeye.webp` — Native 4-channel RGBA transparent cutout of a dry-aged bone-in grass-fed ribeye steak.
- `public/media/concepts/clark-hill-farm/cutout-lamb.webp` — Native 4-channel RGBA transparent cutout of a French-trimmed rack of South Armagh lamb.
- `public/media/concepts/clark-hill-farm/cutout-roast.webp` — Native 4-channel RGBA transparent cutout of a tied sirloin beef roasting joint.

### Kilhorne Bay Seafoods (`kilhorne-bay-seafoods`, Annalong)
- `public/media/concepts/kilhorne-bay-seafoods/scallops-albedo.webp` — Indicative overhead studio macro of freshly landed Irish Sea King Scallops in half-shells and Dublin Bay langoustines on wet Mourne slate.
- `public/media/concepts/kilhorne-bay-seafoods/cutout-scallop.webp` — Native 4-channel RGBA transparent cutout of an open King Scallop on the half-shell.
- `public/media/concepts/kilhorne-bay-seafoods/cutout-scampi.webp` — Native 4-channel RGBA transparent cutout of hand-peeled langoustine scampi tails.
- `public/media/concepts/kilhorne-bay-seafoods/cutout-panko.webp` — Native 4-channel RGBA transparent cutout of golden whole-tail panko-breaded scampi with lemon.


## Wave 12 — NMDDC Studio Concept Wave (9 December 2026)

All Wave 12 assets were generated via `tools/media/generate-wave12-nb3.mjs` calling `models/gemini-nano-banana-3` (`generateContent`) on 9 December 2026, using the three commercially proven Nano Banana 3 patterns — pixel-locked multi-turn HEX/patina/timber/atmosphere edits, native 4-channel RGBA transparent cutouts (`background: "transparent"`), and `task: "SVG_LAYERING"` vector diagrams with extracted WebP wash — plus art-directed editorial salon photography. Disclosed visibly on every concept in `ConceptLayout` `bannerNote` and on-page captions.

### R.W. Massey & Son (`rw-massey-saintfield`, Saintfield)
- `public/media/concepts/rw-massey-saintfield/room-moss.webp` — Indicative sunlit County Down drawing room painted in Lecale Moss (`#3E5649`).
- `public/media/concepts/rw-massey-saintfield/room-linen.webp` — Pixel-locked HEX edit of `room-moss.webp` repainted in Chalk Linen Stone (`#C9B9A6`).
- `public/media/concepts/rw-massey-saintfield/room-navy.webp` — Pixel-locked HEX edit of `room-moss.webp` repainted in Strangford Navy (`#2B3B4B`).
- `public/media/concepts/rw-massey-saintfield/room-ochre.webp` — Pixel-locked HEX edit of `room-moss.webp` repainted in Terracotta Ochre (`#9B5642`).

### SOAK Seaweed Baths (`soak-seaweed-baths`, Newcastle)
- `public/media/concepts/soak-seaweed-baths/bath-morning.webp` — Indicative coastal seaweed bathhouse suite with roll-top bath and personal steam cabinet in silvery morning sea light.
- `public/media/concepts/soak-seaweed-baths/bath-steam.webp` — Pixel-locked multi-turn edit of `bath-morning.webp` showing freshly drawn hot amber seaweed infusion with rising steam.
- `public/media/concepts/soak-seaweed-baths/bath-evening.webp` — Pixel-locked multi-turn edit of `bath-morning.webp` in candlelit dusk sanctuary lighting.

### Ballinliss Forge (`ballinliss-forge`, Killeavy / Newry)
- `public/media/concepts/ballinliss-forge/gate-black.webp` — Indicative hand-forged wrought-iron estate gates hung on Mourne granite piers in Forged Black (`#1E2022`).
- `public/media/concepts/ballinliss-forge/gate-graphite.webp` — Pixel-locked HEX finish edit of `gate-black.webp` in Burnished Graphite Pewter (`#4A5056`).
- `public/media/concepts/ballinliss-forge/gate-verdigris.webp` — Pixel-locked HEX finish edit of `gate-black.webp` in Heritage Verdigris Bronze (`#3D5A50`).
- `public/media/concepts/ballinliss-forge/forge-anvil.webp` — Indicative documentary plate of a traditional Irish blacksmith's anvil, hearth, and forged scrollwork.

### McKernan Joinery Works (`mckernan-joinery`, Newry)
- `public/media/concepts/mckernan-joinery/stair-oak.webp` — Indicative handcrafted sweeping timber staircase in satin-oiled Prime European White Oak.
- `public/media/concepts/mckernan-joinery/stair-walnut.webp` — Pixel-locked multi-turn edit of `stair-oak.webp` refinished in Smoked American Black Walnut.
- `public/media/concepts/mckernan-joinery/stair-painted.webp` — Pixel-locked multi-turn edit of `stair-oak.webp` with Heritage Painted Slate-Grey strings/spindles (`#6B7278`) and natural White Oak treads.

### The White Gallery (`the-white-gallery`, Burren / Warrenpoint)
- `public/media/concepts/the-white-gallery/salon-hero.webp` — Indicative sunlit luxury bridal couture boutique gallery with sculptural ivory gowns on a brushed-brass rail.
- `public/media/concepts/the-white-gallery/silk-detail.webp` — Indicative atelier still-life of hand-draped ivory silk satin and Chantilly lace bridal tailoring.

### Colours Paint Your Own Pottery Studio (`colours-pottery-studio`, Ballynahinch)
- `public/media/concepts/colours-pottery-studio/studio-hero.webp` — Indicative sunlit paint-your-own pottery studio workbench with bisque ware, brushes, and colourful underglaze palettes.
- `public/media/concepts/colours-pottery-studio/cutout-mug.webp` — Native 4-channel RGBA transparent cutout of a hand-painted stoneware mug.
- `public/media/concepts/colours-pottery-studio/cutout-bowl.webp` — Native 4-channel RGBA transparent cutout of a hand-painted ceramic bowl.
- `public/media/concepts/colours-pottery-studio/cutout-jug.webp` — Native 4-channel RGBA transparent cutout of a hand-painted floral ceramic milk jug.
- `public/media/concepts/colours-pottery-studio/cutout-plate.webp` — Native 4-channel RGBA transparent cutout of a cobalt-and-coral painted ceramic dinner plate.
- `public/media/concepts/colours-pottery-studio/cutout-keepsake.webp` — Native 4-channel RGBA transparent cutout of a wildflower ceramic keepsake plaque tile.

### Maggie's Wine Bar & Café (`maggies-wine-bar`, Crossgar)
- `public/media/concepts/maggies-wine-bar/room-morning.webp` — Indicative Crossgar village café and wine bar room in 9am daylight with espresso cups, pastries, and wine shelving.
- `public/media/concepts/maggies-wine-bar/room-evening.webp` — Pixel-locked multi-turn edit of `room-morning.webp` transformed into a candlelit evening wine bar with ruby pours and sharing boards.

### Hardy's of Kilkeel (`hardys-of-kilkeel`, Kilkeel)
- `public/media/concepts/hardys-of-kilkeel/showroom-hero.webp` — Indicative contemporary kitchen appliance showroom featuring range cookers, built-in ovens, and refrigeration.
- `public/media/concepts/hardys-of-kilkeel/cutout-range.webp` — Native 4-channel RGBA transparent cutout of a 110cm marine-navy dual-fuel range cooker.
- `public/media/concepts/hardys-of-kilkeel/cutout-washer.webp` — Native 4-channel RGBA transparent cutout of a graphite front-loading washing machine.
- `public/media/concepts/hardys-of-kilkeel/cutout-fridge.webp` — Native 4-channel RGBA transparent cutout of a brushed stainless-steel French-door fridge-freezer.
- `public/media/concepts/hardys-of-kilkeel/cutout-oled.webp` — Native 4-channel RGBA transparent cutout of a 65-inch frameless OLED television.

### Lakeview Furniture (`lakeview-furniture`, Killyleagh)
- `public/media/concepts/lakeview-furniture/sofa-emerald.webp` — Indicative lakeside living room sofa upholstered in Lough Emerald Green velvet (`#39534B`).
- `public/media/concepts/lakeview-furniture/sofa-boucle.webp` — Pixel-locked HEX upholstery edit of `sofa-emerald.webp` in Warm Oat Bouclé (`#C4B6A4`).
- `public/media/concepts/lakeview-furniture/sofa-cognac.webp` — Pixel-locked HEX upholstery edit of `sofa-emerald.webp` in Cognac Saddle Leather (`#7D4D3A`).
- `public/media/concepts/lakeview-furniture/sofa-slate.webp` — Pixel-locked HEX upholstery edit of `sofa-emerald.webp` in Strangford Slate Linen (`#313F52`).

### Down Hire Centre (`down-hire-centre`, Downpatrick)
- `public/media/concepts/down-hire-centre/depot-hero.webp` — Indicative County Down plant and tool hire depot yard with compact mini excavator and site dumper.
- `public/media/concepts/down-hire-centre/site-diagram.svg` — Layered isometric build-site equipment diagram generated via `task: "SVG_LAYERING"` (21 KB), with semantic clickable zone groups (`layer-zone-excavation`, `layer-zone-access-lift`, `layer-zone-concrete-pad`, `layer-zone-landscaping`) wired inline.
- `public/media/concepts/down-hire-centre/site-diagram-backdrop.webp` — 2 KB WebP backdrop wash extracted from `site-diagram.svg`.


## 4K Multi-Plane 2.5D Parallax Hero Visualisations (9 December 2026)


### East Down Yacht Club (Killyleagh) — 4K Multi-Plane Parallax Hero
- `public/media/concepts/east-down-yacht-club/parallax/edyc-s1-mid-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Close-up classic royal-navy wooden racing dinghy hull, bow spray, and tall sun-bleached cream canvas jib and mainsail anchored bottom-right
  - Usage: Scene 1 (p=0.00..0.18) cleaned RGBA 4K midground layer overlapping monumental cover title (z-mid) on `/concepts/east-down-yacht-club/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/east-down-yacht-club/parallax/edyc-s1-near-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Near-lens varnished mahogany boom end, aged bronze fittings, wooden blocks, and taut braided hemp rigging anchored along the left border
  - Usage: Scene 1 (p=0.00..0.18) cleaned RGBA 4K foreground edge-framing layer (z-near) on `/concepts/east-down-yacht-club/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/east-down-yacht-club/parallax/edyc-s1-scene-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Wide open Strangford Lough slate-blue waters, distant white dinghy sails, and green County Down drumlin islands beneath a tall pale Atlantic daylight sky
  - Usage: Scene 1 (p=0.00..0.18) opaque 4K background plate (z-scene) on `/concepts/east-down-yacht-club/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/east-down-yacht-club/parallax/edyc-s2-mid-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Clinker-built royal-navy and varnished mahogany wooden tender bow resting on a galvanised launching trolley anchored bottom-right
  - Usage: Scene 2 (p=0.28..0.52) cleaned RGBA 4K midground subject layer (z-mid) on `/concepts/east-down-yacht-club/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/east-down-yacht-club/parallax/edyc-s2-near-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Weathered grey County Down granite jetty corner cap with patinated bronze mooring cleat and coiled braided hemp rope anchored bottom-left
  - Usage: Scene 2 (p=0.28..0.52) cleaned RGBA 4K near-lens foreground layer (z-near) on `/concepts/east-down-yacht-club/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/east-down-yacht-club/parallax/edyc-s2-scene-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Moymore stone slipway and sheltered Strangford Lough bay with sailors rigging cream-sailed dinghies on the right and calm open daylight sky on the left
  - Usage: Scene 2 (p=0.28..0.52) opaque 4K background plate (z-scene) on `/concepts/east-down-yacht-club/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/east-down-yacht-club/parallax/edyc-s3-mid-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Weathered timber picnic jetty planks and warm glowing brass storm lantern anchored bottom-left
  - Usage: Scene 3 (p=0.62..1.00) cleaned RGBA 4K midground layer (z-mid) on `/concepts/east-down-yacht-club/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/east-down-yacht-club/parallax/edyc-s3-near-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Weathered royal-navy painted timber clubhouse veranda post and golden-yellow flowering coastal gorse anchored along the right border
  - Usage: Scene 3 (p=0.62..1.00) cleaned RGBA 4K near-lens foreground layer with subtle optical bokeh (z-near) on `/concepts/east-down-yacht-club/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/east-down-yacht-club/parallax/edyc-s3-scene-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Blue-hour evening Strangford Lough anchorage with two moored wooden cruising yachts and softly lit touring caravans on the grassy Moymore shoreline meadow beneath a tall dusk sky
  - Usage: Scene 3 (p=0.62..1.00) opaque 4K background plate (z-scene) on `/concepts/east-down-yacht-club/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/east-down-yacht-club/parallax/edyc-t1-wipe-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Full-height weathered Sitka spruce boatyard mast with bronze mast bands, wooden cleats, hemp halyards, and royal-navy canvas sail cover (solid X spine 44.5%..57.4%)
  - Usage: Transition 1 (p=0.18..0.28) cleaned RGBA 4K right-to-left lateral pass-through wipe layer (z-wipe) on `/concepts/east-down-yacht-club/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/east-down-yacht-club/parallax/edyc-t2-wipe-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Full-width horizontal varnished Sitka spruce mainsail boom bundled with furled cream canvas sailcloth and royal-navy webbing ties (solid Y spine 43.4%..60.4%)
  - Usage: Transition 2 (p=0.52..0.62) cleaned RGBA 4K bottom-to-top vertical lift wipe layer (z-wipe) on `/concepts/east-down-yacht-club/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.

### Denvir's Coaching Inn (Downpatrick) — 4K Multi-Plane Parallax Hero
- `public/media/concepts/denvirs-downpatrick/parallax/denv-s1-mid-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Close-up 17th-century weathered dark-oak porter's cask bound with black iron hoops resting on a diagonal rain-wet granite kerbstone anchored to the bottom-left corner (3840x2160 cleaned RGBA WebP).
  - Usage: Scene 1 (p=0.00..0.24) z-mid foreground layer overlapping lower-left edge of monumental DENVIR'S cover title in src/concepts/denvirs-downpatrick/home.astro on `/concepts/denvirs-downpatrick/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/denvirs-downpatrick/parallax/denv-s1-near-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Dressed-stone 1642 carriage-archway outer aperture frame with a warm glowing wrought-iron coaching bracket lantern on the right stone pier and open central archway sightline (3840x2160 cleaned RGBA WebP).
  - Usage: Scene 1 (p=0.00..0.24) z-near outer aperture layer in src/concepts/denvirs-downpatrick/home.astro on `/concepts/denvirs-downpatrick/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/denvirs-downpatrick/parallax/denv-s1-scene-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Nocturnal twilight view across rain-wet English Street cobblestones toward Denvir's 1642 limewashed two-storey coaching-inn facade with glowing amber sash windows under deep indigo night sky (3840x2160 opaque WebP).
  - Usage: Scene 1 (p=0.00..0.24) z-scene base plate in src/concepts/denvirs-downpatrick/home.astro on `/concepts/denvirs-downpatrick/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/denvirs-downpatrick/parallax/denv-s2-mid-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Heavy dark-oak tavern table corner anchored bottom-left holding a freshly poured pint of dark Irish stout and a lit brass chamber candlestick (3840x2160 cleaned RGBA WebP).
  - Usage: Scene 2 (p=0.24..0.68) z-mid midground table layer in src/concepts/denvirs-downpatrick/home.astro on `/concepts/denvirs-downpatrick/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/denvirs-downpatrick/parallax/denv-s2-near-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Close-up 17th-century dark adze-hewn oak ceiling lintel beam along the top margin with two burnished vintage copper pans hanging down the far-left border (3840x2160 cleaned RGBA WebP).
  - Usage: Scene 2 (p=0.24..0.68) z-near edge framing layer in src/concepts/denvirs-downpatrick/home.astro on `/concepts/denvirs-downpatrick/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/denvirs-downpatrick/parallax/denv-s2-scene-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Interior 1642 coaching-inn snug with glowing turf and oak log fire in a dressed-stone hearth on the left, worn dark flagstones below, and a calm dark charcoal-umber limewashed plaster copy pocket on the right (3840x2160 opaque WebP).
  - Usage: Scene 2 (p=0.24..0.68) z-scene base plate in src/concepts/denvirs-downpatrick/home.astro on `/concepts/denvirs-downpatrick/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/denvirs-downpatrick/parallax/denv-s3-mid-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Dark Georgian mahogany supper table corner anchored bottom-right with an oak carving board of sliced Sunday roast sirloin of beef, Yorkshire pudding, silver gravy boat, and cut-crystal ruby claret glass (3840x2160 cleaned RGBA WebP).
  - Usage: Scene 3 (p=0.58..1.00) z-mid supper table foreground layer in src/concepts/denvirs-downpatrick/home.astro on `/concepts/denvirs-downpatrick/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/denvirs-downpatrick/parallax/denv-s3-near-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Heavy deep-oxblood velvet curtain gathered by an antique brass tieback beside closed dark Georgian timber sash shutter panelling bleeding along the far-left border (3840x2160 cleaned RGBA WebP).
  - Usage: Scene 3 (p=0.58..1.00) z-near left-border framing layer in src/concepts/denvirs-downpatrick/home.astro on `/concepts/denvirs-downpatrick/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/denvirs-downpatrick/parallax/denv-s3-scene-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Upstairs restored Georgian coaching suite interior with a calm deep dark emerald-umber plaster wall on the left and a warm candlelit exposed-beam bedchamber alcove with multi-pane twilight sash windows on the right (3840x2160 opaque WebP).
  - Usage: Scene 3 (p=0.58..1.00) z-scene base plate in src/concepts/denvirs-downpatrick/home.astro on `/concepts/denvirs-downpatrick/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/denvirs-downpatrick/parallax/denv-t1-door-left-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Left leaf of heavy iron-studded dark oak 1642 coaching-inn doors with wrought-iron strap hinges and forged drop-ring latch hardware (3840x2160 split-left cleaned RGBA WebP).
  - Usage: Transition 1 (p=0.18..0.30) symmetrical parting left oak coaching door in src/concepts/denvirs-downpatrick/home.astro on `/concepts/denvirs-downpatrick/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/denvirs-downpatrick/parallax/denv-t1-door-right-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Right leaf of heavy iron-studded dark oak 1642 coaching-inn doors with wrought-iron strap hinges and forged iron latch keeper (3840x2160 split-right cleaned RGBA WebP).
  - Usage: Transition 1 (p=0.18..0.30) symmetrical parting right oak coaching door in src/concepts/denvirs-downpatrick/home.astro on `/concepts/denvirs-downpatrick/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/denvirs-downpatrick/parallax/denv-t2-pillar-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Full-height close-up dark adze-hewn structural 1642 oak snug pillar with wooden trenail pegs and warm hearth side-lighting across a solid 35.49%..64.74% X timber spine (3840x2160 cleaned RGBA WebP).
  - Usage: Transition 2 (p=0.58..0.68) right-to-left lateral wipe pillar masking Scene 3 clip-path in src/concepts/denvirs-downpatrick/home.astro on `/concepts/denvirs-downpatrick/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.

### Beer Hut Brewing (Kilkeel) — 4K Multi-Plane Parallax Hero
- `public/media/concepts/beer-hut-brewing/parallax/bhut-s1-mid-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Dark brushed-steel taproom counter corner holding two condensation-beaded 440ml craft beer cans in bold hop-lime and blood-orange geometric blocks, stemmed hazy IPA glass, and fresh Mosaic hop cones
  - Usage: Scene 1 Cover z-mid RGBA foreground plane overlapping monumental BEER HUT cover title (p=0.00..0.28) on `/concepts/beer-hut-brewing/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/beer-hut-brewing/parallax/bhut-s1-near-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Close left-margin stainless-steel brewhouse manifold pipe assembly with tri-clamp butterfly valve and analog pressure gauge
  - Usage: Scene 1 Cover z-near RGBA left-border framing layer (p=0.00..0.18) on `/concepts/beer-hut-brewing/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/beer-hut-brewing/parallax/bhut-s1-scene-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Atmospheric dark charcoal Kilkeel brewhouse interior with six receding stainless-steel conical fermenters rim-lit in electric hop-lime and blood-orange strobes above wet concrete
  - Usage: Scene 1 Cover z-scene opaque 4K base plate (p=0.00..0.28) on `/concepts/beer-hut-brewing/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/beer-hut-brewing/parallax/bhut-s2-mid-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Dark charred-oak taster flight paddle on a black-steel ledge with three condensation-beaded stemmed glasses of golden hazy pale ale, ruby raspberry sour, and nitro imperial stout
  - Usage: Scene 2 Mash & Dry-Hopping Deck z-mid RGBA bottom-left plane (p=0.18..0.66) on `/concepts/beer-hut-brewing/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/beer-hut-brewing/parallax/bhut-s2-near-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Close bottom-right perforated stainless-steel brewery mash paddle blade and fresh green whole-cone hop bines
  - Usage: Scene 2 Mash & Dry-Hopping Deck z-near RGBA right/bottom-right framing layer with shallow-DOF blur (p=0.18..0.66) on `/concepts/beer-hut-brewing/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/beer-hut-brewing/parallax/bhut-s2-scene-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Brushed stainless-steel mash kettle with glowing copper-amber vertical wort sight-glass and steel deck grating beside a calm dark charcoal slate copy wall
  - Usage: Scene 2 Mash & Dry-Hopping Deck z-scene opaque 4K base plate (p=0.18..0.66) on `/concepts/beer-hut-brewing/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/beer-hut-brewing/parallax/bhut-s3-mid-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Dark poured-concrete taproom bar counter holding a char-blistered wood-fired sourdough margherita pizza with fresh basil and a freshly poured hazy IPA pint
  - Usage: Scene 3 Saturday Taproom Finale z-mid RGBA bottom-right plane (p=0.56..1.00) on `/concepts/beer-hut-brewing/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/beer-hut-brewing/parallax/bhut-s3-near-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Top-left matte-black powder-coated spun-steel industrial taproom pendant dome shade with warm copper-orange inner rim lip
  - Usage: Scene 3 Saturday Taproom Finale z-near RGBA top-left framing layer (p=0.56..1.00) on `/concepts/beer-hut-brewing/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/beer-hut-brewing/parallax/bhut-s3-scene-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Saturday Kilkeel taproom brushed-steel eight-tap draft wall, stainless fermenter tops, and glowing arched brick wood-fired pizza oven beside a matte-charcoal acoustic copy wall
  - Usage: Scene 3 Saturday Taproom Finale z-scene opaque 4K base plate (p=0.56..1.00) on `/concepts/beer-hut-brewing/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/beer-hut-brewing/parallax/bhut-t1-wipe-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Full-height cylindrical brushed stainless-steel fermenter tank barrel column with circular manway hatch and hop-lime/blood-orange rim reflections
  - Usage: Transition 1 z-wipe RGBA lateral column wipe masking Scene 2 clip-path inside 32.71%..67.32% solid steel spine (p=0.18..0.28) on `/concepts/beer-hut-brewing/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/beer-hut-brewing/parallax/bhut-t2-wipe-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Full-width pillar-free horizontal riveted matte black-steel and dark charred-oak taproom bar counter beam
  - Usage: Transition 2 z-wipe RGBA vertical tilt wipe masking Scene 3 clip-path inside 35.93%..64.07% solid bar spine (p=0.56..0.66) on `/concepts/beer-hut-brewing/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.

### Saintfield Nursery Centre (Saintfield) — 4K Multi-Plane Parallax Hero
- `public/media/concepts/saintfield-nursery/parallax/stfn-s1-mid-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Aged oak potting table stacked with hand-thrown terracotta pots, brass trowel, and white hellebores on transparent background (3840x2160 RGBA WebP).
  - Usage: Scene 1 (p=0.00..0.20) right/bottom-anchored midground subject layer (z-mid) partially overlapping the baseline of SAINTFIELD. on `/concepts/saintfield-nursery/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/saintfield-nursery/parallax/stfn-s1-near-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Ornate dark-sage cast-iron Victorian glasshouse doorway archway with trailing maidenhair and Boston fern fronds around an open central aperture (3840x2160 RGBA WebP).
  - Usage: Scene 1 (p=0.00..0.30) near-lens aperture shell (z-near) zooming forward (scale 1.0 -> 3.45 with optical defocus) for Transition 1. on `/concepts/saintfield-nursery/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/saintfield-nursery/parallax/stfn-s1-scene-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Sunlit Victorian botanical glasshouse central limestone aisle lined with perennials, ferns, and terracotta pots in golden morning mist (3840x2160 opaque WebP).
  - Usage: Scene 1 (p=0.00..0.20) far background base plate (z-scene) behind monumental SAINTFIELD cover title. on `/concepts/saintfield-nursery/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/saintfield-nursery/parallax/stfn-s2-mid-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Weathered Welsh slate potting bench on stone piers topped with flowering English lavender, clipped rosemary topiary standard, jute twine, and brass watering can (3840x2160 RGBA WebP).
  - Usage: Scene 2 (p=0.20..0.68) bottom-right anchored midground subject plane (z-mid). on `/concepts/saintfield-nursery/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/saintfield-nursery/parallax/stfn-s2-near-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Close-lens dewy silvery-sage eucalyptus branches anchored along the top-left border on transparent background (3840x2160 RGBA WebP).
  - Usage: Scene 2 (p=0.20..0.68) top-left anchored near-lens framing plane (z-near). on `/concepts/saintfield-nursery/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/saintfield-nursery/parallax/stfn-s2-scene-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Warm-shadowed lime-plaster and weathered County Down stone garden wall opening onto a misty sunlit apple orchard (3840x2160 opaque WebP).
  - Usage: Scene 2 (p=0.20..0.68) background base plate (z-scene) with tall shaded plaster wall copy pocket. on `/concepts/saintfield-nursery/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/saintfield-nursery/parallax/stfn-s23-wipe-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Full-height weathered red-terracotta and moss brick garden pier draped with climbing English ivy (3840x2160 RGBA WebP, solid opaque masonry spine 36.15%..63.72%).
  - Usage: Transition 2 (p=0.58..0.68) one-way lateral foreground wipe column masking Scene 3 clip-path inside its solid brick spine. on `/concepts/saintfield-nursery/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/saintfield-nursery/parallax/stfn-s3-mid-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Grouped sage-green and cream-celadon glazed stoneware planters and weathered terracotta pots planted with dwarf pine, creeping thyme, and herbs (3840x2160 RGBA WebP).
  - Usage: Scene 3 (p=0.58..1.00) bottom-left tucked midground planter cluster (z-mid). on `/concepts/saintfield-nursery/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/saintfield-nursery/parallax/stfn-s3-near-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Overhanging gnarled apple blossom bough with creamy-white spring blossoms and fresh sage leaves in golden afternoon light (3840x2160 RGBA WebP).
  - Usage: Scene 3 (p=0.58..1.00) top-right anchored near-lens botanical framing layer (z-near). on `/concepts/saintfield-nursery/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/saintfield-nursery/parallax/stfn-s3-scene-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Sheltered gravelled nursery courtyard with gnarled olive trees, crimson Japanese acers, slatted teak garden bench, and Victorian glasshouse under a calm cream-mist afternoon sky (3840x2160 opaque WebP).
  - Usage: Scene 3 (p=0.58..1.00) finale courtyard base plate (z-scene) with calm upper-left sky copy pocket. on `/concepts/saintfield-nursery/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.

### DigiTech Repairs (Ballykinlar, Downpatrick) — 4K Multi-Plane Parallax Hero
- `public/media/concepts/digitech-repairs/parallax/dgtc-s1-mid-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Open brushed-aluminum vintage stereo amplifier chassis revealing emerald gold-trace PCB, copper toroidal transformer, and filter capacitors (AI-generated 3840x2160 RGBA foreground cutout)
  - Usage: Hero parallax Scene 1 midground subject overlapping monumental DIGITECH cover title (z-mid, p=0.00..0.28) on `/concepts/digitech-repairs/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/digitech-repairs/parallax/dgtc-s1-near-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Close-lens dark matte-anodized articulated bench magnifier arm and coiled precision oscilloscope test probe leads (AI-generated 3840x2160 RGBA near-lens frame)
  - Usage: Hero parallax Scene 1 right-anchored near-lens depth plane with shallow-DOF optical blur (z-near, p=0.00..0.28) on `/concepts/digitech-repairs/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/digitech-repairs/parallax/dgtc-s1-scene-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Dark acoustic ESD electronics repair bench with warm amber and teal oscilloscope waveform trace and tall matte-charcoal studio wall (AI-generated 3840x2160 opaque base plate)
  - Usage: Hero parallax Scene 1 background plate (z-scene, p=0.00..0.28) on `/concepts/digitech-repairs/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/digitech-repairs/parallax/dgtc-s2-mid-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Television OLED emerald power-and-logic mainboard beside a calibrated digital multimeter on a dark charcoal anti-static mat (AI-generated 3840x2160 RGBA foreground cutout)
  - Usage: Hero parallax Scene 2 bottom-left midground subject plane (z-mid, p=0.18..0.68) on `/concepts/digitech-repairs/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/digitech-repairs/parallax/dgtc-s2-near-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Close-lens dark matte-slate ESD solder fume-extractor intake hood and ribbed flexible extraction duct (AI-generated 3840x2160 RGBA near-lens frame)
  - Usage: Hero parallax Scene 2 top-left near-lens framing plane (z-near, p=0.18..0.68) on `/concepts/digitech-repairs/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/digitech-repairs/parallax/dgtc-s2-scene-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Unified component-level micro-soldering diagnostics bay with trinocular microscope, amber ring light, hot-air rework station, bench oscilloscope, and smooth dark slate wall (AI-generated 3840x2160 opaque base plate)
  - Usage: Hero parallax Scene 2 background plate with optical rack-focus during reading beat (z-scene, p=0.18..0.68) on `/concepts/digitech-repairs/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/digitech-repairs/parallax/dgtc-s3-mid-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Restored brushed-silver direct-drive hi-fi turntable deck spinning a 12-inch vinyl record with S-shaped tonearm and warm amber strobe illumination (AI-generated 3840x2160 RGBA foreground cutout)
  - Usage: Hero parallax Scene 3 bottom-right midground subject plane (z-mid, p=0.58..1.00) on `/concepts/digitech-repairs/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/digitech-repairs/parallax/dgtc-s3-near-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Close-lens dark anodized studio monitor headphones and coiled braided cloth quarter-inch audio test cable hanging on a machined aluminum peg (AI-generated 3840x2160 RGBA near-lens frame)
  - Usage: Hero parallax Scene 3 left-border near-lens framing plane (z-near, p=0.58..1.00) on `/concepts/digitech-repairs/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/digitech-repairs/parallax/dgtc-s3-scene-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Sunlit-meets-tungsten Ballykinlar appliance and hi-fi burn-in testing bay with control modules, glowing valve amplifier, tungsten task lamp, and dispatch board (AI-generated 3840x2160 opaque base plate)
  - Usage: Hero parallax Scene 3 finale background plate (z-scene, p=0.58..1.00) on `/concepts/digitech-repairs/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/digitech-repairs/parallax/dgtc-t1-wipe-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Full-width horizontal brushed-aluminum stereo receiver faceplate band with knurled dials, toggle switches, and warm amber twin VU meters (AI-generated 3840x2160 RGBA wipe slab)
  - Usage: Hero parallax Transition 1 vertical tilt wipe locking incoming Scene 2 clip-path inside solid 30.2%..70.0% Y metal band (z-wipe, p=0.18..0.28) on `/concepts/digitech-repairs/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/digitech-repairs/parallax/dgtc-t2-wipe-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Full-height vertical matte-anodized 19-inch test-equipment rack upright post with recessed hex bolts and brushed-aluminum trim strip (AI-generated 3840x2160 RGBA vertical spine)
  - Usage: Hero parallax Transition 2 lateral wipe locking incoming Scene 3 clip-path inside solid 39.5%..60.5% X steel spine (z-wipe, p=0.58..0.68) on `/concepts/digitech-repairs/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.

### Carrick Little Glamping (Annalong) — 4K Multi-Plane Parallax Hero
- `public/media/concepts/carrick-little-glamping/parallax/clgl-s1-mid-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Foreground Mourne silver-grey granite boulder tor outcrop and dark purple heather moorland ridge (AI-generated 3840x2160 cleaned RGBA cutout)
  - Usage: Scene 1 (Cover, p=0.00..0.18) bottom-anchored midground plane (z-mid) partially overlapping the lower baseline of the monumental CARRICK LITTLE cover title in src/concepts/carrick-little-glamping/home.astro on `/concepts/carrick-little-glamping/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/carrick-little-glamping/parallax/clgl-s1-near-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Close-up wind-bent dark Scots pine boughs and needle clusters in blue-hour shadow (AI-generated 3840x2160 cleaned RGBA cutout)
  - Usage: Scene 1 (Cover, p=0.00..0.18) top-left edge-anchored near-lens foreground framing layer (z-near) in src/concepts/carrick-little-glamping/home.astro on `/concepts/carrick-little-glamping/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/carrick-little-glamping/parallax/clgl-s1-scene-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Blue-hour High Mournes vista looking up Carrick Little valley toward sculpted Slieve Binnian granite summit tors under a deep indigo-violet twilight sky (AI-generated 3840x2160 opaque base plate)
  - Usage: Scene 1 (Cover, p=0.00..0.18) background hero sightline layer (z-scene) in src/concepts/carrick-little-glamping/home.astro on `/concepts/carrick-little-glamping/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/carrick-little-glamping/parallax/clgl-s2-mid-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Weathered cedar timber deck rail corner with two steaming blue enamel mugs and a folded Mourne trail map in warm lantern light (AI-generated 3840x2160 cleaned RGBA cutout)
  - Usage: Scene 2 (p=0.28..0.58) bottom-right midground plane (z-mid) in src/concepts/carrick-little-glamping/home.astro on `/concepts/carrick-little-glamping/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/carrick-little-glamping/parallax/clgl-s2-near-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Dark western red cedar glamping pod curved overhanging eave and warm amber Edison festoon bulb (AI-generated 3840x2160 cleaned RGBA cutout)
  - Usage: Scene 2 (p=0.28..0.58) top-right near-lens foreground framing layer (z-near) in src/concepts/carrick-little-glamping/home.astro on `/concepts/carrick-little-glamping/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/carrick-little-glamping/parallax/clgl-s2-scene-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Three warm-lit curved western red cedar glamping pods beside dry-stone granite walls on Carrick Little Track looking toward the glimmering Irish Sea horizon at twilight (AI-generated 3840x2160 opaque base plate)
  - Usage: Scene 2 (p=0.28..0.58) background hero sightline layer (z-scene) in src/concepts/carrick-little-glamping/home.astro on `/concepts/carrick-little-glamping/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/carrick-little-glamping/parallax/clgl-s3-mid-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Low oak bedside table corner with folded herringbone woollen Mourne throw and warm brass bedside lantern (AI-generated 3840x2160 cleaned RGBA cutout)
  - Usage: Scene 3 (p=0.68..1.00) bottom-left midground plane (z-mid) in src/concepts/carrick-little-glamping/home.astro on `/concepts/carrick-little-glamping/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/carrick-little-glamping/parallax/clgl-s3-near-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Curved dark western red cedar glamping pod structural arch rib along right border (AI-generated 3840x2160 cleaned RGBA cutout)
  - Usage: Scene 3 (p=0.68..1.00) right-anchored near-lens foreground arch rib layer (z-near) in src/concepts/carrick-little-glamping/home.astro on `/concepts/carrick-little-glamping/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/carrick-little-glamping/parallax/clgl-s3-scene-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Cosy curved western red cedar glamping pod interior looking out an arched glass window toward starlit Slieve Binnian and Annalong coast lights (AI-generated 3840x2160 opaque base plate)
  - Usage: Scene 3 (p=0.68..1.00) background hero sightline layer (z-scene) in src/concepts/carrick-little-glamping/home.astro on `/concepts/carrick-little-glamping/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/carrick-little-glamping/parallax/clgl-t1-wipe-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Pillar-free horizontal traditional Mourne dry-stone silver-grey granite wall parapet band (AI-generated 3840x2160 cleaned RGBA wipe layer)
  - Usage: Transition 1 (p=0.18..0.28) vertical tilt physical wipe barrier masking the clip-path reveal from Scene 1 to Scene 2 in src/concepts/carrick-little-glamping/home.astro on `/concepts/carrick-little-glamping/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/carrick-little-glamping/parallax/clgl-t2-door-left-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Left leaf of symmetrical closed tongue-and-groove western red cedar cabin doors with black forged iron latch (AI-generated 3840x2160 cleaned RGBA split-left layer)
  - Usage: Transition 2 (p=0.58..0.68) left parting cabin door leaf closing over Scene 2 and parting open into Scene 3 in src/concepts/carrick-little-glamping/home.astro on `/concepts/carrick-little-glamping/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/carrick-little-glamping/parallax/clgl-t2-door-right-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Right leaf of symmetrical closed tongue-and-groove western red cedar cabin doors with black forged iron latch (AI-generated 3840x2160 cleaned RGBA split-right layer)
  - Usage: Transition 2 (p=0.58..0.68) right parting cabin door leaf closing over Scene 2 and parting open into Scene 3 in src/concepts/carrick-little-glamping/home.astro on `/concepts/carrick-little-glamping/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.

### The Clay Project (Newcastle) — 4K Multi-Plane Parallax Hero
- `public/media/concepts/clay-project/parallax/clay-s1-mid-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: AI-generated 4K transparent RGBA cutout of hand-thrown fluted raw porcelain vessels and ribbed cylinder on a clay-dusted potter's wheel head anchored bottom-left
  - Usage: Scene 1 (Cover, p=0.00..0.18) z-mid foreground layer overlapping the monumental Bodoni Moda cover title in Z-sandwich order on `/concepts/clay-project/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/clay-project/parallax/clay-s1-near-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: AI-generated 4K transparent RGBA cutout of a clay-dusted washed-linen potter's apron and carved boxwood throwing ribs hanging on a pale driftwood-ash post along the right border
  - Usage: Scene 1 (Cover, p=0.00..0.18) z-near right-edge framing layer with opposing pointer and scroll parallax on `/concepts/clay-project/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/clay-project/parallax/clay-s1-scene-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: AI-generated 4K opaque base plate of a sunlit sea-facing ceramic atelier overlooking calm Dundrum Bay with a wide warm chalk-plaster upper wall pocket
  - Usage: Scene 1 (Cover, p=0.00..0.18) z-scene background plate inside the 400dvh parallax hero on `/concepts/clay-project/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/clay-project/parallax/clay-s2-mid-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: AI-generated 4K transparent RGBA cutout of a potter's wheel splash pan, wet freshly thrown porcelain-stoneware cylinder, sea sponge, fettling knife, and slip-water bowl anchored bottom-left
  - Usage: Scene 2 (Hands on the Wheel, p=0.28..0.58) z-mid midground subject plane on `/concepts/clay-project/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/clay-project/parallax/clay-s2-near-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: AI-generated 4K transparent RGBA cutout of a hanging fluted matte bisque porcelain pendant shade on braided linen cord and dried coastal sea-oats in a left-border stoneware wall vase
  - Usage: Scene 2 (Hands on the Wheel, p=0.28..0.58) z-near upper-left foreground framing layer on `/concepts/clay-project/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/clay-project/parallax/clay-s2-scene-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: AI-generated 4K opaque base plate of a sunlit throwing room with a receding row of potter's wheels on the left and a wide calm lime-plaster gallery wall on the right
  - Usage: Scene 2 (Hands on the Wheel, p=0.28..0.58) z-scene background plate providing a high-contrast warm-plaster copy pocket on `/concepts/clay-project/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/clay-project/parallax/clay-s3-mid-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: AI-generated 4K transparent RGBA cutout of celadon and sea-salt glazed porcelain tea cups and cane-handled teapot on a honed pale travertine plinth anchored bottom-right
  - Usage: Scene 3 (Promenade Gallery Finale, p=0.68..1.00) z-mid midground gallery display plane on `/concepts/clay-project/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/clay-project/parallax/clay-s3-near-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: AI-generated 4K transparent RGBA cutout of a hand-troweled dark charcoal-stoneware sculptural ceramic archway jamb reveal anchored along the far-left border
  - Usage: Scene 3 (Promenade Gallery Finale, p=0.68..1.00) z-near left-border architectural reveal plane on `/concepts/clay-project/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/clay-project/parallax/clay-s3-scene-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: AI-generated 4K opaque base plate of a minimalist blue-hour evening ceramic gallery with a deep matte kiln-charcoal left wall and tall window overlooking Newcastle promenade, Dundrum Bay, and Slieve Donard
  - Usage: Scene 3 (Promenade Gallery Finale, p=0.68..1.00) z-scene background plate on `/concepts/clay-project/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/clay-project/parallax/clay-t1-wipe-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: AI-generated 4K transparent RGBA full-height pale firebrick kiln pier and weathered driftwood-ash shelving upright column spanning top-to-bottom
  - Usage: Transition 1 (p=0.18..0.28) z-wipe lateral right-to-left physical column masking the clip-path reveal into Scene 2 on `/concepts/clay-project/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/clay-project/parallax/clay-t2-wipe-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: AI-generated 4K transparent RGBA pillar-free full-width horizontal pale driftwood-ash gallery plinth beam topped with a matte raw stoneware shelf slab
  - Usage: Transition 2 (p=0.58..0.68) z-wipe vertical upward tilt shelf masking the clip-path reveal into Scene 3 on `/concepts/clay-project/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.

### Mourne Windows & Doors (Hilltown) — 4K Multi-Plane Parallax Hero
- `public/media/concepts/mourne-windows/parallax/mrnw-s1-mid-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Minimalist warm white-oak window bench sill on dark board-formed basalt stone with herringbone wool throw and ceramic cup anchored along bottom edge
  - Usage: Scene 1 (p=0.00..0.20) cleaned RGBA midground plane (z-mid) on `/concepts/mourne-windows/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/mourne-windows/parallax/mrnw-s1-near-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Full-frame interior dressed-stone reveal and slimline matte-anthracite aluminium sliding-glass room frame with vertical interlock mullion and 100% transparent glass panes
  - Usage: Scene 1 (p=0.00..0.20) cleaned RGBA near-lens aperture frame overlapping the Z-sandwiched MOURNE WINDOWS cover title (z-near) on `/concepts/mourne-windows/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/mourne-windows/parallax/mrnw-s1-scene-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Wide-open 4K panorama of the Mourne Mountain valley near Hilltown with smooth deep slate overcast upper sky breaking into golden horizon mist over granite peaks
  - Usage: Scene 1 (p=0.00..0.20) opaque background plate (z-scene, fetchpriority=high) on `/concepts/mourne-windows/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/mourne-windows/parallax/mrnw-s2-mid-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Warm white-oak architect workbench corner displaying a double-glazed heritage cream vertical sash corner joint sample, brushed-brass sash fastener, and rolled elevation drawing
  - Usage: Scene 2 (p=0.30..0.58) bottom-right cleaned RGBA midground plane (z-mid) on `/concepts/mourne-windows/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/mourne-windows/parallax/mrnw-s2-near-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Close-up dressed County Down granite corner pier and dark lead-clad Welsh slate roof overhang anchored strictly along the left border
  - Usage: Scene 2 (p=0.30..0.58) left-border cleaned RGBA near-lens framing plane (z-near) on `/concepts/mourne-windows/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/mourne-windows/parallax/mrnw-s2-scene-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Restored two-storey Georgian County Down dressed-granite residence with heritage cream vertical sliding sash windows under a tall calm pale-silver overcast sky pocket
  - Usage: Scene 2 (p=0.30..0.58) opaque background plate (z-scene) on `/concepts/mourne-windows/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/mourne-windows/parallax/mrnw-s3-mid-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Dressed limestone patio hearth bench and dark matte-anthracite and teak outdoor lounge armchair silhouette anchored to bottom-left corner
  - Usage: Scene 3 (p=0.68..1.00) bottom-left cleaned RGBA midground plane (z-mid) on `/concepts/mourne-windows/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/mourne-windows/parallax/mrnw-s3-near-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Matte-anthracite aluminium terrace pergola cantilever crossbeam with open louvers and warm soffit downlight glow anchored to top-right corner
  - Usage: Scene 3 (p=0.68..1.00) top-right cleaned RGBA near-lens framing plane (z-near) on `/concepts/mourne-windows/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/mourne-windows/parallax/mrnw-s3-scene-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Contemporary glazed garden sunroom extension with slimline matte-anthracite pyramid roof lantern and glowing white-oak interior ceiling under a deep blue-hour twilight sky
  - Usage: Scene 3 (p=0.68..1.00) opaque finale background plate (z-scene) on `/concepts/mourne-windows/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/mourne-windows/parallax/mrnw-t1-wipe-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Full-height matte-anthracite architectural sliding patio door vertical frame stile with recessed brushed dark-steel flush pull handle (solid spine 34.9%..65.1% X)
  - Usage: Transition 1 (p=0.20..0.30) lateral right-to-left sliding door wipe (z-wipe) on `/concepts/mourne-windows/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/mourne-windows/parallax/mrnw-t2-bifold-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Open matte-anthracite concertina-folded aluminium bi-fold terrace doorway with dressed granite piers, oak soffit, limestone threshold, and 100% transparent central opening
  - Usage: Transition 2 (p=0.58..0.68) tilt-and-zoom-through open bifold terrace portal (z-wipe / z-near aperture) on `/concepts/mourne-windows/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.

### Mount Panther Farm Park (Clough) — 4K Multi-Plane Parallax Hero
- `public/media/concepts/mount-panther-farm/parallax/mpfp-s1-mid-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Cut-paper meadow ridge with two fluffy alpacas, a spotted pygmy goat on a hay bale, and a vintage vermilion farm tractor
  - Usage: Scene 1 (Cover) 4K RGBA midground cutout overlapping the bottom edge of the monumental Z-sandwiched cover title (z-mid) on `/concepts/mount-panther-farm/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/mount-panther-farm/parallax/mpfp-s1-near-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Close-up layered cut-paper oak boughs, golden acorns, and vermilion-ochre triangle bunting garlands framing the upper corners
  - Usage: Scene 1 (Cover) 4K RGBA near-lens upper corner framing cutout (z-near) on `/concepts/mount-panther-farm/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/mount-panther-farm/parallax/mpfp-s1-scene-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Hand-painted gouache and cut-paper County Down drumlin hills and redstone estate gatehouse under a spacious cream-cerulean cotton-paper sky
  - Usage: Scene 1 (Cover) 4K opaque background plate (z-scene) on `/concepts/mount-panther-farm/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/mount-panther-farm/parallax/mpfp-s2-mid-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Spotted fallow deer stag and doe beside a wooden farm hay cart piled with golden straw on a cut-paper meadow ridge
  - Usage: Scene 2 (Deer Parkland & Tractor Trail) 4K RGBA lower-right midground cutout (z-mid) on `/concepts/mount-panther-farm/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/mount-panther-farm/parallax/mpfp-s2-near-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Close-up layered cut-paper buttercups, ox-eye daisies, fern fronds, and weathered wooden fence post
  - Usage: Scene 2 (Deer Parkland & Tractor Trail) 4K RGBA bottom-left near-lens framing cutout (z-near) on `/concepts/mount-panther-farm/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/mount-panther-farm/parallax/mpfp-s2-scene-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Cut-paper golden estate deer parkland, winding farm tractor trail, and right-hand stone estate folly tower under a wide warm cotton-paper sky pocket
  - Usage: Scene 2 (Deer Parkland & Tractor Trail) 4K opaque background plate (z-scene) on `/concepts/mount-panther-farm/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/mount-panther-farm/parallax/mpfp-s3-mid-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Three friendly lop-eared rabbits nestled beside harvest pumpkins and a wooden straw wheelbarrow on a twilight grass bank
  - Usage: Scene 3 (Orchard Adventure Fort & Animal Barn Finale) 4K RGBA bottom-left midground cutout (z-mid) on `/concepts/mount-panther-farm/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/mount-panther-farm/parallax/mpfp-s3-near-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Overhanging cut-paper orchard apple boughs with emerald leaves and ripe crimson paper apples
  - Usage: Scene 3 (Orchard Adventure Fort & Animal Barn Finale) 4K RGBA top-right near-lens framing cutout (z-near) on `/concepts/mount-panther-farm/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/mount-panther-farm/parallax/mpfp-s3-scene-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Cut-paper twilight orchard adventure play fort with rope bridges, grassy burrow tunnels, and lantern-lit red animal barn beneath a deep twilight-indigo cotton-paper sky
  - Usage: Scene 3 (Orchard Adventure Fort & Animal Barn Finale) 4K opaque background plate (z-scene) on `/concepts/mount-panther-farm/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/mount-panther-farm/parallax/mpfp-t1-door-left-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Left half of symmetrical hand-painted barn-vermilion cut-paper barn doors with deckle-edged cream X cross-braces and iron hinges
  - Usage: Transition 1 (p=0.18..0.28) 4K RGBA parting left barn door panel (--split-left) on `/concepts/mount-panther-farm/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/mount-panther-farm/parallax/mpfp-t1-door-right-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Right half of symmetrical hand-painted barn-vermilion cut-paper barn doors with deckle-edged cream X cross-braces and iron latch
  - Usage: Transition 1 (p=0.18..0.28) 4K RGBA parting right barn door panel (--split-right) on `/concepts/mount-panther-farm/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/mount-panther-farm/parallax/mpfp-t2-trunk-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Full-height layered cut-paper ancient County Down beech tree trunk with silver-brown bark and emerald paper moss
  - Usage: Transition 2 (p=0.58..0.68) 4K RGBA solid-spine lateral wipe column (z-wipe) on `/concepts/mount-panther-farm/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.

### Guru Indian Cuisine (Newry) — 4K Multi-Plane Parallax Hero
- `public/media/concepts/guru-indian-newry/parallax/guru-s1-mid-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Hammered copper karahi and brass spice mortar with whole star anise and saffron threads on dark slate
  - Usage: Scene 1 (Cover) 4K RGBA foreground cutout overlapping monumental GURU title (z-mid) on `/concepts/guru-indian-newry/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/guru-indian-newry/parallax/guru-s1-near-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Ornate dark carved teak and hammered-brass fretwork archway borders
  - Usage: Scene 1 (Cover) 4K RGBA near-lens outer aperture frame (z-near) on `/concepts/guru-indian-newry/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/guru-indian-newry/parallax/guru-s1-scene-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Candlelit emerald velvet booths and glowing tandoor kitchen pass in warm nocturnal shadow
  - Usage: Scene 1 (Cover) 4K opaque base plate (z-scene) on `/concepts/guru-indian-newry/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/guru-indian-newry/parallax/guru-s2-mid-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Charred jumbo king prawns, lamb seekh skewers, and blistered garlic naan on hammered brass platter
  - Usage: Scene 2 (Tandoor & Spice Hearth) 4K RGBA lower-right midground cutout (z-mid) on `/concepts/guru-indian-newry/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/guru-indian-newry/parallax/guru-s2-near-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Hanging hammered-copper spice ladles along upper-right margin
  - Usage: Scene 2 (Tandoor & Spice Hearth) 4K RGBA near-lens framing cutout (z-near) on `/concepts/guru-indian-newry/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/guru-indian-newry/parallax/guru-s2-scene-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Glowing clay tandoor oven mouth and dark soot-plaster spice hearth wall
  - Usage: Scene 2 (Tandoor & Spice Hearth) 4K opaque base plate (z-scene) on `/concepts/guru-indian-newry/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/guru-indian-newry/parallax/guru-s3-mid-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Copper curry bowls, saffron pilau, and spiced old-fashioned cocktail on dark oak table edge
  - Usage: Scene 3 (Evening Table Finale) 4K RGBA lower-left midground cutout (z-mid) on `/concepts/guru-indian-newry/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/guru-indian-newry/parallax/guru-s3-near-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Close-up pierced-brass hanging pendant lanterns along upper-right edge
  - Usage: Scene 3 (Evening Table Finale) 4K RGBA near-lens framing cutout (z-near) on `/concepts/guru-indian-newry/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/guru-indian-newry/parallax/guru-s3-scene-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Intimate emerald velvet evening booth beneath warm pierced-brass lanterns
  - Usage: Scene 3 (Evening Table Finale) 4K opaque base plate (z-scene) on `/concepts/guru-indian-newry/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/guru-indian-newry/parallax/guru-t1-wipe-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Full-height carved dark teak and hammered-brass dining pillar spine
  - Usage: Transition 1 (p=0.18..0.28) 4K RGBA lateral wipe column (z-wipe) on `/concepts/guru-indian-newry/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.
- `public/media/concepts/guru-indian-newry/parallax/guru-t2-wipe-3840.webp`
  - Mode: AI-generated 4K multi-plane visualisation; `gemini-nano-banana-3` (`nano-banana-parallax` pipeline); generated 9 December 2026
  - Subject: Full-width dark marble and inlaid-brass banquet pass horizontal slab
  - Usage: Transition 2 (p=0.58..0.68) 4K RGBA vertical tilt wipe band (z-wipe) on `/concepts/guru-indian-newry/`
  - Limits: Indicative multi-plane visualisation; disclosed in visible editorial caption below hero track and `ConceptLayout` bannerNote.

## Wave 13 — NMDDC Concept Wave (10–11 December 2026)

Wave 13 was initially scaffolded on 10 December 2026 with hand-authored SVG illustrations. On **11 December 2026**, following a visual craft review and live fact-check pass, **17 editorial visualisations** generated with `gemini-nano-banana-3` (processed into `.jpg`, `-1265.webp`, and `-640.webp` derivatives via Sharp) replaced weak clip-art SVG placeholders across 8 concepts, while crisp domain-native technical/interactive SVG diagrams (clickable maps, dashboard warning-light cluster, to-scale naval lines plans, suite-capacity dots, fleet comparator, interactive bottle scale, and funeral-home architectural linework) were retained. Every generated raster image is an indicative AI visualisation standing in until real photography is supplied — never a likeness of a named animal, real premises interior, or real stock item — and is visibly disclosed in each concept's `ConceptLayout` `bannerNote` and on-page `<figcaption>` elements.

### Seaforde Gardens & Tropical Butterfly House (`seaforde-gardens`, Seaforde)

- `public/media/concepts/seaforde-gardens/garden-plan-hero.svg` — hand-authored SVG top-down walled garden with hornbeam maze, tower, glasshouse and butterflies; hero stage. Not to scale; schematic spanning-tree maze pattern.
- `public/media/concepts/seaforde-gardens/garden-map.svg` — hand-authored SVG six-zone garden plan inlined for the clickable map. Zone positions are schematic.
- `public/media/concepts/seaforde-gardens/eucryphia.svg` — hand-authored SVG white eucryphia blossom sprig; planting note.
- `public/media/concepts/seaforde-gardens/butterfly-house.jpg` (with `public/media/concepts/seaforde-gardens/butterfly-house-1265.webp` and `public/media/concepts/seaforde-gardens/butterfly-house-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); iridescent Blue Morpho butterfly on tropical leaf inside a sunlit glasshouse (replaces retired blue-morpho and butterfly-specimens SVG placeholders).
- `public/media/concepts/seaforde-gardens/walled-garden.jpg` (with `public/media/concepts/seaforde-gardens/walled-garden-1265.webp` and `public/media/concepts/seaforde-gardens/walled-garden-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); hornbeam maze hedges leading toward a weathered stone domed viewing tower in an 18th-century Irish walled garden (replaces retired mughal-tower SVG placeholder).

### Cranfield Alpacas (`cranfield-alpacas`, Kilkeel)

- `public/media/concepts/cranfield-alpacas/hero-dunes.jpg` (with `public/media/concepts/cranfield-alpacas/hero-dunes-1265.webp` and `public/media/concepts/cranfield-alpacas/hero-dunes-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); three alpacas on grassy coastal dunes overlooking Carlingford Lough and the Mourne Mountains (replaces retired hero-dunes SVG). Not likenesses of the real animals.
- `public/media/concepts/cranfield-alpacas/albert.jpg` (with `public/media/concepts/cranfield-alpacas/albert-1265.webp` and `public/media/concepts/cranfield-alpacas/albert-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); charcoal-grey alpaca portrait in a coastal meadow (replaces retired albert SVG). Not a likeness of the real named alpaca.
- `public/media/concepts/cranfield-alpacas/wilbur.jpg` (with `public/media/concepts/cranfield-alpacas/wilbur-1265.webp` and `public/media/concepts/cranfield-alpacas/wilbur-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); cream-white alpaca portrait in a sunlit coastal field (replaces retired wilbur SVG). Not a likeness of the real named alpaca.
- `public/media/concepts/cranfield-alpacas/hugo.jpg` (with `public/media/concepts/cranfield-alpacas/hugo-1265.webp` and `public/media/concepts/cranfield-alpacas/hugo-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); warm caramel-apricot alpaca portrait in coastal light (replaces retired hugo SVG). Not a likeness of the real named alpaca.
- `public/media/concepts/cranfield-alpacas/farm-view.jpg` (with `public/media/concepts/cranfield-alpacas/farm-view-1265.webp` and `public/media/concepts/cranfield-alpacas/farm-view-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); coastal farm lane with black wrought-iron gates overlooking Carlingford Lough and the Mournes (replaces retired white-barn and what-to-wear SVGs).

### Charles Digney & Sons (`charles-digney-and-sons`, Newry)

- `public/media/concepts/charles-digney-and-sons/canal-quay.svg` — hand-authored SVG line drawing of a canal quay terrace and bridge; inlined below the hero. A generic Newry quay scene, not a survey of Sugar House Quay.
- `public/media/concepts/charles-digney-and-sons/funeral-home-door.svg` — hand-authored SVG line drawing of a panelled door with fanlight and lantern; inlined in the funeral home band. Not a drawing of the real premises.
- `public/media/concepts/charles-digney-and-sons/sprig.svg` — hand-authored SVG leaf sprig divider; decorative, empty alt.

### Downpatrick Racecourse (`downpatrick-racecourse`, Downpatrick)

- `public/media/concepts/downpatrick-racecourse/hero-racing.jpg` (with `public/media/concepts/downpatrick-racecourse/hero-racing-1265.webp` and `public/media/concepts/downpatrick-racecourse/hero-racing-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); four National Hunt jump racers clearing a birch hurdle over green turf toward a grandstand and County Down drumlins (replaces retired course-strip SVG). Invented silks, zero sponsor logos.
- `public/media/concepts/downpatrick-racecourse/course-map.svg` — hand-authored SVG top-down course schematic; your-day band. Not to scale; gate, parade ring, stand and winning post positions are schematic.
- `public/media/concepts/downpatrick-racecourse/silk-tiles.svg` — hand-authored SVG four invented racing-silk tiles; decorative.
- `public/media/concepts/downpatrick-racecourse/suite-capacity.svg` — hand-authored SVG one-dot-per-guest capacity diagram for the three suites; inlined in the planner.

### The Shelbourne Bakery & Restaurant (`the-shelbourne-newry`, Newry)

- `public/media/concepts/the-shelbourne-newry/bakery-hero.jpg` (with `public/media/concepts/the-shelbourne-newry/bakery-hero-1265.webp` and `public/media/concepts/the-shelbourne-newry/bakery-hero-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); warm traditional Irish bakery display with crusty wheaten and soda loaves, lattice apple tarts, scones, and a tiered celebration cake (replaces retired bakery-window SVG).
- `public/media/concepts/the-shelbourne-newry/restaurant-interior.jpg` (with `public/media/concepts/the-shelbourne-newry/restaurant-interior-1265.webp` and `public/media/concepts/the-shelbourne-newry/restaurant-interior-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); heritage town-centre dining room with deep claret walls, framed paintings, timber tables, and sash windows (replaces retired hill-street-frontage SVG).
- `public/media/concepts/the-shelbourne-newry/flavour-victoria-sponge.svg` — hand-authored SVG sponge slice roundel; cake order builder.
- `public/media/concepts/the-shelbourne-newry/flavour-chocolate-fudge.svg` — hand-authored SVG sponge slice roundel; cake order builder.
- `public/media/concepts/the-shelbourne-newry/flavour-lemon.svg` — hand-authored SVG sponge slice roundel; cake order builder.
- `public/media/concepts/the-shelbourne-newry/flavour-carrot.svg` — hand-authored SVG sponge slice roundel; cake order builder.
- `public/media/concepts/the-shelbourne-newry/flavour-red-velvet.svg` — hand-authored SVG sponge slice roundel; cake order builder.
- `public/media/concepts/the-shelbourne-newry/bakex-rosette.svg` — hand-authored SVG generic prize rosette; awards band. Not the competition's own mark.

### Turnip House (`turnip-house`, Ballyward)

- `public/media/concepts/turnip-house/hero-craft.jpg` (with `public/media/concepts/turnip-house/hero-craft-1265.webp` and `public/media/concepts/turnip-house/hero-craft-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); hand-loomed oatmeal wool sweater with heather and moss Celtic key pattern beside a wet-felted green cloche hat and yarn cone on linen (replaces retired hero-sweater-and-felt-hat SVG).
- `public/media/concepts/turnip-house/felt-workshop.jpg` (with `public/media/concepts/turnip-house/felt-workshop-1265.webp` and `public/media/concepts/turnip-house/felt-workshop-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); overhead timber workshop table with dyed merino wool rovings, hand-felted pouch, flowers, and knitted-felt pixie boots (replaces retired felt-objects SVG).
- `public/media/concepts/turnip-house/tearoom-table.jpg` (with `public/media/concepts/turnip-house/tearoom-table-1265.webp` and `public/media/concepts/turnip-house/tearoom-table-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); sunlit country tea room table overlooking green hills with homemade vegetable soup, wheaten scones, lemon drizzle cake, and a stoneware teapot (replaces retired tearoom-table SVG).
- `public/media/concepts/turnip-house/knit-border.svg` — hand-authored SVG repeating knitted key-pattern band; hero and section dividers.
- `public/media/concepts/turnip-house/turnip-mark.svg` — hand-authored SVG turnip roundel used as the header mark. A stand-in, not the business's logo.

### Gilmores Garage (`gilmores-garage`, Hilltown)

- `public/media/concepts/gilmores-garage/instrument-cluster.svg` — hand-authored SVG dashboard instrument cluster with eight warning lights; inlined in the hero as the job-card picker. Generic cluster, not a specific make.
- `public/media/concepts/gilmores-garage/four-post-lift-plan.svg` — hand-authored SVG plan drawing of a four-post lift; what-we-do band.
- `public/media/concepts/gilmores-garage/hand-tools.svg` — hand-authored SVG row of hand tools; divider strip.
- `public/media/concepts/gilmores-garage/used-cars-forecourt.jpg` (with `public/media/concepts/gilmores-garage/used-cars-forecourt-1265.webp` and `public/media/concepts/gilmores-garage/used-cars-forecourt-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); clean unbranded silver-grey compact 4x4 parked outside a warmly lit rural stone-and-metal workshop bay at dusk (replaces retired small-4x4-side SVG). Not a real stock vehicle.

### Kilmegan Cider (`kilmegan-cider`, Dundrum)

- `public/media/concepts/kilmegan-cider/bottle-line-up.svg` — hand-authored SVG four bottles in order from driest to sweetest; inlined interactively in the hero and dry-to-sweet scale. Label artwork is invented.
- `public/media/concepts/kilmegan-cider/cider-press.jpg` (with `public/media/concepts/kilmegan-cider/cider-press-1265.webp` and `public/media/concepts/kilmegan-cider/cider-press-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); traditional timber rack-and-cloth cider press in a stone barn with golden apple juice trickling into a wooden trough beside crates of apples (replaces retired rack-and-cloth-press SVG).
- `public/media/concepts/kilmegan-cider/old-orchard.jpg` (with `public/media/concepts/kilmegan-cider/old-orchard-1265.webp` and `public/media/concepts/kilmegan-cider/old-orchard-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); golden-hour autumn heritage apple orchard beside a dry-stone wall overlooking Dundrum Bay and the Mourne Mountains (replaces retired old-orchard SVG).
- `public/media/concepts/kilmegan-cider/apple-ornament.svg` — hand-authored SVG apple and leaf rule ornament; decorative.

### East Coast Coaches (`east-coast-coaches`, Newry)

- `public/media/concepts/east-coast-coaches/hero-coach.jpg` (with `public/media/concepts/east-coast-coaches/hero-coach-1265.webp` and `public/media/concepts/east-coast-coaches/hero-coach-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); unbranded dark navy and white executive touring coach cruising along a coastal road beside Carlingford Lough with the Mourne Mountains rising behind (replaces retired coast-road-hero SVG).
- `public/media/concepts/east-coast-coaches/fleet-line-up.svg` — hand-authored SVG seven vehicles from 8 to 70 seats side by side; inlined in the coach-size tool. Scaled by seat count, not real dimensions.
- `public/media/concepts/east-coast-coaches/route-line.svg` — hand-authored SVG pin-to-pin dashed road divider; decorative, empty alt.

### G Smyth Boats (`g-smyth-boats`, Kilkeel)

- `public/media/concepts/g-smyth-boats/lines-plan.svg` — hand-authored SVG six hull outlines drawn to one shared scale from published overall lengths; inlined in the hero and hull comparator. Outlines are schematic, not the yard's lines plans.
- `public/media/concepts/g-smyth-boats/hull-section.svg` — hand-authored SVG twin-hull and single-hull cross-sections; inlined in the comparator. Schematic, not design sections.
- `public/media/concepts/g-smyth-boats/build-cutaway.svg` — hand-authored SVG cutaway layered by build stage (mouldings, structure, sail-away); inlined in the build-level selector. Schematic.
- `public/media/concepts/g-smyth-boats/harbour-plan.svg` — hand-authored SVG Kilkeel harbour plan with the yard marked; find-us band. Not to scale, not for navigation; the yard's position on the quay is schematic.

### Portfolio wall tiles (`/portfolio/`)

- `public/media/portfolio/` — one 640×360 WebP per concept route, captured by `tools/pipeline/build-portfolio.mjs` from the built site (first captured 11 Dec 2026). Each is a screenshot of that concept's own opening screen with the studio banner hidden, so it carries whatever imagery the concept carries, including AI-generated visualisations; the source and status of that imagery is recorded under the concept's own entry above, not here. The tiles are derived: nothing in them is authored or generated separately, and a concept whose imagery is withdrawn needs its tile recaptured. The wall states in its visible layer that every site is an independent concept and not the business's own website.

## Wave 14 — NMDDC Live-Verified Concept Wave (10–11 December 2026)

Wave 14 originally shipped on 10–11 December 2026 with hand-authored SVG illustrations across all ten concepts. During the live fact-check and visual craft review on **11 December 2026**, 24 weak clip-art SVG placeholders across 9 concepts were retired and replaced with 24 AI-generated editorial visualisations (`gemini-nano-banana-3`, each shipping `.jpg` + `-1265.webp` + `-640.webp` responsive derivatives with EXIF stripped). Clean schematic/technical SVGs and subtle decorative ornaments remain intact, and Mark Skip Hire retains its unified industrial technical SVG suite (expanded with the live-verified 8-yard Builders Skip). Every concept visibly discloses its AI-generated visualisations and schematic illustrations in both the `ConceptLayout` `bannerNote` and on-page captions.

### Mourne Textiles (`mourne-textiles`, Rostrevor)

- `public/media/concepts/mourne-textiles/swatch-herringbone.jpg` (with `public/media/concepts/mourne-textiles/swatch-herringbone-1265.webp` and `public/media/concepts/mourne-textiles/swatch-herringbone-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); macro flat-lay of handwoven charcoal and cream herringbone wool cloth (replaces retired `swatch-herringbone.svg`). Generic textile visualisation, not a reproduction of a named Mourne Textiles product.
- `public/media/concepts/mourne-textiles/swatch-tweed.jpg` (with `public/media/concepts/mourne-textiles/swatch-tweed-1265.webp` and `public/media/concepts/mourne-textiles/swatch-tweed-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); macro flat-lay of oatmeal wool tweed flecked with rust, mustard, slate and charcoal yarn (replaces retired `swatch-tweed.svg`). Generic wool visualisation, not a named product.
- `public/media/concepts/mourne-textiles/swatch-check.jpg` (with `public/media/concepts/mourne-textiles/swatch-check-1265.webp` and `public/media/concepts/mourne-textiles/swatch-check-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); macro flat-lay of cream wool check with charcoal, ochre and terracotta bands (replaces retired `swatch-check.svg`). Generic check, not the Mourne Check design.
- `public/media/concepts/mourne-textiles/swatch-plain.jpg` (with `public/media/concepts/mourne-textiles/swatch-plain-1265.webp` and `public/media/concepts/mourne-textiles/swatch-plain-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); macro flat-lay of slate-blue and cream coarse basket-weave wool cloth (replaces retired `swatch-plain.svg`).
- `public/media/concepts/mourne-textiles/mill-handloom.jpg` (with `public/media/concepts/mourne-textiles/mill-handloom-1265.webp` and `public/media/concepts/mourne-textiles/mill-handloom-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); wooden floor handloom dressed with cream, charcoal and ochre wool warp inside a sunlit rural stone workshop (replaces retired `handloom.svg`). Generic workshop scene, not the mill's real interior or looms.
- `public/media/concepts/mourne-textiles/shuttle.svg` — hand-authored SVG boat shuttle from above with bobbins; story band. Generic stylised tools, not the mill's own equipment.

### Killowen Distillery (`killowen-distillery`, Rostrevor)

- `public/media/concepts/killowen-distillery/pot-still.svg` — hand-authored SVG line illustration of a flame-fired copper pot still on a brick firebox with lyne arm, worm tub and spirit can; inlined in the hero. Generic sketch of the method, not to scale, not a likeness of the distillery's stills or premises.
- `public/media/concepts/killowen-distillery/worm-tub-section.svg` — hand-authored SVG numbered cross-section of a worm tub with copper coil in water; inlined in the stills band. Schematic, not to scale, not the real equipment.
- `public/media/concepts/killowen-distillery/spirits-tasting.jpg` (with `public/media/concepts/killowen-distillery/spirits-tasting-1265.webp` and `public/media/concepts/killowen-distillery/spirits-tasting-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); low-key tasting flight of whiskey, poitín and gin in Glencairn glasses beside unlabelled craft glass bottles on dark charred oak (replaces retired `bottle-row.svg`). Zero labels, logos or real bottles.
- `public/media/concepts/killowen-distillery/stillhouse-casks.jpg` (with `public/media/concepts/killowen-distillery/stillhouse-casks-1265.webp` and `public/media/concepts/killowen-distillery/stillhouse-casks-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); three weathered oak whiskey cask ends in a dark stone stillhouse, pale to dark oak, with zero stencils or text (replaces retired `cask-ends.svg`). Generic casks, not the distillery's own.

### Joseph Walls (`joseph-walls`, Hilltown)

- `public/media/concepts/joseph-walls/merchant-yard.jpg` (with `public/media/concepts/joseph-walls/merchant-yard-1265.webp` and `public/media/concepts/joseph-walls/merchant-yard-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); unbranded kraft, olive-green and yellow farm supply sacks stacked on timber pallets beside a steel sack truck in a rural agricultural store (replaces retired `bag-stack.svg`). Generic stock, zero real brands, not the real store.
- `public/media/concepts/joseph-walls/soil-auger.svg` — hand-authored SVG cross-section of an auger in grass and soil, a sample bag and a W walking pattern; soil band. Schematic, no depths or figures, not a sampling protocol.
- `public/media/concepts/joseph-walls/ear-tags.svg` — hand-authored SVG flag tag, button tag, stick reader and a tagged ear; tag sheet. Generic pictogram, not Shearwell product artwork, no real tag numbers.
- `public/media/concepts/joseph-walls/yard-plan.svg` — hand-authored SVG plan of a merchant's yard (counter, bagged goods, bulk bays, loading lane, lorry, gate); stores band. Generic layout, not to scale, not a survey of Hilltown or Clough.

### The Sheepbridge Family Entertainment Centre (`sheepbridge-newry`, Newry)

- `public/media/concepts/sheepbridge-newry/hero-lanes.jpg` (with `public/media/concepts/sheepbridge-newry/hero-lanes-1265.webp` and `public/media/concepts/sheepbridge-newry/hero-lanes-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); wide twilight view of glow-in-the-dark ten-pin bowling lanes with cyan and magenta reflections and glowing white pins (replaces retired `lane-hero.svg`). Generic lane scene, not the real Sheepbridge hall.
- `public/media/concepts/sheepbridge-newry/card-bowling.jpg` (with `public/media/concepts/sheepbridge-newry/card-bowling-1265.webp` and `public/media/concepts/sheepbridge-newry/card-bowling-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); glossy bowling balls racked beside neon-lit ten-pin lanes (replaces retired `ball-and-pin.svg`).
- `public/media/concepts/sheepbridge-newry/card-lasertag.jpg` (with `public/media/concepts/sheepbridge-newry/card-lasertag-1265.webp` and `public/media/concepts/sheepbridge-newry/card-lasertag-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); dark indoor space-themed laser tag arena with neon cyan and magenta maze walls and laser beams (replaces retired `blaster.svg`). Generic arena, not the real Space Quest hall.
- `public/media/concepts/sheepbridge-newry/card-ar-darts.jpg` (with `public/media/concepts/sheepbridge-newry/card-ar-darts-1265.webp` and `public/media/concepts/sheepbridge-newry/card-ar-darts-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); interactive AR darts booth with illuminated projected target rings around a bristle dartboard in a warm timber lounge (replaces retired obsolete `vr-headset.svg` after live-site check confirmed AR Darts replaced VR).
- `public/media/concepts/sheepbridge-newry/pin-deck.svg` — hand-authored SVG top-view ten-pin rack beside score frames; parties band. Generic motif, not a real scorecard.

### Mayobridge Kennels (`mayobridge-kennels`, Mayobridge)

- `public/media/concepts/mayobridge-kennels/dog-boarding.jpg` (with `public/media/concepts/mayobridge-kennels/dog-boarding-1265.webp` and `public/media/concepts/mayobridge-kennels/dog-boarding-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); golden retriever resting on clean oatmeal fleece bedding inside a sunlit countryside boarding room overlooking green hills (replaces retired `dog-at-rest.svg`). Not a real guest dog or the real premises.
- `public/media/concepts/mayobridge-kennels/cattery-suite.jpg` (with `public/media/concepts/mayobridge-kennels/cattery-suite-1265.webp` and `public/media/concepts/mayobridge-kennels/cattery-suite-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); ginger tabby cat asleep on a cream wool cushion beside a sunlit window in a calm cattery suite (replaces retired `cat-at-rest.svg`). Not a real pet or the real cattery.
- `public/media/concepts/mayobridge-kennels/kennel-plan.svg` — hand-authored SVG overhead sketch of a kennel with bed, bowls, radiator, ball and paw trail; dog boarding card. Invented layout, not to scale, not a plan of the real kennels.
- `public/media/concepts/mayobridge-kennels/stay-kit.svg` — hand-authored SVG lead, bowl and folded bedding pictograms; "Bringing your own" card. Generic objects.

### Curran's Bar & Seafood Steakhouse (`currans-bar`, Chapeltown, Ardglass)

- `public/media/concepts/currans-bar/harbour-coast.jpg` (with `public/media/concepts/currans-bar/harbour-coast-1265.webp` and `public/media/concepts/currans-bar/harbour-coast-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); twilight view of a traditional County Down stone fishing harbour with a dark timber trawler, lobster creels and stone beacon (replaces retired `harbour-quay.svg`). Generic harbour scene, not a photograph of Ardglass harbour.
- `public/media/concepts/currans-bar/seafood-langoustine.jpg` (with `public/media/concepts/currans-bar/seafood-langoustine-1265.webp` and `public/media/concepts/currans-bar/seafood-langoustine-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); candlelit stoneware plate of whole Irish Sea langoustines with herb garlic butter and charred lemon on a dark oak pub table (replaces retired `langoustine.svg`). Generic food visualisation, not a dish as served.
- `public/media/concepts/currans-bar/seafood-mussels.jpg` (with `public/media/concepts/currans-bar/seafood-mussels-1265.webp` and `public/media/concepts/currans-bar/seafood-mussels-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); steaming black-shell mussels in creamy garlic white-wine broth with shredded leeks beside toasted brown wheaten bread on dark oak (replaces retired `mussel-shell.svg`). Generic food visualisation, not a dish as served.
- `public/media/concepts/currans-bar/heritage-porter.jpg` (with `public/media/concepts/currans-bar/heritage-porter-1265.webp` and `public/media/concepts/currans-bar/heritage-porter-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); poured dark stout pint beside an unlabelled vintage dark glass bottle on an antique pub bar counter with hearth glow behind (replaces retired `porter-bottle.svg`). Generic pub snug, not the real bar interior or a real bottle.
- `public/media/concepts/currans-bar/plate-ornament.svg` — hand-authored SVG plate between fork and knife; planner docket, decorative, empty alt.

### Bluebell Lane Glamping (`bluebell-lane-glamping`, Mullaghbawn)

- `public/media/concepts/bluebell-lane-glamping/woodland-hero.jpg` (with `public/media/concepts/bluebell-lane-glamping/woodland-hero-1265.webp` and `public/media/concepts/bluebell-lane-glamping/woodland-hero-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); blue-hour twilight Irish woodland carpeted in wild bluebells with a warmly lit dark-timber glamping pod and dark-green shepherd's hut beneath a misty mountain ridge (replaces retired `woodland-hero.svg`). Generic woodland retreat scene, not the real site or units.
- `public/media/concepts/bluebell-lane-glamping/site-plan.svg` — hand-authored SVG numbered schematic of unit types along a lane; "where you'll sleep" band. A diagram, not to scale and not a map of the site; positions and counts are invented.
- `public/media/concepts/bluebell-lane-glamping/woodturning-craft.jpg` (with `public/media/concepts/bluebell-lane-glamping/woodturning-craft-1265.webp` and `public/media/concepts/bluebell-lane-glamping/woodturning-craft-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); ash wood bowl on a traditional workshop lathe with curls of pale shavings and turning gouges inside a sunlit stone workshop (replaces retired `woodturning-bowl.svg`). Generic craft scene, not the real studio or work.
- `public/media/concepts/bluebell-lane-glamping/willow-weaving.jpg` (with `public/media/concepts/bluebell-lane-glamping/willow-weaving-1265.webp` and `public/media/concepts/bluebell-lane-glamping/willow-weaving-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); half-woven organic willow basket on a rustic timber workbench beside soaked golden willow rods and shears inside a sunlit timber roundhouse (replaces retired `willow-basket.svg`). Generic craft scene, not a real class or product.

### White Blossom Bridal (`white-blossom-bridal`, Warrenpoint)

- `public/media/concepts/white-blossom-bridal/bridal-atelier-hero.jpg` (with `public/media/concepts/white-blossom-bridal/bridal-atelier-hero-1265.webp` and `public/media/concepts/white-blossom-bridal/bridal-atelier-hero-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); contemporary minimalist ivory silk-crepe V-neck bridal gown on a linen dress form inside a softly sunlit warm plaster arch with a blossom sprig in a stoneware vase (replaces retired `arch-gown.svg`). Generic gown silhouette, not a named designer dress or the real boutique interior.
- `public/media/concepts/white-blossom-bridal/bridal-rail.jpg` (with `public/media/concepts/white-blossom-bridal/bridal-rail-1265.webp` and `public/media/concepts/white-blossom-bridal/bridal-rail-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); five minimalist ivory silk, satin and organza bridal gowns spaced along a slim brushed-brass rail in a sunlit plaster atelier (replaces retired `hanger-rail.svg`). Generic gowns, not real stock or named designers.
- `public/media/concepts/white-blossom-bridal/blossom-sprig.svg` — hand-authored SVG small blossom sprig; decorative, empty alt. Not the business's logo.
- `public/media/concepts/white-blossom-bridal/ring-ribbon.svg` — hand-authored SVG two rings and a ribbon bow; decorative, empty alt.

### Nicola Campbell School of Ballet (`nicola-campbell-school-of-ballet`, Downpatrick)

- `public/media/concepts/nicola-campbell-school-of-ballet/ballet-shoes.svg` — hand-authored SVG pair of rose satin pointe shoes hanging by their ribbons; hero week plate. Generic shoes, not the school's or any pupil's.
- `public/media/concepts/nicola-campbell-school-of-ballet/studio-barre.jpg` (with `public/media/concepts/nicola-campbell-school-of-ballet/studio-barre-1265.webp` and `public/media/concepts/nicola-campbell-school-of-ballet/studio-barre-640.webp`) — AI-generated editorial visualisation (`gemini-nano-banana-3`, 11 Dec 2026); sunlit traditional dance studio with polished oak floor, double wooden ballet barre and tall mirrors, empty with no people (replaces retired `barre-and-mirror.svg`). Generic studio, not Downpatrick Primary School or Edengrove Church Hall.
- `public/media/concepts/nicola-campbell-school-of-ballet/five-positions.svg` — hand-authored SVG five pairs of footprints from above, first to fifth position; classes band. Schematic, not to scale, not a teaching reference.
- `public/media/concepts/nicola-campbell-school-of-ballet/rosette.svg` — hand-authored SVG small rosette ornament; decorative, empty alt. Not a real award or exam result.

### Mark Skip Hire (`mark-skip-hire`, Kilkeel)

- `public/media/concepts/mark-skip-hire/size-lineup.svg` — hand-authored SVG side-elevation line-up of skip bag, 4-, 6-, 8- and 12-yard skips and a van on one baseline with an adult figure (updated 11 Dec 2026 to include the live-verified 8-yard Builders Skip); hero, mobile rows and matcher result. Sizes in proportion by capacity, not measured drawings; van and figure are generic.
- `public/media/concepts/mark-skip-hire/not-accepted.svg` — hand-authored SVG nine struck-through pictograms (fridge, asbestos sheet, tyre, paint tin, liquid, oil drum, gas canister, fluorescent tube, medical cross); "what can't go in" band. Generic symbols, not official hazard signage.
- `public/media/concepts/mark-skip-hire/level-load.svg` — hand-authored SVG two skips, one level with the rim, one heaped; level-load panel. Schematic, not to scale.
- `public/media/concepts/mark-skip-hire/skip-lorry.svg` — hand-authored SVG skip lorry in side view with raised lifting arms; services band. Generic vehicle, not one of the firm's own, no livery.
- `public/media/concepts/mark-skip-hire/yard-route.svg` — hand-authored SVG three numbered steps: full skip, covered tipping shed, row of bays; yard band. Generic transfer-station route, not a plan of the real yard.

## Wave 15 — Belfast Live-Verified Concept Wave (11–12 December 2026)

Wave 15 originally shipped on 11 December 2026 with hand-authored SVG illustrations across all ten Belfast-area concepts. During the live fact-check and visual craft review on **12 December 2026**, 33 weak clip-art SVG placeholders across all ten concepts were retired and replaced with 33 AI-generated editorial visualisations (`image-generator` / Gemini image generation, each shipping `.jpg` + `-1265.webp` + `-640.webp` responsive derivatives with EXIF stripped). Clean architectural floor plans, dance/calendar schematics, geometric ArtsEkta textile bands, decorative dividers and interactive street maps remain intact as hand-authored SVGs. Every concept visibly discloses its AI-generated visualisations and schematic illustrations in both the `ConceptLayout` `bannerNote` and on-page "Visualisation: …" / "Illustration: …" captions; no organisation's real logo, trademark, or identifiable person is reproduced.

### Oh Yeah Music Centre (`oh-yeah-music-centre`, Belfast)

- `public/media/concepts/oh-yeah-music-centre/venue-stage-hero.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of a red-brick warehouse live music stage lit by chartreuse and warm tungsten overhead beams; hero plate. Generic scene, not the real venue, stage or equipment.
- `public/media/concepts/oh-yeah-music-centre/rehearsal-studio.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of a compact brick band rehearsal room with drum kit, guitar amp stacks, orange bass combo and microphones; rooms band. Generic, not the Strummerville rooms.
- `public/media/concepts/oh-yeah-music-centre/layout-standing.svg` — hand-authored SVG plan of an open floor with dots for standing people; venue layouts band. Schematic, not to scale, not a survey of the room.
- `public/media/concepts/oh-yeah-music-centre/layout-theatre.svg` — hand-authored SVG plan of theatre rows with a centre aisle; venue layouts band. Schematic, not to scale, not the real seat count or arrangement.
- `public/media/concepts/oh-yeah-music-centre/layout-cabaret.svg` — hand-authored SVG plan of round tables with chairs; venue layouts band. Schematic, not to scale, not the real furniture.
- `public/media/concepts/oh-yeah-music-centre/layout-poseur.svg` — hand-authored SVG plan of high tables with standing figures; venue layouts band. Schematic, not to scale, implies no capacity.
- `public/media/concepts/oh-yeah-music-centre/gordon-street.svg` — hand-authored SVG schematic of Gordon Street meeting Hill Street with the centre marked; find-us band. Not to scale; side of street and position approximate, not surveyed.

### The Black Box (`black-box-belfast`, Belfast)

- `public/media/concepts/black-box-belfast/main-stage-hero.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of a dark Victorian warehouse cabaret stage under one warm amber spotlight with candlelit tables; hero plate. Generic scene, not the real Black Box room or rig.
- `public/media/concepts/black-box-belfast/green-room-bar.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of an intimate dark-teal arts-venue bar room with brass pendant lamps, timber counter and framed abstract artworks; rooms band. Generic, not the real Green Room or any exhibited artwork.
- `public/media/concepts/black-box-belfast/layout-standing.svg` — hand-authored SVG plan of an open standing floor before a stage, with bar and doors; planner. Schematic, not to scale, not the venue's floor plan.
- `public/media/concepts/black-box-belfast/layout-theatre.svg` — hand-authored SVG plan of theatre rows with a centre aisle; planner. Schematic, not to scale, no real seat count.
- `public/media/concepts/black-box-belfast/layout-cabaret.svg` — hand-authored SVG plan of round tables of four; rooms band and planner. Schematic, not to scale, no real table count.

### Young at Art (`young-at-art`, Belfast)

- `public/media/concepts/young-at-art/paper-stage-hero.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of a handmade layered cut-paper children's theatre stage diorama on warm cotton paper; hero plate. Generic craft diorama, not a real venue, production or set.
- `public/media/concepts/young-at-art/baby-rave-craft.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of a handmade cut-paper mirror ball casting pastel paper light ribbons with paper musical notes; Baby Rave card. Generic motif, not the real event or DJ.
- `public/media/concepts/young-at-art/collective-art-table.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of an overhead children's craft table with hand-torn paper speech bubbles, paintbrushes and gouache; YAA Collective card. Generic still-life, not real participants or work.
- `public/media/concepts/young-at-art/resilient-bloom-craft.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of a layered cut-paper flower rising from a paper pot beneath a golden paper sun; Resilient Child card. Symbolic craft relief, not real school output.
- `public/media/concepts/young-at-art/teacher-pack-craft.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of an open blank linen sketchbook with cut-paper geometric shapes and wooden pencils; teachers card. Generic still-life, not a real Young at Art resource pack.
- `public/media/concepts/young-at-art/mark.svg` — hand-authored SVG overlapping torn blue square, red circle and yellow triangle; header mark (decorative). Original abstract mark, not Young at Art's logo.

### Belfast International Arts Festival (`belfast-international-arts-festival`, Belfast)

- `public/media/concepts/belfast-international-arts-festival/ghost-light-stage.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of an empty historic proscenium stage with charcoal velvet curtains, wooden chair and glowing crimson-amber ghost light; hero plate. Generic theatre, not a real Belfast venue.
- `public/media/concepts/belfast-international-arts-festival/gallery-exhibition.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of a contemporary museum gallery room salon-hung with framed works centred on a crimson abstract canvas; "Still on" band. Generic gallery, not the Ulster Museum or any RUA artwork.
- `public/media/concepts/belfast-international-arts-festival/belfast-cultural-dusk.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of an imagined Victorian red-brick and Portland-stone cultural quarter at dusk with one crimson-lit theatre doorway; 2026 review band. Imagined architectural streetscape, not real Belfast buildings.
- `public/media/concepts/belfast-international-arts-festival/festival-programme-desk.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of a crimson woven lanyard with blank ivory pass beside a folded monochrome booklet and black pencil; history band. Generic objects, no real festival branding.

### Belfast TradFest (`belfast-tradfest`, Belfast)

- `public/media/concepts/belfast-tradfest/session-table-hero.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of a warm brass-lamplit oak session table against forest-green panelling with fiddle, wooden flute, tin whistle, bodhrán, tea mug and open tune book; full-bleed hero. Generic scene, not a real venue or the festival's instruments.
- `public/media/concepts/belfast-tradfest/open-tune-book.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of an open cream-paper music manuscript book with abstract handwritten staves, brass pencil and tin whistle on forest-green cloth; class-finder header. Generic, decorative notation only.
- `public/media/concepts/belfast-tradfest/irish-harp-detail.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of a hand-carved mahogany Irish lever harp in warm amber side-light against forest-green plaster; festival band. Generic instrument study.
- `public/media/concepts/belfast-tradfest/set-figure.svg` — hand-authored SVG diagram of four couples facing in on a square with dotted arrows for one couple crossing and returning; festival band. Schematic, not a specific set or figure as taught.

### Open House Festival (`open-house-festival`, Bangor)

- `public/media/concepts/open-house-festival/seafront-dusk-hero.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of a coastal harbour and marina at golden-violet dusk beneath glowing festoon lights and bunting; full-bleed hero. Generic coastal twilight scene, not a photograph of Bangor.
- `public/media/concepts/open-house-festival/court-room-stage.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of a refurbished Victorian heritage hall with arched windows, chequered tiled floor and warm-lit low timber stage; Court House band. Generic interior, not the real Court Room.
- `public/media/concepts/open-house-festival/bar-pint-tickets.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of an amber craft beer glass, blank vintage ticket stubs and a stage microphone on a dark-oak bar; venue guide tab 1. Generic still-life, not the Open Arms Theatre Bar.
- `public/media/concepts/open-house-festival/walled-garden-canopy.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of an ivory stretch-tent canopy over wooden folding chairs inside a red-brick walled garden; venue guide tab 2. Generic, not the real Bangor Castle Walled Garden set-up.
- `public/media/concepts/open-house-festival/park-bandstand-picnic.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of a Victorian park bandstand surrounded by trees with picnic blankets, hamper and canvas chairs; venue guide tab 3. Generic, not Ward Park's bandstand.
- `public/media/concepts/open-house-festival/seaside-vintage-car.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of a classic 1960s cream-and-coral saloon car parked along a seaside promenade beside a striped coastal kiosk and bunting; venue guide tab 4. Generic, not a real Seaside Revival entrant.
- `public/media/concepts/open-house-festival/volunteer-pass-kit.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of a coral volunteer lanyard with blank cream pass, colourful woven wristbands and brass pen on navy linen; volunteer band. Generic objects, no real charity logo.
- `public/media/concepts/open-house-festival/bunting-strip.svg` — hand-authored SVG decorative bunting divider (CSS background, no meaning).
- The Court House street plan is an inline SVG in `Page.astro`: a schematic labelled "not to scale" (Quay Street, McKee Clock, Main Street, marina), not a survey.

### University of Atypical (`university-of-atypical`, Belfast)

- `public/media/concepts/university-of-atypical/atypical-gallery-space.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of a bright single-level contemporary art gallery with frameless glass entry door, level oak floor, wooden bench and colourful artworks; gallery band. Generic space, not the real Atypical Gallery or its exhibitions.
- `public/media/concepts/university-of-atypical/bounce-accessible-stage.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of a contemporary theatre performance in cobalt and gold lighting with a stage-right sign-language interpreter and overhead captioning bar; Bounce band. Generic stage scene, not a real Bounce performance or real performers.
- `public/media/concepts/university-of-atypical/ledger-studio-space.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of a bright step-free contemporary workshop studio with modular tables, ergonomic chairs, acoustic panels and presentation screen; Ledger Studio block. Generic room, not a likeness of the Ledger Studio.

### Imagine! Belfast (`imagine-belfast`, Belfast)

- `public/media/concepts/imagine-belfast/festival-year.svg` — hand-authored SVG ring of twelve months with an arc for the autumn call, a December decisions marker and an April festival-week block, with ?! in the centre; "How it works" section. Schematic, not to scale, not an official timetable.
- `public/media/concepts/imagine-belfast/public-debate-editorial.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated Swiss-editorial monochrome visualisation of two broadcast table microphones facing each other across a timber table, one with a vermilion-red windscreen; get-involved section. Generic editorial visual, not festival branding.
- `public/media/concepts/imagine-belfast/ideas-hall-room.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated monochrome-plus-vermilion architectural visualisation of a sunlit civic lecture hall set with rows of chairs, timber lectern and projection screen; visitor section. Generic room, not a real venue.

### Cathedral Quarter Arts Festival (`cathedral-quarter-arts-festival`, Belfast)

- `public/media/concepts/cathedral-quarter-arts-festival/cobbled-lane-hero.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of a blue-hour twilight cobbled red-brick alleyway under warm festoon bulb strings with glowing windows and vermilion doors; hero plate. Generic lane, not a photograph of Commercial Court or any real street.
- `public/media/concepts/cathedral-quarter-arts-festival/out-to-lunch-table.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of a warm winter bistro table with steaming soup, crusty Irish wheaten bread, vintage ticket stubs and a soft-focus stage microphone; Out to Lunch card. Generic still-life, not the festival's real catering or tickets.
- `public/media/concepts/cathedral-quarter-arts-festival/letterpress-wood-type.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated macro studio visualisation of antique carved maple letterpress wood-type blocks locked in a cast-iron chase beside a crimson-inked brayer roller on proof paper; CQAF card. Generic printing scene, not real festival posters.
- `public/media/concepts/cathedral-quarter-arts-festival/quarter-map.svg` — hand-authored SVG schematic of the Cathedral Quarter streets with St Anne's Cathedral, Writer's Square, St Anne's Square, Custom House Square and the Lagan; "Walk the quarter" tool. Approximate and labelled NOT TO SCALE, not a survey; venue pins are HTML over the drawing.

### ArtsEkta (`artsekta`, Belfast)

- `public/media/concepts/artsekta/band-kolam.svg` — hand-authored SVG indigo strip of four-lobed loops drawn around a grid of dots (rangoli/kolam-inspired); hero band, builder brief strip, card swatches. Original geometric pattern, not copied from any real rangoli or artwork.
- `public/media/concepts/artsekta/band-chevron.svg` — hand-authored SVG vermilion strip of layered cream, gold and plum zigzags; hero band and footer strip. Generic textile-style zigzag, not a reproduction of any real cloth.
- `public/media/concepts/artsekta/band-rosette.svg` — hand-authored SVG teal strip of eight-petal rosettes; hero band and card swatch. Generic block-print-style motif, not a real print block or design.
- `public/media/concepts/artsekta/band-lattice.svg` — hand-authored SVG green interlocking diamond lattice; hero band and card swatch. Generic geometry, not a real screen or textile.
- `public/media/concepts/artsekta/band-scallop.svg` — hand-authored SVG magenta strip of scalloped arches; hero band and card swatch. Generic pattern.
- `public/media/concepts/artsekta/band-stars.svg` — hand-authored SVG marigold strip of eight-point stars; hero band and card swatch. Generic geometric tile, not a real tilework design.
- `public/media/concepts/artsekta/rangoli-craft-plate.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of a multicoloured dry-pigment and marigold-petal rangoli mandala on dark charcoal slate beside two brass pigment bowls; folk-arts band. Generic studio composition, not a participant's work.
- `public/media/concepts/artsekta/world-percussion-plate.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of a carved wooden dhol barrel drum with sticks, hammered bronze gong on a stand and brass cymbals on indigo cloth; Mela band. Generic instruments, not ArtsEkta's or any performer's equipment.
- `public/media/concepts/artsekta/mela-garland.svg` — hand-authored SVG string of triangular and square bunting flags; decorative (empty alt), top of the Mela band. Generic bunting, not festival dressing or branding.
- `public/media/concepts/artsekta/fountain-street-map.svg` — hand-authored SVG schematic plan of Fountain Street, Castle Street, Castle Place, Wellington Place, Donegall Place and City Hall with Olive Tree House marked; captioned "not to scale". Not surveyed, not to scale, not a likeness of the building.

## Wave 16 (NMDDC — 12 December 2026)

All 20 editorial visualisations below were generated on 12 December 2026 via `gemini-nano-banana-3` with EXIF metadata stripped and responsive WebP derivatives (`-1265.webp`, `-640.webp`) saved alongside `.jpg` fallbacks. Every concept visibly discloses these visualisations in its `ConceptLayout` `bannerNote` and figure captions, and pairs them with verified `api.postcodes.io` coordinates on `LocalAreaMap`.

### The Bookshelf (`the-bookshelf-newry`, Newry)

- `public/media/concepts/the-bookshelf-newry/reading-table-hero.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of painted forest-green bookshelves and a sunlit oak display table inside an independent bookshop; hero plate. Generic scene, not a photograph of 2 Monaghan Street.
- `public/media/concepts/the-bookshelf-newry/book-parcel-counter.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated studio visualisation of a kraft-paper wrapped hardback tied with crimson twine beside a brass paper knife; shelves section. Generic scene, no shop branding.

### McGreevy's Butchers, Deli & Bakery (`mcgreevys-butchers`, Downpatrick)

- `public/media/concepts/mcgreevys-butchers/butcher-bakery-counter-hero.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of an oak butcher's block with dry-aged beef, rosemary, Irish wheaten bread, and flaky sausage rolls; hero plate. Generic counter scene, not photography of Ballymote Centre.
- `public/media/concepts/mcgreevys-butchers/morning-cafe-plate.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of fresh buttermilk scones with butter and jam beside coffee and a steak ciabatta; counters section. Generic food scene.

### Dufferin Coaching Inn & Hall (`dufferin-coaching-inn`, Killyleagh)

- `public/media/concepts/dufferin-coaching-inn/coaching-hall-dusk-hero.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated dusk architectural visualisation of a refurbished 1803 Georgian stone banqueting hall with ironwork, carriage lamps, and candlelit tables; hero plate. Generic interior scene, not a photograph of Dufferin Hall.
- `public/media/concepts/dufferin-coaching-inn/georgian-bedroom-suite.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated interior visualisation of a bright Georgian guesthouse bedroom with Irish linen and shuttered sash window; inn section. Generic bedroom scene.

### Castlewellan Opticians (`castlewellan-opticians`, Castlewellan)

- `public/media/concepts/castlewellan-opticians/optical-atelier-hero.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated architectural visualisation of tortoiseshell, titanium, and cobalt spectacle frames along ash-wood and limestone shelves; hero plate. Generic dispensary scene, no brand marks.
- `public/media/concepts/castlewellan-opticians/colorimeter-lens-craft.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated macro studio visualisation of optical trial lenses and pastel-tinted glass discs beside a tortoiseshell frame; specialist clinics section. Generic optical study.

### Dock Street Vets (`dock-street-vets`, Warrenpoint)

- `public/media/concepts/dock-street-vets/coastal-vet-practice-hero.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of a calm golden retriever seated on a pale oak bench inside a sunlit sea-glass teal veterinary room; hero plate. Generic clinic scene.
- `public/media/concepts/dock-street-vets/tabby-cat-checkup.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of a relaxed ginger-and-white tabby cat on a fleece blanket in a bright consultation room; clinical care section. Generic patient scene.

### Cloughmor Extreme (`cloughmor-extreme`, Rostrevor)

- `public/media/concepts/cloughmor-extreme/mourne-coasteering-hero.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated outdoor editorial visualisation of wetsuit-clad adventurers traversing granite sea cliffs above Carlingford Lough in late sunlight; hero plate. Generic coastal scene.
- `public/media/concepts/cloughmor-extreme/climbing-ropes-granite.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated equipment still-life of coiled climbing rope, carabiners, helmet, and archery bow on Mourne granite and heather; schools section. Generic kit scene, no brand marks.

### Sea Source Seafood Shop (`sea-source-kilkeel`, Kilkeel)

- `public/media/concepts/sea-source-kilkeel/harbour-ice-counter-hero.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of wild-caught Irish Sea langoustines, brown crab, mackerel, and whitefish fillets on crushed ice; hero plate. Generic counter scene.
- `public/media/concepts/sea-source-kilkeel/kilkeel-harbour-trawlers.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated coastal landscape visualisation of traditional Irish fishing trawlers moored in a granite harbour beneath misty mountains; provenance section. Generic harbour scene, no real vessel names.

### Plus2Print (`plus2print-downpatrick`, Downpatrick)

- `public/media/concepts/plus2print-downpatrick/printshop-embroidery-hero.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated studio visualisation of stacked matte paper stocks, colour swatch fans, embroidery thread spools, and a navy workwear polo on a birch worktable; hero plate. Generic workshop scene.
- `public/media/concepts/plus2print-downpatrick/stitch-thread-detail.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated macro craft visualisation of commercial multi-needle embroidery heads stitching satin thread onto dark canvas workwear; workshop section. Generic stitching scene.

### Ballynahinch Building Supplies (`ballynahinch-building-supplies`, Ballynahinch)

- `public/media/concepts/ballynahinch-building-supplies/timber-yard-elevation-hero.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated architectural visualisation of stacked structural softwood joists, battens, and sheet stock under a galvanized steel roof overhang; hero plate. Generic yard scene.
- `public/media/concepts/ballynahinch-building-supplies/roofing-masonry-materials.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated materials still-life of blue-grey roofing slates, planed pine, primed MDF moulding, sandstone paving, and brass hinges; timber section. Generic trade materials study.

### Warrenpoint Golf Club (`warrenpoint-golf-club`, Warrenpoint)

- `public/media/concepts/warrenpoint-golf-club/parkland-fairway-horizon-hero.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated golden-hour landscape visualisation of a tree-lined parkland golf fairway with mountains and sea lough beyond; hero plate. Generic parkland scene, not a real hole photograph.
- `public/media/concepts/warrenpoint-golf-club/clubhouse-terrace-still.jpg` (+ `-1265.webp`, `-640.webp`) — AI-generated editorial visualisation of a leather golf bag with irons beside an oak terrace bench and morning coffee overlooking mature trees; clubhouse section. Generic club terrace scene.

## NMDDC Wave 17 · 13 December 2026

Original OpenAI image generations for these independent studies. The ten scenes were composed on three sheets, split at their boundaries, then encoded as responsive WebP with JPEG fallbacks. Each concept carries a visible AI image notice in the banner and by the image. No business-supplied photographs, logos or endorsements. These are illustrative scenes only, never evidence of premises, products, work undertaken, geography, packaging or a particular view. Replace with approved photography before any client use. Share cards and wall tiles are browser captures of the same designs.

- Lick Gelato — A pink gelato cone against a bright blue sky. `public/media/concepts/lick-gelato/hero.jpg`, `public/media/concepts/lick-gelato/hero-620.webp`, `public/media/concepts/lick-gelato/hero-310.webp`, `public/media/og/lick-gelato.jpg`, `public/media/portfolio/lick-gelato.webp`.
- Mourne Dew Distillery — Amber glass, ripe blackberries and rosemary. `public/media/concepts/mourne-dew-distillery/hero.jpg`, `public/media/concepts/mourne-dew-distillery/hero-620.webp`, `public/media/concepts/mourne-dew-distillery/hero-310.webp`, `public/media/og/mourne-dew-distillery.jpg`, `public/media/portfolio/mourne-dew-distillery.webp`.
- Hillen Architects — A timber study model of a pitched roof house. `public/media/concepts/hillen-architects/hero.jpg`, `public/media/concepts/hillen-architects/hero-620.webp`, `public/media/concepts/hillen-architects/hero-310.webp`, `public/media/og/hillen-architects.jpg`, `public/media/portfolio/hillen-architects.webp`.
- The Gadget Xchange — Cobalt, black and silver phone edges in close-up. `public/media/concepts/the-gadget-xchange/hero.jpg`, `public/media/concepts/the-gadget-xchange/hero-620.webp`, `public/media/concepts/the-gadget-xchange/hero-310.webp`, `public/media/og/the-gadget-xchange.jpg`, `public/media/portfolio/the-gadget-xchange.webp`.
- Newcastle Community Cinema — Projector light over rows of red velvet seats. `public/media/concepts/newcastle-community-cinema/hero.jpg`, `public/media/concepts/newcastle-community-cinema/hero-620.webp`, `public/media/concepts/newcastle-community-cinema/hero-310.webp`, `public/media/og/newcastle-community-cinema.jpg`, `public/media/portfolio/newcastle-community-cinema.webp`.
- Mourne Fishbox — Salmon and white fish with lemon and fresh dill. `public/media/concepts/mourne-fishbox/hero.jpg`, `public/media/concepts/mourne-fishbox/hero-620.webp`, `public/media/concepts/mourne-fishbox/hero-310.webp`, `public/media/og/mourne-fishbox.jpg`, `public/media/portfolio/mourne-fishbox.webp`.
- Newry City AFC — A blue and white corner flag under floodlights. `public/media/concepts/newry-city-afc/hero.jpg`, `public/media/concepts/newry-city-afc/hero-620.webp`, `public/media/concepts/newry-city-afc/hero-310.webp`, `public/media/og/newry-city-afc.jpg`, `public/media/portfolio/newry-city-afc.webp`.
- South Down Signs — Bold raised orange letters on a graphite fascia. `public/media/concepts/south-down-signs/hero.jpg`, `public/media/concepts/south-down-signs/hero-620.webp`, `public/media/concepts/south-down-signs/hero-310.webp`, `public/media/og/south-down-signs.jpg`, `public/media/portfolio/south-down-signs.webp`.
- Royal County Down Golf Club (elevated 13 Dec 2026 — standalone editorial generations, 1600×900 & 1600×1200) — Windswept Mourne coastal links dunes overlooking Dundrum Bay, plus heather and revetted pot-bunker links detail. Visible AI-generated illustration disclosures in banner, captions, and `alt` text. `public/media/concepts/royal-county-down-golf-club/links-dunes-hero.jpg`, `public/media/concepts/royal-county-down-golf-club/links-dunes-hero-1265.webp`, `public/media/concepts/royal-county-down-golf-club/links-dunes-hero-640.webp`, `public/media/concepts/royal-county-down-golf-club/pot-bunker-heather.jpg`, `public/media/concepts/royal-county-down-golf-club/pot-bunker-heather-1265.webp`, `public/media/concepts/royal-county-down-golf-club/pot-bunker-heather-640.webp`, `public/media/og/royal-county-down-golf-club.jpg`, `public/media/portfolio/royal-county-down-golf-club.webp`.
- Killeavy Castle Estate (elevated 13 Dec 2026 — standalone editorial generations, 1600×900 & 1600×1200) — Restored 19th-century grey-granite castle at twilight on Slieve Gullion, walled-garden afternoon tea lounge, and hydrotherapy thermal spa terrace. Visible AI-generated illustration disclosures in banner, captions, and `alt` text. `public/media/concepts/killeavy-castle-estate/castle-twilight-hero.jpg`, `public/media/concepts/killeavy-castle-estate/castle-twilight-hero-1265.webp`, `public/media/concepts/killeavy-castle-estate/castle-twilight-hero-640.webp`, `public/media/concepts/killeavy-castle-estate/walled-garden-dining.jpg`, `public/media/concepts/killeavy-castle-estate/walled-garden-dining-1265.webp`, `public/media/concepts/killeavy-castle-estate/walled-garden-dining-640.webp`, `public/media/concepts/killeavy-castle-estate/thermal-spa-terrace.jpg`, `public/media/concepts/killeavy-castle-estate/thermal-spa-terrace-1265.webp`, `public/media/concepts/killeavy-castle-estate/thermal-spa-terrace-640.webp`, `public/media/og/killeavy-castle-estate.jpg`, `public/media/portfolio/killeavy-castle-estate.webp`.

## NMDDC Wave 18 · 13 December 2026

Original OpenAI image generations for these independent studies. The ten scenes were composed on three sheets, split at their boundaries, then encoded as responsive WebP with JPEG fallbacks. Each concept carries a visible AI image notice in the banner and by the image. No business-supplied photographs, logos or endorsements. These are illustrative scenes only, never evidence of premises, products, work undertaken, geography, packaging or a particular view. Replace with approved photography before any client use. Share cards and wall tiles are browser captures of the same designs.

- Two Guys Coffee Roasters — Latte in a blue cup surrounded by scattered coffee beans. `public/media/concepts/two-guys-coffee/hero.jpg`, `public/media/concepts/two-guys-coffee/hero-620.webp`, `public/media/concepts/two-guys-coffee/hero-310.webp`, `public/media/og/two-guys-coffee.jpg`, `public/media/portfolio/two-guys-coffee.webp`.
- Muddy Hands Pottery — Two flower earrings painted in blue on peach linen. `public/media/concepts/muddy-hands-pottery/hero.jpg`, `public/media/concepts/muddy-hands-pottery/hero-620.webp`, `public/media/concepts/muddy-hands-pottery/hero-310.webp`, `public/media/og/muddy-hands-pottery.jpg`, `public/media/portfolio/muddy-hands-pottery.webp`.
- Granite Podcast Studio — Black microphone lit in violet against acoustic slats. `public/media/concepts/granite-podcast-studio/hero.jpg`, `public/media/concepts/granite-podcast-studio/hero-620.webp`, `public/media/concepts/granite-podcast-studio/hero-310.webp`, `public/media/og/granite-podcast-studio.jpg`, `public/media/portfolio/granite-podcast-studio.webp`.
- Down Tents — Tables laid beneath a marquee canopy with festoon lights. `public/media/concepts/down-tents/hero.jpg`, `public/media/concepts/down-tents/hero-620.webp`, `public/media/concepts/down-tents/hero-310.webp`, `public/media/og/down-tents.jpg`, `public/media/portfolio/down-tents.webp`.
- Slievenaman Goat Trail and Petting Farm — Curious young goat leaning towards the camera in a meadow. `public/media/concepts/slievenaman-goat-trail/hero.jpg`, `public/media/concepts/slievenaman-goat-trail/hero-620.webp`, `public/media/concepts/slievenaman-goat-trail/hero-310.webp`, `public/media/og/slievenaman-goat-trail.jpg`, `public/media/portfolio/slievenaman-goat-trail.webp`.
- Castlescreen Farm — Black cow standing in long grass above rolling fields. `public/media/concepts/castlescreen-farm/hero.jpg`, `public/media/concepts/castlescreen-farm/hero-620.webp`, `public/media/concepts/castlescreen-farm/hero-310.webp`, `public/media/og/castlescreen-farm.jpg`, `public/media/portfolio/castlescreen-farm.webp`.
- Oakwood Glamping — Steam rising from a hot tub at dusk with mountains beyond. `public/media/concepts/oakwood-glamping/hero.jpg`, `public/media/concepts/oakwood-glamping/hero-620.webp`, `public/media/concepts/oakwood-glamping/hero-310.webp`, `public/media/og/oakwood-glamping.jpg`, `public/media/portfolio/oakwood-glamping.webp`.
- Old Court Strangford Lough — A bridal bouquet with blush ribbon by the water. `public/media/concepts/old-court-strangford/hero.jpg`, `public/media/concepts/old-court-strangford/hero-620.webp`, `public/media/concepts/old-court-strangford/hero-310.webp`, `public/media/og/old-court-strangford.jpg`, `public/media/portfolio/old-court-strangford.webp`.
- Strangford Sailing Club — Two dinghies with white sails on blue water near a green shore. `public/media/concepts/strangford-sailing-club/hero.jpg`, `public/media/concepts/strangford-sailing-club/hero-1246.webp`, `public/media/concepts/strangford-sailing-club/hero-623.webp`, `public/media/og/strangford-sailing-club.jpg`, `public/media/portfolio/strangford-sailing-club.webp`.
- SeaHorse Polo & Beach Rides — Two riders on horseback along wet sand in the evening light. `public/media/concepts/seahorse-polo/hero.jpg`, `public/media/concepts/seahorse-polo/hero-1246.webp`, `public/media/concepts/seahorse-polo/hero-623.webp`, `public/media/og/seahorse-polo.jpg`, `public/media/portfolio/seahorse-polo.webp`.

## NMDDC Wave 19 · 13 December 2026

Original standalone high-resolution editorial image generations (`1600×900` 16:9 heroes and `1600×1200` 4:3 supporting plates — two distinct scenes per concept, zero sliced contact sheets), encoded as progressive JPEG plus responsive `1265w` and `640w` WebP derivatives. Each concept carries triple AI-generated image disclosure in the banner, visible figure captions, and `alt` attributes. No business-supplied photographs, logos or endorsements; illustrative scenes only — replace with approved photography before any client use. Share cards and wall tiles are browser captures of the same designs.

- Finegan & Son — Sunlit corner specialty coffee house and natural wine shelf; ceramic V60 pour-over and sourdough breakfast plate. `public/media/concepts/finegan-and-son/kildare-corner-cafe.jpg`, `kildare-corner-cafe-1265.webp`, `kildare-corner-cafe-640.webp`, `roaster-pantry-table.jpg`, `roaster-pantry-table-1265.webp`, `roaster-pantry-table-640.webp`, `public/media/og/finegan-and-son.jpg`, `public/media/portfolio/finegan-and-son.webp`.
- Olive Bizarre — Seaside café window overlooking Dundrum Bay and the Mournes with afternoon tea stand; candlelit coastal wine dinner table at dusk. `public/media/concepts/olive-bizarre/promenade-sea-cafe.jpg`, `promenade-sea-cafe-1265.webp`, `promenade-sea-cafe-640.webp`, `wine-dinner-table.jpg`, `wine-dinner-table-1265.webp`, `wine-dinner-table-640.webp`, `public/media/og/olive-bizarre.jpg`, `public/media/portfolio/olive-bizarre.webp`.
- KWM Wines & Spirits — Dark-oak independent wine and spirits cellar; crystal Glencairn Irish whiskey tasting flight on Mourne granite. `public/media/concepts/kwm-wines/greencastle-cellar.jpg`, `greencastle-cellar-1265.webp`, `greencastle-cellar-640.webp`, `whiskey-tasting-flight.jpg`, `whiskey-tasting-flight-1265.webp`, `whiskey-tasting-flight-640.webp`, `public/media/og/kwm-wines.jpg`, `public/media/portfolio/kwm-wines.webp`.
- Blue Beans Craft Shop — Sunlit Irish craft gallery with stoneware pottery, jewellery trays and wool scarves; artisan kraft-paper gift wrapping bench. `public/media/concepts/blue-beans-craft/castlewellan-gallery.jpg`, `castlewellan-gallery-1265.webp`, `castlewellan-gallery-640.webp`, `maker-wrapping-bench.jpg`, `maker-wrapping-bench-1265.webp`, `maker-wrapping-bench-640.webp`, `public/media/og/blue-beans-craft.jpg`, `public/media/portfolio/blue-beans-craft.webp`.
- Deacci Custom Pickups — Boutique guitar pickup winding bench under brass task lamp; macro copper-wire pickup coil and brass baseplate. `public/media/concepts/deacci-pickups/winding-bench-hero.jpg`, `winding-bench-hero-1265.webp`, `winding-bench-hero-640.webp`, `fibonacci-coil-macro.jpg`, `fibonacci-coil-macro-1265.webp`, `fibonacci-coil-macro-640.webp`, `public/media/og/deacci-pickups.jpg`, `public/media/portfolio/deacci-pickups.webp`.
- Laurelbank Farm — 7-acre organic market garden beds and timber polytunnel in County Down drumlins; wooden harvest crate of fresh beetroot, carrots and peas. `public/media/concepts/laurelbank-farm/saintfield-smallholding.jpg`, `saintfield-smallholding-1265.webp`, `saintfield-smallholding-640.webp`, `harvest-veg-crate.jpg`, `harvest-veg-crate-1265.webp`, `harvest-veg-crate-640.webp`, `public/media/og/laurelbank-farm.jpg`, `public/media/portfolio/laurelbank-farm.webp`.
- Crossgar Golf Club — Tree-lined parkland golf fairway in County Down drumlins; classic stand bag beside putting green and stone clubhouse terrace. `public/media/concepts/crossgar-golf-club/derryboye-fairway.jpg`, `derryboye-fairway-1265.webp`, `derryboye-fairway-640.webp`, `clubhouse-terrace.jpg`, `clubhouse-terrace-1265.webp`, `clubhouse-terrace-640.webp`, `public/media/og/crossgar-golf-club.jpg`, `public/media/portfolio/crossgar-golf-club.webp`.
- Windsor Holiday Park — Five-star touring pitches and timber pods beneath Slieve Donard; cedar caravan deck looking over gorse toward the Mournes. `public/media/concepts/windsor-holiday-park/donard-touring-park.jpg`, `donard-touring-park-1265.webp`, `donard-touring-park-640.webp`, `caravan-deck-mournes.jpg`, `caravan-deck-mournes-1265.webp`, `caravan-deck-mournes-640.webp`, `public/media/og/windsor-holiday-park.jpg`, `public/media/portfolio/windsor-holiday-park.webp`.
- Down Community Arts — Arched-window community arts workshop tables with lino blocks and printed textiles; overhead linocut blocks and cobalt/vermilion brayers. `public/media/concepts/down-community-arts/down-arts-workshop.jpg`, `down-arts-workshop-1265.webp`, `down-arts-workshop-640.webp`, `linocut-print-table.jpg`, `linocut-print-table-1265.webp`, `linocut-print-table-640.webp`, `public/media/og/down-community-arts.jpg`, `public/media/portfolio/down-community-arts.webp`.
- Mountain Ways Ireland — Dry-stone famine wall climbing Slieve Gullion heather slopes toward the summit cairn; mossy granite outdoor picnic with churned butter and wheaten bread. `public/media/concepts/mountain-ways-ireland/slieve-gullion-wall.jpg`, `slieve-gullion-wall-1265.webp`, `slieve-gullion-wall-640.webp`, `booley-butter-picnic.jpg`, `booley-butter-picnic-1265.webp`, `booley-butter-picnic-640.webp`, `public/media/og/mountain-ways-ireland.jpg`, `public/media/portfolio/mountain-ways-ireland.webp`.

## NMDDC Wave 20 · 13 December 2026

Original standalone high-resolution editorial image generations (`1600×900` 16:9 heroes and `1600×1200` 4:3 supporting plates — two distinct scenes per concept, zero sliced contact sheets), encoded as progressive JPEG plus responsive `1265w` and `640w` WebP derivatives. Each concept carries triple AI-generated image disclosure in the banner, visible figure captions, and `alt` attributes. No business-supplied photographs, logos or endorsements; illustrative scenes only — replace with approved photography before any client use. Share cards and wall tiles are browser captures of the same designs.

- Feedwell Dog Food — Golden retriever and black spaniel crossing a meadow beside a County Down stone mill; glazed stoneware bowl of baked dry kibble beside burlap sacks. `public/media/concepts/feedwell-dog-food/castlewellan-old-mill.jpg`, `castlewellan-old-mill-1265.webp`, `castlewellan-old-mill-640.webp`, `natural-kibble-bowl.jpg`, `natural-kibble-bowl-1265.webp`, `natural-kibble-bowl-640.webp`, `public/media/og/feedwell-dog-food.jpg`, `public/media/portfolio/feedwell-dog-food.webp`.
- Eastcoast Seafoods — Crushed-ice coastal fishmonger counter of salmon, crab and lobster overlooking the Irish Sea; oak-smoked salmon slices on dark slate with soda bread. `public/media/concepts/eastcoast-seafoods/ballyhornan-counter.jpg`, `ballyhornan-counter-1265.webp`, `ballyhornan-counter-640.webp`, `oak-smoked-salmon.jpg`, `oak-smoked-salmon-1265.webp`, `oak-smoked-salmon-640.webp`, `public/media/og/eastcoast-seafoods.jpg`, `public/media/portfolio/eastcoast-seafoods.webp`.
- Good Craic Gifts — Forest-green village gift shop shelves with Mourne prints, soaps and wool throws; tabletop display of tweed scarf, dark stout soap bars and botanical mug. `public/media/concepts/good-craic-gifts/church-street-gifts.jpg`, `church-street-gifts-1265.webp`, `church-street-gifts-640.webp`, `mourne-craft-counter.jpg`, `mourne-craft-counter-1265.webp`, `mourne-craft-counter-640.webp`, `public/media/og/good-craic-gifts.jpg`, `public/media/portfolio/good-craic-gifts.webp`.
- Adrian Curran Guitar Tuition — Sunlit guitar teaching studio overlooking Carlingford Lough with acoustic guitars on oak mounts; close-up rosewood fretboard, capo and plectrums. `public/media/concepts/adrian-curran-guitars/charlotte-st-studio.jpg`, `charlotte-st-studio-1265.webp`, `charlotte-st-studio-640.webp`, `acoustic-fretboard.jpg`, `acoustic-fretboard-1265.webp`, `acoustic-fretboard-640.webp`, `public/media/og/adrian-curran-guitars.jpg`, `public/media/portfolio/adrian-curran-guitars.webp`.
- The Hub Newry — Restored Georgian townhouse coworking loft with oak desks and glazed offices; sunlit rooftop cedar breakout terrace overlooking Newry rooflines. `public/media/concepts/the-hub-newry/margaret-st-workspace.jpg`, `margaret-st-workspace-1265.webp`, `margaret-st-workspace-640.webp`, `rooftop-breakout.jpg`, `rooftop-breakout-1265.webp`, `rooftop-breakout-640.webp`, `public/media/og/the-hub-newry.jpg`, `public/media/portfolio/the-hub-newry.webp`.
- Watsons Flowers & Gifts — Independent florist workshop with zinc buckets of blush roses, lilies and dahlias; overhead hand-tied seasonal bouquet in oatmeal linen with brass shears. `public/media/concepts/watsons-flowers/ballynahinch-florist.jpg`, `ballynahinch-florist-1265.webp`, `ballynahinch-florist-640.webp`, `seasonal-hand-tied.jpg`, `seasonal-hand-tied-1265.webp`, `seasonal-hand-tied-640.webp`, `public/media/og/watsons-flowers.jpg`, `public/media/portfolio/watsons-flowers.webp`.
- Threadmark Embroidery — Multi-head commercial embroidery machine stitching navy cotton workwear; neat rows of navy, orange, gold and forest thread cones beside folded gilets. `public/media/concepts/threadmark-newry/embroidery-workshop.jpg`, `embroidery-workshop-1265.webp`, `embroidery-workshop-640.webp`, `thread-cones-workwear.jpg`, `thread-cones-workwear-1265.webp`, `thread-cones-workwear-640.webp`, `public/media/og/threadmark-newry.jpg`, `public/media/portfolio/threadmark-newry.webp`.
- Mourne Yoga — Converted stone farm barn movement studio with cork mats and bolsters overlooking fields; sunlit cork blocks, oatmeal blanket, jute mat and herbal tea. `public/media/concepts/mourne-yoga/bucks-head-barn.jpg`, `bucks-head-barn-1265.webp`, `bucks-head-barn-640.webp`, `cork-props-linen.jpg`, `cork-props-linen-1265.webp`, `cork-props-linen-640.webp`, `public/media/og/mourne-yoga.jpg`, `public/media/portfolio/mourne-yoga.webp`.
- Rostrevor Holidays — Whitewashed and Mourne-granite holiday cottages nestled in the wooded Kilbroney Valley; cosy cottage living and dining room with wood stove and forest view. `public/media/concepts/rostrevor-holidays/kilbroney-cottages.jpg`, `kilbroney-cottages-1265.webp`, `kilbroney-cottages-640.webp`, `cottage-hearth-room.jpg`, `cottage-hearth-room-1265.webp`, `cottage-hearth-room-640.webp`, `public/media/og/rostrevor-holidays.jpg`, `public/media/portfolio/rostrevor-holidays.webp`.
- Accessorised By Elite — Georgian millinery and international footwear boutique with brass hat stands and velvet bench; sculptural blush sinamay hat, cognac boots and clutch on travertine. `public/media/concepts/accessorised-by-elite/duke-street-boutique.jpg`, `duke-street-boutique-1265.webp`, `duke-street-boutique-640.webp`, `millinery-leather.jpg`, `millinery-leather-1265.webp`, `millinery-leather-640.webp`, `public/media/og/accessorised-by-elite.jpg`, `public/media/portfolio/accessorised-by-elite.webp`.
