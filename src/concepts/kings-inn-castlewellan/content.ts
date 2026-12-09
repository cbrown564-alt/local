import type { SpecimenGroup } from "../_shell/SpecimenSheet.astro";

export const kingsInnContact = {
  businessName: "King's Inn Hotel",
  address: "28 Lower Square, Castlewellan, Co. Down, BT31 9DW",
  shortAddress: "28 Lower Square, Castlewellan, BT31 9DW",
  phone: "028 4377 8247",
  phoneHref: "tel:+442843778247",
  email: "kingsinn@me.com",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Kings+Inn+Hotel+28+Lower+Square+Castlewellan+BT31+9DW",
} as const;

export interface RoomType {
  id: string;
  label: string;
  summary: string;
  detail: string;
  inclusions: string[];
}

export const roomTypes: RoomType[] = [
  {
    id: "double",
    label: "Double Room",
    summary: "Comfortable en-suite double accommodation overlooking Castlewellan.",
    detail:
      "One of our eight en-suite guest bedrooms, thoughtfully kept for couples, solo travellers and weekend walkers visiting Castlewellan Forest Park and the Mournes.",
    inclusions: [
      "Private en-suite bathroom",
      "Tea and coffee facilities with complimentary biscuits",
      "Free WiFi and flatscreen TV",
      "Hairdryer, central heating and non-smoking throughout",
    ],
  },
  {
    id: "twin",
    label: "Twin Room",
    summary: "Two separate beds with full en-suite facilities for friends and touring pairs.",
    detail:
      "Well suited to hillwalkers, cyclists and golfers staying in Castlewellan, just five minutes by car from Newcastle and beside the forest park trails.",
    inclusions: [
      "Private en-suite bathroom",
      "Tea and coffee facilities with complimentary biscuits",
      "Free WiFi and flatscreen TV",
      "Hairdryer, central heating and non-smoking throughout",
    ],
  },
  {
    id: "suite",
    label: "Suite Room",
    summary: "Generous large bed paired with a dedicated suite sitting area.",
    detail:
      "Extra space to unwind after a day in the Mournes or before evening dinner downstairs in Fi Fi's Restaurant.",
    inclusions: [
      "Large bed and separate suite sitting area",
      "Private en-suite bathroom",
      "Tea and coffee facilities with complimentary biscuits",
      "Free WiFi, flatscreen TV, hairdryer, heating and non-smoking",
    ],
  },
  {
    id: "family",
    label: "Family Room",
    summary: "En-suite family room arranged for relaxed stays beside Castlewellan Forest Park.",
    detail:
      "An easy base on Lower Square for families exploring the Peace Maze, lakeside walks and nearby Dundrum Bay.",
    inclusions: [
      "Private en-suite bathroom",
      "Tea and coffee facilities with complimentary biscuits",
      "Free WiFi and flatscreen TV",
      "Hairdryer, central heating and non-smoking throughout",
    ],
  },
];

export const directPromises = [
  {
    title: "Best Rate Guarantee",
    note: "Book directly with the hotel on Lower Square for our clearest available room rate.",
  },
  {
    title: "No Booking Fee",
    note: "Direct telephone and email enquiries carry no third-party booking charges.",
  },
  {
    title: "Free WiFi",
    note: "Complimentary wireless internet across all eight en-suite bedrooms and public spaces.",
  },
];

export const diningSpaces = [
  {
    name: "Fi Fi's Restaurant",
    detail:
      "Intimate à la carte evening dining and traditional Sunday lunch served with warm, old-fashioned family hospitality.",
  },
  {
    name: "Lounge Bar",
    detail:
      "Daily bar specials, poured drinks and unhurried conversation beside the hearth in the heart of Castlewellan.",
  },
  {
    name: "The Back Door",
    detail:
      "A familiar local gathering space alongside the main hotel lounge for relaxed evenings and community occasions.",
  },
  {
    name: "Breakfast & private functions",
    detail:
      "Morning breakfast for overnight guests and tailored private functions hosted by the King family. Call 028 4377 8247 for current kitchen and bar times.",
  },
];

export const mourneDistances = [
  { place: "Castlewellan Forest Park", time: "Right beside the hotel" },
  { place: "Newcastle", time: "5 minutes by car" },
  { place: "Newry", time: "34 minutes by car" },
  { place: "Belfast", time: "53 minutes by car" },
  { place: "Dublin", time: "90 minutes by car" },
];

export const stayDiningGroups: SpecimenGroup[] = [
  {
    id: "rooms",
    label: "Room Types",
    items: [
      {
        name: "Double Room",
        note: "En-suite bedroom with tea and coffee facilities, complimentary biscuits, free WiFi, flatscreen TV, hairdryer, heating and non-smoking.",
        meta: "En-suite",
      },
      {
        name: "Twin Room",
        note: "Two beds with private en-suite bathroom, tea and coffee tray, complimentary biscuits, free WiFi, flatscreen TV, hairdryer and heating.",
        meta: "En-suite",
      },
      {
        name: "Suite Room",
        note: "Large bed and suite sitting area with full en-suite facilities, tea and coffee tray, complimentary biscuits, free WiFi and flatscreen TV.",
        meta: "Large bed & sitting area",
      },
      {
        name: "Family Room",
        note: "En-suite family accommodation with tea and coffee facilities, complimentary biscuits, free WiFi, flatscreen TV, hairdryer and heating.",
        meta: "En-suite",
      },
      {
        name: "Direct booking promises",
        note: "Best Rate Guarantee, No Booking Fee and Free WiFi when enquiring directly by telephone or email.",
        meta: "8 bedrooms total",
      },
    ],
  },
  {
    id: "dining",
    label: "Fi Fi's & Bar",
    items: [
      {
        name: "Fi Fi's Restaurant",
        note: "Intimate à la carte dining and Sunday lunch prepared in-house.",
        meta: "Call to reserve",
      },
      {
        name: "Lounge Bar",
        note: "Daily bar specials and drinks served in welcoming coaching-inn surroundings.",
        meta: "Lower Square",
      },
      {
        name: "The Back Door",
        note: "Informal local bar setting alongside the hotel.",
        meta: "Castlewellan",
      },
      {
        name: "Breakfast",
        note: "Served for overnight residents; telephone 028 4377 8247 for current serving times.",
        meta: "Hotel guests",
      },
    ],
  },
  {
    id: "functions",
    label: "Private Functions",
    items: [
      {
        name: "Family gatherings and celebrations",
        note: "Four generations of King family hospitality for anniversaries, milestone lunches and private dinners.",
        meta: "By arrangement",
      },
      {
        name: "Direct enquiries",
        note: "Speak directly with the hotel on 028 4377 8247 or email kingsinn@me.com to discuss room blocks, menus and dates.",
        meta: "kingsinn@me.com",
      },
    ],
  },
  {
    id: "distances",
    label: "Mourne Distances",
    items: [
      {
        name: "Castlewellan Forest Park",
        note: "Lakeside walks, arboretum and trails right beside the hotel.",
        meta: "Beside the hotel",
      },
      {
        name: "Newcastle",
        note: "Coastal promenade, beach and Slieve Donard trailhead.",
        meta: "5 minutes by car",
      },
      {
        name: "Newry",
        note: "Direct road link southwest across County Down.",
        meta: "34 minutes",
      },
      {
        name: "Belfast",
        note: "Straightforward drive north from Castlewellan.",
        meta: "53 minutes",
      },
      {
        name: "Dublin",
        note: "Accessible southbound route via Newry and the M1.",
        meta: "90 minutes",
      },
    ],
  },
];
