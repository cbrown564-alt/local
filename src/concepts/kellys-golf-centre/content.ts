export const business = {
  name: "Kellys Golf Centre",
  shortName: "Kellys Golf Centre",
  town: "Warrenpoint",
  place: "Warrenpoint",
  county: "County Down",
  address: "45 Milltown Street, Warrenpoint, Newry, BT34 3PU",
  postcode: "BT34 3PU",
  lat: 54.1276,
  lon: -6.26376,
  phone: "028 4177 3247",
  phoneHref: "tel:+442841773247",
  email: "enquiries@kellysgolfcentre.com",
  emailHref: "mailto:enquiries@kellysgolfcentre.com",
  website: "https://kellysgolfnewry.com/",
  websiteLabel: "kellysgolfnewry.com",
} as const;

export interface ActivityLine {
  id: "driving-range" | "pitch-and-putt" | "footgolf" | "events-lessons";
  name: string;
  tag: string;
  summary: string;
  highlight: string;
}

export const activities: readonly ActivityLine[] = [
  {
    id: "driving-range",
    name: "16-Bay Power Tee Driving Range",
    tag: "Automatic tee delivery",
    summary:
      "Practise without breaking your grip on automatic Power Tee mats with adjustable tee height, target nets, grass tee box, practice green and bunker.",
    highlight: "Clubs available to hire and balls on sale at reception",
  },
  {
    id: "pitch-and-putt",
    name: "9-Hole Par 3 Pitch & Putt",
    tag: "53 to 128 yards · 2 island greens",
    summary:
      "A manicured 9-hole Par 3 layout featuring water and sand hazards, dual tee boxes, our signature 6th over water and a blind 8th green.",
    highlight: "Annual unlimited memberships from £120 to £400",
  },
  {
    id: "footgolf",
    name: "FootGolf",
    tag: "Group & family favourite",
    summary:
      "Combine football skills with a round on the fairways. No golf clubs or prior experience needed, making it ideal for friends, birthdays and teams.",
    highlight: "Pair with refreshments at the Coffee Dock & Pool Table",
  },
  {
    id: "events-lessons",
    name: "PGA Lessons, Club Repairs & Group Events",
    tag: "Coaching, regripping & functions",
    summary:
      "Improve your swing with our resident PGA pro, book shaft repairs and club regripping, or arrange tailored birthdays and corporate team days with catering.",
    highlight: "Junior Golf Camps, seasonal leagues & hassle-free parking",
  },
];

export interface MembershipTier {
  id: string;
  label: string;
  price: number;
  detail: string;
}

export const membershipTiers: readonly MembershipTier[] = [
  { id: "junior", label: "Junior Pitch & Putt (15 & under)", price: 120, detail: "Unlimited year-round Pitch & Putt play" },
  { id: "over65", label: "Over 65s Pitch & Putt", price: 120, detail: "Unlimited year-round Pitch & Putt play" },
  { id: "student", label: "Student Pitch & Putt", price: 150, detail: "Unlimited year-round Pitch & Putt play" },
  { id: "adult", label: "Adult Pitch & Putt (16+)", price: 180, detail: "Unlimited year-round Pitch & Putt play" },
  { id: "family", label: "Family Pitch & Putt (2 adults & 2 kids)", price: 400, detail: "Unlimited year-round Pitch & Putt for four" },
];

export const kgImages = {
  hero: {
    jpg: "/media/concepts/kellys-golf-centre/warrenpoint-par3-greens.jpg",
    webp1265: "/media/concepts/kellys-golf-centre/warrenpoint-par3-greens-1265.webp",
    webp640: "/media/concepts/kellys-golf-centre/warrenpoint-par3-greens-640.webp",
    alt: "Morning sunlight across manicured Par 3 golf greens, reflective water hazard and white-sand bunker with Mourne hills rising behind",
    caption: "AI visualisation · Morning light on Par 3 greens and water hazards near Warrenpoint.",
  },
  detail: {
    jpg: "/media/concepts/kellys-golf-centre/power-tee-driving-bays.jpg",
    webp1265: "/media/concepts/kellys-golf-centre/power-tee-driving-bays-1265.webp",
    webp640: "/media/concepts/kellys-golf-centre/power-tee-driving-bays-640.webp",
    alt: "Clean covered golf driving range bay with emerald turf mat, pyramid of white golf balls beside an automatic tee plate and forged iron club",
    caption: "AI visualisation · Covered Power Tee driving bay facing open parkland target greens.",
  },
} as const;

export const kgMapMarkers = [
  { name: "Warrenpoint Square", lon: -6.254, lat: 54.100, note: "2 miles south", side: "l" as const },
  { name: "Newry City", lon: -6.340, lat: 54.175, note: "6 miles north-west", side: "l" as const },
  { name: "Rostrevor", lon: -6.197, lat: 54.102, note: "10 min east along lough", side: "r" as const },
  { name: "Mayobridge", lon: -6.224, lat: 54.174, note: "8 min north-east", side: "r" as const },
];
