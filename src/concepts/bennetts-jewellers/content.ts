export const business = {
  name: "Bennetts Jewellers",
  shortName: "Bennetts Jewellers",
  town: "Newry",
  place: "Newry",
  county: "County Down",
  address: "27 Hill Street, Newry, Co. Down, BT34 1JE",
  postcode: "BT34 1JE",
  lat: 54.17406,
  lon: -6.33813,
  email: "info@bennettsjewellers.co.uk",
  emailHref: "mailto:info@bennettsjewellers.co.uk",
  website: "https://www.bennettsjewellers.co.uk/",
  websiteLabel: "bennettsjewellers.co.uk",
} as const;

export interface Timepiece {
  id: string;
  name: string;
  brand: string;
  price: number;
  spec: string;
  summary: string;
}

export const featuredWatches: readonly Timepiece[] = [
  {
    id: "harborside-95",
    name: "Harborside Coast (Rubber Strap)",
    brand: "Timex",
    price: 95,
    spec: "43mm silver-tone · 100m water resistance",
    summary: "Diver-inspired case with aventurine dial, rotating bezel and quick-release black rubber strap.",
  },
  {
    id: "transcend-110",
    name: "Transcend 34mm",
    brand: "Timex",
    price: 110,
    spec: "34mm slim case · stainless mesh band",
    summary: "Sunray dial with dimensional crystal markers, crystal bezel and quick-release sliding buckle.",
  },
  {
    id: "waterbury-120",
    name: "Waterbury Classic Moon Phase",
    brand: "Timex",
    price: 120,
    spec: "40mm stainless steel · LWG leather strap",
    summary: "Champagne dial with full Arabic numerals, luminous hands and dedicated 6 o'clock lunar sub-dial.",
  },
  {
    id: "legacy-140",
    name: "Legacy Day-Date 36mm",
    brand: "Timex",
    price: 140,
    spec: "36mm stainless bracelet · light-blue dial",
    summary: "Spelled-out day display at 12 o'clock and date window in crisp everyday proportions.",
  },
  {
    id: "field-post-155",
    name: "Field Post 41 Solar",
    brand: "Timex",
    price: 155,
    spec: "41mm · sapphire crystal · 4-month solar reserve",
    summary: "Solar-powered outdoor movement with anti-reflective sapphire crystal and 100m screw-down crown.",
  },
  {
    id: "harborside-auto-170",
    name: "Harborside Coast Automatic",
    brand: "Timex",
    price: 170,
    spec: "43mm · 21-jewel automatic · 100m rating",
    summary: "Deep blue dial with anodized bezel inlay, date magnifier, luminescent hands and black leather strap.",
  },
];

export const showroomBrands = [
  "Fine Diamonds & Solitaires",
  "Hugo Boss",
  "Armani",
  "Tommy Hilfiger",
  "Michael Kors",
  "Ted Baker",
  "Guess",
  "Newbridge",
  "Calvin Klein",
  "Fossil & Timex",
] as const;

export interface RingSizeRow {
  mm: string;
  uk: string;
  us: string;
}

export const ringSizeChart: readonly RingSizeRow[] = [
  { mm: "14.1 mm", uk: "F", us: "3" },
  { mm: "14.9 mm", uk: "H", us: "4" },
  { mm: "15.7 mm", uk: "J½", us: "5" },
  { mm: "16.5 mm", uk: "L½", us: "6" },
  { mm: "17.3 mm", uk: "N½", us: "7" },
  { mm: "18.1 mm", uk: "P½", us: "8" },
  { mm: "19.0 mm", uk: "R½", us: "9" },
];

export const bjImages = {
  hero: {
    jpg: "/media/concepts/bennetts-jewellers/newry-jewellers-showroom.jpg",
    webp1265: "/media/concepts/bennetts-jewellers/newry-jewellers-showroom-1265.webp",
    webp640: "/media/concepts/bennetts-jewellers/newry-jewellers-showroom-640.webp",
    alt: "Moody refined fine jewellery and watch showroom interior with warm spotlighting, charcoal velvet trays, brushed brass fixtures and walnut vitrines",
    caption: "AI visualisation · Newly renovated showroom atmosphere and private viewing lighting in Newry.",
  },
  detail: {
    jpg: "/media/concepts/bennetts-jewellers/moonphase-watch-velvet-tray.jpg",
    webp1265: "/media/concepts/bennetts-jewellers/moonphase-watch-velvet-tray-1265.webp",
    webp640: "/media/concepts/bennetts-jewellers/moonphase-watch-velvet-tray-640.webp",
    alt: "Macro product still life of a champagne-dial moon-phase dress watch with black leather strap on dark charcoal velvet beside a navy ring box",
    caption: "AI visualisation · Champagne moon-phase timepiece and fine jewellery presentation.",
  },
} as const;

export const bjMapMarkers = [
  { name: "Hill Street Pedestrian Core", lon: -6.338, lat: 54.175, note: "Heart of Newry city centre", side: "r" as const },
  { name: "Newry Cathedral", lon: -6.338, lat: 54.172, note: "2 min walk south", side: "r" as const },
  { name: "Newry Canal & Merchants Quay", lon: -6.340, lat: 54.176, note: "2 min walk west", side: "l" as const },
  { name: "The Quays & Buttercrane", lon: -6.339, lat: 54.170, note: "5 min walk south", side: "l" as const },
];
