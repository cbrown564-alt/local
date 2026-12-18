# NMDDC Wave 38 contact review · 18 December 2026

The pinned November 18 extract of 63,553 regional places (`.scratch/overture/nmddc-2026-11-18.jsonl`, `release 2026-11-18.0`) was queried after verifying its checksum. Discovery took names, websites, postcodes and `postcodes.io` coordinates only. The batch preparer froze 10 identities against `HEAD` (`0a0ec7a4`) with empty contact fields before contact comparison or manual checks. This is a within-source exercise.

All ten shortlisted places matched (13 accepted records across 10 businesses, including The Posh Pig duplicate Marine Parade pin, Team Torres Newry duplicate Win Business Park pin, and Daly Park Newry & Lurgan offices; 3 explicitly rejected lookalike records preserved in `places.jsonl`: `1fe99cef-68b9-419f-a517-6ff8ff4ab8e0` Mourne Luxury Glamping against Tollymore Luxury Cabins, `1c7d6f7f-61fb-4805-b586-9190a027ef21` Appletree Dental Care against DentaMed Dental Care, and `39cba149-ea6f-455c-92e9-5ab54a5c9628` Bemac Joinery against Ballykeel Joinery). Nine businesses supplied ten confirmed phone numbers (`+442830261011`, `+447576915930`, `+442890131700`, `+447748300176`, `+447809146859`, `+442830267715`, `+442838324924`, `+442830898104`, `+442897562380`, `+447753571006`) and four supplied confirmed email addresses (`info@poshpigbistro.com`, `admin@elarapilates.com`, `info@newrydentamed.co.uk`, `shop@thomaskellys.co.uk`). Four unconfirmed Overture email values were withheld: `tollymorelogcabins@outlook.com` on Tollymore Luxury Cabins (live site publishes `info@tollymoreluxurycabins.com`), `newrymuaythai@gmail.com` on Team Torres Newry (live site publishes `TeamTorresHq@outlook.com`), `kevincollinspaints@hotmail.co.uk` on Kevin Collins Art Studio & Gallery (not published on checked live site; phone-first), and `daly@dalypark.com` on Daly Park Chartered Accountants (live site publishes named director and team emails including `darragh@dalypark.com`). No social approvals, deliverability tests, calls or mail. The [shortlist](../../nmddc-wave38-shortlist.md) records verified first-party contacts captured directly from live business pages. No buyer or outreach permission has been established.

## Reproduce from the repository root

```sh
p=research/demand/overture-2026-12-18/nmddc-wave38
python3 tools/pipeline/overture_contacts.py --baseline "$p/baseline.json" \
  --places "$p/places.jsonl" --manifest "$p/places.manifest.json" \
  --decisions "$p/decisions.json" --out-dir .scratch/wave38-replay
python3 - "$p/comparison.json" .scratch/wave38-replay/comparison.json <<'PYTHON'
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
