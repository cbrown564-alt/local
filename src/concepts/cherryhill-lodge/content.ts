export const business = {
  name: "Cherryhill Lodge",
  shortName: "Cherryhill Lodge",
  town: "Newcastle",
  county: "County Down",
  address: "98 Tullybrannigan Road, Newcastle, County Down, BT33 0PW",
  postcode: "BT33 0PW",
  lat: 54.21602,
  lon: -5.91729,
  phone: "028 4372 4866",
  phoneHref: "tel:+442843724866",
  email: "stay@cherryhill-lodge.com",
  emailHref: "mailto:stay@cherryhill-lodge.com",
  website: "https://cherryhill-lodge.com/",
  websiteLabel: "cherryhill-lodge.com",
} as const;

export const lodgeHighlights = [
  "Welcoming guests since October 2012",
  "Hosts John & Patricia · 5★ TripAdvisor",
  "6 minutes from Royal County Down Golf Club",
  "Bed & Breakfast rooms from £120 / night",
  "Self-catering or B&B studio loft (£130 / night)",
] as const;

export interface CherryhillRoom {
  id: "front-room" | "garden-room" | "the-loft";
  name: string;
  rate: number;
  rateLabel: string;
  boardOptions: string;
  summary: string;
  features: readonly string[];
}

export const rooms: readonly CherryhillRoom[] = [
  {
    id: "front-room",
    name: "The Front Room",
    rate: 120,
    rateLabel: "£120 / night",
    boardOptions: "Bed & Breakfast",
    summary:
      "Generous super-king bedroom opening onto outdoor timber decking with table and chairs — made for sunny morning coffee facing the Mourne Mountains.",
    features: [
      "Super-king size bed",
      "Private outdoor decking with mountain views",
      "Freshly cooked breakfast included",
    ],
  },
  {
    id: "garden-room",
    name: "The Garden Room",
    rate: 120,
    rateLabel: "£120 / night",
    boardOptions: "Bed & Breakfast",
    summary:
      "Peaceful upstairs guest room with rear views across the garden and Mourne slopes, dressed with a supportive double bed, memory foam mattress and pillows.",
    features: [
      "Double bed with memory foam mattress & pillows",
      "Garden & Mourne Mountain outlook",
      "Freshly cooked breakfast included",
    ],
  },
  {
    id: "the-loft",
    name: "The Loft",
    rate: 130,
    rateLabel: "£130 / night",
    boardOptions: "Bed & Breakfast or Self-Catering",
    summary:
      "Open-plan en-suite studio apartment with full kitchen facilities, dining area and living space looking straight out onto the Mourne peaks.",
    features: [
      "Full kitchen & dining area",
      "Available as B&B or self-catering",
      "Scenic living area with Mourne views",
    ],
  },
] as const;

export const localHighlights = [
  {
    title: "Six Minutes to Royal County Down",
    body: "Quiet countryside rest on Tullybrannigan Road just six minutes from the first tee at Royal County Down Golf Club.",
  },
  {
    title: "Foot of the Mourne Mountains",
    body: "Step straight toward Tollymore Forest Park, Slieve Donard trailheads and Newcastle's seafront promenade.",
  },
  {
    title: "Cooked Breakfast & Personal Hosting",
    body: "John and Patricia have welcomed walkers, golfers and weekend guests since October 2012 with warm hospitality and generous morning breakfasts.",
  },
  {
    title: "Gift Vouchers Available",
    body: "Treat family or friends to a night in The Front Room, The Garden Room or a self-catering break in The Loft.",
  },
] as const;

export const chImages = {
  hero: {
    jpg: "/media/concepts/cherryhill-lodge/tullybrannigan-mourne-view.jpg",
    webp1265: "/media/concepts/cherryhill-lodge/tullybrannigan-mourne-view-1265.webp",
    webp640: "/media/concepts/cherryhill-lodge/tullybrannigan-mourne-view-640.webp",
    alt: "Sunlit cedar decking outside a contemporary County Down lodge with two morning coffee mugs facing sunlit Mourne Mountain slopes",
    caption: "Morning coffee on the decking looking straight onto the Mourne Mountains.",
  },
  detail: {
    jpg: "/media/concepts/cherryhill-lodge/cherryhill-loft-suite.jpg",
    webp1265: "/media/concepts/cherryhill-lodge/cherryhill-loft-suite-1265.webp",
    webp640: "/media/concepts/cherryhill-lodge/cherryhill-loft-suite-640.webp",
    alt: "Bright open-plan upstairs loft suite with dressed super-king bed, angled skylight framing Mourne Mountain peaks and pale oak dining nook",
    caption: "The Loft studio apartment and mountain-facing guest rooms on Tullybrannigan Road.",
  },
} as const;

export const chMapMarkers = [
  { name: "Royal County Down", lon: -5.8842, lat: 54.2185, note: "6 min east", side: "r" as const },
  { name: "Newcastle Town", lon: -5.8899, lat: 54.2118, note: "5 min drive", side: "r" as const },
  { name: "Tollymore Forest", lon: -5.9445, lat: 54.2228, note: "4 min west", side: "l" as const },
  { name: "Slieve Donard", lon: -5.9206, lat: 54.1802, note: "Mourne massif", side: "b" as const },
];
