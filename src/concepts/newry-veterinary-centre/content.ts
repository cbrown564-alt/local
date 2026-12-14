export const business = {
  name: "Newry Veterinary Centre",
  shortName: "Newry Vets",
  town: "Newry",
  county: "County Down",
  address: "39a Patrick Street, Newry, County Down, BT35 8EB",
  postcode: "BT35 8EB",
  lat: 54.17438,
  lon: -6.34453,
  phone: "028 3026 2266",
  phoneHref: "tel:+442830262266",
  website: "https://www.newryvets.co.uk/",
  foundedYear: "2000",
  founders: "Liam Fitzsimons, Paul Fegan and Cary Grant",
  hoursSummary: "Mon to Fri 8:30am to 6:00pm · Sat 9:30am to 1:00pm · Sun closed",
  emergencySummary: "Round-the-clock emergency support via 028 3026 2266",
} as const;

export interface CareItem {
  title: string;
  tag: string;
  summary: string;
  detail: string;
}

export const smallAnimalServices: readonly CareItem[] = [
  {
    title: "Consultations & Vaccinations",
    tag: "Preventive care",
    summary:
      "Thorough nose-to-tail examinations, primary puppy and kitten courses, annual boosters and tailored health advice for pets across Newry and Warrenpoint.",
    detail: "Morning, afternoon and Saturday surgery appointments",
  },
  {
    title: "Pet Dental Care",
    tag: "Cats, dogs & rabbits",
    summary:
      "Routine oral checks through to ultrasonic scale and polish procedures and extractions, caring carefully for dogs, cats and rabbits.",
    detail: "Dedicated surgical theatre and recovery monitoring",
  },
  {
    title: "Flea, Tick, Worm & Microchipping",
    tag: "Year-round protection",
    summary:
      "Prescription parasite prevention matched to your pet's lifestyle alongside quick, compliant microchipping and registration checks.",
    detail: "Covered neatly alongside our Pet Health Plan",
  },
  {
    title: "Neutering & Pet Travel",
    tag: "Surgery & travel",
    summary:
      "Routine spaying and castration in our onsite surgical theatre, plus official pet travel documentation prepared ahead of ferry or overseas trips.",
    detail: "Pre-operative guidance and recovery checks included",
  },
  {
    title: "Nurse, Senior, Diabetes & Weight Clinics",
    tag: "Ongoing support",
    summary:
      "Dedicated nurse consultations supporting older companions, mobility checks, diabetic stabilisation and gradual, sustainable weight management.",
    detail: "Calm continuity with our veterinary nursing team",
  },
  {
    title: "Pet Health Plan & Budget Clarity",
    tag: "Clear planning",
    summary:
      "Spread the cost of routine preventive care through our Pet Health Plan, with open discussions around treatment budgets and pet insurance from the outset.",
    detail: "Ask reception about plan cover and insurance claims",
  },
];

export const clinicFacilities: readonly { title: string; detail: string }[] = [
  {
    title: "In-House Laboratory",
    detail: "Fast blood, urine and diagnostic testing on Patrick Street so treatment starts without delay.",
  },
  {
    title: "Surgical Theatre & Recovery Kennels",
    detail: "Dedicated theatre suite backed by calm, supervised recovery kennels for day procedures.",
  },
  {
    title: "Diagnostic Ultrasound",
    detail: "Non-invasive imaging on site to assess soft-tissue findings, pregnancies and internal health.",
  },
  {
    title: "Spacious Outdoor Area",
    detail: "Enclosed outdoor exercise space at 39a Patrick Street for comfortable hospitalised stays.",
  },
  {
    title: "RCVS Practice Standards Accredited",
    detail: "VetPartners member practice accredited under the RCVS Practice Standards Scheme and a student vet and nurse training practice.",
  },
];

export const farmServices: readonly CareItem[] = [
  {
    title: "Cattle & Sheep Vaccinations",
    tag: "Herd & flock health",
    summary:
      "Planned vaccination programmes and routine checks structured around seasonal calving, lambing and housing calendars across County Down.",
    detail: "Practical herd and flock health planning",
  },
  {
    title: "Bull & Ram Fertility Testing",
    tag: "Pre-breeding",
    summary:
      "Pre-season breeding soundness and fertility assessments to identify issues early before turnout and protect conception rates.",
    detail: "Book ahead of spring and autumn breeding windows",
  },
  {
    title: "Bovine Scanning",
    tag: "Reproductive care",
    summary:
      "Reliable pregnancy diagnosis and reproductive ultrasound scanning on farm to keep herd fertility records accurate and timely.",
    detail: "Clear on-farm findings to guide management decisions",
  },
  {
    title: "Onsite Lab, Theatre & Prompt Callouts",
    tag: "Rapid response",
    summary:
      "Backed by our Patrick Street onsite laboratory, surgical theatre and prep facilities, with prompt farm callouts whenever stock need attention.",
    detail: "Telephone 028 3026 2266 for callout dispatch",
  },
];

