import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Downey's Butcher & Deli",
  shortName: "Downey's",
  town: "Newry",
  address: "10 Monaghan Street, Newry, BT35 6AA",
  phone: "028 3026 2655",
  phoneHref: "tel:+442830262655",
  email: "info@downeysnewry.com",
  emailHref: "mailto:info@downeysnewry.com",
  website: "https://www.downeysnewry.com/",
  lat: 54.176947,
  lon: -6.342761,
} as const;

export const dnImages = {
  hero: {
    jpg: "/media/concepts/downeys-newry/traditional-butcher-counter-cuts.jpg",
    webp1265: "/media/concepts/downeys-newry/traditional-butcher-counter-cuts-1265.webp",
    webp640: "/media/concepts/downeys-newry/traditional-butcher-counter-cuts-640.webp",
    alt: "Rolled rib of beef, sausages and lamb chops on a worn butcher's block with string and a striped apron",
    caption: "AI-generated visualisation · Beef, sausages and lamb on the block",
  },
  detail: {
    jpg: "/media/concepts/downeys-newry/deli-sandwich-hot-food-counter.jpg",
    webp1265: "/media/concepts/downeys-newry/deli-sandwich-hot-food-counter-1265.webp",
    webp640: "/media/concepts/downeys-newry/deli-sandwich-hot-food-counter-640.webp",
    alt: "Thick ham sandwich in brown paper beside sausage rolls, salads and a cut loaf on a marble deli counter",
    caption: "AI-generated visualisation · Sandwiches, salads and hot sausage rolls",
  },
} as const;

export const dnCounter = [
  { name: "Beef", note: "Northern Ireland Farm Quality Assured" },
  { name: "Lamb", note: "Northern Ireland Farm Quality Assured" },
  { name: "Pork and chicken", note: "Butchered in-house, with fresh deliveries daily" },
  { name: "Sausages", note: "A gluten-free sausage as well" },
  { name: "Steak burgers", note: "Made without gluten" },
  { name: "Vegetable roll", note: "By the pound" },
] as const;

export const dnDeli = [
  { name: "Hot food", note: "Every day until 2:30pm" },
  { name: "Sandwich bar", note: "Made fresh in the deli" },
  { name: "Corn Dolly bread", note: "What the sandwiches are made with" },
  { name: "Rosie & Jim goujons", note: "Gluten-free, plain or southern fried" },
  { name: "Office lunches", note: "Give us more than 24 hours" },
  { name: "Event catering", note: "Family occasions and work dos" },
] as const;

export const dnBundle = ["4 pork chops", "1lb vegetable roll", "1lb sausages", "4 chicken fillets", "4 steak burgers"] as const;

export const dnYears = [
  { year: "1910", text: "Thomas Downey, born in Newry in 1886, starts selling meat from a van around North Louth." },
  { year: "1922", text: "A border goes up between the van and its customers." },
  { year: "1936", text: "The shop opens on Monaghan Street. Later, Thomas's youngest son Jim takes it on." },
  { year: "Now", text: "Jim's son Declan built up the deli and hot food. He runs the shop with his daughter Niamh, the fourth generation." },
] as const;

export const dnMarkers: MapMarker[] = [
  { name: "Newry Cathedral", lon: -6.3395, lat: 54.1753, note: "Hill Street", side: "r" },
  { name: "Bessbrook", lon: -6.4005, lat: 54.1953, note: "Village", side: "l" },
  { name: "Warrenpoint", lon: -6.2486, lat: 54.0998, note: "Carlingford Lough", side: "r" },
  { name: "Camlough", lon: -6.411, lat: 54.18, note: "Village", side: "b" },
];
