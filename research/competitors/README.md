# Northern Ireland web services competitor database

Generated **16 Dec 2026** for Mourne Made. **183 NI web-services providers** across all 11 council areas, ready to join to `mournemade-crm`.

## Files

| File | What it is |
|---|---|
| `ni-web-services-competitors.json` | Main database: `meta` + `competitors[]` (one object per provider, schema below) |
| `ni-web-services-competitors.csv` | Same records, flattened (arrays joined with `; `, strengths/gaps with ` \| `) |
| `crm-platform-footprint.json` | All 317 CRM businesses: platform detected on their live site + footer-credited builders + matching competitor ids |
| `d1-competitors.sql` | Proposed D1 DDL + 183 competitor inserts + 45 `credited_builder` join rows (**not applied**) |
| `candidates.json` | Raw discovery list (214 candidate domains, search queries, NI top-30 directory names) |

## Method (all GET-only; no business contacted, no forms submitted)

1. **Discovery**: 100 web searches covering every NI council area and major town, plus stack/niche queries (Shopify, Webflow, Umbraco, Craft, Squarespace, pay-monthly, freelancers); the webdesignreviews.co.uk NI top-30 (Google review data); and footer "website by" credits scraped from 232 live CRM business sites.
2. **Probe**: every candidate homepage fetched on 16 Dec 2026 plus its pricing and portfolio page where linked. Non-NI firms (e.g. North Wales, Kidderminster, Dundalk, Drogheda, Oregon, Leeds) and non-web businesses were removed.
3. **Verification**: Companies House search API; a company number is only recorded when the registered name matches exactly, the company is active and the registered office is a BT postcode (60 matches; 3 false matches rejected by hand).
4. **Zero fabrication**: `published_pricing` and `notable_clients` are quoted from each provider's own site only. Five providers whose sites failed to load are kept as `verification_level: "listing_only"` with no prices/clients.

## Coverage

| Council area | Providers |
|---|---|
| Belfast | 64 |
| Armagh City, Banbridge & Craigavon | 20 |
| Newry, Mourne & Down | 18 |
| Ards & North Down | 16 |
| Derry City & Strabane | 12 |
| Fermanagh & Omagh | 11 |
| Mid & East Antrim | 11 |
| Mid Ulster | 9 |
| Lisburn & Castlereagh | 7 |
| Causeway Coast & Glens | 6 |
| Antrim & Newtownabbey | 5 |
| NI-wide / unstated | 4 |

| Tier | Count |
|---|---|
| local_sme_shop | 70 |
| boutique_studio | 48 |
| pay_monthly_packaged | 21 |
| solo_freelancer | 16 |
| mid_market_agency | 15 |
| ecommerce_specialist | 7 |
| enterprise_agency | 6 |

| Pricing transparency | Count |
|---|---|
| quote_only | 129 |
| published_prices | 23 |
| starting_from | 21 |
| pay_monthly | 10 |

| Threat to Mourne Made | Count |
|---|---|
| regional_overlap | 102 |
| upmarket_different_buyer | 40 |
| direct_local | 24 |
| low_cost_volume | 17 |

**Direct-local competitors (24)**: Banbridge Website Studio, Bickie Digital, Jamie's Websites, Like Magic, Brilliant Red, D2K Web, Design by Damian, Donard Digital, Emerald Web Works, I Am Digital Group, Made In Newry, Michael Mc Laughlin Web and Graphic Design, MOURNE digital, Nearby Web Design, NEOS Design Studio, NI Designer, PH Creative, SEO Impact, Surfside Solutions, Think Big Online, Warrenpoint Web Design, White Stag Marketing, Free Launch Sites, JF Web Development.

## Record schema

| Field | Type | Notes |
|---|---|---|
| id | text | slug, primary key |
| name, url, domain, final_url | text | |
| live_status | int \| "fetch_failed" | HTTP status on 16 Dec 2026 |
| checked_date | text | 2026-12-16 |
| verification_level | text | `own_site_probed` \| `listing_only` |
| town, county, council_area, location_basis | text | council = one of the 11 NI councils; basis says how located |
| postcodes_on_site | text[] | BT postcodes printed on own site |
| company_number, company_name_registered, founded_year, sic_codes | | Companies House (strict match only) |
| tier | enum | enterprise_agency, mid_market_agency, boutique_studio, local_sme_shop, pay_monthly_packaged (packaged fixed-price or monthly), solo_freelancer, ecommerce_specialist |
| services | text[] | web_design, ecommerce, wordpress, shopify, webflow, squarespace, seo, ppc, social_media, branding, graphic_design, hosting_care, app_dev, custom_dev, ux, video_photo, copywriting, ai |
| platforms | text[] | platforms they say they build on (+ detected) |
| own_site_tech | text[] | detected from own homepage HTML markers |
| target_sectors | text[] | keyword evidence ≥2 hits on site/portfolio |
| pricing_transparency | enum | published_prices, starting_from, pay_monthly, quote_only |
| published_pricing | text \| null | exact pricing text from own site |
| sales_motion | text[] | quote_form, discovery_call, free_audit, free_preview, fixed_package, buy_online, portfolio_led, referral_scheme |
| positioning_line | text | own H1/meta headline |
| notable_clients | text[] | named on own portfolio/homepage |
| google_reviews_directory | obj \| null | rank/rating/reviews from the NI top-30 directory |
| strengths, gaps | text[] | evidence-based, generated from the fields above |
| threat_to_mourne_made | enum | direct_local, regional_overlap, upmarket_different_buyer, low_cost_volume |
| mourne_made_angle | text | one-line differentiation |
| analyst_note | text | curated observation |
| crm_links | obj | `detected_crm_business_ids` (footer credit on that CRM site), `overlapping_towns` (CRM towns the provider names), `overlapping_trades` (CRM trade buckets matching its sectors) |
| sources | text[] | pages used |

## D1 / CRM integration plan

Current CRM: `businesses(id TEXT PRIMARY KEY, profile TEXT)` in D1 `mournemade-crm`.

1. **Add tables** (see `d1-competitors.sql`): `competitors` mirrors `businesses` (indexed columns + full JSON `profile`), and `business_competitors(business_id, competitor_id, relation, evidence, checked_date)` with relation `credited_builder | platform | same_town | same_trade`.
2. **Seed**: `wrangler d1 execute mournemade-crm --remote --file research/competitors/d1-competitors.sql` (after review). It inserts 45 credited-builder joins from `crm-platform-footprint.json`.
3. **Derived joins** (compute in the importer, not stored by hand): `same_town` = competitor `crm_links.overlapping_towns` ∋ business.town; `same_trade` = `overlapping_trades` ∋ business.trade; `platform` = footprint platform (Wix/Squarespace/GoDaddy/Duda/Yell) for DIY-builder prospects.
4. **CRM UI**: on a business card show "Built by: <competitor>" (credited_builder) and the competitor's angle; on outreach, suppress criticism and pitch additive one-page concepts.
5. **Refresh**: re-run probe quarterly; `checked_date` per row keeps it auditable.

## CRM platform footprint (317 CRM businesses)

{"WordPress": 101, "Shopify": 25, "Squarespace": 20, "other/unknown/unreachable": 149, "Wix": 13, "GoDaddy": 4, "Yell": 2, "Duda": 2, "Weebly": 1}

Unmatched footer credits worth checking later: flintstudios.co.uk, heedly.co, msi-it.co.uk, pauric.com, damianbestley.com, pzdesignworks.co.uk, e-websolutions.net, studio55.ie, madebybreak.com. Two CRM sites carry injected spam credit links (sahararichescashcollectmaxjugar.es, ublesemp.com).
