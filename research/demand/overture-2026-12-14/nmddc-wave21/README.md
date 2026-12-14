# NMDDC Wave 21 contact review · 14 December 2026

The pinned November 18 extract of 63,553 regional places (`.scratch/overture/nmddc-2026-11-18.jsonl`, `release 2026-11-18.0`) was queried after verifying its checksum. Discovery took names, websites, postcodes and `postcodes.io` coordinates only. The batch preparer froze 10 identities against `51188b95` with empty contact fields before contact comparison or manual checks. This is a within-source exercise.

All ten shortlisted places matched. All ten supplied a confirmed phone and five also supplied a confirmed email (`shop@jnwine.com`, `info@enniskeenhotel.com`, `info@mournearchery.co.uk`, `adam@adamannett.co.uk`, `reception@bellinisnewry.com`). Two unconfirmed Overture email values were withheld (`info@hannawaysofhilltown.com`, where the live site publishes `info@hannawayhilltown.com`, and `emma@ccngc.co.uk`, which was not published on the live Cherry Cottage site). No social approvals, deliverability tests, calls or mail. The [shortlist](../../nmddc-wave21-shortlist.md) distinguishes first-party emails found separately on live business pages (`info@hannawayhilltown.com`, `info@saintpatrickcentre.com`, `downjewellers@gmail.com`, `saintfielddentalcare@gmail.com`). No buyer or outreach permission has been established.

## Reproduce from the repository root

```sh
p=research/demand/overture-2026-12-14/nmddc-wave21
python3 tools/pipeline/overture_contacts.py --baseline "$p/baseline.json" \
  --places "$p/places.jsonl" --decisions "$p/decisions.json" --out-dir .scratch/wave21-replay
python3 - "$p/comparison.json" .scratch/wave21-replay/comparison.json <<'PYTHON'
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

© Overture Maps Foundation and contributing providers. The [Places](https://docs.overturemaps.org/attribution/#places) subset retains source arrays and GERS IDs. Retain the [CDLA-Permissive 2.0 licence](../../overture-2026-12-10/licenses/CDLA-Permissive-2.0.txt) for Meta, Microsoft, BrightQuery and Overture metadata.
