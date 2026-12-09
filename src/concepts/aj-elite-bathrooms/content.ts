import type { MorphState } from "../_shell/StateMorphStage.astro";
import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const AJB_CONTACT = {
  businessName: "AJ Elite Bathrooms",
  established: "2005",
  address: "47A Rathfriland Road, Newry, Co. Down, BT34 1LD",
  shortAddress: "47A Rathfriland Road, Newry, BT34 1LD",
  phone: "028 3025 2333",
  phoneHref: "tel:+442830252333",
  email: "info@ajelitebathrooms.com",
  emailHref: "mailto:info@ajelitebathrooms.com",
  enquiryTo: "info@ajelitebathrooms.com (AJ Elite Bathrooms)",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=AJ+Elite+Bathrooms+47A+Rathfriland+Road+Newry+BT34+1LD",
  lat: 54.188,
  lon: -6.3153,
} as const;

export const AJB_HOURS = [
  { days: "Monday – Wednesday", hours: "09:00 – 17:00" },
  { days: "Thursday (Late Opening)", hours: "09:00 – 20:00", highlight: true },
  { days: "Friday", hours: "09:00 – 16:00" },
  { days: "Saturday", hours: "09:00 – 13:00" },
  { days: "Sunday", hours: "Closed" },
] as const;

export const AJB_FINISH_STATES: MorphState[] = [
  {
    id: "sage",
    label: "Heritage Sage",
    sublabel: "Fluted sage timber vanity · brushed brass fittings",
    src: "/media/concepts/aj-elite-bathrooms/suite-sage.webp",
    hex: "#4E6256",
  },
  {
    id: "travertine",
    label: "Honed Travertine",
    sublabel: "Honed warm stone vanity · tonal architectural porcelain",
    src: "/media/concepts/aj-elite-bathrooms/suite-travertine.webp",
    hex: "#D9CFC0",
  },
  {
    id: "slate",
    label: "Charcoal Slate",
    sublabel: "Deep matte slate joinery · crisp brass hardware",
    src: "/media/concepts/aj-elite-bathrooms/suite-slate.webp",
    hex: "#2B343D",
  },
  {
    id: "terracotta",
    label: "Clay Terracotta",
    sublabel: "Kiln-warm terracotta finish · natural stone basin",
    src: "/media/concepts/aj-elite-bathrooms/suite-terracotta.webp",
    hex: "#9E543E",
  },
];

export const AJB_DESIGN_STAGES = [
  {
    step: "01",
    title: "Showroom Consultation",
    body: "Walk through full-size bathroom bays at 47A Rathfriland Road to compare porcelain slabs, fluted furniture finishes, stone basins, and tactile brassware in person.",
  },
  {
    step: "02",
    title: "Dimensions & Technical Survey",
    body: "Bring architect plans, rough room measurements, or site drawings. We review plumbing positions, window reveals, ceiling heights, and wetroom drainage falls.",
  },
  {
    step: "03",
    title: "Virtual Worlds 3D & 4D Walkthrough",
    body: "Step inside your planned bathroom using our Virtual Worlds 3D and 4D studio. Test tile layouts, vanity finishes, and lighting before a single tile is ordered.",
  },
  {
    step: "04",
    title: "Itemised Specification & Supply",
    body: "Receive a complete schedule of sanitaryware, brassware, shower enclosures, tiles, and concealed valves ready for your installer to fit with confidence.",
  },
] as const;

export const AJB_ROOM_TYPES = [
  {
    id: "main-bathroom",
    label: "Main Bathroom",
    summary: "Full family suite balancing generous storage, bathing, and walk-in showering.",
    allowance: "Typical design session: 60 minutes (3D & 4D walkthrough)",
  },
  {
    id: "ensuite",
    label: "Principal Ensuite",
    summary: "Hotel-grade showering, concealed brassware, and tailored vanity joinery.",
    allowance: "Typical design session: 45–60 minutes",
  },
  {
    id: "wetroom",
    label: "Level-Access Wetroom",
    summary: "Flush linear drainage, full-height tanked porcelain, and frameless glass.",
    allowance: "Typical design session: 60 minutes with floor-build check",
  },
  {
    id: "cloakroom",
    label: "Downstairs Cloakroom",
    summary: "Compact statement basin, wall-hung pan, and bold architectural tilework.",
    allowance: "Typical design session: 30–45 minutes",
  },
] as const;

export const AJB_FIXTURES = [
  { id: "freestanding-bath", label: "Freestanding Stone Bath" },
  { id: "walk-in-shower", label: "Walk-In Wetroom Shower" },
  { id: "fluted-vanity", label: "Fluted Countertop Vanity" },
  { id: "wall-hung-wc", label: "Concealed Wall-Hung WC" },
  { id: "brushed-brass", label: "Brushed Brass Brassware" },
  { id: "illuminated-mirror", label: "Demister & LED Mirror" },
] as const;

export const AJB_SHOWROOM_PILLARS = [
  {
    kicker: "Established 2005",
    title: "Two decades of bespoke County Down bathrooms",
    body: "From self-builds across the Mournes to full townhouse renovations in Newry, our showroom team pairs honest technical advice with European sanitaryware and stone-effect porcelain.",
  },
  {
    kicker: "Virtual Worlds 4D",
    title: "See every proportion before installation",
    body: "Static moodboards leave too much to guesswork. Our Virtual Worlds 3D and 4D presentation lets you experience clearances, sightlines, and finish pairings at true scale.",
  },
  {
    kicker: "Thursday Late Opening",
    title: "Open until 8:00 pm every Thursday",
    body: "Take your time after work without rushing. Thursday evening appointments are set aside for couples, self-builders, and architects reviewing full-house schedules.",
  },
] as const;

export const AJB_MAP_MARKERS: MapMarker[] = [
  {
    name: "Newry City Centre",
    lat: 54.1751,
    lon: -6.3402,
    note: "5 mins south-west",
    side: "l",
  },
  {
    name: "Rathfriland",
    lat: 54.2367,
    lon: -6.1617,
    note: "12 mins north-east",
    side: "r",
  },
  {
    name: "Warrenpoint",
    lat: 54.0992,
    lon: -6.2512,
    note: "14 mins south",
    side: "b",
  },
  {
    name: "Banbridge (A1)",
    lat: 54.3492,
    lon: -6.2708,
    note: "18 mins north",
    side: "t",
  },
];
