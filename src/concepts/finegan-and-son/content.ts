export const business = {
  name: "Finegan & Son",
  shortName: "Finegan & Son",
  founded: "2015",
  town: "Newry",
  county: "County Down",
  address: "9 Kildare Street, Newry, County Down, BT34 1DN",
  streetShort: "9 Kildare Street, Newry BT34 1DN",
  postcode: "BT34 1DN",
  lat: 54.17825,
  lon: -6.33494,
  phone: "028 3025 7141",
  phoneHref: "tel:+442830257141",
  email: "hello@fineganandson.com",
  website: "https://fineganandson.com/",
} as const;

export const fasImages = {
  hero: {
    jpg: "/media/concepts/finegan-and-son/kildare-corner-cafe.jpg",
    webp1265: "/media/concepts/finegan-and-son/kildare-corner-cafe-1265.webp",
    webp640: "/media/concepts/finegan-and-son/kildare-corner-cafe-640.webp",
    alt: "Warm sunlit interior of a preserved corner café and restaurant with timber tables, espresso bar and linen drapes (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a preserved corner café dining room in old Newry.",
  },
  detail: {
    jpg: "/media/concepts/finegan-and-son/roaster-pantry-table.jpg",
    webp1265: "/media/concepts/finegan-and-son/roaster-pantry-table-1265.webp",
    webp640: "/media/concepts/finegan-and-son/roaster-pantry-table-640.webp",
    alt: "Ceramic pour-over coffee carafe, Scandinavian breakfast bowls, natural wine bottle and bagged specialty coffee beans on pale timber (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of European roaster coffee beans, morning bowls and natural wine.",
  },
} as const;

export const fasPillars = [
  {
    tag: "Morning & Brunch",
    title: "Scandinavian-influenced breakfast bowls & plates",
    detail:
      "Clean, seasonal morning plates built for unhurried tables in old Newry — pairing bright Nordic-leaning flavour combinations with freshly dialled-in espresso and filter pours.",
  },
  {
    tag: "Lunch & Dinner",
    title: "Seasonal kitchen, local meats, fish & natural wines",
    detail:
      "Lunch and evening menus shift with County Down produce, featuring local meats, landed fish, and a considered list of low-intervention natural wines poured by the glass or bottle.",
  },
  {
    tag: "Doorstep Bean Shop",
    title: "The Barn in Berlin & Bailies in Belfast",
    detail:
      "Stocked for brewing at home as well as at the bar: rotational whole-bean bags from European specialty roasters including The Barn in Berlin alongside Belfast’s Bailies Coffee Roasters.",
  },
] as const;

export const fasRoasters = [
  { id: "the-barn", label: "The Barn (Berlin)", note: "Light, expressive single-origin European roast" },
  { id: "bailies", label: "Bailies Coffee Roasters (Belfast)", note: "Seasonal Northern Ireland specialty roast" },
  { id: "barista-pick", label: "Barista’s current shelf recommendation", note: "Ask the bar what is tasting best this week" },
] as const;

export const fasGrinds = [
  "Whole bean",
  "Espresso grind",
  "Pour-over / V60 filter",
  "Cafetière / French press",
] as const;

export const fasMapMarkers = [
  { name: "Newry Canal", lat: 54.162, lon: -6.33, note: "Towpath walk south", side: "r" as const },
  { name: "Bessbrook", lat: 54.197, lon: -6.39, note: "8 min NW", side: "l" as const },
  { name: "Camlough", lat: 54.176, lon: -6.394, note: "8 min west", side: "l" as const },
  { name: "Mayobridge", lat: 54.185, lon: -6.276, note: "10 min east", side: "r" as const },
  { name: "Cloughoge (A1)", lat: 54.145, lon: -6.342, note: "A1 Belfast–Dublin", side: "b" as const },
];
