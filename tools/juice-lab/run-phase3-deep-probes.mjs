#!/usr/bin/env node
/**
 * Phase 3: Deep v3 Probes
 * 1. mourne-scan-clinic/v3-converge-loop: 3rd-gen visual iteration (v1->v2->v3) + explicit ban on opacity:0 scroll-reveal traps
 * 2. mastercraft-joinery/v3-mourne-made-style-transfer: Multimodal style transfer from real Mourne Made Wave 36 cards
 * 3. millers-close-cottages/v3-local-realism-fix: Visual self-critique fixing blank JS grid + steering image gen from Aspen chalet to Irish Mourne stone cottages
 */
import fs from "node:fs";
import path from "node:path";
import { runJuice } from "./run-juice.mjs";
import { auditTargets } from "./audit-render.mjs";

const ROOT = process.cwd();
const businesses = JSON.parse(fs.readFileSync(path.join(ROOT, "tools/juice-lab/businesses.json"), "utf8")).businesses;
const bySlug = Object.fromEntries(businesses.map((b) => [b.slug, b]));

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

const NO_OPACITY_TRAP_RULE = `
CRITICAL TECHNICAL & FACTUAL RULES:
- DO NOT use opacity: 0 scroll-reveal animations or IntersectionObserver fade-ins anywhere in CSS or JS. Every single heading, card, list row, and dynamically rendered item MUST start and stay visible at opacity: 1.
- Use ONLY verified contact details, prices, and hours. Zero invented emails, phones, hours, testimonials, or agency credits.
- Include one quiet footer line: "Photography on this preview is illustrative."
`.trim();

