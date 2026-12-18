import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Nine Squared",
  tagline: "Coffee. Community. Culture.",
  town: "Newry",
  address: "81 Monaghan Street, Newry, Co. Down, BT35 8AY",
  shortAddress: "81 Monaghan Street, Newry",
  sisterAddress: "33 Queen Street, Belfast, BT1 6EA",
  sisterShortAddress: "33 Queen Street, Belfast",
  founders: "Sean McDonnell & Neil Cole",
  roaster: "Origin Coffee",
  designer: "Aoife Mulvenna of FADA",
  generalEmail: "sean@ninesquared.co.uk",
  generalEmailHref: "mailto:sean@ninesquared.co.uk",
  secondaryGeneralEmail: "cassie@ninesquared.co.uk",
  secondaryGeneralEmailHref: "mailto:cassie@ninesquared.co.uk",
  eventsEmail: "neil@ninesquared.co.uk",
  eventsEmailHref: "mailto:neil@ninesquared.co.uk",
  website: "https://www.ninesquaredcoffee.com/",
  websiteLabel: "ninesquaredcoffee.com",
  lat: 54.16701,
  lon: -6.34218,
} as const;

export const nsqImages = {
  hero: {
    jpg: "/media/concepts/nine-squared-coffee/newry-industrial-specialty-coffee-bar.jpg",
    webp1265: "/media/concepts/nine-squared-coffee/newry-industrial-specialty-coffee-bar-1265.webp",
    webp640: "/media/concepts/nine-squared-coffee/newry-industrial-specialty-coffee-bar-640.webp",
    alt: "Industrial speciality coffee bar in Newry with exposed steel, warm concrete counter, espresso machine and soft morning light",
    caption: "AI-generated visualisation · Industrial speciality espresso bar and Third Place seating on Monaghan Street",
  },
  detail: {
    jpg: "/media/concepts/nine-squared-coffee/origin-espresso-pour-over-bar.jpg",
    webp1265: "/media/concepts/nine-squared-coffee/origin-espresso-pour-over-bar-1265.webp",
    webp640: "/media/concepts/nine-squared-coffee/origin-espresso-pour-over-bar-640.webp",
    alt: "Close view of a precision espresso extraction and hand-poured filter coffee bar with ceramic cups and scales",
    caption: "AI-generated visualisation · Dialled-in Origin Coffee espresso and pour-over service bar",
  },
} as const;

export interface CraftPillar {
  number: string;
  label: string;
  title: string;
  body: string;
}

export const craftPillars: readonly CraftPillar[] = [
  {
    number: "01",
    label: "Third Place Ethos",
    title: "Coffee. Community. Culture.",
    body: "Co-founded by independent coffee specialist Sean McDonnell and marketing strategist Neil Cole as an intentional Third Place between home and work — built for lingering conversations, creative meetups and morning regulars.",
  },
  {
    number: "02",
    label: "Roaster Partnership",
    title: "Proudly pouring Origin Coffee — no bad cups.",
    body: "Every espresso shot and filter pour follows one house rule: no bad cups. We calibrate Origin Coffee beans throughout the day for clean sweetness, balanced body and consistent texture from first pour to close.",
  },
  {
    number: "03",
    label: "Architecture & Atmosphere",
    title: "Designed with Aoife Mulvenna of FADA.",
    body: "Playful yet refined, industrial yet inviting — raw concrete and crisp dark metalwork balanced with warm timber tones, clear sightlines to the bar and light spilling in from the rear courtyard.",
  },
] as const;

export interface SpaceHighlight {
  id: string;
  tag: string;
  title: string;
  summary: string;
  purposeId: "events-space" | "creative-shoot" | "run-club";
}

export const spaceHighlights: readonly SpaceHighlight[] = [
  {
    id: "warehouse-courtyard",
    tag: "Events & Pop-Ups",
    title: "Industrial Warehouse & Courtyard",
    summary:
      "Tucked behind the courtyard with open-plan industrial character and rooftop terrace access for community gatherings, brand launches and private evening events.",
    purposeId: "events-space",
  },
  {
    id: "creative-shoots",
    tag: "Production & Studio",
    title: "Photographers, Videographers & Creative Shoots",
    summary:
      "Textured concrete, FADA interior detailing and shifting daylight make the coffee bar, warehouse and rooftop terrace a natural set for editorial campaigns and lookbooks.",
    purposeId: "creative-shoot",
  },
  {
    id: "community-collectives",
    tag: "Movement & Collectives",
    title: "Run Clubs, CrossFit Groups & Community Collectives",
    summary:
      "Post-run flat whites, club debriefs and weekend social start lines — welcoming Newry and Belfast run clubs, CrossFit crews and independent community groups.",
    purposeId: "run-club",
  },
] as const;

