export const business = {
  name: "Mourne Veterinary Clinic",
  shortName: "Mourne Vets",
  town: "Kilkeel",
  county: "County Down",
  address: "2 Newcastle Road, Kilkeel, Newry, County Down, BT34 4AP",
  postcode: "BT34 4AP",
  lat: 54.06678,
  lon: -5.9985,
  phone: "028 4176 2537",
  phoneHref: "tel:+442841762537",
  website: "https://mourneveterinaryclinic.co.uk/",
  websiteLabel: "mourneveterinaryclinic.co.uk",
  hoursSummary: "Mon–Fri 9:00am–6:00pm · Sat 9:00am–12:00pm · 24/7 in-house emergency cover",
} as const;

export const practiceHighlights = [
  "24/7, 365-day in-house emergency vets",
  "15-minute standard consultations",
  "On-site digital X-ray, surgery & lab",
  "24-hour farm ambulatory support",
  "Monthly Pet Health Plans from £13",
] as const;

export interface FeeItem {
  id: string;
  label: string;
  price: number;
  priceLabel: string;
  detail: string;
}

export const routineFees: readonly FeeItem[] = [
  {
    id: "first-consult",
    label: "First consultation (15 minutes)",
    price: 42.5,
    priceLabel: "£42.50",
    detail: "Full clinical examination with an experienced Kilkeel vet.",
  },
  {
    id: "repeat-consult",
    label: "Repeat consultation",
    price: 32.5,
    priceLabel: "£32.50",
    detail: "Follow-up assessment and treatment review for an ongoing case.",
  },
  {
    id: "dog-booster",
    label: "Dog annual booster (incl. consultation)",
    price: 40.0,
    priceLabel: "£40.00",
    detail: "Yearly booster and full nose-to-tail health check (£75.00 with Kennel Cough).",
  },
  {
    id: "cat-booster",
    label: "Cat annual booster incl. Flu/Ent/FeLV",
    price: 37.5,
    priceLabel: "£37.50",
    detail: "Includes consultation and annual feline protection.",
  },
  {
    id: "dog-primary",
    label: "Puppy / primary vaccination course",
    price: 62.5,
    priceLabel: "£62.50",
    detail: "Starter vaccination course with consultation (£102.50 with Kennel Cough).",
  },
  {
    id: "microchip",
    label: "Microchipping",
    price: 20.5,
    priceLabel: "£20.50",
    detail: "Legal requirement for all dogs over eight weeks; also available for cats.",
  },
  {
    id: "dog-dental",
    label: "Dog dental assessment, scale & polish",
    price: 110.01,
    priceLabel: "From £110.01",
    detail: "Includes anaesthesia, pain relief, hospitalisation and post-op checks (<25kg £110.01; 25kg+ £131.00).",
  },
  {
    id: "cat-dental",
    label: "Cat dental assessment, scale & polish",
    price: 118.0,
    priceLabel: "£118.00",
    detail: "Full dental examination, anaesthesia, monitoring and post-op checks.",
  },
] as const;

export const healthPlans = [
  { id: "rabbit", label: "Rabbit", monthly: 13.0, note: "Annual checks, vaccinations & preventative care" },
  { id: "cat", label: "Cat", monthly: 21.0, note: "Annual booster, vet-prescribed flea/worm & 6-month nurse check" },
  { id: "small-dog", label: "Small Dog (up to 10kg)", monthly: 21.0, note: "Vaccines incl. Kennel Cough, parasite care & wellness blood screen" },
  { id: "medium-dog", label: "Medium Dog (10.1–25kg)", monthly: 23.0, note: "Vaccines incl. Kennel Cough, parasite care & wellness blood screen" },
  { id: "large-dog", label: "Large Dog (25.1–40kg)", monthly: 25.75, note: "Vaccines incl. Kennel Cough, parasite care & wellness blood screen" },
  { id: "xl-dog", label: "Extra-Large Dog (40.1kg+)", monthly: 30.5, note: "Vaccines incl. Kennel Cough, parasite care & wellness blood screen" },
] as const;

export const farmServices = [
  {
    id: "beef",
    title: "Beef Services",
    body: "Herd health planning, fertility checks, calvings and 24-hour emergency ambulatory visits across Mourne holdings.",
  },
  {
    id: "dairy",
    title: "Dairy Services",
    body: "Routine fertility visits, mastitis investigation, metabolic diagnostics and rapid on-farm support every day of the year.",
  },
  {
    id: "sheep",
    title: "Sheep Services",
    body: "Flock vaccination guidance, lambing cover, parasite control and practical advice for upland and lowland flocks.",
  },
  {
    id: "smallholder",
    title: "Smallholder Services",
    body: "Approachable veterinary support for family smallholdings, hobby flocks and rural County Down keepers.",
  },
] as const;

export const mvImages = {
  hero: {
    jpg: "/media/concepts/mourne-veterinary-clinic/kilkeel-veterinary-consult.jpg",
    webp1265: "/media/concepts/mourne-veterinary-clinic/kilkeel-veterinary-consult-1265.webp",
    webp640: "/media/concepts/mourne-veterinary-clinic/kilkeel-veterinary-consult-640.webp",
    alt: "Sunlit County Down veterinary consultation room with pale sage walls, oak examination bench, stethoscope tray and a calm golden border collie",
    caption: "Unhurried 15-minute consultations with full on-site diagnostics in Kilkeel.",
  },
  detail: {
    jpg: "/media/concepts/mourne-veterinary-clinic/mourne-farm-pastures.jpg",
    webp1265: "/media/concepts/mourne-veterinary-clinic/mourne-farm-pastures-1265.webp",
    webp640: "/media/concepts/mourne-veterinary-clinic/mourne-farm-pastures-640.webp",
    alt: "Early morning sunlight across green County Down pastures, dry-stone walls, dairy cattle and sheep below the Mourne Mountains",
    caption: "Genuine mixed-practice vets supporting Kilkeel and Mourne farms 24 hours a day.",
  },
} as const;

export const mvMapMarkers = [
  { name: "Kilkeel Harbour", lon: -5.9952, lat: 54.0558, note: "2 min drive", side: "b" as const },
  { name: "Annalong", lon: -5.9053, lat: 54.1045, note: "10 min coast", side: "r" as const },
  { name: "Atticall", lon: -6.0382, lat: 54.1118, note: "8 min inland", side: "t" as const },
  { name: "Cranfield", lon: -6.0598, lat: 54.0296, note: "7 min south", side: "l" as const },
];
