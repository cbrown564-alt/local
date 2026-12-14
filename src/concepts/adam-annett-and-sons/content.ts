export const business = {
  name: "Adam Annett & Sons",
  shortName: "Adam Annett & Sons",
  since: "c. 1982",
  generations: "Fourth-generation family firm",
  town: "Kilkeel",
  county: "County Down",
  address: "40 Greencastle Street, Kilkeel, County Down, BT34 4BH",
  postcode: "BT34 4BH",
  lat: 54.06165,
  lon: -6.00858,
  phone: "028 4176 9996",
  phoneHref: "tel:+442841769996",
  email: "adam@adamannett.co.uk",
  website: "https://www.adamannett.co.uk/",
} as const;

export const services = [
  {
    id: "residential-sales",
    category: "Domestic Property",
    title: "Residential Sales & Purchases",
    summary:
      "Clear pricing advice, steady communication and personal handling for coastal homes, town terraces and country residences across Kilkeel and South Down.",
  },
  {
    id: "lettings",
    category: "Residential & Commercial",
    title: "Lettings, Rentals & Management",
    summary:
      "Tenant sourcing, landlord-and-tenant guidance and practical property management for flats, family homes, retail units and local office suites.",
  },
  {
    id: "valuations",
    category: "Appraisals",
    title: "Free Valuations, Probate & RICS Red Book",
    summary:
      "Market valuations for homes, farms, commercial premises and probate or matrimonial matters — with RICS Red Book and bank valuations arranged when required.",
  },
  {
    id: "commercial-land",
    category: "Farms, Land & Sites",
    title: "Commercial, Land & Development Sites",
    summary:
      "Long experience advising landowners and developers on site assembly, planning, auctions, funding introductions, rating and compensation.",
  },
] as const;

export const enquiryKinds = [
  "Free Sales Valuation",
  "Rental Valuation & Landlord Advice",
  "Commercial, Land or Farm Appraisal",
  "Probate, Matrimonial or RICS Red Book",
  "Buying or Renting in South Down",
] as const;

export const appointmentSlots = [
  "Early morning meeting (before 9:00am)",
  "Daytime appointment (Mon–Fri)",
  "Evening viewing or valuation (after 5:30pm)",
  "Weekend viewing or valuation (Sat / Sun)",
] as const;

export const aaImages = {
  hero: {
    jpg: "/media/concepts/adam-annett-and-sons/kilkeel-coastal-homes.jpg",
    webp1265: "/media/concepts/adam-annett-and-sons/kilkeel-coastal-homes-1265.webp",
    webp640: "/media/concepts/adam-annett-and-sons/kilkeel-coastal-homes-640.webp",
    alt: "Traditional whitewashed and Mourne-granite coastal homes with stone-walled gardens overlooking Kilkeel harbour and the Mourne Mountains (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of Mourne coastal homes and drystone gardens above the Irish Sea.",
  },
  detail: {
    jpg: "/media/concepts/adam-annett-and-sons/property-keys-ledger.jpg",
    webp1265: "/media/concepts/adam-annett-and-sons/property-keys-ledger-1265.webp",
    webp640: "/media/concepts/adam-annett-and-sons/property-keys-ledger-640.webp",
    alt: "Brass house keys on a tan leather fob beside a folded coastal contour map, ruler and cream valuation folio on an oak desk (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of brass property keys, coastal survey map and valuation folio.",
  },
} as const;

export const aaMapMarkers = [
  { name: "Kilkeel Harbour", lat: 54.055, lon: -5.995, note: "2 min south-east", side: "r" as const },
  { name: "Annalong", lat: 54.111, lon: -5.899, note: "10 min north-east", side: "r" as const },
  { name: "Rostrevor", lat: 54.101, lon: -6.197, note: "14 min west", side: "l" as const },
  { name: "Silent Valley", lat: 54.142, lon: -5.991, note: "12 min north", side: "l" as const },
];