export interface LocationEntry {
  id: "newry" | "belfast";
  label: string;
  city: string;
  address: string;
  summary: string;
}

export const locations: readonly LocationEntry[] = [
  {
    id: "newry",
    label: "Newry — 81 Monaghan Street",
    city: "Newry",
    address: "81 Monaghan Street, Newry, Co. Down, BT35 8AY",
    summary: "Flagship Newry coffee house with rear courtyard, industrial warehouse space and rooftop terrace.",
  },
  {
    id: "belfast",
    label: "Belfast — 33 Queen Street",
    city: "Belfast",
    address: "33 Queen Street, Belfast, BT1 6EA",
    summary: "Sister city-centre coffee bar pouring Origin Coffee in the heart of Belfast.",
  },
] as const;

export interface EnquiryRoute {
  id: "events-space" | "creative-shoot" | "run-club" | "general";
  label: string;
  shortTitle: string;
  recipientName: string;
  recipientEmail: string;
  ccNote: string;
  promptHint: string;
}

export const enquiryRoutes: readonly EnquiryRoute[] = [
  {
    id: "events-space",
    label: "Events, Warehouse or Courtyard Space Booking",
    shortTitle: "Warehouse & Courtyard Space",
    recipientName: "Neil Cole · Marketing, Press & Space Bookings",
    recipientEmail: "neil@ninesquared.co.uk",
    ccNote: "Handled directly by Neil Cole for warehouse, courtyard, rooftop terrace and event bookings.",
    promptHint: "Preferred date, estimated group size, warehouse or rooftop terrace requirements",
  },
  {
    id: "creative-shoot",
    label: "Photography & Videography Shoot",
    shortTitle: "Creative Shoot Booking",
    recipientName: "Neil Cole · Marketing, Press & Space Bookings",
    recipientEmail: "neil@ninesquared.co.uk",
    ccNote: "Direct press and location-shoot coordination for photographers, videographers and creative teams.",
    promptHint: "Shoot date, crew size, lighting/access window and areas required",
  },
  {
    id: "run-club",
    label: "Run Club or CrossFit Community Meetup",
    shortTitle: "Community Collective Meetup",
    recipientName: "Neil Cole · Marketing, Press & Space Bookings",
    recipientEmail: "neil@ninesquared.co.uk",
    ccNote: "Coordinating start/finish coffee meetups for run clubs, CrossFit groups and local collectives.",
    promptHint: "Club name, regular day/time and approximate runner or member headcount",
  },
  {
    id: "general",
    label: "General Enquiry or Barista Careers",
    shortTitle: "General & Barista Careers",
    recipientName: "Sean McDonnell · General Enquiries & Barista Team",
    recipientEmail: "sean@ninesquared.co.uk",
    ccNote: "General enquiries are handled by Sean (sean@ninesquared.co.uk) and Cassie (cassie@ninesquared.co.uk). Full barista training provided — no prior barista experience required.",
    promptHint: "Your question, wholesale/coffee query, or availability to join the barista team",
  },
] as const;

export const nsqMapMarkers: MapMarker[] = [
  {
    name: "Newry Canal & Quays",
    lon: -6.3372,
    lat: 54.1725,
    note: "3 mins east",
    side: "r",
  },
  {
    name: "Hill Street",
    lon: -6.3388,
    lat: 54.1762,
    note: "4 mins northeast",
    side: "t",
  },
  {
    name: "Newry Train Station",
    lon: -6.3622,
    lat: 54.1912,
    note: "6 mins northwest",
    side: "l",
  },
  {
    name: "A1 Belfast–Dublin Corridor",
    lon: -6.352,
    lat: 54.148,
    note: "Direct link to Belfast sister site",
    side: "b",
  },
];
