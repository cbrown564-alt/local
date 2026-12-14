export const business = {
  name: "Bay Interiors",
  shortName: "Bay Interiors",
  town: "Warrenpoint",
  county: "County Down",
  address: "13 Seaview, Warrenpoint, County Down, BT34 3NJ",
  postcode: "BT34 3NJ",
  lat: 54.09991,
  lon: -6.24634,
  phone: "028 4177 4074",
  phoneHref: "tel:+442841774074",
  email: "info@bay-interiors.com",
  emailHref: "mailto:info@bay-interiors.com",
  website: "https://bayinteriorsstore.com/",
  websiteLabel: "bayinteriorsstore.com",
} as const;

export const showroomHighlights = [
  "Family-run with over 30 years' experience",
  "13 Seaview, Warrenpoint seafront",
  "Custom Irish & Fama Spanish upholstery",
  "Delaney, Marsden & Faversham collections",
  "Personal showroom guidance & gift vouchers",
] as const;

export const collections = [
  {
    id: "upholstery",
    title: "Sofas & Chairs",
    accent: "Custom Irish & Fama Spanish Upholstery",
    summary:
      "Corner sofas, accent chairs, footstools, ottomans, relax-and-recline seating and sofa beds tailored in fabrics chosen at our Warrenpoint swatch table.",
  },
  {
    id: "living",
    title: "Living Room",
    accent: "Delaney & Marsden Ranges",
    summary:
      "Bookcases, coffee tables, console tables, nests of tables, sideboards and TV units selected to carry a calm, cohesive thread through your home.",
  },
  {
    id: "dining",
    title: "Dining Room",
    accent: "Tables, Benches & Bar Stools",
    summary:
      "Dining tables, upholstered chairs, dining benches and counter stools scaled for both bright coastal kitchens and formal dining rooms.",
  },
  {
    id: "bedroom",
    title: "Bedroom & Mattresses",
    accent: "Faversham, Wardrobes & Divans",
    summary:
      "Bed frames, divan bases, bespoke headboards, supportive mattresses, wardrobes, chests of drawers, blanket boxes and dressing tables.",
  },
  {
    id: "accessories",
    title: "Lamps, Rugs & Artwork",
    accent: "Finishing Details In-Store",
    summary:
      "Table and floor lamps, rugs, paired cushions and in-store artwork curated to finish each room, alongside Bay Interiors gift vouchers.",
  },
] as const;

export const biImages = {
  hero: {
    jpg: "/media/concepts/bay-interiors/warrenpoint-interiors-atelier.jpg",
    webp1265: "/media/concepts/bay-interiors/warrenpoint-interiors-atelier-1265.webp",
    webp640: "/media/concepts/bay-interiors/warrenpoint-interiors-atelier-640.webp",
    alt: "Luminous coastal furniture showroom with curved oatmeal linen sofa, smoked oak coffee table, hand-knotted wool rug and brushed brass lamp",
    caption: "Thoughtfully chosen furniture and upholstery on Seaview, Warrenpoint.",
  },
  detail: {
    jpg: "/media/concepts/bay-interiors/upholstery-swatch-library.jpg",
    webp1265: "/media/concepts/bay-interiors/upholstery-swatch-library-1265.webp",
    webp640: "/media/concepts/bay-interiors/upholstery-swatch-library-640.webp",
    alt: "Timber showroom consultation table styled with custom Irish wool upholstery swatches, Spanish bouclé fabric books, brass samples and amber glass lamp",
    caption: "Custom Irish upholstery, Spanish Fama fabrics and personal showroom advice.",
  },
} as const;

export const biMapMarkers = [
  { name: "Warrenpoint Square", lon: -6.2528, lat: 54.1008, note: "2 min walk", side: "l" as const },
  { name: "Rostrevor", lon: -6.2016, lat: 54.0998, note: "6 min east", side: "r" as const },
  { name: "Newry City", lon: -6.3402, lat: 54.1751, note: "12 min north-west", side: "t" as const },
  { name: "Carlingford Lough", lon: -6.235, lat: 54.085, note: "Seafront outlook", side: "b" as const },
];
