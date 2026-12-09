export const petalsDetails = {
  businessName: "Petals & Pots",
  address: "50 Market Street, Downpatrick, Co. Down, BT30 6LY",
  shortAddress: "50 Market Street, Downpatrick, BT30 6LY",
  phone: "028 4461 6160",
  phoneHref: "tel:+442844616160",
  altPhone: "028 4461 3396",
  altPhoneHref: "tel:+442844613396",
  email: "info@petalsandpots.co.uk",
  sinceYear: "2010",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Petals+%26+Pots+50+Market+Street+Downpatrick+BT30+6LY",
  coords: {
    lat: 54.327881,
    lon: -5.716274,
  },
};

export interface FloristCollection {
  id: string;
  label: string;
  dropdownDesc: string;
  previewImg: string;
  previewNote: string;
  plannerOccasion: string;
  heading: string;
  summary: string;
  rows: {
    term: string;
    detail: string;
  }[];
}

export const floristCollections: FloristCollection[] = [
  {
    id: "seasonal-flowers",
    label: "Seasonal Flowers",
    dropdownDesc: "Hand-tied bouquets & fresh stem arrangements.",
    previewImg: "/media/concepts/petals-and-pots/petals-and-pots-shop-hero-640.webp",
    previewNote: "Hand-tied bouquets and seasonal stems arranged on Market Street.",
    plannerOccasion: "Seasonal Bouquet",
    heading: "Hand-tied bouquets and seasonal stem arrangements from Market Street.",
    summary:
      "Fresh seasonal stems chosen and wrapped to order at our independent Downpatrick florist shop, serving County Down under current ownership since 2010.",
    rows: [
      {
        term: "Hand-tied bouquets",
        detail: "Crafted to order with fresh seasonal flowers and foliage in your preferred colour mood.",
      },
      {
        term: "Everyday & celebration stems",
        detail: "Prepared for birthdays, anniversaries, thank-you gifts and seasonal table arrangements.",
      },
      {
        term: "Sympathy & tributes",
        detail: "Thoughtful, personal funeral and sympathy floristry discussed gently in store or by telephone.",
      },
    ],
  },
  {
    id: "wedding-floristry",
    label: "Wedding Floristry",
    dropdownDesc: "Bridal bouquets, ceremony & County Down receptions.",
    previewImg: "/media/concepts/petals-and-pots/petals-wedding-floral-640.webp",
    previewNote: "Bespoke bridal bouquets, buttonholes and ceremony installations.",
    plannerOccasion: "County Down Wedding",
    heading: "Bespoke wedding flowers across Downpatrick and County Down.",
    summary:
      "Every wedding brief is designed around your season, venue and colour palette, from bridal party bouquets to full ceremony and reception installations.",
    rows: [
      {
        term: "Bridal party floristry",
        detail: "Bespoke bridal bouquets, bridesmaid posies, buttonholes and corsages crafted to match your palette.",
      },
      {
        term: "Ceremony flowers",
        detail: "Pew ends, altar arrangements and entrance florals tailored to your church or ceremony venue.",
      },
      {
        term: "Reception installations",
        detail: "Table centrepieces, top-table runners and floral installations across County Down venues.",
      },
    ],
  },
  {
    id: "houseplants-foliage",
    label: "Houseplants & Foliage",
    dropdownDesc: "Curated greenery, indoor plants & ceramic planters.",
    previewImg: "/media/concepts/petals-and-pots/petals-and-pots-shop-hero-640.webp",
    previewNote: "Curated potted indoor plants paired with ceramic planters.",
    plannerOccasion: "Plants & Gifts",
    heading: "Curated indoor greenery, houseplants and ceramic planters.",
    summary:
      "Long-lasting houseplants and foliage selected for bright living spaces, paired with tactile ceramic pots ready to gift or bring home.",
    rows: [
      {
        term: "Potted indoor plants",
        detail: "Seasonal foliage and flowering houseplants chosen for lasting colour indoors.",
      },
      {
        term: "Ceramic planters",
        detail: "Curated pots and planters matched to our indoor greenery on Market Street.",
      },
      {
        term: "Ready-to-gift pairings",
        detail: "Combine a potted plant with an independent card or gift for new homes and milestones.",
      },
    ],
  },
  {
    id: "cards-gifts",
    label: "Cards & Gifts",
    dropdownDesc: "Independent cards & thoughtful gifts for blooms.",
    previewImg: "/media/concepts/petals-and-pots/petals-wedding-floral-640.webp",
    previewNote: "Thoughtfully chosen independent cards and gifts on Market Street.",
    plannerOccasion: "Plants & Gifts",
    heading: "Thoughtfully chosen independent cards and gifts.",
    summary:
      "Complete a hand-tied bouquet or potted houseplant with carefully selected independent greeting cards and small gifts from 50 Market Street.",
    rows: [
      {
        term: "Independent greeting cards",
        detail: "Cards chosen to complement fresh seasonal bouquets, weddings and family occasions.",
      },
      {
        term: "Gift pairings",
        detail: "Small curated gifts picked to sit naturally beside flowers and houseplants.",
      },
      {
        term: "Personal shop advice",
        detail: "Pop into Market Street Monday to Saturday or call 028 4461 6160 for recommendations.",
      },
    ],
  },
];

