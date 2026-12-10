# Overture contact enrichment: the last 50 prospects

**Decision: adopt Overture as a supplementary contact source.** The pilot produced four previously unrecorded, first-party-corroborated company emails across four of the last fifty prospects. Three fill an existing email gap. The viral claim is directionally useful but materially overstates completeness and contact freshness.

**Checked:** 10 December 2026. **Cohort:** NMDDC waves 8–12, ten unique businesses per wave. **Frozen baseline:** [`6287e313990435419764b005b52da406c0443153`](https://github.com/cbrown564-alt/local/commit/6287e313990435419764b005b52da406c0443153). **Overture release:** `2026-11-18.0`.

## What the X post gets right

Overture publishes downloadable Places records with optional email, phone, website, social and address fields. Public GeoParquet can be queried directly from a terminal; the acquisition in this pilot made requests to Overture's official object store, not Facebook or individual business websites. The [official quickstart](https://docs.overturemaps.org/getting-data/) and [schema](https://docs.overturemaps.org/schema/reference/places/place/) document this.

The current [18 November release notes](https://docs.overturemaps.org/blog/2026/11/18/release-notes/) report **90,295,748 places**, including **61,265,630 from Meta** (67.9%). Those are place records, not 90 million complete contact profiles. The statement that Meta supplies most Overture records does not establish that Overture contains most of Meta's business contacts. Its scope also includes non-business destinations. Contact fields are optional, and the [Places guide](https://docs.overturemaps.org/guides/places/) acknowledges duplicates, incomplete properties and junk records. See [the detailed fact-check](fact-check.md).

## Measured result

| Measure | Result |
|---|---:|
| Companies reviewed | 50 / 50 |
| Companies with an accepted Overture identity match in the bounded extract | 46 / 50 (92%) |
| Accepted Overture records | 49, after identity review |
| Newly recorded company emails, corroborated on current official pages | **4 across 4 companies (8%)** |
| Companies receiving their first recorded email | **3** |
| Existing email coverage → accepted email coverage | **42 / 50 → 45 / 50 (84% → 90%)** |
| Existing email gaps filled | **3 / 8 (37.5%)** |
| Accepted new phone numbers | **0** |
| Phone coverage | 48 / 50, unchanged |
| Additional emails retained but withheld from accepted gains | 6 |
| Additional phones retained but withheld from accepted gains | 2 |
| Additional social URLs on accepted records | 26; URL novelty only, not 26 verified new accounts |

All fifty prospects already had at least one email or phone before the experiment. The improvement is in channel choice and completeness; it did not turn previously wholly unreachable companies into reachable companies. Sources for these counts are [comparison.json](comparison.json), [the 50-row CSV](comparison.csv), and [baseline.json](baseline.json).

### Accepted additions

| Company | Newly recorded email | How to interpret it | Live corroboration, 10 December 2026 |
|---|---|---|---|
| NearyNógs Stoneground Chocolate (wave 8) | `general@nearynogs.com` | First recorded email. Published for customer service, refunds and exchanges; not a named decision-maker contact. | [Returns & exchanges](https://www.nearynogs.com/pages/returns-exchanges) |
| Annett's Garden Centre (wave 9) | `info@annettlandscaping.com` | First recorded email. Shared Garden Centre / Landscaping contact explicitly published beneath the garden-centre address and known phone. | [Garden-centre homepage](https://annettsgardencentre.co.uk/) |
| Millbank Farm Shop / parent farm (wave 11) | `emily@millbankfarm.com` | Additional company route, specifically the farm at 11 Mill Road, Killinchy. Keep `sales@millbankfarm.com` as the Saintfield shop inbox. | [Contact page](https://www.millbankfarm.com/contact/) |
| Colours Paint Your Own Pottery Studio (wave 12) | `colourspotteryni@gmail.com` | First recorded email; general studio route. Current page exposes it alongside the existing telephone and address. | [Contact page](https://www.colourspotteryni.com/contact/) |

Every accepted addition is absent from the frozen repository baseline. An exact-email check across **2,051 tracked text files** also found none of the four addresses. [Field-level verification](contact-verification.json) records the checked URLs, dates, relevant excerpts and contact purpose. The [global check](candidate-global-baseline-check.json) supplies a second novelty check.

**These contacts were newly found for our records, not inaccessible elsewhere.** All four were subsequently found on official business pages. Overture therefore adds useful discovery and recovery value; this test does not demonstrate exclusive access to hidden contact information. Published addresses have not been tested for mailbox deliverability.

### What remains in review

| Company | Sourced alternative | Why it is withheld |
|---|---|---|
| Jack Murphy Jewellers | `info@jackmurphyjewellers.com` | Current contact page publishes the existing ecommerce inbox; the general inbox was not corroborated. |
| East Coast Adventure / Mountain Lodge | `contact@rostrevormountainlodge.co.uk` | Lodge identity matches phone/address and affiliation is confirmed, but its current site publishes an East Coast inbox instead. |
| Walsh's Pharmacy | `walshspharmacy@hotmail.com` | Strong business identity match, but no current first-party publication found. Historical third-party mention is insufficient for freshness. |
| GIE Outdoor / Furniture Wholesale | `suzanne@gieireland.com` | Same known phone, postcode and documented group domain. Named wholesale route was not confirmed on current pages. |
| JR Lighting | `info@jrlighting.co.uk` | Current site publishes the already-known `orlagh@jrlighting.co.uk`. |
| Downpatrick & County Down Railway | `downtrains@yahoo.co.uk` | Current site publishes the existing `info@downrail.co.uk`. |
| Annett's Picture Framing | `+44 28 4177 3877` | Current site publishes the existing `028 4125 8081`. |
| Ardglass Marina | `+44 28 4484 2332` | Current site publishes the existing mobile `07711 232525`; source pin is also misplaced. |

A missing alternative on the checked pages does not prove it invalid. These are retained leads for a future explicit verification, not accepted additions. The [decisions](decisions.json) and [comparison](comparison.json) preserve their separate status.

### Results by wave

| Wave | Companies | Matched companies | Accepted new emails | First email gaps filled | Accepted new phones |
|---:|---:|---:|---:|---:|---:|
| 8 | 10 | 9 | 1 | 1 | 0 |
| 9 | 10 | 10 | 1 | 1 | 0 |
| 10 | 10 | 9 | 0 | 0 | 0 |
| 11 | 10 | 9 | 1 | 0 | 0 |
| 12 | 10 | 9 | 1 | 1 | 0 |

## Why the comparison is credible

**The baseline is frozen before enrichment.** Wave 8 was audited on 30 November; waves 9–12 on 9 December. The baseline includes each company's shortlist section, all 96 relevant concept source files, matching research dossiers where present, matching pipeline/site inventories, and the known contacts they contain. Comparing only shortlist cells would falsely credit Overture for A. Robinson's and Clark Hill Farm's existing emails. Actual prior email coverage was 42/50, not 40/50. See [baseline audit](baseline-audit.md).

**Phone formatting cannot manufacture gains.** UK `028`, `+44`, `0044`, and the Republic of Ireland's `048` dialling form for Northern Ireland normalize to the same number. Emails normalize case and mailto wrappers. Placeholders, the explicitly documented Bessbrook typo and the external emergency partner's phone are excluded. Social tracking parameters are removed, but different vanity/numeric URLs are not assumed to mean different accounts.

**Business identity and contact validity are separate decisions.** Matching considers name, known phone/email, domain, address and postcode; coordinates are supporting evidence. Raw data shows substantial pin errors for several otherwise well-identified businesses. Overture's confidence score estimates place existence, not correctness of the phone or mailbox. Nothing is automatically accepted based on a score. All fifty have explicit review decisions; first-party checks then determine which new direct contacts enter accepted gains.

**The regional download is auditable.** The public query extracted 63,553 records within west −6.65, south 54.0, east −5.4, north 54.65, in approximately 24 seconds. The preserved [source manifest](source-manifest.json) records release, SQL, retrieval time, source path, record count and SHA-256. The 95 MB regional file remains a reproducible working extract; the repo stores **64 selected original records**: 49 accepted IDs plus explicit rejected/related examples. This small snapshot supports offline replay. It is not the complete regional candidate search index. Geometry was omitted and approximate coordinates derived from preserved bbox bounds; raw contact arrays and source metadata are retained.

**Freshness uses provider evidence.** One rejected East Coast phone comes from a Microsoft row last updated in **2014**, despite a 2026 Overture processing timestamp. The release date is not a per-contact verification date. The four accepted new emails all occur on Meta-sourced records; their separate 10 December first-party checks support present publication.

**This is a focused sample.** These are fifty already-researched businesses with websites in one district. Their match rate and incremental yield are not estimates for every UK business or an untouched prospect list. Four companies had no accepted match in this regional query: Strangford Boat Excursions, Killyleagh Yacht Club, Woodstoves Ireland, and Maggie's Wine Bar. That does not prove worldwide absence or business closure.

## False matches and related brands that were excluded

- **Northern Bank → Jacksons of Saintfield:** a wrong record carries Jacksons' domain. Its unrelated name/phone prevents an incorrect new telephone from entering the prospect.
- **Strangford Lough Boat Tours → Strangford Boat Excursions:** different operator, website, telephone and email. Similar activity and location are insufficient.
- **Funeral director → George Preston Florist:** related-looking name, different service and contacts.
- **Quoile Yacht Club / Coastal Rowing Club → Killyleagh Yacht Club:** separate organizations.
- **Magee's Wine Lodge → Maggie's Wine Bar:** family-related off-sales business at the same address; no unverified transfer of the shop's contacts to the cafe.
- **Coffee Port, Bike Mourne, McConnell Agricultural Supplies and a different J.J. Donnelly branch:** possible related routes, retained as excluded/related evidence where relevant, not counted as focal-business gains.
- **JR Lighting closed duplicate and Amplux Electrical:** the former is marked permanently closed; the latter shares a phone/postcode but has unconfirmed identity.

These cases are why a one-line bulk download is only the acquisition step. Entity review and contact-purpose checks produce the usable list.

## Recommended place in the prospecting workflow

Use Overture once a wave has named businesses and locations. First obtain a bounded extract, match the entities and compare against existing contacts. Then spend manual research time on missing fields, uncertain candidates and the decision maker. Keep a dated overlay with evidence instead of replacing current primary contact fields or changing website content.

For the next wave, the operational success measures are **verified new direct contacts, first-channel gaps filled, false-match rate, and review time per useful addition**. Raw places downloaded and social URLs found are not the success measures. The present result justifies a lightweight supplementary step; it does not justify a large world-data warehouse or automatic outreach.

The three new first-email routes are now noted in their source wave shortlists; Millbank's farm contact is noted with its scope. The demand README links this workflow. The tools neither send messages nor change demand rungs. Existing verified primary contacts stay primary.

## Reproduce this exact comparison offline

Run from the repository root using Python 3.10 or later; comparison and baseline extraction use the standard library.

```bash
python tools/pipeline/overture_contacts.py \
  --baseline research/demand/overture-2026-12-10/baseline.json \
  --places research/demand/overture-2026-12-10/source-records.jsonl \
  --manifest research/demand/overture-2026-12-10/source-manifest.json \
  --decisions research/demand/overture-2026-12-10/decisions.json \
  --out-dir .scratch/overture-replay

python tools/test/test_overture_contacts.py
```

The replay must return **50 reviewed, 46 matched, 4 new emails, 3 first-email businesses, 0 new phones**, and email coverage **42 → 45**. Its generation timestamp changes; the baseline/source checksums and substantive result should not. The script rejects mismatched manifests, a changed source checksum, an unknown ID, reused IDs across companies, a mismatched baseline commit/release, invalid withheld values and permanently closed accepted records. Fifteen regression tests cover those gates, normalization, deduplication, discovery aliases, withheld contacts, company-section boundaries and carrying accepted additions into the next baseline. A separate live smoke query of the reusable downloader returned 46 actual Ballynahinch records.

## Collect a future wave

Freeze the source commit first. The extractor recognizes the documented wave 8–12 layouts and fails explicitly on an unknown future layout; adapt its parser after inspecting that shortlist. It reads approved previous `comparison.json` additions into the next baseline, so these four emails cannot be credited again. It never promotes previously withheld candidates just because they exist in a file.

```bash
python tools/pipeline/extract-overture-baseline.py \
  --repo . --ref HEAD --last-waves 5 \
  --out .scratch/overture-next/baseline.json

python -m venv .scratch/overture-venv
.scratch/overture-venv/bin/python -m pip install duckdb==2.0.1

.scratch/overture-venv/bin/python tools/pipeline/fetch-overture-places.py \
  --release 2026-11-18.0 \
  --bbox -6.65 54.0 -5.4 54.65 \
  --out .scratch/overture-next/places.jsonl

python tools/pipeline/overture_contacts.py \
  --baseline .scratch/overture-next/baseline.json \
  --places .scratch/overture-next/places.jsonl \
  --out-dir .scratch/overture-next/review
```

For a fresh experiment, choose the desired release from the [official catalog](https://stac.overturemaps.org/catalog.json), record it explicitly, and change the example release and geography. Omit `--decisions` to create a candidate queue with zero accepted increments. After identity and contact review, make a decision file using [this pilot's schema](decisions.json), bind it to the manifest checksum, and pass it on the next comparison run. This is a manual review record, not permission to send outreach. Keep all new snapshots under a new date; never overwrite this baseline.

The downloader bounds each request, uses public cloud Parquet with spatial filters, keeps a small DuckDB runtime cache beside the output, and records its query. It needs network access and the optional DuckDB dependency. The offline comparison needs neither. No credentials or Facebook login are required for the bulk data.

## Files and attribution

- [comparison.csv](comparison.csv): all fifty rows for practical review.
- [comparison.json](comparison.json): machine-readable counts, known/new/withheld fields and source provenance.
- [baseline.json](baseline.json): frozen prior knowledge with source file/line evidence and blob checksums.
- [decisions.json](decisions.json): explicit accepted IDs, reasons, withheld values and excluded examples.
- [contact-verification.json](contact-verification.json): current publication checks, exact URLs, dates and purposes.
- [source-records.jsonl](source-records.jsonl) and [source-manifest.json](source-manifest.json): compact original-record evidence and regional provenance.
- [fact-check.md](fact-check.md), [baseline-audit.md](baseline-audit.md) and [licences](licenses/README.md): source interpretation and reuse terms.

Overture Places data is attributed to the Overture Maps Foundation and the original providers identified in each record. This subset includes CDLA-Permissive-2.0 and Apache-2.0 source entries; their full texts and Foursquare's notice are included. The dataset transformation is a geographic/ID subset, geometry omission and additional approximate coordinate fields; contact values remain in their original arrays. Normalized comparison fields and review decisions are separate derived analysis. This is a Places extract, not an OpenStreetMap/ODbL dataset.

## All fifty companies

The table reports approved direct-contact gains. Social URLs are kept in the machine-readable result and do not change this classification. “No accepted match” means this bounded experiment, not worldwide absence.

| Wave | Company | Identity result | Direct-contact outcome |
|---:|---|---|---|
| 8 | Strangford Boat Excursions | Not matched | No accepted match |
| 8 | Hillyard House Hotel | Matched | No accepted new email or phone |
| 8 | Jack Murphy Jewellers | Matched | No accepted gain; 1 email candidate withheld |
| 8 | George Preston Florist | Matched | No accepted new email or phone |
| 8 | The Homeland Diner | Matched | No accepted new email or phone |
| 8 | Michael Walsh Physio | Matched | No accepted new email or phone |
| 8 | East Coast Adventure | Matched | No accepted gain; 1 email candidate withheld |
| 8 | A. Robinson & Son | Matched | No accepted new email or phone |
| 8 | Strangford Coffee Roastery | Matched | No accepted new email or phone |
| 8 | NearyNógs Stoneground Chocolate | Matched | First recorded email: `general@nearynogs.com` |
| 9 | Annett's Garden Centre | Matched | First recorded email: `info@annettlandscaping.com` |
| 9 | Lawson Dental | Matched | No accepted new email or phone |
| 9 | Walsh's Pharmacy | Matched | No accepted gain; 1 email candidate withheld |
| 9 | King's Inn Hotel | Matched | No accepted new email or phone |
| 9 | Bedwin Soft Furnishings | Matched | No accepted new email or phone |
| 9 | J.W. McCall | Matched | No accepted new email or phone |
| 9 | Finney's Pram & Nursery Specialist | Matched | No accepted new email or phone |
| 9 | SMM Chartered Accountants | Matched | No accepted new email or phone |
| 9 | Bessbrook Veterinary Clinic | Matched | No accepted new email or phone |
| 9 | Ardglass Marina | Matched | No accepted gain; 1 phone candidate withheld |
| 10 | Jacksons of Saintfield | Matched | No accepted new email or phone |
| 10 | Samuel's Antique Emporium | Matched | No accepted new email or phone |
| 10 | GIE Outdoor Furniture | Matched | No accepted gain; 1 email candidate withheld |
| 10 | Quinns Carpets | Matched | No accepted new email or phone |
| 10 | AM Rentals | Matched | No accepted new email or phone |
| 10 | Annett's Picture Framing | Matched | No accepted gain; 1 phone candidate withheld |
| 10 | Margaret's Cottage | Matched | No accepted new email or phone |
| 10 | J.J. Donnelly Menswear | Matched | No accepted new email or phone |
| 10 | Killyleagh Yacht Club | Not matched | No accepted match |
| 10 | Petals & Pots | Matched | No accepted new email or phone |
| 11 | S. McConnell & Sons | Matched | No accepted new email or phone |
| 11 | JR Lighting | Matched | No accepted gain; 1 email candidate withheld |
| 11 | Woodstoves Ireland | Not matched | No accepted match |
| 11 | AJ Elite Bathrooms | Matched | No accepted new email or phone |
| 11 | Millbank Farm Shop | Matched | Additional parent-farm email: `emily@millbankfarm.com` |
| 11 | Downpatrick & County Down Railway | Matched | No accepted gain; 1 email candidate withheld |
| 11 | Life Adventure Centre | Matched | No accepted new email or phone |
| 11 | Willowtree Retreats | Matched | No accepted new email or phone |
| 11 | Clark Hill Farm Shop | Matched | No accepted new email or phone |
| 11 | Kilhorne Bay Seafoods | Matched | No accepted new email or phone |
| 12 | R.W. Massey & Son | Matched | No accepted new email or phone |
| 12 | SOAK Seaweed Baths | Matched | No accepted new email or phone |
| 12 | Ballinliss Forge | Matched | No accepted new email or phone |
| 12 | McKernan Joinery Works | Matched | No accepted new email or phone |
| 12 | The White Gallery | Matched | No accepted new email or phone |
| 12 | Colours Paint Your Own Pottery Studio | Matched | First recorded email: `colourspotteryni@gmail.com` |
| 12 | Maggie's Wine Bar & Café | Not matched | No accepted match |
| 12 | Hardy's of Kilkeel | Matched | No accepted new email or phone |
| 12 | Lakeview Furniture | Matched | No accepted new email or phone |
| 12 | Down Hire Centre | Matched | No accepted new email or phone |
