export const business = {
  name: "Seamus Fitzsimons Funeral Directors",
  shortName: "Seamus Fitzsimons",
  town: "Downpatrick",
  place: "Downpatrick",
  county: "County Down",
  address: "24 English Street, Downpatrick, Co. Down, BT30 6AB",
  postcode: "BT30 6AB",
  lat: 54.32875,
  lon: -5.71729,
  phone: "028 4461 2563",
  phoneHref: "tel:+442844612563",
  email: "funeral@seamusfitzsimons.co.uk",
  emailHref: "mailto:funeral@seamusfitzsimons.co.uk",
  website: "https://www.seamusfitzsimons.co.uk/",
  websiteLabel: "seamusfitzsimons.co.uk",
} as const;

export const serviceOptions = [
  {
    id: "traditional",
    name: "Traditional Funeral Service",
    basePrice: 1750,
    priceLabel: "£1,750 + Coffin",
    needsCoffin: true,
    summary:
      "Full personal care, all documentation and third-party liaison, private remembrance room repose, embalming, hearse and conducting staff to church followed by burial or cremation.",
  },
  {
    id: "direct-cremation",
    name: "Direct Cremation Package",
    basePrice: 2500,
    priceLabel: "£2,500 inclusive",
    needsCoffin: false,
    summary:
      "Simple unattended cremation including private ambulance transfer, care, paperwork, standard coffin with nameplate, crematorium and doctors' fees where applicable, and return of ashes to 24 English Street.",
  },
  {
    id: "unattended-burial",
    name: "Unattended Burial Service",
    basePrice: 1750,
    priceLabel: "£1,750",
    needsCoffin: false,
    summary:
      "Limited straightforward option including basic coffin of our choice, transfer during office hours (Mon–Fri 9am–4:30pm), necessary staff and hearse direct to the nearest cemetery.",
  },
] as const;

export const coffins = [
  { id: "rosconnor", name: "Rosconnor Coffin", price: 800 },
  { id: "lecale", name: "Lecale Coffin", price: 850 },
  { id: "quoile", name: "Quoile Coffin", price: 900 },
  { id: "white", name: "White Coffin", price: 900 },
  { id: "cathedral", name: "Cathedral Coffin", price: 950 },
  { id: "seagrass", name: "Seagrass / Wicker Coffin", price: 950 },
  { id: "strangford", name: "Strangford Coffin", price: 950 },
  { id: "celtic", name: "Celtic Coffin", price: 1000 },
  { id: "struell", name: "Struell Coffin (Outsize)", price: 1000 },
  { id: "last-supper", name: "The Last Supper Coffin", price: 1000 },
] as const;

export const disbursements = [
  { id: "grave-purchase", label: "Purchase of Grave (Struell Cemetery)", price: 319 },
  { id: "grave-opening", label: "Opening of Grave (Struell Cemetery)", price: 264 },
  { id: "limousine", label: "Family Limousine", price: 295 },
  { id: "obituary", label: "Obituary Notice", price: 120 },
  { id: "certs", label: "Death Certificates (2 copies)", price: 16 },
] as const;

export const teamMembers = [
  "Ciaran Fitzpatrick",
  "Robert McKeating",
  "Eugene McNeill",
  "Damian Mussen",
] as const;

export const sfImages = {
  hero: {
    jpg: "/media/concepts/seamus-fitzsimons/english-street-reception.jpg",
    webp1265: "/media/concepts/seamus-fitzsimons/english-street-reception-1265.webp",
    webp640: "/media/concepts/seamus-fitzsimons/english-street-reception-640.webp",
    alt: "Serene Georgian reception parlour in Downpatrick with pale limestone walls, tall sash windows, oak table with white lilies and muted slate armchairs",
    caption: "AI visualisation · Private family reception parlour at 24 English Street, Downpatrick.",
  },
  detail: {
    jpg: "/media/concepts/seamus-fitzsimons/lecale-memorial-floral.jpg",
    webp1265: "/media/concepts/seamus-fitzsimons/lecale-memorial-floral-1265.webp",
    webp640: "/media/concepts/seamus-fitzsimons/lecale-memorial-floral-640.webp",
    alt: "Understated white calla lilies, cream roses and olive eucalyptus beside a linen remembrance ledger on pale County Down limestone",
    caption: "AI visualisation · Quiet floral tribute and order-of-service care for Downpatrick and Lecale families.",
  },
} as const;

export const sfMapMarkers = [
  { name: "24 English Street", lon: -5.7173, lat: 54.3288, note: "Private reception & rest room", side: "r" as const },
  { name: "Down Cathedral", lon: -5.7196, lat: 54.3266, note: "2 min up English Street", side: "l" as const },
  { name: "Struell Cemetery", lon: -5.6895, lat: 54.3278, note: "5 min east of town", side: "r" as const },
  { name: "Crossgar & Killyleagh", lon: -5.759, lat: 54.3965, note: "Serving all Lecale parishes", side: "l" as const },
];
