export const business = {
  name: "Quoile Yacht Club",
  shortName: "Quoile Yacht Club",
  town: "Downpatrick",
  place: "Downpatrick",
  county: "County Down",
  address: "21 Castle Island Road, Downpatrick, Co. Down, BT30 7LD",
  postcode: "BT30 7LD",
  lat: 54.36552,
  lon: -5.65833,
  phone: "07795 152430",
  phoneHref: "tel:+447795152430",
  email: "info@quoileyachtclub.com",
  emailHref: "mailto:info@quoileyachtclub.com",
  website: "https://quoileyachtclub.com/",
  websiteLabel: "quoileyachtclub.com",
} as const;

export const clubFleet = [
  {
    name: "Club Dinghies for Members",
    detail: "Members can book and sail our club fleet: 2 Laser Bahias, 2 Toppers and 2 Picos on sheltered southern lough waters.",
  },
  {
    name: "Safety & Work Boats",
    detail: "Supported on the water by our sturdy Red Bay work boat and two modern safety RIBs — Rescue 1 and Rescue 2.",
  },
  {
    name: "Approved RYA Training Centre",
    detail: "Recognised RYA Training Centre holding an RYC Racing Charter, RYA Volvo Youth Sailing Champion Club status and RYA Sailability Foundation award.",
  },
  {
    name: "Visiting Sailors Year-Round",
    detail: "Visitor moorings (£20/night), all-tide pontoon berthing by arrangement (£30/night), visitor showers, washing machine and clubhouse bar.",
  },
] as const;

export const seasonEvents = [
  {
    month: "Mid-June",
    title: "Quoile Regatta",
    summary:
      "Strangford Lough's racing fleet gathers at Castle Island for Saturday competition, a splendid regatta tea, trophy presentation and evening clubhouse hospitality.",
  },
  {
    month: "Regatta Sunday",
    title: "The Gores Island Race",
    summary:
      "Our famous junior sailors' race completing a full circumnavigation of Gores Island — tides permitting — every summer.",
  },
  {
    month: "Mid-August",
    title: "QYC Two Day Event & RNLI Lifeboat Race",
    summary:
      "Two races Saturday and one Sunday with overnight hospitality, hearty Sunday breakfast and club charity racing on the lough.",
  },
] as const;

export const qycImages = {
  hero: {
    jpg: "/media/concepts/quoile-yacht-club/castle-island-strangford-sailing.jpg",
    webp1265: "/media/concepts/quoile-yacht-club/castle-island-strangford-sailing-1265.webp",
    webp640: "/media/concepts/quoile-yacht-club/castle-island-strangford-sailing-640.webp",
    alt: "White-sailed dinghies gliding across sheltered silver-blue waters of Strangford Lough beside Castle Island and a wooden pontoon",
    caption: "AI visualisation · Sheltered sailing and pontoon moorings off Castle Island at the southern end of Strangford Lough.",
  },
  detail: {
    jpg: "/media/concepts/quoile-yacht-club/strangford-chart-compass.jpg",
    webp1265: "/media/concepts/quoile-yacht-club/strangford-chart-compass-1265.webp",
    webp640: "/media/concepts/quoile-yacht-club/strangford-chart-compass-640.webp",
    alt: "Coastal nautical chart with solid brass dividers, coiled braided mooring line and varnished teak tiller beside a sunlit clubhouse window",
    caption: "AI visualisation · Admiralty Chart pilotage notes and brass dividers on the clubhouse table.",
  },
} as const;

export const qycMapMarkers = [
  { name: "Downpatrick", lon: -5.717, lat: 54.328, note: "10 min southwest", side: "l" as const },
  { name: "Killyleagh", lon: -5.652, lat: 54.401, note: "Up the western shore", side: "l" as const },
  { name: "Strangford Narrows", lon: -5.554, lat: 54.371, note: "Chart 2159 approach", side: "r" as const },
  { name: "Crossgar", lon: -5.759, lat: 54.396, note: "15 min west", side: "l" as const },
];
