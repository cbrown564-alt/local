export const business = {
  name: "Killeavy Castle Estate",
  shortName: "Killeavy Castle",
  town: "Killeavy",
  region: "Ring of Gullion, County Armagh",
  address: "12 Ballintemple Road, Killeavy, Newry BT35 8LQ",
  postcode: "BT35 8LQ",
  lat: 54.128834,
  lon: -6.405356,
  phone: "028 3044 4888",
  phoneHref: "tel:+442830444888",
  email: "info@killeavycastle.com",
  website: "https://www.killeavycastle.com/",
  afternoonTeaUrl: "https://www.killeavycastle.com/afternoon-tea.html",
  diningUrl: "https://www.killeavycastle.com/dining.html",
  spaUrl: "https://www.killeavycastle.com/spa.html",
  castleUrl: "https://www.killeavycastle.com/accommodation_castle-hotel.html",
  experiencesUrl: "https://www.killeavycastle.com/estate-experiences.html",
  motto: "Get closer to what’s important",
} as const;

export const estatePillars = [
  {
    index: "I",
    title: "The 19th-Century Castle",
    subtitle: "Exclusive private hire · 4 guestrooms · up to 8 guests",
    body: "Sympathetically restored with 52 castle windows, period furnishings, the Foxall Suite with its turret spiral staircase, Drawing Room, Circular Library, and private Castle Dining Room for up to 16 guests — linked to the hotel via the rustic servants’ tunnel and woodland path.",
    href: "https://www.killeavycastle.com/accommodation_castle-hotel.html",
    linkLabel: "Explore the Castle →",
  },
  {
    index: "II",
    title: "4-Star Hotel & Residences",
    subtitle: "45 estate-view guestrooms · 3 self-catering residences",
    body: "Every hotel stay includes 70 minutes complimentary spa access. For longer gatherings or family stays, choose the three-bedroom Gatelodge, five-bedroom Woodside Residence, or one-bedroom Woodside Cottage set within the estate grounds.",
    href: "https://www.killeavycastle.com/",
    linkLabel: "View stays & offers →",
  },
  {
    index: "III",
    title: "Farm-to-Fork Dining & Afternoon Tea",
    subtitle: "2 AA Rosette Gullion Restaurant · Calliagh Berra Bistro · Garden Lounge",
    body: "Supplied by our working farm’s long-horned cattle, sheep, bees, and walled garden. Dine in the 2 AA Rosette restaurant, unwind in Calliagh Berra Bistro and Bar, join Slow Roast Sunday, or take daily Afternoon Tea between 12.30pm and 3.45pm.",
    href: "https://www.killeavycastle.com/dining.html",
    linkLabel: "Explore dining →",
  },
  {
    index: "IV",
    title: "The Spa & 365-Acre Estate",
    subtitle: "Hydrotherapy & thermal suite · Ring of Gullion AONB",
    body: "Overlooking the Mourne Mountains and walled garden, the Spa offers thermal facilities and day treatments. Beyond the courtyard, pick up a walking map at reception to explore 365 acres of mixed farmland and woodland trails on Slieve Gullion.",
    href: "https://www.killeavycastle.com/spa.html",
    linkLabel: "Explore the Spa →",
  },
] as const;

export const estateEnquiryModes = [
  {
    id: "hotel",
    label: "4-Star Hotel stay (45 guestrooms, 70 min spa access included)",
    question: "Could you confirm room availability and current stay rates for these dates?",
  },
  {
    id: "castle",
    label: "Exclusive 19th-Century Castle hire (4 guestrooms, up to 8 guests)",
    question: "Could you share exclusive Castle hire availability, rates, and private dining options?",
  },
  {
    id: "spa",
    label: "Day Spa experience & treatments",
    question: "Could you advise on Day Spa packages and treatment availability?",
  },
  {
    id: "events",
    label: "Weddings, Castle Pavilion or Garden Lounge gathering",
    question: "Could you share event spaces, capacities, and available dates?",
  },
] as const;

export const killeavyImages = {
  hero: {
    jpg: "/media/concepts/killeavy-castle-estate/castle-twilight-hero.jpg",
    webp1265: "/media/concepts/killeavy-castle-estate/castle-twilight-hero-1265.webp",
    webp640: "/media/concepts/killeavy-castle-estate/castle-twilight-hero-640.webp",
    alt: "Restored 19th-century grey-granite Irish castle with glowing dusk windows beneath wooded Slieve Gullion slopes (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of the 19th-century castle at dusk on Slieve Gullion.",
  },
  dining: {
    jpg: "/media/concepts/killeavy-castle-estate/walled-garden-dining.jpg",
    webp1265: "/media/concepts/killeavy-castle-estate/walled-garden-dining-1265.webp",
    webp640: "/media/concepts/killeavy-castle-estate/walled-garden-dining-640.webp",
    alt: "Linen-laid afternoon tea table beside tall Georgian sash windows looking out over a stone walled garden (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of walled-garden afternoon tea service.",
  },
  spa: {
    jpg: "/media/concepts/killeavy-castle-estate/thermal-spa-terrace.jpg",
    webp1265: "/media/concepts/killeavy-castle-estate/thermal-spa-terrace-1265.webp",
    webp640: "/media/concepts/killeavy-castle-estate/thermal-spa-terrace-640.webp",
    alt: "Steaming hydrotherapy thermal pool and stone relaxation terrace framed by timber windows overlooking misty green hills (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of the thermal spa and hillside views.",
  },
} as const;

export const killeavyMapMarkers = [
  { name: "Newry City", lat: 54.175, lon: -6.34, note: "10 min drive", side: "r" as const },
  { name: "Slieve Gullion", lat: 54.121, lon: -6.433, note: "Forest Park & slopes", side: "l" as const },
  { name: "Bessbrook", lat: 54.198, lon: -6.395, note: "12 min north", side: "l" as const },
  { name: "Forkhill", lat: 54.092, lon: -6.447, note: "South Armagh", side: "l" as const },
  { name: "Meigh", lat: 54.124, lon: -6.37, note: "5 min east", side: "r" as const },
];
