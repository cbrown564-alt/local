# NMDDC Wave 34 contact review · 17 December 2026

The pinned November 18 extract of 63,553 regional places (`.scratch/overture/nmddc-2026-11-18.jsonl`, `release 2026-11-18.0`) was queried after verifying its checksum. Discovery took names, websites, postcodes and `postcodes.io` coordinates only. The batch preparer froze 10 identities against `HEAD` (`4371bf92`) with empty contact fields before contact comparison or manual checks. This is a within-source exercise.

All ten shortlisted places matched (10 accepted records across 10 businesses; 3 explicitly rejected lookalike/neighbour records preserved in `places.jsonl`: `9d5ca9a7-4904-4f26-ad66-f6a7e28ca0d0` The Oystercatcher Lodge in Carlingford Co. Louth against The Oystercatcher Rostrevor, `34c4124b-704c-4db8-ae6b-96cae3ea23d2` Crossgar Dental Practice on Killyleagh Road against The Village Dental Practice, and `26125221-bfa0-4519-a106-d5d511e27527` Abbeyview Renewables at 53a Abbeyview Road against Abbeyview Engineering). Nine businesses supplied nine confirmed phones (`+442841762221`, `+447803807705`, `+442843726444`, `+442830889374`, `+353872248186`, `+442844613983`, `+442844830111`, `+442897510315`, `+442830278088`). One unpublished Overture landline was withheld: `+442844830961` (unpublished on checked `abbeyviewengineering.co.uk/contact/` page, which publishes mobile `07774 289653` and `abbeyviewengineering@btinternet.com` only). No social approvals, deliverability tests, calls or mail. The [shortlist](../../nmddc-wave34-shortlist.md) records verified first-party contacts captured directly from live business pages. No buyer or outreach permission has been established.

## Reproduce from the repository root

```sh
p=research/demand/overture-2026-12-17/nmddc-wave34
python3 tools/pipeline/overture_contacts.py --baseline "$p/baseline.json" \
  --places "$p/places.jsonl" --manifest "$p/places.manifest.json" \
  --decisions "$p/decisions.json" --out-dir .scratch/wave34-replay
python3 - "$p/comparison.json" .scratch/wave34-replay/comparison.json <<'PYTHON'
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
