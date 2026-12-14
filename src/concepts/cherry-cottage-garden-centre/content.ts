export const business = {
  name: "Cherry Cottage Nurseries & Garden Centre",
  shortName: "Cherry Cottage",
  town: "Warrenpoint",
  county: "County Down",
  address: "20 Aughnamoira Road, Burren, Warrenpoint, Newry, BT34 2PR",
  postcode: "BT34 2PR",
  lat: 54.12932,
  lon: -6.29407,
  phone: "028 4175 4911",
  phoneHref: "tel:+442841754911",
  website: "https://www.cherrycottagegardencentre.com/",
} as const;

export const departments = [
  {
    id: "nursery",
    label: "Own-Grown Nursery",
    title: "Hanging Baskets, Bedding & Hardy Stock",
    summary:
      "We grow our own hanging baskets and bedding plants in the Aughnamoira greenhouses alongside fresh deliveries of British- and Irish-grown trees, shrubs, hedging and specimen plants.",
    defaultChecked: true,
  },
  {
    id: "sheds",
    label: "Timber Buildings",
    title: "The Home of Dan’s Sheds",
    summary:
      "Browse garden sheds, timber playhouses and outdoor structures on site — built to order with advice on base sizing and garden layout.",
    defaultChecked: false,
  },
  {
    id: "landscaping",
    label: "CCN Landscape Contractors",
    title: "Garden Landscaping, Lighting & Stone",
    summary:
      "Full outdoor supplies including ceramic pots, ornamental stone, gravel, bark mulch, fertilizers, lawn seed, tools, garden furniture and outdoor lighting.",
    defaultChecked: false,
  },
  {
    id: "shop-cabin",
    label: "Open 7 Days",
    title: "Heated Coffee Cabin, Gift Shop & Fresh Veg",
    summary:
      "Call in for farm-fresh vegetables daily, browse our gift, craft and homeware shop, and warm up in the heated Coffee Cabin overlooking the Cooley and Flagstaff hills.",
    defaultChecked: true,
  },
] as const;

export const ccImages = {
  hero: {
    jpg: "/media/concepts/cherry-cottage-garden-centre/aughnamoira-greenhouse.jpg",
    webp1265: "/media/concepts/cherry-cottage-garden-centre/aughnamoira-greenhouse-1265.webp",
    webp640: "/media/concepts/cherry-cottage-garden-centre/aughnamoira-greenhouse-640.webp",
    alt: "Sun-drenched timber and glass plant nursery greenhouse filled with cascading hanging baskets, terracotta lavender pots and young shrubs (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a sunlit County Down nursery greenhouse filled with hanging baskets and hardy shrubs.",
  },
  detail: {
    jpg: "/media/concepts/cherry-cottage-garden-centre/potting-bench-coffee.jpg",
    webp1265: "/media/concepts/cherry-cottage-garden-centre/potting-bench-coffee-1265.webp",
    webp640: "/media/concepts/cherry-cottage-garden-centre/potting-bench-coffee-640.webp",
    alt: "Rustic wooden potting bench beside a timber coffee cabin with ceramic planters, farm vegetables, pruning shears and two steaming coffees (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a potting bench, farm veg crate and morning coffees beside a timber coffee cabin.",
  },
} as const;

export const ccMapMarkers = [
  { name: "Warrenpoint", lat: 54.102, lon: -6.256, note: "5 min south-east", side: "r" as const },
  { name: "Newry", lat: 54.175, lon: -6.34, note: "7 min north-west", side: "l" as const },
  { name: "Burren", lat: 54.122, lon: -6.269, note: "3 min east", side: "r" as const },
  { name: "Rostrevor", lat: 54.101, lon: -6.197, note: "10 min east", side: "r" as const },
];
