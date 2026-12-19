import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Alexandria's Baby Boutique",
  shortName: "Alexandria's",
  town: "Bessbrook",
  address: "44 Brooklawns, Bessbrook, Newry, BT35 7NR",
  shortAddress: "44 Brooklawns, Bessbrook, BT35 7NR",
  phone: "07715 586199",
  phoneHref: "tel:+447715586199",
  email: "info@alexandriasbabyboutique.com",
  emailHref: "mailto:info@alexandriasbabyboutique.com",
  website: "https://alexandriasbabyboutique.com/",
  lat: 54.193528,
  lon: -6.378043,
} as const;

export const abImages = {
  hero: {
    jpg: "/media/concepts/alexandrias-baby-boutique/bessbrook-heirloom-christening-atelier.jpg",
    webp1265: "/media/concepts/alexandrias-baby-boutique/bessbrook-heirloom-christening-atelier-1265.webp",
    webp640: "/media/concepts/alexandrias-baby-boutique/bessbrook-heirloom-christening-atelier-640.webp",
    alt: "Hand-smocked ivory Spanish christening gown and cream linen communion dress hanging on birch hangers in a calm sunlit boutique",
    caption:
      "AI-generated visualisation · Spanish babywear, christening and children's occasionwear in Bessbrook",
  },
  flatlay: {
    jpg: "/media/concepts/alexandrias-baby-boutique/spanish-knitwear-ribbon-bonnet-flatlay.jpg",
    webp1265: "/media/concepts/alexandrias-baby-boutique/spanish-knitwear-ribbon-bonnet-flatlay-1265.webp",
    webp640: "/media/concepts/alexandrias-baby-boutique/spanish-knitwear-ribbon-bonnet-flatlay-640.webp",
    alt: "Folded cream and dusty-sage Spanish baby knitwear, cotton lace christening bonnet, pearl-button cardigan and soft leather baby shoes on oatmeal linen",
    caption:
      "AI-generated visualisation · Knitwear, bonnets, blankets and finishing touches for newborns to 14 years",
  },
} as const;

export const collections = [
  {
    code: "01",
    name: "Christening & Baptism",
    ages: "Newborn to 24 months",
    detail: "Traditional gowns, romper sets, bonnets, shawls, baby bags and soft first shoes for family christenings.",
  },
  {
    code: "02",
    name: "First Holy Communion & Confirmation",
    ages: "Ages 7 to 14",
    detail: "Carefully selected communion and confirmation dresses with quiet, unhurried fitting support.",
  },
  {
    code: "03",
    name: "Wedding & Flowergirl",
    ages: "Ages 0 to 14",
    detail: "Coordinated flowergirl dresses, boys' suits, shirts and trousers dressed for family weddings across NI.",
  },
  {
    code: "04",
    name: "Spanish Baby & Everyday Knitwear",
    ages: "Newborn to 12 years",
    detail: "Seasonal Spanish outfits, pyjamas, coats, blankets, prams, dolls and everyday knitwear for girls and boys.",
  },
] as const;

export const designers = [
  "Atelier de Candela",
  "Beau KiD",
  "Blade & Rose",
  "Caramelo",
  "Daga",
  "Newness",
  "Toby Tiger",
  "Dadati",
  "The Princess & The Frock",
] as const;

export const openingHours = [
  { day: "Tuesday to Saturday", hours: "10:00am to 5:00pm" },
  { day: "Sunday & Monday", hours: "Closed" },
] as const;

export const abMapMarkers: MapMarker[] = [
  { name: "Newry City", lon: -6.338, lat: 54.175, note: "7 min south-east", side: "r" },
  { name: "Camlough", lon: -6.410, lat: 54.180, note: "4 min west", side: "l" },
  { name: "Banbridge", lon: -6.271, lat: 54.349, note: "22 min north", side: "t" },
  { name: "Armagh", lon: -6.652, lat: 54.350, note: "25 min north-west", side: "l" },
];
