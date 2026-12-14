export const business = {
  name: "Zen Orthodontics",
  shortName: "Zen Orthodontics",
  town: "Newry",
  county: "County Down",
  address: "2 Downshire Close, Newry, County Down, BT34 1FD",
  postcode: "BT34 1FD",
  lat: 54.18239,
  lon: -6.33155,
  phone: "028 3025 2110",
  phoneHref: "tel:+442830252110",
  email: "treatment@zenbraces.co.uk",
  emailHref: "mailto:treatment@zenbraces.co.uk",
  website: "https://www.zenbraces.co.uk/",
  websiteLabel: "zenbraces.co.uk",
} as const;

export const clinicHighlights = [
  "18,000+ smiles transformed",
  "Platinum Elite Invisalign® provider",
  "No private waiting list · iTero digital scanning",
  "HSE Cross Border Directive (€2,700 reimbursement)",
  "5 mins from Newry Train Station · Free parking",
] as const;

export interface OrthoTreatment {
  id: string;
  label: string;
  minPrice: number;
  maxPrice: number;
  priceLabel: string;
  summary: string;
}

export const treatments: readonly OrthoTreatment[] = [
  {
    id: "invisalign",
    label: "Invisalign® Clear Aligners",
    minPrice: 800,
    maxPrice: 4900,
    priceLabel: "£800 – £4,900",
    summary:
      "Virtually invisible removable aligners for adults, teens (with blue compliance indicators) and Invisalign First for ages 7–10, mapped with iTero 3D digital scanning.",
  },
  {
    id: "child-fixed",
    label: "Child & Teen Fixed Braces",
    minPrice: 2200,
    maxPrice: 3900,
    priceLabel: "£2,200 – £3,900",
    summary:
      "Durable metal or discreet tooth-coloured ceramic brackets with customisable bands, retainer and six-month retention review included. Early assessments recommended from age 7–8.",
  },
  {
    id: "adult-fixed",
    label: "Adult Fixed & Ceramic Braces",
    minPrice: 2700,
    maxPrice: 3800,
    priceLabel: "£2,700 – £3,800",
    summary:
      "Reliable fixed metal or discreet cosmetic ceramic braces tailored to adult smiles and bite stability with no private waiting list.",
  },
  {
    id: "whitening",
    label: "Opalescence Home Teeth Whitening",
    minPrice: 300,
    maxPrice: 300,
    priceLabel: "£300",
    summary:
      "Clinically proven custom-tray home whitening with minimal sensitivity — ideal after orthodontic treatment or as a standalone refresh.",
  },
] as const;

export const pathways = [
  {
    title: "HSE Cross Border Directive",
    detail: "Up to €2,700 HSE reimbursement",
    body: "Skip multi-year Republic of Ireland HSE braces waiting lists — eligible ROI children can be treated at our Newry clinic and claim up to €2,700 back through the HSE Cross Border Directive.",
  },
  {
    title: "NHS Braces (Under 18)",
    detail: "Free with dentist referral & eligibility",
    body: "Children under 18 who meet NHS orthodontic health criteria can be referred by their general dentist for NHS-funded fixed metal braces and retainers.",
  },
  {
    title: "Flexible Payment Plans",
    detail: "In-house interest-free & Tabeo Finance (NI)",
    body: "Spread private treatment over the duration of your plan interest-free in-house, or choose longer-term monthly repayments through Tabeo Finance for NI residents.",
  },
] as const;

export const zoImages = {
  hero: {
    jpg: "/media/concepts/zen-orthodontics/newry-orthodontic-lounge.jpg",
    webp1265: "/media/concepts/zen-orthodontics/newry-orthodontic-lounge-1265.webp",
    webp640: "/media/concepts/zen-orthodontics/newry-orthodontic-lounge-640.webp",
    alt: "Minimalist architectural orthodontic clinic reception with honed travertine desk, deep ink-navy fluted timber wall and silver eucalyptus stems",
    caption: "Specialist orthodontic care at 2 Downshire Close, Newry with free onsite parking.",
  },
  detail: {
    jpg: "/media/concepts/zen-orthodontics/digital-aligner-studio.jpg",
    webp1265: "/media/concepts/zen-orthodontics/digital-aligner-studio-1265.webp",
    webp640: "/media/concepts/zen-orthodontics/digital-aligner-studio-640.webp",
    alt: "Studio close-up of a translucent clear orthodontic aligner tray resting on honed limestone beside a digital 3D dental arch scan display",
    caption: "iTero digital scanning and Platinum Elite Invisalign® clear aligner planning.",
  },
} as const;

export const zoMapMarkers = [
  { name: "Newry Train Station", lon: -6.3608, lat: 54.1912, note: "5 min drive", side: "l" as const },
  { name: "Newry Bus Terminal", lon: -6.3385, lat: 54.1765, note: "2 min away", side: "b" as const },
  { name: "Warrenpoint", lon: -6.2504, lat: 54.0991, note: "12 min south-east", side: "r" as const },
  { name: "Dundalk (M1)", lon: -6.4055, lat: 54.0035, note: "20 min south", side: "b" as const },
];
