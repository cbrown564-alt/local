# NMDDC Wave 30 contact review · 17 December 2026

The pinned November 18 extract of 63,553 regional places (`.scratch/overture/nmddc-2026-11-18.jsonl`, `release 2026-11-18.0`) was queried after verifying its checksum. Discovery took names, websites, postcodes and `postcodes.io` coordinates only. The batch preparer froze 10 identities against `HEAD` (`b3062cdb`) with empty contact fields before contact comparison or manual checks. This is a within-source exercise.

All ten shortlisted places matched (11 accepted records: two merged records for Kellys Golf Centre and one each for the remaining nine). Eight supplied confirmed emails (`sales@bradfor.co.uk`, `cranfieldbay@milneholidayparks.co.uk`, `orchardviolins@gmail.com`, `info@garypattersonarchitects.com`, `haughdentalcare@outlook.com`, `info@turleybros.com`, `thelittleshopofplants@gmail.com`, `info@bennettsjewellers.co.uk`) and nine supplied confirmed phones (`+442841738835`, `+442841765242`, `+442830250596`, `+442841773247`, `+447707014352`, `+442844881863`, `+442841764210`, `+442830266421`, `+447515906451`). Three unconfirmed or superseded Overture values were withheld: `info.newry@blueprintpizza.com` (live `blueprintpizza.com` publishes `info@blueprintpizza.com`), `info@kellysgolfnewry.com` (live `kellysgolfnewry.com` `mailto:` publishes `enquiries@kellysgolfcentre.com`), and `+442830264152` (unpublished on checked `bennettsjewellers.co.uk` pages). No social approvals, deliverability tests, calls or mail. The [shortlist](../../nmddc-wave30-shortlist.md) distinguishes first-party contacts captured directly from live business pages (`info@blueprintpizza.com`, `enquiries@kellysgolfcentre.com`, `joanne@thelittleshopofplants.co.uk`, `07725 807660`, `028 30 821230`). No buyer or outreach permission has been established.

## Reproduce from the repository root

```sh
p=research/demand/overture-2026-12-17/nmddc-wave30
python3 tools/pipeline/overture_contacts.py --baseline "$p/baseline.json" \
  --places "$p/places.jsonl" --manifest "$p/places.manifest.json" \
  --decisions "$p/decisions.json" --out-dir .scratch/wave30-replay
python3 - "$p/comparison.json" .scratch/wave30-replay/comparison.json <<'PYTHON'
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
