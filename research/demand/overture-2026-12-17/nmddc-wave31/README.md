# NMDDC Wave 31 contact review · 17 December 2026

The pinned November 18 extract of 63,553 regional places (`.scratch/overture/nmddc-2026-11-18.jsonl`, `release 2026-11-18.0`) was queried after verifying its checksum. Discovery took names, websites, postcodes and `postcodes.io` coordinates only. The batch preparer froze 10 identities against `HEAD` (`30af9014`) with empty contact fields before contact comparison or manual checks. This is a within-source exercise.

All ten shortlisted places matched (13 accepted records: two merged records each for Greenhill YMCA, David McConkey Floral Couture and Kilkeel Aluminium & Stainless Engineering, and one each for the remaining seven). Eight supplied confirmed emails (`info@prephouse.co.uk`, `waringbank107@gmail.com`, `info@donardbar.co.uk`, `bookings@greenhill-ymca.org`, `info@davidmcconkey.co.uk`, `mastersonopticians@outlook.com`, `engineering@kase.co.uk`, `info@ballycruttlefarm.com`) and nine supplied ten confirmed phones (`+442844831837`, `+447803950333`, `+442843722614`, `+442843723172`, `+447767494568`, `+442897561117`, `+442844616411`, `+442830262564`, `+442841762308`, `+447738116580`). Three unconfirmed or superseded Overture values were withheld: `sales@erthengineering.com` (live `erthengineering.co.uk` publishes `sales@erthengineering.co.uk` and `office@erthengineering.co.uk`), `+442841738065` (unpublished on checked `waringbank.com` pages, which publish `077 4565 2126`), and `nicola@scullionandgreen.com` (unpublished on checked `scullionandgreen.com` pages, which publish `mail@scullionandgreen.com`). No social approvals, deliverability tests, calls or mail. The [shortlist](../../nmddc-wave31-shortlist.md) distinguishes first-party contacts captured directly from live business pages (`sales@erthengineering.co.uk`, `office@erthengineering.co.uk`, `028 44 811211`, `028 44 811992`, `077 4565 2126`, `mail@scullionandgreen.com`, `077 0715 1141`, `07421 263457`). No buyer or outreach permission has been established.

## Reproduce from the repository root

```sh
p=research/demand/overture-2026-12-17/nmddc-wave31
python3 tools/pipeline/overture_contacts.py --baseline "$p/baseline.json" \
  --places "$p/places.jsonl" --manifest "$p/places.manifest.json" \
  --decisions "$p/decisions.json" --out-dir .scratch/wave31-replay
python3 - "$p/comparison.json" .scratch/wave31-replay/comparison.json <<'PYTHON'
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
