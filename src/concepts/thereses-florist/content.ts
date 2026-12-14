export interface FloralOffering {
  id: string;
  title: string;
  guide: string;
  summary: string;
}

export interface DeliveryZone {
  id: string;
  label: string;
  towns: string;
  note: string;
}

export interface ShopPillar {
  title: string;
  detail: string;
  body: string;
}

export const business = {
  name: "Therese's Florist",
  town: "Newry",
  address: "10 Corn Market, Newry, County Down, BT35 8BG",
  shortAddress: "10 Corn Market, Newry",
  phone: "028 3026 5486",
  phoneHref: "tel:+442830265486",
  email: "flowers@theresesflorists.co.uk",
  emailHref: "mailto:flowers@theresesflorists.co.uk",
  website: "https://www.theresesflorists.co.uk/",
  websiteLabel: "theresesflorists.co.uk",
  hours: "Monday – Saturday 9:00am – 5:00pm · Sunday closed",
  lat: 54.17414,
  lon: -6.34235,
  established: 1990,
} as const;

export const tfImages = {
  hero: {
    jpg: "/media/concepts/thereses-florist/corn-market-flower-bench.jpg",
    webp1265: "/media/concepts/thereses-florist/corn-market-flower-bench-1265.webp",
    webp640: "/media/concepts/thereses-florist/corn-market-flower-bench-640.webp",
    alt: "Morning florist workbench arranged with fresh seasonal roses, eucalyptus, ranunculus and kraft paper twine on Corn Market in Newry",
    caption: "Morning conditioning bench at 10 Corn Market, Newry.",
  },
  detail: {
    jpg: "/media/concepts/thereses-florist/hand-tied-seasonal-bouquet.jpg",
    webp1265: "/media/concepts/thereses-florist/hand-tied-seasonal-bouquet-1265.webp",
    webp640: "/media/concepts/thereses-florist/hand-tied-seasonal-bouquet-640.webp",
    alt: "Close-up of a seasonal hand-tied bouquet finished in soft paper wrap and woven ribbon",
    caption: "Seasonal hand-tied bouquets arranged to order from £42.",
  },
} as const;

export const shopHighlights: readonly string[] = [
  "Family-run since 1990",
  "Hand-tied bouquets from £42",
  "Mon–Sat 9:00am – 5:00pm",
  "Interflora member · 5★ across 89 reviews",
];

export const offerings: readonly FloralOffering[] = [
  {
    id: "bouquet",
    title: "Hand-Tied Seasonal Bouquets",
    guide: "From £42",
    summary:
      "Fresh seasonal stems spiralled by hand in water and wrapped for birthdays, anniversaries, new babies, thank-yous, get-well wishes, Mother's Day, Valentine's Day and Christmas.",
  },
  {
    id: "wedding",
    title: "Weddings & Events",
    guide: "Bespoke quote",
    summary:
      "Bridal bouquets, bridesmaids' posies, buttonholes, ceremony arrangements and reception florals designed around your venue, season and colour palette.",
  },
  {
    id: "sympathy",
    title: "Funeral & Sympathy Tributes",
    guide: "Arranged with care",
    summary:
      "Traditional wreaths, casket sprays, sheaves and family tributes prepared quietly on Corn Market and delivered to homes, churches and local funeral directors.",
  },
  {
    id: "telephone-interflora",
    title: "Telephone Orders & Interflora Worldwide",
    guide: "Card accepted",
    summary:
      "Order directly by telephone on 028 3026 5486 by credit or debit card for our local Newry delivery rounds, or send flowers across the UK, Ireland and abroad through Interflora.",
  },
];

export const occasionsList: readonly string[] = [
  "Birthday",
  "Anniversary",
  "New Baby",
  "Thank You",
  "Get Well",
  "Mother's Day",
  "Valentine's Day",
  "Weddings & Events",
  "Sympathy & Funeral Wreaths",
  "Festive & Christmas Flowers",
];

export const deliveryZones: readonly DeliveryZone[] = [
  {
    id: "Newry City",
    label: "Newry City",
    towns: "Newry, Cloughogue & surrounding townlands",
    note: "Direct van delivery from 10 Corn Market across Newry.",
  },
  {
    id: "Warrenpoint & Rostrevor",
    label: "Warrenpoint & Rostrevor",
    towns: "Warrenpoint, Rostrevor & Kilowen",
    note: "Daily coastal round along Carlingford Lough.",
  },
  {
    id: "Hilltown, Mayobridge & Rathfriland",
    label: "Hilltown, Mayobridge & Rathfriland",
    towns: "Hilltown, Mayobridge, Rathfriland, Poyntzpass, Markethill & Whitecross",
    note: "Covering the Mourne foothills and rural South Down roads.",
  },
  {
    id: "Camlough, Bessbrook & Meigh",
    label: "Camlough, Bessbrook & Meigh",
    towns: "Camlough, Bessbrook, Killeavy & Jonesborough",
    note: "Regular South Armagh and Slieve Gullion deliveries.",
  },
  {
    id: "Crossmaglen, Forkhill & Mullaghbawn",
    label: "Crossmaglen, Forkhill & Mullaghbawn",
    towns: "Crossmaglen, Forkhill, Mullaghbawn & Newtownhamilton",
    note: "Extending across South Armagh villages.",
  },
  {
    id: "Collect at 10 Corn Market",
    label: "Collect at 10 Corn Market",
    towns: "In-shop collection at 10 Corn Market, Newry, BT35 8BG",
    note: "Ready to collect Monday – Saturday, 9:00am – 5:00pm.",
  },
];

export const verifiedDeliveryTowns: readonly string[] = [
  "Newry",
  "Warrenpoint",
  "Rostrevor",
  "Kilowen",
  "Hilltown",
  "Mayobridge",
  "Rathfriland",
  "Camlough",
  "Bessbrook",
  "Cloughogue",
  "Crossmaglen",
  "Forkhill",
  "Jonesborough",
  "Killeavy",
  "Mullaghbawn",
  "Newtownhamilton",
  "Poyntzpass",
  "Markethill",
  "Whitecross",
];

export const shopPillars: readonly ShopPillar[] = [
  {
    title: "Thirty-five years on Corn Market",
    detail: "Established 1990",
    body: "A long-standing family florist in the heart of Newry, helping local households mark milestones, weddings and family farewells for over three decades.",
  },
  {
    title: "Personal advice at the bench",
    detail: "Andrea, Jacqueline & team",
    body: "Speak directly with our florists in the shop or by phone. Every order is conditioned and hand-tied fresh to match the occasion and season.",
  },
  {
    title: "Trusted by local customers",
    detail: "5 stars across 89 reviews · Interflora",
    body: "Recognised locally for generous seasonal stems and dependable delivery across South Down, South Armagh and the Interflora network.",
  },
];

export const tfMapMarkers = [
  { name: "Warrenpoint", lon: -6.252, lat: 54.102, note: "10 mins · local round", side: "r" as const },
  { name: "Rostrevor", lon: -6.197, lat: 54.101, note: "15 mins · coastal round", side: "r" as const },
  { name: "Hilltown", lon: -6.115, lat: 54.198, note: "18 mins · Mourne foothills", side: "r" as const },
  { name: "Rathfriland", lon: -6.159, lat: 54.236, note: "18 mins · local round", side: "t" as const },
  { name: "Camlough", lon: -6.405, lat: 54.178, note: "8 mins · South Armagh", side: "l" as const },
  { name: "Crossmaglen", lon: -6.609, lat: 54.079, note: "22 mins · South Armagh", side: "b" as const },
];
