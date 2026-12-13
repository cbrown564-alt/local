export const DV_CONTACT = {
  businessName: "Dock Street Vets",
  address: "6 Dock Street, Warrenpoint, Co. Down, BT34 3LZ",
  town: "Warrenpoint",
  postcode: "BT34 3LZ",
  phone: "028 4179 8574",
  phoneHref: "tel:+442841798574",
  email: "info@dockstreetvets.co.uk",
  hours: [
    { day: "Monday to Wednesday", time: "9:00am – 5:00pm" },
    { day: "Thursday (late evening)", time: "9:00am – 7:00pm" },
    { day: "Friday", time: "9:00am – 5:00pm" },
    { day: "Saturday", time: "9:00am – 12:00pm" },
    { day: "Sunday", time: "Closed (emergencies via 028 4179 8574)" },
  ],
  lat: 54.100039,
  lon: -6.254715,
  mapHref: "https://www.google.com/maps/search/?api=1&query=6+Dock+Street+Warrenpoint+BT34+3LZ",
} as const;

export const DV_MEDIA = {
  hero: {
    src: "/media/concepts/dock-street-vets/coastal-vet-practice-hero.jpg",
    srcset:
      "/media/concepts/dock-street-vets/coastal-vet-practice-hero-640.webp 640w, /media/concepts/dock-street-vets/coastal-vet-practice-hero-1265.webp 1265w",
    alt: "Calm golden retriever seated on a pale oak bench inside a sunlit sea-glass teal coastal veterinary clinic (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of the Warrenpoint consultation room.",
  },
  cat: {
    src: "/media/concepts/dock-street-vets/tabby-cat-checkup.jpg",
    srcset:
      "/media/concepts/dock-street-vets/tabby-cat-checkup-640.webp 640w, /media/concepts/dock-street-vets/tabby-cat-checkup-1265.webp 1265w",
    alt: "Relaxed ginger-and-white tabby cat resting comfortably on a sage-teal fleece blanket on a sunlit veterinary bench (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of gentle feline consultation care.",
  },
} as const;

export const DV_SERVICES = [
  {
    title: "Preventative health & annual checks",
    detail:
      "Thorough yearly examinations to catch issues early, alongside practical guidance on nutrition, dental health, and life-stage care.",
  },
  {
    title: "Vaccinations & yearly boosters",
    detail:
      "Primary courses and annual boosters for dogs, cats, and rabbits, with appointments available throughout the day.",
  },
  {
    title: "Parasite prevention plans",
    detail:
      "Tailored flea, tick, and worm protection suited to your pet’s routine, protecting both animals and households.",
  },
  {
    title: "Microchipping",
    detail:
      "Quick in-consultation microchipping for dogs (required by law in Northern Ireland by 8 weeks old) and strongly recommended for cats.",
  },
  {
    title: "Soft-tissue & orthopaedic surgery",
    detail:
      "Neutering, soft-tissue procedures, and orthopaedic surgery with attentive monitoring throughout your pet’s stay.",
  },
  {
    title: "Veterinary dentistry",
    detail:
      "Dental checks during annual exams plus routine de-scale, polish, and dental procedures.",
  },
];

export const DV_SPECIES = ["Dog", "Cat", "Rabbit / Small pet"] as const;

export const DV_REASONS = [
  { id: "register", label: "Register a new pet with the practice", note: "We will request prior vet history if moving from another clinic.", urgent: false },
  { id: "vaccine", label: "Annual health check & vaccination booster", note: "Bring any previous vaccination card if you have one.", urgent: false },
  { id: "puppy", label: "Puppy / kitten first check & microchipping", note: "Dogs in NI must be microchipped by 8 weeks old.", urgent: false },
  { id: "parasite", label: "Flea, tick & worming prevention plan", note: "Tailored to your pet’s current weight and outdoor routine.", urgent: false },
  { id: "dental", label: "Dental check, de-scale or polish enquiry", note: "Starts with an oral check during consultation.", urgent: false },
  { id: "surgery", label: "Neutering or surgical consultation", note: "Pre-operative assessment and care plan with our surgical team.", urgent: false },
  {
    id: "urgent",
    label: "Urgent / unwell pet today",
    note: "Do not email for an unwell or injured pet — phone 028 4179 8574 straight away for immediate veterinary advice or emergency triage.",
    urgent: true,
  },
] as const;

export const DV_SLOTS = [
  "Weekday morning (Mon–Fri, 9am–12pm)",
  "Weekday afternoon (Mon–Fri, 2pm–5pm)",
  "Thursday late evening (5pm–7pm)",
  "Saturday morning (9am–12pm)",
] as const;

export const DV_MAP_MARKERS = [
  { name: "Rostrevor", lon: -6.2033, lat: 54.1070, note: "6 min coast", side: "r" as const },
  { name: "Newry", lon: -6.3428, lat: 54.1769, note: "12 min drive", side: "l" as const },
  { name: "Burren", lon: -6.2651, lat: 54.1292, note: "5 min drive", side: "t" as const },
  { name: "Kilkeel", lon: -6.0033, lat: 54.0640, note: "22 min coast", side: "l" as const },
];
