# NMDDC Wave 22 contact review · 14 December 2026

The pinned November 18 extract of 63,553 regional places (`.scratch/overture/nmddc-2026-11-18.jsonl`, `release 2026-11-18.0`) was queried after verifying its checksum. Discovery took names, websites, postcodes and `postcodes.io` coordinates only. The batch preparer froze 10 identities against `HEAD` with empty contact fields before contact comparison or manual checks. This is a within-source exercise.

All ten shortlisted places matched. All ten supplied a confirmed phone and seven also supplied a confirmed email (`info@whitehorsesaintfield.com`, `info@tullyveeryhouse.co.uk`, `info@artbarfunkel.com`, `stay@kribbencottages.com`, `info@gentledentalclinic.com`, `info@maginnsbar.com`, `info@lilybain.com`). Three unconfirmed or superseded Overture email values were withheld (`hello@bikemourne.com`, which is not published on `bikemourne.com/contact/`; `reservations@burrendale.com`, where the live site publishes `reception@burrendale.com`; and `niall@farrellaccountants.com`, where the live contact page publishes `info@farrellaccountants.com`). No social approvals, deliverability tests, calls or mail. The [shortlist](../../nmddc-wave22-shortlist.md) distinguishes first-party emails found separately on live business pages (`reception@burrendale.com`, `info@farrellaccountants.com`). No buyer or outreach permission has been established.

## Reproduce from the repository root

```sh
p=research/demand/overture-2026-12-14/nmddc-wave22
python3 tools/pipeline/overture_contacts.py --baseline "$p/baseline.json" \
  --places "$p/places.jsonl" --decisions "$p/decisions.json" --out-dir .scratch/wave22-replay
python3 - "$p/comparison.json" .scratch/wave22-replay/comparison.json <<'PYTHON'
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
