export const business = {
  name: "Lecale Clinic",
  shortName: "Lecale Clinic",
  town: "Downpatrick",
  county: "County Down",
  address: "50 Church Street, Downpatrick, County Down, BT30 6EJ",
  postcode: "BT30 6EJ",
  lat: 54.33125,
  lon: -5.71581,
  phone: "028 4461 2737",
  phoneHref: "tel:+442844612737",
  email: "info@lecale.clinic",
  emailHref: "mailto:info@lecale.clinic",
  website: "https://lecale.clinic/",
  foundedYear: "2017",
  founder: "Dr Angela McGreevy",
  hoursSummary: "Monday to Friday 9:00am to 5:00pm · Wednesday open late until 7:00pm",
} as const;

export const doctorCredentials: readonly string[] = [
  "Grew up locally in Crossgar and graduated from Queen's University Belfast in 2007",
  "Over 10 years in hospital surgical specialties with a focus on Ear, Nose & Throat (ENT)",
  "MRCS (Edinburgh & Ireland) and Diploma in Otolaryngology & Head and Neck Surgery",
  "Completed GP training in 2015; continues part-time as an NHS GP and ENT Specialty Doctor",
  "Diploma in Travel Medicine & Member of the Faculty of Travel Medicine (RCSPG)",
  "Medical aesthetics training with Oris Medical, Harley Academy Level 7 and Lee Walker",
];

export interface ClinicalPillar {
  title: string;
  summary: string;
}

export const gpServices: readonly ClinicalPillar[] = [
  {
    title: "Private GP Consultations",
    summary:
      "Unhurried, confidential appointments with Dr Angela McGreevy for new symptoms, ongoing health reviews and second opinions.",
  },
  {
    title: "Ear, Nose & Throat",
    summary:
      "Specialist assessment shaped by over a decade in hospital ENT practice, addressing sinus, throat, ear and head-and-neck concerns.",
  },
  {
    title: "Allergy Assessment",
    summary:
      "Structured clinical evaluation of allergic triggers with practical management plans and targeted follow-up testing.",
  },
  {
    title: "Investigations & Blood Testing",
    summary:
      "Diagnostic blood panels and clinical investigations arranged promptly with doctor-reviewed results and next steps.",
  },
  {
    title: "Minor Surgery & Joint Injections",
    summary:
      "Safe, doctor-performed minor surgical procedures and therapeutic joint injections carried out in our Church Street clinical suite.",
  },
  {
    title: "Weight Management",
    summary:
      "Medically supervised weight management grounded in clinical screening, safe prescribing where appropriate and ongoing review.",
  },
  {
    title: "Travel Medicine",
    summary:
      "Pre-travel consultations and tailored vaccination planning led by a Member of the Faculty of Travel Medicine (RCSPG).",
  },
];

export const aestheticModalities: readonly { group: string; items: readonly string[] }[] = [
  {
    group: "Laser, Light & Body Devices",
    items: [
      "Cutera Xeo+ Laser",
      "Excel V+ Laser",
      "Excel HR Hair Removal",
      "Emerald Laser Body Contouring",
      "Secret Pro",
      "Dermalux",
    ],
  },
  {
    group: "Regenerative Skin & Injectables",
    items: [
      "HydraFacial",
      "Polynucleotides",
      "Sculptra",
      "Radiesse",
      "Skin Boosters",
      "Mint PDO Threads",
      "Dermal Fillers",
      "Medical Grade Skincare",
    ],
  },
];

export interface FeeRow {
  treatment: string;
  detail: string;
  fee: string;
}

export const publishedFees: readonly FeeRow[] = [
  {
    treatment: "Aesthetic Consultation",
    detail: "Full clinical assessment and bespoke treatment plan",
    fee: "£50",
  },
  {
    treatment: "Lip Filler",
    detail: "0.6ml or 1.2ml tailored natural restoration",
    fee: "£240 (0.6ml) / £300 (1.2ml)",
  },
  {
    treatment: "Cheek, Jawline or Temple",
    detail: "Cheek augmentation, jawline contouring or temple rejuvenation",
    fee: "From £300",
  },
  {
    treatment: "Tear Trough",
    detail: "Doctor-led under-eye structural refinement",
    fee: "From £400",
  },
  {
    treatment: "Non-Surgical Rhinoplasty",
    detail: "Precision profile balancing with dermal filler",
    fee: "From £480",
  },
  {
    treatment: "Cryosculpting or BOA Max 2",
    detail: "Single session or structured courses of 6 or 12",
    fee: "£50 single · £250 (6) · £450 (12)",
  },
  {
    treatment: "Cryosculpting & BOA Max 2 Combo",
    detail: "Combined body contouring course options",
    fee: "£425 (course of 6) · £800 (course of 12)",
  },
  {
    treatment: "Intralipotherapy",
    detail: "Targeted fat-dissolving treatment for chin or body areas",
    fee: "£280 chin · from £350 body",
  },
];

export interface ConsultationOption {
  id: string;
  label: string;
  guideFee: string;
  prepNote: string;
}

