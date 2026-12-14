export const business = {
  name: "Aspire Face and Body Clinic",
  shortName: "Aspire Clinic",
  town: "Newcastle",
  county: "County Down",
  address: "10A Bryansford Road, Newcastle, County Down, BT33 0HQ",
  postcode: "BT33 0HQ",
  lat: 54.20684,
  lon: -5.89354,
  phone: "028 437 22377",
  phoneHref: "tel:+442843722377",
  website: "https://www.aspirenewcastle.co.uk/",
  websiteLabel: "aspirenewcastle.co.uk",
} as const;

export type TreatmentCategory = "caci" | "environ" | "signature";

export interface ClinicTreatment {
  id: string;
  category: TreatmentCategory;
  name: string;
  duration: string;
  priceLabel: string;
  summary: string;
}

export const treatmentCategories: readonly { id: TreatmentCategory; label: string }[] = [
  { id: "caci", label: "CACI Non-Surgical" },
  { id: "environ", label: "Environ® Facials" },
  { id: "signature", label: "Aspire Signature Facials" },
] as const;

export const clinicTreatments: readonly ClinicTreatment[] = [
  // CACI Non-Surgical
  {
    id: "caci-supreme",
    category: "caci",
    name: "CACI Supreme Non-Surgical Facelift",
    duration: "60 min",
    priceLabel: "£60",
    summary: "Combined face, jowl and eyes micro-current toning to lift and redefine facial contours.",
  },
  {
    id: "caci-hydralift",
    category: "caci",
    name: "CACI Luxury Hydralift Facelift",
    duration: "90 min",
    priceLabel: "£70",
    summary: "CACI Supreme facelift paired with a collagen and hyaluronic Hydratone mask for deep hydration.",
  },
  {
    id: "caci-hand",
    category: "caci",
    name: "CACI Hand Treatment",
    duration: "30 min",
    priceLabel: "£30 · course £180",
    summary: "Targeted micro-current rejuvenation for smoother, firmer-looking hands.",
  },
  {
    id: "caci-stomach",
    category: "caci",
    name: "CACI Stomach Treatment",
    duration: "30 min",
    priceLabel: "£35 · course of 10 £295",
    summary: "Focused abdominal muscle toning available as single sessions or a structured course of ten.",
  },
  {
    id: "caci-bust",
    category: "caci",
    name: "CACI Bust Lift",
    duration: "30 min",
    priceLabel: "£40 · course of 10 £360",
    summary: "Gentle toning and lifting treatment for the pectoral area, single session or ten-session course.",
  },
  {
    id: "caci-ecm",
    category: "caci",
    name: "CACI ECM Leg & Buttocks",
    duration: "40 min",
    priceLabel: "£40 · course of 10 £360",
    summary: "Electro-cellulite massager session to smooth, firm and contour legs and buttocks.",
  },

  // Environ® Facials
  {
    id: "environ-vitamin",
    category: "environ",
    name: "Environ Active Vitamin Treatment",
    duration: "60 min / 90 min",
    priceLabel: "£45 / £70",
    summary: "Vitamin-rich facial therapy tailored to restore radiance, smoothness and skin resilience.",
  },
  {
    id: "environ-hydraboost",
    category: "environ",
    name: "Environ HydraBoost",
    duration: "75 min",
    priceLabel: "£60",
    summary: "Intensive hyaluronic moisture infusion designed to plump fine lines and comfort dry skin.",
  },
  {
    id: "environ-collagen-power",
    category: "environ",
    name: "Collagen Power Facial",
    duration: "75 min",
    priceLabel: "£60",
    summary: "Peptide-focused facial supporting skin elasticity, tone and refreshed texture.",
  },
  {
    id: "environ-frown",
    category: "environ",
    name: "Environ Frown Treatment",
    duration: "45 min",
    priceLabel: "£45",
    summary: "Targeted peptide therapy concentrating on expression lines across the brow and eye area.",
  },
  {
    id: "environ-purifying",
    category: "environ",
    name: "Environ Purifying Express",
    duration: "60 min",
    priceLabel: "£45",
    summary: "Deep-cleansing, clarifying Environ facial for congested or blemish-prone skin.",
  },

  // Aspire Signature Facials
  {
    id: "aspire-collagen-drench",
    category: "signature",
    name: "Aspire Luxury Collagen Drench",
    duration: "90 min",
    priceLabel: "£60",
    summary: "Unhurried ninety-minute restorative facial delivering rich hydration and calm relaxation.",
  },
  {
    id: "aspire-deep-cleanse",
    category: "signature",
    name: "Deep Down Cleanse",
    duration: "75 min",
    priceLabel: "£50",
    summary: "Thorough pore-refining facial treatment tailored after your complimentary skin consultation.",
  },
  {
    id: "aspire-lunchtime",
    category: "signature",
    name: "Lunchtime Luxury",
    duration: "45 min",
    priceLabel: "£30",
    summary: "Restorative mid-day skin refresh designed to fit neatly into a Newcastle town visit.",
  },
  {
    id: "aspire-speedy",
    category: "signature",
    name: "Speedy Skin Solutions",
    duration: "40 min",
    priceLabel: "£28.50",
    summary: "Focused forty-minute facial targeting immediate clarity and hydration.",
  },
] as const;

