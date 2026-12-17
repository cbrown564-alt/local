export const business = {
  name: "Shutterfly",
  shortName: "Shutterfly",
  town: "Newcastle",
  place: "Newcastle",
  county: "County Down",
  address: "Portobello, 139 Central Promenade, Newcastle, Co. Down, BT33 0EU",
  postcode: "BT33 0EU",
  lat: 54.20507,
  lon: -5.89306,
  phone: "028 437 98 222",
  phoneHref: "tel:+442843798222",
  email: "hello@shutterflyni.co.uk",
  emailHref: "mailto:hello@shutterflyni.co.uk",
  website: "https://shutterflyni.co.uk/",
  websiteLabel: "shutterflyni.co.uk",
} as const;

export const shutterRanges = [
  {
    id: "antigua",
    name: "Antigua (Entry Craftwood)",
    lead: "8–10 weeks standard",
    detail:
      "MDF with a hard-wearing extruded polypropylene coating in 5 shades of white — scuff and moisture resistant for everyday windows.",
  },
  {
    id: "bermuda",
    name: "Bermuda (Painted Craftwood + ABS)",
    lead: "8–10 weeks standard",
    detail:
      "Sustainably sourced MDF frame paired with lightweight ABS louvres in the full painted colour range with an eggshell timber-like finish.",
  },
  {
    id: "cuba-fiji",
    name: "Cuba & Fiji (Hardwood)",
    lead: "8–10w square · 10–12w shaped",
    detail:
      "Premium hardwood S-Craft plantation shutters suited to stained or painted finishes, multi-panel runs and arched or angled shaped windows.",
  },
  {
    id: "java",
    name: "Java (100% Waterproof ABS)",
    lead: "8–10 weeks standard",
    detail:
      "Built for bathrooms, wet rooms and high-humidity coastal windows without warping or swelling.",
  },
  {
    id: "security",
    name: "Aluminium Security Shutters",
    lead: "Certified NI & ROI installer",
    detail:
      "External and internal architectural aluminium security shutters — Shutterfly is certified to supply and install them across NI and ROI.",
  },
  {
    id: "purewood-vision",
    name: "PureWood & Vision Blinds",
    lead: "Matched to S-Craft colours",
    detail:
      "PureWood venetians with patented hidden cord holes (14 paints, 19 stains, 38 tapes, 10-coat UV Hygienilac finish) alongside sheer-to-privacy Vision blinds.",
  },
] as const;

export const practicalFacts = [
  {
    title: "Zero VAT on new builds",
    detail: "Manual plantation shutters and blinds qualify for 0% VAT on qualifying new-build properties.",
  },
  {
    title: "S-Craft UK market leaders",
    detail: "Supplied and fitted with experience since 2004, finished in 6 factory coats with UV protection plus touch-up paint included.",
  },
  {
    title: "Free delivery & home swatches",
    detail: "We bring full timber and fabric swatch books to your home survey across a 60-mile radius of Newcastle and remove all packaging on fitting.",
  },
  {
    title: "Clear deposit & lead times",
    detail: "50% deposit to place your made-to-measure order, with the balance due only once you approve the finished installation.",
  },
] as const;

export const sfImages = {
  hero: {
    jpg: "/media/concepts/shutterfly-ni/newcastle-plantation-shutters.jpg",
    webp1265: "/media/concepts/shutterfly-ni/newcastle-plantation-shutters-1265.webp",
    webp640: "/media/concepts/shutterfly-ni/newcastle-plantation-shutters-640.webp",
    alt: "Sunlit coastal County Down Georgian bay-window living room fitted with crisp ivory painted hardwood plantation shutters casting clean afternoon louvre shadows",
    caption: "AI visualisation · Made-to-measure S-Craft hardwood plantation shutters fitted to a coastal bay window.",
  },
  detail: {
    jpg: "/media/concepts/shutterfly-ni/shutter-timber-swatches.jpg",
    webp1265: "/media/concepts/shutterfly-ni/shutter-timber-swatches-1265.webp",
    webp640: "/media/concepts/shutterfly-ni/shutter-timber-swatches-640.webp",
    alt: "Overhead interior studio flat-lay showing plantation shutter louvre cross-sections, matte white, stone-grey and golden-oak swatches, woven blind tapes and brass hinges",
    caption: "AI visualisation · S-Craft louvre profiles, painted and stained timber swatches and decorative blind tapes.",
  },
} as const;

export const sfMapMarkers = [
  { name: "Dundrum", lon: -5.844, lat: 54.259, note: "8 min north", side: "l" as const },
  { name: "Castlewellan", lon: -5.941, lat: 54.258, note: "10 min northwest", side: "l" as const },
  { name: "Downpatrick", lon: -5.717, lat: 54.328, note: "22 min northeast", side: "r" as const },
  { name: "Kilkeel", lon: -5.992, lat: 54.06, note: "25 min south", side: "l" as const },
];
