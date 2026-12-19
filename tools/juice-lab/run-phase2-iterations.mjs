#!/usr/bin/env node
/**
 * Phase 2: Multi-Axis Steering, Multimodal Reference, Visual Self-Critique,
 * Interactive Domain Utility, Strict Honesty Guardrails, and Prompt-Density experiments.
 */
import fs from "node:fs";
import path from "node:path";
import { runJuice } from "./run-juice.mjs";
import { auditTargets } from "./audit-render.mjs";

const ROOT = process.cwd();
const businesses = JSON.parse(fs.readFileSync(path.join(ROOT, "tools/juice-lab/businesses.json"), "utf8")).businesses;
const bySlug = Object.fromEntries(businesses.map((b) => [b.slug, b]));

const STRICT_HONESTY_BLOCK = `
STRICT FACTUAL & VOICE RULES (non-negotiable):
- Use ONLY the exact contact details, hours, prices, and facts given above. Do NOT invent email addresses, phone numbers, opening hours, prices, customer testimonials, star ratings, or third-party agency credits (never write "Developed by..." or "© 2024").
- Do NOT put internal category phrases like "independent shops" or "trades & workshops" in headings or copy. Speak naturally as the business itself.
- Do NOT include fake language switchers (no EN/GA or UK flag pills) or non-working video pause buttons.
- Include one quiet, understated single-line note in the footer: "Photography on this preview is illustrative."
`.trim();

function bizFactsBlock(slug) {
  const b = bySlug[slug];
  return [
    `Business: ${b.name} (${b.town}, Co. Down, ${b.postcode})`,
    `Address: ${b.address}`,
    b.phone ? `Verified phone: ${b.phone}` : `Phone: not published (do not invent one)`,
    b.email ? `Verified email: ${b.email}` : `Email: not published (do not invent one)`,
    `Hours: ${b.hours}`,
    `Verified facts:`,
    ...b.facts.map((f) => `- ${f}`),
  ].join("\n");
}

