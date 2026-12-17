# NMDDC Wave 28 contact review · 17 December 2026

The pinned November 18 extract of 63,553 regional places (`.scratch/overture/nmddc-2026-11-18.jsonl`, `release 2026-11-18.0`) was queried after verifying its checksum. Discovery took names, websites, postcodes and `postcodes.io` coordinates only. The batch preparer froze 10 identities against `HEAD` (`de3ff9f8`) with empty contact fields before contact comparison or manual checks. This is a within-source exercise.

All ten shortlisted places matched (11 accepted records: two merged records for Tranquil Waters Day Spa, one each for the remaining nine). Nine supplied a confirmed phone (`+442843751480`, `+442841752091`, `+442830266526`, `+447876394647`, `+442830250900` & `+447731461058`, `+442830263032`, `+442844831043`, `+447825748658`, `+442844612563`) and seven supplied a confirmed email (`mourneluxuryglamping@gmail.com`, `info@murloughhouse.org`, `info@mackinsnewry.com`, `tranquilwatersdayspa6@gmail.com`, `info@mcwhirterthejeweller.com`, `info@rfkarate.com`, `funeral@seamusfitzsimons.co.uk`). Four unconfirmed or superseded Overture contacts were withheld: `+447857974478` (unpublished on checked `mourneluxuryglamping.com` pages), `christina.finnegan@btinternet.com` (superseded by `info@firstandlastbar.com` on `firstandlastbar.com`), `lisa@saintfieldphysiotherapy.com` (superseded by `info@activehealthsolutions.co.uk` on `saintfieldphysiotherapy.com`), and `josephine@idanceirish.com` (unpublished on checked `idanceirish.com` pages, which publish `Sales@idanceirish.com`). No social approvals, deliverability tests, calls or mail. The [shortlist](../../nmddc-wave28-shortlist.md) distinguishes first-party contacts captured directly from live business pages (`info@firstandlastbar.com`, `info@activehealthsolutions.co.uk`, `sales@idanceirish.com`). No buyer or outreach permission has been established.

## Reproduce from the repository root

```sh
p=research/demand/overture-2026-12-17/nmddc-wave28
python3 tools/pipeline/overture_contacts.py --baseline "$p/baseline.json" \
  --places "$p/places.jsonl" --manifest "$p/places.manifest.json" \
  --decisions "$p/decisions.json" --out-dir .scratch/wave28-replay
python3 - "$p/comparison.json" .scratch/wave28-replay/comparison.json <<'PYTHON'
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