export const widerTherapies = [
  "Hot Stone Massage",
  "Thai Massage",
  "Micro-Needling",
  "Lash Lifts",
  "Deluxe Design Eyebrows",
  "Jet Spray Tanning",
  "Hot Waxing",
  "Make Up",
] as const;

export const clinicHighlights = [
  "10A Bryansford Road, Newcastle",
  "Free private courtyard parking",
  "Complimentary consultation included",
  "CACI & Environ® specialists",
  "GTI-accredited School of Beauty",
] as const;

export const sanctuaryPillars = [
  {
    title: "School of Beauty",
    meta: "GTI-accredited Beauty Guild courses",
    body: "Structured holistic and beauty therapy training in Newcastle for complete beginners taking their first qualification and established therapists adding new disciplines.",
  },
  {
    title: "The Wellness Room",
    meta: "Local Newcastle movement & mindfulness partners",
    body: "Our courtyard Wellness Room welcomes trusted local practitioners for Yoga, Pregnancy Yoga, Pilates, Dance, Baby Massage, Mindfulness and the Wim Hof method.",
  },
  {
    title: "Pamper Parties & Gift Boxes",
    meta: "All ages · Customisable gifts & vouchers",
    body: "Host relaxed pamper parties for birthdays and celebrations of all ages, or pick up customisable gift boxes and clinic treatment vouchers prepared on Bryansford Road.",
  },
] as const;

export const asImages = {
  hero: {
    jpg: "/media/concepts/aspire-newcastle/bryansford-courtyard-clinic.jpg",
    webp1265: "/media/concepts/aspire-newcastle/bryansford-courtyard-clinic-1265.webp",
    webp640: "/media/concepts/aspire-newcastle/bryansford-courtyard-clinic-640.webp",
    alt: "Sunlit warm porcelain and sandstone courtyard clinic reception with eucalyptus greenery and tranquil seating on Bryansford Road",
    caption: "A peaceful courtyard clinic at 10A Bryansford Road with free private customer parking.",
  },
  detail: {
    jpg: "/media/concepts/aspire-newcastle/botanical-facial-suite.jpg",
    webp1265: "/media/concepts/aspire-newcastle/botanical-facial-suite-1265.webp",
    webp640: "/media/concepts/aspire-newcastle/botanical-facial-suite-640.webp",
    alt: "Serene facial treatment suite with linen-draped therapy bed, warm travertine accents, skincare serums and soft daylight",
    caption: "Every appointment begins with a complimentary consultation tailored to your skin.",
  },
} as const;

export const asMapMarkers = [
  { name: "Central Promenade", lon: -5.8902, lat: 54.2094, note: "3 min walk", side: "r" as const },
  { name: "Donard Park", lon: -5.8936, lat: 54.2026, note: "5 min walk", side: "b" as const },
  { name: "Tollymore Forest", lon: -5.9445, lat: 54.2228, note: "6 min drive", side: "l" as const },
  { name: "Royal County Down", lon: -5.8842, lat: 54.2185, note: "4 min drive", side: "t" as const },
];
