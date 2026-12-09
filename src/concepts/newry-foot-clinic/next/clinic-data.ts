/* Newry Foot Clinic — shared facts for the three "next" directions.

   Every fact here was read from newryfootclinic.co.uk on 9 December 2026
   (home, about, prices and the eight treatment pages). Nothing is carried over
   from directories, which disagree with the clinic on hours. Conditions are
   only attached to a treatment where the clinic's own page names them.
   Source notes: research/concepts/newry-foot-clinic/newry-foot-clinic-brief.md */

export const BASE_ROUTE = "/for/newry-foot-clinic-n6f2/next";

export const CLINIC = {
  name: "Newry Foot Clinic",
  phone: "028 3027 8141",
  phoneHref: "tel:+442830278141",
  email: "enquiries@newryfootclinic.co.uk",
  street: "7 John Mitchel Place",
  town: "Newry",
  postcode: "BT34 2BP",
  address: "7 John Mitchel Place, Newry, BT34 2BP",
  hours: "Monday to Friday, 9am to 5pm",
  closed: "Closed Saturday and Sunday",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Newry+Foot+Clinic+7+John+Mitchel+Place+Newry+BT34+2BP",
  lat: 54.1724,
  lon: -6.3376,
};

export const ACCESS = [
  { label: "Ground floor", detail: "Full disabled access and customer toilets." },
  { label: "On-street parking", detail: "Ample parking on John Mitchel Place." },
  { label: "Five minutes on foot", detail: "From Newry Bus Station and Hill Street." },
  { label: "Opposite the health centre", detail: "Facing John Mitchel Health Centre." },
];

export type Fee = {
  id: string;
  name: string;
  short: string;
  price: string;
  from?: boolean;
  note: string;
  /** Value used in the appointment request. */
  option: string;
};

export const FEES: Fee[] = [
  {
    id: "initial",
    name: "Initial assessment",
    short: "First visit",
    price: "£50",
    note: "Your first consultation. A full history, then diagnosis and a plan before any treatment.",
    option: "Initial assessment",
  },
  {
    id: "routine",
    name: "Routine podiatry",
    short: "Routine",
    price: "£45",
    note: "Corns, callus, thickened or fungal nails, ingrown toenails, bunions and athlete's foot.",
    option: "Routine podiatry",
  },
  {
    id: "gait",
    name: "Gait analysis and Footscan®",
    short: "Gait analysis",
    price: "£70",
    note: "History, clinical examination and a Footscan® reading of your standing posture, balance and gait.",
    option: "Gait analysis and Footscan",
  },
  {
    id: "phits",
    name: "Phits 3D-printed orthotics",
    short: "Orthotics",
    price: "£295",
    from: true,
    note: "Printed from your own Footscan® data and fitted in clinic a couple of weeks later.",
    option: "Phits 3D-printed orthotics",
  },
  {
    id: "shockwave",
    name: "Shockwave therapy",
    short: "Shockwave",
    price: "£65",
    note: "Assessment and first treatment £65, follow-ups £50, or £150 for assessment and three treatments.",
    option: "Shockwave therapy",
  },
  {
    id: "surgery",
    name: "Ingrown toenail surgery",
    short: "Nail surgery",
    price: "£350",
    from: true,
    note: "Under local anaesthetic, with a review and re-dressing a few days later.",
    option: "Ingrown toenail surgery",
  },
  {
    id: "reconstruction",
    name: "Toenail reconstruction",
    short: "Nail reconstruction",
    price: "£55",
    note: "One nail £55, two nails £65. A flexible gel nail that lasts four to six weeks.",
    option: "Toenail reconstruction",
  },
  {
    id: "diabetic",
    name: "Diabetic foot assessment",
    short: "Diabetic check",
    price: "£50",
    note: "Circulation and sensation checks, with a written report of your results.",
    option: "Diabetic foot assessment",
  },
  {
    id: "acupuncture",
    name: "Podiatric acupuncture",
    short: "Acupuncture",
    price: "£50",
    note: "Fine, single-use sterile needles for muscle, tendon and nerve pain in the lower limb.",
    option: "Podiatric acupuncture",
  },
];

export const fee = (id: string) => FEES.find((f) => f.id === id)!;

export type Zone = {
  id: string;
  /** Number on the plate. */
  n: number;
  label: string;
  where: string;
  /** Conditions the clinic's own pages name for this part of the foot. */
  often: string[];
  /** What the clinic does about it, by fee id, most likely first step first. */
  care: string[];
  first: string;
  line: string;
};

