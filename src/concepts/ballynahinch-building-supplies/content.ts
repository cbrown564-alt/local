export const BBS_CONTACT = {
  businessName: "Ballynahinch Building Supplies",
  shortName: "BBS Ballynahinch",
  address: "20 Riverside Road, Ballynahinch, BT24 8JB",
  town: "Ballynahinch",
  postcode: "BT24 8JB",
  phone: "028 9756 3318",
  phoneHref: "tel:+442897563318",
  email: "sales@bbs14.co.uk",
  hours: [
    { days: "Monday to Friday", time: "7:00am – 5:00pm" },
    { days: "Saturday", time: "8:00am – 12:00pm (gates close at 11:45am)" },
    { days: "Sunday", time: "Closed" },
  ],
  lat: 54.401694,
  lon: -5.910956,
  mapHref: "https://www.google.com/maps/search/?api=1&query=20+Riverside+Road+Ballynahinch+BT24+8JB",
} as const;

export const BBS_MEDIA = {
  hero: {
    src: "/media/concepts/ballynahinch-building-supplies/timber-yard-elevation-hero.jpg",
    srcset:
      "/media/concepts/ballynahinch-building-supplies/timber-yard-elevation-hero-640.webp 640w, /media/concepts/ballynahinch-building-supplies/timber-yard-elevation-hero-1265.webp 1265w",
    alt: "Stacked pressure-treated structural softwood joists, battens, and birch plywood sheets under a steel roof overhang in early morning light (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of the covered timber and panel yard.",
  },
  materials: {
    src: "/media/concepts/ballynahinch-building-supplies/roofing-masonry-materials.jpg",
    srcset:
      "/media/concepts/ballynahinch-building-supplies/roofing-masonry-materials-640.webp 640w, /media/concepts/ballynahinch-building-supplies/roofing-masonry-materials-1265.webp 1265w",
    alt: "Blue-grey roofing slates, planed softwood, primed MDF moulding, sandstone paving, and brass hinges arranged on a concrete bench (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of roofing, joinery, paving, and hardware stock.",
  },
} as const;

export const BBS_DEPARTMENTS = [
  { id: "timber", name: "Timber Products", detail: "Treated and untreated softwoods, machined timber, scaffolding planks, and primed MDF." },
  { id: "building", name: "Building Supplies", detail: "Core site materials for contractors, extensions, self-builds, and repair jobs." },
  { id: "panels", name: "Panel Products", detail: "Sheet materials for joinery, media walls, staircases, and general site work." },
  { id: "roofing", name: "Roofing Supplies", detail: "Slates, tiles, felt, battens, and weatherproofing accessories." },
  { id: "roof-windows", name: "Roof Windows", detail: "Daylight roof windows and flashing kits for loft and extension builds." },
  { id: "flooring", name: "Flooring Products", detail: "Flooring stock for residential renovations and new builds." },
  { id: "landscaping", name: "Landscaping", detail: "Paving, kerbs, aggregates, and outdoor groundworks materials." },
  { id: "tools", name: "Power & Hand Tools", detail: "Site-ready trade tools and everyday DIY essentials." },
  { id: "hardware", name: "Hardware & Ironmongery", detail: "Fixings, hinges, fasteners, and daily jobbing supplies." },
  { id: "workwear", name: "Workwear", detail: "Durable site clothing and protective essentials." },
] as const;

export const BBS_BUYERS = ["Building contractor / Trade", "Self-build project", "DIY / Home improvement"] as const;

export const BBS_REVIEWS = [
  { who: "Ben", quote: "Very helpful team, know their stuff making it quick and easy to get what you need. Reasonable pricing and wide range." },
  { who: "Leon", quote: "Great service and very friendly. Ring and collection service was very handy." },
  { who: "Glenda", quote: "Fast and efficient service, really good value goods, and open when you need them to be open." },
];

export const BBS_MAP_MARKERS = [
  { name: "Dromara", lon: -5.9896, lat: 54.3775, note: "8 min west", side: "l" as const },
  { name: "Saintfield", lon: -5.8294, lat: 54.4594, note: "10 min drive", side: "r" as const },
  { name: "Crossgar", lon: -5.7641, lat: 54.4005, note: "10 min drive", side: "r" as const },
  { name: "Downpatrick", lon: -5.7147, lat: 54.3283, note: "16 min drive", side: "l" as const },
];
