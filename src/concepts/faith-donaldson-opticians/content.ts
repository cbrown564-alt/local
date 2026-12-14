export const business = {
  name: "Faith Donaldson Opticians",
  shortName: "Faith Donaldson",
  town: "Kilkeel",
  county: "County Down",
  address: "23 Greencastle Street, Kilkeel, County Down, BT34 4BH",
  postcode: "BT34 4BH",
  lat: 54.06165,
  lon: -6.00858,
  phone: "028 4176 9393",
  phoneHref: "tel:+442841769393",
  email: "info@faithdonaldson.com",
  emailHref: "mailto:info@faithdonaldson.com",
  website: "https://faithdonaldson.com/",
  websiteLabel: "faithdonaldson.com",
} as const;

export const openingHours = [
  { days: "Mon, Tue, Thu & Fri", time: "9:00am – 5:00pm" },
  { days: "Wednesday late evening", time: "9:00am – 8:00pm" },
  { days: "Saturday", time: "9:00am – 1:00pm" },
  { days: "Sunday", time: "Closed" },
] as const;

export const practiceHighlights = [
  "Private & NHS eye examinations",
  "Wednesday late evening appointments until 8:00pm",
  "Visual Stress, Dry Eye & Myopia Management clinics",
  "Overnight Night Lenses & contact lens fitting",
  "23 Greencastle Street, Kilkeel",
] as const;

export interface ClinicalService {
  id: string;
  title: string;
  tag: string;
  summary: string;
}

export const clinicalServices: readonly ClinicalService[] = [
  {
    id: "eye-exams",
    title: "Private & NHS Eye Examinations",
    tag: "All ages",
    summary:
      "Thorough, unhurried sight tests and ocular health checks tailored to every stage of life, from pre-school children through senior citizens.",
  },
  {
    id: "visual-stress",
    title: "Visual Stress Clinic",
    tag: "Specialist clinic",
    summary:
      "Dedicated assessments for reading discomfort, pattern glare and visual fatigue, helping children and adults achieve calmer, clearer reading comfort.",
  },
  {
    id: "dry-eye",
    title: "Dry Eye Clinic",
    tag: "Specialist clinic",
    summary:
      "Targeted tear-film evaluation and ongoing relief plans for gritty, watering or screen-fatigued eyes.",
  },
  {
    id: "myopia-night-lenses",
    title: "Myopia Management & Night Lenses",
    tag: "Vision control",
    summary:
      "Modern short-sightedness management alongside bespoke overnight Night Lenses that gently reshape vision while you sleep for clear daytime sight without glasses.",
  },
  {
    id: "children-care",
    title: "Children's Eye Care",
    tag: "Pre-school & school",
    summary:
      "Gentle, reassuring appointments built around young patients so visual development is checked early and comfortably.",
  },
  {
    id: "emergency-referrals",
    title: "Eye Emergency & Private Referrals",
    tag: "Urgent care",
    summary:
      "Prompt clinical assessment for sudden eye symptoms, flashes, redness or irritation, with clear direct routes for private specialist referrals where needed.",
  },
] as const;

export interface EyewearPillar {
  title: string;
  meta: string;
  body: string;
}

export const eyewearPillars: readonly EyewearPillar[] = [
  {
    title: "One-to-One Frame Styling",
    meta: "NHS-subsidised through leading designers",
    body: "Independent dispensing across an unhurried range of frames, pairing NHS-subsidised eyewear with leading independent designers to suit your prescription, bridge fit and daily routine.",
  },
  {
    title: "Contact Lenses & Night Lenses",
    meta: "Daily, monthly & overnight options",
    body: "Individual fitting and aftercare for soft contact lenses and overnight Night Lenses, giving active wearers clear daytime vision without frames.",
  },
  {
    title: "Sunglasses, Sports & Safety Eyewear",
    meta: "Prescription & protective glazing",
    body: "Glare-cutting prescription sunglasses for the Mourne coast, impact-rated sports vision eyewear and certified prescription safety frames for workshop and site work.",
  },
] as const;

export const appointmentPathways = {
  exam: {
    label: "Eye Examination (NHS / Private)",
    summary:
      "Comprehensive Private or NHS sight test and eye health check at our Greencastle Street practice.",
  },
  clinic: {
    label: "Specialist Clinic (Visual Stress / Dry Eye / Myopia)",
    summary:
      "Focused clinical appointment for Visual Stress, Dry Eye assessment, Myopia Management or private referral discussion.",
  },
  eyewear: {
    label: "Frame Styling & Contact Lenses / Night Lenses",
    summary:
      "One-to-one frame styling across NHS-subsidised and designer collections, contact lens fitting, Night Lenses, sunglasses, sports or safety eyewear.",
  },
} as const;

export const fdImages = {
  hero: {
    jpg: "/media/concepts/faith-donaldson-opticians/kilkeel-optical-gallery.jpg",
    webp1265: "/media/concepts/faith-donaldson-opticians/kilkeel-optical-gallery-1265.webp",
    webp640: "/media/concepts/faith-donaldson-opticians/kilkeel-optical-gallery-640.webp",
    alt: "Bright coastal optical practice interior in Kilkeel with pale limestone displays, warm oak frame shelving and calm daylight along Greencastle Street",
    caption: "Independent optical care and frame gallery at 23 Greencastle Street, Kilkeel.",
  },
  detail: {
    jpg: "/media/concepts/faith-donaldson-opticians/bespoke-eyewear-tray.jpg",
    webp1265: "/media/concepts/faith-donaldson-opticians/bespoke-eyewear-tray-1265.webp",
    webp640: "/media/concepts/faith-donaldson-opticians/bespoke-eyewear-tray-640.webp",
    alt: "Curated dispensing tray holding sculptural acetate and titanium eyeglasses with optical precision lenses on pale slate",
    caption: "One-to-one frame styling from NHS-subsidised eyewear through leading eyewear designers.",
  },
} as const;

export const fdMapMarkers = [
  { name: "Kilkeel Harbour", lon: -5.9958, lat: 54.0575, note: "2 min drive", side: "r" as const },
  { name: "Annalong", lon: -5.9005, lat: 54.1072, note: "10 min north", side: "r" as const },
  { name: "Rostrevor", lon: -6.1972, lat: 54.1018, note: "15 min west", side: "l" as const },
  { name: "Newcastle", lon: -5.8902, lat: 54.2128, note: "20 min north", side: "t" as const },
];
