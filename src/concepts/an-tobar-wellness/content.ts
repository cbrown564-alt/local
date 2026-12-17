export const business = {
  name: "An Tobar Wellness Centre",
  shortName: "An Tobar",
  town: "Silverbridge",
  county: "County Armagh",
  address: "35 Silverbridge Road, Silverbridge, Newry, BT35 9LG",
  postcode: "BT35 9LG",
  lat: 54.103383,
  lon: -6.52829,
  phone: "028 3086 0302",
  phoneIntl: "+44 28 3086 0302",
  phoneHref: "tel:+442830860302",
  email: "info@antobarcic.com",
  emailHref: "mailto:info@antobarcic.com",
  website: "https://antobarcic.com/",
  websiteLabel: "antobarcic.com",
  hours: "Tuesday to Friday, 10:00am to 3:00pm",
  founded: "April 2018",
  founders: "Margaret Finnegan and Kathleen Finnegan-Agnew",
  legalStatus: "Not-for-profit Community Interest Company (CIC)",
  supporter: "The National Lottery Heritage Fund",
} as const;

export interface WellnessPillar {
  title: string;
  subtitle: string;
  body: string;
}

export const wellnessPillars: readonly WellnessPillar[] = [
  {
    title: "Social Farming",
    subtitle: "Family farm activities as social support",
    body: "Structured, unhurried time on a working family farm offering routine, practical outdoor activity and gentle social connection.",
  },
  {
    title: "Brian's Wood",
    subtitle: "Native woodland social enterprise",
    body: "A living native woodland enterprise cared for in Silverbridge, restoring canopy cover and quiet walking paths in the Ring of Gullion.",
  },
  {
    title: "Memory Trees Ireland",
    subtitle: "Dedicate a native tree",
    body: "Plant and dedicate a tree in the new native woodland to mark a loved one, a milestone or a family occasion with lasting roots.",
  },
  {
    title: "Café Amach & Libby's Tearoom",
    subtitle: "Tea, conversation and shelter",
    body: "A warm welcome after a walk or session, gathering visitors, neighbours and groups around the table during Tuesday to Friday open hours.",
  },
  {
    title: "School Gardening",
    subtitle: "Outdoor learning for young growers",
    body: "Hands-on growing and nature discovery sessions giving local pupils time with soil, seeds and seasonal woodland life.",
  },
  {
    title: "Social & Therapeutic Horticulture",
    subtitle: "Outdoor ecotherapy for wellbeing",
    body: "Guided therapeutic horticulture supporting mental and physical wellbeing through planting, tending beds and spending unhurried time outdoors.",
  },
] as const;

export interface EnquiryProgramme {
  id: "memory-trees" | "social-farming" | "school-gardening" | "tearoom";
  label: string;
  guidance: string;
}

export const enquiryProgrammes: readonly EnquiryProgramme[] = [
  {
    id: "memory-trees",
    label: "Memory Trees Ireland Dedication",
    guidance:
      "Enquire about dedicating a native tree within Brian's Wood and arranging a visit to Silverbridge.",
  },
  {
    id: "social-farming",
    label: "Social Farming & Ecotherapy",
    guidance:
      "Ask about Social Farming placements and Social & Therapeutic Horticulture sessions on the farm and in the gardens.",
  },
  {
    id: "school-gardening",
    label: "School Gardening Visit",
    guidance:
      "Coordinate an outdoor growing and woodland learning visit for a primary, post-primary or community youth group.",
  },
  {
    id: "tearoom",
    label: "Café Amach & Libby's Tearoom Group",
    guidance:
      "Let the team know you plan to visit Café Amach & Libby's Tearoom or bring a small group during Tuesday to Friday open hours.",
  },
] as const;

export const openSlots = [
  "Tuesday · 10:00am to 3:00pm",
  "Wednesday · 10:00am to 3:00pm",
  "Thursday · 10:00am to 3:00pm",
  "Friday · 10:00am to 3:00pm",
  "Flexible · Tuesday to Friday, 10:00am to 3:00pm",
] as const;

export const atImages = {
  hero: {
    jpg: "/media/concepts/an-tobar-wellness/silverbridge-woodland-path.jpg",
    webp1265: "/media/concepts/an-tobar-wellness/silverbridge-woodland-path-1265.webp",
    webp640: "/media/concepts/an-tobar-wellness/silverbridge-woodland-path-640.webp",
    alt: "Sunlit native Irish woodland path winding through young birch, oak and fern undergrowth in Silverbridge under soft morning canopy light",
    caption:
      "AI visualisation · Dappled native woodland trail through Silverbridge in the Ring of Gullion.",
  },
  detail: {
    jpg: "/media/concepts/an-tobar-wellness/tearoom-garden-table.jpg",
    webp1265: "/media/concepts/an-tobar-wellness/tearoom-garden-table-1265.webp",
    webp640: "/media/concepts/an-tobar-wellness/tearoom-garden-table-640.webp",
    alt: "Timber garden table set with ceramic teacups beside raised therapeutic horticulture beds and wildflower borders in calm daylight",
    caption:
      "AI visualisation · Outdoor garden table beside Café Amach and Libby's Tearoom at An Tobar.",
  },
} as const;

export const atMapMarkers = [
  {
    name: "Slieve Gullion Park",
    lon: -6.4535,
    lat: 54.1155,
    note: "East in Ring of Gullion",
    side: "r" as const,
  },
  {
    name: "Crossmaglen",
    lon: -6.6095,
    lat: 54.0785,
    note: "South-west via B30",
    side: "l" as const,
  },
  {
    name: "Forkhill",
    lon: -6.447,
    lat: 54.0885,
    note: "South-east village",
    side: "r" as const,
  },
  {
    name: "Newry",
    lon: -6.34,
    lat: 54.1755,
    note: "North-east via A25",
    side: "l" as const,
  },
];
