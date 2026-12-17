# NMDDC Wave 32 contact review · 17 December 2026

The pinned November 18 extract of 63,553 regional places (`.scratch/overture/nmddc-2026-11-18.jsonl`, `release 2026-11-18.0`) was queried after verifying its checksum. Discovery took names, websites, postcodes and `postcodes.io` coordinates only. The batch preparer froze 10 identities against `HEAD` (`cf7a78b8`) with empty contact fields before contact comparison or manual checks. This is a within-source exercise.

All ten shortlisted places matched (10 accepted records; 2 explicitly rejected lookalike/umbrella records preserved in `places.jsonl`: separate Comber branch `d9bdd736-38a0-45b1-8f1b-2e4c0296444c` for Pheasants Hill Farm Shop in `BT23 5YH` outside NMDDC, and higher-scoring regional tourism umbrella `c61372d6-caa9-4f78-8ed1-60b544757493` for Visit Mourne Gullion Strangford against Down Arts Centre). Eight supplied confirmed emails (`info@pheasantshillfarm.com`, `info@murdockhardwood.com`, `booking@slievemoylecottages.com`, `downpatrickgolfcentre@gmail.com`, `downartscentre@nmandd.org`, `info@georgegrahamandsons.co.uk`, `southdownfootclinic@gmail.com`, `cmrepair@hotmail.co.uk`) and nine supplied confirmed phones (`+442844617246`, `+442830261011`, `+442844832657`, `+447767844377`, `+443301374014`, `+442841764242`, `+442841258110`, `+442844811435`, `+442843723924`). Three unconfirmed or non-verbatim Overture values were withheld: `+442844881690` (unpublished on checked `slievemoylecottages.com` pages, which direct enquiries by email), `ajscrossgar@yahoo.com` (unpublished on checked `ajsdinercrossgar.co.uk` pages, which publish phone `028 4483 2657` only), and `essencehealthstore@gmail.com` (live `essencehealthstore.com/contact-us/` explicitly publishes `essencehealthstore@googlemail.com`). No social approvals, deliverability tests, calls or mail. The [shortlist](../../nmddc-wave32-shortlist.md) records verified first-party contacts captured directly from live business pages (including `essencehealthstore@googlemail.com` and `info@southdownfootclinic.com`). No buyer or outreach permission has been established.

## Reproduce from the repository root

```sh
p=research/demand/overture-2026-12-17/nmddc-wave32
python3 tools/pipeline/overture_contacts.py --baseline "$p/baseline.json" \
  --places "$p/places.jsonl" --manifest "$p/places.manifest.json" \
  --decisions "$p/decisions.json" --out-dir .scratch/wave32-replay
python3 - "$p/comparison.json" .scratch/wave32-replay/comparison.json <<'PYTHON'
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
