# Newry Foot Clinic — from pitch prototype to a site worth paying for

Written 9 December 2026, after the clinic answered the outreach email. This
brief records what was inspected, who they compete with, what their patients
need, and the sitemap, functionality and design directions proposed in
response. The three directions are built and live under
`/for/newry-foot-clinic-n6f2/next/`; the original pitch page at
`/for/newry-foot-clinic-n6f2/` is untouched, because that is the link the
clinic already holds.

## 1. Where the conversation stands

**Rung 4, with a caveat.** "Andrew" replied that the mock-up "looks great",
that it is something they "could be interested in", that it depends on
"commitment, pricing etc.", and asked for more information about the
service. A follow-up line said they want a "more modern feel" but are unsure
their budget allows it in the short term.

- That is a request for the next step (rung 4 on the ladder in
  `research/demand/README.md`), but **no problem has been confirmed in their
  words** (rung 2) and **no cost stated** (rung 3). "Modern feel" is the only
  need they have named. Everything in section 4 is our reading, not theirs.
- **Andrew's role is unknown.** No Andrew appears anywhere on the clinic's
  site. The named clinicians are Michaela Quinn (head podiatrist), Niamh
  Burns and Seamus Convery. Find out who decides before pricing anything.
- **Budget is the stated objection.** The answer is phasing (section 7), so
  that the first paid step is small and useful on its own.

## 2. The business, as inspected

Read from the clinic's own site on 9 December 2026 (13 pages fetched and kept
out of the repo). The facts the prototypes use are in
`src/concepts/newry-foot-clinic/next/clinic-data.ts`.

**Verified on their own pages**

- Family-owned private podiatry clinic at 7 John Mitchel Place, Newry,
  BT34 2BP. Phone 028 3027 8141. Monday to Friday, 9am to 5pm.
- Ground floor, full disabled access, customer toilets, on-street parking,
  opposite John Mitchel Place Health Centre, about five minutes' walk from
  the bus station and Hill Street.
- Three podiatrists, each listed with BSc (Hons), HCPC registration and
  membership of the Royal College of Podiatry.
- Eight treatment pages: routine podiatry, gait analysis, orthotics,
  shockwave therapy, nail surgery, toenail reconstruction, diabetic foot
  care, acupuncture.
- **A published 2026 price list**: initial consultation £50; routine £45;
  gait analysis £70; Phits 3D-printed orthotics from £295; shockwave £65
  first session, £50 follow-ups or £150 for three; nail surgery from £350;
  toenail reconstruction £55 / £65; diabetic assessment £50; acupuncture £50.
- **Unusual kit for a town clinic**: a Footscan pressure plate feeding Phits
  3D-printed orthotics, and Swiss DolorClast radial shockwave.
- Booking is by phone or an enquiry form. There is no online booking.

**Their own brand and photographs** (fetched from their image host, kept
out of the repo)

- **The logo is two footprints forming a heart**, one green (about
  `#84c03c`), one lilac, beside a grey serif wordmark. The banner image it
  sits in reads "Let us look after your feet". The footprint that runs
  through all three directions is already their mark.
- A 2025 photograph of the shopfront: a charcoal fascia **shared with
  Seraphic Holistic Therapies**, with the clinic's phone number between the
  two names. Who Seraphic is to the clinic is not known.
- Real portraits of all three podiatrists, but only at 216 to 234px wide.
- Three clinic-room photographs at 300px wide, visibly dated.
- **A real Footscan export** (left and right pressure maps on the rainbow
  scale) sits on their gait analysis page. Direction A draws the same thing;
  the real one could replace the model.
- Site colours: a pale lime accent, a peach, black and white. Typeface
  Aktiv Grotesk.

**Third-party**

- Birdeye lists **4.8 from 56 reviews, all 56 sourced from Google** (page
  read 9 December 2026; the profile is unclaimed). The Google profile itself
  was not read.
- Birdeye shows Thursday opening to 6.30pm. The clinic's own site says 5pm
  every weekday. One of them is stale.
