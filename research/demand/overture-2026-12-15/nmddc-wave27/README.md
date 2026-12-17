# NMDDC Wave 27 contact review · 15 December 2026

The pinned November 18 extract of 63,553 regional places (`.scratch/overture/nmddc-2026-11-18.jsonl`, `release 2026-11-18.0`) was queried after verifying its checksum. Discovery took names, websites, postcodes and `postcodes.io` coordinates only. The batch preparer froze 10 identities against `HEAD` (`b02c979c`) with empty contact fields before contact comparison or manual checks. This is a within-source exercise.

All ten shortlisted places matched. Eight supplied a confirmed phone (`+447595296879`, `+442841763736`, `+442843770553`, `+447394248387`, `+442844841319`, `+442830264611`, `+447837783824`, `+447834071524`) and seven supplied a confirmed email (`booking@tyrellahouse.com`, `contact@monabri.cafe`, `info@mourneveg.com`, `elizabethfrancesbridal@gmail.com`, `wildriverdogpark@gmail.com`, `newry@dndlaw.com`, `hello@rexdetail.co.uk`). Four unconfirmed or superseded Overture contacts were withheld: `+447786050784` (unpublished on checked `monabri.cafe` pages), `tobarcommunity@gmail.com` and `+447826715900` (superseded by `info@antobarcic.com` and `+44 (0)28 3086 0302` on `antobarcic.com`), and `seeconnellsaddlery@gmail.com` (superseded by `saddleryworkshop@outlook.com` on `equinelaundry-seeconnell.com/contact/`). No social approvals, deliverability tests, calls or mail. The [shortlist](../../nmddc-wave27-shortlist.md) distinguishes first-party contacts captured directly from live business pages (`info@antobarcic.com`, `028 3086 0302`, `brightcastlegolfclub@btconnect.com`, `saddleryworkshop@outlook.com`). No buyer or outreach permission has been established.

## Reproduce from the repository root

```sh
p=research/demand/overture-2026-12-15/nmddc-wave27
python3 tools/pipeline/overture_contacts.py --baseline "$p/baseline.json" \
  --places "$p/places.jsonl" --decisions "$p/decisions.json" --out-dir .scratch/wave27-replay
python3 - "$p/comparison.json" .scratch/wave27-replay/comparison.json <<'PYTHON'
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
