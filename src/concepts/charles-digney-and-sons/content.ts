import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const CDS_CONTACT = {
  businessName: "Charles Digney & Sons",
  trade: "Funeral Directors",
  fullName: "Charles Digney & Sons Funeral Directors",
  established: "1976",
  phone: "028 3025 1220",
  phoneHref: "tel:02830251220",
  email: "info@charlesdigneyandsons.com",
  address: "4 & 4a Sugar House Quay, Newry, Co. Down BT35 6HZ",
  shortAddress: "4 & 4a Sugar House Quay, Newry BT35 6HZ",
  lat: 54.1789,
  lon: -6.3369,
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Charles+Digney+%26+Sons+Funeral+Directors+4+Sugar+House+Quay+Newry+BT35+6HZ",
};

export interface Office {
  id: "newry" | "banbridge";
  town: string;
  lines: string[];
  phone: string;
  phoneHref: string;
  hours: string;
  mapsHref: string;
}

export const CDS_OFFICES: Office[] = [
  {
    id: "newry",
    town: "Newry",
    lines: ["4 & 4a Sugar House Quay", "Newry, Co. Down", "BT35 6HZ"],
    phone: "028 3025 1220",
    phoneHref: "tel:02830251220",
    hours: "Monday to Friday, 9am to 5pm, or by arrangement",
    mapsHref: CDS_CONTACT.mapsHref,
  },
  {
    id: "banbridge",
    town: "Banbridge",
    lines: ["7 Old Kenlis Street", "Banbridge", "BT32 3BD"],
    phone: "028 4066 9549",
    phoneHref: "tel:02840669549",
    hours: "Monday to Friday, 9am to 5pm",
    mapsHref:
      "https://www.google.com/maps/search/?api=1&query=7+Old+Kenlis+Street+Banbridge+BT32+3BD",
  },
];

export interface NoteOption {
  id: string;
  label: string;
  /** How the choice reads in the notes, when it differs from the label. */
  noted?: string;
  detail?: string;
}

export interface NoteStep {
  id: "type" | "committal" | "service" | "wake" | "extras";
  short: string;
  question: string;
  help: string;
  summaryLabel: string;
  options: NoteOption[];
}

/** Steps one to four are single-choice. Step five is a set of checkboxes. */
export const CDS_NOTE_STEPS: NoteStep[] = [
  {
    id: "type",
    short: "Type of funeral",
    question: "What type of funeral are you thinking of?",
    help: "These are the three types of funeral on our Standardised Price List. If you are unsure what any of them means, we will explain when we talk.",
    summaryLabel: "Type of funeral",
    options: [
      { id: "attended", label: "Attended funeral" },
      { id: "unattended-burial", label: "Unattended burial" },
      { id: "unattended-cremation", label: "Unattended cremation" },
      { id: "unsure", label: "We are not sure yet", noted: "Not sure yet" },
    ],
  },
  {
    id: "committal",
    short: "Burial or cremation",
    question: "Burial or cremation?",
    help: "Leave this for now if it has not been decided.",
    summaryLabel: "Burial or cremation",
    options: [
      { id: "burial", label: "Burial" },
      { id: "cremation", label: "Cremation" },
      { id: "undecided", label: "Not decided yet" },
    ],
  },
  {
    id: "service",
    short: "The service",
    question: "What kind of service would suit?",
    help: "We arrange funeral services of all faiths and cultures.",
    summaryLabel: "The service",
    options: [
      { id: "religious", label: "A religious service" },
      { id: "non-religious", label: "A non-religious service" },
      { id: "unsure", label: "We are not sure yet", noted: "Not sure yet" },
    ],
  },
  {
    id: "wake",
    short: "The wake",
    question: "Where will the wake be?",
    help: "Our funeral home has a large rest room for family, private meeting rooms and ample car parking.",
    summaryLabel: "The wake",
    options: [
      { id: "home", label: "At home" },
      {
        id: "funeral-home",
        label: "At our funeral home, Sugar House Quay",
        noted: "At the funeral home, Sugar House Quay",
      },
      { id: "undecided", label: "Not decided yet" },
    ],
  },
  {
    id: "extras",
    short: "Other things to ask",
    question: "Is there anything else you would like us to arrange?",
    help: "Tick anything you would like to talk about. None of it is a commitment.",
    summaryLabel: "To ask about",
    options: [
      { id: "catering", label: "Catering" },
      { id: "musicians", label: "Musicians" },
      { id: "memorial-cards", label: "Memorial cards" },
      { id: "traffic-signs", label: "Traffic management signs at the wake house" },
    ],
  },
];

/** Two further requests offered on the last step, noted separately from the extra services. */
export const CDS_NOTE_REQUESTS: NoteOption[] = [
  {
    id: "price-list",
    label: "Ask for our current price list",
    noted: "Please send your current price list",
  },
  {
    id: "prepaid-plan",
    label: "Ask about a pre-paid funeral plan",
    noted: "A pre-paid funeral plan",
    detail:
      "Our plans are arranged through Golden Leaves, with your money held in a secure independent trust.",
  },
];

export interface Facility {
  title: string;
  detail?: string;
}

export const CDS_FACILITIES: Facility[] = [
  {
    title: "A large rest room",
    detail: "For family to view the remains of their loved one.",
  },
  {
    title: "Preparation facilities",
    detail: "Additional facilities for the preparation of the remains.",
  },
  { title: "Private meeting rooms" },
  { title: "Toilet and kitchen facilities" },
  {
    title: "Ample car parking",
    detail: "With 2 public car parks close by.",
  },
];

export interface EnquiryTopic {
  id: "funeral" | "price-list" | "prepaid-plan" | "other";
  label: string;
}

export const CDS_ENQUIRY_TOPICS: EnquiryTopic[] = [
  { id: "funeral", label: "Arrange a funeral" },
  { id: "price-list", label: "Ask for our current price list" },
  { id: "prepaid-plan", label: "Ask about a pre-paid funeral plan" },
  { id: "other", label: "Something else" },
];

export const CDS_MAP_MARKERS: MapMarker[] = [
  { name: "Bessbrook", lon: -6.393, lat: 54.196, note: "north-west", side: "t" },
  { name: "Camlough", lon: -6.405, lat: 54.179, note: "west", side: "l" },
  { name: "Warrenpoint", lon: -6.253, lat: 54.099, note: "via A2", side: "b" },
  { name: "Rathfriland", lon: -6.159, lat: 54.237, note: "north-east", side: "b" },
];
