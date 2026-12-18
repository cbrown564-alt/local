import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Elara Pilates Studio",
  founder: "Caroline McKenna",
  physio: "Caoimhe",
  town: "Newcastle",
  address: "Unit 19, 63A Castlewellan Road, Newcastle, Co. Down, BT33 0JX",
  shortAddress: "Unit 19, 63A Castlewellan Road, Newcastle",
  email: "admin@elarapilates.com",
  emailHref: "mailto:admin@elarapilates.com",
  website: "https://elarapilates.com/",
  websiteLabel: "elarapilates.com",
  lat: 54.2301,
  lon: -5.90184,
  hoursWeekday: "Monday to Friday, 6:00am–9:00pm",
  hoursSaturday: "Saturday, 8:00am–4:00pm",
  hoursSunday: "Sunday, 9:00am–2:00pm",
  runClubTime: "Thursdays at 6:00pm",
  runClubMeet: "Wings, Downs Road Car Park, Newcastle",
  parking: "Free onsite parking at Unit 19, Castlewellan Road",
  equipment: "All reformers, mats and props provided",
  gripSocksPrice: 13,
  membershipJoiningFee: 10,
} as const;

export const elrImages = {
  hero: {
    jpg: "/media/concepts/elara-reformer-pilates/newcastle-reformer-pilates-studio.jpg",
    webp1265: "/media/concepts/elara-reformer-pilates/newcastle-reformer-pilates-studio-1265.webp",
    webp640: "/media/concepts/elara-reformer-pilates/newcastle-reformer-pilates-studio-640.webp",
    alt: "Daylit reformer Pilates room in Newcastle with timber floors, reformer carriages and natural coastal light",
    caption: "AI-generated visualisation · Daylight reformer Pilates room set for guided group sessions",
  },
  detail: {
    jpg: "/media/concepts/elara-reformer-pilates/reformer-carriage-springs-detail.jpg",
    webp1265: "/media/concepts/elara-reformer-pilates/reformer-carriage-springs-detail-1265.webp",
    webp640: "/media/concepts/elara-reformer-pilates/reformer-carriage-springs-detail-640.webp",
    alt: "Close view of a Pilates reformer carriage, colour-coded resistance springs and padded straps",
    caption: "AI-generated visualisation · Reformer carriage, calibrated springs and footbar alignment detail",
  },
} as const;

export interface ClassFormat {
  id: string;
  title: string;
  eligibility: string;
  summary: string;
}

export const classFormats: readonly ClassFormat[] = [
  {
    id: "foundations",
    title: "Foundations / Beginner Reformer",
    eligibility: "Ages 17+",
    summary:
      "Clear introduction to carriage setup, spring resistance, breathing and controlled alignment for newcomers and returning movers.",
  },
  {
    id: "stretch-flow",
    title: "Stretch & Flow",
    eligibility: "Ages 17+",
    summary:
      "Unhurried mobility, spinal articulation and steady lengthening across the reformer to ease stiffness and restore range.",
  },
  {
    id: "intermediate-advanced",
    title: "Intermediate / Advanced Reformer",
    eligibility: "Ages 17+",
    summary:
      "Progressive sequences combining unilateral stability, deeper core challenge and layered spring transitions.",
  },
  {
    id: "teens-reformer",
    title: "Teens Reformer",
    eligibility: "6-week blocks · Girls & boys",
    summary:
      "Structured six-week blocks supporting posture, balance, athletic coordination and body awareness for teenage girls and boys.",
  },
  {
    id: "mums-babies",
    title: "Pre & Post-Natal Mums & Babies",
    eligibility: "6-week blocks · Babies welcome",
    summary:
      "Tailored ante- and post-natal reformer blocks with gentle pelvic floor and core rebuilding; babies are welcome beside your carriage in a car seat or bouncer.",
  },
  {
    id: "men-only",
    title: "Men-Only Reformer",
    eligibility: "Ages 17+",
    summary:
      "Dedicated men-only reformer sessions focused on hip and hamstring mobility, trunk control and functional strength.",
  },
  {
    id: "mat-reformer",
    title: "Mat & Reformer",
    eligibility: "Guided small group",
    summary:
      "Classical mat foundations paired with spring-loaded reformer work to build awareness both on and off the carriage.",
  },
  {
    id: "private-hire",
    title: "Private Bridal, Birthday & Group Hire",
    eligibility: "Private booking",
    summary:
      "Exclusive use of the Castlewellan Road floor for bridal mornings, birthday gatherings and tailored private group sessions.",
  },
  {
    id: "joint-family",
    title: "Joint Family Membership",
    eligibility: "Two household members",
    summary:
      "Shared household option allowing two family members living at the same address to split sessions across the week.",
  },
] as const;

export interface PricingPlan {
  id: string;
  group: "membership" | "pass";
  label: string;
  shortName: string;
  classes: number;
  price: number;
  perClass: number;
  joiningFee: number;
  cadence: string;
  detail: string;
}

