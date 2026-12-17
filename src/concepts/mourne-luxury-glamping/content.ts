export const business = {
  name: "Mourne Luxury Glamping",
  shortName: "Mourne Luxury Glamping",
  town: "Ballymartin",
  place: "Kilkeel",
  county: "County Down",
  address: "88 Brackenagh West Road, Ballymartin, Newry, Co. Down, BT34 4PP",
  postcode: "BT34 4PP",
  lat: 54.11019,
  lon: -5.97541,
  email: "mourneluxuryglamping@gmail.com",
  emailHref: "mailto:mourneluxuryglamping@gmail.com",
  website: "https://mourneluxuryglamping.com/",
  websiteLabel: "mourneluxuryglamping.com",
} as const;

export interface PodSpec {
  id: "spelga" | "silent-valley" | "ben-crom" | "granite";
  name: string;
  position: string;
  checkIn: string;
  checkOut: string;
  summary: string;
  highlights: readonly string[];
}

export const pods: readonly PodSpec[] = [
  {
    id: "spelga",
    name: "Spelga Pod",
    position: "Plot 1 · Western granite ditch",
    checkIn: "4:00pm",
    checkOut: "12:00 noon",
    summary:
      "Tucked behind a traditional Mourne dry-stone ditch facing Slieve Binnian, with a later midday check-out for an unhurried morning soak in your covered hot tub.",
    highlights: [
      "Check-in 4:00pm · Check-out 12:00 noon",
      "Covered private hot tub with unlimited use",
      "Floor-to-ceiling double-glazed mountain views",
    ],
  },
  {
    id: "silent-valley",
    name: "Silent Valley Pod",
    position: "Plot 2 · Central ridge aspect",
    checkIn: "3:00pm",
    checkOut: "11:00am",
    summary:
      "Named for the mountain park three minutes up the road, with early 3pm self check-in so you can settle beside the firepit before dusk drops across the Mournes.",
    highlights: [
      "Check-in 3:00pm · Check-out 11:00am",
      "Covered private hot tub & dedicated firepit",
      "Double bed, sofa bed & private en-suite shower",
    ],
  },
  {
    id: "ben-crom",
    name: "Ben Crom Pod",
    position: "Plot 3 · High-peak aspect",
    checkIn: "3:00pm",
    checkOut: "11:00am",
    summary:
      "Framed by granite field walls for complete privacy, fully heated year-round with kitchenette, crisp linen, towels, Smart TV and unlimited hot tub access.",
    highlights: [
      "Check-in 3:00pm · Check-out 11:00am",
      "Central heating, WiFi, Smart TV & kitchenette",
      "Designated on-site parking space",
    ],
  },
  {
    id: "granite",
    name: "Granite Pod",
    position: "Plot 4 · Eastern stone ditch",
    checkIn: "4:00pm",
    checkOut: "12:00 noon",
    summary:
      "Our easternmost adults-only pod pairing a 12 noon check-out with uninterrupted views of Slieve Binnian and a private covered hot tub ready rain or shine.",
    highlights: [
      "Check-in 4:00pm · Check-out 12:00 noon",
      "Covered private hot tub with extra towels provided",
      "Private picnic table & firepit terrace",
    ],
  },
];

export const includedAmenities = [
  "Covered private hot tub (unlimited use)",
  "Double-glazed floor-to-ceiling views of Slieve Binnian",
  "Self check-in & check-out with arrival key instructions",
  "Double bed, crisp fresh linen & cosy sofa bed",
  "Private en-suite shower room & extra hot tub towels",
  "Kitchenette with fridge, microwave, toaster & kettle",
  "Central heating, WiFi, Smart TV & hairdryer",
  "Private firepit, picnic area & designated parking",
] as const;

export const optionalExtras = [
  {
    id: "bbq-fuel",
    name: "BBQ Fuel Pack",
    note: "All the essentials to light and fuel the site BBQ — just bring your own food to cook.",
  },
  {
    id: "smores",
    name: "S'mores Pack",
    note: "Sweet fireside treats ready for toasting around your private firepit after dark.",
  },
  {
    id: "campfire-fuel",
    name: "Campfire Fuel Pack",
    note: "Seasoned fuel for a warm evening under the Mourne sky.",
  },
  {
    id: "special-occasion",
    name: "Special Occasion Package",
    note: "Tell us what you are celebrating — optional extras can be added up to 24 hours before arrival.",
  },
] as const;

export const houseRules = [
  { label: "Adults only (18+)", detail: "Quiet countryside retreat for up to 2 adults per pod; no children and not suitable for hen or stag parties." },
  { label: "No pets & residents only", detail: "To keep the site calm and private, pets and outside visitors are not permitted." },
  { label: "Quiet hours 9pm – 9am", detail: "Respectful sound levels overnight across all four granite-walled plots." },
  { label: "Open all year round", detail: "Open 7 days a week; bookings may be rescheduled once with at least 10 days' written notice." },
] as const;

export const mlgImages = {
  hero: {
    jpg: "/media/concepts/mourne-luxury-glamping/slieve-binnian-pods.jpg",
    webp1265: "/media/concepts/mourne-luxury-glamping/slieve-binnian-pods-1265.webp",
    webp640: "/media/concepts/mourne-luxury-glamping/slieve-binnian-pods-640.webp",
    alt: "Cedar-clad glamping pod with glowing windows and covered steaming hot tub beside dry-stone granite walls facing Slieve Binnian at twilight",
    caption: "AI visualisation · Cedar-clad glamping pod and covered private hot tub tucked between granite ditches facing Slieve Binnian.",
  },
  detail: {
    jpg: "/media/concepts/mourne-luxury-glamping/hot-tub-granite-terrace.jpg",
    webp1265: "/media/concepts/mourne-luxury-glamping/hot-tub-granite-terrace-1265.webp",
    webp640: "/media/concepts/mourne-luxury-glamping/hot-tub-granite-terrace-640.webp",
    alt: "Warm timber glamping pod interior looking through glass doors to a private steaming hot tub and firepit facing green Mourne foothills",
    caption: "AI visualisation · Floor-to-ceiling views from the pod interior out to the covered hot tub and firepit terrace.",
  },
} as const;

export const mlgMapMarkers = [
  { name: "Silent Valley", lon: -5.9982, lat: 54.1394, note: "3 min drive north", side: "l" as const },
  { name: "Slieve Binnian", lon: -5.9675, lat: 54.1422, note: "Views from every pod", side: "r" as const },
  { name: "Annalong Harbour", lon: -5.9016, lat: 54.1095, note: "8 min coast drive", side: "r" as const },
  { name: "Kilkeel", lon: -6.0005, lat: 54.0605, note: "10 min south", side: "l" as const },
];
