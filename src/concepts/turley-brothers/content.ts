export const business = {
  name: "Turley Bros",
  shortName: "Turley Bros",
  town: "Newry",
  place: "Newry",
  county: "County Down",
  address: "7 Corcreechy Road, Sheepbridge, Newry, Co. Down, BT34 1LP",
  postcode: "BT34 1LP",
  lat: 54.22789,
  lon: -6.31381,
  phone: "+44 (0)28 3026 6421",
  phoneHref: "tel:+442830266421",
  email: "info@turleybros.com",
  emailHref: "mailto:info@turleybros.com",
  website: "https://www.turleybros.co.uk/",
  websiteLabel: "turleybros.co.uk",
} as const;

export interface ProductDivision {
  id: "resin-bound" | "wastewater" | "water-storage" | "liquid-screed";
  name: string;
  tag: string;
  summary: string;
  specNote: string;
  options: readonly string[];
}

export const productDivisions: readonly ProductDivision[] = [
  {
    id: "resin-bound",
    name: "Resin Bound Aggregate Surfacing",
    tag: "Driveways, paths & forecourts",
    summary:
      "Smooth, hard-wearing natural aggregate driveways and pedestrian paths installed across Ireland and the UK with clean edging and long-term drainage performance.",
    specNote: "Suitable for domestic driveways, paths and commercial approaches",
    options: [
      "Resin Bound Domestic Driveway",
      "Resin Bound Garden Path or Patio",
      "Commercial Approach or Forecourt Surfacing",
    ],
  },
  {
    id: "wastewater",
    name: "Precast Septic & BioWater Tanks",
    tag: "Domestic & commercial wastewater",
    summary:
      "Certified precast concrete septic tanks, BioWater sewage treatment units and commercial wastewater systems engineered to last over 50 years of ground loading.",
    specNote: "Certified precast concrete tanks plus damaged-system insurance claim support",
    options: [
      "Precast Concrete Septic Tank",
      "BioWater Domestic Wastewater Treatment System",
      "Commercial Sewage Treatment Tank",
      "Damaged Drainage / Sewage Buildings-Insurance Claim",
    ],
  },
  {
    id: "water-storage",
    name: "Underground Water Storage Tanks",
    tag: "Rainwater harvesting & retention",
    summary:
      "Solid, robust underground concrete rainwater harvesting and water storage tanks built at Sheepbridge for agricultural, residential and civil sites.",
    specNote: "Heavy-duty precast underground storage built for Irish ground conditions",
    options: [
      "Domestic Rainwater Harvesting Tank",
      "Agricultural or Commercial Water Storage Tank",
      "Civil Retention / Attenuation Unit",
    ],
  },
  {
    id: "liquid-screed",
    name: "Liquid Floor Screed",
    tag: "Self-levelling interior slabs",
    summary:
      "Precision-poured liquid floor screed supplying smooth, flat, fast-drying floors ready for underfloor heating pipes and final domestic or commercial finishes.",
    specNote: "Supplied across County Down, Ireland, England, Scotland and Wales",
    options: [
      "New-Build Residential Liquid Floor Screed",
      "Underfloor Heating Screed Pour",
      "Commercial Slab Screeding",
    ],
  },
];

export const engineeringPillars = [
  {
    title: "Over 50 years in precast concrete",
    detail: "Manufacturing and supplying certified concrete construction products from Sheepbridge across Ireland, England, Scotland and Wales.",
  },
  {
    title: "Certified septic & BioWater range",
    detail: "Precast septic tanks and wastewater treatment systems backed by published product certifications and BIM data.",
  },
  {
    title: "Buildings-insurance claim management",
    detail: "If an existing drainage or sewage treatment system is damaged, our team manages the buildings-insurance claim process from inspection to replacement.",
  },
  {
    title: "Early 7:00am weekday yard dispatch",
    detail: "Direct quotations and trade collections from 7 Corcreechy Road, Monday to Friday, 7:00am to 5:00pm.",
  },
] as const;

export const tbImages = {
  hero: {
    jpg: "/media/concepts/turley-brothers/sheepbridge-resin-driveway.jpg",
    webp1265: "/media/concepts/turley-brothers/sheepbridge-resin-driveway-1265.webp",
    webp640: "/media/concepts/turley-brothers/sheepbridge-resin-driveway-640.webp",
    alt: "Freshly laid natural golden-granite resin-bound aggregate driveway curving past trimmed hedging and County Down stone walls toward a modern rural home",
    caption: "AI visualisation · Natural golden-granite resin-bound aggregate driveway in County Down.",
  },
  detail: {
    jpg: "/media/concepts/turley-brothers/precast-concrete-aggregate-detail.jpg",
    webp1265: "/media/concepts/turley-brothers/precast-concrete-aggregate-detail-1265.webp",
    webp640: "/media/concepts/turley-brothers/precast-concrete-aggregate-detail-640.webp",
    alt: "Architectural material study of dense grey precast concrete cross-sections, washed natural honey and granite aggregates in steel trays and finishing trowel",
    caption: "AI visualisation · Precast concrete engineering and washed natural aggregate blends.",
  },
} as const;

export const tbMapMarkers = [
  { name: "A1 Dual Carriageway", lon: -6.318, lat: 54.222, note: "2 min west for Belfast / Dublin", side: "l" as const },
  { name: "Newry City", lon: -6.340, lat: 54.175, note: "10 min south on A1", side: "l" as const },
  { name: "Banbridge", lon: -6.271, lat: 54.349, note: "12 min north on A1", side: "r" as const },
  { name: "Rathfriland", lon: -6.161, lat: 54.236, note: "15 min east", side: "r" as const },
];
