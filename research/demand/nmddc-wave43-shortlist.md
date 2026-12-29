# NMDDC Wave 43 · 29 December 2026

| Business | Concept | Unlisted route | Location | Telephone | Visitor tool | Source |
|---|---|---|---|---|---|---|
| Cunninghams Fresh Flowers & Garden Centre | cunninghams-flowers | /for/cunninghams-flowers-w43a/ | 8 Old Road, Dundrum | 028 4375 1991 | Pick a palette | https://www.facebook.com/CunninghamsFlowersDundrum/ |
| Doran Kitchens | doran-kitchens | /for/doran-kitchens-w43b/ | 62 Dromintee Road, Newry | 028 3084 8917 | Plan a consultation | https://www.dorankitchens.com/ |
| Fairbairn Opticians | fairbairn-opticians | /for/fairbairn-opticians-w43c/ | 6 Sugar Island, Newry | 028 3026 5200 | Find a service | https://fairbairnopticians.com/ |
| Santa’s Cottage | santas-cottage | /for/santas-cottage-w43d/ | 59 Sandbank Road, Newry | 028 4177 2052 | Pack for your visit | https://santascottage.co.uk/ |
| CamperHire4U | camperhire4u | /for/camperhire4u-w43e/ | 48 Concession Road, Crossmaglen | Contact form | Find a motorhome | https://camperhire4u.com/ |
| Armatile | armatile-newry | /for/armatile-newry-w43f/ | Ballinacraig Way, Newry | 028 3026 6021 | Measure a surface | https://www.armatile.com/newry-showroom |
| Hot Yoga with Ella | hot-yoga-with-ella | /for/hot-yoga-with-ella-w43g/ | Unit 4, 13 Central Promenade, Newcastle | 07469 626579 | Choose your class | https://hotyogawithella.co.uk/timetable |
| Derek Smyth Photography | derek-smyth-photography | /for/derek-smyth-photography-w43h/ | Warrenpoint, County Down | 07548 916593 | Browse by county | https://www.dereksmythphotography.com/ |
| Pizza Paddle | pizza-paddle | /for/pizza-paddle-w43i/ | Greenbank Service Area, Warrenpoint Road, Newry | 028 3027 9472 | Size up your order | https://pizzapaddle.touchtakeaway.net/menu |
| Bobby Hanna Kitchens | bobby-hanna-kitchens | /for/bobby-hanna-kitchens-w43j/ | 44 Ballinran Road, Kilkeel | 07921 176144 | Build a room brief | https://www.bobbyhannakitchens.co.uk/ |


## Opening screens

These previews use AI-generated illustrations. Each links to the full-size share card.

| | |
|---|---|
| [![Cunninghams](../../public/media/portfolio/cunninghams-flowers.webp)](../../public/media/og/cunninghams-flowers.jpg) | [![Doran Kitchens](../../public/media/portfolio/doran-kitchens.webp)](../../public/media/og/doran-kitchens.jpg) |
| [![Fairbairn Opticians](../../public/media/portfolio/fairbairn-opticians.webp)](../../public/media/og/fairbairn-opticians.jpg) | [![Santa’s Cottage](../../public/media/portfolio/santas-cottage.webp)](../../public/media/og/santas-cottage.jpg) |
| [![CamperHire4U](../../public/media/portfolio/camperhire4u.webp)](../../public/media/og/camperhire4u.jpg) | [![Armatile](../../public/media/portfolio/armatile-newry.webp)](../../public/media/og/armatile-newry.jpg) |
| [![Hot Yoga with Ella](../../public/media/portfolio/hot-yoga-with-ella.webp)](../../public/media/og/hot-yoga-with-ella.jpg) | [![Derek Smyth](../../public/media/portfolio/derek-smyth-photography.webp)](../../public/media/og/derek-smyth-photography.jpg) |
| [![Pizza Paddle](../../public/media/portfolio/pizza-paddle.webp)](../../public/media/og/pizza-paddle.jpg) | [![Bobby Hanna](../../public/media/portfolio/bobby-hanna-kitchens.webp)](../../public/media/og/bobby-hanna-kitchens.jpg) |

## Evidence and limits

Identity discovery used the 18 candidate names, domains and postcodes in [the batch](overture-2026-12-29/nmddc-wave43/prospects.json) from the November regional pool. The empty contact baseline is for matching only. No incremental contact claims. Postcode-only collisions are distinct operators as recorded there. Killowen and Willowtree already had designs and were excluded. Mill Yard publishes a Hillsborough address. Several other domains were unavailable or inconclusive.

Cunninghams Fresh Flowers & Garden Centre's old domain now promotes gambling. Exclude it. Its Facebook search listing and [Yell](https://www.yell.com/biz/cunninghams-flowers-newcastle-10902551/) corroborate Dundrum. Use telephone enquiries. The yoga domain now identifies Hot Yoga with Ella at 13 Central Promenade. Use the matching current record and [class guide](https://hotyogawithella.co.uk/classes), not the Downpatrick pin. Derek Smyth's gallery links lead to the original photographs. The illustrations show only a wall and print materials.

Doran visits are by appointment. Fairbairn and Armatile are Newry branches. Santa’s Cottage availability stays with the official booking system. CamperHire4U publishes daily 08:00–17:00 [contact hours](https://camperhire4u.com/contact-us/) and [collection address](https://camperhire4u.com/terms/). Pizza Paddle lists Sun–Wed 17–21, Thu 16–21:30, Fri–Sat 15–21:30. Delivery wording conflicts, so offer collection only. [Bobby Hanna Kitchens](https://www.bobbyhannakitchens.co.uk/Home/Contact) confirms the Kilkeel address. Other hours are omitted. No orders, reservations or outreach made.

Replay from repository root with Python and the pinned ten-record subset. The manifest includes the regional digest. No social URLs approved for outreach.

```sh
D=research/demand/overture-2026-12-29/nmddc-wave43/
python tools/pipeline/overture_contacts.py --baseline ${D}baseline.json --places ${D}places.jsonl --decisions ${D}decisions.json --out-dir .scratch/w43-replay
```
