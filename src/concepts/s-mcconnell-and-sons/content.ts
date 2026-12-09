import type { MapMarker } from "../_shell/LocalAreaMap.astro";
import type { MorphState } from "../_shell/StateMorphStage.astro";

export const SMC_CONTACT = {
  businessName: "S. McConnell & Sons",
  tagline: "Natural Mourne Granite · Quarried in Kilkeel since 1960",
  address: "184 Carrigenagh Road, Kilkeel, Co. Down, BT34 4QA",
  shortAddress: "184 Carrigenagh Road, Kilkeel, BT34 4QA",
  phone: "028 4176 3717",
  phoneHref: "tel:+442841763717",
  email: "info@smcconnellandsons.com",
  emailHref: "mailto:info@smcconnellandsons.com",
  mapsHref: "https://www.google.com/maps/search/?api=1&query=184+Carrigenagh+Road+Kilkeel+BT34+4QA",
  lat: 54.1082,
  lon: -5.9878,
} as const;

export const SMC_GRANITE_FINISHES: MorphState[] = [
  {
    id: "split-faced",
    label: "Split-Faced Ashlar",
    hex: "#9b9589",
    sublabel: "Hand-pitched natural Mourne granite — architectural & cladding",
    src: "/media/concepts/s-mcconnell-and-sons/granite-wall-albedo.webp",
  },
  {
    id: "bush-hammered",
    label: "Bush-Hammered Silver",
    hex: "#b7b9b8",
    sublabel: "Fine-pecked uniform texture — civic steps, kerbs & lintels",
    src: "/media/concepts/s-mcconnell-and-sons/granite-wall-bush-hammered.webp",
  },
  {
    id: "honed",
    label: "Honed Dark Granite",
    hex: "#454a4f",
    sublabel: "Smooth satin crystalline finish — carved friezes & memorials",
    src: "/media/concepts/s-mcconnell-and-sons/granite-wall-honed.webp",
  },
];

export interface StoneDivision {
  id: string;
  label: string;
  heading: string;
  summary: string;
  deliverables: string[];
  recommendedFinish: string;
  typicalScope: string;
}

