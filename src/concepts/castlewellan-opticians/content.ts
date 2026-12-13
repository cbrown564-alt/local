export interface OpticalService {
  id: string;
  label: string;
  price: string;
  summary: string;
  includes: string;
  audience: string;
}

export const CO_CONTACT = {
  businessName: "Castlewellan Opticians",
  address: "The Lodge, 1 Dublin Road, Castlewellan, BT31 9AG",
  town: "Castlewellan",
  postcode: "BT31 9AG",
  phone: "028 4377 1387",
  phoneHref: "tel:+442843771387",
  email: "info@castlewellanopticians.co.uk",
  hours: [
    { days: "Monday to Friday", time: "10:00 to 17:00" },
    { days: "Saturday", time: "10:00 to 14:00" },
    { days: "Sunday", time: "Closed" },
  ],
  lat: 54.256889,
  lon: -5.947277,
  mapHref: "https://www.google.com/maps/search/?api=1&query=1+Dublin+Road+Castlewellan+BT31+9AG",
} as const;

export const CO_MEDIA = {
  hero: {
    src: "/media/concepts/castlewellan-opticians/optical-atelier-hero.jpg",
    srcset:
      "/media/concepts/castlewellan-opticians/optical-atelier-hero-640.webp 640w, /media/concepts/castlewellan-opticians/optical-atelier-hero-1265.webp 1265w",
    alt: "Tortoiseshell, titanium, and cobalt acetate spectacle frames spaced along ash-wood and limestone dispensary shelves in daylight (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of the Castlewellan optical dispensary.",
  },
  lenses: {
    src: "/media/concepts/castlewellan-opticians/colorimeter-lens-craft.jpg",
    srcset:
      "/media/concepts/castlewellan-opticians/colorimeter-lens-craft-640.webp 640w, /media/concepts/castlewellan-opticians/colorimeter-lens-craft-1265.webp 1265w",
    alt: "Precision optical trial lenses and subtle pastel-tinted glass discs beside a tortoiseshell frame on pale stone (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of precision-tinted lenses and optical instruments.",
  },
} as const;

export const CO_SERVICES: OpticalService[] = [
  {
    id: "nhs-adult",
    label: "NHS Adult or Under-16 Sight Test",
    price: "Free*",
    summary: "Routine NHS-funded sight examination for eligible adults and all children under 16.",
    includes: "Full prescription check, front-and-back eye health review, and NHS optical voucher guidance where eligible.",
    audience: "NHS-eligible adults & under-16s",
  },
  {
    id: "private",
    label: "Standard Private Sight Test",
    price: "£30",
    summary: "Complete private vision examination including retinal photography to record eye health over time.",
    includes: "Prescription refinement, binocular balance check, and retinal photography.",
    audience: "Private adult patients",
  },
  {
    id: "advanced",
    label: "Advanced Eye Examination",
    price: "£35",
    summary: "Deeper imaging and health check using retinal photography and OCT scanning where indicated.",
    includes: "Eye-pressure checks, retinal imaging, OCT scan where indicated, glaucoma check, and post-op cataract review.",
    audience: "Detailed eye health monitoring",
  },
  {
    id: "dry-eye",
    label: "Dry Eye Assessment",
    price: "From £40",
    summary: "Targeted tear-film and lid-health clinic for gritty, sandy, burning, watery, or screen-tired eyes.",
    includes: "Detailed tear-film evaluation and a tailored home and in-clinic treatment plan.",
    audience: "Sore, gritty, or watering eyes",
  },
  {
    id: "contact-lens",
    label: "Contact Lens Assessment & Teach",
    price: "£20",
    summary: "Fitting for daily disposables, monthly reusables, toric, multifocal, or irregular-cornea lenses.",
    includes: "Full new-wearer handling teach plus aftercare appointments included.",
    audience: "New or existing lens wearers",
  },
  {
    id: "myopia",
    label: "Myopia Management (HOYA MiYOSMART)",
    price: "Consultation on enquiry",
    summary: "Specialist D.I.M.S. spectacle lenses clinically designed to correct vision and slow short-sightedness progression in children.",
    includes: "Fits regular frames cleanly with ongoing child prescription monitoring.",
    audience: "Short-sighted children & teens",
  },
  {
    id: "visual-stress",
    label: "Visual Stress Clinic (Cerium Colorimeter)",
    price: "Consultation on enquiry",
    summary: "Scientific colour-space assessment across 360 degrees to relieve reading glare, headaches, or moving print.",
    includes: "Precision-tinted lenses individually spectrally checked by Cerium.",
    audience: "Reading glare & Meares-Irlen symptoms",
  },
  {
    id: "ear-care",
    label: "Ear Care & Hearing Consultation",
    price: "Consultation on enquiry",
    summary: "Independent local ear and hearing care alongside our Castlewellan eye clinics.",
    includes: "Dedicated ear care appointment at The Lodge; fee and availability confirmed when booking.",
    audience: "Ear health & hearing checks",
  },
];

export const CO_MAP_MARKERS = [
  { name: "Dundrum", lon: -5.8442, lat: 54.2595, note: "6 min drive", side: "r" as const },
  { name: "Newcastle", lon: -5.8897, lat: 54.2121, note: "8 min drive", side: "b" as const },
  { name: "Clough", lon: -5.8368, lat: 54.2908, note: "8 min drive", side: "r" as const },
  { name: "Rathfriland", lon: -6.1592, lat: 54.2367, note: "18 min drive", side: "r" as const },
];
