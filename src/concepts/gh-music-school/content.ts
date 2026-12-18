import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "GH Music School",
  town: "Downpatrick",
  address: "Unit 14, Down Business Park, 46 Belfast Road, Downpatrick, Co. Down, BT30 9UP",
  shortAddress: "Unit 14, Down Business Park, Downpatrick, BT30 9UP",
  phone: "07745 555096",
  phoneHref: "tel:+447745555096",
  landline: "028 4483 9520",
  landlineHref: "tel:+442844839520",
  email: "info@ghmusicschool.com",
  emailHref: "mailto:info@ghmusicschool.com",
  website: "https://www.ghmusicschool.com/",
  websiteLabel: "ghmusicschool.com",
  lat: 54.34513,
  lon: -5.73545,
} as const;

export const ghmImages = {
  hero: {
    jpg: "/media/concepts/gh-music-school/downpatrick-music-teaching-studio-piano.jpg",
    webp1265: "/media/concepts/gh-music-school/downpatrick-music-teaching-studio-piano-1265.webp",
    webp640: "/media/concepts/gh-music-school/downpatrick-music-teaching-studio-piano-640.webp",
    alt: "Warm timber-panelled music teaching studio in Downpatrick centred around a walnut upright piano and sheet music stands",
    caption:
      "AI-generated visualisation · Acoustic and digital music teaching studio with walnut upright piano and practice seating",
  },
  detail: {
    jpg: "/media/concepts/gh-music-school/violin-piano-sheet-music-study.jpg",
    webp1265: "/media/concepts/gh-music-school/violin-piano-sheet-music-study-1265.webp",
    webp640: "/media/concepts/gh-music-school/violin-piano-sheet-music-study-640.webp",
    alt: "Violin and bow resting beside open graded sheet music on a dark polished piano desk",
    caption:
      "AI-generated visualisation · Violin, graded sheet music and piano study desk prepared for instrumental and theory tuition",
  },
} as const;

export interface SyllabusDiscipline {
  numeral: string;
  name: string;
  board: string;
  plannerOption: string;
  stage: string;
  summary: string;
}

export const conservatoryDisciplines: readonly SyllabusDiscipline[] = [
  {
    numeral: "I",
    name: "Piano",
    board: "ABRSM · LCM · Trinity",
    plannerOption: "Piano (from age 4 · ABRSM / LCM / Trinity)",
    stage: "Starting from age 4",
    summary:
      "Classical and contemporary keyboard foundations starting as young as age 4, progressing through ABRSM, LCM and Trinity graded pathways.",
  },
  {
    numeral: "II",
    name: "Guitar",
    board: "Trinity Rock & Pop",
    plannerOption: "Guitar — Acoustic, Electric & Bass (Trinity Rock & Pop)",
    stage: "Acoustic, Electric & Bass",
    summary:
      "Dedicated acoustic, electric and bass guitar tuition following the Trinity Rock & Pop syllabus alongside repertoire chosen for each player.",
  },
  {
    numeral: "III",
    name: "Singing",
    board: "London College of Music",
    plannerOption: "Singing — Musical Theatre & Pop (LCM)",
    stage: "Musical Theatre & Pop",
    summary:
      "Vocal technique, breath control and stage confidence tailored to Musical Theatre and Pop repertoire with London College of Music (LCM) grades.",
  },
  {
    numeral: "IV",
    name: "Drums",
    board: "Rock School",
    plannerOption: "Drums (Rock School)",
    stage: "Performance & Gigging",
    summary:
      "Groove, timing and live kit preparation balancing a practical performance and gigging focus with the Rock School examination board.",
  },
  {
    numeral: "V",
    name: "Violin, Viola & Music Theory",
    board: "Tailored Instrumental & Theory",
    plannerOption: "Violin, Viola & Music Theory",
    stage: "Strings & Notation",
    summary:
      "Individual bowed-string instruction for violin and viola paired with clear, structured music theory tuition for confident reading and exams.",
  },
  {
    numeral: "VI",
    name: "Musicianship & Rhyme Time",
    board: "Early Years Rhythm & Pitch",
    plannerOption: "Musicianship & Rhyme Time (Toddlers & Ages 3–4)",
    stage: "Toddlers & Ages 3–4",
    summary:
      "Playful early-years musical discovery through Rhyme Time for toddlers and structured Musicianship classes designed for ages 3 to 4.",
  },
] as const;

