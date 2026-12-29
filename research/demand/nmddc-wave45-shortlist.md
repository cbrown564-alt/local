# Wave 45 · County Down · 29 December 2026

| Primary source | Area | Contact or booking | Services or location | Tool | Preview |
|---|---|---|---|---|---|
| [Cloughoge Dental](https://cloughogedental.com/) | Newry | [028 3026 6162](tel:02830266162) | 51C Forkhill Road, Cloughoge | Plan a visit | /for/cloughoge-dental-w45a/ |
| [BT35 Physiotherapy & Pilates](https://www.bt35physioandpilates.com/) | Newry | [Book online](https://bt35-physiotherapy-and-pilates.uk2.cliniko.com/bookings) | Physiotherapy and Pilates | Find a session | /for/bt35-physio-w45b/ |
| [Thompson Tyres & Alloys](https://www.thompsontyres.co.uk/) | Newry | [028 3026 2007](tel:02830262007) | Newry and Banbridge | Find a depot | /for/thompson-tyres-w45c/ |
| [Bella Rosa Cottage](https://bellarosacottagebeautyandspa.com/) | Newry | [Contact the spa](https://bellarosacottagebeautyandspa.com/contact-us) | Beauty and spa | Make time | /for/bella-rosa-cottage-w45d/ |
| [William Baird Butchers](https://www.williambairdbutchers.com/) | Newry | [Contact us](https://www.williambairdbutchers.com/contact-us) | Canal Street · Third generation butchers | Plan a roast | /for/william-baird-w45e/ |
| [Kali Yoga](https://www.kaliyoganewry.com/) | Newry | [Book a class](https://www.kaliyoganewry.com/booking-calendar/sunday-yoga-9-30am) | Newry Massage and Wellness Centre | Plan Sunday | /for/kali-yoga-w45f/ |
| [Derrylecka Bedding & Furniture](https://www.derryleckabedding.com/) | Newry | [Browse beds](https://www.derryleckabedding.com/bedroom-collection) | Family furniture showroom | Check the fit | /for/derrylecka-bedding-w45g/ |
| [Kindale Fly Fishing](https://www.kindaleflyfishing.co.uk/) | Dromore | [Shop materials](https://www.kindaleflyfishing.co.uk/) | Fly tying materials · Co. Down | At the vice | /for/kindale-fly-fishing-w45h/ |
| [The Heights & Hollows](https://www.theheightsandhollows.com/) | Saul | [Check dates](https://www.theheightsandhollows.com/#search) | Farmhouse stays · County Down | Count us in | /for/heights-and-hollows-w45i/ |
| [Hollymount Cottage](https://www.hollymountcottage.com/) | Downpatrick | [Ask about dates](https://www.hollymountcottage.com/contact/) | Two doubles · Two singles | Plan a day | /for/hollymount-cottage-w45j/ |

## Selection and limits

Screened identities against the local inventory. Excluded existing designs and same-operator hits including Clark Hill, Church Lane and Whitethorn. The 19 remaining candidates use the regional Overture Maps 2026-11-18.0 index for discovery and matching. This is circular evidence. Recorded postcode-only matches in prospects.json. No new contacts approved and no outreach. Held nine candidates with inaccessible, parked or less suitable sites.

Checked the linked first-party pages for services and booking or contact paths. Use the live site for times, fees and availability. Hollymount uses the discovery area for grouping, as does Saul under Downpatrick. No street-level directions inferred. Planning tools are local estimates, never clinical advice or reservations. Confirm details before outreach.

Replay from the repository root

```sh
d=research/demand/overture-2026-12-29/nmddc-wave45
python tools/pipeline/overture_contacts.py --baseline $d/baseline.json --places $d/places.jsonl --decisions $d/decisions.json --out-dir .scratch/replay45
```
