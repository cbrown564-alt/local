export const business = {
  name: "Lily Bain Bathrooms & Tiles",
  shortName: "Lily Bain",
  town: "Newry",
  county: "County Down",
  address: "Units 2–3, Mountview Business Park, off Rathfriland Road, Newry, County Down, BT34 1GY",
  postcode: "BT34 1GY",
  lat: 54.18808,
  lon: -6.31113,
  phone: "028 3005 0103",
  phoneHref: "tel:+442830050103",
  email: "info@lilybain.com",
  website: "https://www.lilybain.com/",
} as const;

export interface ShowroomCollection {
  id: string;
  family: string;
  title: string;
  summary: string;
  highlights: string;
}

export const showroomCollections: readonly ShowroomCollection[] = [
  {
    id: "stone-baths",
    family: "Bathing",
    title: "Victoria + Albert Quarrycast Stone Baths",
    summary:
      "Sculpted freestanding stone baths alongside whirlpool and practical shower baths, selected for warmth, tactile finish and lasting weight.",
    highlights: "Quarrycast Stone · Freestanding · Whirlpool & Shower Baths",
  },
  {
    id: "suites",
    family: "Sanitaryware",
    title: "Modern & Traditional Suites",
    summary:
      "Clean architectural proportions across wall-hung, rimless, back-to-wall and cloakroom toilets paired with sit-on and undercounter basins.",
    highlights: "Wall-Hung & Rimless · Cloakroom · Sit-On & Undercounter Basins",
  },
  {
    id: "wetrooms",
    family: "Showering",
    title: "Wetrooms & Showers",
    summary:
      "Frameless glass panels, slate-effect trays, concealed thermostatic valves and Neptune leak-free shower pods supported by full tanking and sealing systems.",
    highlights: "Frameless Glass · Concealed Valves · Neptune Leak-Free Pods",
  },
  {
    id: "brassware",
    family: "Fittings & Hardware",
    title: "Luxury Swedish Accessories & Brassware",
    summary:
      "Bond Modern, Denver Modern and Stockholm Classic ranges in brushed brass and chrome, complemented by LED mirrors, bathroom heating and kitchen sinks and taps.",
    highlights: "Bond Modern · Denver Modern · Stockholm Classic · Kitchen Taps",
  },
  {
    id: "tiles-panels",
    family: "Surfaces",
    title: "Tiles & Wall Panels",
    summary:
      "A dedicated Newry showroom library of wall and floor tiles, architectural wall panels, recessed wall-mounted niches and coordinated bathroom radiators.",
    highlights: "Tiles & Panels · Bathroom Heating · Wall-Mounted Niches",
  },
] as const;

export const showroomHours = [
  { days: "Monday to Thursday", hours: "9:00am–5:00pm" },
  { days: "Friday", hours: "9:00am–4:00pm" },
  { days: "Saturday", hours: "10:00am–1:00pm" },
  { days: "Sunday", hours: "Closed" },
] as const;

export interface ProjectRoom {
  id: string;
  label: string;
  guidance: string;
}

export const projectRooms: readonly ProjectRoom[] = [
  {
    id: "main-bathroom",
    label: "Main Family Bathroom",
    guidance:
      "Bring rough room measurements or architect plans for a full 3D CAD layout pairing bathing, showering and storage.",
  },
  {
    id: "ensuite-wetroom",
    label: "En-Suite / Wetroom",
    guidance:
      "Ideal for frameless glass screens, slate-effect trays, concealed valves, Neptune leak-free pods and tanking systems.",
  },
  {
    id: "cloakroom",
    label: "Downstairs Cloakroom",
    guidance:
      "Compact cloakroom suites, sit-on basins, wall-mounted niches and statement Swedish brassware proportioned for smaller rooms.",
  },
  {
    id: "full-house",
    label: "Full House / Self-Build",
    guidance:
      "Book a private consultation room session to coordinate bathrooms, tiles, heating and kitchen sinks across every floor.",
  },
] as const;

export const productFamilies = [
  "Victoria + Albert Quarrycast Bath",
  "Walk-In Wetroom & Glass",
  "Wall-Hung Suite & Vanity",
  "Swedish Brass & Chrome Brassware",
  "Tiles & Wall Panels",
  "Kitchen Sink & Tap",
] as const;

export const showroomPreferences = [
  "Book 3D CAD Design Appointment",
  "Private Consultation Room",
  "Local Fitter Recommendations",
  "Delivery Quote NI / GB / ROI",
] as const;

export interface ExperiencePillar {
  label: string;
  title: string;
  detail: string;
}

export const experiencePillars: readonly ExperiencePillar[] = [
  {
    label: "Over 40 Years Experience",
    title: "Advisory depth without showroom pressure.",
    detail:
      "Over 40 years of combined bathroom and tiling experience across the showroom team helps you weigh finishes, plumbing layouts and practical daily care.",
  },
  {
    label: "In-House 3D CAD Design",
    title: "See the finished room before work starts.",
    detail:
      "Book an in-house 3D CAD bathroom design appointment to review tile runs, lighting, brassware placement and clearances in a full 3D visual first.",
  },
  {
    label: "Supply, Fitters & Sourcing",
    title: "Supply-only with trusted local introductions.",
    detail:
      "We supply bathrooms and tiles directly, introduce trusted recommended local fitters when needed, and offer bespoke product sourcing for specific pieces.",
  },
  {
    label: "Mountview Showroom & Delivery",
    title: "Relaxed visits in Newry, delivery across Ireland & GB.",
    detail:
      "Enjoy ample free parking, tea and coffee in our consultation area, a private consultation room, a children's play station, free Wi-Fi, ex-display stock and delivery across NI, GB and ROI.",
  },
] as const;

export const lilyBainImages = {
  hero: {
    jpg: "/media/concepts/lily-bain-bathrooms/quarrycast-stone-showroom.jpg",
    webp1265: "/media/concepts/lily-bain-bathrooms/quarrycast-stone-showroom-1265.webp",
    webp640: "/media/concepts/lily-bain-bathrooms/quarrycast-stone-showroom-640.webp",
    alt: "Sculpted white Quarrycast freestanding stone bath with brushed brass floor-mounted tap against honed travertine tiles in a sunlit Newry showroom (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration of a Quarrycast freestanding stone bath and brushed brass display in Newry.",
  },
  detail: {
    jpg: "/media/concepts/lily-bain-bathrooms/tile-brass-material-flatlay.jpg",
    webp1265: "/media/concepts/lily-bain-bathrooms/tile-brass-material-flatlay-1265.webp",
    webp640: "/media/concepts/lily-bain-bathrooms/tile-brass-material-flatlay-640.webp",
    alt: "Honed travertine, sage ceramic tile samples, brushed brass thermostatic fittings and architectural bathroom drawings on a consultation table (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration of showroom stone tiles, ceramic finishes and brushed brass hardware samples.",
  },
} as const;

export const lilyBainMapMarkers = [
  { name: "Newry Centre", lat: 54.175, lon: -6.34, note: "5 min west", side: "l" as const },
  { name: "Warrenpoint", lat: 54.099, lon: -6.248, note: "12 min south-east", side: "r" as const },
  { name: "Rathfriland", lat: 54.238, lon: -6.159, note: "14 min north-east", side: "r" as const },
  { name: "Hilltown", lat: 54.197, lon: -6.122, note: "15 min east", side: "r" as const },
];
