# NMDDC Wave 18 contact review · 13 December 2026

The pinned November 18 extract of 63,553 regional places from the Wave 17 run was reused after verifying its checksum. Discovery took names, websites and postcodes only. The batch preparer froze 30 identities against deb440b with empty contact fields before contact comparison or manual checks. This is a within-source exercise. Its results describe coverage among selected records and cannot estimate independent discovery rates.

All ten shortlisted places matched. Seven supplied a first phone, four of those also a first email. Each of the eleven values was checked on a business page. Two Guys' two unconfirmed values and the sailing club number were withheld. The other twenty identities remain unreviewed. No social approvals, deliverability tests, calls or mail. The [shortlist](../../nmddc-wave18-shortlist.md) distinguishes first-party contacts found separately. No buyer or outreach permission has been established.

## Reproduce from the repository root

```sh
p=research/demand/overture-2026-12-13/nmddc-wave18
python3 tools/pipeline/overture_contacts.py --baseline "$p/baseline.json" \
  --places "$p/places.jsonl" --decisions "$p/decisions.json" --out-dir .scratch/wave18-replay
python3 - "$p/comparison.json" .scratch/wave18-replay/comparison.json <<'PYTHON'
import json, sys
from pathlib import Path
original, replay = (json.loads(Path(path).read_text()) for path in sys.argv[1:])
for result in (original, replay):
    del result["generated_at"]
assert original == replay
print("Replay matches")
PYTHON
```

The ten selected rows reproduce the full regional comparison for all 30 identities after applying the decisions. The subset cannot reproduce discovery of the other twenty. The manifest contains the original query and hashes. Use only confirmed contacts for their published purpose.

## Attribution

© Overture Maps Foundation and contributing providers. The [Places](https://docs.overturemaps.org/attribution/#places) subset retains source arrays and GERS IDs. The downloader supplies approximate bounding box centres. The comparison normalises values and applies manual decisions. Retain the [CDLA-Permissive 2.0 licence](../../overture-2026-12-10/licenses/CDLA-Permissive-2.0.txt) for Meta, Microsoft, BrightQuery and Overture metadata.
