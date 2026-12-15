# Early Overture enrichment

**Default for new prospect batches:** run Overture after initial identity
collection and deduplication, before manual contact hunting, detailed profiling
and final shortlist scoring. Use it again when refreshing a batch if contacts
are missing or dated. It is an early source of leads for verification.

The [10 December pilot](overture-2026-12-10/README.md) recovered four previously
unrecorded company emails across 50 prospects, including three first-email
gaps. All four were subsequently corroborated on the businesses' own pages.
That supports a lightweight enrichment step, with manual effort concentrated
on unresolved fields and decision-makers.

## 1. Capture the batch before enrichment

Start with names and enough information to distinguish businesses. Create a
working directory and copy the [input template](templates/overture-prospects.json):

```bash
mkdir -p .scratch/overture/wave13
cp research/demand/templates/overture-prospects.json .scratch/overture/wave13/prospects.json
```

Edit `prospects.json` before continuing. Replace the placeholder batch, slug
and name. Supply at least one usable identity anchor: owned website, known
email/phone, postcode or a latitude/longitude pair. Add one object per business;
there is no ten-business requirement. `wave` is an optional positive integer.
The blank template intentionally needs real identity information before it
can run. A social-platform domain alone is not an identity anchor.

Run `pnpm check:businesses <prospects.json>` before scoring. The preparer runs this check too. It compares identifiers, names, domains, phone numbers, emails and postcodes against the current CRM import inventory, source aliases, archived concepts, earlier research, previous batches and the other candidates. A town alone never triggers a review. For manual CRM records, the standalone check accepts `--crm <local-profile-array.json>`. Keep that optional export outside the repository. Never copy private contacts into the batch.

Review the reported matches. Add an `identity_review` object to each flagged business, with a reported `match`, a `decision` and a brief `reason`. Use `improve` for existing work, `alternative` for another design under the same business, `revisit` for archived work or `distinct` for a separate business. A shared switchboard or postcode can belong to several businesses. Keep the existing business ID when adding an alternative.

```json
{"identity_review":{"match":"enniskeen-country-house","decision":"alternative","reason":"The address matches the existing hotel. Compare its two colour schemes."}}
```

Populate `emails`, `phones` and `socials` with **everything already recorded
for this business**, including earlier accepted enrichment. Check its dossier,
shortlist, relevant concept facts and matching pipeline records. Put the
source URLs or repository paths in `known_sources`; additional evidence fields
are preserved. Leave unknowns empty. Exclude contact-form placeholders,
unrelated branches, vendors and previously withheld candidates. Use
international phone format for numbers outside the UK; the normalizer assumes
UK dialling for local numbers.

Freeze the input with the current repository revision:

```bash
python3 tools/pipeline/prepare-overture-batch.py \
  --repo . --ref HEAD \
  --prospects .scratch/overture/wave13/prospects.json \
  --out .scratch/overture/wave13/baseline.json
```

The preparer records the immutable Git commit, input checksum and collection
time and refuses to overwrite a baseline. It does not search the repository
for contacts: completeness of the supplied known-contact baseline is the
researcher's responsibility. The gain is relative to that baseline; record
its scope before describing an address as new to the whole repository.

`extract-overture-baseline.py` remains the historical waves 8–12 audit tool.
Do not use its fixed shortlist layouts as the starting point for a new wave.

## 2. Download once per release and area