const EXPERIMENTS = [
  // === AXIS 1: EXTREME ART-DIRECTION STEERING (Breaking the warm-cream gravity well) ===
  {
    slug: "drop-hopper-coffee",
    variant: "v2-dark-roastery",
    axis: "axis1-extreme-aesthetic-steering",
    refs: [],
    prompt: `Design a bold, atmospheric DARK-MODE homepage for DropHopper Coffee Roasters.

AESTHETIC DIRECTION (escape warm-cream editorial completely):
- Deep roasted espresso / obsidian charcoal canvas (#0E0C0A and #171411) throughout the entire page, crisp chalk-white typography, and burnt-copper / vermilion roaster-drum accents (#D95D2E).
- Strong geometric industrial grotesque display typography (e.g. Syne, Space Grotesk, or Archivo Black) paired with crisp monospace roast specs (JetBrains Mono or Space Mono) — NO serif italics, NO cream paper background.
- Aesthetic feel: tactile specialty coffee packaging meets an independent County Down roastery workshop & Belfast market espresso bar.

INTERACTIVE UTILITY TO BUILD (working vanilla JS):
- Build an interactive "Find Your Roast & Grind" selector: visitors pick their brew method (Espresso, Pour-Over / V60, Cafetière, Aeropress) and preference (Bright & Fruity vs Chocolatey & Balanced vs Decaf), plus Home Bag vs Cafe Wholesale enquiry, and the tool updates a clear tailored recommendation and wholesale/visit summary without inventing fake prices.

${bizFactsBlock("drop-hopper-coffee")}

${STRICT_HONESTY_BLOCK}`,
  },
  {
    slug: "cunninghams-foodhall",
    variant: "v2-oxblood-foodhall",
    axis: "axis1-extreme-aesthetic-steering",
    refs: [],
    prompt: `Design a rich, tactile architectural storefront homepage for Cunningham's Butchers, Foodhall & Bistro in Kilkeel, County Down.

AESTHETIC DIRECTION:
- Move completely away from generic pale cream minimalism: anchor the page in deep butcher-ledger oxblood (#3A1216), dark slate-charcoal (#1B1D1B), Himalayan salt-pink accents (#D89A8E), and warm butcher-paper cards (#F4EDE4) with bold condensed editorial display typography (e.g. Fraunces or Playfair Display + crisp sans).
- Ensure 100% high-contrast readable navigation on dark hero backgrounds (never black text over dark imagery!).
- Organize the page cleanly around the four pillars under one Kilkeel roof: (1) 28-Day Himalayan Salt Chamber Butchery, (2) 200-Dish Hot Deli & Whisks Bakery, (3) 60-Seat Cunningham's Kitchen & Steak House with Kilkeel Harbour fish, and (4) Outside & Wholesale Catering.

INTERACTIVE UTILITY TO BUILD (working vanilla JS):
- An interactive "Plan Your Visit or Order" switcher with 4 tabs (Butchery Counter, Hot Deli & Afternoon Tea, Steak House & Cocktail Bar, Outside/Wholesale Catering) showing the relevant verified hours/last sittings (Fri 7pm, Sat 9pm, Sun 7pm) and a clean enquiry/call action using 028 4176 2385.

${bizFactsBlock("cunninghams-foodhall")}

${STRICT_HONESTY_BLOCK}`,
  },
  {
    slug: "26-extreme",
    variant: "v2-topo-swiss-utility",
    axis: "axis1-extreme-aesthetic-steering",
    refs: [],
    prompt: `Design a sharp, Swiss topographic & athletic utility homepage for 26 Extreme (26.events), the Warrenpoint-based endurance event organiser in the Mourne Mountains.

AESTHETIC DIRECTION:
- Break away from warm ivory paper: use stark alpine slate-black (#111413), crisp ordnance-survey contour grid lines, signal-orange or acid-lime trail markers, and tight Swiss Neo-Grotesque + tabular monospace typography (e.g. Space Grotesk + IBM Plex Mono).
- Editorial energy of an Ordnance Survey mountain race dossier crossed with modern European trail-running gear.

INTERACTIVE UTILITY TO BUILD (working vanilla JS):
- A working "Find Your Start Line" interactive filter & challenge matcher where runners filter by discipline (All, Trail Running, Ultras, Mountain Walking, Cycling, Virtual Challenges) AND experience level (First Trail, Seasoned Distance, Mountain Ultra), dynamically updating visible event cards (Mourne Way Marathon, Causeway Coast, Mourne Mountain challenges — do NOT invent fake exact ticket prices or specific 2024 dates; use seasonal labels like "Summer · Mourne Mountains" and link to 26.events).

${bizFactsBlock("26-extreme")}

${STRICT_HONESTY_BLOCK}`,
  },

  // === AXIS 2: MULTIMODAL REFERENCE STEERING (Live website screenshot input) ===
  {
    slug: "shelbourne-bakery",
    variant: "v2-multimodal-live-ref",
    axis: "axis2-multimodal-live-ref",
    refs: ["tools/juice-lab/refs/shelbourne-live.jpg"],
    prompt: `I have attached a screenshot of The Shelbourne Bakery & Restaurant's current legacy website in Newry so you can see its existing heritage identity and bakery photography cues. Ignore the broken "Lorem ipsum" text and dated WordPress layout on the old site — completely reimagine and elevate it into an iconic, warm, modern homepage worthy of a 1906 Newry institution.

DESIGN & INTERACTIVE GOALS:
- Honour its real heritage: over 100 years on Hill Street (with a second entrance on Margaret Street), known locally as "Café of the Artists", fully licensed 200-seat restaurant + in-house bakehouse & bespoke celebration cakes.
- Use a warm, inviting heritage palette inspired by a historic Irish town bakery & brass-and-teal tea room (deep Shelbourne teal #0D4A4E paired with warm flour-cream #FBF6EE and crust gold #C98B3E) — NO rotated unreadable bottom nav strips, ZERO horizontal overflow on desktop or mobile.
- Build a working interactive "Custom Celebration Cake Brief" builder (vanilla JS): choose Occasion (Birthday, Wedding, Christening, Anniversary, Family Gathering), Party Size (12–20, 25–40, 50+), Style/Flavour note, and Preferred Collection Day (Mon–Sat, 8am–6pm) -> generates a clean ready-to-send enquiry summary with direct mailto/call buttons to sales@shelbournebakery.com and +44 (0) 28 3026 2002 (never invent cake prices).

${bizFactsBlock("shelbourne-bakery")}

${STRICT_HONESTY_BLOCK}`,
  },
  {
    slug: "connor-maguire-art",
    variant: "v2-multimodal-live-ref",
    axis: "axis2-multimodal-live-ref",
    refs: ["tools/juice-lab/refs/connor-maguire-live.jpg"],
    prompt: `I have attached a screenshot of Connor Maguire Art & Framing's current website in Downpatrick. Use it only to understand the artist's real sensibility and dual practice (fine art painting/printmaking + bespoke picture framing), then elevate it into a museum-calibre monograph homepage.

DESIGN & INTERACTIVE GOALS:
- Give equal structural clarity to both halves of Connor's practice: (1) Original Paintings, Drawings & Limited-Edition Printmaking (RUA Associate, RHA, Ulster Museum, Mall Galleries, National Gallery of Ireland) and (2) Bespoke Picture Framing with personal County Down collection & delivery.
- Build a working interactive "Framing & Commission Brief" estimator (vanilla JS): toggle between "Bespoke Picture Framing" and "Artwork Commission", select Medium (Oil/Canvas, Watercolour/Paper, Print/Woodcut, Photograph/Memorabilia), Frame Mood (Natural Oak, Conservation White, Gilded Traditional, Dark Ash), and County Down town for collection/delivery -> outputs a crisp appointment brief ready to email art@connormaguire.com or call 07766 679906 (no invented prices).

${bizFactsBlock("connor-maguire-art")}

${STRICT_HONESTY_BLOCK}`,
  },

  // === AXIS 3: VISUAL SELF-CRITIQUE LOOP (Feeding Juice 1 its own v1 screenshots!) ===
  {
    slug: "mourne-scan-clinic",
    variant: "v2-self-critique",
    axis: "axis3-visual-self-critique",
    refs: [
      "tools/juice-lab/runs/mourne-scan-clinic/v1-baseline/desktop-fold.png",
      "tools/juice-lab/runs/mourne-scan-clinic/v1-baseline/desktop-full.png",
    ],
    prompt: `I have attached screenshots of your previous v1 design for Mourne Scan Clinic (both the hero fold and the full scrolled page). Critically inspect your own v1 design and produce a dramatically improved v2 redesign that fixes EVERY flaw while preserving its calm, authoritative clinical clarity:

SPECIFIC FLAWS IN v1 TO FIX:
1. HERO PHOTO HALLUCINATION: In v1, the hero image showed a woman holding a black wireless earbud case — completely unrelated to medical ultrasound! Replace it with serene, authentic clinical/architectural imagery (e.g. a calm sunlit modern consultation room, diagnostic ultrasound suite, or reassuring clinician consultation — NO weird consumer gadgets, NO armpit-touching voucher photos).
2. HUGE BLANK GAP: v1 had over 1,000px of empty grey dead space below the "Our Services" cards. Fix the layout CSS completely so every section flows tightly with balanced vertical rhythm.
3. HALLUCINATED FOOTER DATA: v1 leaked "Developed by Digital Park" and invented Mon–Fri 8am–5pm hours. Remove both completely — hours are strictly "By appointment".
4. PROMPT ECHO: Remove "is an independent health & care business".
5. ADD A REAL INTERACTIVE SCAN FINDER (vanilla JS): Let patients filter all verified scans by category (All Scans, General Ultrasound, Pregnancy & 3D/4D, DEXA & X-Ray, Specialist Breast Assessment), displaying the EXACT verified prices (£90 Aorta & Kidneys, £140 Abdominal Wall / Venoscan / Testes / Groin, £170 Carotids Doppler / Thyroid, £175 DEXA Bone Density, Private X-Ray from £140 with 1-hr radiologist reporting), clearly showing whether a medical referral is required (X-Ray requires referral; Ultrasound scans allow direct self-booking), and pre-filling a clean appointment request summary for 028 3026 3712 / info@mourneprivateclinic.com.

${bizFactsBlock("mourne-scan-clinic")}

${STRICT_HONESTY_BLOCK}`,
  },
  {
    slug: "mastercraft-joinery",
    variant: "v2-self-critique",
    axis: "axis3-visual-self-critique",
    refs: [
      "tools/juice-lab/runs/mastercraft-joinery/v1-baseline/desktop-fold.png",
      "tools/juice-lab/runs/mastercraft-joinery/v1-baseline/desktop-full.png",
    ],
    prompt: `I have attached screenshots of your previous v1 design for Mastercraft Joinery (hero fold + full scrolled page). Your v1 had strong European architectural studio taste (loved the inline staircase photo in the display headline and the timber beam photography!), but had several flaws to fix in v2:

SPECIFIC FLAWS IN v1 TO FIX:
1. BROKEN FADED PROJECTS SECTION: In v1, half the Projects list rows were invisible/faded out. Make every project/division row crisp, legible, and interactive.
2. UNVERIFIED CLAIMS & WEIRD WORKSHOP PHOTO: Remove the prompt echo ("We're an independent trades & workshops business"), remove the unverified "CNC machinery" claim, remove the weird yellow floor-sweeper robot photo, and fix the stale "© 2024" footer.
3. DUPLICATE NAVIGATION: v1 had both a centered "MENU" label and right-hand nav links. Make the header clean and unambiguous.
4. ADD A WORKING STAIRCASE & JOINERY SPECIFIER (vanilla JS): Homeowners, architects, and contractors can select Service (Bespoke Staircase, Machined Timber, Commercial Fit-Out), Client Type (Private Homeowner, Architect / Designer, Contractor / Conservation), Staircase Configuration (Straight Flight, Quarter-Turn Winder, Cut-String Feature, Commercial Balustrade), and Timber Feel (White Oak, Ash, Painted Softwood, Walnut), dynamically updating a clean Mayobridge workshop consultation brief ready to send to info@mastercraftjoinery.com or call 07761 576445.

${bizFactsBlock("mastercraft-joinery")}

${STRICT_HONESTY_BLOCK}`,
  },

  // === AXIS 4: COMPLEX INTERACTIVE DOMAIN UTILITIES ===
  {
    slug: "millers-close-cottages",
    variant: "v2-interactive-matcher",
    axis: "axis4-interactive-domain-utility",
    refs: [],
    prompt: `Design a warm, atmospheric Mourne Mountains countryside retreat homepage for Millers Close Holiday Accommodation (167 Bryansford Road, Kilcoo, beside Tollymore Forest Park).

KEY IMPROVEMENTS OVER A STATIC BROCHURE:
- Never use generic phrases like "Independent Places to Stay" or fake language switchers. Lead with the specific magic of staying at the edge of Tollymore Forest Park in the Mourne foothills.
- Build a genuinely useful INTERACTIVE STAY MATCHER (working vanilla JS) featuring all 5 real accommodations on site:
  1. Thrashing Mill (converted historic stone mill character)
  2. The Haystacks — highlighting clearly that **Haystack E is the ONLY pet-friendly unit on site**
  3. The Paddy Wagon (unique quirky countryside stay)
  4. Jimmy's Cottage (traditional self-catering cottage)
  5. Pat's Cottage (traditional self-catering cottage)
- Interactive controls: Toggle "Bringing a dog?" (instantly highlights Haystack E and explains politely why the other four are pet-free!), filter by Trip Mood (Romantic Escape, Mourne Walkers & Forest Park, Group / Friends Break), and click any stay to pre-fill a clean availability enquiry builder targeting enquiries@millersclose.com (never invent nightly prices or star ratings).

${bizFactsBlock("millers-close-cottages")}

${STRICT_HONESTY_BLOCK}`,
  },
  {
    slug: "gullion-bakery",
    variant: "v2-bake-schedule-tool",
    axis: "axis4-interactive-domain-utility",
    refs: [],
    prompt: `Design a characterful, tactile artisan bakery & morning café homepage for Gullion Bakery & Cafe in Drumintee beneath Slieve Gullion ("Modern Food, Traditional Methods").

DESIGN & INTERACTIVE GOALS:
- Ground the visual palette in blistered sourdough crust, dark stout/Guinness bread, slate-blue Slieve Gullion hills, and warm flour dust — editorial, sunlit, and unmistakably rural Irish artisan.
- Do NOT invent an online reservation or e-commerce system that doesn't exist.
- Build two genuinely helpful interactive vanilla JS utilities:
  1. "From the Oven & Kitchen" interactive counter switcher with 3 tabs: (a) Slow-Proved Breads (Sourdough & Guinness Bread), (b) Morning Viennoiserie & Bakes (Flaky Croissants, Pistachio / Nutella / White Chocolate Cruffins, Fruit Scones, Cookies, Brownies), and (c) Hot Café Plates (The Great Gullion Fry, Stacked Pancakes, Shakshuka with House Sourdough).
  2. "Plan Your Drive to Drumintee" interactive day-of-week checker (Mon–Sun buttons) that clearly shows open hours (Tue–Sat 7:30am–4:00pm, Sun 8:00am–2:00pm, Mon Closed) and lets visitors tap to build a quick "Call ahead to check loaves" note for +44 7704 739145.

${bizFactsBlock("gullion-bakery")}

${STRICT_HONESTY_BLOCK}`,
  },

  // === AXIS 5: STRICT FACTUAL HONESTY & ACCESSIBLE CIVIC UTILITY ===
  {
    slug: "rural-health-partnership",
    variant: "v2-strict-honesty-signposter",
    axis: "axis5-strict-honesty-civic",
    refs: [],
    prompt: `Design a warm, deeply dignified, high-accessibility community homepage for Rural Health Partnership, an independent Healthy Living Centre and registered Northern Ireland charity (Charity No. 101803) at the WALD Centre, Cullyhanna, serving South Armagh (#CaringforCommunities).

DESIGN & ACCESSIBILITY GOALS:
- Avoid sterile NHS-blue clinical coldness AND avoid glossy startup clichés. Use warm South Armagh hedgerow green, soft cream paper, high-contrast ink (WCAG AAA legibility), generous type sizes, and human warmth.
- Build a working interactive "Find Support in South Armagh" gentle signposter (vanilla JS): visitors click whichever of the 6 verified areas fits what they or a family member need today — Mental Health, Self Care, Physical Health, Physical Activity, Family & Child Support, or Skills Training & Support — and immediately see warm, jargon-free guidance on what RHP offers in that area plus one-tap phone contact (028 3086 1220) and directions to the WALD Centre, Tullynavall Road, Cullyhanna, BT35 0PZ.
- Do NOT invent an email address (none is published), do NOT invent office hours, do NOT invent statistics or testimonials.

${bizFactsBlock("rural-health-partnership")}

${STRICT_HONESTY_BLOCK}`,
  },

  // === AXIS 6: PROMPT DENSITY SENSITIVITY (Ultra-terse 4-sentence brief vs rich dossier) ===
  {
    slug: "shelbourne-bakery",
    variant: "v3-minimal-brief",
    axis: "axis6-minimal-prompt-sensitivity",
    refs: [],
    prompt: `Create a homepage for The Shelbourne Bakery & Restaurant at 69 Hill Street, Newry, County Down — a beloved family bakery and 200-seat licensed restaurant ("Café of the Artists") baking since 1906. Visitors come to order bespoke celebration cakes or stop in for all-day breakfasts, steaks, and home baking Monday to Saturday 8am–6pm. Contact: +44 (0) 28 3026 2002, sales@shelbournebakery.com. Make it unforgettable.`,
  },
];

