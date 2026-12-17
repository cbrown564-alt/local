# NMDDC Wave 36 contact review · 17 December 2026

The pinned November 18 extract of 63,553 regional places (`.scratch/overture/nmddc-2026-11-18.jsonl`, `release 2026-11-18.0`) was queried after verifying its checksum. Discovery took names, websites, postcodes and `postcodes.io` coordinates only. The batch preparer froze 10 identities against `HEAD` (`bcae3fab`) with empty contact fields before contact comparison or manual checks. This is a within-source exercise.

All ten shortlisted places matched (13 accepted records across 10 businesses, including `Papervale Trees` e-shop record alongside its primary nursery listing, duplicate `Feel Great Pilates` pin on Newry Street, and co-located `Kellys Christmas Shop` on `kellysretail.com`; 2 explicitly rejected lookalike records preserved in `places.jsonl`: `ca72cccc-490f-4456-8e03-d98c1465381a` Drop Hopper Coffee Roastery Crossgar against Groupwork Coffee Roasters and `6b6463ee-b6af-4812-8d72-39d6c2870093` Slieve Gullion View against Slieve Gullion Getaways). Nine businesses supplied nine confirmed phone numbers (`+442830850059`, `+447713689393`, `+442830447145`, `+447747379910`, `+447793060992`, `+442844616321`, `+447926761946`, `+442841773674`, `+442897510441`) and two supplied confirmed email addresses (`info@papervaletrees.com`, `retailenquiries@kellys-group.com`). One unconfirmed Overture email was withheld: `info@theoliverrestaurant.com` (not published on checked live contact page `theoliverrestaurant.com/contact-us/`, which uses phone + web form only). No social approvals, deliverability tests, calls or mail. The [shortlist](../../nmddc-wave36-shortlist.md) records verified first-party contacts captured directly from live business pages. No buyer or outreach permission has been established.

## Reproduce from the repository root

```sh
p=research/demand/overture-2026-12-17/nmddc-wave36
python3 tools/pipeline/overture_contacts.py --baseline "$p/baseline.json" \
  --places "$p/places.jsonl" --manifest "$p/places.manifest.json" \
  --decisions "$p/decisions.json" --out-dir .scratch/wave36-replay
python3 - "$p/comparison.json" .scratch/wave36-replay/comparison.json <<'PYTHON'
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
