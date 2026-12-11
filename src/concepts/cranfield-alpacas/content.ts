import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const CFA_CONTACT = {
  businessName: "Cranfield Alpacas",
  address: "35-37 Cranfield Road, Kilkeel, BT34 4LJ",
  addressLines: ["35-37 Cranfield Road", "Kilkeel", "BT34 4LJ"],
  phone: "07568 537779",
  phoneHref: "tel:+447568537779",
  email: "enquiries@cranfieldalpacas.com",
  emailHref: "mailto:enquiries@cranfieldalpacas.com",
  lat: 54.0296,
  lon: -6.0598,
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Cranfield+Alpacas+35-37+Cranfield+Road+Kilkeel+BT34+4LJ",
};

export type CfaExperienceId =
  | "beach-trek"
  | "field-walk"
  | "adventure-trail"
  | "meet-mingle"
  | "private-trek";

/** Where the experience happens: used to match the beach-or-farm choice. */
export type CfaSetting = "beach" | "farm" | "arranged";

export interface CfaExperience {
  id: CfaExperienceId;
  name: string;
  duration: string;
  setting: CfaSetting;
  settingLabel: string;
  /** Our published rules, shown as they stand before a group is chosen. */
  rules: string[];
  /** Product-page prices only. An empty list means "ask us". */
  prices: string[];
}

export const CFA_EXPERIENCES: CfaExperience[] = [
  {
    id: "beach-trek",
    name: "Alpaca Beach Trekking",
    duration: "Around 1.5 to 2 hours",
    setting: "beach",
    settingLabel: "Cranfield beach",
    rules: [
      "For ages 7 and over. Children need to be 12 or over to lead an alpaca, with a ticketed adult.",
      "No prams or pushchairs, and not suitable for wheelchairs.",
      "Refreshments are included.",
    ],
    prices: [
      "£35 per adult leading one alpaca",
      "£10 per additional guest",
      "£70 family ticket: 2 adults, 2 children and 2 alpacas",
    ],
  },
  {
    id: "field-walk",
    name: "Alpaca Field Walk",
    duration: "About 60 minutes",
    setting: "farm",
    settingLabel: "On the farm",
    rules: [
      "The walk we recommend for under-7s.",
      "All children come with a paying adult.",
      "Two guests share one alpaca. Not suitable for wheelchairs; prams can be parked at your picnic table.",
    ],
    prices: ["£30 per ticket: up to 2 guests sharing 1 alpaca", "£10 per additional guest"],
  },
  {
    id: "adventure-trail",
    name: "Alpaca Adventure Trail",
    duration: "About 75 minutes",
    setting: "farm",
    settingLabel: "On the farm",
    rules: [
      "Suitable for all ages.",
      "Suitable for wheelchairs.",
      "Runs in seasonal editions, such as Easter and autumn.",
    ],
    prices: [
      "£12.50 per adult or child aged 2 and over",
      "£5 per baby under 2",
      "£40 family of 4",
    ],
  },
  {
    id: "meet-mingle",
    name: "Alpaca Meet & Mingle",
    duration: "About 45 minutes",
    setting: "farm",
    settingLabel: "On the farm",
    rules: [
      "Suitable for all ages.",
      "Suitable for wheelchairs and anyone with mobility issues.",
    ],
    prices: [],
  },
  {
    id: "private-trek",
    name: "Private Alpaca Trekking",
    duration: "2 hours",
    setting: "arranged",
    settingLabel: "Arranged with us",
    rules: [
      "Up to 6 guests with 6 alpacas.",
      "Refreshments and a gift are included.",
      "Beach terrain is not suitable for wheelchairs; we arrange the date and time with you directly.",
    ],
    prices: ["£250 per private trek"],
  },
];

export interface CfaAgeBand {
  id: "u2" | "2-6" | "7-11" | "12-17" | "adult";
  label: string;
  /** Youngest possible age in the band, used against the published age rules. */
  min: number;
  phrase: string;
}

