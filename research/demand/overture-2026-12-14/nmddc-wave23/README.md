# NMDDC Wave 23 contact review · 14 December 2026

The pinned November 18 extract of 63,553 regional places (`.scratch/overture/nmddc-2026-11-18.jsonl`, `release 2026-11-18.0`) was queried after verifying its checksum. Discovery took names, websites, postcodes and `postcodes.io` coordinates only. The batch preparer froze 10 identities against `HEAD` with empty contact fields before contact comparison or manual checks. This is a within-source exercise.

All ten shortlisted places matched. Nine supplied a confirmed phone and seven also supplied a confirmed email (`info@themournelodge.com`, `info@anchorbar.co.uk`, `fishnchips@thegalleyannalong.co.uk`, `info@lecale.clinic`, `ashfieldgolfclub@gmail.com`, `info@hanrattyjewellers.com`, `info@cranfieldcaravanpark.com`). Three unconfirmed or superseded Overture email values and one superseded phone value were withheld (`pinetreehollowglamping@gmail.com`, where the live contact page publishes `hello@pinetreehollowglamping.com`; `info@newryvets.com`, which is not published on `newryvets.co.uk/contact-us`; and `william@mccoubreys.co.uk` / `+442897561901`, where the live Ballynahinch Store page publishes `sales@mccoubreys.co.uk` and `028 9756 2443`). No social approvals, deliverability tests, calls or mail. The [shortlist](../../nmddc-wave23-shortlist.md) distinguishes first-party contacts found separately on live business pages (`hello@pinetreehollowglamping.com`, `sales@mccoubreys.co.uk`, `028 9756 2443`). No buyer or outreach permission has been established.

## Reproduce from the repository root

```sh
p=research/demand/overture-2026-12-14/nmddc-wave23
python3 tools/pipeline/overture_contacts.py --baseline "$p/baseline.json" \
  --places "$p/places.jsonl" --decisions "$p/decisions.json" --out-dir .scratch/wave23-replay
python3 - "$p/comparison.json" .scratch/wave23-replay/comparison.json <<'PYTHON'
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

© Overture Maps Foundation and contributing providers. The [Places](https://docs.overturemaps.org/attribution/#places) subset retains source arrays and GERS IDs. Retain the [CDLA-Permissive 2.0 licence](../../overture-2026-12-10/licenses/CDLA-Permissive-2.0.txt) for Meta, Microsoft, BrightQuery, PinMeTo and Overture metadata.
