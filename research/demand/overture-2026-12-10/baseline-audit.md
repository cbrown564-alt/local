# Overture cohort baseline audit

Pinned Git commit: `6287e313990435419764b005b52da406c0443153`.

Selection: NMDDC waves 8–12, 10 unique businesses each; 50 total. Wave 8 audited 30 November 2026, waves 9–12 9 December 2026. Coordinates copied from existing shortlists; some are postcode centroids or approximate and are not exact matching ground truth.

## Existing contact coverage

| Baseline | Email | Phone |
|---|---:|---:|
| Shortlists only | 40/50 | 48/50 |
| Relevant repo records combined | 42/50 | 48/50 |

Combined baseline contains 47 distinct business-email entries, 59 normalized business-phone entries, and 2 social/contact links (one Instagram, one WhatsApp). These are pre-existing records, not fresh verification.

## Missing emails before Overture

- NearyNógs Stoneground Chocolate (`nearynogs-chocolate`), wave 8, nearynogs.com
- Annett's Garden Centre (`annetts-garden-centre`), wave 9, https://annettsgardencentre.co.uk/
- Lawson Dental (`lawson-dental`), wave 9, https://www.lawsondental.co.uk/
- Walsh's Pharmacy (`walshs-pharmacy`), wave 9, https://walshs-pharmacy.com/
- Ardglass Marina (`ardglass-marina`), wave 9, https://ardglassmarina.com/
- AM Rentals (`am-rentals`), wave 10, https://amrentals.co.uk/
- Kilhorne Bay Seafoods (`kilhorne-bay-seafoods`), wave 11, kilhorne.com
- Colours Paint Your Own Pottery Studio (`colours-pottery-studio`), wave 12, colourspotteryni.com

## Missing phones before Overture

- Strangford Coffee Roastery (`strangford-coffee-roastery`), wave 8
- Killyleagh Yacht Club (`killyleagh-yacht-club`), wave 10

## Existing details absent from the shortlist

| Business | Existing extra information | Evidence |
|---|---|---|
| Michael Walsh Physio | phones: +442841752966 | `src/concepts/michael-walsh-physio/home.astro` |
| A. Robinson & Son | emails: enquiries@arobinson.co.uk, michael@arobinson.co.uk, worktops@arobinson.co.uk | `src/concepts/a-robinson-stone/home.astro` |
| Lawson Dental | phones: +447587886626 | `src/concepts/lawson-dental/content.ts` |
| Clark Hill Farm Shop | emails: cmccann813@hotmail.com; socials: https://wa.me/447470493990 | `src/concepts/clark-hill-farm/content.ts` |

## Exclusions and interpretation

- Excluded all input placeholder values (including `you@example.com` and three zero-tail example phone numbers), the explicit `John.Doe@gmail.com`, `info@mysite.com`, `your@email.com` and `user@domain.com` faults.
- Excluded Bessbrook’s explicitly documented typo `028 3087 7037` and external emergency provider Midnight Vet’s `028 9268 0680`. These remain in `excluded_contacts` so new Overture records do not turn known mistakes or partner contacts into useful additions.
- Michael Walsh’s second phone `028 4175 2966` is already recorded in the concept source as another number appearing beside the Mayobridge centre; it is baseline-known, not newly validated.
- Lawson Dental’s three-practice phones and Banbridge mobile all count as prior knowledge for this company. New branch records must not be silently treated as the selected Ballynahinch site.
- Normalize `028`, `048` (ROI dialling alias), `+44 28` and `0044 28` representations to the same phone; this prevents formatting-only uplift.
- Eight prospects lack an email; two lack a phone. All fifty already have at least one contact channel. Any email gap fill improves channel choice rather than making a previously wholly unreachable business reachable.
- No concept-specific research dossiers exist for these fifty slugs at this commit. The baseline includes their shortlists, all 96 existing concept source text files, and matched structured pipeline/site records. The only matching existing discovery record is Margaret’s Cottage and adds no contacts.
- Baseline script reads pinned Git blobs and stores SHA-256 for source text to make repeat extraction reviewable. It fails on unknown future shortlist layouts rather than guessing.