async function runPool(items, concurrency, worker) {
  const results = [];
  let idx = 0;
  async function next() {
    while (idx < items.length) {
      const i = idx++;
      results[i] = await worker(items[i], i);
    }
  }
  await Promise.all(Array.from({ length: concurrency }, next));
  return results;
}

const filterArgs = process.argv.slice(2);
const selected =
  filterArgs.length > 0
    ? EXPERIMENTS.filter((e) => filterArgs.includes(`${e.slug}/${e.variant}`) || filterArgs.includes(e.slug))
    : EXPERIMENTS;

console.log(`Starting Phase 2 (${selected.length} targeted steering/multimodal/critique experiments, concurrency=4)...`);

const metas = await runPool(selected, 4, async (exp) => {
  const key = `${exp.slug}/${exp.variant}`;
  const outMeta = path.join(ROOT, "tools/juice-lab/runs", exp.slug, exp.variant, "meta.json");
  if (fs.existsSync(outMeta) && !process.env.FORCE) {
    console.log(`SKIP (exists): ${key}`);
    return JSON.parse(fs.readFileSync(outMeta, "utf8"));
  }
  const refPaths = (exp.refs || []).map((r) => path.join(ROOT, r));
  console.log(`CALLING juice/juice-1 -> ${key} [axis=${exp.axis}, refs=${refPaths.length}] ...`);
  try {
    const m = await runJuice({
      slug: exp.slug,
      variant: exp.variant,
      axis: exp.axis,
      prompt: exp.prompt,
      referenceImages: refPaths,
    });
    console.log(
      `DONE ${key} | ${(m.latencyMs / 1000).toFixed(1)}s | $${m.costUsd} | ${m.completionTokens} tok | ${m.tryjuiceImageCount} imgs | finish=${m.finishReason}`
    );
    return m;
  } catch (e) {
    console.error(`FAIL ${key}:`, e.message);
    return { slug: exp.slug, variant: exp.variant, error: e.message };
  }
});

const targets = metas.filter((m) => !m.error).map((m) => ({ slug: m.slug, variant: m.variant }));
if (targets.length > 0) {
  console.log(`\nRunning Chromium render + forensic audit on ${targets.length} Phase 2 runs...`);
  await auditTargets(targets);
}
console.log("\nPhase 2 complete!");
