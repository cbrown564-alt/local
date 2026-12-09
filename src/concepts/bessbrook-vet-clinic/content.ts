export const bessbrookDetails = {
  name: "Bessbrook Veterinary Clinic",
  shortName: "Bessbrook Vet Clinic",
  address: "5 Wakefield Terrace, Bessbrook, Co. Down, BT35 7DA",
  phone: "028 3083 7037",
  phoneHref: "tel:+442830837037",
  email: "info@bessbrookvet.co.uk",
  emergencyName: "Midnight Vet",
  emergencyPhone: "028 9268 0680",
  emergencyPhoneHref: "tel:+442892680680",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Bessbrook+Veterinary+Clinic+5+Wakefield+Terrace+Bessbrook+BT35+7DA",
  coords: {
    lat: 54.195372,
    lon: -6.395638,
  },
};

export interface VisitPlannerTrack {
  id: string;
  label: string;
  heading: string;
  summary: string;
  guideLabel: string;
  guideValue: string;
  bookingNote: string;
  details: {
    label: string;
    value: string;
  }[];
  formValue: string;
  isEmergency?: boolean;
}

export const visitPlannerTracks: VisitPlannerTrack[] = [
  {
    id: "consultation",
    label: "Routine consultation",
    heading: "Daytime appointments for dogs, cats and companion pets",
    summary:
      "Our Bessbrook clinic operates an appointment system Monday to Friday. Please book one slot per pet so your vet has dedicated time for a full examination.",
    guideLabel: "Published example fee",
    guideValue: "£40 consultation",
    bookingNote: "For appointments needed within 24 hours, please telephone 028 3083 7037 directly.",
    details: [
      { label: "Appointment rule", value: "One appointment slot per pet" },
      { label: "Within 24 hours", value: "Call 028 3083 7037 directly" },
      { label: "Example spay fee", value: "£169 to £275" },
      { label: "Clinic services", value: "Dietary advice, prescription food, microchipping, dentistry" },
    ],
    formValue: "Routine Consultation",
  },
  {
    id: "booster",
    label: "Vaccination booster",
    heading: "Preventive boosters, travel passports and wellness checks",
    summary:
      "Keep annual vaccinations up to date alongside microchipping, dietary guidance, prescription diets and pet passport preparation.",
    guideLabel: "Published example fee",
    guideValue: "£39 booster",
    bookingNote: "Book one appointment per pet and bring any previous vaccination card if visiting for the first time.",
    details: [
      { label: "Published booster fee", value: "£39" },
      { label: "Routine consultation", value: "£40 example fee" },
      { label: "Preventive care", value: "Vaccinations, microchipping, pet passports" },
      { label: "Nutrition & support", value: "Dietary advice, prescription food, therapeutic grooming" },
    ],
    formValue: "Vaccination Booster",
  },
  {
    id: "orthopaedic",
    label: "Orthopaedic referral",
    heading: "Specialist surgical referral appointments with Dr Billy McCartney",
    summary:
      "Bessbrook Veterinary Clinic offers specialist referral appointments led by Dr Billy McCartney, an RCVS and ECVS Recognised Specialist.",
    guideLabel: "Specialist credentials",
    guideValue: "MVB, Dipl ECVS, DSAS (Orth), C Eng, MIMeche, FRCVS",
    bookingNote: "Enquire below or telephone 028 3083 7037 to discuss orthopaedic or spinal referral arrangements.",
    details: [
      { label: "Specialist surgeon", value: "Dr Billy McCartney (RCVS & ECVS Recognised Specialist)" },
      { label: "Orthopaedic surgery", value: "Complex fracture, joint and limb surgical referrals" },
      { label: "Hip dysplasia", value: "Dedicated hip dysplasia surgical treatment" },
      { label: "Spinal care", value: "Assessment and surgical care for canine spinal diseases" },
    ],
    formValue: "Specialist Orthopaedic Referral (Dr Billy McCartney)",
  },
  {
    id: "diagnostics",
    label: "Diagnostic imaging",
    heading: "Comprehensive in-house laboratory and advanced imaging suite",
    summary:
      "From routine blood panels and ultrasound to myelograms, CT and MRI access, our diagnostic facilities support accurate clinical and surgical decisions.",
    guideLabel: "Imaging & laboratory",
    guideValue: "X-ray (incl. myelogram), ultrasound, CT & MRI",
    bookingNote: "Diagnostic workups are arranged following veterinary assessment or referral consultation.",
    details: [
      { label: "Advanced imaging", value: "X-ray (including myelogram), ultrasound, CT & MRI" },
      { label: "Internal & cardiac", value: "ECG, endoscopy, arthroscopy, blood pressure measurement" },
      { label: "Laboratory testing", value: "Haematology, microscopy, endocrinology, cytology" },
      { label: "Specialist procedures", value: "Oncology, cryosurgery, cardiology, hydrotherapy" },
    ],
    formValue: "Diagnostic Imaging & Workup",
  },
  {
    id: "emergency",
    label: "Urgent out-of-hours",
    heading: "Emergency veterinary cover outside clinic opening hours",
    summary:
      "When Bessbrook Veterinary Clinic is closed in the evenings, on weekends or on Bank Holidays, emergency care is provided by our out-of-hours partner Midnight Vet.",
    guideLabel: "Out-of-hours emergency partner",
    guideValue: "Midnight Vet: 028 9268 0680",
    bookingNote: "Do not use email for an urgent or out-of-hours emergency. Telephone Midnight Vet immediately on 028 9268 0680.",
    details: [
      { label: "Emergency partner", value: "Midnight Vet" },
      { label: "Emergency telephone", value: "028 9268 0680" },
      { label: "Clinic weekday hours", value: "Mon, Tue, Thu, Fri 09:00 to 18:00; Wed 09:00 to 16:00" },
      { label: "Clinic closures", value: "Saturday, Sunday & Bank Holidays closed" },
    ],
    formValue: "Routine Consultation",
    isEmergency: true,
  },
];

