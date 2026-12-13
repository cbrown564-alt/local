export const business = {
  name: "The Hub Newry",
  legalName: "The Hub Newry 2.0 Ltd",
  companyNumber: "NI641998",
  founded: "2012",
  coFounder: "Suzanne Murdock",
  town: "Newry",
  county: "County Down",
  address: "6 Margaret Street, Newry, County Down, BT34 1DF",
  secondaryLocation: "Abbey Yard, Newry",
  postcode: "BT34 1DF",
  lat: 54.17619,
  lon: -6.33713,
  phone: "028 3026 0122",
  phoneHref: "tel:+442830260122",
  email: "info@thehubnewry.com",
  website: "https://www.thehubnewry.com/",
} as const;

export interface WorkspacePlan {
  id: string;
  code: string;
  name: string;
  rateLabel: string;
  locations: string;
  summary: string;
}

export const workspacePlans: readonly WorkspacePlan[] = [
  {
    id: "dedicated-desk",
    code: "01",
    name: "Dedicated Desk",
    rateLabel: "From £195 / month",
    locations: "6 Margaret Street · Part-time & Full-time",
    summary:
      "Your own desk inside our founder-led Newry coworking community with 300Mbps BT leased line broadband, business lounge, and Nespresso coffee.",
  },
  {
    id: "private-office",
    code: "02",
    name: "Private Office (1–4 People)",
    rateLabel: "From £525 / month",
    locations: "6 Margaret Street & Abbey Yard",
    summary:
      "Self-contained flexible offices for 1 to 4 people across Margaret Street and Abbey Yard with keyless/keycard access.",
  },
  {
    id: "meeting-member",
    code: "03",
    name: "Meeting Rooms & Member Spaces",
    rateLabel: "From £125 / month",
    locations: "6 Margaret Street",
    summary:
      "Bookable meeting rooms and member work spaces for client sessions, workshops, and hybrid Newry visits.",
  },
  {
    id: "virtual-mailbox",
    code: "04",
    name: "Virtual Office & Registered Address",
    rateLabel: "Via My Mailbox Services Ltd",
    locations: "Newry business address",
    summary:
      "Professional Newry business address and registered office provision arranged via partner My Mailbox Services Ltd.",
  },
  {
    id: "coaching",
    code: "05",
    name: "1-to-1 Business Coaching & Mentoring",
    rateLabel: "Discovery call",
    locations: "Founder-led support",
    summary:
      "Practical one-to-one business coaching and mentoring shaped by over a decade supporting founders in Newry.",
  },
] as const;

export const buildingSpecs = [
  {
    index: "SPEC 01",
    title: "300Mbps BT Leased Line",
    detail:
      "Dedicated 300Mbps BT leased line broadband built for video calls, remote teams, and reliable daily uploads.",
  },
  {
    index: "SPEC 02",
    title: "Keyless & Keycard Access",
    detail:
      "Straightforward keyless and keycard entry across our Margaret Street workspace and Abbey Yard offices.",
  },
  {
    index: "SPEC 03",
    title: "3 Floors · Lift & DDA Compliant",
    detail:
      "Step-free lift access and DDA-compliant facilities across all three floors at 6 Margaret Street.",
  },
  {
    index: "SPEC 04",
    title: "Lounge, Nespresso & Roof Garden",
    detail:
      "Step away from your desk to the business lounge, Nespresso coffee bar, or the roof garden breakout space.",
  },
] as const;

export const thnImages = {
  hero: {
    jpg: "/media/concepts/the-hub-newry/margaret-st-workspace.jpg",
    webp1265: "/media/concepts/the-hub-newry/margaret-st-workspace-1265.webp",
    webp640: "/media/concepts/the-hub-newry/margaret-st-workspace-640.webp",
    alt: "Bright architectural coworking interior with clean timber desks, glass-walled private offices, steel columns, and crisp daylight (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a sunlit flexible coworking floor and glass-fronted private offices.",
  },
  detail: {
    jpg: "/media/concepts/the-hub-newry/rooftop-breakout.jpg",
    webp1265: "/media/concepts/the-hub-newry/rooftop-breakout-1265.webp",
    webp640: "/media/concepts/the-hub-newry/rooftop-breakout-640.webp",
    alt: "Elevated urban roof garden breakout terrace with timber benches, planters, espresso cup, and open architectural views (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a roof garden breakout terrace with coffee seating.",
  },
} as const;

export const thnMapMarkers = [
  { name: "Newry Station", lat: 54.191, lon: -6.362, note: "5 min NW", side: "l" as const },
  { name: "Bessbrook", lat: 54.198, lon: -6.394, note: "8 min NW", side: "l" as const },
  { name: "Damolly / A1", lat: 54.205, lon: -6.331, note: "A1 north link", side: "t" as const },
  { name: "Cloughoge / A1", lat: 54.142, lon: -6.345, note: "South corridor", side: "b" as const },
];