export const ZONES: Zone[] = [
  {
    id: "nails",
    n: 1,
    label: "Toenails",
    where: "A nail that digs in, has thickened, or has been damaged.",
    often: ["Ingrown toenails", "Thickened or fungal nails", "Cracked or damaged nails"],
    care: ["routine", "surgery", "reconstruction"],
    first: "initial",
    line: "Most nail problems are settled in a routine appointment. For a nail that keeps growing in, surgery under local anaesthetic has a 95% success rate.",
  },
  {
    id: "toes",
    n: 2,
    label: "Toes and big-toe joint",
    where: "A sore joint at the base of the big toe, or toes that rub.",
    often: ["Bunions", "Toe deformities", "Corns", "Arthritic joint pain"],
    care: ["routine", "gait", "acupuncture"],
    first: "initial",
    line: "We take the pressure off first, then look at how the joint is loading when you walk.",
  },
  {
    id: "ball",
    n: 3,
    label: "Ball of the foot",
    where: "Hard skin, a burning patch, or the feeling of a stone in your shoe.",
    often: ["Callus", "Corns", "Neuromas"],
    care: ["routine", "gait", "acupuncture"],
    first: "initial",
    line: "Hard skin comes back where pressure stays high. A Footscan® reading shows exactly where that is.",
  },
  {
    id: "arch",
    n: 4,
    label: "Arch",
    where: "An ache through the middle of the foot, often worse after standing.",
    often: ["Plantar fasciitis", "Sports-related injuries"],
    care: ["gait", "phits", "acupuncture"],
    first: "gait",
    line: "We examine strength and joint movement, then read how your arch carries you on the Footscan® plate.",
  },
  {
    id: "heel",
    n: 5,
    label: "Heel",
    where: "Sharp first steps in the morning, or a deep ache under the heel.",
    often: ["Heel pain", "Plantar fasciitis"],
    care: ["shockwave", "gait", "acupuncture"],
    first: "shockwave",
    line: "Stubborn heel pain is what shockwave therapy is for. Expect at least three sessions, one to two weeks apart.",
  },
  {
    id: "achilles",
    n: 6,
    label: "Achilles, shin and knee",
    where: "Pain behind the heel, along the shin, or at the front of the knee.",
    often: ["Achilles tendinopathy", "Shin splints", "Calf cramping", "Anterior knee pain"],
    care: ["gait", "shockwave", "acupuncture"],
    first: "gait",
    line: "Pain higher up the leg often starts with how the foot lands. We look at both.",
  },
];

export const WHOLE_FOOT = [
  {
    id: "diabetes",
    label: "I have diabetes",
    line: "A diabetic foot assessment checks circulation and sensation and gives you a written report.",
    first: "diabetic",
  },
  {
    id: "skin",
    label: "Hard skin or athlete's foot",
    line: "A routine appointment clears corns, callus and skin complaints and tells you how to keep them away.",
    first: "routine",
  },
  {
    id: "unsure",
    label: "I'm not sure",
    line: "Start with an initial assessment. We take a full history and agree a plan before any treatment.",
    first: "initial",
  },
];

export const TEAM = [
  {
    name: "Michaela Quinn",
    role: "Head podiatrist",
    letters: "BSc (Hons) Pod, HCPC Reg, MRCPod",
    focus: ["Nail surgery", "Toenail reconstruction", "Acupuncture for podiatry"],
    line: "More than 20 years in practice since graduating from the University of Ulster in 2006.",
  },
  {
    name: "Niamh Burns",
    role: "Podiatrist",
    letters: "BSc (Hons) Pod, HCPC Reg, MRCPod",
    focus: ["Diabetic foot care", "Routine podiatry", "Nail surgery"],
    line: "First-class honours from Queen Margaret University, with experience in Newry and London.",
  },
  {
    name: "Seamus Convery",
    role: "Podiatrist",
    letters: "BSc (Hons) Pod, HCPC Reg, MRCPod",
    focus: ["Biomechanics", "Gait analysis", "Sports injuries"],
    line: "With the clinic for over 10 years, after private practice in Newry and Dublin.",
  },
];

export const GAIT_STEPS = [
  { title: "Your history", detail: "A detailed medical and injury history." },
  { title: "Clinical examination", detail: "We test your strength and joint flexibility." },
  { title: "Footscan® reading", detail: "Standing posture, balance and gait, read on the plate." },
  { title: "Talk it through", detail: "We explain your reading and the most suitable treatment." },
  { title: "Printed and fitted", detail: "If prescribed, your Phits orthotics are 3D-printed and fitted a couple of weeks later." },
];

export const PHITS_FACTS = [
  { figure: "0.1 mm", label: "Print accuracy" },
  { figure: "Less than half", label: "The weight of traditional orthotics" },
  { figure: "Your footwear", label: "Designs for walking, running, football, golf, cycling, skiing and workwear" },
];

export const REQUEST_OPTIONS = FEES.map((f) => f.option);
