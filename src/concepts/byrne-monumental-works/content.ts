export const business = {
  name: "Byrne Monumental Works",
  shortName: "Byrne Monumental",
  town: "Crossmaglen",
  place: "Ring of Gullion",
  county: "County Armagh",
  address: "45 Carran Road, Crossmaglen, Newry, BT35 9JL",
  postcode: "BT35 9JL",
  lat: 54.07934,
  lon: -6.60921,
  phone: "028 3080 0161",
  phoneHref: "tel:+442830800161",
  email: "byrnemonumental@btconnect.com",
  emailHref: "mailto:byrnemonumental@btconnect.com",
  website: "https://www.byrnemonumentalworks.com/",
  websiteLabel: "byrnemonumentalworks.com",
} as const;

export const collections = [
  {
    id: "antique",
    name: "Antique Collection",
    summary:
      "Hand-carved granite memorials finished with an aged sculptural texture that brings depth to fine relief work.",
  },
  {
    id: "traditional",
    name: "Traditional Collection",
    summary:
      "Plain, quiet memorial profiles proven over decades — dignified stonework that weathers honestly in local graveyards.",
  },
  {
    id: "classic",
    name: "Classic Collection",
    summary:
      "Traditional silhouettes paired with refined stone-carving detail and personalised inscription layouts.",
  },
  {
    id: "celtic",
    name: "Celtic Collection",
    summary:
      "Hand-carved Celtic Crosses and traditional Irish stonework alongside Children's Memorials, surrounds, lanterns, vases and plaques.",
  },
] as const;

export const workshopServices = [
  {
    title: "2D & 3D Memorial Design Sketches",
    detail:
      "Choose shapes, stone and wording at your own pace — we supply a 2D sketch for every memorial and can prepare a 3D sketch on request before carving begins.",
  },
  {
    title: "Matched Engraving in Granite, Marble & Slate",
    detail:
      "Four generations of engraving craft for new memorials or matching additional inscriptions cleanly to an existing family headstone.",
  },
  {
    title: "Grave Restoration & Lettering Renewal",
    detail:
      "Careful structural assessment, sympathetic cleaning and re-cutting of weathered or faded inscriptions across Newry, Armagh, Dundalk and nationwide.",
  },
  {
    title: "Guidance Before Cleaning Older Stone",
    detail:
      "Household chemicals can permanently mark historic limestone or granite; we assess the stone condition first so every repair honours the original monument.",
  },
] as const;

export const bmwImages = {
  hero: {
    jpg: "/media/concepts/byrne-monumental-works/south-armagh-granite-workshop.jpg",
    webp1265: "/media/concepts/byrne-monumental-works/south-armagh-granite-workshop-1265.webp",
    webp640: "/media/concepts/byrne-monumental-works/south-armagh-granite-workshop-640.webp",
    alt: "Quiet monumental stonemasonry workshop with honed blue-black and silver-grey Irish granite slabs on timber trestles bathed in cool north window light",
    caption: "AI visualisation · Honed Irish granite slabs and hand chisels inside a traditional monumental stonework bench.",
  },
  detail: {
    jpg: "/media/concepts/byrne-monumental-works/celtic-stone-carving-detail.jpg",
    webp1265: "/media/concepts/byrne-monumental-works/celtic-stone-carving-detail-1265.webp",
    webp640: "/media/concepts/byrne-monumental-works/celtic-stone-carving-detail-640.webp",
    alt: "Close-up of freshly hand-carved traditional Celtic knotwork relief in silver-grey granite beside a wooden mallet and forged chisel",
    caption: "AI visualisation · Hand-carved Celtic knotwork relief in honed silver-grey granite.",
  },
} as const;

export const bmwMapMarkers = [
  { name: "Crossmaglen Square", lon: -6.605, lat: 54.079, note: "2 min drive", side: "r" as const },
  { name: "Slieve Gullion", lon: -6.433, lat: 54.122, note: "15 min east", side: "r" as const },
  { name: "Newry", lon: -6.34, lat: 54.175, note: "22 min northeast", side: "r" as const },
  { name: "Dundalk", lon: -6.405, lat: 54.001, note: "18 min south", side: "l" as const },
];