export const pricingPlans: readonly PricingPlan[] = [
  {
    id: "silver-membership",
    group: "membership",
    label: "Silver 12-Month Membership — 8 classes/month (£114.00/mo · £14.25/class)",
    shortName: "Silver 12-Month Membership",
    classes: 8,
    price: 114,
    perClass: 14.25,
    joiningFee: 10,
    cadence: "per month (12-month term)",
    detail: "8 classes per month at £14.25/class, plus £10.00 one-off joining fee.",
  },
  {
    id: "gold-membership",
    group: "membership",
    label: "Gold 12-Month Membership — 10 classes/month (£130.00/mo · £13.00/class)",
    shortName: "Gold 12-Month Membership",
    classes: 10,
    price: 130,
    perClass: 13,
    joiningFee: 10,
    cadence: "per month (12-month term)",
    detail: "10 classes per month at £13.00/class, plus £10.00 one-off joining fee.",
  },
  {
    id: "platinum-membership",
    group: "membership",
    label: "Platinum 12-Month Membership — 12 classes/month (£144.00/mo · £12.00/class)",
    shortName: "Platinum 12-Month Membership",
    classes: 12,
    price: 144,
    perClass: 12,
    joiningFee: 10,
    cadence: "per month (12-month term)",
    detail: "12 classes per month at £12.00/class, plus £10.00 one-off joining fee.",
  },
  {
    id: "pass-1",
    group: "pass",
    label: "Single Class Pass — 1 class (£17.00)",
    shortName: "1-Class Pass",
    classes: 1,
    price: 17,
    perClass: 17,
    joiningFee: 0,
    cadence: "one-off pass",
    detail: "Single drop-in reformer class (£17.00 per class).",
  },
  {
    id: "pass-4",
    group: "pass",
    label: "4-Class Pass — 4 classes (£60.00 · £15.00/class)",
    shortName: "4-Class Pass",
    classes: 4,
    price: 60,
    perClass: 15,
    joiningFee: 0,
    cadence: "one-off pass",
    detail: "Four flexible class credits (£15.00 per class).",
  },
  {
    id: "pass-5",
    group: "pass",
    label: "5-Class Pass — 5 classes (£75.00 · £15.00/class)",
    shortName: "5-Class Pass",
    classes: 5,
    price: 75,
    perClass: 15,
    joiningFee: 0,
    cadence: "one-off pass",
    detail: "Five flexible class credits (£15.00 per class).",
  },
  {
    id: "pass-8",
    group: "pass",
    label: "8-Class Pass — 8 classes (£120.00 · £15.00/class)",
    shortName: "8-Class Pass",
    classes: 8,
    price: 120,
    perClass: 15,
    joiningFee: 0,
    cadence: "one-off pass",
    detail: "Eight flexible class credits (£15.00 per class).",
  },
  {
    id: "pass-10",
    group: "pass",
    label: "10-Class Pass — 10 classes (£150.00 · £15.00/class)",
    shortName: "10-Class Pass",
    classes: 10,
    price: 150,
    perClass: 15,
    joiningFee: 0,
    cadence: "one-off pass",
    detail: "Ten flexible class credits (£15.00 per class).",
  },
  {
    id: "pass-12",
    group: "pass",
    label: "12-Class Pass — 12 classes (£170.00 · £14.17/class)",
    shortName: "12-Class Pass",
    classes: 12,
    price: 170,
    perClass: 14.17,
    joiningFee: 0,
    cadence: "one-off pass",
    detail: "Twelve flexible class credits (£14.17 per class).",
  },
  {
    id: "pass-18",
    group: "pass",
    label: "18-Class Pass — 18 classes (£250.00 · £13.89/class)",
    shortName: "18-Class Pass",
    classes: 18,
    price: 250,
    perClass: 13.89,
    joiningFee: 0,
    cadence: "one-off pass",
    detail: "Eighteen flexible class credits (£13.89 per class).",
  },
  {
    id: "pass-20",
    group: "pass",
    label: "20-Class Pass — 20 classes (£280.00 · £14.00/class)",
    shortName: "20-Class Pass",
    classes: 20,
    price: 280,
    perClass: 14,
    joiningFee: 0,
    cadence: "one-off pass",
    detail: "Twenty flexible class credits (£14.00 per class).",
  },
] as const;

export const apparelItems = [
  {
    name: "Pilates Grip Socks",
    price: "£13.00",
    note: "Required for all reformer and mat classes · Available at reception",
  },
  {
    name: "Elara Running T-Shirt",
    price: "£20.00",
    note: "Lightweight layer for Thursday 5KM Run Club and warm-ups",
  },
  {
    name: "Anthem / Oversized / Running Sweatshirt",
    price: "£45.00",
    note: "Three fits stocked in-house alongside the Un/Altered collection",
  },
  {
    name: "Elara Running Hoodie",
    price: "£50.00",
    note: "Post-session coastal layer for Newcastle mornings and runs",
  },
] as const;

export const teamPillars = [
  {
    term: "Founded by Caroline McKenna",
    detail:
      "Qualified Mat and Reformer Pilates instructor leading structured classes from beginner foundations through to advanced carriage flow.",
  },
  {
    term: "Physio-led rehabilitation with Caoimhe",
    detail:
      "Qualified Physiotherapist and Pilates instructor supporting tailored recovery, injury-aware modifications and steady return to movement.",
  },
  {
    term: "Official Un/Altered stockist",
    detail:
      "Stocking Un/Altered activewear alongside Elara Pilates Grip Socks and running club layers directly at Unit 19.",
  },
] as const;

export const elrMapMarkers: MapMarker[] = [
  {
    name: "Wings · Downs Road Car Park",
    lon: -5.8878,
    lat: 54.2175,
    note: "Thursday 6pm 5KM Run Club",
    side: "r",
  },
  {
    name: "Newcastle Promenade",
    lon: -5.8886,
    lat: 54.2122,
    note: "4 mins southeast",
    side: "r",
  },
  {
    name: "Tollymore Forest Park",
    lon: -5.936,
    lat: 54.222,
    note: "6 mins southwest",
    side: "l",
  },
  {
    name: "Castlewellan",
    lon: -5.944,
    lat: 54.2605,
    note: "8 mins northwest",
    side: "t",
  },
];
