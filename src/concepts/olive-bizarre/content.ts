export const business = {
  name: "Olive Bizarre",
  shortName: "Olive Bizarre",
  town: "Newcastle",
  county: "County Down",
  address: "67a South Promenade, Newcastle, County Down, BT33 0EY",
  streetShort: "67a South Promenade, Newcastle BT33 0EY",
  postcode: "BT33 0EY",
  lat: 54.19888,
  lon: -5.88879,
  phone: "028 4372 5576",
  phoneHref: "tel:+442843725576",
  email: "olivebizarre@hotmail.co.uk",
  website: "https://olivebizarre.co.uk/",
  hoursDaytime: "Monday – Sunday, 9:00am – 5:00pm (kitchen closes 4:00pm)",
} as const;

export const obzImages = {
  hero: {
    jpg: "/media/concepts/olive-bizarre/promenade-sea-cafe.jpg",
    webp1265: "/media/concepts/olive-bizarre/promenade-sea-cafe-1265.webp",
    webp640: "/media/concepts/olive-bizarre/promenade-sea-cafe-640.webp",
    alt: "Seaside café window looking across Newcastle promenade toward Dundrum Bay and the Mourne Mountains with coffee cups and cake stands (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a seaside café window along South Promenade beneath the Mournes.",
  },
  detail: {
    jpg: "/media/concepts/olive-bizarre/wine-dinner-table.jpg",
    webp1265: "/media/concepts/olive-bizarre/wine-dinner-table-1265.webp",
    webp640: "/media/concepts/olive-bizarre/wine-dinner-table-640.webp",
    alt: "Candlelit evening wine dinner table with five-course glassware, linen napkins and coastal botanicals (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of an evening five-course wine dinner table in Newcastle.",
  },
} as const;

export const obzOfferings = [
  {
    kicker: "Walk-in Daytime Café · 9am–5pm",
    title: "Ristretto coffee, all-day brunch & homemade bakes",
    detail:
      "Locally roasted Ristretto coffee alongside all-day brunch plates, homemade cakes, and traybakes — with dedicated gluten-free and vegan options baked daily. Daytime tables are walk-in only, seven days a week (kitchen closes at 4pm).",
  },
  {
    kicker: "Tiered Stands · Pre-Enquiry",
    title: "Afternoon tea by the promenade",
    detail:
      "Traditional tiered afternoon tea served with freshly cut sandwiches, warm scones, homemade bakes, and a proper pot of tea wrapped in a tea cosy — ideal for family catch-ups and small coastal celebrations.",
  },
  {
    kicker: "Once a Month · With Newcastle Wine Club",
    title: "Five-course Wine Dinner Evenings",
    detail:
      "After daytime service, Olive Bizarre hosts monthly five-course Wine Dinner Evenings in partnership with Newcastle Wine Club — opening with an arrival drink followed by sommelier-guided wine pairings for every course.",
  },
] as const;

export const obzMapMarkers = [
  { name: "Slieve Donard", lat: 54.18, lon: -5.921, note: "Mourne footpath", side: "l" as const },
  { name: "Tollymore Forest", lat: 54.224, lon: -5.944, note: "8 min inland", side: "l" as const },
  { name: "Murlough Dunes", lat: 54.236, lon: -5.842, note: "8 min north", side: "r" as const },
  { name: "Bloody Bridge", lat: 54.166, lon: -5.881, note: "Coast road south", side: "r" as const },
];
