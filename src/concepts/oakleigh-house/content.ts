import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Oakleigh House",
  legalName: "Oakleigh House Bed & Breakfast",
  hosts: "Pam and Ronnie Horrox",
  town: "Newcastle",
  address: "30 Middle Tollymore Road, Newcastle, Co. Down, BT33 0JJ",
  shortAddress: "30 Middle Tollymore Road, Newcastle, BT33 0JJ",
  phone: "028 4372 6816",
  phoneHref: "tel:+442843726816",
  email: "oakleighenquiries@gmail.com",
  emailHref: "mailto:oakleighenquiries@gmail.com",
  website: "https://oakleigh-ireland.com/",
  lat: 54.225184,
  lon: -5.908888,
} as const;

export const ohImages = {
  hero: {
    jpg: "/media/concepts/oakleigh-house/tollymore-country-bnb-mourne-morning.jpg",
    webp1265: "/media/concepts/oakleigh-house/tollymore-country-bnb-mourne-morning-1265.webp",
    webp640: "/media/concepts/oakleigh-house/tollymore-country-bnb-mourne-morning-640.webp",
    alt: "Traditional County Down whitewashed country bed and breakfast framed by mature oaks with the Mourne Mountains rising softly in morning mist",
    caption:
      "AI-generated visualisation · Country bed and breakfast 800 yards from Tollymore Forest Park gates",
  },
  room: {
    jpg: "/media/concepts/oakleigh-house/oakleigh-ensuite-bedroom-breakfast-table.jpg",
    webp1265: "/media/concepts/oakleigh-house/oakleigh-ensuite-bedroom-breakfast-table-1265.webp",
    webp640: "/media/concepts/oakleigh-house/oakleigh-ensuite-bedroom-breakfast-table-640.webp",
    alt: "Sunlit ensuite country house bedroom with crisp white cotton linen and a timber window framing the Mourne foothills and oak woodland",
    caption:
      "AI-generated visualisation · Quiet ensuite double and twin rooms looking across County Down countryside",
  },
} as const;

export const rooms = [
  {
    id: "double-mourne",
    name: "Double Room (Mourne Aspect)",
    occupancy: "1 or 2 guests",
    detail:
      "Ensuite shower room, countryside and mountain views, and cooked local breakfast included. Available for couples or single occupancy.",
  },
  {
    id: "double-garden",
    name: "Double Room (Countryside Aspect)",
    occupancy: "1 or 2 guests",
    detail:
      "Quiet upper double room with ensuite shower room overlooking the surrounding County Down fields. Available for single or double stays.",
  },
  {
    id: "twin-room",
    name: "Twin Bedded Room",
    occupancy: "1 or 2 guests",
    detail:
      "Two separate single beds with private ensuite shower room, suited to walking partners, cyclists and touring guests.",
  },
] as const;

export const proximityStats = [
  { figure: "800 yds", label: "To Tollymore Forest Park entrance gates" },
  { figure: "1 mile", label: "To Newcastle town centre and Dundrum Bay" },
  { figure: "4 miles", label: "To Castlewellan Forest Park and Murlough Nature Reserve" },
  { figure: "3 rooms", label: "Quiet ensuite bedrooms hosting up to six guests" },
] as const;

export const houseHighlights = [
  {
    title: "Cooked breakfast included",
    text: "A freshly cooked morning breakfast using County Down local produce is included in every room rate, with special dietary requirements catered when noted in advance.",
  },
  {
    title: "Bike friendly base",
    text: "Welcoming walkers, cyclists, touring motorists and business travellers, with free off-road parking directly in front of the house.",
  },
  {
    title: "Single stays welcome",
    text: "All three ensuite rooms (two doubles and one twin) can be booked for single occupancy. Please note Oakleigh does not offer family rooms.",
  },
] as const;

export const ohMapMarkers: MapMarker[] = [
  { name: "Tollymore Gates", lon: -5.925, lat: 54.222, note: "800 yards", side: "l" },
  { name: "Newcastle", lon: -5.889, lat: 54.214, note: "1 mile", side: "r" },
  { name: "Castlewellan Park", lon: -5.951, lat: 54.259, note: "4 miles", side: "t" },
  { name: "Murlough Reserve", lon: -5.839, lat: 54.252, note: "4 miles", side: "r" },
];
