export interface ExtremeActivity {
  id: string;
  name: string;
  domain: "water" | "land";
  note: string;
}

export const CE_CONTACT = {
  businessName: "Cloughmor Extreme",
  address: "Rostrevor, Co. Down, BT34 3EZ",
  town: "Rostrevor",
  postcode: "BT34 3EZ",
  phone: "07706 875394",
  phoneHref: "tel:+447706875394",
  email: "info@cloughmorextreme.com",
  lat: 54.107018,
  lon: -6.203306,
  mapHref: "https://www.google.com/maps/search/?api=1&query=Rostrevor+BT34+3EZ",
} as const;

export const CE_MEDIA = {
  hero: {
    src: "/media/concepts/cloughmor-extreme/mourne-coasteering-hero.jpg",
    srcset:
      "/media/concepts/cloughmor-extreme/mourne-coasteering-hero-640.webp 640w, /media/concepts/cloughmor-extreme/mourne-coasteering-hero-1265.webp 1265w",
    alt: "Adventurers in dark wetsuits and amber helmets traversing wet granite sea cliffs above Carlingford Lough in late sunlight (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of coasteering along the Mourne coast.",
  },
  gear: {
    src: "/media/concepts/cloughmor-extreme/climbing-ropes-granite.jpg",
    srcset:
      "/media/concepts/cloughmor-extreme/climbing-ropes-granite-640.webp 640w, /media/concepts/cloughmor-extreme/climbing-ropes-granite-1265.webp 1265w",
    alt: "Coiled slate and amber climbing rope, aluminium carabiners, helmet, and archery bow resting on weathered Mourne granite and heather (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of granite climbing and land adventure kit.",
  },
} as const;

export const CE_ACTIVITIES: ExtremeActivity[] = [
  { id: "coasteering", name: "Coasteering", domain: "water", note: "Coastal traverses, rock scrambles, and sea jumps." },
  { id: "water-bouldering", name: "Water Bouldering", domain: "water", note: "Mourne river gorge climbs and plunge pools." },
  { id: "canoeing", name: "Canoeing & Kayaking", domain: "water", note: "Guided paddling on Carlingford Lough and sheltered waters." },
  { id: "raft-building", name: "Raft Building", domain: "water", note: "Team-built timber and barrel rafts launched together." },
  { id: "climbing", name: "Rock Climbing & Abseiling", domain: "land", note: "Natural Mourne granite crags with instructor rigging." },
  { id: "mtb", name: "Mountain Biking", domain: "land", note: "Guided rides across the Rostrevor forest trails." },
  { id: "archery", name: "Archery", domain: "land", note: "Coached target sessions for groups of all ages." },
  { id: "camp-craft", name: "Camp Craft & Leave No Trace", domain: "land", note: "Practical bushcraft and the seven Leave No Trace principles." },
  { id: "mountaineering", name: "Hiking, Orienteering & Night Walks", domain: "land", note: "Mourne ridge walks, navigation, and night-line challenges." },
  { id: "horse-riding", name: "Horse Riding (with Narrow Water)", domain: "land", note: "Partnered sessions with Narrow Water Equestrian Centre." },
];

export const CE_GROUPS = [
  "Schools, Colleges & Transition Year",
  "Youth Groups & Special Needs",
  "Sports Teams",
  "Corporate & Team Building",
  "Family Groups",
  "Extreme Birthday / Hen & Stag",
  "Outdoor Adventure Therapy",
] as const;

export const CE_DURATIONS = ["Half day", "Full day", "Multi-day residential"] as const;

export const CE_QUALIFICATIONS = [
  "UU Foundation Degree in Sport & Exercise Fitness",
  "HND & BTEC National Diploma in Sport",
  "Public Services Courses & GCSE Physical Education",
];

export const CE_MAP_MARKERS = [
  { name: "Kilbroney Forest", lon: -6.1852, lat: 54.1066, note: "2 min trailhead", side: "r" as const },
  { name: "Warrenpoint", lon: -6.2547, lat: 54.1000, note: "6 min coast", side: "l" as const },
  { name: "Narrow Water", lon: -6.2835, lat: 54.1157, note: "10 min drive", side: "l" as const },
  { name: "Kilkeel", lon: -6.0033, lat: 54.0640, note: "18 min coast", side: "l" as const },
];
