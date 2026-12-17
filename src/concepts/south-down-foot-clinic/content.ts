import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "South Down Foot Clinic",
  town: "Warrenpoint",
  address: "32 Newry Street, Warrenpoint, Co. Down, BT34 3JZ",
  phone: "028 4125 8110",
  phoneHref: "tel:+442841258110",
  email: "southdownfootclinic@gmail.com",
  emailHref: "mailto:southdownfootclinic@gmail.com",
  secondaryEmail: "info@southdownfootclinic.com",
  secondaryEmailHref: "mailto:info@southdownfootclinic.com",
  website: "https://www.southdownfootclinic.com/",
  websiteLabel: "southdownfootclinic.com",
  founded: 2015,
  hoursWeekday: "Mon, Tue, Thu, Fri: 10:00am–4:00pm",
  hoursWednesday: "Wed: 11:00am–7:00pm (late evening clinic)",
  hoursWeekend: "Sat–Sun: Closed",
  lat: 54.10181,
  lon: -6.2571,
};

export const sfImages = {
  hero: {
    jpg: "/media/concepts/south-down-foot-clinic/warrenpoint-podiatry-suite.jpg",
    webp1265: "/media/concepts/south-down-foot-clinic/warrenpoint-podiatry-suite-1265.webp",
    webp640: "/media/concepts/south-down-foot-clinic/warrenpoint-podiatry-suite-640.webp",
    alt: "Daylit ground-floor podiatry treatment room with deep mineral-teal fluted wall panelling, oak cabinetry, modern treatment chair and a floor-level gait pressure scanner plate",
    caption: "AI visualisation · Ground-floor podiatry suite in Warrenpoint",
  },
  detail: {
    jpg: "/media/concepts/south-down-foot-clinic/phits-3d-orthotics-bench.jpg",
    webp1265: "/media/concepts/south-down-foot-clinic/phits-3d-orthotics-bench-1265.webp",
    webp640: "/media/concepts/south-down-foot-clinic/phits-3d-orthotics-bench-640.webp",
    alt: "Pair of custom 3D-printed lattice Phits orthotic insoles beside a tablet displaying a dynamic plantar pressure footscan heatmap and neutral athletic shoes on a stone bench",
    caption: "AI visualisation · RSscan Footscan pressure map and Phits 3D printed orthotics",
  },
};

export interface ClinicalTreatment {
  num: string;
  name: string;
  summary: string;
}

export const clinicalTreatments: ClinicalTreatment[] = [
  {
    num: "01",
    name: "Routine Foot Care",
    summary:
      "Thorough nail cutting, hard skin and callus reduction, corn removal and general foot health checks for children, adults and older patients.",
  },
  {
    num: "02",
    name: "Foot Scan Assessment & Phits 3D Printed Orthotics",
    summary:
      "Dynamic RSscan Footscan pressure mapping translated directly into lightweight, custom-engineered Phits 3D printed orthotics.",
  },
  {
    num: "03",
    name: "Biomechanical Assessment",
    summary:
      "Detailed gait, joint and lower-limb alignment assessment to pinpoint the cause of heel, arch, ankle, knee or sports-related foot pain.",
  },
  {
    num: "04",
    name: "Verrucae Treatment",
    summary:
      "Targeted clinical verruca assessment and treatment plans tailored to patient age, skin sensitivity and activity levels.",
  },
  {
    num: "05",
    name: "Minor Toenail Surgery",
    summary:
      "In-clinic minor surgical procedures for persistent or painful ingrowing toenails performed under local anaesthetic with structured aftercare.",
  },
  {
    num: "06",
    name: "Neurological & Vascular Assessment",
    summary:
      "Circulation and nerve-sensation screening to monitor high-risk feet and support preventative care plans.",
  },
  {
    num: "07",
    name: "Laser Therapy",
    summary:
      "Non-invasive clinical laser therapy options supporting targeted lower-limb and foot treatment plans.",
  },
  {
    num: "08",
    name: "Steroid Injections",
    summary:
      "Clinical steroid injection assessment and administration where appropriate for persistent inflammatory foot conditions.",
  },
];

export interface Clinician {
  name: string;
  role: string;
  note: string;
}

export const clinicians: Clinician[] = [
  {
    name: "Susan Coburn",
    role: "Full-Time Podiatrist",
    note: "Full-time clinical podiatry across routine care, gait assessments, orthotics and minor procedures.",
  },
  {
    name: "Paul Haughian",
    role: "Part-Time Podiatrist",
    note: "Part-time clinical sessions supporting routine foot care, biomechanical evaluation and ongoing review.",
  },
  {
    name: "Olivia Donnelly",
    role: "Full-Time Podiatrist",
    note: "BSc Podiatry, Ulster University (2025). Full-time clinical care across general and specialist podiatry.",
  },
];

export interface TriageOption {
  id: string;
  label: string;
  detail: string;
  prep: string;
}

export const triageOptions: TriageOption[] = [
  {
    id: "routine",
    label: "Routine Foot Care",
    detail: "Nails, corns, callus and general foot health",
    prep: "Ideal for regular maintenance at our ground-floor clinic or via a domiciliary home visit.",
  },
  {
    id: "phits",
    label: "Phits 3D Orthotics & Gait Scan",
    detail: "RSscan Footscan pressure plate and custom 3D insoles",
    prep: "Bring your everyday shoes or running footwear so we can assess wear patterns alongside your scan.",
  },
  {
    id: "biomechanical",
    label: "Biomechanical Assessment",
    detail: "Heel, arch, sports or lower-limb alignment pain",
    prep: "Wear comfortable clothing that allows easy assessment of walking and lower-limb movement.",
  },
  {
    id: "verrucae-laser",
    label: "Verrucae or Laser Therapy",
    detail: "Targeted verruca care and clinical laser sessions",
    prep: "Your podiatrist will review history and recommend the most suitable course of treatment.",
  },
  {
    id: "nail-surgery",
    label: "Minor Toenail Surgery",
    detail: "Assessment and surgical care for ingrowing nails",
    prep: "We begin with a clinical consultation to confirm suitability, procedure steps and recovery.",
  },
  {
    id: "neuro-steroid",
    label: "Neuro-Vascular or Steroid Care",
    detail: "Circulation and nerve screening or steroid injections",
    prep: "Please bring a current medication list to help your podiatrist tailor clinical care safely.",
  },
];

export const sfMapMarkers: MapMarker[] = [
  { name: "Warrenpoint Square", lon: -6.2508, lat: 54.0989, note: "2 min walk", side: "r" },
  { name: "Rostrevor", lon: -6.1975, lat: 54.1016, note: "6 min east", side: "r" },
  { name: "Narrow Water", lon: -6.2804, lat: 54.1157, note: "4 min NW", side: "l" },
  { name: "Newry City", lon: -6.3402, lat: 54.1751, note: "12 min NW", side: "l" },
  { name: "Carlingford Lough", lon: -6.21, lat: 54.065, note: "Lough shore", side: "b" },
];
