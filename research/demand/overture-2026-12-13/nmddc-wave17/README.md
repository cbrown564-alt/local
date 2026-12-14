# NMDDC Wave 17 contact review · 13 December 2026

Initial identities came from local project research and business domains. The baseline froze 22 names after checking for existing concepts, before manual contact research. The ten shortlisted identities received a full review. The other twelve remain unreviewed in the comparison. Gains refer to this baseline only.

The November 18 release returned 63,553 places in the regional rectangle in 27 seconds. Nine shortlisted identities matched. Six gained a first email and five a first phone, across six businesses. All eleven additions appeared on current first-party pages. Allow roughly four minutes for this pass including source checks, about 22 seconds elapsed per accepted value with concurrent retrieval. This is an estimate, not staff time.

- Keep Hillen, Lick, Royal County Down, Killeavy and Mourne Fishbox on their published channels. Use the general Killeavy desk for tea, not the spa.
- NCC's general inbox matched. Use the separately published bookings address for venue hire.
- South Down Signs had the same phone already. Its published email was found manually.
- Hold three uncorroborated numbers for Mourne Dew, Newry City and NCC. Both Gadget Xchange candidates point to Banbridge. Use the two local branches listed on its website.
- No social account approved. No mailbox, dial or outreach tests. A buyer, demand and permission to contact remain unconfirmed for all ten.

## Reproduce from the repository root

```sh
p=research/demand/overture-2026-12-13/nmddc-wave17
python3 tools/pipeline/overture_contacts.py --baseline "$p/baseline.json" \
  --places "$p/places.jsonl" --decisions "$p/decisions.json" --out-dir .scratch/wave17-replay
python3 - "$p/comparison.json" .scratch/wave17-replay/comparison.json <<'PYTHON'
import json, sys
from pathlib import Path
original, replay = (json.loads(Path(path).read_text()) for path in sys.argv[1:])
for result in (original, replay):
    del result["generated_at"]
assert original == replay
print("Replay matches")
PYTHON
```

The eleven selected records reproduce every per-business result of the full regional run. They cannot reconstruct candidate discovery for the other twelve. The manifest contains the original bounding box, query, unabridged source hash and subset selection. The complete contact checks and resolution notes are alongside it. Do not use the unfiltered records as a contact list.

## Attribution

© Overture Maps Foundation and contributing providers. This selection from [Places](https://docs.overturemaps.org/attribution/#places) preserves provider metadata, GERS IDs and contact arrays. The repository downloader omits geometry and supplies approximate bbox centres. The comparison normalises contacts and applies explicit review decisions recorded in the accompanying file. See the accompanying repository licences for [Meta, Microsoft, BrightQuery and Overture metadata](../../overture-2026-12-10/licenses/CDLA-Permissive-2.0.txt) and [Foursquare](../../overture-2026-12-10/licenses/Apache-2.0.txt) including the [Foursquare notice](../../overture-2026-12-10/licenses/Foursquare-NOTICE.txt). Retain these texts with redistributed data.
