export const business = {
  name: "The Powerhouse Newry",
  shortName: "The Powerhouse",
  town: "Newry",
  place: "Newry",
  county: "County Down",
  address: "12 John Mitchel Place, Newry, Co. Down, BT34 2BP",
  postcode: "BT34 2BP",
  lat: 54.17283,
  lon: -6.33779,
  phone: "07754 071258",
  phoneHref: "tel:+447754071258",
  email: "enquiries@thepowerhousenewry.com",
  emailHref: "mailto:enquiries@thepowerhousenewry.com",
  website: "https://thepowerhousenewry.com/",
  websiteLabel: "thepowerhousenewry.com",
} as const;

export interface PowerhouseService {
  id: string;
  track: "clinic" | "studio";
  name: string;
  fee: string;
  duration: string;
  summary: string;
}

export const clinicAppointments: readonly PowerhouseService[] = [
  {
    id: "pelvic-health",
    track: "clinic",
    name: "Pelvic Health Assessment",
    fee: "£120",
    duration: "60 min · 1:1 private",
    summary: "Full unhurried assessment for bladder/bowel leaks, prolapse symptoms, pain during intimacy or perimenopause.",
  },
  {
    id: "mumpower",
    track: "clinic",
    name: "MumPower Postnatal Check",
    fee: "£120",
    duration: "60 min · rehab plan included",
    summary: "Comprehensive postnatal body check (from weeks to years postpartum) with a written plan to return to exercise safely.",
  },
  {
    id: "pregnancy-physio",
    track: "clinic",
    name: "Pregnancy Assessment",
    fee: "£85",
    duration: "60 min · 1:1 private",
    summary: "Specialist support for pelvic girdle pain, lower back pain and birth preparation.",
  },
  {
    id: "msk-physio",
    track: "clinic",
    name: "MSK Physiotherapy",
    fee: "£50",
    duration: "60 min · all appointments",
    summary: "Evidence-based assessment and hands-on rehabilitation for back pain, joint pain, sports injuries and posture.",
  },
  {
    id: "maple",
    track: "clinic",
    name: "MAPLe Assessment",
    fee: "£220",
    duration: "Targeted pelvic floor · inc. probe",
    summary: "Targeted biofeedback and pelvic floor muscle assessment using MAPLe technology (personal probe included).",
  },
  {
    id: "pessary",
    track: "clinic",
    name: "Pessary Fitting",
    fee: "£255",
    duration: "90 min · pessary included",
    summary: "Physio-led prolapse pessary assessment, fitting and trial in a private treatment room.",
  },
  {
    id: "emsella-6",
    track: "clinic",
    name: "Physio-Led Emsella (6 Sessions)",
    fee: "£480",
    duration: "6 sessions · after initial assessment",
    summary: "Fully clothed HIFEM pelvic-floor stimulation integrated inside your physiotherapy rehab plan (8 sessions £560).",
  },
  {
    id: "review",
    track: "clinic",
    name: "Clinic Review Appointment",
    fee: "£95",
    duration: "From 30 min · 1:1",
    summary: "Follow-up review for Pelvic Health, MumPower postnatal progression or pessary checks.",
  },
];

export const studioClasses: readonly PowerhouseService[] = [
  {
    id: "reformer-group",
    track: "studio",
    name: "Reformer Pilates (Beginners to Advanced)",
    fee: "Membership / packs",
    duration: "55 min · capped at 10",
    summary: "Small-group Reformer sessions capped at ten so our instructors keep eyes on your form at every level.",
  },
  {
    id: "matwork-pack",
    track: "studio",
    name: "Matwork Pilates (4-Class Pack)",
    fee: "£45",
    duration: "4 × 55 min classes",
    summary: "Strength, core control and mobility on the mat taught by Orlaith, Louise, Lisa-Marie and Grainne.",
  },
  {
    id: "easy-movers",
    track: "studio",
    name: "Easy Movers (Active Ageing)",
    fee: "Membership / packs",
    duration: "Mon, Wed & Fri · 10:30am",
    summary: "Physio-led gentler Reformer sessions focused on balance, joint mobility and confidence for stiffer mornings or injury return.",
  },
  {
    id: "pregnancy-postnatal-class",
    track: "studio",
    name: "Pregnancy & MumPower Postnatal Classes",
    fee: "Membership / packs",
    duration: "Pre-crawling babies welcome Tue 9:30am",
    summary: "Trimester-safe pregnancy strength and physio-led postnatal rehab classes.",
  },
  {
    id: "reformer-1to1",
    track: "studio",
    name: "1:1 Private Reformer & Scar Management",
    fee: "Individual quote",
    duration: "60 min · private session",
    summary: "Tailored one-to-one Reformer coaching, Onero bone-health programming or C-section & abdominal scar therapy with Siobhan.",
  },
];

export const phImages = {
  hero: {
    jpg: "/media/concepts/the-powerhouse-newry/newry-reformer-pilates-studio.jpg",
    webp1265: "/media/concepts/the-powerhouse-newry/newry-reformer-pilates-studio-1265.webp",
    webp640: "/media/concepts/the-powerhouse-newry/newry-reformer-pilates-studio-640.webp",
    alt: "Sunlit townhouse Pilates studio with pale maple-wood reformers upholstered in oatmeal linen, lime-washed walls and oak floors",
    caption: "AI visualisation · Small-group Reformer Pilates studio capped at ten in central Newry.",
  },
  detail: {
    jpg: "/media/concepts/the-powerhouse-newry/pelvic-physio-sanctuary.jpg",
    webp1265: "/media/concepts/the-powerhouse-newry/pelvic-physio-sanctuary-1265.webp",
    webp640: "/media/concepts/the-powerhouse-newry/pelvic-physio-sanctuary-640.webp",
    alt: "Calm private physiotherapy consultation room with linen-draped treatment plinth, travertine table, stoneware mug and eucalyptus stems",
    caption: "AI visualisation · Private, unhurried 60-minute one-to-one pelvic health physiotherapy consultation suite.",
  },
} as const;

export const phMapMarkers = [
  { name: "Hill Street", lon: -6.338, lat: 54.1758, note: "2 min walk", side: "l" as const },
  { name: "Newry Canal", lon: -6.3408, lat: 54.1735, note: "City centre", side: "l" as const },
  { name: "Warrenpoint", lon: -6.255, lat: 54.101, note: "12 min south", side: "r" as const },
  { name: "Bessbrook", lon: -6.395, lat: 54.197, note: "8 min northwest", side: "l" as const },
];
