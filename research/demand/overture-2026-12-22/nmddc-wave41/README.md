# NMDDC Wave 41 contact review · 22 December 2026

The pinned November 18 extract of 63,553 regional places (`release 2026-11-18.0`, bbox `-6.65 54.0 -5.4 54.65`) was queried after verifying its checksum. Discovery took names, websites, postcodes and `postcodes.io` coordinates only. The batch preparer froze 10 identities against `HEAD` (`6fcb9bdd`) with empty contact fields before contact comparison or manual checks. This is a within-source exercise.

All ten shortlisted places matched: 13 accepted records across 10 businesses, with duplicate pins for Kinelarty Pods, Runaway Irish Weddings and Hearty Farm Toys. Two records are preserved in `places.jsonl` as explicit rejections: `b2d3ce1c-6abf-4ede-b93c-687af1869f44` Chill 4 Health (a separate business inside the Hot Yoga Newry unit) and `331f3ddb-8259-4bd2-80b7-54ec0de5a598` Tree Maintenance (a different firm from Treeple).

All ten businesses supplied a phone number that their live site confirms. Five supplied a confirmed email address. One email was withheld: `info@hotyoganewry.com` appears in Overture but on none of the checked live pages, so Hot Yoga Newry is phone-first. Rachel Bevan Architects, Treeple, The Animal Physio NI and Susan Magee Millinery publish an email on their own sites that Overture does not carry. The two Kinelarty Pods pins give house numbers 65 and 44; the live site gives 55, which is the number used. No social approvals, deliverability tests, calls or mail. The [shortlist](../../nmddc-wave41-shortlist.md) records the first-party contacts. No buyer or outreach permission has been established.

## Reproduce from the repository root

```sh
p=research/demand/overture-2026-12-22/nmddc-wave41
python3 tools/pipeline/overture_contacts.py --baseline "$p/baseline.json" \
  --places "$p/places.jsonl" --manifest "$p/places.manifest.json" \
  --decisions "$p/decisions.json" --out-dir .scratch/wave41-replay
python3 - "$p/comparison.json" .scratch/wave41-replay/comparison.json <<'PYTHON'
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
