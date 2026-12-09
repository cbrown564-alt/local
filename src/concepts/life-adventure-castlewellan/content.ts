import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const LAC_CONTACT = {
  businessName: "Life Adventure Centre",
  address: "Castlewellan Forest Park, Castlewellan, Co. Down, BT31 9BU",
  shortAddress: "Castlewellan Forest Park, BT31 9BU",
  phone: "028 4377 0714",
  phoneHref: "tel:+442843770714",
  email: "iwant@onegreatadventure.com",
  emailHref: "mailto:iwant@onegreatadventure.com",
  enquiryTo: "iwant@onegreatadventure.com (Life Adventure Centre)",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Life+Adventure+Centre+Castlewellan+Forest+Park+BT31+9BU",
  lat: 54.2644,
  lon: -5.9554,
} as const;

export interface ParkZone {
  id: string;
  label: string;
  kicker: string;
  meetingPoint: string;
  duration: string;
  gearIncluded: string;
  builderTrack: "land-trails" | "water-lake" | "forest-target" | "quick-hire";
}

export const LAC_PARK_ZONES: ParkZone[] = [
  {
    id: "trailhead",
    label: "Trailhead MTB & e-MTB",
    kicker: "Singletrack & Forest Loops",
    meetingPoint: "Castlewellan Forest Park Trailhead Base (BT31 9BU)",
    duration: "2-Hour Quick Hire or Half-Day Loop",
    gearIncluded: "MTB, e-MTB or touring bike, helmet, trail map & bike-fit briefing",
    builderTrack: "quick-hire",
  },
  {
    id: "lake",
    label: "Castlewellan Lake Paddling",
    kicker: "Sheltered Glacial Water",
    meetingPoint: "Castlewellan Lake Paddling Launch, inside the Forest Park",
    duration: "2-Hour Hire or Half-Day Guided Session",
    gearIncluded: "Open canoe, sit-on-top kayak or SUP, buoyancy aid, paddles & wetsuit",
    builderTrack: "water-lake",
  },
  {
    id: "ridge",
    label: "Mourne Granite Ridge",
    kicker: "Peaks, Crags & Gorges",
    meetingPoint: "Castlewellan Base Camp with guided Mourne route briefing",
    duration: "Half-Day or Full-Day Guided Mountain Session",
    gearIncluded: "Mountain leader, helmets, harnesses, ropes & full river wetsuit kit",
    builderTrack: "land-trails",
  },
];

export interface ActivityItem {
  id: string;
  name: string;
  zone: "trails" | "water" | "target";
  zoneLabel: string;
  detail: string;
}

export const LAC_ACTIVITIES: ActivityItem[] = [
  {
    id: "mtb",
    name: "Mountain Biking",
    zone: "trails",
    zoneLabel: "Trails & Peaks",
    detail: "Purpose-built Castlewellan Forest Park singletrack loops with bike hire and guided sessions.",
  },
  {
    id: "emtb",
    name: "Electric Mountain Biking (e-MTB)",
    zone: "trails",
    zoneLabel: "Trails & Peaks",
    detail: "Pedal-assist trail bikes that open up climbs and longer forest circuits for mixed-ability riders.",
  },
  {
    id: "touring",
    name: "Touring Biking",
    zone: "trails",
    zoneLabel: "Trails & Peaks",
    detail: "Relaxed lakeside and forest-road touring bikes ideal for families and easy scenic circuits.",
  },
  {
    id: "hill-walking",
    name: "Hill Walking",
    zone: "trails",
    zoneLabel: "Trails & Peaks",
    detail: "Guided mountain routes across Slievenaslat, the Mourne Wall, and surrounding peaks.",
  },
  {
    id: "rock-climbing",
    name: "Rock Climbing",
    zone: "trails",
    zoneLabel: "Trails & Peaks",
    detail: "Instructed granite crag sessions with helmets, harnesses, and ropes supplied.",
  },
  {
    id: "wet-bouldering",
    name: "Wet Bouldering",
    zone: "trails",
    zoneLabel: "Trails & Peaks",
    detail: "Scramble, slide, and splash up Mourne mountain river gorges in full wetsuit kit.",
  },
  {
    id: "coasteering",
    name: "Coasteering",
    zone: "water",
    zoneLabel: "Lake & Coast",
    detail: "Guided rocky-shore traverse, sea pools, and cliff jumps along the County Down coast.",
  },
  {
    id: "canoeing",
    name: "Open Canoeing",
    zone: "water",
    zoneLabel: "Lake & Coast",
    detail: "Stable tandem Canadian canoes launching directly onto sheltered Castlewellan Lake.",
  },
  {
    id: "kayaking",
    name: "Sit-on-Top Kayaking",
    zone: "water",
    zoneLabel: "Lake & Coast",
    detail: "Easy-to-paddle sit-on-top kayaks for solo paddlers, families, and group sessions.",
  },
  {
    id: "sup",
    name: "Stand-Up Paddle Boarding (SUP)",
    zone: "water",
    zoneLabel: "Lake & Coast",
    detail: "Glide across Castlewellan Lake beneath the castle silhouette with full buoyancy aids.",
  },
  {
    id: "raft-building",
    name: "Raft Building",
    zone: "water",
    zoneLabel: "Lake & Coast",
    detail: "Team problem-solving with barrels, spars, and lashings — followed by a lake launch test.",
  },
  {
    id: "archery",
    name: "Archery",
    zone: "target",
    zoneLabel: "Forest & Target",
    detail: "Coached target archery range sessions suited to families, youth groups, and corporate teams.",
  },
  {
    id: "axe-throwing",
    name: "Axe Throwing",
    zone: "target",
    zoneLabel: "Forest & Target",
    detail: "Instructed target lanes for adult groups, team days, and energetic afternoon challenges.",
  },
  {
    id: "bushcraft",
    name: "Bushcraft",
    zone: "target",
    zoneLabel: "Forest & Target",
    detail: "Fire lighting, woodland shelter building, and practical outdoor skills under the trees.",
  },
  {
    id: "orienteering",
    name: "Orienteering",
    zone: "target",
    zoneLabel: "Forest & Target",
    detail: "Map-and-compass navigation challenges across Castlewellan's trails and arboretum.",
  },
];