const PROBES = [
  {
    slug: "mourne-scan-clinic",
    variant: "v3-converge-loop",
    axis: "phase3-v3-convergence-loop",
    refs: ["tools/juice-lab/runs/mourne-scan-clinic/v2-self-critique/desktop-full.png"],
    prompt: `This is iteration v3 (following v1 and v2). Attached is the full-page render of your v2 design for Mourne Scan Clinic. Your v2 was already very strong — calm sunlit clinic photography, clear category filter, accurate "By appointment" footer, and zero hallucinations.

MAKE ONLY SURGICAL FIXES TO CONVERGE v2 INTO PRODUCTION-READY v3:
1. In v2's "Our Services" list, rows 4 through 9 (Carotids Doppler £170, Thyroid £170, Testes £140, Groin £140, DEXA £175, Private X-Ray from £140) rendered with MISSING/INVISIBLE titles and prices above their descriptions! Ensure EVERY SINGLE scan row renders its full bold title, exact price, referral badge ("Self-Booking" vs "GP Referral Required"), description, and working "Request This Scan" button immediately at opacity: 1.
2. Make clicking the left category tabs (All Scans, General Ultrasound, Pregnancy & 3D/4D, DEXA & X-Ray, Specialist Breast Assessment) genuinely filter the visible scan rows AND update a visible count (e.g. "Showing 9 scans"), and clicking any scan's "Request This Scan" button opens/populates a clean inline appointment summary panel at the bottom with the selected scan name, price, referral note, and 028 3026 3712 / info@mourneprivateclinic.com.
3. Preserve v2's calm white-and-warm-oak aesthetic and typography tightly — do NOT regress the hero image or re-introduce blank gaps.

${bizFactsBlock("mourne-scan-clinic")}

${NO_OPACITY_TRAP_RULE}`,
  },
  {
    slug: "mastercraft-joinery",
    variant: "v3-mourne-made-style-transfer",
    axis: "phase3-mourne-made-style-transfer",
    refs: [
      "public/media/og/tony-patterson-sportsgrounds.jpg",
      "public/media/og/groupwork-coffee-roasters.jpg",
    ],
    prompt: `I have attached two reference screenshots showing our studio's bespoke editorial design language (modern high-craft sans-serif display typography with a brand-native highlighted <mark> phrase in the H1, crisp architectural framing, grounded local tone, zero agency gimmickry).

TRANSFER ONLY THAT DESIGN CRAFT & DISCIPLINE (NOT the sports or coffee content!) to design a completely original homepage for Mastercraft Joinery in Mayobridge, Newry, Co. Down:
- Pair a bold architectural sans-serif display headline (e.g. Bricolage Grotesque, Plus Jakarta Sans, or Space Grotesk — NOT thin Roboto or serif italics) with a warm oak-amber highlighted <mark> phrase on a single unbroken line, over a tactile workshop & timber palette (warm stone paper #F5F2EB, deep workshop slate #1B211E, seasoned white-oak gold #C58B3B).
- Feature authentic handcrafted wooden staircase & architectural timber photography (no robots, no floating blades).
- Include a clean, immediately visible (opacity: 1) working "Staircase & Joinery Specifier" interactive tool (Service Division, Client Type, Staircase Shape, Timber Species -> generates a ready-to-send Mayobridge workshop brief for info@mastercraftjoinery.com / 07761 576445).

${bizFactsBlock("mastercraft-joinery")}

${NO_OPACITY_TRAP_RULE}`,
  },
  {
    slug: "millers-close-cottages",
    variant: "v3-local-realism-fix",
    axis: "phase3-local-realism-and-grid-fix",
    refs: ["tools/juice-lab/runs/millers-close-cottages/v2-interactive-matcher/desktop-full.png"],
    prompt: `Attached is the full-page render of your v2 prototype for Millers Close Holiday Accommodation (167 Bryansford Road, Kilcoo, beside Tollymore Forest Park, Co. Down). Fix three specific issues from v2 in this v3 iteration:

1. FIX THE BLANK STAY FINDER GRID: In v2, the five stay cards under "Stay finder" rendered completely invisible (blank white box!) due to scroll-reveal opacity CSS. Render ALL FIVE stays (Thrashing Mill, The Haystacks / Haystack E [Pet-Friendly], The Paddy Wagon, Jimmy's Cottage, Pat's Cottage) immediately visible at opacity: 1 in a crisp responsive card grid, with working mood filter pills AND a live "Bringing a dog?" toggle that cleanly filters to Haystack E while politely noting the other four stays are pet-free.
2. FIX GEOGRAPHIC REALISM OF IMAGERY: v2's hero showed a giant glossy Pacific Northwest / Aspen timber-and-glass luxury mansion — that does not look like rural County Down! Art-direct the imagery specifically to Northern Ireland Mourne vernacular: traditional whitewashed and granite-stone Irish country cottages, dry-stone Mourne walls, slate roofs, mossy woodland paths of Tollymore Forest Park, and soft overcast/golden Irish mountain light.
3. CLEAN HEADER: v2 had "Contact" twice side-by-side in the top-right pill navbar. Keep navigation crisp with zero duplicate links.

${bizFactsBlock("millers-close-cottages")}

${NO_OPACITY_TRAP_RULE}`,
  },
];

console.log(`Starting Phase 3 (${PROBES.length} v3 deep probes in parallel)...`);
const metas = await Promise.all(
  PROBES.map(async (exp) => {
    const key = `${exp.slug}/${exp.variant}`;
    const refPaths = exp.refs.map((r) => path.join(ROOT, r));
    console.log(`CALLING juice/juice-1 -> ${key} [refs=${refPaths.length}] ...`);
    try {
      const m = await runJuice({
        slug: exp.slug,
        variant: exp.variant,
        axis: exp.axis,
        prompt: exp.prompt,
        referenceImages: refPaths,
      });
      console.log(`DONE ${key} | ${(m.latencyMs / 1000).toFixed(1)}s | $${m.costUsd} | ${m.completionTokens} tok | ${m.tryjuiceImageCount} imgs`);
      return m;
    } catch (e) {
      console.error(`FAIL ${key}:`, e.message);
      return { slug: exp.slug, variant: exp.variant, error: e.message };
    }
  })
);

const targets = metas.filter((m) => !m.error).map((m) => ({ slug: m.slug, variant: m.variant }));
if (targets.length > 0) {
  await auditTargets(targets);
}
console.log("Phase 3 complete!");
