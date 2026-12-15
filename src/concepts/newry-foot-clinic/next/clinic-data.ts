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
    note: "We’ll ask what’s been bothering you, examine your feet and talk through your options.",
    option: "Initial assessment",
  },
  {
    id: "routine",
    name: "Routine podiatry (return visit)",
    short: "Routine",
    price: "£45",
    note: "Corns, callus, thickened or fungal nails, ingrown toenails, bunions and athlete's foot.",
    option: "Routine podiatry (return visit)",
  },
  {
    id: "gait",
    name: "Gait analysis and Footscan®",
    short: "Gait analysis",
    price: "£70",
    note: "We check how you stand and walk, then explain your results.",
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
    from: true,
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
    care: ["routine", "surgery", "reconstruction"],
    first: "initial",
    line: "We can examine the nail and discuss routine care or surgery if needed.",
  },
  {
    id: "toes",
    n: 2,
    label: "Toes and big-toe joint",
    where: "A sore joint at the base of the big toe, or toes that rub.",
    care: ["routine", "gait", "acupuncture"],
    first: "initial",
    line: "At your appointment, we can check the joint and how it moves.",
  },
  {
    id: "ball",
    n: 3,
    label: "Ball of the foot",
    where: "Hard skin, a burning patch, or the feeling of a stone in your shoe.",
    care: ["routine", "gait", "acupuncture"],
    first: "initial",
    line: "We’ll check for hard skin and look at where you put pressure on your foot.",
  },
  {
    id: "arch",
    n: 4,
    label: "Arch",
    where: "An ache through the middle of the foot, often worse after standing.",
    care: ["gait", "phits", "acupuncture"],
    first: "initial",
    line: "A podiatrist can check your arch and discuss whether gait analysis would help.",
  },
  {
    id: "heel",
    n: 5,
    label: "Heel",
    where: "Sharp first steps in the morning, or a deep ache under the heel.",
    care: ["shockwave", "gait", "acupuncture"],
    first: "initial",
    line: "A podiatrist can examine your heel and discuss treatment options with you.",
  },
  {
    id: "achilles",
    n: 6,
    label: "Achilles, shin and knee",
    where: "Pain behind the heel, along the shin, or at the front of the knee.",
    care: ["gait", "shockwave", "acupuncture"],
    first: "initial",
    line: "Tell us when you notice the pain, for example when you’re walking or playing sport.",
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
    line: "We can assess your skin and discuss care at a routine appointment.",
    first: "initial",
  },
  {
    id: "unsure",
    label: "I'm not sure",
    line: "Choose “I’m not sure” when you request an appointment, or give us a call.",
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
    bio: "Michaela leads the team at Newry Foot Clinic. She graduated from the University of Ulster in 2006 and has a particular interest in nail surgery and toenail reconstruction.",
  },
  {
    name: "Niamh Burns",
    role: "Podiatrist",
    letters: "BSc (Hons) Pod, HCPC Reg, MRCPod",
    focus: ["Diabetic foot care", "Routine podiatry", "Nail surgery"],
    line: "First-class honours from Queen Margaret University, with experience in Newry and London.",
    bio: "Niamh has worked in Newry and London. She has a particular interest in caring for people with diabetes and also offers routine foot care and nail surgery.",
  },
  {
    name: "Seamus Convery",
    role: "Podiatrist",
    letters: "BSc (Hons) Pod, HCPC Reg, MRCPod",
    focus: ["Biomechanics", "Gait analysis", "Sports injuries"],
    line: "With the clinic for over 10 years, after private practice in Newry and Dublin.",
    bio: "Seamus has been with the clinic for over ten years. He carries out gait assessments and works with people who have foot or leg pain, including sports injuries.",
  },
];

export const GAIT_STEPS = [
  { title: "Your symptoms", detail: "We’ll ask when the pain started and about any past injuries." },
  { title: "Examination", detail: "We’ll check your strength and how freely your joints move." },
  { title: "Footscan®", detail: "You’ll stand on the pressure plate and walk across it so we can see how your weight shifts." },
  { title: "Your results", detail: "We’ll look at the pressure readings with you and discuss what might help." },
];

export const PHITS_FACTS = [
  { figure: "0.1 mm", label: "Print accuracy" },
  { figure: "Less than half", label: "The weight of traditional orthotics" },
  { figure: "Your footwear", label: "Designs for walking, running, football, golf, cycling, skiing and workwear" },
];

export const UNSURE = "I’m not sure";
export const REQUEST_OPTIONS = [UNSURE, ...FEES.map((f) => f.option)];


/* ---- The Atlas, built out as a five-page site --------------------------- */

export const ATLAS_ROUTE = "/concepts/newry-foot-clinic";

export type AtlasPage = "home" | "treatments" | "gait" | "team" | "visit";