export interface PlannerOccasion {
  id: string;
  label: string;
  summary: string;
}

export const plannerOccasions: PlannerOccasion[] = [
  {
    id: "seasonal-bouquet",
    label: "Seasonal Bouquet",
    summary: "Hand-tied seasonal bouquet crafted to order on Market Street.",
  },
  {
    id: "county-down-wedding",
    label: "County Down Wedding",
    summary: "Bespoke bridal bouquets, buttonholes, ceremony flowers and reception installations.",
  },
  {
    id: "plants-gifts",
    label: "Plants & Gifts",
    summary: "Curated indoor houseplant, ceramic planter and independent card pairing.",
  },
  {
    id: "sympathy-tribute",
    label: "Sympathy & Tribute",
    summary: "Personal sympathy floristry arranged with care and sensitivity.",
  },
];

export interface PlannerPalette {
  id: string;
  label: string;
  description: string;
  swatches: [string, string, string];
}

export const plannerPalettes: PlannerPalette[] = [
  {
    id: "whites-sage",
    label: "Soft Garden Whites & Sage",
    description: "Ivory blooms, soft cream petals and airy silver-green foliage.",
    swatches: ["#f5f2ea", "#94a695", "#354f40"],
  },
  {
    id: "country-meadows",
    label: "Warm Country Meadows",
    description: "Sunlit peach, honeyed apricot and natural hedgerow greenery.",
    swatches: ["#e8b48c", "#d68d65", "#4c664e"],
  },
  {
    id: "plum-berry",
    label: "Rich Seasonal Plum & Berry",
    description: "Dusty plum, deep berry tones and dark botanical foliage.",
    swatches: ["#8a4b5c", "#5b2a3a", "#22382c"],
  },
  {
    id: "florist-choice",
    label: "Florist's Seasonal Choice",
    description: "Let our Downpatrick florists pick the freshest stems arriving this week.",
    swatches: ["#d7c2b3", "#8a4b5c", "#4d6b57"],
  },
];

export const petalsMapMarkers = [
  {
    name: "Down Cathedral",
    lat: 54.3264,
    lon: -5.7202,
    note: "Short walk up English Street",
    side: "l" as const,
  },
  {
    name: "St Patrick Centre",
    lat: 54.3274,
    lon: -5.7145,
    note: "Beside Market Street",
    side: "r" as const,
  },
  {
    name: "Market Street Downpatrick",
    lat: 54.3292,
    lon: -5.7176,
    note: "Town centre shopping",
    side: "t" as const,
  },
  {
    name: "Strangford Road",
    lat: 54.3395,
    lon: -5.6895,
    note: "Route east towards Strangford",
    side: "r" as const,
  },
];
