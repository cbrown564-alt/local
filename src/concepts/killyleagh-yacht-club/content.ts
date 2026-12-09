import type { SpecimenGroup } from "../_shell/SpecimenSheet.astro";

export const kycDetails = {
  businessName: "Killyleagh Yacht Club",
  address: "22 Cuan Beach, Killyleagh, Downpatrick, Co. Down, BT30 9QU",
  shortAddress: "22 Cuan Beach, Killyleagh, BT30 9QU",
  motto: "We're For Sail",
  emails: {
    general: "info@killyleaghyachtclub.co.uk",
    membership: "membership@killyleaghyachtclub.co.uk",
    secretary: "secretary@killyleaghyachtclub.co.uk",
    sailingSec: "sailingsec@killyleaghyachtclub.co.uk",
  },
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Killyleagh+Yacht+Club+22+Cuan+Beach+Killyleagh+BT30+9QU",
  coords: {
    lat: 54.394801,
    lon: -5.647711,
  },
};

export interface ClubTab {
  id: string;
  label: string;
  heading: string;
  summary: string;
  enquiryTopic: string;
  rows: {
    term: string;
    value: string;
    detail: string;
  }[];
  footnote?: string;
}

export const clubProgramTabs: ClubTab[] = [
  {
    id: "membership",
    label: "Membership tiers",
    heading: "Annual subscriptions for boat owners, crew, social and junior members.",
    summary:
      "Join around 400 members on the south-western shores of Strangford Lough. All new members complete the club Child Protection Declaration upon joining.",
    enquiryTopic: "Membership application",
    rows: [
      {
        term: "Boat Owner",
        value: "£270 / year",
        detail: "Full annual membership for boat owners sailing and racing from Cuan Beach.",
      },
      {
        term: "Crew Member",
        value: "£135 / year",
        detail: "Annual sailing membership for regular keelboat and dinghy crew.",
      },
      {
        term: "Social Member",
        value: "£50 / year",
        detail: "Club community membership supporting Killyleagh Yacht Club ashore.",
      },
      {
        term: "18 to 25",
        value: "£40 / year",
        detail: "Young adult annual subscription for sailors aged 18 to 25.",
      },
      {
        term: "Junior",
        value: "£25 / year",
        detail: "Youth annual membership linking into Monday Junior Sailing and RYA training.",
      },
    ],
    footnote: "All new members complete the Child Protection Declaration as part of joining KYC.",
  },
  {
    id: "racing",
    label: "Racing & Squib 2026",
    heading: "Club racing, social sailing and championship events on Strangford Lough.",
    summary:
      "Killyleagh was the first town to organise a regatta on Strangford Lough, with the earliest recorded regatta dating back to 1853.",
    enquiryTopic: "Club racing & Squib Nationals 2026",
    rows: [
      {
        term: "Squib Irish National Championship 2026",
        value: "2026 Championship",
        detail: "Hosted on Strangford Lough waters from Killyleagh Yacht Club at Cuan Beach.",
      },
      {
        term: "Club Racing & Social Sailing",
        value: "Strangford Lough",
        detail: "Regular on-water club racing alongside welcoming social sailing for members.",
      },
      {
        term: "Beattie Cup",
        value: "Club regatta fixture",
        detail: "Established Strangford sailing fixture forming part of the club racing calendar.",
      },
      {
        term: "Sailing enquiries",
        value: "sailingsec@killyleaghyachtclub.co.uk",
        detail: "Reach the Sailing Secretary directly for racing classes, regatta notices and crew introductions.",
      },
    ],
  },
  {
    id: "youth",
    label: "Junior & RYA training",
    heading: "RYA accredited youth sailing running for over twenty years.",
    summary:
      "As a Royal Yachting Association (RYA) accredited club, Killyleagh Yacht Club introduces young sailors of all abilities to dinghy sailing on Strangford Lough.",
    enquiryTopic: "Monday Junior Sailing & RYA Summer Courses",
    rows: [
      {
        term: "Monday Junior Sailing Sessions",
        value: "Over 20 years",
        detail: "Weekly junior sessions welcoming young sailors of all abilities onto the water.",
      },
      {
        term: "RYA Summer Sailing Courses",
        value: "RYA Youth Scheme",
        detail: "Structured summer courses working towards RYA Youth Sailing Scheme certificates.",
      },
      {
        term: "Strangford Lough Youth Series",
        value: "Inter-club series",
        detail: "Youth dinghy racing series connecting junior sailors across Strangford Lough clubs.",
      },
      {
        term: "Safeguarding",
        value: "Child Protection Declaration",
        detail: "Every new club member completes the club Child Protection Declaration.",
      },
    ],
  },
];

