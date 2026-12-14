export const business = {
  name: "KWM Wines & Spirits",
  legalName: "KWM Supplies Ltd (NI 654781)",
  shortName: "KWM Wines",
  town: "Kilkeel",
  county: "County Down",
  address: "38 Greencastle Street, Kilkeel, County Down, BT34 4BH",
  streetShort: "38 Greencastle Street, Kilkeel BT34 4BH",
  postcode: "BT34 4BH",
  lat: 54.06165,
  lon: -6.00858,
  phone: "028 4176 2400",
  phoneHref: "tel:+442841762400",
  email: "shop@kwmwine.com",
  website: "https://www.kwmwine.com/",
  ukPostage: 5.95,
  freeDeliveryThreshold: 150,
} as const;

export const kwmImages = {
  hero: {
    jpg: "/media/concepts/kwm-wines/greencastle-cellar.jpg",
    webp1265: "/media/concepts/kwm-wines/greencastle-cellar-1265.webp",
    webp640: "/media/concepts/kwm-wines/greencastle-cellar-640.webp",
    alt: "Independent wine merchant cellar with dark timber racks of French, Italian and Spanish wines, Irish whiskey bottles and warm brass sconces (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of an independent Kilkeel wine and spirits cellar.",
  },
  detail: {
    jpg: "/media/concepts/kwm-wines/whiskey-tasting-flight.jpg",
    webp1265: "/media/concepts/kwm-wines/whiskey-tasting-flight-1265.webp",
    webp640: "/media/concepts/kwm-wines/whiskey-tasting-flight-640.webp",
    alt: "Glencairn tasting glasses of amber Irish whiskey beside small-batch craft beer bottles and a handwritten merchant ledger on oak (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of an Irish whiskey flight and local County Down craft bottles.",
  },
} as const;

export const kwmDepartments = [
  {
    code: "01 · Fine Wine",
    title: "French, Italian, Spanish & New World cellars",
    detail:
      "Independent merchant buying across classic European regions and standout New World estates — from weekday dinner bottles to curated mixed cases and wedding pours.",
  },
  {
    code: "02 · Whiskey & Spirits",
    title: "Two Stacks, Copeland, Bushmills, Killowen & Midleton",
    detail:
      "A deep Irish whiskey shelf highlighting County Down and island distilleries alongside single-malt Scotch, small-batch spirits, and presentation gift hampers.",
  },
  {
    code: "03 · Local Craft Beer",
    title: "Mourne Mountains Brewery, Whitewater & Beer Hut",
    detail:
      "Cold-stored cans and bottles from County Down’s own independent breweries — Mourne Mountains Brewery, Whitewater, and Beer Hut — ready for mixed boxes or Kilkeel pickup.",
  },
] as const;

export const kwmCaseCategories = [
  { id: "mixed-wine", label: "Mixed Wine Case", defaultBudget: 16, note: "French, Italian, Spanish & New World selection" },
  { id: "irish-whiskey", label: "Irish Whiskey Gift", defaultBudget: 45, note: "Two Stacks, Copeland, Bushmills, Killowen or Midleton" },
  { id: "craft-beer", label: "Local Craft Beer Box", defaultBudget: 5, note: "Mourne Mountains Brewery, Whitewater & Beer Hut" },
  { id: "wedding-event", label: "Wedding / Event Case", defaultBudget: 14, note: "Reds, whites & fizz matched to your menu" },
] as const;

export const kwmHours = [
  { label: "Shop (Mon – Wed)", time: "9:30am – 9:00pm" },
  { label: "Shop (Thu – Sat)", time: "9:30am – 10:00pm" },
  { label: "Shop (Sunday)", time: "12:00pm – 9:00pm" },
  { label: "Office & Trade (Mon – Sat)", time: "10:00am – 6:00pm" },
] as const;

export const kwmMapMarkers = [
  { name: "Kilkeel Harbour", lat: 54.058, lon: -5.984, note: "2 min east", side: "r" as const },
  { name: "Cranfield Point", lat: 54.025, lon: -6.046, note: "8 min SW", side: "l" as const },
  { name: "Attical", lat: 54.095, lon: -6.042, note: "7 min NW", side: "l" as const },
  { name: "Ballymartin", lat: 54.092, lon: -5.958, note: "6 min NE", side: "r" as const },
];
