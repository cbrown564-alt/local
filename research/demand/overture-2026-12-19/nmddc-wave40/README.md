# NMDDC Wave 40 contact review · 19 December 2026

The pinned November 18 extract of 63,553 regional places (`release 2026-11-18.0`, bbox `-6.65 54.0 -5.4 54.65`) was queried after verifying its checksum. Discovery took names, websites, postcodes and `postcodes.io` coordinates only. The batch preparer froze 10 identities against `HEAD` (`ad060be5`) with empty contact fields before contact comparison or manual checks. This is a within-source exercise.

All ten shortlisted places matched (13 accepted records across 10 businesses, including duplicate pins for Mourne Hydraulic Hose & Fittings, Ark Community Gardens and Newage Electrical Ltd; 4 explicitly rejected lookalike/neighbour records preserved in `places.jsonl`: `a31fd7b7-4a7e-433e-870e-fbe1f15c0ea7` Innisfree House Bed & Breakfast against Oakleigh House Bed & Breakfast, `fe048185-277a-4d35-805e-002db88f34b7` Doc's Fish And Chips against Molloys Fish & Chips, `f780782f-9951-470a-aae1-f94541a9fb37` Vincent's Downpatrick against 15 Dental Downpatrick, and `574e1c54-9ce1-47d2-9d9e-3dfa0f2f3198` Amplux Electrical against Newage Electrical Ltd). All ten businesses supplied confirmed phone numbers (`+442830851152`, `+442843726816`, `+442844615555`, `+442897565651`, `+442843218118`, `+442830828838`, `+442844615845`, `+447715586199`, `+442830250022`, `+442843768996`) and three supplied confirmed email addresses (`info@arkcommunitygardens.org`, `downpatrick@15dental.com`, `enquiries@newage-electrical.com`). First-party emails for the remaining seven businesses were verified directly on their live sites. No social approvals, deliverability tests, calls or mail. The [shortlist](../../nmddc-wave40-shortlist.md) records verified first-party contacts captured directly from live business pages. No buyer or outreach permission has been established.

## Reproduce from the repository root

```sh
p=research/demand/overture-2026-12-19/nmddc-wave40
python3 tools/pipeline/overture_contacts.py --baseline "$p/baseline.json" \
  --places "$p/places.jsonl" --manifest "$p/places.manifest.json" \
  --decisions "$p/decisions.json" --out-dir .scratch/wave40-replay
python3 - "$p/comparison.json" .scratch/wave40-replay/comparison.json <<'PYTHON'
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
