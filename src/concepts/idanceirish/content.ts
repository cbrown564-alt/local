export const business = {
  name: "iDance Irish",
  shortName: "iDance Irish",
  town: "Crossgar",
  place: "Crossgar",
  county: "County Down",
  address: "An Teach Banc Sean, 12–15 The Square, Crossgar, Co. Down, BT30 9EE",
  postcode: "BT30 9EE",
  lat: 54.3965,
  lon: -5.75903,
  phone: "028 4483 1043",
  phoneHref: "tel:+442844831043",
  email: "sales@idanceirish.com",
  emailHref: "mailto:sales@idanceirish.com",
  website: "https://idanceirish.com/",
  websiteLabel: "idanceirish.com",
  hours: "Mon–Fri 9:00am–5:00pm",
} as const;

export const footwearLines = [
  { name: "Heavy Shoes & Jig Footwear", detail: "Competition and class heavy shoes fitted for clean beats, arch support and secure straps." },
  { name: "Irish Dancing Pumps & Boys' Reel Shoes", detail: "Supple leather ghillie pumps, boys' reel shoes, dance trainers and lace accessories." },
  { name: "Wigs, Tiaras & Feis Hair", detail: "Irish dancing wigs with colour-matching guidance, crystal tiaras and wig accessory packs." },
  { name: "Celtic Klass Designs & Celtic Storm", detail: "Sister divisions offering bespoke solo and team Irish dance dresses (enquiries@celticklass.com) alongside performance dancers." },
] as const;

export interface FeisBundle {
  id: string;
  name: string;
  price: number;
  priceLabel: string;
  summary: string;
}

export const feisBundles: readonly FeisBundle[] = [
  { id: "socks", name: "Sock Offer (3 pairs)", price: 10.0, priceLabel: "£10.00", summary: "Three pairs of crisp Irish dancing poodle socks." },
  { id: "wig-pack", name: "Wig Accessories Pack", price: 9.99, priceLabel: "£9.99", summary: "Essential pins, grips and wig care accessories for feis mornings." },
  { id: "white-feis", name: "The Essential White Feis Pack", price: 15.99, priceLabel: "£15.99", summary: "Ready-to-pack white essentials for stage and competition." },
  { id: "shoe-bag", name: "Shoe Bag Bundle", price: 19.99, priceLabel: "£19.99", summary: "Protective shoe bag bundle keeping pumps and heavy shoes organised." },
  { id: "feis-pack", name: "Feis Pack", price: 21.99, priceLabel: "£21.99", summary: "Complete feis day accessories bundle." },
  { id: "dance-bag", name: "Dance Bag Bundle (socks, laces & tape)", price: 33.5, priceLabel: "£33.50", summary: "Dedicated dance bag packed with socks, spare laces and tape." },
  { id: "starter", name: "Starter Dance Bundle — The Essential", price: 36.99, priceLabel: "From £36.99", summary: "Ideal beginner bundle for dancers starting class." },
  { id: "exclusive-kids", name: "The Exclusive Irish Dancing Bundle (Kids)", price: 43.99, priceLabel: "£43.99", summary: "Comprehensive kids' kit bundle ready for class and feis." },
];

export const idImages = {
  hero: {
    jpg: "/media/concepts/idanceirish/irish-dance-atelier-shoes.jpg",
    webp1265: "/media/concepts/idanceirish/irish-dance-atelier-shoes-1265.webp",
    webp640: "/media/concepts/idanceirish/irish-dance-atelier-shoes-640.webp",
    alt: "Polished black leather Irish heavy jig shoes, soft leather ghillie reel pumps, white poodle socks and crystal hair tiara on a sprung oak studio floor",
    caption: "AI visualisation · Heavy shoes, soft pumps, poodle socks and stage tiara on sprung studio oak.",
  },
  detail: {
    jpg: "/media/concepts/idanceirish/feis-pumps-and-tiara.jpg",
    webp1265: "/media/concepts/idanceirish/feis-pumps-and-tiara-1265.webp",
    webp640: "/media/concepts/idanceirish/feis-pumps-and-tiara-640.webp",
    alt: "Flat-lay Irish dancing feis kit on warm ivory linen showing black leather pumps, coiled white laces, crystal tiara and emerald-gold Celtic embroidery",
    caption: "AI visualisation · Feis-day kit essentials prepared at An Teach Banc Sean in Crossgar.",
  },
} as const;

export const idMapMarkers = [
  { name: "Crossgar Square", lon: -5.759, lat: 54.3965, note: "An Teach Banc Sean, 12–15 The Square", side: "r" as const },
  { name: "Downpatrick", lon: -5.7158, lat: 54.3282, note: "10 min south", side: "r" as const },
  { name: "Saintfield", lon: -5.8342, lat: 54.4602, note: "10 min northwest", side: "l" as const },
  { name: "Killyleagh", lon: -5.6525, lat: 54.4008, note: "8 min east to the lough", side: "r" as const },
];
