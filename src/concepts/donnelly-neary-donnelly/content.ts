export const business = {
  name: "Donnelly Neary & Donnelly Solicitors",
  shortName: "Donnelly Neary & Donnelly",
  town: "Newry",
  county: "County Down",
  address: "1 Downshire Road, Newry, County Down, BT34 1ED",
  shortAddress: "1 Downshire Road, Newry",
  postcode: "BT34 1ED",
  lat: 54.179732,
  lon: -6.333674,
  phone: "028 302 64611",
  phoneIntl: "+44 28 3026 4611",
  phoneHref: "tel:+442830264611",
  email: "newry@dndlaw.com",
  emailHref: "mailto:newry@dndlaw.com",
  website: "https://dndlaw.com/",
  websiteLabel: "dndlaw.com",
  established: "1902",
  principal: "Kevin J Neary BCL TEP (STEP), Notary Public Solicitor Advocate",
  officesSummary: "Newry · Castlewellan · Crossmaglen · Dublin",
} as const;

export const privateServices = [
  {
    title: "Wills & Estate Administration",
    detail: "Drafting clear wills, administering estates and guiding executors with STEP-qualified care.",
  },
  {
    title: "Inheritance Tax Planning",
    detail: "Structured estate and succession planning for families, property owners and rural holdings.",
  },
  {
    title: "Conveyancing",
    detail: "Residential purchases, sales, remortgages and transfers of title across Northern Ireland and the Republic of Ireland.",
  },
  {
    title: "Family Law & Children's Issues",
    detail: "Confidential advice on separation, matrimonial settlements and arrangements for children.",
  },
  {
    title: "Employment Law",
    detail: "Representation and practical guidance on workplace rights, contracts and employment disputes.",
  },
  {
    title: "Notary Public Services",
    detail: "Authentication, witnessing and notarisation of personal and international legal documents.",
  },
  {
    title: "Claims & Litigation",
    detail: "Dispute resolution and court representation conducted with thorough preparation.",
  },
] as const;

export const commercialServices = [
  {
    title: "Property Development",
    detail: "Site assembly, development agreements, title structuring and commercial disposals.",
  },
  {
    title: "Land Acquisition",
    detail: "Purchase, option agreements and boundary or title review for commercial and agricultural land.",
  },
  {
    title: "Banking & Finance",
    detail: "Lending security, facility documentation and refinancing advice for businesses and borrowers.",
  },
  {
    title: "Commercial Employment Law",
    detail: "Employer policies, executive agreements, workplace restructures and tribunal defence.",
  },
  {
    title: "Commercial Litigation",
    detail: "Contractual, property and business dispute resolution across both jurisdictions.",
  },
  {
    title: "Cross-Border NI & ROI Advice",
    detail: "Coordinated legal counsel across Northern Ireland and the Republic of Ireland through our Newry and Dublin offices.",
  },
] as const;

export const practicePillars = [
  {
    term: "Established 1902",
    description:
      "Over 120 years of continuous legal practice serving families, landowners and businesses across South Ulster and Dublin.",
  },
  {
    term: "Principal",
    description:
      "Led by Kevin J Neary BCL TEP (STEP), Notary Public Solicitor Advocate, combining private client trust expertise with court advocacy.",
  },
  {
    term: "The Law Group",
    description:
      "Part of The Law Group across South Ulster, operating from Newry, Castlewellan, Crossmaglen and Dublin for seamless cross-border matters.",
  },
] as const;

export const legalAreas = [
  {
    id: "Conveyancing",
    label: "Conveyancing",
    guidance: "Residential purchase, sale, remortgage or title transfer across NI or ROI.",
  },
  {
    id: "Wills, Probate & Inheritance Tax",
    label: "Wills, Probate & Inheritance Tax",
    guidance: "Wills, estate administration and Inheritance Tax planning with STEP-qualified oversight.",
  },
  {
    id: "Family Law",
    label: "Family Law",
    guidance: "Confidential family law and children's issues advice handled with discretion.",
  },
  {
    id: "Notary Public",
    label: "Notary Public",
    guidance: "Document notarisation and certification through Notary Public Solicitor Advocate Kevin J Neary.",
  },
  {
    id: "Commercial Property & Land",
    label: "Commercial Property & Land",
    guidance: "Property development, land acquisition, banking and finance documentation.",
  },
  {
    id: "Employment Law",
    label: "Employment Law",
    guidance: "Private or commercial employment contracts, workplace advice and representation.",
  },
  {
    id: "Claims & Litigation",
    label: "Claims & Litigation",
    guidance: "Civil claims, commercial disputes and court advocacy across South Ulster and Dublin.",
  },
] as const;

export const officeDesks = [
  {
    id: "Newry · 1 Downshire Road",
    label: "Newry · 1 Downshire Road",
    note: "Head office at 1 Downshire Road, Newry, BT34 1ED.",
  },
  {
    id: "Castlewellan",
    label: "Castlewellan",
    note: "South Down regional appointment desk in Castlewellan.",
  },
  {
    id: "Crossmaglen",
    label: "Crossmaglen",
    note: "South Armagh regional appointment desk in Crossmaglen.",
  },
  {
    id: "Dublin Cross-Border",
    label: "Dublin Cross-Border",
    note: "Republic of Ireland and dual-jurisdiction NI & ROI legal desk.",
  },
] as const;

export const dnImages = {
  hero: {
    jpg: "/media/concepts/donnelly-neary-donnelly/downshire-road-chambers.jpg",
    webp1265: "/media/concepts/donnelly-neary-donnelly/downshire-road-chambers-1265.webp",
    webp640: "/media/concepts/donnelly-neary-donnelly/downshire-road-chambers-640.webp",
    alt: "Georgian stone and brickwork solicitors chambers facade on Downshire Road in Newry with tall sash windows and traditional brass plaque",
    caption: "AI visualisation · Georgian chambers elevation on Downshire Road, Newry.",
  },
  detail: {
    jpg: "/media/concepts/donnelly-neary-donnelly/solicitor-library-desk.jpg",
    webp1265: "/media/concepts/donnelly-neary-donnelly/solicitor-library-desk-1265.webp",
    webp640: "/media/concepts/donnelly-neary-donnelly/solicitor-library-desk-640.webp",
    alt: "Quiet timber solicitor desk in a legal library lined with leather-bound law reports, brass reading lamp and neat paper briefs",
    caption: "AI visualisation · Private consultation desk and law library inside chambers.",
  },
} as const;

export const dnMapMarkers = [
  {
    name: "Castlewellan Office",
    lon: -5.9408,
    lat: 54.2591,
    note: "South Down desk",
    side: "r" as const,
  },
  {
    name: "Crossmaglen Office",
    lon: -6.6095,
    lat: 54.0788,
    note: "South Armagh desk",
    side: "l" as const,
  },
  {
    name: "Dublin Corridor (M1)",
    lon: -6.379,
    lat: 54.05,
    note: "Cross-border ROI link",
    side: "r" as const,
  },
];
