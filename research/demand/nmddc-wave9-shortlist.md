# NMDDC Wave 9 — Ten Live-Verified Independent Business Concepts

**Audit date:** 9 December 2026  
**District:** Newry, Mourne and Down District Council (100% verified via `api.postcodes.io`)  
**Scope:** 10 brand-new independent SME concepts expanding the active portfolio from 133 to 143 concepts across 9 settlements and 10 distinct sectors. Every address, postcode, telephone number, first-party email, named service/partner, and opening schedule was extracted verbatim from each business's own live website on 9 December 2026.

| # | Business | Slug | Private Route | Settlement | Sector | Live Website | Coords (WGS84) |
|---|---|---|---|---|---|---|---|
| 1 | Annett's Garden Centre | `annetts-garden-centre` | `/for/annetts-garden-a9g4/` | Warrenpoint | Garden Centre, Nursery & Cafe | `https://annettsgardencentre.co.uk/` | `54.108162, -6.235031` |
| 2 | Lawson Dental | `lawson-dental` | `/for/lawson-dental-l9d2/` | Ballynahinch (+ Banbridge & Comber) | Family & Cosmetic Dentistry | `https://www.lawsondental.co.uk/` | `54.403360, -5.896179` |
| 3 | Walsh's Pharmacy | `walshs-pharmacy` | `/for/walshs-pharmacy-w9p7/` | Warrenpoint | Independent Community Pharmacy | `https://walshs-pharmacy.com/` | `54.100540, -6.252737` |
| 4 | King's Inn Hotel | `kings-inn-castlewellan` | `/for/kings-inn-k9c5/` | Castlewellan | Historic Hotel, Bar & Restaurant | `https://www.kingsinncastlewellan.com/` | `54.256625, -5.944451` |
| 5 | Bedwin Soft Furnishings | `bedwin-soft-furnishings` | `/for/bedwin-kilkeel-b9s3/` | Kilkeel (+ Banbridge) | Bespoke Curtains, Blinds & Fabrics | `https://www.bedwinsoftfurnishing.com/` | `54.067474, -6.029490` |
| 6 | J.W. McCall | `jw-mccall` | `/for/jw-mccall-j9m8/` | Clough, Downpatrick (+ Carryduff) | Tiles, Bathrooms & Timber Supplies | `https://www.jwmccall.com/` | `54.285054, -5.838574` |
| 7 | Finney's Pram & Nursery Specialist | `finneys-newry` | `/for/finneys-newry-f9n6/` | Newry | Independent Pram & Nursery Retail | `https://finneysnewry.com/` | `54.172835, -6.337795` |
| 8 | SMM Chartered Accountants | `smm-saintfield` | `/for/smm-saintfield-s9a1/` | Saintfield | Chartered Accountants & Tax Advisors | `https://www.smmsaintfield.com/` | `54.460184, -5.834224` |
| 9 | Bessbrook Veterinary Clinic | `bessbrook-vet-clinic` | `/for/bessbrook-vet-b9v4/` | Bessbrook | Independent Veterinary & Referral Clinic | `https://www.bessbrookvet.co.uk/` | `54.195372, -6.395638` |
| 10 | Ardglass Marina | `ardglass-marina` | `/for/ardglass-marina-a9m2/` | Ardglass | Deep-Water Marina & Motorhome Park | `https://ardglassmarina.com/` | `54.259979, -5.606772` |

## Live First-Party Fact Audit & Observed Website Faults

### 1. Annett's Garden Centre (Warrenpoint)
- **Verified facts:** 37 Rath Road, Warrenpoint, Co. Down, BT34 3RX · Tel `028 4177 3237` · Family-run garden centre in the foothills of the Mourne Mountains · On-site partners: **The Garden Room** (cafe & coffee shop at entrance), **The Aviary** (opened 2021 — faux flowers, fine gifts, indoor plants, pots & artificial topiary), **Source Your Garden** (bare-root & ornamental shrubs, hedging & trees), **UniquePlants** (plantscaping & specimen tree consultancy), **Annett Landscaping**. Gift vouchers printed in store & posted next working day. Mon–Sat 8:00am–6:00pm (Sunday hours are contradictory on the live footer, so visitors are invited to confirm Sunday opening by phone).
- **Live website faults:** Raw HTML comment closings (`-->`) leak visibly across the header and footer; footer prints two contradictory Sunday schedules (`Sunday: 2:00pm to 6:00pm` directly above `Sunday: Garden Centre Closed. Cafe Open: 9am-5pm`); `/contact-us/` and `/about-us/` return 404.

