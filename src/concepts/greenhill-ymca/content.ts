export const business = {
  name: "Greenhill YMCA",
  town: "Newcastle",
  address: "Donard Park, Newcastle, Co. Down, BT33 0GR",
  phone: "+44 (0)28 4372 3172",
  phoneHref: "tel:+442843723172",
  email: "bookings@greenhill-ymca.org",
  emailHref: "mailto:bookings@greenhill-ymca.org",
  website: "https://www.greenhill-ymca.org/",
  websiteLabel: "greenhill-ymca.org",
  hours: "Reception Mon–Fri 9:00am–5:00pm",
  lat: 54.20385,
  lon: -5.90174,
};

export const ghImages = {
  hero: {
    jpg: "/media/concepts/greenhill-ymca/slieve-donard-cedar-slopes.jpg",
    webp1265: "/media/concepts/greenhill-ymca/slieve-donard-cedar-slopes-1265.webp",
    webp640: "/media/concepts/greenhill-ymca/slieve-donard-cedar-slopes-640.webp",
    alt: "Panoramic golden-hour view from Slieve Donard granite slopes past cedar lodges and evergreens down toward Newcastle and Dundrum Bay",
    caption: "AI visualisation · Slieve Donard slopes overlooking Newcastle and Dundrum Bay",
  },
  detail: {
    jpg: "/media/concepts/greenhill-ymca/mourne-adventure-gear-rack.jpg",
    webp1265: "/media/concepts/greenhill-ymca/mourne-adventure-gear-rack-1265.webp",
    webp640: "/media/concepts/greenhill-ymca/mourne-adventure-gear-rack-640.webp",
    alt: "Climbing helmets, coiled ropes, archery bows and canoe paddles racked neatly beside a cedar outdoor shelter surrounded by Mourne pines",
    caption: "AI visualisation · Outdoor education kit for climbing, canoeing and archery",
  },
};

export const activityStreams = [
  {
    name: "Heights & Rope Challenges",
    items: "Climbing and abseiling, bouldering, high initiatives, zipline and team ropes challenges on our 17-acre site.",
    setting: "On-site Slieve Donard slopes · Age 6+",
  },
  {
    name: "Water & Coastal Journeys",
    items: "Guided canoeing sessions and coastal exploration across Castlewellan Lake and Bloody Bridge.",
    setting: "Castlewellan Lake & Mourne coast · All abilities",
  },
  {
    name: "Mountain & Forest Skills",
    items: "Guided Mourne Mountain walks, outdoor cooking, archery and forest trail learning in Tollymore and Castlewellan Forest Parks.",
    setting: "Mournes & Tollymore Forest Park · Up to 3 sessions/day",
  },
];

export interface StayOption {
  id: string;
  name: string;
  detail: string;
  board: string;
}

export const stayOptions: StayOption[] = [
  {
    id: "resource-centre",
    name: "Resource Centre & Dining Hall",
    detail: "Centrally heated bunk accommodation with on-site full-board dining hall and meeting spaces.",
    board: "Full board or self-guided residential",
  },
  {
    id: "cedar-cabins",
    name: "4 Cedar Cabins",
    detail: "Cosy timber cabins nestled among evergreens on the slopes of Slieve Donard.",
    board: "Ideal for schools, youth and church groups",
  },
  {
    id: "chalet-campsite",
    name: "Chalet & Campsite",
    detail: "Flexible chalet rooms and mountain-edge camping pitches for summer residential camps.",
    board: "Capacity across site up to 144 guests",
  },
  {
    id: "day-visit",
    name: "Activity Day Visit",
    detail: "Tailored single-day outdoor learning programme with up to three instructor-led sessions.",
    board: "No overnight stay required",
  },
];

export const ghMapMarkers = [
  { name: "Slieve Donard Trail", lat: 54.1803, lon: -5.9209 },
  { name: "Newcastle Beach", lat: 54.2145, lon: -5.887 },
  { name: "Tollymore Forest Park", lat: 54.2227, lon: -5.9412 },
  { name: "Castlewellan Lake", lat: 54.2591, lon: -5.9513 },
];
