export const business = {
  name: "The Oliver Restaurant",
  shortName: "The Oliver",
  town: "Newry",
  address: "62–64 Mill Street, Newry, BT34 1AJ",
  phone: "028 3044 7145",
  phoneHref: "tel:+442830447145",
  website: "https://theoliverrestaurant.com/",
  websiteLabel: "theoliverrestaurant.com",
  chef: "Colleen Lennon",
  lat: 54.173567,
  lon: -6.340033,
};

export const olrImages = {
  hero: {
    jpg: "/media/concepts/the-oliver-restaurant/newry-rooftop-terrace-bistro-dining.jpg",
    webp1265:
      "/media/concepts/the-oliver-restaurant/newry-rooftop-terrace-bistro-dining-1265.webp",
    webp640:
      "/media/concepts/the-oliver-restaurant/newry-rooftop-terrace-bistro-dining-640.webp",
    alt: "Heated first-floor rooftop dining terrace at dusk overlooking slate rooftops under warm festoon lights, with glowing patio heaters, rosemary planters and candlelit tables set for evening dining",
    caption:
      "AI visualisation · Dusk service on the 1st-floor heated rooftop terrace looking out across Newry",
  },
  detail: {
    jpg: "/media/concepts/the-oliver-restaurant/seasonal-seafood-cocktail-service.jpg",
    webp1265:
      "/media/concepts/the-oliver-restaurant/seasonal-seafood-cocktail-service-1265.webp",
    webp640:
      "/media/concepts/the-oliver-restaurant/seasonal-seafood-cocktail-service-640.webp",
    alt: "Pan-seared crisp-skinned fish fillet with herb butter, greens, asparagus and roasted cherry tomatoes on a matte black stoneware plate beside a flickering candle and a coupe cocktail garnished with an orange twist",
    caption:
      "AI visualisation · Changing seasonal seafood special paired with a house cocktail by candlelight",
  },
};

export interface MenuOffering {
  id: string;
  title: string;
  tag: string;
  description: string;
}

export const menuOfferings: MenuOffering[] = [
  {
    id: "a-la-carte",
    title: "A La Carte",
    tag: "Wednesday to Saturday",
    description:
      "Hearty, honest cooking served across our Mill Street dining room and bar, built around seasonal ingredients and unhurried evening tables.",
  },
  {
    id: "seafood-specials",
    title: "Changing Seafood Specials",
    tag: "Refreshed every few days",
    description:
      "Alongside our traditional main menu, our specials board shifts every few days with a strong focus on fresh fish and seasonal produce.",
  },
  {
    id: "bar-bites",
    title: "Bar Bites & Drinks",
    tag: "Bar & Rooftop",
    description:
      "Relaxed plates to share alongside curated wines, craft beers and Oliver Twist signature and classic cocktails.",
  },
  {
    id: "sunday-lunch",
    title: "Sunday Lunch",
    tag: "Sundays 12:00–19:30",
    description:
      "Family tables and generous Sunday dining in the heart of Newry, served through the afternoon and early evening.",
  },
  {
    id: "veg-vegan",
    title: "Vegetarian & Vegan Menu",
    tag: "Full dedicated menu",
    description:
      "A complete vegetarian and vegan menu prepared with the same kitchen care so every guest at the table has real choice.",
  },
  {
    id: "afternoon-tea",
    title: "Afternoon Tea",
    tag: "Book by phone",
    description:
      "Unhurried afternoon tea gatherings paired with hot drinks or Oliver Twist cocktails for catch-ups, birthdays and celebrations.",
  },
];

export interface VenueSpace {
  id: string;
  settingId: string;
  name: string;
  capacity: string;
  summary: string;
  details: string[];
}

export const venueSpaces: VenueSpace[] = [
  {
    id: "rooftop",
    settingId: "rooftop-terrace",
    name: "1st-Floor Heated Roof Top Terrace",
    capacity: "Capacity up to 40 guests",
    summary:
      "Elevated above Mill Street with open views across Newry, heated for evening comfort and ideal for cocktails, bar bites and sunset dining.",
    details: [
      "Heated first-floor outdoor terrace overlooking Newry rooftops",
      "Capacity for up to 40 guests across tables and drinks gatherings",
      "Oliver Twist signature and classic cocktails, wines and craft beers",
    ],
  },
  {
    id: "function-room",
    settingId: "function-room",
    name: "Newly Decorated Function Room",
    capacity: "Family gatherings & special events",
    summary:
      "A freshly decorated private space on Mill Street designed for family milestones, celebratory dinners and group occasions.",
    details: [
      "Private setting for family gatherings, celebrations and special events",
      "Dedicated menus prepared by Head Chef Colleen Lennon's kitchen",
      "Two-minute walk from Newry bus station and shopping centre",
    ],
  },
];

export const restaurantHours = [
  { days: "Monday – Tuesday", hours: "Closed" },
  { days: "Wednesday – Thursday", hours: "12:00 – 20:00" },
  { days: "Friday – Saturday", hours: "12:00 – 21:00" },
  { days: "Sunday", hours: "12:00 – 19:30" },
];

export const barHours = [
  { days: "Monday – Tuesday", hours: "Closed" },
  { days: "Friday – Saturday", hours: "12:00 – 01:00" },
  { days: "Sunday", hours: "12:00 – 22:00" },
];

export interface PlannerSetting {
  id: string;
  label: string;
  subtitle: string;
  maxCapacity: number | null;
  note: string;
}

export const plannerSettings: PlannerSetting[] = [
  {
    id: "main-dining",
    label: "Main Dining Room",
    subtitle: "A La Carte, Seafood Specials & Sunday Lunch",
    maxCapacity: null,
    note: "Enjoy our traditional main menu, changing fresh fish specials and full Vegetarian & Vegan menu on Mill Street.",
  },
  {
    id: "rooftop-terrace",
    label: "1st-Floor Heated Rooftop Terrace (up to 40)",
    subtitle: "Views across Newry · Cocktails & dining",
    maxCapacity: 40,
    note: "Our heated first-floor rooftop terrace accommodates up to 40 guests with views across Newry, Oliver Twist cocktails, wines and craft beers.",
  },
  {
    id: "function-room",
    label: "Newly Decorated Function Room",
    subtitle: "Family gatherings & special events",
    maxCapacity: null,
    note: "Call our team on 028 3044 7145 to discuss dates, room layout and group menus for our newly decorated Function Room.",
  },
  {
    id: "afternoon-tea",
    label: "Afternoon Tea & Cocktails",
    subtitle: "Oliver Twist signature & classic serves",
    maxCapacity: null,
    note: "Pair Afternoon Tea with Oliver Twist signature or classic cocktails. Ring 028 3044 7145 to reserve your table and note any dietary requirements.",
  },
];

export const serviceDays = [
  "Wednesday–Thursday (12:00–20:00)",
  "Friday–Saturday (12:00–21:00)",
  "Sunday Lunch (12:00–19:30)",
];

export const olrMapMarkers = [
  { name: "Newry Bus Station", lat: 54.1743, lon: -6.3422, note: "2-minute walk" },
  { name: "The Quays Shopping Centre", lat: 54.1704, lon: -6.3379, note: "2-minute walk" },
  { name: "Buttercrane Centre", lat: 54.1726, lon: -6.3375, note: "2-minute walk" },
  { name: "Newry Canal", lat: 54.1749, lon: -6.3388, note: "Across Mill Street" },
];
