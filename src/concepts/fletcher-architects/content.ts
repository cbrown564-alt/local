export const business = {
  name: "Fletcher Architects",
  shortName: "Fletcher Architects",
  town: "Castlewellan",
  place: "Castlewellan",
  county: "County Down",
  address: "25 Main Street, Castlewellan, Co. Down, BT31 9DF",
  keadyAddress: "Room 2, 21 Kinelowen Street, Keady, Co. Armagh, BT60 3ST",
  postcode: "BT31 9DF",
  lat: 54.25839,
  lon: -5.94119,
  phone: "028 437 78710",
  phoneHref: "tel:+442843778710",
  mobile: "07764 948191",
  keadyPhone: "028 37 539530",
  email: "info@fletcherarchitects.co.uk",
  emailHref: "mailto:info@fletcherarchitects.co.uk",
  website: "https://www.fletcherarchitects.co.uk/",
  websiteLabel: "fletcherarchitects.co.uk",
} as const;

export const serviceStages = [
  {
    group: "Drawings & 3D Modelling",
    items: [
      "Measured surveys & site feasibility studies",
      "Sketch scheme 2D & 3D visualisations",
      "Planning & building regulation drawings",
      "Detailed tender & construction packages",
    ],
  },
  {
    group: "Planning & Statutory Applications",
    items: [
      "Pre-submission local authority consultations",
      "PPS21 sustainable countryside development advice",
      "Planning, building control & NIHE applications",
      "Grant-aid applications where eligible",
    ],
  },
  {
    group: "Construction & On-Site Delivery",
    items: [
      "Contractor tender distribution & specifications",
      "Contract administration & site inspections",
      "Stage & mortgage certification",
      "Disability discrimination compliance advice",
    ],
  },
  {
    group: "Commercial, Conservation & Interiors",
    items: [
      "Residential, commercial, office, community & retail",
      "High-street shop front & bespoke interior fit-outs",
      "Listed rail & church restoration experience",
      "Project management & land transfer maps",
    ],
  },
] as const;

export const sustainabilityPillars = [
  {
    title: "Site Orientation & Solar Gain",
    detail: "Arranging floorplans around aspect, privacy and natural daylight while cutting heat loss through the building fabric.",
  },
  {
    title: "Local & Salvaged Vernacular Materials",
    detail: "Prioritising local stone, timber and salvaged materials to lower transport miles and anchor new builds in County Down.",
  },
  {
    title: "Low-Carbon Building Systems",
    detail: "Integrating solar water heating, PV panels, ground-source heat pumps, wood pellet boilers, rainwater harvesting and reed-bed systems.",
  },
] as const;

export const faImages = {
  hero: {
    jpg: "/media/concepts/fletcher-architects/mourne-stone-pavilion.jpg",
    webp1265: "/media/concepts/fletcher-architects/mourne-stone-pavilion-1265.webp",
    webp640: "/media/concepts/fletcher-architects/mourne-stone-pavilion-640.webp",
    alt: "Contemporary sustainable rural home in County Down pairing dry-laid Mourne granite walls, cedar cladding and warm-lit triple-glazed windows at twilight",
    caption: "AI visualisation · Contemporary Mourne granite and cedar rural architecture framed for solar gain and foothill views.",
  },
  detail: {
    jpg: "/media/concepts/fletcher-architects/architect-studio-model.jpg",
    webp1265: "/media/concepts/fletcher-architects/architect-studio-model-1265.webp",
    webp640: "/media/concepts/fletcher-architects/architect-studio-model-640.webp",
    alt: "White architectural scale model of a pitched rural stone dwelling beside granite and pale oak material samples and brass scale ruler on a studio table",
    caption: "AI visualisation · Scale architectural massing model with County Down granite and pale timber samples.",
  },
} as const;

export const faMapMarkers = [
  { name: "Castlewellan Park", lon: -5.948, lat: 54.258, note: "2 min walk", side: "l" as const },
  { name: "Newcastle", lon: -5.889, lat: 54.213, note: "10 min southeast", side: "r" as const },
  { name: "Ballynahinch", lon: -5.897, lat: 54.402, note: "18 min north", side: "r" as const },
  { name: "Downpatrick", lon: -5.717, lat: 54.328, note: "18 min east", side: "r" as const },
];