export const SMC_DIVISIONS: StoneDivision[] = [
  {
    id: "quarrying",
    label: "Quarrying",
    heading: "Direct extraction of natural Mourne Granite.",
    summary:
      "Quarried on Carrigenagh Road above Kilkeel since 1960, our own beds yield dense, frost-resistant Mourne granite in consistent silver-grey, warm buff, and flecked crystal tones for masonry, civil works, and bespoke cutting.",
    deliverables: [
      "Primary quarry blocks selected for grain and colour continuity",
      "Sawn slabs, kerbs, quoins, and random or coursed building stone",
      "Direct supply to architects, main contractors, and private builds",
    ],
    recommendedFinish: "Split-Face Dressed or Flamed",
    typicalScope: "Structural masonry, civic hardscapes, and bespoke block supply",
  },
  {
    id: "new-build",
    label: "New Build",
    heading: "Architectural cladding, quoins, sills, and lintels.",
    summary:
      "From rural one-off dwellings in the Mournes to landmark commercial facades, we saw, dress, and palletise granite cladding, heads, cills, plinth courses, and entrance steps to exact architectural drawings.",
    deliverables: [
      "Hand-dressed and guillotine-cropped granite walling stone",
      "Precision CNC-cut cills, lintels, copings, and chamfered quoins",
      "Sample panels supplied ahead of planning and facade sign-off",
    ],
    recommendedFinish: "Split-Face Dressed & Honed Trim",
    typicalScope: "Residential elevations, extensions, and commercial facades",
  },
  {
    id: "churches",
    label: "Churches",
    heading: "Ecclesiastical stonework, sanctuaries, and parish maintenance.",
    summary:
      "Decades of parish and cathedral stonework across Ireland — crafting altars, ambos, baptismal fonts, sanctuary steps, and matching external ashlar repairs that honour historic church fabric.",
    deliverables: [
      "Sanctuary furnishings, plinths, and carved liturgical stonework",
      "Bespoke steps, entrance aprons, and boundary walls",
      "Sensitive masonry repair and conservation cleaning",
    ],
    recommendedFinish: "Honed Satin or Fine Axed",
    typicalScope: "Sanctuaries, parish churches, and heritage grounds",
  },
  {
    id: "restoration",
    label: "Restoration",
    heading: "Conservation masonry and heritage granite repair.",
    summary:
      "Matching original Mourne granite tooling, joint profiles, and mineral character for listed buildings, bridges, piers, and civic monuments — paired with Finalit conservation cleaning and protection.",
    deliverables: [
      "Indent repairs and hand-tooled replacement blocks",
      "Lime-compatible repointing and structural stone stabilisation",
      "Non-abrasive Finalit stain, algae, and carbon removal",
    ],
    recommendedFinish: "Hand-Tooled / Conservation Matched",
    typicalScope: "Listed buildings, civic masonry, and historic estates",
  },
  {
    id: "monuments",
    label: "Monuments",
    heading: "Civic memorials, plaques, and monumental masonry.",
    summary:
      "Enduring public memorials, commemorative monoliths, and carved headstones cut from dense Mourne granite that holds crisp lettering through coastal weather for generations.",
    deliverables: [
      "Bespoke civic monoliths, plinths, and inscribed memorials",
      "Deep-cut lettering, gilded or lead-inlaid inscriptions",
      "Foundation preparation, craneage, and on-site fixing",
    ],
    recommendedFinish: "Mirror Polished Face with Split Sides",
    typicalScope: "Civic memorials, townland markers, and family monuments",
  },
  {
    id: "features",
    label: "Features",
    heading: "Entrance piers, hearths, gateposts, and garden architecture.",
    summary:
      "Turn raw quarry weight into lasting focal points: sweeping granite entrance walls, monolithic gate piers, outdoor seating, fireplace surrounds, and custom water or courtyard features.",
    deliverables: [
      "Monolithic entrance piers, pier caps, and curved wing walls",
      "Interior granite hearths, mantels, and architectural steps",
      "Garden benches, bollards, and bespoke landscaped stonework",
    ],
    recommendedFinish: "Flamed Non-Slip or Honed Satin",
    typicalScope: "Driveway entrances, courtyards, and architectural interiors",
  },
];

export interface ProcessStage {
  step: string;
  title: string;
  detail: string;
}

export const SMC_PROCESS: ProcessStage[] = [
  {
    step: "01",
    title: "Design",
    detail:
      "Review drawings, site levels, and sample blocks at Carrigenagh Road. We advise on bed depth, joint width, finish texture, and fixing schedules before a single slab is sawn.",
  },
  {
    step: "02",
    title: "Manufacture",
    detail:
      "Blocks are quarried, wire-sawn, CNC-profiled, and hand-dressed by our Kilkeel stonemasons so every quoin, cill, and cladding return fits cleanly on site.",
  },
  {
    step: "03",
    title: "Install",
    detail:
      "Coordinated delivery and specialist masonry installation across Northern Ireland and Ireland, ensuring accurate plumb lines, mortar joints, and structural fixing.",
  },
  {
    step: "04",
    title: "Maintenance",
    detail:
      "Ongoing protection, deep cleaning, and impregnation using Finalit professional stone care systems — supplied exclusively across the UK and Ireland by S. McConnell & Sons.",
  },
];

export interface SpecProjectPreset {
  id: string;
  label: string;
  unitLabel: string;
  min: number;
  max: number;
  step: number;
  defaultVal: number;
  defaultFinish: string;
  bedSpec: string;
  leadGuidance: string;
  finalitPairing: string;
}