export const ATLAS_NAV: { id: AtlasPage; label: string; href: string }[] = [
  { id: "treatments", label: "Treatments and fees", href: `${ATLAS_ROUTE}/treatments/` },
  { id: "gait", label: "Gait analysis", href: `${ATLAS_ROUTE}/gait-analysis/` },
  { id: "team", label: "Podiatrists", href: `${ATLAS_ROUTE}/team/` },
  { id: "visit", label: "Find us", href: `${ATLAS_ROUTE}/visit/` },
];

export const FIRST_VISIT = [
  {
    title: "Your symptoms",
    body: "We’ll ask when it started, what makes it worse and how it affects your day. We’ll also ask about past injuries and any medication you take.",
  },
  {
    title: "Examining your feet",
    body: "Your podiatrist will examine your feet and explain what they find. This is a good time to ask about anything that’s worrying you.",
  },
  {
    title: "Deciding on treatment",
    body: "We’ll explain what each option involves so you can decide how you’d like to go ahead.",
  },
];

export const SURGERY_QA = [
  { q: "Will it hurt?", a: "We use a local anaesthetic to numb your toe. We’ll explain what to expect before we start." },
  { q: "What should I bring?", a: "A list of any medication you take, and a roomy slipper or sandal to go home in." },
  { q: "Can I drive home?", a: "Please arrange for someone to drive you home." },
  { q: "What happens after?", a: "We see you again a few days later to review and re-dress the toe." },
];

export type Treatment = {
  /** Matches a fee id. */
  id: string;
  body: string[];
  /** Conditions or patients the clinic's own page names for this treatment. */
  goodFor?: string[];
  /** Short facts worth setting apart. */
  know?: string[];
  /** Extra price lines beyond the headline fee. */
  prices?: { label: string; price: string }[];
  more?: { label: string; href: string };
};

/* Each entry restates the clinic's own treatment page and adds nothing to it. */
export const TREATMENTS: Treatment[] = [
  {
    id: "initial",
    body: [
      "We’ll ask about your symptoms, past injuries and any medication you take. After examining your feet, we’ll explain what we’ve found and discuss your options.",
    ],
  },
  {
    id: "routine",
    body: [
      "Your first visit costs £50. If you’re coming back for routine skin or nail care, it’s £45.",
    ],
    goodFor: ["Corns", "Calluses", "Thickened or fungal nails", "Ingrown toenails", "Bunions", "Toe deformities", "Athlete's foot"],
  },
  {
    id: "gait",
    body: [
      "We’ll ask about past injuries and check your strength and flexibility. You’ll stand and walk on a pressure plate so we can see where you put weight on your feet.",
      "Your podiatrist talks you through the reading and suggests the most suitable treatment. That might include Phits orthotics.",
    ],
    more: { label: "See how gait analysis works", href: `${ATLAS_ROUTE}/gait-analysis/` },
  },
  {
    id: "phits",
    body: [
      "If your podiatrist recommends insoles, we can use your Footscan® results to have a pair 3D-printed for you. You’ll come back for a fitting a couple of weeks later.",
    ],
    more: { label: "How we fit your insoles", href: `${ATLAS_ROUTE}/gait-analysis/#orthotics` },
  },
  {
    id: "shockwave",
    body: [
      "Shockwave therapy uses pressure waves to treat the affected area. The £65 fee covers your assessment and first treatment.",
      "Appointments are usually one to two weeks apart.",
    ],
    goodFor: ["Achilles tendinopathy", "Heel pain", "Plantar fasciitis", "Anterior knee pain"],
    prices: [
      { label: "Assessment and first treatment", price: "£65" },
      { label: "Follow-up treatments", price: "£50" },
      { label: "Assessment and three treatments, paid on the first visit", price: "£150" },
    ],
  },
  {
    id: "surgery",
    body: [
      "We remove the part of the nail that’s digging into your skin. Sometimes the whole nail needs to come off. We use phenol to help stop the removed part growing back.",
    ],
  },
  {
    id: "reconstruction",
    body: [
      "We build up a damaged toenail with layers of flexible gel. We harden each layer under a UV light, then shape the nail.",
    ],
    goodFor: ["Cracked or discoloured nails", "Nails damaged by injury or surgery", "Fungal nails", "Psoriatic nails"],
    know: ["The gel nail usually lasts four to six weeks.", "If you have diabetes, ask the podiatrist whether this is suitable for you."],
    prices: [
      { label: "One nail", price: "£55" },
      { label: "Two nails", price: "£65" },
    ],
  },
  {
    id: "diabetic",
    body: [
      "We check the skin, circulation and feeling in your feet. You’ll take home a written report with advice about foot care and footwear.",
    ],
  },
  {
    id: "acupuncture",
    body: [
      "Your podiatrist uses fine, sterile needles to treat pain in your feet or legs. Each needle is used once.",
    ],
    goodFor: ["Plantar fasciitis", "Achilles tendon injuries", "Shin splints", "Calf cramping", "Arthritic joint pain", "Neuromas"],
  },
];

export const treatment = (id: string) => TREATMENTS.find((t) => t.id === id)!;
