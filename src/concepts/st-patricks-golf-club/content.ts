import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export interface SpgRateCategory {
  id: string;
  label: string;
  weekdayPrice: number;
  weekendPrice: number;
  fixedWeekendOnly?: boolean;
  note: string;
}

export interface SpgExtraOption {
  id: string;
  label: string;
}

export interface SpgFacility {
  title: string;
  detail: string;
}

export interface SpgMembershipTier {
  name: string;
  price: string;
  cadence: string;
  summary: string;
}

export interface SpgQuote {
  text: string;
  author: string;
}

export const business = {
  name: "St Patrick's Golf Club",
  town: "Downpatrick",
  founded: "12 October 1929",
  formerName: "Downpatrick Golf Club",
  address: "43 Saul Road, Downpatrick, Co. Down, BT30 6PA",
  phone: "+44 (0) 28 4461 5947",
  phoneHref: "tel:+442844615947",
  email: "pro@stpatricksgolfclub.com",
  hours: "Monday to Sunday, 8:00am to 9:00pm",
  website: "https://www.stpatricksgolfclub.com/",
  websiteLabel: "stpatricksgolfclub.com",
  lat: 54.335462,
  lon: -5.696756,
};

export const spgImages = {
  hero: {
    jpg: "/media/concepts/st-patricks-golf-club/downpatrick-parkland-fairway-mourne-views.jpg",
    webp1265:
      "/media/concepts/st-patricks-golf-club/downpatrick-parkland-fairway-mourne-views-1265.webp",
    webp640:
      "/media/concepts/st-patricks-golf-club/downpatrick-parkland-fairway-mourne-views-640.webp",
    alt: "Sweeping 18-hole parkland fairway at St Patrick's Golf Club in Downpatrick looking out towards the Mourne Mountains and Strangford Lough",
    caption:
      "AI-generated visualisation · Downpatrick parkland fairways framed by views of the Mourne Mountains and Strangford Lough.",
  },
  detail: {
    jpg: "/media/concepts/st-patricks-golf-club/clubhouse-pro-shop-putting-green-morning.jpg",
    webp1265:
      "/media/concepts/st-patricks-golf-club/clubhouse-pro-shop-putting-green-morning-1265.webp",
    webp640:
      "/media/concepts/st-patricks-golf-club/clubhouse-pro-shop-putting-green-morning-640.webp",
    alt: "Morning sunlight across the practice putting green outside the clubhouse and Pro Shop on Saul Road in Downpatrick",
    caption:
      "AI-generated visualisation · Practice putting green beside the clubhouse and Pro Shop on Saul Road.",
  },
};

export const clubFacilities: SpgFacility[] = [
  {
    title: "PGA Professional & Pro Shop",
    detail:
      "Onsite PGA Professional Charlie Bell oversees club coaching, custom fitting and a fully stocked Pro Shop for members and visiting fourballs.",
  },
  {
    title: "Trackman Simulator Hire",
    detail:
      "Bookable indoor Trackman Simulator sessions for swing analysis, gapping checks and winter practice right at the clubhouse.",
  },
  {
    title: "Buggy & Local Caddie Hire",
    detail:
      "Ride-on buggies and experienced local caddies available by prior arrangement with the Pro Shop team.",
  },
  {
    title: "Clubhouse Restaurant",
    detail:
      "Open daily from 8:00am to 9:00pm for pre-round coffee, society dining and post-round meals overlooking the parkland course.",
  },
];

export const greenFeeCategories: SpgRateCategory[] = [
  {
    id: "visitor",
    label: "Visitor",
    weekdayPrice: 100,
    weekendPrice: 120,
    note: "£100 weekday / £120 weekend · Basic insurance included",
  },
  {
    id: "golf-ireland",
    label: "Golf Ireland Member",
    weekdayPrice: 40,
    weekendPrice: 50,
    note: "£40 weekday / £50 weekend · Affiliated members",
  },
  {
    id: "society",
    label: "Society Package",
    weekdayPrice: 45,
    weekendPrice: 49,
    note: "£45 weekday / £49 weekend · Visiting groups & societies",
  },
  {
    id: "junior",
    label: "Junior",
    weekdayPrice: 15,
    weekendPrice: 20,
    note: "£15 weekday / £20 weekend · Junior visitors",
  },
  {
    id: "play-three",
    label: "Play 3 Local Courses (£195)",
    weekdayPrice: 195,
    weekendPrice: 195,
    fixedWeekendOnly: true,
    note: "£195 weekend pass · Three County Down courses",
  },
];

export const extraOptions: SpgExtraOption[] = [
  { id: "buggy", label: "Reserve a buggy" },
  { id: "caddie", label: "Local caddie enquiry" },
  { id: "trackman", label: "Trackman Simulator session" },
];

export const membershipTiers: SpgMembershipTier[] = [
  {
    name: "7 Day Adult Member (30+)",
    price: "£1,248.50",
    cadence: "per year",
    summary:
      "Full seven-day playing rights across the 18-hole parkland course, including Golf Ireland membership, course insurance, club levies and member discounts.",
  },
  {
    name: "5 Day Adult Member (30+)",
    price: "£1,081.50",
    cadence: "per year",
    summary:
      "Weekday playing membership with Golf Ireland affiliation, course insurance, club levies and member clubhouse discounts included.",
  },
];

export const visitorQuotes: SpgQuote[] = [
  {
    text: "Great course in great condition. Very friendly staff. If you haven't played it yet, do yourself a favour and get to St. Patrick's golf club.",
    author: "Raymond Donnan",
  },
  {
    text: "Superb place to play golf. Fantastic greens, beautiful views. The Mourne Mountains and the Isle of Man on one side, Scrabo Tower and Strangford Lough",
    author: "Emmett Curran",
  },
];

export const spgMapMarkers: MapMarker[] = [
  {
    name: "St Patrick's Golf Club",
    lon: -5.696756,
    lat: 54.335462,
    note: "43 Saul Road · BT30 6PA",
    side: "r",
  },
  {
    name: "Downpatrick Centre",
    lon: -5.7165,
    lat: 54.3285,
    note: "5 min drive",
    side: "l",
  },
  {
    name: "Strangford Lough",
    lon: -5.62,
    lat: 54.385,
    note: "Panoramic north-east view",
    side: "t",
  },
  {
    name: "Ardglass Coast",
    lon: -5.6095,
    lat: 54.2621,
    note: "15 min south-east",
    side: "b",
  },
];
