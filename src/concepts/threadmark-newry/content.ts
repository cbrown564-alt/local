export const business = {
  name: "Threadmark Embroidery Newry",
  shortName: "Threadmark Embroidery",
  town: "Newry",
  county: "County Down",
  address: "236 Dublin Road, Newry, County Down, BT35 8RL",
  postcode: "BT35 8RL",
  lat: 54.12421,
  lon: -6.35045,
  phoneNI: "028 3084 9339",
  phoneNIHref: "tel:+442830849339",
  phoneROI: "048 3084 9339",
  phoneROIHref: "tel:+3534830849339",
  email: "tanya1.hollywood@btinternet.com",
  website: "https://threadmarknewry.com/",
  mapHref: "https://www.google.com/maps/search/?api=1&query=236+Dublin+Road+Newry+BT35+8RL",
  tagline: "From farm to classroom we have you covered!",
} as const;

export const garmentCatalog = [
  {
    code: "CAT-01",
    name: "Boiler Suits",
    audience: "Adults & Kids",
    detail: "Hard-wearing farm and workshop boiler suits personalised with stitched names, farm crests, or company logos.",
  },
  {
    code: "CAT-02",
    name: "Bodywarmers & Gilets",
    audience: "Adults & Kids",
    detail: "Insulated mid-layers ready for left-chest branding, back embroidery, or individual team names.",
  },
  {
    code: "CAT-03",
    name: "Heavy Coats",
    audience: "Adults & Workwear",
    detail: "Weatherproof site and yard coats built for outdoor trades, agri-crews, and year-round wear.",
  },
  {
    code: "CAT-04",
    name: "Headwear",
    audience: "Caps & Beanies",
    detail: "Embroidered caps, hats, and winter headwear stitched cleanly for squads, clubs, and business crews.",
  },
  {
    code: "CAT-05",
    name: "Kids Coats & Accessories",
    audience: "Farm to Classroom",
    detail: "Durable children's coats, school-ready accessories, and matching farm-kit embroidery for younger helpers.",
  },
  {
    code: "CAT-06",
    name: "Door Panels & Custom Items",
    audience: "Specialist Stitching",
    detail: "Custom embroidered door panels and bespoke collection quoting prepared directly through our Dublin Road outlet.",
  },
] as const;

export const quoteCategories = [
  "Boiler Suits",
  "Bodywarmers & Gilets",
  "Heavy Coats",
  "Headwear",
  "Kids Farm/School Kit",
] as const;

export const quantityBrackets = ["1–9", "10–24", "25–50", "50+"] as const;

export const stitchPlacements = [
  { id: "left-chest", label: "Left Chest" },
  { id: "back", label: "Back" },
  { id: "sleeve", label: "Sleeve" },
  { id: "name", label: "Name" },
] as const;

export const dispatchRegions = [
  { id: "ni", label: "Northern Ireland (NI)", note: "Collect on Dublin Road or NI dispatch" },
  { id: "roi", label: "Republic of Ireland (ROI)", note: "Cross-border dispatch from Newry" },
] as const;

export const tmImages = {
  hero: {
    jpg: "/media/concepts/threadmark-newry/embroidery-workshop.jpg",
    webp1265: "/media/concepts/threadmark-newry/embroidery-workshop-1265.webp",
    webp640: "/media/concepts/threadmark-newry/embroidery-workshop-640.webp",
    alt: "Industrial multi-head embroidery workshop with heavy-duty navy workwear coats and orange thread cones in bright daylight (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a multi-head commercial embroidery workshop bench.",
  },
  detail: {
    jpg: "/media/concepts/threadmark-newry/thread-cones-workwear.jpg",
    webp1265: "/media/concepts/threadmark-newry/thread-cones-workwear-1265.webp",
    webp640: "/media/concepts/threadmark-newry/thread-cones-workwear-640.webp",
    alt: "Rows of high-tension polyester embroidery thread cones beside folded navy drill boiler suits and stitched crest swatches (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of commercial embroidery thread cones and folded workwear.",
  },
} as const;

export const tmMapMarkers = [
  { name: "Cloughoge / A1", lat: 54.156, lon: -6.338, note: "North towards Newry", side: "r" as const },
  { name: "Meigh", lat: 54.142, lon: -6.395, note: "Slieve Gullion side", side: "l" as const },
  { name: "Flagstaff", lat: 54.114, lon: -6.306, note: "East towards lough", side: "r" as const },
  { name: "Jonesborough", lat: 54.092, lon: -6.382, note: "Cross-border route", side: "l" as const },
];