export const clubHeritageLedger = [
  {
    term: "We're For Sail",
    detail:
      "Around 400 members sailing from 22 Cuan Beach on the south-western shores of Strangford Lough.",
  },
  {
    term: "First regatta in 1853",
    detail:
      "Killyleagh was the first town to organise a regatta on Strangford Lough, recorded back to 1853.",
  },
  {
    term: "RYA accredited training",
    detail:
      "Monday Junior Sailing Sessions for over 20 years plus RYA Summer Sailing Courses awarding RYA Youth Sailing Scheme certificates.",
  },
  {
    term: "Championship & club racing",
    detail:
      "Home to the Squib Irish National Championship 2026, Club Racing, social sailing, Beattie Cup and Strangford Lough Youth Series.",
  },
];

export const kycGuideGroups: SpecimenGroup[] = [
  {
    id: "membership-tiers",
    label: "Membership Tiers",
    items: [
      {
        name: "Boat Owner",
        note: "Annual subscription for boat owners. All new members complete the Child Protection Declaration.",
        meta: "£270 / year",
      },
      {
        name: "Crew Member",
        note: "Annual subscription for crew sailing across club keelboats and dinghies.",
        meta: "£135 / year",
      },
      {
        name: "Social Member",
        note: "Annual social membership at Cuan Beach, Killyleagh.",
        meta: "£50 / year",
      },
      {
        name: "18 to 25 Member",
        note: "Reduced annual subscription for members aged 18 to 25.",
        meta: "£40 / year",
      },
      {
        name: "Junior Member",
        note: "Annual junior subscription linking into youth sailing and RYA courses.",
        meta: "£25 / year",
      },
    ],
  },
  {
    id: "rya-youth",
    label: "Monday Junior & RYA Courses",
    items: [
      {
        name: "Monday Junior Sailing Sessions",
        note: "Running for over 20 years at Killyleagh Yacht Club for young sailors of all abilities.",
        meta: "All abilities",
      },
      {
        name: "RYA Summer Sailing Courses",
        note: "RYA accredited summer training leading to RYA Youth Sailing Scheme certificates.",
        meta: "RYA accredited",
      },
      {
        name: "Strangford Lough Youth Series",
        note: "Youth racing series shared across Strangford Lough.",
        meta: "Youth racing",
      },
    ],
  },
  {
    id: "racing-squib",
    label: "Club Racing & Squib Nationals 2026",
    items: [
      {
        name: "Squib Irish National Championship 2026",
        note: "National championship sailing hosted on the south-western shores of Strangford Lough.",
        meta: "2026",
      },
      {
        name: "Club Racing, Social Sailing & Beattie Cup",
        note: "Active lough racing and social sailing rooted in Killyleagh's regatta heritage since 1853.",
        meta: "Since 1853",
      },
    ],
  },
  {
    id: "contacts",
    label: "Club Contacts",
    items: [
      {
        name: "Clubhouse Address",
        note: "22 Cuan Beach, Killyleagh, Downpatrick, Co. Down, BT30 9QU.",
        meta: "Cuan Beach",
      },
      {
        name: "Membership & General Enquiries",
        note: "Membership: membership@killyleaghyachtclub.co.uk · General: info@killyleaghyachtclub.co.uk.",
        meta: "Direct email",
      },
      {
        name: "Club Officers",
        note: "Honorary Secretary: secretary@killyleaghyachtclub.co.uk · Sailing Secretary: sailingsec@killyleaghyachtclub.co.uk.",
        meta: "Committee",
      },
    ],
  },
];

export const kycMapMarkers = [
  {
    name: "Killyleagh Castle",
    lat: 54.4021,
    lon: -5.6542,
    note: "Overlooking Killyleagh town",
    side: "l" as const,
  },
  {
    name: "Strangford Lough",
    lat: 54.435,
    lon: -5.61,
    note: "Club racing waters",
    side: "t" as const,
  },
  {
    name: "Delamont Country Park",
    lat: 54.3822,
    lon: -5.6618,
    note: "South shore parkland",
    side: "b" as const,
  },
  {
    name: "Downpatrick",
    lat: 54.3282,
    lon: -5.7165,
    note: "10 mins south-west",
    side: "l" as const,
  },
];
