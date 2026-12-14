export const business = {
  name: "Seaview Guesthouse",
  shortName: "Seaview Guesthouse",
  town: "Rostrevor",
  county: "County Down",
  address: "49 Killowen Old Road, Rostrevor, County Down, BT34 3AD",
  postcode: "BT34 3AD",
  lat: 54.07849,
  lon: -6.17774,
  phone: "028 4173 9143",
  phoneHref: "tel:+442841739143",
  email: "bookings@seaviewguesthouseireland.com",
  emailHref: "mailto:bookings@seaviewguesthouseireland.com",
  website: "https://www.seaviewguesthouseireland.com/",
  websiteLabel: "seaviewguesthouseireland.com",
} as const;

export interface GuestRoom {
  id: "sauna-suite" | "seaview" | "mountain-view";
  name: string;
  capacity: string;
  aspect: string;
  summary: string;
  highlights: readonly string[];
}

export const guestRooms: readonly GuestRoom[] = [
  {
    id: "sauna-suite",
    name: "Sauna Suite",
    capacity: "Sleeps up to 2",
    aspect: "Executive suite · Private sauna",
    summary:
      "Our signature Executive bedroom pairs generous space and quiet lough-side calm with exclusive access to your own private sauna.",
    highlights: [
      "Exclusive private sauna access",
      "Hotel-style en-suite bathroom",
      "Cooked Irish or continental breakfast",
    ],
  },
  {
    id: "seaview",
    name: "Seaview Room",
    capacity: "Sleeps up to 3",
    aspect: "Carlingford Lough outlook",
    summary:
      "Bright, spacious accommodation looking directly across the waters of Carlingford Lough toward the Cooley Peninsula, suited to couples or small families.",
    highlights: [
      "Direct views over Carlingford Lough",
      "Flexible bedding for up to three guests",
      "Complimentary high-speed Wi-Fi",
    ],
  },
  {
    id: "mountain-view",
    name: "Mountain View Room",
    capacity: "Sleeps up to 3",
    aspect: "Slieve Bann & Mourne foothills",
    summary:
      "Peaceful rooms facing the wooded slopes of Slieve Bann and the Mourne foothills, ideal after a day on the Rostrevor trails or coastal road.",
    highlights: [
      "Views toward Slieve Bann mountain",
      "Plush bedding and roomy en-suite shower",
      "Tailored accessible ground-floor room available",
    ],
  },
] as const;

export const houseHighlights = [
  "Established 2012 · Hosts Martina & Brendan",
  "Licensed bar with locally brewed ales",
  "Cooked Irish & continental breakfast",
  "Wheelchair lift & ground-floor en-suite",
  "Free private on-site parking",
] as const;

export const houseFacilities = [
  {
    title: "Breakfast Dining Room",
    body: "Start the morning in our bright dining room with a freshly cooked traditional Irish breakfast or a lighter continental spread.",
  },
  {
    title: "Licensed Guest Bar & Lounge",
    body: "Settle in after a coastal walk with beers, wines, spirits and locally brewed ales in the bar, or unwind in the quiet guest lounge.",
  },
  {
    title: "Sunlit Patio & Gardens",
    body: "Step outside to our sheltered patio area for morning coffee or evening light between the Mourne slopes and the lough.",
  },
  {
    title: "Step-Free Access & Parking",
    body: "Free private car parking sits inside the guesthouse grounds alongside a dedicated disabled bay, wheelchair-accessible lift and ground-floor en-suite bedroom.",
  },
] as const;

export const localFestivals = [
  {
    id: "none",
    label: "Standard coastal & Mourne break",
    timing: "Year-round",
    note: "Direct access to Kilbroney Park, Rostrevor Mountain Bike Trails and Carlingford Lough shore walks.",
  },
  {
    id: "blues",
    label: "Blues on the Bay Festival (May)",
    timing: "May · Warrenpoint",
    note: "Short coastal drive to live blues sessions and gigs across Warrenpoint.",
  },
  {
    id: "vintage",
    label: "Kilbroney Vintage Show (June)",
    timing: "June · Kilbroney Park",
    note: "Over 1,000 classic cars, tractors and steam engines minutes from our front door.",
  },
  {
    id: "fiddlers",
    label: "Fiddler's Green Festival (Late July)",
    timing: "Late July · Rostrevor",
    note: "Week-long traditional music, poetry and storytelling just two and a half miles away in Rostrevor village.",
  },
] as const;

export const svImages = {
  hero: {
    jpg: "/media/concepts/seaview-guesthouse/carlingford-lough-dawn.jpg",
    webp1265: "/media/concepts/seaview-guesthouse/carlingford-lough-dawn-1265.webp",
    webp640: "/media/concepts/seaview-guesthouse/carlingford-lough-dawn-640.webp",
    alt: "Morning sunlight from a limestone terrace looking across calm Carlingford Lough and wooded Mourne foothills near Rostrevor",
    caption: "Morning light over Carlingford Lough and the Mourne foothills near Rostrevor.",
  },
  detail: {
    jpg: "/media/concepts/seaview-guesthouse/sauna-suite-breakfast.jpg",
    webp1265: "/media/concepts/seaview-guesthouse/sauna-suite-breakfast-1265.webp",
    webp640: "/media/concepts/seaview-guesthouse/sauna-suite-breakfast-640.webp",
    alt: "Sunlit coastal guesthouse suite with crisp white bedding, oak headboard, private cedar sauna alcove and window breakfast table",
    caption: "Calm bedroom suites, private Executive sauna access and cooked morning breakfasts.",
  },
} as const;

export const svMapMarkers = [
  { name: "Rostrevor Village", lon: -6.2016, lat: 54.0998, note: "2.5 miles · 5 min", side: "l" as const },
  { name: "Kilbroney Park", lon: -6.1912, lat: 54.1045, note: "MTB trails · 6 min", side: "t" as const },
  { name: "Warrenpoint", lon: -6.2504, lat: 54.0991, note: "Seafront · 10 min", side: "l" as const },
  { name: "Kilkeel", lon: -6.0005, lat: 54.0604, note: "Mourne coast · 14 min", side: "r" as const },
];