export const LAC_GROUP_TYPES = [
  {
    id: "family",
    label: "Family Package",
    summary: "Tailored pace with child-sized bikes, tandem canoes, wetsuits, and welcoming instructors.",
  },
  {
    id: "solo-pair",
    label: "Solo or Pair",
    summary: "Fast Equipment Quick Hire straight onto Castlewellan trails or calm lake water.",
  },
  {
    id: "group-event",
    label: "Group, School or Team Event",
    summary: "Multi-activity itineraries combining lake sessions, trail loops, archery, raft building, or bushcraft.",
  },
  {
    id: "voucher",
    label: "Adventure Gift Voucher",
    summary: "Flexible vouchers redeemable across Equipment Quick Hire and guided Mourne adventures.",
  },
] as const;

export const LAC_BUILD_TRACKS = [
  {
    id: "land-trails",
    label: "Land & Trails",
    activities: "Mountain Biking, e-MTB, Touring Biking, Hill Walking, Rock Climbing, Wet Bouldering",
  },
  {
    id: "water-lake",
    label: "Lake & Coastal Water",
    activities: "Open Canoeing, Sit-on-Top Kayaking, Stand-Up Paddle Boarding (SUP), Raft Building, Coasteering",
  },
  {
    id: "forest-target",
    label: "Target & Forest Skills",
    activities: "Archery, Axe Throwing, Bushcraft, Orienteering",
  },
  {
    id: "quick-hire",
    label: "Equipment Quick Hire",
    activities: "Self-guided MTB, e-MTB, Touring Bikes, Canoes, Sit-on-Top Kayaks & SUP boards",
  },
] as const;

export const LAC_DURATIONS = [
  { id: "2hr", label: "2-Hour Quick Hire / Session", kit: "Bikes or watercraft, helmets, buoyancy aids & trail/lake briefing." },
  { id: "half-day", label: "Half-Day Adventure", kit: "Dedicated instructor or extended hire window with full technical kit." },
  { id: "full-day", label: "Full-Day Land + Water Combo", kit: "Two complementary sessions (e.g. morning lake paddle + afternoon e-MTB or archery)." },
] as const;

export const LAC_MAP_MARKERS: MapMarker[] = [
  {
    name: "Castlewellan Town",
    lat: 54.2591,
    lon: -5.9422,
    note: "3 mins east",
    side: "r",
  },
  {
    name: "Tollymore Forest Park",
    lat: 54.2228,
    lon: -5.9395,
    note: "8 mins south",
    side: "b",
  },
  {
    name: "Newcastle & Slieve Donard",
    lat: 54.2125,
    lon: -5.8895,
    note: "10 mins south-east",
    side: "r",
  },
  {
    name: "Dundrum Bay",
    lat: 54.2578,
    lon: -5.8442,
    note: "10 mins east",
    side: "t",
  },
];
