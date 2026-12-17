export const business = {
  name: "Waring Bank",
  fullName: "Waring Bank Guest Accommodation",
  town: "Rostrevor",
  address: "107 Shore Road, Killowen, Rostrevor, Newry, BT34 3AB",
  phone: "077 4565 2126",
  phoneHref: "tel:+447745652126",
  email: "waringbank107@gmail.com",
  emailHref: "mailto:waringbank107@gmail.com",
  website: "https://www.waringbank.com/",
  websiteLabel: "waringbank.com",
  hosts: "Anne & Keith Faloon",
  lat: 54.08213,
  lon: -6.18601,
};

export const wbImages = {
  hero: {
    jpg: "/media/concepts/waring-bank/carlingford-lough-shore-deck.jpg",
    webp1265: "/media/concepts/waring-bank/carlingford-lough-shore-deck-1265.webp",
    webp640: "/media/concepts/waring-bank/carlingford-lough-shore-deck-640.webp",
    alt: "Timber waterside deck and coastal garden looking across calm Carlingford Lough toward wooded hills in soft morning sunlight",
    caption: "AI visualisation · Shorefront garden and decking overlooking Carlingford Lough",
  },
  detail: {
    jpg: "/media/concepts/waring-bank/loughside-breakfast-lounge.jpg",
    webp1265: "/media/concepts/waring-bank/loughside-breakfast-lounge-1265.webp",
    webp640: "/media/concepts/waring-bank/loughside-breakfast-lounge-640.webp",
    alt: "Bright loughside dining lounge with multi-fuel stove, linen breakfast table with homemade bread and preserves, and rescued stained-glass transom",
    caption: "AI visualisation · Loughside breakfast lounge with multi-fuel stove and heritage stained glass",
  },
};

export interface GuestRoom {
  id: string;
  name: string;
  aspect: string;
  summary: string;
  config: string;
}

export const guestRooms: GuestRoom[] = [
  {
    id: "kilbroney",
    name: "The Kilbroney Room",
    aspect: "Named for Kilbroney Forest Park",
    summary:
      "Bright en-suite bedroom inspired by Kilbroney Forest Park, whose entrance lies exactly one mile up the Shore Road from our gates.",
    config: "En-suite shower · Double or twin setup",
  },
  {
    id: "clough-mor",
    name: "The Clough Mor Room",
    aspect: "Named for the glacial stone on Rostrevor Mountain",
    summary:
      "Spacious en-suite room named after the famous granite erratic perched high on the wooded ridge directly above Waring Bank.",
    config: "En-suite shower · Double or family setup",
  },
  {
    id: "carlingford",
    name: "The Carlingford Room",
    aspect: "Lough views from the en-suite window",
    summary:
      "Named for Carlingford Lough itself, clearly seen from the window and lapping quietly against the stone wall at the foot of the garden.",
    config: "En-suite shower · Crisp cotton bedding & hospitality tray",
  },
];

export const houseHighlights = [
  {
    title: "Luxury continental breakfast",
    detail:
      "Served between 8:00am and 9:30am (earlier by arrangement) in the panoramic lounge or al fresco on the deck in summer, featuring home-made bread and preserves.",
  },
  {
    title: "Rescued heritage stained glass",
    detail:
      "Owned by Keith's family since the 1940s; when the new house was built in 2010, the original cottage's stained-glass windows were carefully rescued and set into the new home.",
  },
  {
    title: "Shorefront deck, stove & bath",
    detail:
      "Patio doors open directly onto the loughside deck and shore patio, paired with a multi-fuel stove for crisp evenings and a spacious soaking bath after Mourne walks.",
  },
  {
    title: "On-site massage & garden barbecue",
    detail:
      "Relaxing massage therapies can be arranged right at Waring Bank, alongside shorefront barbecue facilities on request.",
  },
];

export const wbMapMarkers = [
  { name: "Kilbroney Forest Park (1 mi)", lat: 54.0956, lon: -6.1924 },
  { name: "Rostrevor village", lat: 54.1011, lon: -6.2007 },
  { name: "Warrenpoint", lat: 54.0992, lon: -6.2528 },
  { name: "Carlingford Lough", lat: 54.064, lon: -6.178 },
];
