export const business = {
  name: "Good Craic Gifts & Souvenirs",
  shortName: "Good Craic Gifts",
  town: "Rostrevor",
  county: "County Down",
  address: "13 Church Street, Rostrevor, County Down, BT34 3BA",
  postcode: "BT34 3BA",
  lat: 54.10148,
  lon: -6.19754,
  phone: "07936 977029",
  phoneHref: "tel:+447936977029",
  email: "goodcraicgifts@gmail.com",
  website: "https://www.goodcraicgifts.com/",
} as const;

export interface ShelfItem {
  id: string;
  name: string;
  tag: string;
  summary: string;
  pickerLabel: string;
  defaultChecked?: boolean;
}

export const shelfHighlights: readonly ShelfItem[] = [
  {
    id: "mourne-art",
    name: "Local Mourne Art",
    tag: "Mourne makers",
    summary:
      "Prints and local artworks celebrating Rostrevor, Kilbroney, Carlingford Lough, and the surrounding Mourne Mountains.",
    pickerLabel: "Mourne Art Print",
    defaultChecked: true,
  },
  {
    id: "calendars-maps",
    name: "Mourne Calendars & Maps",
    tag: "Village favourites",
    summary:
      "Mourne Calendars and illustrated maps ready for walkers, holidaymakers, and relatives far from County Down.",
    pickerLabel: "Mourne Calendar & Map",
    defaultChecked: true,
  },
  {
    id: "black-stuff-soap",
    name: "Black Stuff Stout Soap",
    tag: "Irish bath & body",
    summary:
      "Small-batch Irish handmade stout soap — a perennial gift-hamper staple on Church Street.",
    pickerLabel: "Black Stuff Stout Soap",
  },
  {
    id: "irish-books",
    name: "Irish-Language Books",
    tag: "Gaeilge shelf",
    summary:
      "Includes Tóg go bog é ag foghlaim and welcoming Irish-language titles for learners and younger readers.",
    pickerLabel: "Irish-Language Book (Tóg go bog é ag foghlaim)",
  },
  {
    id: "handmade-jewellery",
    name: "Handmade Jewellery",
    tag: "Crafted pieces",
    summary:
      "Thoughtful handmade jewellery selected from independent makers for birthdays, keepsakes, and visits home.",
    pickerLabel: "Handmade Jewellery",
  },
  {
    id: "rag-dolls-souvenirs",
    name: "Rag Dolls & Irish Souvenirs",
    tag: "Keepsakes",
    summary:
      "Traditional rag dolls alongside characterful Irish souvenirs and cards stocked all year round.",
    pickerLabel: "Rag Doll & Irish Souvenirs",
  },
] as const;

export const shopLandmarks = [
  {
    badge: "OVER 10 YEARS",
    title: "A Decade on Church Street",
    detail:
      "More than ten years in the heart of Rostrevor village, curating Mourne makers, cards, books, and Irish gifts.",
  },
  {
    badge: "ON THE STAIRS",
    title: "Painted Local Landmarks",
    detail:
      "Step inside and follow local County Down landmarks painted directly along the risers leading up through the shop.",
  },
  {
    badge: "UPSTAIRS",
    title: "Life-Size Giant Murphy",
    detail:
      "Head upstairs to meet the shop’s famous life-size painting of Giant Murphy — a favourite stop for families visiting Rostrevor.",
  },
] as const;

export const gcgImages = {
  hero: {
    jpg: "/media/concepts/good-craic-gifts/church-street-gifts.jpg",
    webp1265: "/media/concepts/good-craic-gifts/church-street-gifts-1265.webp",
    webp640: "/media/concepts/good-craic-gifts/church-street-gifts-640.webp",
    alt: "Warm independent Irish village gift shop exterior and lit display window filled with art prints, books, soaps, and crafts on a stone street (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a warm Rostrevor village gift shop window on Church Street.",
  },
  detail: {
    jpg: "/media/concepts/good-craic-gifts/mourne-craft-counter.jpg",
    webp1265: "/media/concepts/good-craic-gifts/mourne-craft-counter-1265.webp",
    webp640: "/media/concepts/good-craic-gifts/mourne-craft-counter-640.webp",
    alt: "Timber shop counter displaying illustrated mountain maps, Irish-language books, handmade soaps, and craft jewellery tied with twine (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of Mourne maps, handmade soap, books, and local gifts on a wooden shop counter.",
  },
} as const;

export const gcgMapMarkers = [
  { name: "Kilbroney Park", lat: 54.093, lon: -6.182, note: "3 min east", side: "r" as const },
  { name: "Cloughmore Stone", lat: 54.094, lon: -6.165, note: "Forest trail", side: "r" as const },
  { name: "Warrenpoint", lat: 54.102, lon: -6.254, note: "6 min west", side: "l" as const },
  { name: "Killowen Point", lat: 54.072, lon: -6.178, note: "Lough road south", side: "b" as const },
];
