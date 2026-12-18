import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Tollyrose Country House",
  host: "Helen",
  founded: "2009",
  town: "Newcastle",
  address: "15 Hilltown Road, Newcastle, Co. Down, BT33 0PX",
  shortAddress: "15 Hilltown Road, Newcastle",
  phone: "028 4372 6077",
  phoneHref: "tel:+442843726077",
  mobile: "07912 175338",
  mobileHref: "tel:+447912175338",
  email: "info@tollyrose.com",
  emailHref: "mailto:info@tollyrose.com",
  website: "https://www.tollyrose.com/",
  websiteLabel: "tollyrose.com",
  lat: 54.225787,
  lon: -5.943944,
  checkIn: "16:00 to 18:00",
  checkOut: "11:00am",
  breakfastHours: "7:00am to 9:00am",
} as const;

export const trhImages = {
  hero: {
    jpg: "/media/concepts/tollyrose-country-house/tollymore-country-house-morning-garden.jpg",
    webp1265: "/media/concepts/tollyrose-country-house/tollymore-country-house-morning-garden-1265.webp",
    webp640: "/media/concepts/tollyrose-country-house/tollymore-country-house-morning-garden-640.webp",
    alt: "Sunlit stone country house and morning lawn bordered by mature trees near Tollymore Forest Park",
    caption: "AI-generated visualisation · Morning garden overlooking the Tollymore woodland edge",
  },
  detail: {
    jpg: "/media/concepts/tollyrose-country-house/mourne-view-super-king-guest-suite.jpg",
    webp1265: "/media/concepts/tollyrose-country-house/mourne-view-super-king-guest-suite-1265.webp",
    webp640: "/media/concepts/tollyrose-country-house/mourne-view-super-king-guest-suite-640.webp",
    alt: "Bright super king guest bedroom with crisp white linen and countryside views toward the Mournes",
    caption: "AI-generated visualisation · Super king en-suite guest room facing the County Down countryside",
  },
} as const;

export interface RoomTariff {
  id: string;
  name: string;
  configuration: string;
  aspect: string;
  nightlyRate: number | null;
  rateLabel: string;
  basis: string;
  detail: string;
}

export const rooms: readonly RoomTariff[] = [
  {
    id: "room-1",
    name: "Room 1",
    configuration: "Accessible Super King or Twin",
    aspect: "Countryside views",
    nightlyRate: 137.5,
    rateLabel: "£137.50",
    basis: "per night · 2 adults sharing",
    detail:
      "Full disabled-fitted bedroom and en-suite facilities with lift access, power shower, tea and coffee tray, hairdryer, flat-screen TV and Wi-Fi.",
  },
  {
    id: "room-2",
    name: "Room 2",
    configuration: "Spacious Super King, Twin or Family",
    aspect: "Generous floor space",
    nightlyRate: 137.5,
    rateLabel: "£137.50",
    basis: "per night · 2 adults sharing",
    detail:
      "Flexible super king, twin or family layout with en-suite power shower, tea and coffee facilities, hairdryer, flat-screen TV and Wi-Fi.",
  },
  {
    id: "room-3",
    name: "Room 3",
    configuration: "Garden-Facing Super King or Twin",
    aspect: "Garden outlook",
    nightlyRate: 137.5,
    rateLabel: "£137.50",
    basis: "per night · 2 adults sharing",
    detail:
      "Quiet outlook across the house lawns with super king or twin beds, en-suite power shower, tea and coffee tray, hairdryer, flat-screen TV and Wi-Fi.",
  },
  {
    id: "room-4",
    name: "Room 4",
    configuration: "Deluxe Super King or Twin",
    aspect: "Countryside views",
    nightlyRate: 147.5,
    rateLabel: "£147.50",
    basis: "per night · 2 adults sharing",
    detail:
      "Our deluxe guest room looking over the surrounding County Down fields, with en-suite power shower, tea and coffee tray, hairdryer, flat-screen TV and Wi-Fi.",
  },
  {
    id: "room-5",
    name: "Room 5",
    configuration: "Family Room (Sleeps up to 4)",
    aspect: "Ideal for families & walking groups",
    nightlyRate: 137.5,
    rateLabel: "£137.50",
    basis: "per night · 2 adults sharing",
    detail:
      "Spacious family accommodation sleeping up to four guests, with en-suite power shower, tea and coffee facilities, hairdryer, flat-screen TV and Wi-Fi.",
  },
  {
    id: "room-6",
    name: "Room 6",
    configuration: "Standard King or Twin",
    aspect: "Cosy B&B stay",
    nightlyRate: 133.0,
    rateLabel: "£133.00",
    basis: "per night · 2 adults sharing",
    detail:
      "Comfortable king or twin room with en-suite power shower, tea and coffee facilities, hairdryer, flat-screen TV and Wi-Fi.",
  },
  {
    id: "loft-apartment",
    name: "Self-Catering Loft Apartment",
    configuration: "Independent Self-Catering Stay",
    aspect: "Facing Tollymore Forest Park",
    nightlyRate: null,
    rateLabel: "Price on enquiry",
    basis: "self-catering stay",
    detail:
      "Private self-catering loft looking directly toward Tollymore Forest Park for longer breaks, families and walking parties.",
  },
] as const;

export const houseHighlights = [
  {
    term: "Home-cooked breakfast (7:00am to 9:00am)",
    detail:
      "Full Tollyrose Fry or continental spread cooked fresh to order, with vegetarian, vegan and gluten-free options arranged the evening before.",
  },
  {
    term: "Full disabled access",
    detail:
      "Equipped with a full passenger lift alongside dedicated disabled-fitted bedroom and bathroom facilities in Room 1.",
  },
  {
    term: "Built for Mourne days out",
    detail:
      "Private on-site parking, secure bike storage for Tollymore and Castlewellan trails, a guest lounge and a sunlit garden patio.",
  },
  {
    term: "Check-in & departure",
    detail:
      "Arrival between 16:00 and 18:00, with departure by 11:00am. Call Helen directly if you expect an earlier or later check-in.",
  },
] as const;

export const breakfastOptions = [
  "Full Tollyrose Fry",
  "Continental",
  "Vegetarian / Vegan / Gluten-Free",
] as const;

export const trhMapMarkers: MapMarker[] = [
  {
    name: "Tollymore Forest Park",
    lon: -5.9412,
    lat: 54.2195,
    note: "On our doorstep",
    side: "r",
  },
  {
    name: "Trassey Valley",
    lon: -5.989,
    lat: 54.205,
    note: "5 mins to Mourne trailhead",
    side: "l",
  },
  {
    name: "Castlewellan Forest Park",
    lon: -5.951,
    lat: 54.261,
    note: "5 mins north",
    side: "t",
  },
  {
    name: "Newcastle & Royal County Down",
    lon: -5.885,
    lat: 54.216,
    note: "5 mins east",
    side: "r",
  },
];
