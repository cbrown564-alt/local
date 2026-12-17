export const business = {
  name: "Haugh Dental Care",
  shortName: "Haugh Dental Care",
  town: "Kilkeel",
  place: "Kilkeel",
  county: "County Down",
  address: "3-5 Newcastle Street, Kilkeel, Newry, Co. Down, BT34 4AF",
  postcode: "BT34 4AF",
  lat: 54.06399,
  lon: -6.00329,
  phone: "+44 28 4176 4210",
  phoneHref: "tel:+442841764210",
  email: "haughdentalcare@outlook.com",
  emailHref: "mailto:haughdentalcare@outlook.com",
  website: "https://www.haughdentalcare.co.uk/",
  websiteLabel: "haughdentalcare.co.uk",
} as const;

export interface FeeItem {
  id: string;
  label: string;
  price: string;
  note: string;
}

export interface TreatmentPillar {
  id: "general" | "cosmetic" | "aesthetics";
  name: string;
  tag: string;
  summary: string;
  items: readonly FeeItem[];
}

export const treatmentPillars: readonly TreatmentPillar[] = [
  {
    id: "general",
    name: "General & Family Dentistry",
    tag: "Preventive, restorative & emergency care",
    summary:
      "Calm, judgement-free routine exams, hygiene care, fillings, root canal therapy, dentures and emergency appointments for every generation in Kilkeel since 1985.",
    items: [
      { id: "new-adult", label: "New Adult Examination", price: "£50", note: "New Child Exam £25 · Recall Adult £25 / Child £20" },
      { id: "emergency", label: "Emergency Dental Examination", price: "£60", note: "Prompt assessment for toothache or chipped teeth" },
      { id: "hygiene", label: "Scale & Polish / Air Polishing", price: "£35 / £50", note: "Slyc desensitising treatment £65" },
      { id: "fillings", label: "White Fillings (from)", price: "£70", note: "Silver fillings from £40 · Fissure sealant £15" },
      { id: "dentures", label: "Dentures / Root Canal (from)", price: "£200 / £160", note: "Extractions from £60 · Night splints from £100" },
    ],
  },
  {
    id: "cosmetic",
    name: "Cosmetic & Smile Makeovers",
    tag: "Whitening, bonding, aligners & veneers",
    summary:
      "Tailored tooth whitening, composite edge bonding, porcelain veneers, crowns and full aligner smile makeover packages with written 90-day treatment estimates.",
    items: [
      { id: "whitening", label: "Tooth Whitening (from)", price: "£300", note: "Internal tooth bleaching also £300" },
      { id: "bonding", label: "Composite Veneers / Edge Bonding (from)", price: "£160", note: "Conservative refinement for chipped or worn edges" },
      { id: "crowns", label: "Veneers or Crowns (from)", price: "£350", note: "Onlays from £450 · Resin bonded bridges from £320" },
      { id: "aligner-pkg", label: "Aligner Smile Makeover Package (from)", price: "£4,000", note: "Includes aligners, 3 retainers, whitening & upper-6 edge bonding if needed" },
    ],
  },
  {
    id: "aesthetics",
    name: "Facial Aesthetics by Orla",
    tag: "Clinician-led subtle rejuvenation",
    summary:
      "Anti-wrinkle consultations, lip and dermal fillers and advanced aesthetic care delivered safely inside our Kilkeel dental clinic by Orla.",
    items: [
      { id: "aes-consult", label: "Aesthetics Consultation", price: "£60", note: "Deducted from your final bill if proceeding with treatment" },
      { id: "botox", label: "Anti-Wrinkle (1 / 2 / 3 Areas)", price: "£150 / £170 / £190", note: "Tailored dosage following clinical consultation" },
      { id: "lip-filler", label: "Lip Filler (0.5ml / 1.0ml)", price: "£150 / £170", note: "Cheek or nasolabial filler from £200" },
      { id: "gummy-smile", label: "Gummy Smile / Hyperhidrosis", price: "£95 / £300", note: "Personalised clinical assessment included" },
    ],
  },
];

export const clinicHours = [
  { day: "Monday to Thursday", hours: "8:00am to 5:00pm" },
  { day: "Friday", hours: "8:00am to 4:00pm" },
  { day: "Saturday & Sunday", hours: "Closed" },
] as const;

export const hdImages = {
  hero: {
    jpg: "/media/concepts/haugh-dental-care/kilkeel-dental-sanctuary.jpg",
    webp1265: "/media/concepts/haugh-dental-care/kilkeel-dental-sanctuary-1265.webp",
    webp640: "/media/concepts/haugh-dental-care/kilkeel-dental-sanctuary-640.webp",
    alt: "Calm sunlit contemporary dental reception lounge with warm alabaster walls, slatted pale oak counter, curved oatmeal seating and sea-glass eucalyptus vase",
    caption: "AI visualisation · Calm, welcoming clinic atmosphere in Kilkeel.",
  },
  detail: {
    jpg: "/media/concepts/haugh-dental-care/dental-care-calm-suite.jpg",
    webp1265: "/media/concepts/haugh-dental-care/dental-care-calm-suite-1265.webp",
    webp640: "/media/concepts/haugh-dental-care/dental-care-calm-suite-640.webp",
    alt: "Serene private consultation room with pale oak cabinetry, matte alabaster stone worktop, sheer linen curtains and stoneware carafe",
    caption: "AI visualisation · Quiet private consultation suite designed for anxious and returning patients.",
  },
} as const;

export const hdMapMarkers = [
  { name: "Kilkeel Harbour", lon: -5.993, lat: 54.060, note: "3 min drive south-east", side: "r" as const },
  { name: "Cranfield Beach", lon: -6.071, lat: 54.027, note: "10 min south-west", side: "l" as const },
  { name: "Annalong", lon: -5.902, lat: 54.109, note: "10 min north on A2", side: "r" as const },
  { name: "Rostrevor", lon: -6.197, lat: 54.102, note: "15 min west", side: "l" as const },
];
