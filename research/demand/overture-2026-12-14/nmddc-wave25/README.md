# NMDDC Wave 25 contact review · 14 December 2026

The pinned November 18 extract of 63,553 regional places (`.scratch/overture/nmddc-2026-11-18.jsonl`, `release 2026-11-18.0`) was queried after verifying its checksum. Discovery took names, websites, postcodes and `postcodes.io` coordinates only. The batch preparer froze 10 identities against `HEAD` with empty contact fields before contact comparison or manual checks. This is a within-source exercise.

All ten shortlisted places matched. Nine supplied a confirmed phone and seven supplied a confirmed email (`booking@escapeglamping.com`, `caroline@nutgrovehouse.com`, `info@thewildharebar.com`, `info@faithdonaldson.com`, `rockvalefarm@hotmail.co.uk`, `flowers@theresesflorists.co.uk`, `ian@cbdarchitecture.co.uk`). Three unconfirmed or superseded Overture emails were withheld (`boardroombeauty@btinternet.com`, unpublished on checked `aspirenewcastle.co.uk` pages; `jimmyfastyre@yahoo.co.uk`, superseded by `enquiries@fastyre.co.uk` on `fastyre.co.uk`; and `info@quaypointsecurity.com`, unpublished on checked `quaypointsecurity.com` pages). No social approvals, deliverability tests, calls or mail. The [shortlist](../../nmddc-wave25-shortlist.md) distinguishes first-party contacts found separately on live business pages (`028 437 22253`, `enquiries@fastyre.co.uk`, `07778 762208`). No buyer or outreach permission has been established.

## Reproduce from the repository root

```sh
p=research/demand/overture-2026-12-14/nmddc-wave25
python3 tools/pipeline/overture_contacts.py --baseline "$p/baseline.json" \
  --places "$p/places.jsonl" --decisions "$p/decisions.json" --out-dir .scratch/wave25-replay
python3 - "$p/comparison.json" .scratch/wave25-replay/comparison.json <<'PYTHON'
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
