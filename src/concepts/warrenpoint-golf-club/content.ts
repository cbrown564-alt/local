export interface GreenFeeOption {
  id: string;
  label: string;
  fee: number;
  note: string;
}

export const WG_CONTACT = {
  businessName: "Warrenpoint Golf Club",
  address: "Lower Dromore Road, Warrenpoint, Co. Down, BT34 3LN",
  town: "Warrenpoint",
  postcode: "BT34 3LN",
  phone: "028 4175 3695",
  phoneHref: "tel:+442841753695",
  email: "office@warrenpointgolf.com",
  proShopEmail: "kevinmcgivernpga@hotmail.co.uk",
  lat: 54.111951,
  lon: -6.266953,
  mapHref: "https://www.google.com/maps/search/?api=1&query=Lower+Dromore+Road+Warrenpoint+BT34+3LN",
} as const;

export const WG_MEDIA = {
  hero: {
    src: "/media/concepts/warrenpoint-golf-club/parkland-fairway-horizon-hero.jpg",
    srcset:
      "/media/concepts/warrenpoint-golf-club/parkland-fairway-horizon-hero-640.webp 640w, /media/concepts/warrenpoint-golf-club/parkland-fairway-horizon-hero-1265.webp 1265w",
    alt: "Tree-lined emerald parkland golf fairway curving toward an undulating green with the Mourne Mountains and Carlingford Lough in morning mist (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of the parkland fairways beneath the Mournes.",
  },
  clubhouse: {
    src: "/media/concepts/warrenpoint-golf-club/clubhouse-terrace-still.jpg",
    srcset:
      "/media/concepts/warrenpoint-golf-club/clubhouse-terrace-still-640.webp 640w, /media/concepts/warrenpoint-golf-club/clubhouse-terrace-still-1265.webp 1265w",
    alt: "Classic stitched leather golf bag with forged irons beside an oak terrace bench and morning coffee overlooking mature parkland trees (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of the clubhouse terrace before a morning round.",
  },
} as const;

export const WG_GREEN_FEES: GreenFeeOption[] = [
  { id: "wk-18-web", label: "Visitor Mon–Fri, 18 Holes (Website booking)", fee: 36, note: "Standard Mon–Fri walk-up 18 holes is £38." },
  { id: "wk-18", label: "Visitor Mon–Fri, 18 Holes (Standard)", fee: 38, note: "Save £2 per player with advance website booking." },
  { id: "wk-9", label: "Visitor Mon–Fri, 9 Holes", fee: 21, note: "Ideal for an afternoon loop across the Hall Estate." },
  { id: "we-18-web", label: "Visitor Weekend, 18 Holes (Website booking)", fee: 42, note: "Standard weekend walk-up 18 holes is £45." },
  { id: "we-18", label: "Visitor Weekend, 18 Holes (Standard)", fee: 45, note: "Weekend visitor rate for 18 holes." },
  { id: "we-9", label: "Visitor Weekend, 9 Holes", fee: 24, note: "Weekend 9-hole visitor rate." },
  { id: "guest-wk", label: "Member’s Guest Mon–Fri, 18 Holes", fee: 28, note: "9-hole Member’s Guest Mon–Fri rate is £16." },
  { id: "guest-we", label: "Member’s Guest Weekend, 18 Holes", fee: 35, note: "9-hole Member’s Guest weekend rate is £19." },
];

export const WG_RENTALS = [
  { id: "pull", name: "Pull Trolley", price: 4 },
  { id: "electric", name: "Electric Trolley", price: 15 },
  { id: "buggy", name: "Buggy", price: 25 },
  { id: "clubs", name: "Set of Clubs", price: 25 },
] as const;

export const WG_TEAM = [
  { role: "Club Office & General Enquiries", person: "Office (Ext 1) · Ann Gawley, Accounts Manager", detail: "office@warrenpointgolf.com · secretary@warrenpointgolf.com" },
  { role: "Professional Shop & Society Bookings", person: "Kevin McGivern, Head PGA Professional (Ext 2)", detail: "Equipment hire, society quotes, and tee times" },
  { role: "Bar & Restaurant", person: "Bar (Ext 3) · Justin & Lorraine Hand, Restaurant (Ext 4)", detail: "Clubhouse dining and post-round society meals" },
  { role: "Greens & Course", person: "Greg Campbell, Head Greenkeeper", detail: "6,173-yard 18-hole parkland course on the Hall Estate" },
];

export const WG_MAP_MARKERS = [
  { name: "Narrow Water", lon: -6.2835, lat: 54.1157, note: "2 min drive", side: "l" as const },
  { name: "Warrenpoint", lon: -6.2547, lat: 54.1000, note: "3 min drive", side: "r" as const },
  { name: "Newry", lon: -6.3428, lat: 54.1769, note: "6 miles north", side: "l" as const },
  { name: "Rostrevor", lon: -6.2033, lat: 54.1070, note: "8 min coast", side: "r" as const },
];
