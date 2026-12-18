# NMDDC Wave 37 contact review · 17 December 2026

The pinned November 18 extract of 63,553 regional places (`.scratch/overture/nmddc-2026-11-18.jsonl`, `release 2026-11-18.0`) was queried after verifying its checksum. Discovery took names, websites, postcodes and `postcodes.io` coordinates only. The batch preparer froze 10 identities against `HEAD` (`aa093c14`) with empty contact fields before contact comparison or manual checks. This is a within-source exercise.

All ten shortlisted places matched (15 accepted records across 10 businesses, including Tollyrose Country House duplicate/landline pins on Hilltown Road, Doc's Newcastle flagship & Downpatrick branch, McShane & Co Newry & Kilkeel offices, and Precious Rocs duplicate Main Street pin; 2 explicitly rejected lookalike records preserved in `places.jsonl`: `399965d7-18a2-4573-8700-27e35476006c` McCann's Traditional Fish and Chips against Doc's Fish & Chips and `c6399441-c130-438c-a811-1d39a95abaeb` Ballymote Country House against Tollyrose Country House). Nine businesses supplied twelve confirmed phone numbers (`+442843726077`, `+447912175338`, `+442843723100`, `+442844616899`, `+442844615947`, `+447775350292`, `+442844614922`, `+442830266611`, `+442841762445`, `+442844821838`, `+442843725711`, `+442844835246`) and two supplied confirmed email addresses (`info@tollyrose.com`, `info@downcathedral.org`). Two unconfirmed Overture values were withheld: `+442830263342` on B Wilson & Sons (current live site publishes `028 3080 0170` and `bwilsonandsons@btconnect.com`) and `office@stpatricksgolfclub.com` on St Patrick's Golf Club (current live site publishes `pro@stpatricksgolfclub.com`). No social approvals, deliverability tests, calls or mail. The [shortlist](../../nmddc-wave37-shortlist.md) records verified first-party contacts captured directly from live business pages. No buyer or outreach permission has been established.

## Reproduce from the repository root

```sh
p=research/demand/overture-2026-12-17/nmddc-wave37
python3 tools/pipeline/overture_contacts.py --baseline "$p/baseline.json" \
  --places "$p/places.jsonl" --manifest "$p/places.manifest.json" \
  --decisions "$p/decisions.json" --out-dir .scratch/wave37-replay
python3 - "$p/comparison.json" .scratch/wave37-replay/comparison.json <<'PYTHON'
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
