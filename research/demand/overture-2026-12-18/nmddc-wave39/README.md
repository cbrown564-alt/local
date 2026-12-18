# NMDDC Wave 39 contact review · 18 December 2026

The pinned November 18 extract of 63,553 regional places (`.scratch/overture/nmddc-2026-11-18.jsonl`, `release 2026-11-18.0`) was queried after verifying its checksum. Discovery took names, websites, postcodes and `postcodes.io` coordinates only. The batch preparer froze 10 identities against `HEAD` (`ab149b19`) with empty contact fields before contact comparison or manual checks. This is a within-source exercise.

All ten shortlisted places matched (13 accepted records across 10 businesses, including the Tony's Chippy brand pin for TS Foods and duplicate pins for BHP Accountants and Camlough Dental Practice; 4 explicitly rejected lookalike/neighbour records preserved in `places.jsonl`: `9f2fbd97-f17a-477d-8361-e68cdfaebb73` Golf Links Valeting against Golf Links House, `6b2d2e0f-e052-40c8-98e1-0c7e96c9321a` Bmc Accountants Ltd against BHP Accountants LTD, `837dbebf-0e21-43d6-8ecf-178dc47af49c` Camlough Pharmacy against Camlough Dental Practice, and `2e7417fb-7bdf-4656-b703-311a9a771b06` D C Tyres and Exhaust against Jess Tyres & Auto). Nine businesses supplied nine confirmed phone numbers (`+442843778227`, `+442843722054`, `+442897568481`, `+447821453199`, `+447745555096`, `+442830833338`, `+442830838585`, `+442830264126`, `+442897561301`) and five supplied confirmed email addresses (`info@tsfoods.co.uk`, `info@t1.fitness`, `info@ghmusicschool.com`, `adrian@bhpaccountantsltd.com`, `bridgeendbikes@btconnect.com`). Four unconfirmed Overture email values were withheld: `sales@tsfoods.co.uk` on TS Foods (live site publishes `info@tsfoods.co.uk`), `manager@globaladventureplay.com` on Global Adventure Play (no email published on checked live site; phone-first), `info@camloughdental.com` on Camlough Dental Practice (live site publishes `info@camloughdental.co.uk`), and `chris@jesslimited.com` on Jess Tyres & Auto (live site publishes `info@Jesslimited.com`). No social approvals, deliverability tests, calls or mail. The [shortlist](../../nmddc-wave39-shortlist.md) records verified first-party contacts captured directly from live business pages. No buyer or outreach permission has been established.

## Reproduce from the repository root

```sh
p=research/demand/overture-2026-12-18/nmddc-wave39
python3 tools/pipeline/overture_contacts.py --baseline "$p/baseline.json" \
  --places "$p/places.jsonl" --manifest "$p/places.manifest.json" \
  --decisions "$p/decisions.json" --out-dir .scratch/wave39-replay
python3 - "$p/comparison.json" .scratch/wave39-replay/comparison.json <<'PYTHON'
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
