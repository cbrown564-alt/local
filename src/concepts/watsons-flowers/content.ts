export const business = {
  name: "Watsons Flowers & Gifts",
  shortName: "Watsons Flowers",
  town: "Ballynahinch",
  county: "County Down",
  address: "24 Main Street, Ballynahinch, County Down, BT24 8DN",
  postcode: "BT24 8DN",
  lat: 54.40336,
  lon: -5.89618,
  phone: "028 9756 1444",
  phoneHref: "tel:+442897561444",
  mobile: "07802 421826",
  mobileHref: "tel:+447802421826",
  email: "watsonsflowers@outlook.com",
  website: "https://www.watsonsflowers.co.uk/",
  mapHref: "https://www.google.com/maps/search/?api=1&query=24+Main+Street+Ballynahinch+BT24+8DN",
} as const;

export const deliveryTowns = [
  "Ballynahinch",
  "Saintfield",
  "Crossgar",
  "Drumaness",
  "Annahilt",
  "Dromara",
  "Downpatrick",
  "Loughinisland",
  "Seaforde",
  "Killyleagh",
  "Clough",
  "Dundrum",
  "Newcastle",
] as const;

export const seasonalCollections = [
  {
    season: "Spring",
    stems: "Daffodils & Tulips",
    note: "Crisp stems and bright seasonal bunches tied for spring birthdays, thank-you gifts, and table centres.",
  },
  {
    season: "Summer",
    stems: "Sunflowers & Dahlias",
    note: "Full, sunlit hand-tied bouquets combining contemporary lines with traditional garden colour.",
  },
  {
    season: "Autumn",
    stems: "Chrysanthemums & Asters",
    note: "Rich, textured arrangements suited to anniversaries, harvest tables, and thoughtful doorstep deliveries.",
  },
  {
    season: "Winter",
    stems: "Holly & Evergreens",
    note: "Scented foliage, berries, and winter bouquets crafted to order on Main Street.",
  },
] as const;

export const floristStyles = [
  {
    id: "hand-tied",
    label: "Hand-Tied Bouquet",
    detail: "Contemporary or traditional hand-tied stems finished with paper wrap and ribbon.",
  },
  {
    id: "seasonal",
    label: "Seasonal Arrangement",
    detail: "Arranged to order using the freshest stems of the season.",
  },
  {
    id: "wedding",
    label: "Wedding Consultation",
    detail: "Bridal bouquets, buttonholes, and venue flowers discussed personally in Ballynahinch.",
  },
  {
    id: "sympathy",
    label: "Sympathy Tribute",
    detail: "Respectful funeral flowers and tributes prepared with care by our family team.",
  },
] as const;

export const priceTiers = [
  { id: "large", label: "Large", price: "£35", summary: "Published guide tier for a generous everyday hand-tied bouquet." },
  { id: "luxury", label: "Luxury", price: "£40", summary: "Published guide tier with fuller seasonal stem count and foliage." },
  { id: "premium", label: "Premium", price: "£50", summary: "Published guide tier for milestone birthdays, anniversaries, and statement gifting." },
  { id: "bespoke", label: "Bespoke", price: "By quote", summary: "Tailored sizing for weddings, funeral tributes, or custom floral briefs." },
] as const;

export const occasionPillars = [
  {
    code: "01",
    title: "Birthdays & Anniversaries",
    body: "Choose from Large (£35), Luxury (£40), or Premium (£50) bouquet guide tiers, or ask for a tailored colour palette wrapped with your handwritten card message.",
  },
  {
    code: "02",
    title: "Weddings Across County Down",
    body: "Contemporary and traditional wedding floristry planned around your season, dress tones, and ceremony setting. Call or email to arrange a personal consultation.",
  },
  {
    code: "03",
    title: "Funeral & Sympathy Tributes",
    body: "Thoughtful, dignified tributes prepared by a family florist with over 30 years serving Ballynahinch and neighbouring parishes. Phone directly for urgent timings.",
  },
] as const;

export const wfImages = {
  hero: {
    jpg: "/media/concepts/watsons-flowers/ballynahinch-florist.jpg",
    webp1265: "/media/concepts/watsons-flowers/ballynahinch-florist-1265.webp",
    webp640: "/media/concepts/watsons-flowers/ballynahinch-florist-640.webp",
    alt: "Florist workbench in Ballynahinch dressed with seasonal stems, eucalyptus foliage, kraft wrap and ribbon in soft daylight (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a Main Street Ballynahinch floristry bench — seasonal stems vary daily.",
  },
  detail: {
    jpg: "/media/concepts/watsons-flowers/seasonal-hand-tied.jpg",
    webp1265: "/media/concepts/watsons-flowers/seasonal-hand-tied-1265.webp",
    webp640: "/media/concepts/watsons-flowers/seasonal-hand-tied-640.webp",
    alt: "Close-up of a seasonal hand-tied bouquet with blush blooms, eucalyptus leaves and linen ribbon resting on pale stone (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a seasonal hand-tied bouquet finished in ribbon.",
  },
} as const;

export const wfMapMarkers = [
  { name: "Annahilt", lat: 54.432, lon: -5.946, note: "Delivery town · NW", side: "l" as const },
  { name: "Saintfield Rd", lat: 54.436, lon: -5.848, note: "Towards Saintfield", side: "r" as const },
  { name: "Drumaness", lat: 54.37, lon: -5.875, note: "Delivery town · S", side: "r" as const },
  { name: "Spa", lat: 54.38, lon: -5.936, note: "Towards Dromara", side: "l" as const },
];
