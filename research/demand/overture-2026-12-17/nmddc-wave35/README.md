# NMDDC Wave 35 contact review · 17 December 2026

The pinned November 18 extract of 63,553 regional places (`.scratch/overture/nmddc-2026-11-18.jsonl`, `release 2026-11-18.0`) was queried after verifying its checksum. Discovery took names, websites, postcodes and `postcodes.io` coordinates only. The batch preparer froze 10 identities against `HEAD` (`4371bf92`) with empty contact fields before contact comparison or manual checks. This is a within-source exercise.

All ten shortlisted places matched (11 accepted records across 10 businesses, including co-trading sister record `Plant Glass N.I. Ltd` at 70 Ballywillwill Road alongside `Nu Screen`; 4 explicitly rejected lookalike/neighbour/secondary-branch records preserved in `places.jsonl`: `1aec5e05-541e-4158-8d4f-947eb7c6f112` 1 Seahaven Downs Rd against Sea Breeze Apartments, `3ed8f7b7-3760-4101-a079-ffa1fa5911fb` Brendan's Bar & Restaurant 94 Market St against Murphy's Bar and Restaurant, `81d5ac83-1b25-4f35-8241-f1626482dbbf` The Genoa sister branch on Belfast Rd Newry against the Warrenpoint flagship, and `23e3ac64-6ac4-4d94-ac83-22d6fd00f296` Rowallane Inn against Rowallane Beauty). Eight businesses supplied eight confirmed phones (`+442830851661`, `+442843725286`, `+442844616476`, `+442841753688`, `+442841764540`, `+442897519529`, `+442897563331`, `+442830830672`) and one co-trading business supplied a confirmed email (`carmel@plantglassni.co.uk`). Six unconfirmed or unpublished Overture values were withheld: `+442897563063` (Ballynahinch RFC, unpublished on checked Pitchero contact page), `+442830821964` (Dromantine Retreat, superseded by `+44 28 3082 1029` on live homepage), `+442897176287` (Plant Glass N.I. secondary line unpublished on live header), `murphysbardownpatrick@gmail.com` (live site publishes `info@murphysbarandrestaurant.com`), `rowallanebeauty@gmail.com` (unpublished on phone-first salon site), and `slieveviewfurniture@gmail.com` (unpublished on showroom site). No social approvals, deliverability tests, calls or mail. The [shortlist](../../nmddc-wave35-shortlist.md) records verified first-party contacts captured directly from live business pages. No buyer or outreach permission has been established.

## Reproduce from the repository root

```sh
p=research/demand/overture-2026-12-17/nmddc-wave35
python3 tools/pipeline/overture_contacts.py --baseline "$p/baseline.json" \
  --places "$p/places.jsonl" --manifest "$p/places.manifest.json" \
  --decisions "$p/decisions.json" --out-dir .scratch/wave35-replay
python3 - "$p/comparison.json" .scratch/wave35-replay/comparison.json <<'PYTHON'
import json, sys
from pathlib import Path
original, replay = (json.loads(Path(path).read_text()) for path in sys.argv[1:])
for result in (original, replay):
    del result["generated_at"]
assert original == replay
print("Replay matches")
PYTHON
```

## Attribution

© Overture Maps Foundation and contributing providers. The [Places](https://docs.overturemaps.org/attribution/#places) subset retains source arrays and GERS IDs. Retain the [CDLA-Permissive 2.0 licence](../../overture-2026-12-10/licenses/CDLA-Permissive-2.0.txt) for Meta, Microsoft, BrightQuery, Uberall and Overture metadata.
