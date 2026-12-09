import type { SpecimenGroup } from "../_shell/SpecimenSheet.astro";

export const margaretsDetails = {
  businessName: "Margaret's Cottage",
  address: "9 Castle Place, Ardglass, Co. Down, BT30 7TP",
  shortAddress: "9 Castle Place, Ardglass, BT30 7TP",
  phone: "028 4484 3328",
  phoneHref: "tel:+442844843328",
  email: "info@margarets-cottage.com",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Margaret%27s+Cottage+9+Castle+Place+Ardglass+BT30+7TP",
  coords: {
    lat: 54.258584,
    lon: -5.606684,
  },
};

export interface StayStyleTab {
  id: string;
  label: string;
  topicValue: string;
  heading: string;
  summary: string;
  details: {
    term: string;
    detail: string;
  }[];
}

export const stayStyleTabs: StayStyleTab[] = [
  {
    id: "couples",
    label: "Coastal getaways",
    topicValue: "Sea-view bedroom stay",
    heading: "A quiet Ardglass harbour retreat through the open stable door.",
    summary:
      "Step inside a historic former harbour office, lighthouse keeper's home and coastguards' cottage overlooking the water at Castle Place.",
    details: [
      {
        term: "Three guest bedrooms",
        detail:
          "Three newly refurbished bedrooms offering peaceful coastal comfort in the heart of Ardglass.",
      },
      {
        term: "Private en-suite & sea view",
        detail:
          "Every guest bedroom includes its own en-suite bathroom and views across the Ardglass coast.",
      },
      {
        term: "Personal harbourside welcome",
        detail:
          "An intimate, relaxed coastal stay tailored to couples looking to slow down beside the sea.",
      },
    ],
  },
  {
    id: "golfers",
    label: "Golf breaks",
    topicValue: "Golf group stay",
    heading: "Ideal coastal base right beside Ardglass Golf Club.",
    summary:
      "Well suited to visiting groups of golfers playing the links at Ardglass and exploring the County Down coast.",
    details: [
      {
        term: "Beside the links",
        detail:
          "Set on Castle Place just moments from Ardglass Golf Club and the harbour.",
      },
      {
        term: "Three en-suite rooms",
        detail:
          "Comfortably accommodates small golfing groups wanting private en-suite rooms with sea views.",
      },
      {
        term: "Direct stay arrangements",
        detail:
          "Contact Margaret's Cottage directly by telephone or email to discuss dates for your golfing party.",
      },
    ],
  },
  {
    id: "families",
    label: "Family get-togethers",
    topicValue: "Family stay & afternoon tea",
    heading: "Gather together by the harbour for a stay or private afternoon tea.",
    summary:
      "Bring family and friends together across three newly refurbished sea-view bedrooms or around the table for vintage afternoon tea.",
    details: [
      {
        term: "Intimate cottage setting",
        detail:
          "A welcoming coastal home with three private en-suite rooms for unhurried family weekends.",
      },
      {
        term: "Baked to order for 2 to 12",
        detail:
          "Pair your visit with a personalised Vintage Afternoon Tea prepared specifically for your table.",
      },
      {
        term: "Bespoke celebration cakes",
        detail:
          "Bespoke cake baking can be arranged in advance for birthdays, anniversaries and special gatherings.",
      },
    ],
  },
];

export const cottageHeritageLedger = [
  {
    term: "Historic harbour building",
    detail:
      "Formerly Ardglass's harbour office, lighthouse keeper's home and coastguards' cottage.",
  },
  {
    term: "Three refurbished rooms",
    detail:
      "Each bedroom is newly refurbished with its own private en-suite bathroom and coastal sea view.",
  },
  {
    term: "The open stable door",
    detail:
      "Enter through the open stable door at 9 Castle Place for a warm, personal Ardglass welcome.",
  },
];

export const teaAndBakingLedger = [
  {
    term: "Vintage Afternoon Tea",
    detail:
      "Baked to order for two to twelve guests, offering a personalised and intimate afternoon tea experience.",
  },
  {
    term: "Eating at Margaret's",
    detail:
      "Home-baked coastal hospitality served in the historic harbourside rooms at Castle Place.",
  },
  {
    term: "Bespoke cake baking",
    detail:
      "Made-to-order cakes baked for family occasions, celebrations and gatherings around Ardglass.",
  },
];

export const cottageGuideGroups: SpecimenGroup[] = [
  {
    id: "rooms",
    label: "3 Sea-View En-Suite Rooms",
    items: [
      {
        name: "Three newly refurbished guest bedrooms",
        note: "Thoughtfully restored inside the historic former harbour office, lighthouse keeper's home and coastguards' cottage.",
        meta: "9 Castle Place",
      },
      {
        name: "Private en-suite & sea view in every room",
        note: "All three guest bedrooms feature their own en-suite bathroom and direct views of the coast.",
        meta: "En-suite",
      },
      {
        name: "Direct availability & rates",
        note: "Telephone 028 4484 3328 or email info@margarets-cottage.com for current room availability and dates.",
        meta: "Book direct",
      },
    ],
  },
  {
    id: "afternoon-tea",
    label: "Vintage Afternoon Tea",
    items: [
      {
        name: "Baked to order for 2 to 12 guests",
        note: "Every vintage afternoon tea is prepared fresh to order as a personalised, intimate occasion.",
        meta: "2 to 12 guests",
      },
      {
        name: "Eating at Margaret's",
        note: "Step through the open stable door for unhurried harbourside hospitality with family or friends.",
        meta: "Advance booking",
      },
    ],
  },
  {
    id: "golf-coast",
    label: "Golf Breaks & Ardglass Coast",
    items: [
      {
        name: "Beside Ardglass Golf Club",
        note: "An ideal base for visiting groups of golfers playing the coastal links right beside Castle Place.",
        meta: "Golf groups",
      },
      {
        name: "Couples & family get-togethers",
        note: "Suited equally to quiet coastal escapes and small family weekends on the Lecale peninsula.",
        meta: "Ardglass harbour",
      },
    ],
  },
  {
    id: "bespoke-cakes",
    label: "Bespoke Cake Baking",
    items: [
      {
        name: "Made-to-order celebration cakes",
        note: "Bespoke cake baking tailored to your occasion, guest count and preferred flavours.",
        meta: "Baked to order",
      },
      {
        name: "Enquire in advance",
        note: "Share your occasion date and notes via info@margarets-cottage.com or 028 4484 3328.",
        meta: "Direct enquiry",
      },
    ],
  },
];

export const margaretsMapMarkers = [
  {
    name: "Ardglass Golf Club",
    lat: 54.2606,
    lon: -5.6038,
    note: "Right beside Castle Place",
    side: "t" as const,
  },
  {
    name: "Ardglass Harbour & Marina",
    lat: 54.2598,
    lon: -5.6088,
    note: "Harbourside steps away",
    side: "l" as const,
  },
  {
    name: "Jordan's Castle",
    lat: 54.2614,
    lon: -5.6109,
    note: "Historic Ardglass tower",
    side: "b" as const,
  },
  {
    name: "Strangford Village",
    lat: 54.3712,
    lon: -5.5578,
    note: "Coastal drive north",
    side: "r" as const,
  },
];