export const plannerOptions: Record<"gp" | "aesthetics", readonly ConsultationOption[]> = {
  gp: [
    {
      id: "gp-consult",
      label: "Private GP Consultation (Fee confirmed at booking)",
      guideFee: "Fee confirmed at booking",
      prepNote: "Please bring a list of current medications and any relevant hospital letters.",
    },
    {
      id: "ent-assessment",
      label: "Ear, Nose & Throat Assessment (Fee confirmed at booking)",
      guideFee: "Fee confirmed at booking",
      prepNote: "Note symptom duration and any previous ENT investigations or sprays used.",
    },
    {
      id: "allergy-bloods",
      label: "Allergy Assessment or Blood Testing (Fee confirmed at booking)",
      guideFee: "Fee confirmed at booking",
      prepNote: "Our clinic team will advise ahead of time if fasting is needed for specific bloods.",
    },
    {
      id: "minor-surgery-joints",
      label: "Minor Surgery or Joint Injections (Fee confirmed at booking)",
      guideFee: "Fee confirmed at booking",
      prepNote: "Initial clinical assessment confirms suitability and aftercare timing.",
    },
    {
      id: "weight-management",
      label: "Medical Weight Management (Fee confirmed at booking)",
      guideFee: "Fee confirmed at booking",
      prepNote: "Includes medical history review, baseline observations and an individual plan.",
    },
    {
      id: "travel-medicine",
      label: "Travel Medicine & Vaccinations (Fee confirmed at booking)",
      guideFee: "Fee confirmed at booking",
      prepNote: "Share your itinerary, departure date and past immunisation records where available.",
    },
  ],
  aesthetics: [
    {
      id: "aesthetic-consult",
      label: "Aesthetic Consultation (£50)",
      guideFee: "£50 (full assessment & treatment plan)",
      prepNote: "Come with clean skin if comfortable and note your current skincare products.",
    },
    {
      id: "lip-filler-06",
      label: "Lip Filler 0.6ml (£240)",
      guideFee: "£240 (0.6ml)",
      prepNote: "Avoid alcohol and non-essential blood-thinning supplements for 24 hours prior.",
    },
    {
      id: "lip-filler-12",
      label: "Lip Filler 1.2ml (£300)",
      guideFee: "£300 (1.2ml)",
      prepNote: "Doctor-led consultation ensures balanced proportion and safe placement.",
    },
    {
      id: "cheek-jaw-temple",
      label: "Cheek, Jawline or Temple Rejuvenation (from £300)",
      guideFee: "From £300",
      prepNote: "Allow a few quiet days after treatment in case of mild localised bruising.",
    },
    {
      id: "tear-trough",
      label: "Tear Trough Treatment (from £400)",
      guideFee: "From £400",
      prepNote: "Requires doctor assessment to confirm anatomical suitability before proceeding.",
    },
    {
      id: "non-surgical-rhinoplasty",
      label: "Non-Surgical Rhinoplasty (from £480)",
      guideFee: "From £480",
      prepNote: "Avoid wearing heavy glasses on the nasal bridge immediately after treatment.",
    },
    {
      id: "cryo-boa",
      label: "Cryosculpting or BOA Max 2 (£50 / 6 for £250 / 12 for £450)",
      guideFee: "£50 single · £250 course of 6 · £450 course of 12",
      prepNote: "Combo courses of 6 (£425) and 12 (£800) are also available on discussion.",
    },
    {
      id: "intralipotherapy",
      label: "Intralipotherapy (Chin £280 / Body from £350)",
      guideFee: "£280 chin · from £350 body",
      prepNote: "Plan around temporary swelling over the days following treatment.",
    },
    {
      id: "laser-regenerative",
      label: "HydraFacial, Laser or Regenerative Skin (Consultation £50)",
      guideFee: "Consultation £50 (course plan confirmed after skin assessment)",
      prepNote: "Avoid strong retinoids and direct sun exposure ahead of laser or device sessions.",
    },
  ],
};

export const lcImages = {
  hero: {
    jpg: "/media/concepts/lecale-clinic/church-street-clinic-lounge.jpg",
    webp1265: "/media/concepts/lecale-clinic/church-street-clinic-lounge-1265.webp",
    webp640: "/media/concepts/lecale-clinic/church-street-clinic-lounge-640.webp",
    alt: "Sunlit Georgian clinic reception lounge with tall sash windows, limewash walls, upholstered linen seating and quiet botanical styling (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration evoking a serene Georgian clinic lounge on Church Street in Downpatrick.",
  },
  detail: {
    jpg: "/media/concepts/lecale-clinic/gp-aesthetic-suite.jpg",
    webp1265: "/media/concepts/lecale-clinic/gp-aesthetic-suite-1265.webp",
    webp640: "/media/concepts/lecale-clinic/gp-aesthetic-suite-640.webp",
    alt: "Calm doctor-led clinical consultation and skin treatment suite with medical examination couch, laser console and warm daylight (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration depicting a private medical consultation and skin aesthetics treatment room.",
  },
} as const;

export const lcMapMarkers = [
  { name: "Down Cathedral", lat: 54.327, lon: -5.721, note: "2 min walk", side: "l" as const },
  { name: "Crossgar", lat: 54.398, lon: -5.764, note: "10 min north", side: "l" as const },
  { name: "Strangford", lat: 54.371, lon: -5.557, note: "15 min east", side: "r" as const },
  { name: "Ardglass", lat: 54.262, lon: -5.609, note: "12 min south-east", side: "r" as const },
];
