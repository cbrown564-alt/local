export const business = {
  name: "Rostrevor Holidays",
  founders: "Liam & Eileen Baxter",
  manager: "Didi",
  founded: "1989",
  town: "Rostrevor",
  county: "County Down",
  address: "125 Kilbroney Road, Rostrevor, County Down, BT34 3BW",
  postcode: "BT34 3BW",
  lat: 54.1342,
  lon: -6.16473,
  phone: "07754 709111",
  phoneHref: "tel:+447754709111",
  email: "info@rostrevorholidays.com",
  website: "https://rostrevorholidays.com/",
  mapHref: "https://www.google.com/maps/search/?api=1&query=125+Kilbroney+Road+Rostrevor+BT34+3BW",
  directionsNote: "2 miles past Rostrevor towards Hilltown, 500m past the Benedictine Abbey",
} as const;

export const cottageDirectory = [
  { number: "No. 1", name: "Slieve Martin", tag: "Family & multi-bedroom stay" },
  { number: "No. 2", name: "Tievedockarragh", tag: "Kilbroney Valley cottage" },
  { number: "No. 3", name: "Crotlieve", tag: "Cosy 1-bed cottage for two" },
  { number: "No. 4", name: "Roosley", tag: "Family & valley cottage" },
  { number: "No. 5", name: "Cnoc Si", tag: "Self-catering cottage" },
  { number: "No. 6", name: "The Ceili House", tag: "Shared gathering space for groups & retreats" },
  { number: "No. 8", name: "Leckan Mor", tag: "Self-catering cottage" },
  { number: "No. 10", name: "Owenabwee", tag: "Family & group cottage" },
  { number: "No. 11", name: "Slieve Meel", tag: "Self-catering cottage" },
] as const;

export const stayModes = [
  {
    id: "couple",
    label: "Couple 1-Bed (Crotlieve)",
    suggested: "Crotlieve (No. 3)",
    note: "Cosy 1-bedroom retreat for two beside the Yellow Water River and wildflower meadows.",
    defaultGuests: 2,
    defaultNights: 3,
  },
  {
    id: "family",
    label: "Family Cottage (Slieve Martin / Roosley / Owenabwee)",
    suggested: "Slieve Martin (No. 1), Roosley (No. 4), or Owenabwee (No. 10)",
    note: "Self-catering valley cottages ranging from 1-bedroom to 4-bedroom houses — confirm exact bedroom layout with Didi.",
    defaultGuests: 4,
    defaultNights: 4,
  },
  {
    id: "group",
    label: "Multi-Cottage Group / Retreat (The Ceili House + adjoining)",
    suggested: "The Ceili House (No. 6) with adjoining cottages",
    note: "Pair neighbouring cottages with The Ceili House shared gathering space for family reunions, walking clubs, or retreats.",
    defaultGuests: 10,
    defaultNights: 3,
  },
  {
    id: "business",
    label: "Business Longer Stay",
    suggested: "Self-catering Kilbroney Valley cottage",
    note: "Quiet countryside base for extended work placements across Rostrevor, Warrenpoint, and Newry.",
    defaultGuests: 1,
    defaultNights: 14,
  },
] as const;

export const stayFilters = [
  { id: "dog", label: "Dog-Friendly Cottage" },
  { id: "mtb", label: "Mountain-Bike Friendly" },
  { id: "step-free", label: "Step-Free Access Request" },
] as const;

export const rhImages = {
  hero: {
    jpg: "/media/concepts/rostrevor-holidays/kilbroney-cottages.jpg",
    webp1265: "/media/concepts/rostrevor-holidays/kilbroney-cottages-1265.webp",
    webp640: "/media/concepts/rostrevor-holidays/kilbroney-cottages-640.webp",
    alt: "Stone self-catering holiday cottages nestled beside wildflower meadows and the Yellow Water River in the Kilbroney Valley beneath Mourne slopes (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of Kilbroney Valley stone cottages, wildflower meadows, and Mourne slopes.",
  },
  detail: {
    jpg: "/media/concepts/rostrevor-holidays/cottage-hearth-room.jpg",
    webp1265: "/media/concepts/rostrevor-holidays/cottage-hearth-room-1265.webp",
    webp640: "/media/concepts/rostrevor-holidays/cottage-hearth-room-640.webp",
    alt: "Warm self-catering cottage living room with wood-burning hearth, woven wool throws and a window looking out onto green Kilbroney hills (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a warm self-catering cottage hearth room looking towards the hills.",
  },
} as const;

export const rhMapMarkers = [
  { name: "Hilltown Rd", lat: 54.168, lon: -6.145, note: "North towards Hilltown", side: "r" as const },
  { name: "Crotlieve Ridge", lat: 54.152, lon: -6.215, note: "Western hills", side: "l" as const },
  { name: "Rostrevor", lat: 54.101, lon: -6.198, note: "2 miles south", side: "l" as const },
  { name: "Slieve Martin", lat: 54.109, lon: -6.145, note: "Kilbroney trails", side: "r" as const },
];