export const SMC_SPEC_PROJECTS: SpecProjectPreset[] = [
  {
    id: "new-build",
    label: "New Build Cladding",
    unitLabel: "m² wall area",
    min: 10,
    max: 240,
    step: 5,
    defaultVal: 65,
    defaultFinish: "split",
    bedSpec: "100–125 mm cropped Mourne granite cladding with sawn bed and matching quoins",
    leadGuidance: "Quarry selection & dressing scheduled 4–6 weeks ahead of scaffold",
    finalitPairing: "Finalit No. 21S Pore Filler + No. 22 Impregnation after mortar cure",
  },
  {
    id: "restoration",
    label: "Restoration",
    unitLabel: "m² facade / repair",
    min: 5,
    max: 180,
    step: 5,
    defaultVal: 35,
    defaultFinish: "flamed",
    bedSpec: "Colour-matched Mourne granite indent blocks & lime-compatible bedding",
    leadGuidance: "Site survey & stone matching prior to heritage specification sign-off",
    finalitPairing: "Finalit No. 1 Intensive Cleaner + No. 10 Lime & Cement Residue Remover",
  },
  {
    id: "monument",
    label: "Monument",
    unitLabel: "linear m / footprint",
    min: 1,
    max: 20,
    step: 1,
    defaultVal: 3,
    defaultFinish: "polished",
    bedSpec: "Solid quarry monolith or die & base cut from dense, low-porosity Mourne block",
    leadGuidance: "Inscription layout approval & workshop dressing (3–5 weeks)",
    finalitPairing: "Finalit No. 22 Premium Impregnation for coastal moss & salt resistance",
  },
  {
    id: "feature",
    label: "Feature",
    unitLabel: "m² / pier & wall run",
    min: 4,
    max: 120,
    step: 2,
    defaultVal: 24,
    defaultFinish: "honed",
    bedSpec: "Hand-dressed entrance piers, pierced caps, curved walls, or interior hearth slabs",
    leadGuidance: "Template check & custom masonry fabrication at Carrigenagh Road",
    finalitPairing: "Finalit No. 22 Oil & Water Repellent Impregnation (UV-stable)",
  },
  {
    id: "finalit",
    label: "Finalit Care",
    unitLabel: "m² surface to treat",
    min: 10,
    max: 400,
    step: 10,
    defaultVal: 80,
    defaultFinish: "honed",
    bedSpec: "Sole UK & Ireland Finalit stone care programme for granite, limestone, slate & porcelain",
    leadGuidance: "Direct UK & Ireland dispatch or on-site specialist treatment quote",
    finalitPairing: "Finalit No. 1 Cleaner + No. 21S / No. 22 Breathable Protection System",
  },
];

export interface FinishOption {
  id: string;
  label: string;
  textureNote: string;
}

export const SMC_FINISHES: FinishOption[] = [
  {
    id: "split",
    label: "Split-Face Dressed",
    textureNote: "Natural fractured quartz face that catches raking coastal light.",
  },
  {
    id: "flamed",
    label: "Flamed / Bush-Hammered",
    textureNote: "Textured, high-grip architectural surface ideal for steps, paving, and plinths.",
  },
  {
    id: "honed",
    label: "Honed Satin",
    textureNote: "Smooth matte plane revealing tight granite crystal without harsh glare.",
  },
  {
    id: "polished",
    label: "Mirror Polished",
    textureNote: "Deep reflective sheen for crisp inscriptions, plaques, and sanctuary stonework.",
  },
];

export const SMC_MAP_MARKERS: MapMarker[] = [
  { name: "Kilkeel", lon: -5.993, lat: 54.0608, note: "6 min south via Carrigenagh Rd", side: "b" },
  { name: "Annalong", lon: -5.899, lat: 54.1112, note: "10 min east to the coast", side: "r" },
  { name: "Silent Valley", lon: -6.004, lat: 54.142, note: "Mourne upland reservoir", side: "t" },
  { name: "Warrenpoint", lon: -6.254, lat: 54.101, note: "22 min west along the lough", side: "l" },
  { name: "Newcastle", lon: -5.889, lat: 54.212, note: "20 min north via A2", side: "r" },
];
