export const business = {
  name: "Rooney Fish",
  shortName: "Rooney Fish",
  town: "Kilkeel",
  place: "Kilkeel",
  county: "County Down",
  address: "The Harbour, Kilkeel, Co. Down, BT34 4AX",
  postcode: "BT34 4AX",
  lat: 54.0602,
  lon: -5.99212,
  phone: "+44 (028) 4176 3071",
  phoneHref: "tel:+442841763071",
  email: "sales@rooneyfish.com",
  emailHref: "mailto:sales@rooneyfish.com",
  website: "https://rooneyfish.com/",
  websiteLabel: "rooneyfish.com",
} as const;

export interface ShellfishLine {
  id: "langoustine" | "scampi-off" | "scampi-on" | "crab" | "whelks" | "oysters";
  name: string;
  origin: string;
  summary: string;
  grades: readonly string[];
  packFormat: string;
  processNote: string;
}

export const shellfishLines: readonly ShellfishLine[] = [
  {
    id: "langoustine",
    name: "Irish Sea Langoustine",
    origin: "Kilkeel fleet · 10m–26m vessels",
    summary:
      "Landed straight to our Kilkeel quayside plant, washed in purified solution, graded from 4 to 70 pieces per kilo and frozen in liquid nitrogen at -100°C for around 15 minutes.",
    grades: [
      "4–8 pieces/kg (Extra Large Whole)",
      "9–15 pieces/kg (Large Whole)",
      "16–20 pieces/kg (Medium Whole)",
      "21–30 pieces/kg (Standard Whole)",
      "31–70 pieces/kg (Small / Catering)",
    ],
    packFormat: "Glazed, batch-labelled & stored at -18°C (24-month shelf life)",
    processNote: "Liquid nitrogen frozen at -100°C to lock in natural sweetness.",
  },
  {
    id: "oysters",
    name: "Rooney Millbay Oysters",
    origin: "Carlingford Lough farm · est. 2014",
    summary:
      "Pacific oysters grown from hatchery seed in the nutrient-rich waters of Carlingford Lough, depurated in our state-of-the-art purification system and awarded 3 Great Taste Gold Stars (Top 50 Foods in the World).",
    grades: [
      "Depurated Live Pacific Oysters (Trade Box)",
      "Hospitality Raw Bar Grading",
      "International Export Live Pack",
    ],
    packFormat: "Depurated, cleaned, hand-graded & packed to order",
    processNote: "3-Star Great Taste Award & Top 50 Foods in the World (2016).",
  },
  {
    id: "crab",
    name: "Irish Brown Crab",
    origin: "Traditional day-boat pot fishing",
    summary:
      "100% guaranteed female brown crabs prized for full, sweet white meat and rich roe content — fished daily by traditional pot boats with peak roe landings from September through December.",
    grades: [
      "Whole Cooked Female Crab (Deep Amber Shell)",
      "Peak-Roe Autumn/Winter Selection (Sept–Dec)",
      "Live & Export Graded Brown Crab",
    ],
    packFormat: "Cooked shortly after landing & hand-graded on the quay",
    processNote: "100% female guaranteed for sweet meat and rich roe.",
  },
  {
    id: "scampi-off",
    name: "Scampi Tails (Shell-Off)",
    origin: "Kilkeel quayside IQF grading",
    summary:
      "Tailed Irish Sea langoustines individually quick-frozen with liquid nitrogen, glazed and packed in labelled 454g bags ready for kitchens and processors.",
    grades: ["Jumbo (21/30)", "Gourmet (30/45)", "Select (45/60)"],
    packFormat: "Packed in 454g labelled IQF bags · stored at -18°C",
    processNote: "Nitrogen IQF frozen for crisp separation and zero drip loss.",
  },
  {
    id: "scampi-on",
    name: "Scampi Tails, Heads & Claws (Shell-On)",
    origin: "Kilkeel quayside blast & IQF plant",
    summary:
      "Shell-on tails graded into 1kg or 2kg packs, alongside langoustine heads and claws blast-frozen into 10kg blocks for bisques, stocks and international wholesale.",
    grades: [
      "Ex-Large Shell-On Tails (40/60)",
      "Large Shell-On Tails (60/90)",
      "Small Shell-On Tails (90/110)",
      "Heads & Claws (10kg Blast-Frozen Box)",
    ],
    packFormat: "1kg / 2kg labelled bags (tails) or 10kg boxes (heads & claws)",
    processNote: "Zero waste across the Irish Sea langoustine catch.",
  },
  {
    id: "whelks",
    name: "Irish Sea Whelks",
    origin: "Low-impact day-boat pots",
    summary:
      "Harvested sustainably with traditional pots and hand-graded aboard small day boats so undersize whelks return immediately and alive to the Irish Sea before same-day landing.",
    grades: [
      "Whole Cooked Whelks (Day-Boat Landed)",
      "Export Graded Whelk Meat",
    ],
    packFormat: "Same-day landing, cooked & blast-frozen on the quayside",
    processNote: "Hand-graded alive on board; low-impact traditional pot fishery.",
  },
];

export const plantCapabilities = [
  {
    title: "6,000+ sq m EU-approved plant",
    detail: "Quayside processing in Kilkeel with nitrogen freezing, blast freezing, cooking lines, automated grading and cold storage.",
  },
  {
    title: "In-house quality laboratory",
    detail: "Dedicated on-site testing backed by BRC Food Certification, SAI Global Standard and top Seafish Authority accreditation.",
  },
  {
    title: "Own fleet & local day boats",
    detail: "Vessels from 10m to 26m capable of processing at sea, within four hours of every Irish port for same-day landings.",
  },
  {
    title: "Exporting to 15 countries",
    detail: "Supplying home hospitality across Ireland and the UK alongside Europe, the Far East and South America since 1975.",
  },
] as const;

export const rfImages = {
  hero: {
    jpg: "/media/concepts/rooney-fish/kilkeel-harbour-langoustines.jpg",
    webp1265: "/media/concepts/rooney-fish/kilkeel-harbour-langoustines-1265.webp",
    webp640: "/media/concepts/rooney-fish/kilkeel-harbour-langoustines-640.webp",
    alt: "Freshly landed whole Irish Sea langoustines glistening on crushed ice beside trawlers moored at Kilkeel Harbour at dawn",
    caption: "AI visualisation · Whole Irish Sea langoustines landed at Kilkeel Harbour before quayside grading and nitrogen freezing.",
  },
  detail: {
    jpg: "/media/concepts/rooney-fish/millbay-oysters-brown-crab.jpg",
    webp1265: "/media/concepts/rooney-fish/millbay-oysters-brown-crab-1265.webp",
    webp640: "/media/concepts/rooney-fish/millbay-oysters-brown-crab-640.webp",
    alt: "Shucked Carlingford Lough Pacific oysters on crushed ice beside a cooked deep-amber Irish brown crab and langoustine tails on County Down slate",
    caption: "AI visualisation · Carlingford Lough Millbay Oysters alongside cooked female Irish brown crab on County Down slate.",
  },
} as const;

export const rfMapMarkers = [
  { name: "Carlingford Lough", lon: -6.131, lat: 54.054, note: "Millbay Oyster Farm (est. 2014)", side: "l" as const },
  { name: "Annalong Harbour", lon: -5.9016, lat: 54.1095, note: "10 min north along A2", side: "r" as const },
  { name: "Warrenpoint", lon: -6.255, lat: 54.101, note: "20 min west", side: "l" as const },
  { name: "Newcastle", lon: -5.889, lat: 54.213, note: "25 min north", side: "r" as const },
];