### 2. Lawson Dental (Ballynahinch, Banbridge & Comber)
- **Verified facts:** Family-based dental practice (30th year, 25+ years experience) across three Co. Down practices: **Ballynahinch** (`11 Main Street, Ballynahinch, Co. Down, BT24 8DN`, `028 9756 2676`, formerly Ballynahinch Dental Care / Dr David Nelson's practice, primary dentist **Dr Aine McManus** accepting new NHS patients, plus **Dr Flora Lawson BDS GDC 277623**), **Banbridge** (`26–32 Rathfriland Street, Banbridge, BT32 3LA`, `028 4066 2645`), **Comber** (`56 Castle Street, Comber, BT23 5DZ`, `028 9187 2839`). Services: NHS & private general dentistry, dental hygienist, tooth whitening, white fillings, crowns, anti-wrinkle treatments, emergency care for registered patients during working hours.
- **Live website faults:** Uncaught PHP notices (`Warning: Trying to access array offset on null in .../publicService.php on line 1495`) render directly inside HTML on missing routes; dated multi-column layout; opening hours not published on practice pages.

### 3. Walsh's Pharmacy (Warrenpoint)
- **Verified facts:** `25–27 Church Street, Warrenpoint, Co. Down, BT34 3HN` · Tel `028 4175 3661` · Family-run community pharmacy serving Warrenpoint for almost 50 years · Verified hours: `Monday–Saturday 09:00–18:00`, `Sunday Closed`. Services: Prescription Delivery Service, Minor Ailments Scheme, Private Consultation Room, Stop Smoking Service, Weight Management, Travel Vaccinations (Cholera, Diphtheria, Hepatitis A & B, Japanese Encephalitis, Meningitis ACWY, Polio, Rabies, Shingles, Tetanus, Tick-borne Encephalitis, Typhoid, Yellow Fever).
- **Live website faults:** Page `<title>` is simply `Home`; raw `-->` comment fragments and broken alphabet/number nav dumps (`a 1 2 3 4 5 6 6 7 8 9 A B C`) leak into visible DOM; generic white-label template hides local Warrenpoint heritage.

### 4. King's Inn Hotel (Castlewellan)
- **Verified facts:** `28 Lower Square, Castlewellan, Co. Down, BT31 9DW` · Tel `028 4377 8247` · Email `kingsinn@me.com` · Over 70 years in the King family (4th generation). **8 en-suite bedrooms** (Double, Twin, Suite, Family — tea/coffee facilities, complimentary biscuits, free WiFi, flatscreen TV). **Fi Fi's Restaurant** (à la carte & Sunday lunch), lounge bar daily specials, **The Back Door**, breakfast & private functions. Five minutes from Newcastle beside Castlewellan Forest Park (53 min Belfast, 34 min Newry, 90 min Dublin).
- **Live website faults:** Legacy IE `"You are using an outdated browser"` notice remains in markup; accommodation cards render empty `"from £ *"` price placeholders; dated GuestDiary template.

### 5. Bedwin Soft Furnishings (Kilkeel & Banbridge)
- **Verified facts:** Over 30 years in the curtain & blind trade; full property call-out measure, in-house manufacture, and fitting service for residential and contract clients across Ireland & GB. **Kilkeel Showroom:** `142 Newry Road, Kilkeel, Co. Down, BT34 4ET`, Tel `028 4176 3284`, verified hours `Mon–Sat 09:00–17:30`, `Sun Closed`. **Banbridge Showroom:** `71 Bridge Street, Banbridge, BT32 3JU`, Tel `028 4066 2610`, `Mon–Sat 09:00–17:00`, `Sun Closed`. Email `info@bedwinsoftfurnishing.com` · Instagram `@bedwinsoftfurnishing`. Offerings: Made-to-measure & ready-made curtains, curtain poles, manual & remote rails, blinds & shutters (Roller, Vertical, Pleated, Conservatory, Wooden & Aluminium Venetian, Plantation Shutters, Roman, Velux), duvets, bedlinen, cushions, throws, **Zoffany Paints**, and fabrics/wallpapers from **Harlequin, Sanderson, Voyage, VillaNova, Romo, iliv, Scion, Zoffany, Prestigious Textiles (PT), Fryetts**.
- **Live website faults:** Maps blocked behind an intrusive third-party cookie wall; sparse text-only pages with no window-measurement guide or fabric-house showcase.

### 6. J.W. McCall (Clough, Downpatrick & Carryduff)
- **Verified facts:** **J&W McCall Supplies Ltd** (Reg No. NI12888), established in **1957 by Robert McCall**, a joiner by trade — nearly 70 years serving County Down. **Clough Tiles & Bathroom Showroom:** `10 Dundrum Road, Clough, Downpatrick, BT30 8SH` (`028 4481 1999` — converted original joinery workshop). **Clough Timber & Building Supplies Yard (Head Office):** `16 Blackstaff Road, Clough, Downpatrick, BT30 8SN` (`028 4481 1685` — timber yard, joinery machine shop & 15,000 sq ft stores). **Carryduff Tiles & Bathroom Showroom:** `14A Ballynahinch Road, Carryduff, Belfast, BT8 8DN` (`028 9081 4011`). Email `info@jwmccall.com`. Services: Bathroom Design Service, Timber Machining & Moulding, Schlüter-Systems, Tiles, Bathrooms, Timber & Building Supplies.
- **Live website faults:** Broken `-->` comment fragment and `John.Doe@gmail.com` placeholder in contact markup; heavy GDPR overlay; separate trade yard and retail showroom identities lack clear unified navigation.

### 7. Finney's Pram & Nursery Specialist (Newry)
- **Verified facts:** **Finneys Pram Ltd**, `10A John Mitchel Place, Newry, BT34 2BP` · Tel `028 3027 7172` (NI) / `048 3027 7172` (ROI) · Email `info@finneysnewry.com`. Family-owned independent retail store in Newry town centre specialising in Prams & Travel Systems, Car Seats (incl. **Cybex Anoris T2**), Nursery Furniture, Bath & Bedtime, Feeding & Safety, Baby Gifts, Bundles & Ex-Display Items. Stocked brands: **Cybex, Egg, iCandy, Little Green Sheep, Oyster, Shnuggle, Silver Cross, Snuz, Stokke, Venicci, BabyBjörn**.
- **Live website faults:** Unstyled default Shopify template with raw screen-reader copy bleeding into layout, dated seasonal promo links, and no showroom fitting guide or brand comparison tool.

### 8. SMM Chartered Accountants (Saintfield)
- **Verified facts:** **Smyth McIlhone MacMullan (SMM Saintfield)**, formed in **1981** · `60 Main Street, Saintfield, Co. Down, BT24 7AB` · Tel `028 9751 0770` · Mobile (`Mark Ferguson`) `07803 264730` · Email `info@smmsaintfield.com`. Verified hours: `Mon–Fri 09:00–17:00 (closed for lunch 13:00–14:00)`, `Sat–Sun Closed`. Free no-obligation initial consultation; private off-street car park directly behind the building. Services: Accounts Preparation (Sole Traders, Partnerships, Rental Properties, Limited Companies), Taxation (Income, Corporation, Capital Gains, Inheritance), Payroll (PAYE, RTI, Auto Enrolment, CIS Returns), VAT & Making Tax Digital (MTD), and dedicated **Farmers / Agricultural** advisory.
- **Live website faults:** Dated WordPress template with typos (`"were we always go that extra mile"`), plain unstyled bullet lists, and no clear onboarding guide for switching accountants.
- **Concept note (9 December 2026 rebuild):** The key-dates timeline is not sourced from the SMM website. It shows the general UK deadlines (tax year 5/6 April; Self Assessment 31 July, 5 October, 31 October, 31 January; CIS return by the 19th; PAYE by the 22nd when paid electronically; VAT one month and seven days after the period; Companies House accounts nine months after year end; Corporation Tax nine months and one day; Company Tax Return twelve months; MTD for Income Tax over £50,000 from 6 April 2026 and over £30,000 from 6 April 2027) as a planning aid, disclosed in the banner. The four switching steps and the client-type "applies / may apply" marking are a presentation of the verified service list, not published firm policy. Both need partner confirmation before any publication.

### 9. Bessbrook Veterinary Clinic (Bessbrook)
- **Verified facts:** `5 Wakefield Terrace, Bessbrook, Co. Down, BT35 7DA` · Tel `028 3083 7037` · Email `info@bessbrookvet.co.uk`. Specialist orthopaedic & surgical appointments available with **Dr Billy McCartney** (`MVB, Dipl ECVS, DSAS (Orth), C Eng, MIMeche, FRCVS — RCVS & ECVS Recognised Specialist`). Verified hours: `Mon, Tue, Thu, Fri 09:00–18:00`, `Wed 09:00–16:00`, `Sat, Sun & Bank Holidays Closed`. Out-of-hours emergency care via **Midnight Vet** (`028 9268 0680`). Published example fees: Consultation £40, Booster £39, Spay £169–£275. Services: Vaccinations, dietary advice, prescription food, pet passports, therapeutic grooming, hydrotherapy, surgery (incl. hip dysplasia & canine spinal disease), cardiology, dentistry, microchipping, cremation. Facilities: Haematology, microscopy, endocrinology, ultrasound, blood pressure, arthroscopy, cryosurgery, oncology, cytology, X-ray (incl. myelogram), ECG, endoscopy, CT & MRI.
- **Live website faults:** Publishes two conflicting clinic phone numbers (`028 3083 7037` in header vs typo `028 3087 7037` in body/footer); misspells out-of-hours partner as `"Minight Vet"`; repeats the entire contact copy block twice on `/contact-us/`.

### 10. Ardglass Marina (Ardglass)
- **Verified facts:** `19 Quay Street, Ardglass, Co. Down, BT30 7SA` · Tel `07711 232525`. Sheltered deep-water harbour midway between Carlingford and Bangor, just south of the Strangford Lough entrance; ~50 chain-fixed pontoon berths open **24 hours a day all year round**; visitors pontoon up to **20m**. Harbour Master on **VHF Channel 12**; Admiralty Charts **AC0633, AC0044-0, SC 5612.3A & B, Imray C62**; Initial Waypoint **54° 15.350′ N, 005° 35.474′ W**; Ardglass Lighthouse white sector **308°–314° (Iso. WRG 4s, 10m white tower)**, approach course **311° T**; South Pier light **54° 15.655′ N, 005° 36.150′ W (Fl R 3s 5M)**; Tides **+0h 23m HW Belfast** (`MHWS 5.2m`, `MHWN 4.2m`, `MLWN 1.7m`, `MLWS 0.7m`). Plus **Motorhome Park** (opened 2019, electric keypad gate, 6 serviced pitches with electric & water hookup, chemical toilet & grey water disposal, picnic & BBQ area, pets welcome, check-in after 14:00, check-out before 12:00) and shore facilities (CCTV, 24h access, free WiFi, newly refurbished showers incl. disabled facilities, kitchen, laundry room, book & DVD library, boat storage).
- **Live website faults:** Outdated 2018 GoDaddy builder (`Copyright © 2018 Ardglass Marina`) with a virtually blank homepage, triple-duplicated navigation menus, and buried pilotage/tidal instructions.

## Contact enrichment — 10 December 2026

The [Overture pilot](overture-2026-12-10/README.md) recovered
`info@annettlandscaping.com` for **Annett's Garden Centre**. Its own
[homepage](https://annettsgardencentre.co.uk/) publishes this shared company
email alongside the garden-centre address and existing phone. It fills the
prior email gap. Walsh's Pharmacy's sourced email and Ardglass Marina's
alternative landline remain withheld because current first-party publication
was not confirmed.
