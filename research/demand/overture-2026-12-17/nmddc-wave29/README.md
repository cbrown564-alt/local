# NMDDC Wave 29 contact review · 17 December 2026

The pinned November 18 extract of 63,553 regional places (`.scratch/overture/nmddc-2026-11-18.jsonl`, `release 2026-11-18.0`) was queried after verifying its checksum. Discovery took names, websites, postcodes and `postcodes.io` coordinates only. The batch preparer froze 10 identities against `HEAD` (`aeb62be0`) with empty contact fields before contact comparison or manual checks. This is a within-source exercise.

All ten shortlisted places matched (14 accepted records: two merged records each for Kiltariff Hall Country House, Quoile Yacht Club, Sir Hans Sloane Centre and The Powerhouse Newry, and one each for the remaining six). Nine supplied confirmed emails (`info@kiltariffhall.co.uk`, `hello@thegardenroomcafe.co.uk`, `info@oceanautsdiving.com`, `info@quoileyachtclub.com`, `info@sirhanssloanecentre.co.uk` & `admin@sirhanssloanecentre.co.uk`, `info@fletcherarchitects.co.uk`, `enquiries@thepowerhousenewry.com`, `byrnemonumental@btconnect.com`, `hello@shutterflyni.co.uk`) and seven supplied confirmed phones (`+442841763071`, `+447793021609`, `+447896254153`, `+442843778710`, `+447754071258`, `+442830800161`, `+442843798222`). Five unconfirmed or superseded Overture values were withheld: `andrew@rooneyfish.com` (unpublished on checked `rooneyfish.com` pages, which publish `sales@rooneyfish.com`), `+447414775098` (unpublished on checked `thegardenroomcafe.co.uk` pages), `+447454800554` (superseded by `+44 7479 051453` on `oceanautsdiving.com/pages/contact`), `+442844612266` (unpublished on checked `quoileyachtclub.com` pages, which publish Club Secretary `07795 152430`), and `+447841337734` (unpublished on checked `sirhanssloanecentre.co.uk` pages). No social approvals, deliverability tests, calls or mail. The [shortlist](../../nmddc-wave29-shortlist.md) distinguishes first-party contacts captured directly from live business pages (`sales@rooneyfish.com`, `+44 7479 051453`, `07795 152430`, `elizabeth@sirhanssloanecentre.co.uk`, `dean@shutterflyni.co.uk`). No buyer or outreach permission has been established.

## Reproduce from the repository root

```sh
p=research/demand/overture-2026-12-17/nmddc-wave29
python3 tools/pipeline/overture_contacts.py --baseline "$p/baseline.json" \
  --places "$p/places.jsonl" --manifest "$p/places.manifest.json" \
  --decisions "$p/decisions.json" --out-dir .scratch/wave29-replay
python3 - "$p/comparison.json" .scratch/wave29-replay/comparison.json <<'PYTHON'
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
