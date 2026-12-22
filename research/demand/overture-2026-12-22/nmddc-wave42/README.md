# NMDDC Wave 42 contact review · 22 December 2026

The pinned November 18 extract of 63,553 regional places (`release 2026-11-18.0`, bbox `-6.65 54.0 -5.4 54.65`) was queried after verifying its checksum. Discovery took names, websites, postcodes and `postcodes.io` coordinates only. The batch preparer froze 10 identities against `HEAD` (`59cc9ffb`) with empty contact fields before contact comparison or manual checks. This is a within-source exercise.

All ten shortlisted places matched: 14 accepted records across 10 businesses, with extra pins for Lowden Guitars (three), Crilly's Sweets (two) and Studio Twenty Three (two). One record is preserved in `places.jsonl` as an explicit rejection: `786aa383-750e-4e2e-bc06-bc1752e6828a` Timoneys Travel, a travel agent whose record carries the ice cream shop's website by mistake.

Eight businesses supplied a phone number that their live site confirms. Two supplied a confirmed email address. Four contacts were withheld:

- `quarryhillchurch@gmail.com` — the live site publishes `info@quarryhillchurch.com`.
- `timoneys99@yahoo.co.uk` — on none of the checked live pages, so Timoneys is phone-first.
- `+447888145477` for Sweet Dreamzzz — the live site publishes `+353 87 162 6795`.
- `+442890028960` for Studio Twenty Three — on none of the checked live pages, so the concept is email-first with no phone.

Six businesses publish an email on their own sites that Overture does not carry: Lowden Guitars, Quarry Hill Church, Crilly's Sweets, James G Miles, Palmers Moulding and Nigel Jamison Garden Design. Kieran Watson's site prints an email that misspells its own domain, so none is used.

Address differences, each settled by the live site: Quarry Hill Church (pin 22, live 56), Sweet Dreamzzz (pin 29, live 29B) and Kieran Watson (pin `BT35 6BE`, live `BT35 6AS`). The three Lowden pins give three street addresses and the checked live pages give none, so the concept shows Downpatrick only. Palmers Moulding says only that it is based in Newry, so its pin's street address is not shown.

No social approvals, deliverability tests, calls or mail. The [shortlist](../../nmddc-wave42-shortlist.md) records the first-party contacts. No buyer or outreach permission has been established.

## Reproduce from the repository root

```sh
p=research/demand/overture-2026-12-22/nmddc-wave42
python3 tools/pipeline/overture_contacts.py --baseline "$p/baseline.json" \
  --places "$p/places.jsonl" --manifest "$p/places.manifest.json" \
  --decisions "$p/decisions.json" --out-dir .scratch/wave42-replay
python3 - "$p/comparison.json" .scratch/wave42-replay/comparison.json <<'PYTHON'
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
