# NMDDC Wave 20 contact review · 13 December 2026

The pinned November 18 extract of 63,553 regional places (`.scratch/overture/nmddc-2026-11-18.jsonl`, `release 2026-11-18.0`) was reused after verifying its checksum. Discovery took names, websites and postcodes only. The batch preparer froze 10 identities against `af565f5d` with empty contact fields before contact comparison or manual checks. This is a within-source exercise.

All ten shortlisted places matched. All ten supplied a confirmed phone and two also supplied a confirmed email (`info@feedwell.com`, `info@rostrevorholidays.com`). No values needed withholding. No social approvals, deliverability tests, calls or mail. The [shortlist](../../nmddc-wave20-shortlist.md) distinguishes first-party emails found separately on live business pages (`goodcraicgifts@gmail.com`, `info@thehubnewry.com`, `watsonsflowers@outlook.com`, `tanya1.hollywood@btinternet.com`, `mourneyogainfo@gmail.com`, `hello@accessorisedbyelite.com`). No buyer or outreach permission has been established.

## Reproduce from the repository root

```sh
p=research/demand/overture-2026-12-13/nmddc-wave20
python3 tools/pipeline/overture_contacts.py --baseline "$p/baseline.json" \
  --places "$p/places.jsonl" --decisions "$p/decisions.json" --out-dir .scratch/wave20-replay
python3 - "$p/comparison.json" .scratch/wave20-replay/comparison.json <<'PYTHON'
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
