export const business = {
  name: "Gary Patterson Architects",
  shortName: "Gary Patterson Architects",
  town: "Strangford",
  place: "Strangford",
  county: "County Down",
  address: "Woodlea Studio, 10 Castleward Road, Strangford, Downpatrick, Co. Down, BT30 7LY",
  postcode: "BT30 7LY",
  lat: 54.36559,
  lon: -5.56281,
  phone: "+44 (028) 4488 1863",
  phoneHref: "tel:+442844881863",
  email: "info@garypattersonarchitects.com",
  emailHref: "mailto:info@garypattersonarchitects.com",
  website: "https://www.garypattersonarchitects.com/",
  websiteLabel: "garypattersonarchitects.com",
} as const;

export interface PracticeStream {
  id: "rural-pps21" | "extensions" | "conservation" | "commercial";
  name: string;
  tag: string;
  summary: string;
  localExamples: string;
  deliverables: readonly string[];
}

export const practiceStreams: readonly PracticeStream[] = [
  {
    id: "rural-pps21",
    name: "Rural Dwellings & PPS21 Sites",
    tag: "Countryside planning & new builds",
    summary:
      "Site feasibility, concept sketching and full planning submissions across all PPS21 rural routes: farm dwellings, replacement homes, outbuilding conversions and infill sites.",
    localExamples: "Split-level & replacement dwellings in Annacloy, Seaforde, Kilclief & Crossgar",
    deliverables: [
      "PPS21 New Dwelling on a Farm",
      "PPS21 Replacement Dwelling",
      "PPS21 Conversion of Out-buildings",
      "PPS21 Infill Site / Personal Circumstances",
    ],
  },
  {
    id: "extensions",
    name: "Extensions, Remodelling & Studios",
    tag: "Single, two & three-storey works",
    summary:
      "Kitchen extensions, garden studios, roofspace conversions and disabled adaptations drawn in 3D so clients can walk through daylight and proportions before building.",
    localExamples: "Garden Studio Strangford, Kitchen Extension Downpatrick, Welby House Newcastle",
    deliverables: [
      "Single-Storey Kitchen Extension or Garden Studio",
      "Two-Storey Extension & Whole-House Remodel",
      "Roofspace Conversion",
      "Disabled Facilities Extension & Adaptation",
    ],
  },
  {
    id: "conservation",
    name: "Conservation & Coastal Refurbishment",
    tag: "Sensitive historic fabric",
    summary:
      "Thoughtful refurbishment and contemporary interventions for historic coastal buildings, boathouses and traditional stone properties around Strangford Lough.",
    localExamples: "Boat House Refurbishment Portaferry & House Extension Killyleagh",
    deliverables: [
      "Coastal Boathouse or Listed Refurbishment",
      "Sensitive Extension to Period Dwelling",
      "Interior Design & Spatial Refurbishment",
      "Feasibility & Heritage Consultation",
    ],
  },
  {
    id: "commercial",
    name: "Commercial, Leisure & Educational",
    tag: "Public & community buildings",
    summary:
      "End-to-end architectural design, building control and project management for nurseries, visitor attractions, multi-unit residential schemes and sports venues.",
    localExamples: "Exploris Aquarium Portaferry, Daycare Nursery Ballynahinch, 3 Dwellings Dromara",
    deliverables: [
      "Educational or Daycare Facility",
      "Commercial, Visitor or Leisure Venue",
      "Multi-Dwelling Residential Development",
      "Building Control & Full Project Management",
    ],
  },
];

export const practiceStages = [
  {
    title: "Architectural Feasibility & 3D Modelling",
    detail: "Early site appraisal and 3D digital modelling to test orientation, views, planning viability and budget before committing.",
  },
  {
    title: "Planning & PPS21 Submissions",
    detail: "Full planning drawings and rural policy statements tailored to Lecale, Strangford Lough and County Down contexts.",
  },
  {
    title: "Building Control & Interior Design",
    detail: "Detailed technical construction packages paired with interior refurbishment and material coordination.",
  },
  {
    title: "Project Management & Tutoring",
    detail: "On-site contract administration through completion, alongside specialist architectural tutoring from Woodlea Studio.",
  },
] as const;

export const gpImages = {
  hero: {
    jpg: "/media/concepts/gary-patterson-architects/strangford-coastal-architecture.jpg",
    webp1265: "/media/concepts/gary-patterson-architects/strangford-coastal-architecture-1265.webp",
    webp640: "/media/concepts/gary-patterson-architects/strangford-coastal-architecture-640.webp",
    alt: "Contemporary County Down coastal house with dry-laid grey Mourne stone walls, blackened larch cladding and expansive glazing overlooking calm lough water",
    caption: "AI visualisation · Contemporary stone and timber coastal architecture in County Down.",
  },
  detail: {
    jpg: "/media/concepts/gary-patterson-architects/woodlea-architect-drawings.jpg",
    webp1265: "/media/concepts/gary-patterson-architects/woodlea-architect-drawings-1265.webp",
    webp640: "/media/concepts/gary-patterson-architects/woodlea-architect-drawings-640.webp",
    alt: "Architectural timber desk displaying a white basswood scale house model, hand-drawn ink floor plans, stone and pale oak samples and brass scale ruler",
    caption: "AI visualisation · Scale models, ink studies and material samples at Woodlea Studio.",
  },
} as const;

export const gpMapMarkers = [
  { name: "Castle Ward Estate", lon: -5.581, lat: 54.374, note: "2 min west along Castleward Rd", side: "l" as const },
  { name: "Strangford Ferry & Village", lon: -5.554, lat: 54.371, note: "2 min east to Portaferry crossing", side: "r" as const },
  { name: "Downpatrick", lon: -5.716, lat: 54.328, note: "12 min south-west", side: "l" as const },
  { name: "Killyleagh", lon: -5.652, lat: 54.401, note: "18 min north-west", side: "l" as const },
];
