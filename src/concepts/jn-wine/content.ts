export const business = {
  name: "JN Wine",
  legalName: "James Nicholson Wine Ltd",
  shortName: "JN Wine",
  foundedNote: "Nearly 50 years · 50th anniversary 2027",
  town: "Crossgar",
  county: "County Down",
  address: "7–9 Killyleagh Street, Crossgar, County Down, BT30 9DQ",
  dublinWarehouse: "503B Northwest Business Park, Ballycoolin, Dublin, D15 WE52",
  postcode: "BT30 9DQ",
  lat: 54.39761,
  lon: -5.75815,
  phone: "028 4483 0091",
  phoneHref: "tel:+442844830091",
  roiPhone: "0818 667 799",
  email: "shop@jnwine.com",
  tradeEmail: "info@jnwine.com",
  website: "https://www.jnwine.com/",
} as const;

export interface WineDepartment {
  id: string;
  tag: string;
  title: string;
  summary: string;
  highlight: string;
}

export const departments: readonly WineDepartment[] = [
  {
    id: "fine-wine",
    tag: "Cellar & En Primeur",
    title: "Fine Wine & Bordeaux En Primeur",
    summary:
      "Direct vineyard relationships across Bordeaux, Burgundy, Rhône, Piedmont, Tuscany, Rioja and Napa — with James visiting Bordeaux every spring since 1982.",
    highlight: "In-bond storage, cellar plans & broking",
  },
  {
    id: "mixed-cases",
    tag: "Hand-Picked",
    title: "Mixed Cases of Six & Twelve",
    summary:
      "Seasonal discovery cases and custom-made selections assembled by the Crossgar team, with free delivery across NI and ROI on twelve bottles or more.",
    highlight: "Free NI & ROI delivery on 12×75cl+",
  },
  {
    id: "organic-low",
    tag: "Modern Cellar",
    title: "Certified Organic, Vegan & Low-Alcohol",
    summary:
      "Small parcels of certified organic, minimal-intervention, vegan, low-alcohol and non-alcoholic wines sourced directly from family estates.",
    highlight: "Independent vineyard parcels",
  },
  {
    id: "weddings-corporate",
    tag: "Events & Trade",
    title: "Weddings, Corporate Gifts & Hospitality",
    summary:
      "Dedicated wedding wine advice, corporate gift packaging, and wholesale wine lists supplying hundreds of restaurants, bars and hotels across Ireland.",
    highlight: "Own delivery vans across NI weekly",
  },
] as const;

export const shopHours = [
  { days: "Monday – Tuesday", hours: "10:00am – 6:00pm" },
  { days: "Wednesday – Friday", hours: "10:00am – 7:00pm" },
  { days: "Saturday", hours: "10:00am – 6:00pm" },
  { days: "Sunday", hours: "Closed" },
] as const;

export const occasions = [
  {
    id: "mixed-twelve",
    label: "Mixed Case (12 bottles)",
    route: "shop",
    guidance: "Qualifies for free delivery across Northern Ireland and the Republic of Ireland.",
  },
  {
    id: "mixed-six",
    label: "Tasting Six-Pack",
    route: "shop",
    guidance: "Hand-selected six-bottle case for weeknight drinking or weekend hosting.",
  },
  {
    id: "fine-cellar",
    label: "Fine Wine / En Primeur / Cellar Plan",
    route: "shop",
    guidance: "Duty-paid or in-bond allocations, vintage reports, and broking advice from Crossgar.",
  },
  {
    id: "wedding-event",
    label: "Wedding or Private Celebration",
    route: "shop",
    guidance: "Menu pairing, glassware advice in NI, and tailored case quantities for your venue.",
  },
  {
    id: "hospitality-trade",
    label: "Restaurant, Bar or Hotel Trade",
    route: "trade",
    guidance: "Direct wholesale account enquiry routed to our trade desk (info@jnwine.com).",
  },
] as const;

export const stylePreferences = [
  "Classic Old World Reds (Bordeaux, Rhône, Rioja)",
  "Crisp Aromatic Whites (Loire, Alsace, Riesling)",
  "Champagne, Sparkling & Aperitifs",
  "Certified Organic & Minimal Intervention",
  "Balanced Mixed Red, White & Rosé",
  "Non-Alcoholic & Low-Alcohol Selection",
] as const;

export const deliveryRegions = [
  { id: "ni", label: "Northern Ireland (JN Vans · GBP £)" },
  { id: "roi", label: "Republic of Ireland (Courier · EUR €)" },
  { id: "gb", label: "Great Britain (Courier · GBP £)" },
  { id: "collect", label: "Collect at Crossgar Shop (Killyleagh St)" },
] as const;

export const heritageNotes = [
  {
    label: "31× IWC Regional Merchant",
    title: "Thirty-one International Wine Challenge titles since 1988.",
    detail:
      "Independent buying power lets the Crossgar team bring in small-parcel estate wines you will not find on supermarket shelves.",
  },
  {
    label: "Bordeaux Since 1982",
    title: "Every spring in the vineyards, tasting before buying.",
    detail:
      "Every bottle in the cellar carries the James Nicholson seal of approval — built on decades-long grower relationships across Europe and the New World.",
  },
  {
    label: "Crossgar & Dublin",
    title: "Retail counter on Killyleagh Street, wholesale across Ireland.",
    detail:
      "Browse a single gift bottle in Crossgar, arrange a bespoke case delivered by our NI vans, or partner with our Ballycoolin trade warehouse.",
  },
] as const;

export const jnImages = {
  hero: {
    jpg: "/media/concepts/jn-wine/crossgar-wine-cellar.jpg",
    webp1265: "/media/concepts/jn-wine/crossgar-wine-cellar-1265.webp",
    webp640: "/media/concepts/jn-wine/crossgar-wine-cellar-640.webp",
    alt: "Warm oak wine racking and sunlit limestone tasting table inside an independent County Down wine merchant cellar (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a Crossgar independent wine cellar and oak tasting room.",
  },
  detail: {
    jpg: "/media/concepts/jn-wine/bordeaux-tasting-bench.jpg",
    webp1265: "/media/concepts/jn-wine/bordeaux-tasting-bench-1265.webp",
    webp640: "/media/concepts/jn-wine/bordeaux-tasting-bench-640.webp",
    alt: "Crystal Bordeaux wine glasses with red and white pours beside unlabelled bottles and brass corkscrew on limestone (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a sommelier tasting bench laid with crystal stems and cellar bottles.",
  },
} as const;

export const jnMapMarkers = [
  { name: "Downpatrick", lat: 54.328, lon: -5.716, note: "10 min south", side: "b" as const },
  { name: "Killyleagh", lat: 54.403, lon: -5.653, note: "10 min east", side: "r" as const },
  { name: "Saintfield", lat: 54.46, lon: -5.832, note: "10 min north-west", side: "l" as const },
  { name: "Ballynahinch", lat: 54.403, lon: -5.896, note: "12 min west", side: "l" as const },
];
