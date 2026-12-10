# NMDDC Wave 8 Concept Shortlist (30 November 2026)

Ten live-verified, actively trading Newry, Mourne and Down District Council (NMDDC) businesses selected for Wave 8 of the Mourne Made concept portfolio. Every website, contact detail, address, and WGS84 coordinate below was live-checked on **30 November 2026**.

Wave 8 expands the portfolio from **124 to 134 bespoke concept sites**, covering **8 settlements** (Strangford, Castlewellan, Newry, Rathfriland, Mayobridge, Rostrevor, Annalong, and Kilkeel — introducing **Mayobridge** and historic Annalong granite masonry to the portfolio) across **10 distinct sectors**.

---

## Wave 8 Roster

| # | Business | Slug | Private Outreach URL | Town & Postcode | Coordinates (WGS84) | Live Website & Verified Fault | Direct Contacts |
|---|---|---|---|---|---|---|---|
| 1 | **Strangford Boat Excursions** | `strangford-boat-excursions` | `/for/strangford-boats-s8b4/` | Strangford, `BT30 7ND` | `54.3712, -5.5540` | `strangfordboatexcursions.com` — 160-character sentence `<title>`, 3 `<nav>` blocks, and omits phone, email, and quay address from the homepage | `07837 809629` · `info@strangfordboatexcursions.com` · 16 The Square / Main Quay, Strangford |
| 2 | **Hillyard House Hotel** | `hillyard-house-hotel` | `/for/hillyard-house-h8c2/` | Castlewellan, `BT31 9DX` | `54.2612, -5.9404` | `hillyard-house.co.uk/index.html` — leaks raw `-->` HTML comments twice (`Hillyard House ... -->` and `Book To --> stay`) around live ResDiary (`32999`), NetAffinity rooms, and VoucherConnect | `028 4377 1010` · `reception@hillyardhospitality.com` · 1–5 Castle Avenue, Castlewellan |
| 3 | **Jack Murphy Jewellers** | `jack-murphy-jewellers` | `/for/jack-murphy-j8m6/` | Newry, `BT34 1AF` | `54.1755, -6.3375` | `jackmurphyjewellers.com` — 774 KB bloated page leaking raw markup, broken `/pages/contact-us` 404, and opens with empty-cart boilerplate before showcasing its Hill Street jewellery & Golden Heritage Claddagh atelier | `028 3026 3379` · `ecommerce@jackmurphyjewellers.com` · 63–65 Hill Street, Newry · Mon–Sat 09:30–17:30 |
| 4 | **George Preston Florist** | `george-preston-florist` | `/for/george-preston-g8f3/` | Newry, `BT35 6HT` | `54.1782, -6.3396` | `george-preston.com` — 736 KB bloated Shopify storefront with 3 insecure `http://` links, broken `/pages/contact` 404, and duplicated category nav hiding same-day Sugar Island floristry and curated Irish gifts | `028 3026 2171` · `sales@george-preston.com` · 7 Sugar Island, Newry |
| 5 | **The Homeland Diner** | `the-homeland-diner` | `/for/homeland-diner-h8r5/` | Rathfriland, `BT34 5DG` | `54.2368, -6.1592` | `homelanddiner.co.uk` — repeats its entire navigation **8 times** (`navs:8`) across the top of the page around eat-in diner classics, evening bistro, and outside catering | `028 4063 1722` · `hello@homelanddiner.co.uk` · 16B Downpatrick Street, Rathfriland |
| 6 | **Michael Walsh Physio** | `michael-walsh-physio` | `/for/michael-walsh-m8p9/` | Mayobridge, `BT34 2HF` | `54.2185, -6.2235` | `walshphysio.com` — ships zero `<nav>` semantic landmarks and leads its homepage with `"MY CART No products in cart."` above physiotherapy, strength & conditioning, and athlete profiling | `028 3085 1993` · `info@walshphysio.com` · 8B Carnany Road, Mayobridge |
| 7 | **East Coast Adventure** | `east-coast-adventure` | `/for/east-coast-e8a7/` | Rostrevor, `BT34 3DP` | `54.1352, -6.1965` | `eastcoastadventure.com` — redirects its primary domain straight to unbranded `eastcoastadventure-2.myshopify.com`, serves an insecure `http://` logo URL, and prints `"Your cart is empty"` twice | `028 4173 8516` · `info@eastcoastadventure.com` · 34 Lower Knockbarragh Road, Rostrevor |
| 8 | **A. Robinson & Son** | `a-robinson-stone` | `/for/a-robinson-r8s4/` | Annalong, `BT34 4TR` | `54.1076, -5.8972` | `arobinson.co.uk` — blocks automated requests and social link previews behind a hard LiteSpeed `403 Forbidden` wall, hiding Annalong's long-standing Mourne granite, marble & slate stonemasons | `028 4376 8213` · 14 Main Street, Annalong |
| 9 | **Strangford Coffee Roastery** | `strangford-coffee-roastery` | `/for/strangford-coffee-s8c3/` | Strangford Lough, `BT30` | `54.3700, -5.6400` | `strangfordcoffeeroastery.com` — 430 KB bloated Shopify page with insecure `http://` logo reference, duplicated navs, and promotional banner stack ahead of its County Down small-batch roasting story | `info@strangfordcoffeeroastery.com` · Strangford Lough, County Down · `strangfordcoffeeroastery.com` |
| 10 | **NearyNógs Stoneground Chocolate** | `nearynogs-chocolate` | `/for/nearynogs-n8c6/` | Kilkeel, `BT34 4SW` | `54.0612, -5.9780` | `nearynogs.com` — times out / stalls on standard HTTP fetches (`aborted >8s`), hindering link previews and slow-connection mobile visitors looking for Mourne Coast craft bean-to-bar chocolate & tours | `07979 867437` · 19 Ballymaderfy Road, Kilkeel · Mon–Sat 10:00–17:00 |

