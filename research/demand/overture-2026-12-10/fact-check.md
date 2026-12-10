# Overture Places: fact-check and experiment guardrails
Checked 10 December 2026.

## Verdict
The useful claim is true: Overture publishes a large, openly downloadable Places dataset containing business emails, phones, websites, addresses and social links where available. Consumers can query its cloud-hosted GeoParquet or use its official CLI without scraping Facebook or business websites. The stronger claims that this covers "almost literally every local business" or "most of Facebook's business contact info" are unsupported. Meta supplies most of Overture's records; that does not establish that Overture contains most of Meta's business-contact database.

## Current release and scope
- Live STAC latest: **2026-11-18.0**. https://stac.overturemaps.org/catalog.json
- November release: **90,295,748** places; **61,265,630** from Meta (~67.9%). BrightQuery: 16,774,347. https://docs.overturemaps.org/blog/2026/11/18/release-notes/
- The guide's approximate "~88 million" prose lags its November provider table and the dated release notes; prefer 90.3 million for this release.
- Places include schools, hospitals, religious organisations, landmarks, mountain peaks and other facilities as well as businesses. It is a global point-of-interest dataset, not a complete company register. https://docs.overturemaps.org/guides/places/
- Only stationary, physically identifiable, publicly observable destinations fall within the stated place definition.

## Fields and quality
Current schema: v2.0.0. https://docs.overturemaps.org/schema/reference/places/place/
- Optional contact fields: `emails`, `phones`, `websites`, `socials`, `addresses`. Presence is not guaranteed. The schema's email validity constraint does not prove mailbox deliverability or current ownership.
- Preserve `id`, `version`, `names`, `sources`, `confidence`, `operating_status` and contact arrays.
- Source metadata includes `dataset`, `record_id`, `update_time`, `license` and other fields; preserve the actual row values.
- November 2026 normalises phones to E.164 and drops unparseable numbers. https://docs.overturemaps.org/blog/2026/11/18/release-notes/
- `categories` was removed in September 2026; use `basic_category` and `taxonomy`.
- Overture explicitly acknowledges "duplicates, a high junk rate, and low property completeness". https://docs.overturemaps.org/guides/places/#coverage-and-data-quality
- Confidence measures place existence only; it is not accuracy/deliverability confidence for contact details and is not calibrated to be strictly comparable across providers. https://docs.overturemaps.org/guides/places/#confidence-score
- Monthly release cadence does not mean every contact was revalidated monthly.
- Conflation promotes one source's record instead of merging every provider's attributes; a known business may still lack contact fields. https://docs.overturemaps.org/guides/places/#how-we-build-the-dataset

## Access
Public pinned release paths:
- `s3://overturemaps-us-west-2/release/2026-11-18.0/theme=places/type=place/*`
- `https://overturemapswestus2.blob.core.windows.net/release/2026-11-18.0/theme=places/type=place/*`

Use geographic and column filters, not a whole-world download for 50 prospects. Official CLI:
```bash
overturemaps download --bbox=WEST,SOUTH,EAST,NORTH -f geojson --type=place -o places.geojson
```
The current CLI uses STAC to discover the latest release automatically. For reproducible retrospective comparisons use an explicitly pinned release via DuckDB/cloud path.
- https://docs.overturemaps.org/getting-data/
- https://docs.overturemaps.org/getting-data/overturemaps-py/
- https://docs.overturemaps.org/getting-data/duckdb/

## Licences
Source: https://docs.overturemaps.org/attribution/#places
- Meta, Microsoft, BrightQuery, PinMeTo, Krick, RenderSEO, DAC, Birdeye, Uberall and OpenTravel: CDLA-Permissive-2.0.
- Foursquare: Apache-2.0; retain Foursquare NOTICE.
- AllThePlaces: CC0-1.0.
- Places contains no OpenStreetMap data; do not label a pure Places extract ODbL.
- CDLA §2.1 requires licence text with shared data. Include applicable licence text(s) with committed extracts.
- For any Foursquare extract preserve notice and state transformations (e.g. selected subset, field normalisation and matching annotations).
- Licence copies and retrieval URLs are in the accompanying `licenses/` folder.

## Experiment interpretation
Freeze the exact last-five-wave cohort and baseline Git commit. Compare with all known repo contacts for each company, not only a single shortlist cell. Normalise emails and UK phones before calculating novelty.

Count separately:
1. Credible business matches.
2. Overture email/phone availability.
3. New emails absent from the frozen business baseline.
4. First email for businesses with no previous email.
5. New phone values and first phone.
6. New social routes, as secondary value.
7. Existing contacts corroborated; conflicts; rejected matches; unavailable contacts.

Use domain, postcode/address, name and tight geography as independent identity evidence. Common names and chain branch matches require care. Do not silently replace existing verified contacts or combine neighbouring competitors. Overture existence confidence and entity-matching confidence must be distinguished.

A useful result is "incremental to previously collected repo information". This does not prove the contact is impossible to obtain elsewhere, and a published address has not been deliverability-tested.
