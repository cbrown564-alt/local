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
    bio: "Michaela leads the clinic. She has a particular interest in nail surgery, routine podiatry and toenail reconstruction, and is qualified to use acupuncture for podiatry, which treats a wide range of chronic and acute lower limb problems.",
  },
  {
    name: "Niamh Burns",
    role: "Podiatrist",
    letters: "BSc (Hons) Pod, HCPC Reg, MRCPod",
    focus: ["Diabetic foot care", "Routine podiatry", "Nail surgery"],
    line: "First-class honours from Queen Margaret University, with experience in Newry and London.",
    bio: "Niamh graduated in 2011 and has worked in many fields of podiatry, locally and in London. She has a keen interest in routine podiatry, nail surgery and, above all, diabetic foot care, including neurological and vascular assessment of the foot.",
  },
  {
    name: "Seamus Convery",
    role: "Podiatrist",
    letters: "BSc (Hons) Pod, HCPC Reg, MRCPod",
    focus: ["Biomechanics", "Gait analysis", "Sports injuries"],
    line: "With the clinic for over 10 years, after private practice in Newry and Dublin.",
    bio: "Seamus graduated from Queen Margaret University in 2011. He brings expertise in nail surgery and musculoskeletal assessment: thorough clinical examination and gait analysis for lower limb problems such as plantar fasciitis and sports-related injuries.",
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


/* ---- The Atlas, built out as a five-page site --------------------------- */

export const ATLAS_ROUTE = `${BASE_ROUTE}/atlas`;

export type AtlasPage = "home" | "treatments" | "gait" | "team" | "visit";

export const ATLAS_NAV: { id: AtlasPage; label: string; href: string }[] = [
  { id: "treatments", label: "Treatments and fees", href: `${ATLAS_ROUTE}/treatments/` },
  { id: "gait", label: "Gait analysis", href: `${ATLAS_ROUTE}/gait-analysis/` },
  { id: "team", label: "Podiatrists", href: `${ATLAS_ROUTE}/team/` },
  { id: "visit", label: "Find us", href: `${ATLAS_ROUTE}/visit/` },
];

export const FIRST_VISIT = [
  {
    title: "We listen first",
    body: "We take your full history: medication, lifestyle, past injuries, how active you are and what your working day asks of your feet.",
  },
  {
    title: "We examine and explain",
    body: "Your podiatrist forms a complete diagnosis and a management plan, and talks you through it, before any treatment takes place.",
  },
  {
    title: "We treat",
    body: "The aim is simple: reduce your pain, treat what is causing it, and get you back to normal.",
  },
];

export const SURGERY_QA = [
  { q: "Will it hurt?", a: "The toe is anaesthetised first. The procedure itself is painless." },
  { q: "Does it work?", a: "Nail surgery using phenol has a 95% success rate, and the risk of complications is very small." },
  { q: "What should I bring?", a: "A list of any medication you take, and a roomy slipper or sandal to go home in." },
  { q: "Can I drive home?", a: "No. Bring someone to drive you, as your car insurance will not cover you after surgery." },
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
      "Your first appointment with us. We take your full history, including medication, lifestyle, activity and working environment, so your podiatrist can form a complete diagnosis and management plan before any treatment takes place.",
    ],
    know: ["Call us or send a request and we will find you a time."],
  },
  {
    id: "routine",
    body: [
      "Treatment and advice for the everyday problems that make walking sore.",
    ],
    goodFor: ["Corns", "Calluses", "Thickened or fungal nails", "Ingrown toenails", "Bunions", "Toe deformities", "Athlete's foot"],
    prices: [
      { label: "First appointment", price: "£50" },
      { label: "Return appointments", price: "£45" },
    ],
  },
  {
    id: "gait",
    body: [
      "A detailed medical and injury history, a clinical examination of your strength and joint flexibility, then a Footscan® assessment of your standing posture, balance and gait to find any asymmetries.",
      "Your podiatrist talks you through the reading and suggests the most suitable treatment. That might include Phits orthotics.",
    ],
    more: { label: "See how gait analysis works", href: `${ATLAS_ROUTE}/gait-analysis/` },
  },
  {
    id: "phits",
    body: [
      "3D-printed orthotics designed from the dynamic data in your own Footscan® assessment, with support and cushioning where you need it most. After a quality check, you come back a couple of weeks later to have them fitted.",
    ],
    know: [
      "Accurate to the nearest 0.1mm.",
      "Less than half the weight of traditional orthotics.",
      "Designs for walking, running, football, golf, cycling, skiing and workwear.",
    ],
    more: { label: "From reading to insole", href: `${ATLAS_ROUTE}/gait-analysis/#orthotics` },
  },
  {
    id: "shockwave",
    body: [
      "Swiss DolorClast® radial shockwave therapy applies acoustic pressure waves, mechanical rather than electrical, to injured tissue. The waves increase blood flow and speed up the early phases of healing.",
      "It should reduce your pain so you can return to normal activity and get on with your exercises and rehabilitation. It may be used alongside rehabilitation or orthotics.",
    ],
    goodFor: ["Achilles tendinopathy", "Heel pain", "Plantar fasciitis", "Anterior knee pain"],
    know: ["A minimum of three sessions, one to two weeks apart."],
    prices: [
      { label: "Assessment and first treatment", price: "£65" },
      { label: "Follow-up treatments", price: "£50" },
      { label: "Assessment and three treatments, paid on the first visit", price: "£150" },
    ],
  },
  {
    id: "surgery",
    body: [
      "A procedure to remove a painful ingrown toenail. Once the toe is anaesthetised, the nail or part of it is removed and phenol is applied so that it does not grow back. The toe is then dressed, and we see you again a few days later to review and re-dress it.",
      "We take a full medical history first, and give you more detailed information before and after, spoken and written.",
    ],
  },
  {
    id: "reconstruction",
    body: [
      "The restoration of a damaged nail. Layers of a special gel are applied to the nail or nail bed and hardened under UV light, then smoothed to a natural thickness.",
      "The gel, LCN Wilde-Pedique Silver Plus, is made for toenails. It is flexible, so it moves as the toe moves, and it contains an anti-fungal agent.",
    ],
    goodFor: [
      "Fungal nails",
      "Thick and discoloured nails",
      "Cracked nails",
      "Nails lost or reduced after injury",
      "Nails with an abnormal shape",
      "Psoriatic nails",
      "Replacing a nail removed in surgery",
    ],
    know: ["Looks and feels like a natural nail.", "Lasts up to four to six weeks.", "Suitable if you have diabetes."],
    prices: [
      { label: "One nail", price: "£55" },
      { label: "Two nails", price: "£65" },
    ],
  },
  {
    id: "diabetic",
    body: [
      "A thorough examination of the feet for the complications diabetes can cause: poor circulation, nerve damage, and the risk of ulcers or infection. We check sensation, skin, shape and blood flow.",
      "You leave with a written report of your results and advice on foot care and footwear. Marble Hill skin and nail products, recommended for diabetic skin, are available in clinic.",
    ],
    know: ["Finds problems before they become serious."],
  },
  {
    id: "acupuncture",
    body: [
      "Very fine, single-use sterile needles, used for pain in the muscles, joints and nerves of the lower limb. It is a very safe and usually pain-free treatment, used on its own or alongside other care.",
    ],
    goodFor: ["Plantar fasciitis", "Achilles tendon injuries", "Shin splints", "Calf cramping", "Arthritic joint pain", "Neuromas"],
  },
];

export const treatment = (id: string) => TREATMENTS.find((t) => t.id === id)!;

/** From the clinic's About page. */
export const WHY_US = [
  "Independent and family owned",
  "Patients of all ages welcome",
  "Open five days a week",
  "Ground floor with wheelchair access",
];