export const clinicalServices = [
  {
    group: "Everyday care & prevention",
    items: "Vaccinations, dietary advice, prescription food, pet passports, microchipping.",
  },
  {
    group: "Surgery & rehabilitation",
    items: "General and specialist surgery, dentistry, cardiology, hydrotherapy, therapeutic grooming.",
  },
  {
    group: "Specialist referrals",
    items: "Dr Billy McCartney (MVB, Dipl ECVS, DSAS (Orth), C Eng, MIMeche, FRCVS): orthopaedic surgery, hip dysplasia surgical treatment and canine spinal diseases.",
  },
  {
    group: "End-of-life support",
    items: "Compassionate pet cremation arrangements and supportive guidance for families.",
  },
];

export const diagnosticCapabilities = [
  {
    area: "Diagnostic imaging",
    detail: "X-ray (including myelogram), ultrasound, CT and MRI.",
  },
  {
    area: "Minimally invasive & monitoring",
    detail: "Arthroscopy, endoscopy, ECG and blood pressure measurement.",
  },
  {
    area: "In-house pathology",
    detail: "Haematology, microscopy, endocrinology and cytology.",
  },
  {
    area: "Targeted treatment",
    detail: "Oncology support and cryosurgery.",
  },
];

export const bessbrookMapMarkers = [
  { name: "Bessbrook Mill Pond", lat: 54.222, lon: -6.396, note: "Village heritage pond", side: "t" as const },
  { name: "Camlough Lake", lat: 54.192, lon: -6.458, note: "6 mins west", side: "l" as const },
  { name: "Newry City", lat: 54.175, lon: -6.338, note: "7 mins south-east", side: "r" as const },
  { name: "Slieve Gullion", lat: 54.136, lon: -6.45, note: "15 mins south-west", side: "l" as const },
];
