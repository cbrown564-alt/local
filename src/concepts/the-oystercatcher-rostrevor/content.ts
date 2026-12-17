export const business = {
  name: "The Oystercatcher",
  town: "Rostrevor",
  address: "2 Victoria Square, Rostrevor, County Down, BT34 3EU",
  phone: "+44 7803 807705",
  phoneHref: "tel:+447803807705",
  altPhone: "+44 7821 114288",
  altPhoneHref: "tel:+447821114288",
  email: "oystercatcher.ie.ie@btinternet.com",
  emailHref: "mailto:oystercatcher.ie.ie@btinternet.com",
  website: "https://www.oystercatcher.ie/",
  websiteLabel: "oystercatcher.ie",
  lat: 54.098,
  lon: -6.19642,
};

export const oyImages = {
  hero: {
    jpg: "/media/concepts/the-oystercatcher-rostrevor/rostrevor-coastal-guesthouse-suite.jpg",
    webp1265: "/media/concepts/the-oystercatcher-rostrevor/rostrevor-coastal-guesthouse-suite-1265.webp",
    webp640: "/media/concepts/the-oystercatcher-rostrevor/rostrevor-coastal-guesthouse-suite-640.webp",
    alt: "Daylight coastal bed and breakfast suite with crisp white linen bedding, sea-slate wool throw and tall sash windows overlooking Carlingford Lough and wooded hills",
    caption: "AI visualisation · Coastal guest room light at Victoria Square, Rostrevor",
  },
  detail: {
    jpg: "/media/concepts/the-oystercatcher-rostrevor/carlingford-lough-breakfast-table.jpg",
    webp1265: "/media/concepts/the-oystercatcher-rostrevor/carlingford-lough-breakfast-table-1265.webp",
    webp640: "/media/concepts/the-oystercatcher-rostrevor/carlingford-lough-breakfast-table-640.webp",
    alt: "Sunlit breakfast table beside a tall guesthouse window overlooking a stone courtyard garden, laid with coffee, warm soda farls, local berries and folded linen napkins",
    caption: "AI visualisation · Morning table in the breakfast lounge overlooking the courtyard",
  },
};

export const roomOptions = [
  {
    id: "double-stay",
    name: "Coastal Guest Room",
    summary: "Quiet village-square comfort for couples or solo walkers exploring Rostrevor.",
    detail: "Crisp cotton linen, free high-speed Wi-Fi and morning breakfast in the lounge.",
  },
  {
    id: "family-suite",
    name: "Family Room (2 Adjacent Rooms, Sleeps up to 5)",
    summary: "Two adjoining rooms with a private separate bathroom for short or longer stays.",
    detail: "Ideal for families, cycling groups or extended County Down visits with direct host booking.",
  },
  {
    id: "active-break",
    name: "Mountain Bike & Trail Stay",
    summary: "Steps from Rostrevor MTB trails and Kilbroney Forest with secure bike lock-up.",
    detail: "Includes on-site parking, baggage store and hearty cooked breakfasts before the climb.",
  },
];

export const houseHighlights = [
  {
    name: "Private Courtyard & Garden Terrace",
    note: "Sheltered outdoor seating and patio space to unwind after a day on Carlingford Lough or the Mournes.",
  },
  {
    name: "Secure Bike Lock-Up & Baggage Store",
    note: "Practical storage for mountain bikes, walking packs and watersports gear right off Victoria Square.",
  },
  {
    name: "Library & Breakfast Lounge",
    note: "Quiet reading corner with books and children's games alongside high-speed Wi-Fi and printing.",
  },
  {
    name: "On-Site Free Parking",
    note: "Easy arrival in the heart of Rostrevor village with Carlingford Lough shoreline and dining close by.",
  },
];

export const breakfastStyles = [
  {
    id: "irish-cooked",
    label: "Cooked Irish / English Breakfast",
    note: "Prepared fresh to order each morning in our Victoria Square breakfast lounge.",
  },
  {
    id: "italian-continental",
    label: "Italian or Continental Breakfast",
    note: "Freshly brewed coffee, pastries, fruit and lighter continental plates.",
  },
  {
    id: "veg-gf",
    label: "Vegetarian or Gluten-Free Options",
    note: "Tailored morning menus catered gladly when noted in advance.",
  },
];

export const oyMapMarkers = [
  { name: "Kilbroney Park", lat: 54.0952, lon: -6.1856 },
  { name: "Carlingford Lough", lat: 54.0846, lon: -6.2248 },
  { name: "Warrenpoint", lat: 54.1003, lon: -6.2504 },
  { name: "Rostrevor Forest", lat: 54.1045, lon: -6.1782 },
];