- Facebook around 1,300 followers, Instagram around 585, Newry Chamber
  member: search snippets only, not verified.
- A search index mentioned home visits; the live site does not. Excluded
  from the prototypes until the clinic says otherwise.

**Not found**

- Opening year, ownership, Companies House entry, which booking or practice
  software they run, who Andrew is.

### What is wrong with the current site

All confirmed in the page markup:

- A leaked `user@domain.com` placeholder and a stray `0` before "Skip to
  Content".
- The full navigation is output three times.
- Page titles are stuffed with place names ("…Dundalk…Northern Ireland").
- The About page title names "Michaela Doherty" while the body says
  "Michaela Quinn"; one podiatrist's letters read "MCPod".
- The same boilerplate paragraph opens every treatment page.
- Images are small legacy files, around 300px wide.
- No content organised by condition, no "what happens at a first visit", no
  answer to "will it hurt", no reviews on the site.
- Each page is 0.7 to 1.2 MB of HTML.

None of this is what they asked about. It is useful as evidence that the
rebuild is a repair as well as a restyle, said carefully.

## 3. Competitors

Sites read directly on 9 December 2026 unless marked otherwise.

| Who | Where | What their site does | Gap |
|---|---|---|---|
| **Feet First** | Newry, temporarily at 7 Moor Hill Road during building work | Online booking through Cliniko; about twenty condition pages; four named staff including a sports medicine podiatrist; verruca microwave therapy, diagnostic ultrasound, guided injections; Google reviews shown on the site; a blog | No prices on the pages read. Same hours as the clinic, Monday to Friday 9 to 5 |
| **Joanne McParland Podiatry** (podiatryclinicnewry.com) | Camlough Pharmacy | Published fees: routine from £40, nail surgery with two follow-ups from £300, gait analysis £80, insoles from £50. Home visits. A postgraduate certificate in children's feet | Phone only, a mobile number. Thin pages |
| **Justin Blake Podiatry** | Dundalk | The sharpest site in the area. Home page asks "Where and when does your foot hurt?" as a list of symptoms. A Footscan page. Cliniko booking on every fee. Pages for "foot problems after 60", getting here, what to expect, common questions | Euro prices well above Newry's: initial assessment €150, gait assessment €195, chiropody €75, orthotics from €395, nail surgery €375 |
| **Dundalk Foot Clinic** (podiatry.ie) | Roden Place, Dundalk | Condition and sport pages, a first-visit page, children's feet, insurer rebate guidance | A Covid "Level 5" notice still heads the home page. No Newry clinic on the pages read, so the "Newry Podiatry Clinic" link from search results is **not confirmed** |
| South Down Foot Clinic | Warrenpoint | *Not verified: the address from search results did not resolve.* Snippets say Footscan and 3D-printed orthotics, laser, an evening session | — |
| Blackrock Podiatry | Co. Louth | *Not verified: the site refused automated reading.* Snippets say real-time booking with a priced menu | — |
| New Feet (Roisin Connell); Cathrina's Foot Clinic | Newry, Kilkeel; Patrick Street | *Not read.* No site of their own was found; Facebook only | — |
| NHS Southern Trust podiatry | Southern Trust area | Service page read: biomechanics, wound care, diabetes, rheumatology | That page does not state the access rules. "Risk-based, excludes verrucae, self-referrers may not be seen" is from search snippets and **not confirmed** |

Further out and not read: Banbridge (Banbridge Footcare, The Chiropody
Room) and Armagh (Summers Podiatry, Sole Podiatry).

**Reading of the field**

- **Nobody in Newry combines published prices, online booking and
  condition-led content.** Feet First has booking and conditions but no
  prices. Joanne McParland has prices but no booking. Newry Foot Clinic has
  prices and neither of the others.
- **Feet First is the one to beat**, and it is beatable: its condition pages
  are a long alphabetical list, and it shows no fees.