export const CFA_AGE_BANDS: CfaAgeBand[] = [
  { id: "u2", label: "Under 2", min: 0, phrase: "youngest under 2" },
  { id: "2-6", label: "2 to 6", min: 2, phrase: "youngest aged 2 to 6" },
  { id: "7-11", label: "7 to 11", min: 7, phrase: "youngest aged 7 to 11" },
  { id: "12-17", label: "12 to 17", min: 12, phrase: "youngest aged 12 to 17" },
  { id: "adult", label: "Adults", min: 18, phrase: "all adults" },
];

export interface CfaChoice {
  id: string;
  label: string;
}

export const CFA_WHEEL_CHOICES: CfaChoice[] = [
  { id: "no", label: "No" },
  { id: "yes", label: "Yes" },
];

export const CFA_SETTING_CHOICES: CfaChoice[] = [
  { id: "beach", label: "The beach" },
  { id: "farm", label: "The farm" },
  { id: "either", label: "Either" },
];

export interface CfaHerdMember {
  name: string;
  image: string;
  inOurWords: string;
  alt: string;
}

export const CFA_HERD: CfaHerdMember[] = [
  {
    name: "Albert",
    image: "/media/concepts/cranfield-alpacas/albert.jpg",
    inOurWords: "A bit of attitude and thinks he should be the boss.",
    alt: "Charcoal-grey alpaca in a coastal meadow chewing a stem of grass",
  },
  {
    name: "Wilbur",
    image: "/media/concepts/cranfield-alpacas/wilbur.jpg",
    inOurWords: "Our shy boy.",
    alt: "Fluffy cream-white alpaca peeking gently toward the camera in a sunlit field",
  },
  {
    name: "Hugo",
    image: "/media/concepts/cranfield-alpacas/hugo.jpg",
    inOurWords: "Handsome Hugo, our pin-up boy.",
    alt: "Warm caramel-apricot alpaca with a fluffy topknot standing in golden coastal light",
  },
];

export interface CfaVisitRule {
  title: string;
  detail: string;
}

export const CFA_VISIT_RULES: CfaVisitRule[] = [
  {
    title: "Book before you travel",
    detail: "All of our experiences have to be pre-booked in advance.",
  },
  {
    title: "Arrive 10 minutes early",
    detail: "Please be with us 10 minutes before your start time.",
  },
  {
    title: "Dress for outdoors",
    detail: "Outdoor clothing and sensible waterproof footwear. Bring sunscreen too.",
  },
  {
    title: "Leave pets at home",
    detail: "No pets on the farm or on the walks, please.",
  },
  {
    title: "Turn up at the black gates",
    detail: "Follow the concrete lane from the black wrought-iron gates to our on-site parking beside the pink house. Avoid dirt-lane sat-nav shortcuts (what3words: calendars.currently.described).",
  },
  {
    title: "Facilities and pop-up shop",
    detail: "Accessible toilets and parking for cars, minibuses and coaches are on site. Our pop-up shop accepts cash only.",
  },
];

export const CFA_VOUCHERS: string[] = ["£25", "£50"];

export const CFA_SEASONAL: string[] = [
  "Easter Alpaca Experiences",
  "Autumnfest (October)",
  "Alpaca Christmasfest",
];

export const CFA_ENQUIRY_TOPICS: string[] = [
  ...CFA_EXPERIENCES.map((experience) => experience.name),
  "Alpaca Christmasfest",
  "Gift vouchers",
  "Not sure yet",
];

export const CFA_MAP_MARKERS: MapMarker[] = [
  { name: "Kilkeel", lon: -6.005, lat: 54.0625, note: "Nearest town", side: "r" },
  { name: "Annalong", lon: -5.899, lat: 54.108, note: "Up the coast on the A2", side: "l" },
  { name: "Rostrevor", lon: -6.201, lat: 54.101, note: "Along the lough shore", side: "r" },
  { name: "Warrenpoint", lon: -6.253, lat: 54.099, note: "Head of the lough", side: "l" },
];
