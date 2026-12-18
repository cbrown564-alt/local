import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Golf Links House",
  heritage: "Family-owned since 1976 · Newcastle, Co. Down",
  town: "Newcastle",
  address: "109 Dundrum Road, Newcastle, Co. Down, BT33 0LN",
  shortAddress: "109 Dundrum Road, Newcastle, BT33 0LN",
  phone: "+44 (0) 28 4372 2054",
  phoneHref: "tel:+442843722054",
  email: "info@golflinkshouse.com",
  emailHref: "mailto:info@golflinkshouse.com",
  website: "https://www.golflinkshouse.com/",
  websiteLabel: "golflinkshouse.com",
  lat: 54.22437,
  lon: -5.88249,
} as const;

export const glhImages = {
  hero: {
    jpg: "/media/concepts/golf-links-house/newcastle-coastal-guesthouse-terrace.jpg",
    webp1265: "/media/concepts/golf-links-house/newcastle-coastal-guesthouse-terrace-1265.webp",
    webp640: "/media/concepts/golf-links-house/newcastle-coastal-guesthouse-terrace-640.webp",
    alt: "Boutique coastal guest house and outdoor terrace overlooking the Mourne Mountains and Dundrum Road in Newcastle, County Down",
    caption:
      "AI-generated visualisation · Boutique guest house and Mourne-view terrace on Dundrum Road, Newcastle",
  },
  detail: {
    jpg: "/media/concepts/golf-links-house/mourne-view-dining-room-table.jpg",
    webp1265: "/media/concepts/golf-links-house/mourne-view-dining-room-table-1265.webp",
    webp640: "/media/concepts/golf-links-house/mourne-view-dining-room-table-640.webp",
    alt: "Warm sunlit dining room table dressed with linen, glassware and locally sourced County Down seafood dishes with mountain views",
    caption:
      "AI-generated visualisation · 70-seater restaurant table set for locally sourced County Down seafood and seasonal dining",
  },
} as const;

export interface RoomStyle {
  name: string;
  selectValue: string;
  rate: string;
  bedding: string;
  description: string;
}

export const roomStyles: readonly RoomStyle[] = [
  {
    name: "Double Room",
    selectValue: "Double Room (from £99/night)",
    rate: "From £99 / night",
    bedding: "One double bed · Private ensuite",
    description:
      "Individually decorated double bedroom suited to coastal weekend breaks, golfing trips to Royal County Down and unhurried Mourne stays.",
  },
  {
    name: "Larger Double Room",
    selectValue: "Larger Double Room",
    rate: "Enquire for dates",
    bedding: "Spacious double layout · Private ensuite",
    description:
      "Additional floor space and relaxed seating for longer stays in Newcastle, wedding guests and golfers travelling with clubs and luggage.",
  },
  {
    name: "Twin Room",
    selectValue: "Twin Room (from £99/night)",
    rate: "From £99 / night",
    bedding: "Two single beds · Private ensuite",
    description:
      "Bright twin accommodation designed for walking companions, touring four-balls and visiting friends exploring Murlough and Tollymore.",
  },
  {
    name: "Family Room",
    selectValue: "Family Room — 1 Double + 2 Singles (from £99/night)",
    rate: "From £99 / night",
    bedding: "1 double bed + 2 single beds · Private ensuite",
    description:
      "Generous family suite accommodating parents and children together, minutes from Newcastle beach, Murlough dunes and Castlewellan Forest Park.",
  },
] as const;

export const roomAmenities = [
  "12 individually decorated ensuite bedrooms (including Single rooms)",
  "Private ensuite bathroom in every bedroom",
  "Flat-screen TV & complimentary Wi-Fi throughout",
  "Tea & coffee welcome tray refreshed daily",
] as const;

export const diningHighlights = [
  {
    title: "70-Seater Restaurant",
    detail:
      "Locally sourced County Down daily-caught seafood, quality steaks and seasonal vegetarian classics served in a relaxed coastal dining room.",
  },
  {
    title: "Cosy Bar & Mourne-View Terrace",
    detail:
      "Curated wine list, draught beers, spirits and cocktails enjoyed fireside indoors or out on the terrace looking across to the Mourne Mountains.",
  },
] as const;

export const weddingHighlights = [
  {
    title: "Intimate Receptions up to 70 Guests",
    detail:
      "A dedicated multipurpose function room shaped for warm, personal weddings where every table feels part of the celebration.",
  },
  {
    title: "Licensed for Civil Ceremonies",
    detail:
      "Host your civil ceremony, drinks reception on the Mourne-view terrace and wedding meal under one roof on Dundrum Road.",
  },
  {
    title: "Wedding Party Guest Rooms",
    detail:
      "Reserve tailored room packages across our 12 ensuite bedrooms so close family and friends can stay on site.",
  },
] as const;

export const enquiryTypes = [
  "Guest House Stay",
  "70-Seater Restaurant Table",
  "Intimate Wedding (up to 70 guests)",
] as const;

export const roomSelectOptions = [
  "Double Room (from £99/night)",
  "Larger Double Room",
  "Twin Room (from £99/night)",
  "Family Room — 1 Double + 2 Singles (from £99/night)",
  "Single Room",
] as const;

export const glhMapMarkers: MapMarker[] = [
  {
    name: "Royal County Down",
    lon: -5.8825,
    lat: 54.2175,
    note: "2 mins south",
    side: "r",
  },
  {
    name: "Newcastle Town",
    lon: -5.8895,
    lat: 54.2115,
    note: "3 mins drive",
    side: "l",
  },
  {
    name: "Murlough Nature Reserve",
    lon: -5.844,
    lat: 54.244,
    note: "4 mins northeast",
    side: "r",
  },
  {
    name: "Tollymore Forest Park",
    lon: -5.944,
    lat: 54.222,
    note: "7 mins west",
    side: "l",
  },
  {
    name: "Castlewellan Forest Park",
    lon: -5.948,
    lat: 54.259,
    note: "9 mins northwest",
    side: "l",
  },
];
