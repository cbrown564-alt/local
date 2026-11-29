/* Lee Opticians — the five verified services, shared by the "one, or two?"
   hero (which converges on one of them) and the trial case below it (which
   lays all five out). `lines` are the verified service sentences broken at
   their own commas; nothing is added. `value` is the option the slip books. */

export interface LoService {
  id: "exam" | "dispense" | "night" | "contact" | "dry";
  no: string;
  name: string;
  short: string;
  value: string;
  tint: string;
  lines: [string, string, string];
}

export const services: LoService[] = [
  {
    id: "exam",
    no: "01",
    name: "Eye examinations",
    short: "Eye examination",
    value: "Comprehensive Eye Examination (NHS or Private)",
    tint: "#f1dd9c",
    lines: [
      "NHS and private.",
      "Thorough sight testing and ocular health checks.",
      "Unhurried consultation time for adults and children.",
    ],
  },
  {
    id: "dispense",
    no: "02",
    name: "Bespoke eyewear",
    short: "Bespoke eyewear dispensing",
    value: "Bespoke Eyewear Dispensing",
    tint: "#ecb98a",
    lines: [
      "Individual frame styling.",
      "Precision lens matching.",
      "Tailored to your prescription, face balance and daily visual tasks.",
    ],
  },
  {
    id: "night",
    no: "03",
    name: "Night Lenses",
    short: "Night Lenses (orthokeratology)",
    value: "Night Lenses (Orthokeratology)",
    tint: "#b9c2ef",
    lines: [
      "Orthokeratology: custom overnight corrective lenses.",
      "They gently reshape vision while you sleep.",
      "Daytime hours free from glasses or contacts.",
    ],
  },
  {
    id: "contact",
    no: "04",
    name: "Contact lenses",
    short: "Contact lens consultation",
    value: "Contact Lens Consultation",
    tint: "#a9dcd6",
    lines: [
      "Daily, monthly, multifocal and astigmatic fittings.",
      "Regular clinical aftercare.",
      "Across all three practices.",
    ],
  },
  {
    id: "dry",
    no: "05",
    name: "Dry Eye Clinic",
    short: "Dry Eye Clinic",
    value: "Dry Eye Clinic",
    tint: "#f3bdb8",
    lines: [
      "Targeted assessment.",
      "Practical management plans.",
      "For gritty, watery or tired eyes caused by screen work or tear-film imbalance.",
    ],
  },
];

export const practices = [
  { id: "warrenpoint", label: "Warrenpoint", value: "Warrenpoint (10-12 Charlotte Street)" },
  { id: "crossmaglen", label: "Crossmaglen", value: "Crossmaglen (25 The Square)" },
  { id: "camlough", label: "Camlough", value: "Camlough (2 Crawfords Glen)" },
];
