export const business = {
  name: "Mullan Gallagher Dental Care",
  shortName: "Mullan Gallagher Dental",
  town: "Downpatrick",
  county: "County Down",
  address: "35 St Patrick's Avenue, Downpatrick, County Down, BT30 6DW",
  postcode: "BT30 6DW",
  lat: 54.32648,
  lon: -5.71677,
  phone: "028 4461 2231",
  phoneHref: "tel:+442844612231",
  email: "reception@mullangallagher.com",
  emailHref: "mailto:reception@mullangallagher.com",
  website: "https://www.mullangallagher.com/",
  websiteLabel: "mullangallagher.com",
} as const;

export const clinicHighlights = [
  "Caring for Downpatrick families for over 30 years",
  "NHS, Private & Dental Membership Plan",
  "Wednesday private evening clinic until 8:00pm",
  "Ground-floor wheelchair access & on-site parking",
  "Virtual consultations available",
] as const;

export const treatmentGroups = [
  {
    id: "routine",
    title: "General & Preventive Dentistry",
    items: "NHS & private check-ups, Hygienist visits, Dental fillings, Root fillings, Crowns, Bridges & Dentures.",
    note: "Generations of Downpatrick families cared for with unhurried routine exams and dedicated children's visits.",
  },
  {
    id: "implants",
    title: "Dental Implants & Restorative Care",
    items: "Single and multiple dental implants, Advanced restorative dentistry, Self-referrals & Dentist referrals.",
    note: "Modern surgical and restorative care delivered in-house on St Patrick's Avenue.",
  },
  {
    id: "cosmetic",
    title: "Cosmetic Dentistry & Adult Orthodontics",
    items: "Adult orthodontics, Professional tooth whitening, Smile makeovers & Virtual consultations.",
    note: "Start with a relaxed virtual or in-clinic consultation, including Wednesday evening private appointments.",
  },
  {
    id: "aesthetics",
    title: "Facial Aesthetics",
    items: "Line relaxing injections and clinician-led facial rejuvenation in a medical setting.",
    note: "Subtle, clinically delivered treatments discussed privately before any procedure.",
  },
] as const;

export const openingHours = [
  { day: "Monday", hours: "8:30am – 5:30pm" },
  { day: "Tuesday", hours: "8:30am – 5:30pm" },
  { day: "Wednesday", hours: "8:30am – 8:00pm (5:40pm – 8:00pm private consultations only)" },
  { day: "Thursday", hours: "8:30am – 5:30pm" },
  { day: "Friday", hours: "8:30am – 5:30pm" },
  { day: "Saturday & Sunday", hours: "Closed (urgent advice message 8:00am – 12:00noon on practice line)" },
] as const;

export const mgdImages = {
  hero: {
    jpg: "/media/concepts/mullan-gallagher-dental/downpatrick-dental-sanctuary.jpg",
    webp1265: "/media/concepts/mullan-gallagher-dental/downpatrick-dental-sanctuary-1265.webp",
    webp640: "/media/concepts/mullan-gallagher-dental/downpatrick-dental-sanctuary-640.webp",
    alt: "Serene Georgian townhouse dental reception lounge with pale mineral walls, ash timber slats, indoor olive tree and sunlit linen armchair",
    caption: "A calm, wheelchair-accessible family practice in the heart of Downpatrick.",
  },
  detail: {
    jpg: "/media/concepts/mullan-gallagher-dental/clinical-dental-suite.jpg",
    webp1265: "/media/concepts/mullan-gallagher-dental/clinical-dental-suite-1265.webp",
    webp640: "/media/concepts/mullan-gallagher-dental/clinical-dental-suite-640.webp",
    alt: "Bright modern dental treatment room with ergonomic cream and graphite chair, frosted sash windows and clean stone cabinetry",
    caption: "Modern diagnostic equipment and gentle clinical care across NHS and private dentistry.",
  },
} as const;

export const mgdMapMarkers = [
  { name: "Down Cathedral", lon: -5.7204, lat: 54.3274, note: "2 min walk", side: "l" as const },
  { name: "Saint Patrick Centre", lon: -5.7145, lat: 54.3282, note: "2 min walk", side: "t" as const },
  { name: "Crossgar", lon: -5.7582, lat: 54.3976, note: "10 min north", side: "t" as const },
  { name: "Strangford", lon: -5.5562, lat: 54.3712, note: "14 min east", side: "r" as const },
];