Check the [official release catalogue](https://stac.overturemaps.org/catalog.json)
and [release notes](https://docs.overturemaps.org/blog/) before a new download.
Pin the exact release; **`2026-11-18.0` below was current on 10 December 2026**.
Reuse an existing extract only when its release, bounds and checksum suit the
batch. A release date is not the verification date of every contact.

The downloader needs Python and DuckDB; the remaining tools use only Python's
standard library. Create an isolated environment once:

```bash
python3 -m venv .scratch/overture/venv
.scratch/overture/venv/bin/python -m pip install duckdb==2.0.1
```

For the NMDDC area used in the pilot:

```bash
.scratch/overture/venv/bin/python tools/pipeline/fetch-overture-places.py \
  --release 2026-11-18.0 \
  --bbox -6.65 54.0 -5.4 54.65 \
  --out .scratch/overture/wave13/places.jsonl
```

Bounds are **west, south, east, north**. Change them for another region; do not
interpret this box as all of Northern Ireland or the UK. Requests are limited
to five degrees per side. Choose the smallest useful area with enough margin
for misplaced pins. The command queries official public Parquet and writes a
manifest beside the JSONL file. It does not visit Facebook or business sites.

If acquisition fails, record the requested release/bounds, error, date and
`source_unavailable` outcome in the batch notes. Continue manual research;
retry when practical. Never turn a failed source request into a no-match or
closure finding. See the [official acquisition guide](https://docs.overturemaps.org/getting-data/).

## 3. Generate and review the candidate queue

```bash
python3 tools/pipeline/overture_contacts.py \
  --baseline .scratch/overture/wave13/baseline.json \
  --places .scratch/overture/wave13/places.jsonl \
  --out-dir .scratch/overture/wave13/review
```

This writes `candidate-review.json`, an unreviewed `comparison.json`/CSV and
`decisions.template.json`. No new contacts are accepted by this command.
The template pins the baseline content checksum as well as its Git commit,
and the source release/checksum, so another batch at the same commit cannot
silently reuse its decisions.

Read candidate names, domains, known phone/email matches, addresses and
provider timestamps together. Inspect more than the first candidate when
evidence conflicts. A nearby pin, exact domain or high score alone is
insufficient. The pilot included a bank with another business's domain and
related operators at the same address. Record branch or parent-company scope
explicitly. Permanently closed records cannot supply accepted contacts.
Overture's [confidence measure](https://docs.overturemaps.org/guides/places/)
concerns place existence; it does not verify a mailbox or telephone.

Copy the template to `decisions.json` and review each business entry:

```bash
cp .scratch/overture/wave13/review/decisions.template.json .scratch/overture/wave13/decisions.json
```

- Set `accepted_ids` only for manually matched entities and write the identity
  evidence in `note`. Leave it empty, with a reason, for a reviewed no-match.
- Put each verified new value into the relevant `approved_contacts` array.
  **Leave this object present.** Empty approval arrays withhold all novel
  values even when a place identity has been accepted. Already-known contacts
  remain known. Older pilot decisions use the legacy withholding format only
  to preserve that historical replay.
- Check new emails and phones against a current first-party page. Record
  source URL, date checked, exact value, entity/branch, purpose and outcome
  in `contact-verification.json`. A customer-service inbox, parent-farm route
  and named decision-maker are different purposes. Absence from a checked
  page means unconfirmed, not necessarily invalid.
- Check a social profile's identity before approval. Different vanity and
  numeric URLs may belong to the same account; URL novelty is not proof of
  another contact route.
- Keep uncertain values out of `approved_contacts`. The report preserves
  them as withheld. Record rejected lookalikes and why in the review note or
  an `excluded_examples` field. For a partial pass, remove unfinished business
  entries from the decisions file; they will stay `unreviewed` in the report.

For each checked contact, the evidence record should look like this (replace
all example values):

```json
{
  "slug": "business-slug",
  "place_id": "accepted-overture-id",
  "kind": "emails",
  "value": "published-address@business.example",
  "status": "accepted",
  "checked_at": "YYYY-MM-DD",
  "source_url": "https://business.example/contact/",
  "excerpt": "Exact published contact and its surrounding label",
  "purpose": "General enquiries for the selected branch"
}
```

This is a recorded publication check, not a mailbox deliverability test.
The tool enforces explicit approval of source values; the researcher supplies
and assesses the current first-party evidence.

## 4. Compare, then focus manual research

```bash
python3 tools/pipeline/overture_contacts.py \
  --baseline .scratch/overture/wave13/baseline.json \
  --places .scratch/overture/wave13/places.jsonl \
  --decisions .scratch/overture/wave13/decisions.json \
  --out-dir .scratch/overture/wave13/reviewed
```

Review the before/after coverage, first-email/phone gaps filled, additional
verified values and withheld alternatives. Existing primary contacts stay
primary unless separate evidence supports replacing them. Add accepted routes
and their purpose to the business dossier or shortlist; carry them into the
next baseline. Never count the same approved addition again.

Finish the usual research and verification process: contact gaps, current
trading evidence, commercial problem, timing and decision-maker. Record one
of these outcomes per business so a future pass knows what remains:

| Outcome | Next action |
|---|---|
| Matched, verified addition | Record the route and purpose; continue profiling |
| Matched, no accepted gain | Keep current contacts; check remaining gaps manually |
| Uncertain or related entity | Hold its contacts; resolve identity manually |
| No accepted regional match | Continue normal searches; no inference of closure |
| Source unavailable | Record the failure; continue and retry later |

Enrichment does not change demand rungs, authorise outreach, prove trading or
update the public website automatically. Keep the existing contact cadence.

## 5. Keep a compact, replayable evidence record

Keep regional downloads, environments and draft queues under `.scratch/`.
For a completed batch, use
`research/demand/overture-YYYY-MM-DD/<batch-id>/` and link it from that batch's
shortlist or dossier. Preserve:

- The frozen `baseline.json`, source input and its scope.
- Reviewed `decisions.json`, `contact-verification.json`, comparison JSON/CSV
  and a short outcome note, including time spent and remaining work.
- Only the raw source records needed to substantiate accepted and explicitly
  rejected matches. Keep their GERS IDs and complete `sources` arrays.
- A subset manifest containing the original regional manifest plus the
  subset's record count, SHA-256 and selection method. Update the decisions'
  `places_sha256` to this subset, then replay the comparator against it and
  confirm the per-business findings match before committing.
- Attribution and licence texts for the providers actually present. Consult
  [official Places attribution](https://docs.overturemaps.org/attribution/#places)
  and the [pilot licence bundle](overture-2026-12-10/licenses/README.md); do not
  assume every future extract contains the same providers.

Record verified new emails/phones, first-channel gaps filled, rejected false
matches and review minutes per useful addition. Raw download counts and new
social URLs are diagnostic counts, not the measure of commercial value.

For tool changes, the focused regression suite is:

```bash
python3 -m unittest discover -s tools/test -p 'test_overture_contacts.py' -v
```
