# NMDDC Wave 33 contact review · 17 December 2026

The pinned November 18 extract of 63,553 regional places (`.scratch/overture/nmddc-2026-11-18.jsonl`, `release 2026-11-18.0`) was queried after verifying its checksum. Discovery took names, websites, postcodes and `postcodes.io` coordinates only. The batch preparer froze 10 identities against `HEAD` (`33c33b32`) with empty contact fields before contact comparison or manual checks. This is a within-source exercise.

All ten shortlisted places matched (11 accepted records across 10 businesses, including both Newry and Kilkeel branches of Clanrye Veterinary Clinic; 2 explicitly rejected lookalike/earlier-name records preserved in `places.jsonl`: `769ea6b0-3cbf-4af2-bf6d-992010f8e533` The Carriage Rooms at Montalto Estate against The Carriage House Dundrum, and `9b156dc9-5df9-4f36-8c9e-6767f6b52274` earlier trading name Centred Soul - Coffee + Studio against Seasons Coffee + Studio). Eight businesses supplied nine confirmed phones (`+442844839348`, `+447878941177`, `+447815653599`, `+447411369486`, `+442897512722`, `+442830262820`, `+442841762282`, `+442844830305`, `+442830262695`). Two unpublished Overture landlines were withheld: `+442843751635` (unpublished on checked `carriagehousedundrum.com` pages, which publish `+44 (0)77 9374 4635` and `inbox@carriagehousedundrum.com`) and `+442830277190` (unpublished on checked `seasonscoffeestudio.com/contact`, which publishes `info@seasonscoffeestudio.com` only). No social approvals, deliverability tests, calls or mail. The [shortlist](../../nmddc-wave33-shortlist.md) records verified first-party contacts captured directly from live business pages. No buyer or outreach permission has been established.

## Reproduce from the repository root

```sh
p=research/demand/overture-2026-12-17/nmddc-wave33
python3 tools/pipeline/overture_contacts.py --baseline "$p/baseline.json" \
  --places "$p/places.jsonl" --manifest "$p/places.manifest.json" \
  --decisions "$p/decisions.json" --out-dir .scratch/wave33-replay
python3 - "$p/comparison.json" .scratch/wave33-replay/comparison.json <<'PYTHON'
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