export const traditionalWorkshops = {
  numeral: "VII",
  name: "Traditional Workshops",
  instruments: "Bodhrán · Irish Whistle · Fiddle",
  plannerOption: "Traditional Workshop (Bodhrán, Whistle, Fiddle)",
  summary:
    "Focused traditional music workshops celebrating County Down's acoustic heritage across Bodhrán, Irish Whistle and Fiddle, sitting alongside termly group sessions in Band Jams, Piano Pop and Music Theory plus student performance opportunities.",
} as const;

export const membershipOptions = [
  {
    tier: "Solo Member",
    detail: "Weekly one-to-one lessons following the academic calendar at Down Business Park.",
  },
  {
    tier: "Duo Member",
    detail: "Shared weekly tuition tailored for siblings, friends or paired learners.",
  },
  {
    tier: "Primary Schools Solo Member",
    detail: "Individual instrumental tuition delivered directly within participating local primary schools.",
  },
  {
    tier: "Additional Instruments Discount",
    detail: "Members Discount for Additional Instruments when studying more than one discipline.",
  },
] as const;

export const studioFacilities = [
  "Digital & acoustic instruments",
  "Extensive music libraries",
  "Computer, printer & interactive projector",
  "Complimentary Wi-Fi, tea & coffee",
] as const;

export const plannerInstruments = [
  "Piano (from age 4 · ABRSM / LCM / Trinity)",
  "Guitar — Acoustic, Electric & Bass (Trinity Rock & Pop)",
  "Singing — Musical Theatre & Pop (LCM)",
  "Drums (Rock School)",
  "Violin, Viola & Music Theory",
  "Musicianship & Rhyme Time (Toddlers & Ages 3–4)",
  "Traditional Workshop (Bodhrán, Whistle, Fiddle)",
] as const;

export const plannerMemberships = [
  "Solo Student Membership",
  "Duo Student Membership",
  "Primary School Tuition",
  "Tutor in Residence / Studio Space",
] as const;

export const plannerPayments = [
  "10 Monthly Standing Orders (Sep–Jun)",
  "3 Termly Payments (1 Sep / 1 Jan / 1 Apr)",
] as const;

export const instrumentNotes: Record<string, { board: string; detail: string }> = {
  "Piano (from age 4 · ABRSM / LCM / Trinity)": {
    board: "ABRSM · LCM · Trinity",
    detail: "Welcoming young beginners from age 4 upwards alongside graded pathways and termly Piano Pop group sessions.",
  },
  "Guitar — Acoustic, Electric & Bass (Trinity Rock & Pop)": {
    board: "Trinity Rock & Pop",
    detail: "Covers acoustic, electric and bass guitar with Band Jam group performance opportunities each term.",
  },
  "Singing — Musical Theatre & Pop (LCM)": {
    board: "London College of Music (LCM)",
    detail: "Musical Theatre and Pop vocal coaching supported by LCM graded examinations and performance slots.",
  },
  "Drums (Rock School)": {
    board: "Rock School",
    detail: "Performance and gigging readiness paired with Rock School graded syllabus milestones.",
  },
  "Violin, Viola & Music Theory": {
    board: "Instrumental & Theory Pathway",
    detail: "Tailored string technique and structured theory preparation at the Down Business Park studio or local schools.",
  },
  "Musicianship & Rhyme Time (Toddlers & Ages 3–4)": {
    board: "Early Years Foundation",
    detail: "Rhyme Time sessions for toddlers and Musicianship classes tailored specifically for ages 3–4.",
  },
  "Traditional Workshop (Bodhrán, Whistle, Fiddle)": {
    board: "Traditional Acoustic Workshops",
    detail: "Hands-on group workshops in Bodhrán, Irish Whistle and Fiddle in Downpatrick.",
  },
};

export const ghmMapMarkers: MapMarker[] = [
  {
    name: "Downpatrick Centre",
    lon: -5.716,
    lat: 54.328,
    note: "4 mins south on A7",
    side: "r",
  },
  {
    name: "Crossgar",
    lon: -5.764,
    lat: 54.402,
    note: "10 mins north on A7",
    side: "l",
  },
  {
    name: "Strangford",
    lon: -5.558,
    lat: 54.371,
    note: "15 mins east",
    side: "r",
  },
  {
    name: "Dundrum",
    lon: -5.844,
    lat: 54.259,
    note: "14 mins southwest",
    side: "l",
  },
];