- **The clinic is cheap next to Dundalk.** Gait analysis £70 against €195,
  routine care £45 against €75, orthotics from £295 against from €395.
  Appointment lengths and what is included differ, so do not quote these as
  like for like, but a cross-border page has a real argument behind it.
- **"Where does it hurt" is not a new idea.** Justin Blake does it as a list
  and Lower Limb Belfast as a triage. Nobody in Newry does it, and nobody
  read here draws it on a foot. Sell it as the best version, not the first.
- **Feet First treats verrucae and the clinic's pages do not mention them.**
  Worth asking about (section 9).

**References, read directly**

- **Lower Limb Clinic, Belfast.** Home page triage: "What brings you in?"
  then "Where does it hurt?", ending in who you will see, how long and what
  it costs (a 30-minute injury assessment at £98). A prices page, online
  booking, "800+ five-star reviews" claimed. The closest model for Direction
  B's flow.
- **Achilles Foot Clinic, Cork.** "What brings you in?", "I need help
  with…", Cliniko booking around the clock, its Google rating in a heading.
- **Spectrum Health, Dublin.** Home page only. Too large a group to be a
  useful comparison.
- Health First Southam and Feet By Pody were not read.

## 4. What patients need

Our reading from how podiatry patients search and what clinics report, not
from this clinic's own data. Each line is a question to test with them.

| Who | What they arrive asking | What the site should give them |
|---|---|---|
| Older adults needing routine care, often booked by an adult child | Can they get in the door? What does it cost? Can I book for my mother? | Access facts first, price, a "booking for someone else" path, large text |
| Ingrown toenail, in pain now | Will it hurt? How much, all in? How soon? | A plain nail-surgery page: anaesthetic, 95% success, a driver home, the review visit, the price |
| Heel or arch pain | What is this? Do I need insoles or shockwave? | Start from where it hurts, then the appointment that fits |
| People with diabetes | Am I meant to be checked? Is this instead of the NHS? | An honest NHS-and-private explainer; the £50 assessment |
| Runners, footballers, walkers | Do they understand sport? | The gait analysis page, shown not described |
| Parents | Do you see children? | Yes: their About page says "Patients Of All Ages Welcome". Say so plainly, and offer "my child" on the request form |

Anxieties common to all of them: is this person qualified (HCPC is the
answer and is already true), do I need a referral (the clinic's site does
not say, so the prototypes do not claim it either; question 5), what is the
total cost, where do I park.

## 5. Sitemap options

**Option 1: five pages (presence repair).**
Home · Treatments and fees (one page, anchored) · Gait analysis and
orthotics · The team · Visit and book.
Home carries the "where does it hurt" finder, the fee list and the access
facts. Booking stays phone plus a better request form. This is the smallest
thing that fixes every fault in section 2.

**Option 2: condition-led, about fifteen pages (direct action).**
Home · Where does it hurt (hub) with pages for heel, arch, ball of foot,
toes, nails, Achilles and ankle, and diabetes · the eight treatments,
rewritten · Gait analysis and orthotics · Fees · Your first visit · The
team · Visit · Book online.
Patients search by symptom, not by treatment name, so the condition pages
are where search traffic lands. Real-time booking replaces the form.

**Option 3: Option 2 plus growth pages.**
Booking for a parent · Runners and sport · Coming from Dundalk (euro
guidance, drive and parking) · NHS or private · short guides written with
the podiatrists · reviews page.
Only worth it once Option 2 shows bookings moving, and only if someone at
the clinic will give an hour a month to the guides.

**Recommendation:** sell Option 1 as phase one, built so that Option 2 is an
extension of the same site, not a rebuild.

## 6. Core functionality

In order of value for effort.

1. **"Where does it hurt" finder.** Tap a region of the foot; see what it
   often is, which appointment fits and what it costs. Built and working in
   all three directions (`next/FootFinder.astro`). Only names conditions the
   clinic's own pages name. Needs a podiatrist to read the wording before it
   goes anywhere public.
