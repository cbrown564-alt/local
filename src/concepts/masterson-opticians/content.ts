export const business = {
  name: "Masterson Opticians",
  town: "Newry",
  address: "2 Kildare Street, Newry, Co. Down, BT34 1DQ",
  phone: "028 3026 2564",
  phoneHref: "tel:+442830262564",
  mobile: "07421 263457",
  mobileHref: "tel:+447421263457",
  email: "mastersonopticians@outlook.com",
  emailHref: "mailto:mastersonopticians@outlook.com",
  website: "https://www.mastersonopticians.com/",
  websiteLabel: "mastersonopticians.com",
  hours: "Mon–Fri 9:00am–5:30pm · Sat 9:00am–1:00pm",
  lat: 54.17732,
  lon: -6.33677,
};

export const moImages = {
  hero: {
    jpg: "/media/concepts/masterson-opticians/newry-eyewear-gallery-studio.jpg",
    webp1265: "/media/concepts/masterson-opticians/newry-eyewear-gallery-studio-1265.webp",
    webp640: "/media/concepts/masterson-opticians/newry-eyewear-gallery-studio-640.webp",
    alt: "Airy modern independent optician gallery with pale oak shelving, travertine plinths and sculptural European acetate and titanium frames",
    caption: "AI visualisation · Independent eyewear gallery and dispensing studio",
  },
  detail: {
    jpg: "/media/concepts/masterson-opticians/parisian-acetate-trial-lenses.jpg",
    webp1265: "/media/concepts/masterson-opticians/parisian-acetate-trial-lenses-1265.webp",
    webp640: "/media/concepts/masterson-opticians/parisian-acetate-trial-lenses-640.webp",
    alt: "Handcrafted tortoiseshell acetate and brushed titanium spectacle frames resting on pale stone beside an optical trial lens set and brass caliper",
    caption: "AI visualisation · Handcrafted independent frames and clinical optics",
  },
};

export interface ClinicalService {
  id: string;
  name: string;
  summary: string;
  note: string;
}

export const clinicalServices: ClinicalService[] = [
  {
    id: "eye-exam",
    name: "Comprehensive Eye Examination & NIPEARS",
    summary: "Thorough sight testing, ocular hypertension monitoring, dry eye checks, glaucoma screening and urgent NIPEARS appointments.",
    note: "Led by Séamus & Dearbháil O'Rourke",
  },
  {
    id: "ortho-k",
    name: "Night Lenses (Orthokeratology) & Myopia",
    summary: "Specialist overnight corneal lenses for clear daytime vision without glasses, alongside structured myopia management for children.",
    note: "Tailored clinical fitting",
  },
  {
    id: "eyewear-glazing",
    name: "Independent Eyewear & Same-Day Glazing",
    summary: "Curated frames from Paris and Belgium paired with DriveSafe, PhotoFusion X and progressive lenses, plus on-the-day spectacle repairs.",
    note: "Same-day glazing service available",
  },
  {
    id: "home-hearing",
    name: "Home Eye Exams & Hearing Care",
    summary: "Domiciliary eye examinations for patients unable to travel to Kildare Street, alongside full in-practice hearing care.",
    note: "Personalised family practice care",
  },
];

export const eyewearHouses = [
  {
    brand: "FACE A FACE (Paris)",
    origin: "Architectural French acetate frames blending modern art, vibrant palettes and refined craftsmanship.",
  },
  {
    brand: "Theo Eyewear (Belgium)",
    origin: "One of the few practices in Northern Ireland stocking Antwerp's bold independent design house.",
  },
  {
    brand: "Silhouette, Gucci & Saint Laurent",
    origin: "Featherweight Austrian rimless titanium alongside timeless luxury fashion frames.",
  },
  {
    brand: "Oakley, Ray-Ban, Wolf & Children's Nano / Tomato Specs",
    origin: "Performance sport optics, everyday classics and durable paediatric frames tailored to growing faces.",
  },
];

export const moMapMarkers = [
  { name: "Newry Cathedral", lat: 54.1753, lon: -6.3385 },
  { name: "Hill Street", lat: 54.1742, lon: -6.3381 },
  { name: "The Quays Newry", lat: 54.1704, lon: -6.3408 },
  { name: "Warrenpoint", lat: 54.0992, lon: -6.2528 },
];