export interface DepartmentServiceOption {
  id: string;
  label: string;
  prepNote: string;
}

export const departmentOptions: Record<"small-animal" | "farm", readonly DepartmentServiceOption[]> = {
  "small-animal": [
    {
      id: "vaccinations-check",
      label: "Vaccinations & Health Check",
      prepNote: "Please bring your pet's vaccination record if you have it to hand.",
    },
    {
      id: "dental-check",
      label: "Pet Dental Check (dog, cat or rabbit)",
      prepNote: "Note any changes in appetite, chewing habits or gum sensitivity.",
    },
    {
      id: "nurse-senior-weight",
      label: "Nurse, Senior, Diabetes or Weight Clinic",
      prepNote: "Our nursing team can review current diet, weight history or glucose readings.",
    },
    {
      id: "neutering-microchip",
      label: "Neutering or Microchipping",
      prepNote: "Reception will confirm age suitability, pre-op fasting guidance and morning drop-off.",
    },
    {
      id: "parasite-plan",
      label: "Flea, Tick & Worm Control / Pet Health Plan",
      prepNote: "Let us know your pet's approximate weight so we can prepare tailored preventive options.",
    },
    {
      id: "pet-travel",
      label: "Pet Travel Documentation",
      prepNote: "Share your destination country and travel dates early so timings meet entry rules.",
    },
  ],
  farm: [
    {
      id: "bovine-scanning",
      label: "Bovine Scanning",
      prepNote: "Include approximate head count and handling facility access when speaking with the desk.",
    },
    {
      id: "fertility-testing",
      label: "Bull & Ram Fertility Testing",
      prepNote: "Mention number of sires and target turnout date so we can schedule an on-farm slot.",
    },
    {
      id: "cattle-sheep-vax",
      label: "Cattle & Sheep Vaccinations & Routine Checks",
      prepNote: "Confirm herd or flock numbers and any prior vaccination dates.",
    },
    {
      id: "farm-callout",
      label: "Prompt Farm Callout or Sick Stock Visit",
      prepNote: "Have your yard postcode, access directions and stock symptoms ready for our farm vet.",
    },
    {
      id: "lab-theatre-prep",
      label: "Onsite Lab Tests or Surgical Prep",
      prepNote: "Our Patrick Street lab and surgical prep team will advise on sample handling or transport.",
    },
  ],
};

export const nvImages = {
  hero: {
    jpg: "/media/concepts/newry-veterinary-centre/patrick-street-consult-room.jpg",
    webp1265: "/media/concepts/newry-veterinary-centre/patrick-street-consult-room-1265.webp",
    webp640: "/media/concepts/newry-veterinary-centre/patrick-street-consult-room-640.webp",
    alt: "Daylit veterinary consultation room with stainless examination table, clinical cabinetry, stethoscope and warm timber accents (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration depicting a bright small-animal consultation suite in the calm clinical character of Patrick Street.",
  },
  detail: {
    jpg: "/media/concepts/newry-veterinary-centre/county-down-pasture-herd.jpg",
    webp1265: "/media/concepts/newry-veterinary-centre/county-down-pasture-herd-1265.webp",
    webp640: "/media/concepts/newry-veterinary-centre/county-down-pasture-herd-640.webp",
    alt: "Healthy dairy and beef cattle grazing across sunlit green County Down pasture bordered by stone walls and hedgerows (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration representing County Down pasture and livestock holdings served by our farm veterinary team.",
  },
} as const;

export const nvMapMarkers = [
  { name: "Warrenpoint", lat: 54.1, lon: -6.253, note: "12 min south-east", side: "r" as const },
  { name: "Bessbrook", lat: 54.198, lon: -6.395, note: "8 min north-west", side: "l" as const },
  { name: "Camlough", lat: 54.179, lon: -6.41, note: "10 min west", side: "l" as const },
  { name: "Slieve Gullion", lat: 54.122, lon: -6.433, note: "South Armagh farms", side: "b" as const },
];