2. **Fees on every path.** They already publish prices; put the right one
   next to every booking button. No competitor in Newry does this with
   online booking.
3. **A request form that arrives filled in.** The finder and fee list pass
   the chosen appointment into the form. Built (`next/RequestForm.astro`).
4. **Real-time booking, on a specialist system.** Per `PRODUCT.md`, prefer a
   platform over custom code. **First ask what they already run in the
   clinic.** If it has patient booking, switch it on and style the route to
   it. If not, Cliniko or Jane are the usual choices; a subscription the
   clinic owns, not us.
5. **"Your first visit" and the nail-surgery walk-through.** The answers to
   "will it hurt" and "what happens". Drafted from their own pages in the
   Atlas direction.
6. **Booking for someone else.** One question on the form ("Who is the
   appointment for?") plus the access facts beside it. Built in Atlas and
   Stride.
7. **A gait analysis page that shows the thing.** The animated pressure plate
   in the Plate direction is a stand-in. The real version uses one of their
   own Footscan exports, with a patient's consent or a staff member's foot.
8. **Team profiles with registration.** Names, HCPC and college membership,
   a photograph each. Fix the name inconsistency.
9. **Larger-text switch.** Built in Stride. Cheap, and their routine-care
   patients skew older.
10. **Reviews.** Birdeye reports 4.8 from 56 Google reviews. Feet First
    already shows its Google reviews on its site; the clinic shows none.
    Display the live rating and link to the profile rather than copying
    review text across.

Housekeeping that goes with any option: the clinic owning its domain and
accounts, one consistent name and address across Google, Facebook and
directories, page titles written for people, analytics that count calls and
requests.

## 7. Phasing, given the budget

| Phase | Scope | What they get | Judged by |
|---|---|---|---|
| 1 | Presence repair (Option 1) | The modern look they asked for, the finder, fees, access facts, a working request form, faults fixed | Appointment requests and tap-to-call per month against a baseline taken before launch |
| 2 | Direct action | Online booking, condition pages, first-visit and nail-surgery pages | Bookings made online; share of new patients |
| 3 | Ongoing growth | Dundalk, sport, guides, reporting | Only if phase 2 moves |

- Phase 1 has to stand alone. If they never buy phase 2, they still own a
  correct, fast, modern site.
- **No prices are proposed here.** `PRODUCT.md` treats the scopes as service
  boundaries, not price bands. The price for phase 1 is the studio's call and
  is the thing Andrew is waiting on.
- Real photography is the largest gap in all three directions. Their own
  photographs exist but are too small and too old to carry a modern page. An
  hour in the clinic with a camera is part of phase 1, not an extra.

## 8. The three design directions

All three are built as full single pages on the same verified data, with the
finder and request form shared and re-skinned. None uses generated imagery:
the visuals are drawn in code from one parametric model of a footprint
(`next/foot-field.ts`), so nothing here needs an `image-provenance.md` entry
and nothing pretends to be a photograph of their clinic.

| | A · The Plate | B · The Atlas | C · Stride |
|---|---|---|---|
| Route | `/next/plate/` | `/next/atlas/` | `/next/stride/` |
| Idea | The clinic's technology is the brand | The patient's question is the homepage | Warm, bold and easy for everyone |
| Leads with | A live pressure-plate footprint walking across the hero; a scroll-driven "one step, read three ways" | "Where does it hurt?" with a cut-paper relief of the foot as the hero itself | A three-tap appointment matcher and a larger-text switch |
| Look | Violet-black with their green as the signal colour and lilac lines; the pressure scale runs lilac to green to red. Geist | Paper and ink, deep violet buttons, a lilac relief with the chosen spot hatched in green. Gloock serif | Lilac ground, indigo type, green footprints. Gabarito |
| Best for | Gait, orthotics, sport, younger patients | Search traffic, people in pain, trust | Routine care, older patients, family bookers |
| Risk | Could read as a sports lab to a routine-care patient | Quietest of the three on first impression | Least distinctive to this clinic |
| Build effort | Highest | Medium | Lowest |

**What carries over from Montalto.** One signature interactive object that
does real work (their map, our foot); depth and motion tied to pointer and
scroll; a colour system with meaning (thermal pressure, relief bands); every
effect decorative with the content in the page beneath and a settled frame
for reduced motion. What does not carry over is the painted imagery: there
was no image-generation access in this environment, and for a clinic,
code-drawn diagrams are the more honest material anyway.

**Palette: their green and lilac, as a direction and not a rule** (decided
9 December 2026). All three were re-skinned from the logo's green
(`#88c040`) and lilac (`#8080b8`). Each takes liberties where the page
needs them: the lilac deepens to a violet (`#45408c`) for buttons, because
the logo lilac fails contrast under white text; the green brightens on the
dark direction; Direction A keeps amber and red at the top of its pressure
scale, since a pressure map with no hot end stops reading as one. The
earlier teal, clay, mint and coral are gone.

**Recommendation: build B, and take A's gait section into it.** The Atlas
answers the question most patients arrive with and suits a five-page first
phase. The Plate's scroll-driven gait sequence is the strongest single
visual and belongs on the gait analysis page. Stride's larger-text switch
and "who is it for" question should carry into whichever is chosen.

### B, built out (9 December 2026)

The recommendation was taken. The Atlas is now the five-page site from
sitemap option 1, on one shared shell (`next/atlas/AtlasShell.astro`):

| Page | Route under `/next/atlas/` | What it does |
|---|---|---|
| Home | `/` | The "where does it hurt" foot, first-visit steps, a gait teaser with the plate walking, five headline fees, the team in brief |
| Treatments and fees | `/treatments/` | All nine treatments on one anchored page with a priced index that stays in view. Each restates the clinic's own page and ends on a request button that pre-fills the form |
| Gait analysis | `/gait-analysis/` | Direction A's scroll sequence, set into the paper pages as a dark band: one step taken apart into landing, carrying and pushing off. Then the printed insole, the five steps of the appointment, and who does it |
| Podiatrists | `/team/` | Three full profiles from the About page, and what the letters after their names mean |
| Find us | `/visit/` | Address, hours table, access facts, first-visit steps |

Every page ends on the same request band, so "request this" never leaves
the page. On phones the shell's drawer and call/enquire dock carry the
navigation. Under reduced motion the gait band stops being a scroll
sequence: one settled print with all three stages readable at once.

Left out on purpose: portraits and clinic photographs (theirs are small and
we have no permission; the team page uses initials until they send
originals), a map embed, and reviews. The request form does not send
anything yet.

## 9. Questions for the clinic

1. Who decides, and what is Andrew's role?
2. What would a better website need to change for it to have been worth it?
   More new patients, fewer phone calls, more gait and orthotics work?
3. What practice software do you use, and does it offer online booking?
4. Roughly how do new patients find you now, and what do they ask on the
   phone most often?
5. Do you do home visits? Treat verrucae? Can people book without a
   referral? (Children are answered: "patients of all ages".)
6. Which appointments do you most want more of?
7. Do you have the logo as a vector file and the team photographs at full
   size? Are you attached to the green and lilac?
8. Who controls the domain and the Squarespace account?
9. Is it 5pm or 6.30pm on a Thursday?
10. Would you let us use one of your own Footscan readings on the site?

## 10. Limits of this work

- Four competitor sites and three reference sites were read directly. South
  Down Foot Clinic, Blackrock Podiatry and the Banbridge and Armagh clinics
  were not, and the table says so.
- Competitor pricing was read from fee pages on one day and not checked
  against what is charged.
- The Google review count comes through Birdeye, not from Google.
- Patient needs are inferred, not observed.
- Clinical wording in the finder is drawn from the clinic's pages but has
  not been read by a podiatrist for this use.
- The pressure animation is a model, not a recording from their plate.
- The three directions and the five Atlas pages were checked in headless
  Chromium from 360 to 1440 pixels wide, not on physical devices.