---

## Bespoke System Features Built in Wave 8

- **Interactive Trade Tools (5 concepts):**
  - `SbeVoyagePicker.astro` (`strangford-boat-excursions`): Strangford Narrows Wildlife, Whirlpool & Castles, Private Charter, and Isle of Man TT Crossings picker.
  - `GpfBouquetPlanner.astro` (`george-preston-florist`): Same-Day Bouquets (order before 10am), Weddings & Events, Funeral & Sympathy Tributes, and Curated Irish Gifts planner.
  - `MwpTrackPicker.astro` (`michael-walsh-physio`): Physiotherapy & Injury Rehab, Strength & Conditioning, Athlete Profiling & Testing, and Group Class Timetable switcher.
  - `EcaAdventureBuilder.astro` (`east-coast-adventure`): Outdoor Activities, Revive Saunas, Mountain Lodge Stays, and Youth, Schools & Gaisce planner.
  - `ArStoneSpec.astro` (`a-robinson-stone`): Mourne Granite Masonry, Heritage Restoration, Architectural Stonework, and Kitchen & Work Surfaces specifier.
- **Native `<dialog>` `SpecimenSheet` Guides (5 concepts):**
  - `hillyard-house-hotel` (`#hh-dining-sheet`), `jack-murphy-jewellers` (`#jm-atelier-sheet`), `the-homeland-diner` (`#hd-menus-sheet`), `strangford-coffee-roastery` (`#sc-roast-sheet`), `nearynogs-chocolate` (`#nn-craft-sheet`).
- **Selective Visual Preview Dropdowns (3 multi-family concepts):**
  - `hillyard-house-hotel` (`Stay & Dine ▾`), `jack-murphy-jewellers` (`Collections ▾`), `george-preston-florist` (`Flowers ▾`).
- **Live UK Opening Hours (`VERIFIED_SCHEDULES` in `concept-polish.ts`):**
  - `jack-murphy-jewellers` (`.jm-hours-list`), `nearynogs-chocolate` (`.nn-hours-list`).
- **WGS84 `LocalAreaMap` on all 10 concepts** (with `showFerry={true}` on `strangford-boat-excursions` and `strangford-coffee-roastery`).
- **20 AI-generated editorial visualisations** (2 per business, processed into `.jpg`, `-1265.webp`, and `-640.webp`), logged in `research/image-provenance.md` and visibly disclosed in `<figcaption>` and `bannerNote`.
- **10 bespoke 1200×630 OG social cards** (`public/media/og/<slug>.jpg`).

## Contact enrichment — 10 December 2026

The [Overture pilot](overture-2026-12-10/README.md) found an additional
published route for **NearyNógs**: `general@nearynogs.com`, confirmed on its
[returns/exchanges page](https://www.nearynogs.com/pages/returns-exchanges).
It is a customer-service/returns inbox, not a verified decision-maker contact.
This fills the email gap in the prior repo records. Other new alternatives
remain explicitly withheld in the pilot until current use is established.
