export const business = {
  name: "Mourne Yoga",
  teacher: "Lorna Nelson",
  town: "Seaforde",
  county: "County Down",
  address: "Bucks Head Farm, 40 Bucks Head Road, Seaforde, Downpatrick, County Down, BT30 8JS",
  shortAddress: "Bucks Head Farm, 40 Bucks Head Road, BT30 8JS",
  postcode: "BT30 8JS",
  lat: 54.32319,
  lon: -5.78998,
  phone: "07966 028249",
  phoneHref: "tel:+447966028249",
  email: "mourneyogainfo@gmail.com",
  website: "https://www.mourneyoga.com/",
  mapHref: "https://www.google.com/maps/search/?api=1&query=Bucks+Head+Farm+40+Bucks+Head+Road+Seaforde+BT30+8JS",
  arrivalTip: "stone walls, goats in the field and a big Mourne Yoga sign at the entrance",
} as const;

export const classOfferings = [
  {
    id: "beginners-improvers",
    name: "Beginners & Improvers Yoga",
    focus: "Breath, alignment & steady progression",
    detail:
      "Unhurried rural studio sessions suited to first-time students and returning practitioners building comfort, balance, and ease of movement.",
  },
  {
    id: "back-health",
    name: "Yoga for Back Health",
    focus: "Spine mobility & supportive pacing",
    detail:
      "Mindful sequences focused on gentle spinal mobility, core stability, and releasing everyday tension with props and clear adaptations.",
  },
  {
    id: "pilates",
    name: "Pilates",
    focus: "Core control & posture",
    detail:
      "Controlled mat-based Pilates strengthening deep postural muscles and improving joint stability in a calm countryside setting.",
  },
  {
    id: "strength-mobility",
    name: "Strength & Mobility",
    focus: "Functional resilience & range of motion",
    detail:
      "Practical strength and joint-mobility classes designed to keep you moving confidently for hill walking, sport, and daily life.",
  },
] as const;

export const experienceLevels = [
  "Complete beginner",
  "Returning after a break",
  "Improver / regular practice",
  "Looking for back-care support",
] as const;

export const drivingApproaches = [
  {
    id: "downpatrick",
    origin: "From Downpatrick",
    heading: "Heading west from Downpatrick towards Seaforde",
    summary:
      "Bucks Head Farm sits in the countryside between Downpatrick and Seaforde on Bucks Head Road (BT30 8JS). Allow a few unhurried minutes along the country lane and watch for the entrance landmarks rather than relying solely on sat-nav.",
    cue: "Look out for stone walls, goats in the field and a big Mourne Yoga sign at the entrance.",
  },
  {
    id: "clough",
    origin: "From Clough",
    heading: "Approaching north-east from Clough via Seaforde",
    summary:
      "Travel from Clough towards the Seaforde and Downpatrick country roads to reach 40 Bucks Head Road (BT30 8JS). Check the directions page on mourneyoga.com or message Lorna before your first visit if you prefer exact lane cues.",
    cue: "Look out for stone walls, goats in the field and a big Mourne Yoga sign at the entrance.",
  },
  {
    id: "seaforde",
    origin: "From Seaforde",
    heading: "Heading east from Seaforde towards Bucks Head Road",
    summary:
      "From Seaforde village, take the local rural route towards Downpatrick and Bucks Head Road (40 Bucks Head Road, BT30 8JS). The farm studio lies just outside the village in open County Down farmland.",
    cue: "Look out for stone walls, goats in the field and a big Mourne Yoga sign at the entrance.",
  },
  {
    id: "loughinisland",
    origin: "From Loughinisland",
    heading: "Approaching south-east from Loughinisland",
    summary:
      "Follow the rural roads south-east from Loughinisland towards Seaforde and Bucks Head Road (BT30 8JS). Give yourself a couple of extra minutes on narrow lanes so you arrive settled before class.",
    cue: "Look out for stone walls, goats in the field and a big Mourne Yoga sign at the entrance.",
  },
] as const;

export const myImages = {
  hero: {
    jpg: "/media/concepts/mourne-yoga/bucks-head-barn.jpg",
    webp1265: "/media/concepts/mourne-yoga/bucks-head-barn-1265.webp",
    webp640: "/media/concepts/mourne-yoga/bucks-head-barn-640.webp",
    alt: "Serene limewashed stone farm barn yoga studio with timber rafters, warm daylight across wooden floors and County Down fields visible outside (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a calm limewashed farm barn studio in rural County Down.",
  },
  detail: {
    jpg: "/media/concepts/mourne-yoga/cork-props-linen.jpg",
    webp1265: "/media/concepts/mourne-yoga/cork-props-linen-1265.webp",
    webp640: "/media/concepts/mourne-yoga/cork-props-linen-640.webp",
    alt: "Natural cork yoga blocks, folded linen blankets and a woven cotton mat strap resting beside limewashed stone wall in morning light (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of cork blocks, linen bolsters, and mat props.",
  },
} as const;

export const myMapMarkers = [
  { name: "Loughinisland", lat: 54.349, lon: -5.822, note: "Approach from NW", side: "l" as const },
  { name: "Seaforde", lat: 54.316, lon: -5.84, note: "Approach from W", side: "l" as const },
  { name: "Clough", lat: 54.29, lon: -5.828, note: "Approach from SW", side: "l" as const },
  { name: "Downpatrick", lat: 54.329, lon: -5.735, note: "Approach from E", side: "r" as const },
];
