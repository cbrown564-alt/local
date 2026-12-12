/*
 * Young at Art (Belfast) — business facts and planner data.
 *
 * Live-read verified on 12 December 2026 directly against youngatart.co.uk
 * (/, /about-us/, /contact-us/, /accessibility/, /belfast-childrens-festival/,
 * /education-engagement/, /baby-rave/, /what-we-do/, /who-we-are/, /whats-on/)
 * and postcode BT1 2ED confirmed via api.postcodes.io (54.601475, -5.925854,
 * Belfast). Cross-checked with CCNI (NIC102564) and Companies House (NI037755).
 *
 * Live-verified additions:
 * - Own-domain email addresses found on /accessibility/: info@youngatart.co.uk
 *   (general & accessibility feedback) and bookings@youngatart.co.uk (booking &
 *   free carer/support worker tickets).
 * - Baby Rave ticket price (£15 adult & child ticket) on /whats-on/.
 * - Teacher CPD course names on /what-we-do/: All About Play (Drama),
 *   All About Tales (Storytelling), All About Art (Visual Art).
 * - Sensory Kits with ear defenders at partner venues; free carer/support
 *   worker tickets at most events; Silver-certified Green Tourism event.
 */

export const YAA_CONTACT = {
  businessName: "Young at Art",
  legalName: "Young at Art Ltd",
  street: "Cotton Court, 30–42 Waring Street",
  city: "Belfast",
  postcode: "BT1 2ED",
  phone: "028 9023 0660",
  phoneHref: "tel:+442890230660",
  email: "info@youngatart.co.uk",
  emailHref: "mailto:info@youngatart.co.uk",
  bookingsEmail: "bookings@youngatart.co.uk",
  bookingsEmailHref: "mailto:bookings@youngatart.co.uk",
  charity: "NIC102564",
  company: "NI037755",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Cotton+Court+30-42+Waring+Street+Belfast+BT1+2ED",
} as const;

export const YAA_FESTIVAL = {
  name: "Belfast Children's Festival",
  dates: "4–13 March 2027",
  since: "1998",
} as const;

/** Weekdays inside the published festival window, 4–13 March 2027. */
export const YAA_FESTIVAL_DAYS = [
  { id: "thu-4", label: "Thu 4", long: "Thursday 4 March" },
  { id: "fri-5", label: "Fri 5", long: "Friday 5 March" },
  { id: "mon-8", label: "Mon 8", long: "Monday 8 March" },
  { id: "tue-9", label: "Tue 9", long: "Tuesday 9 March" },
  { id: "wed-10", label: "Wed 10", long: "Wednesday 10 March" },
  { id: "thu-11", label: "Thu 11", long: "Thursday 11 March" },
  { id: "fri-12", label: "Fri 12", long: "Friday 12 March" },
] as const;

export const YAA_WEEKDAYS = [
  { id: "mon", label: "Mon", long: "Monday" },
  { id: "tue", label: "Tue", long: "Tuesday" },
  { id: "wed", label: "Wed", long: "Wednesday" },
  { id: "thu", label: "Thu", long: "Thursday" },
  { id: "fri", label: "Fri", long: "Friday" },
] as const;

export const YAA_GROUP_TYPES = [
  { id: "primary", label: "Primary school" },
  { id: "post-primary", label: "Post-primary school" },
  { id: "special", label: "Special school" },
  { id: "early-years", label: "Nursery or early years setting" },
  { id: "community", label: "Community or youth group" },
] as const;

/** Northern Ireland year groups. The age range for each performance depends on the production. */
export const YAA_AGE_BANDS = [
  { id: "under-4", label: "Under 4s", note: "babies and toddlers" },
  { id: "nursery", label: "Nursery", note: "ages 3–4" },
  { id: "p1-p2", label: "P1–P2", note: "Foundation Stage" },
  { id: "p3-p4", label: "P3–P4", note: "Key Stage 1" },
  { id: "p5-p7", label: "P5–P7", note: "Key Stage 2" },
  { id: "y8-y10", label: "Years 8–10", note: "Key Stage 3" },
  { id: "y11-y14", label: "Years 11–14", note: "GCSE and sixth form" },
] as const;

/** The access offer as Young at Art describes it: available where possible, shown on each event listing. */
export const YAA_ACCESS = [
  { id: "relaxed", label: "Relaxed performance" },
  { id: "bsl", label: "BSL interpretation" },
  { id: "captions", label: "Captioning" },
  { id: "audio-description", label: "Audio description" },
  { id: "touch-tour", label: "Touch tour" },
  { id: "sensory-space", label: "Sensory-friendly space" },
  { id: "wheelchair", label: "Wheelchair spaces" },
] as const;

export const YAA_TRAVEL = [
  { id: "", label: "Not decided yet" },
  { id: "coach", label: "Coach or minibus" },
  { id: "walking", label: "Walking from school" },
  { id: "public", label: "Bus or train" },
  { id: "cars", label: "Parents' cars" },
] as const;

export const YAA_INTERESTS = [
  { id: "brochure", label: "A copy of the 2027 schools brochure", festival: true },
  { id: "subsidy", label: "Subsidised ticketing", festival: true },
  { id: "resources", label: "Classroom resource packs", festival: true },
  { id: "cpd", label: "CPD training for teachers", festival: false },
  { id: "baby-rave", label: "Baby Rave for our setting", festival: false },
  { id: "yaa-collective", label: "The YAA Collective (P4–P6)", festival: false },
  { id: "resilient-child", label: "Resilient Child in primary schools", festival: false },
  { id: "mailing", label: "Join the schools mailing list", festival: false },
] as const;

export interface YaaProgramme {
  id: string;
  kicker: string;
  title: string;
  body: string;
  facts: string[];
  image: { src: string; alt: string; caption: string };
  tint: string;
}

export const YAA_PROGRAMMES: YaaProgramme[] = [
  {
    id: "baby-rave",
    kicker: "Early years · under 4s",
    title: "Baby Rave",
    body: "Our music and dance party for babies, toddlers and the grown-ups who bring them, with a playlist picked by our resident DJ.",
    facts: [
      "Made for families with children under 4 (£15 adult & child ticket).",
      "Baby Rave can tour across the island of Ireland and beyond. Ask our Creative Producer about bringing it to your venue.",
    ],
    image: {
      src: "/media/concepts/young-at-art/baby-rave-craft.jpg",
      alt: "Handmade cut-paper craft still-life of a faceted silver mirror ball casting pastel turquoise, coral and lemon paper light beams with paper musical notes",
      caption: "Visualisation: cut-paper mirror ball",
    },
    tint: "pink",
  },
  {
    id: "yaa-collective",
    kicker: "Primary · P4 to P6",
    title: "The YAA Collective",
    body: "A year-long creative programme for children aged 7 to 11, built around workshops, cultural visits and discussion sessions.",
    facts: ["For pupils in P4 to P6.", "One programme, running through the whole year."],
    image: {
      src: "/media/concepts/young-at-art/collective-art-table.jpg",
      alt: "Overhead craft table with hand-torn cobalt and rose paper speech bubbles beside wooden paintbrushes, bright paint dabs and colourful paper cutouts",
      caption: "Visualisation: cut-paper speech bubbles and brushes",
    },
    tint: "blue",
  },
  {
    id: "resilient-child",
    kicker: "Primary schools · wellbeing",
    title: "Resilient Child",
    body: "An arts programme built with Belfast primary schools to strengthen children's social and emotional wellbeing, through artist-led visual art and drama in the classroom.",
    facts: [
      "Six Belfast primary schools over three years.",
      "Up to ten artist-led sessions per class each year.",
      "Supported by the Paul Hamlyn Foundation.",
    ],
    image: {
      src: "/media/concepts/young-at-art/resilient-bloom-craft.jpg",
      alt: "Layered cut-paper art relief of a coral-pink and marigold paper flower blooming from a terracotta paper pot beneath a golden cut-paper sun",
      caption: "Visualisation: cut-paper flower and sun",
    },
    tint: "green",
  },
  {
    id: "teachers",
    kicker: "Teachers · all year",
    title: "Resources and training",
    body: "Every schools performance at the festival comes with classroom resources linked to the curriculum, designed by our Education team. We also deliver year-round CPD courses for teachers and facilitators.",
    facts: [
      "Three teacher CPD courses: All About Play (Drama), All About Tales (Storytelling) and All About Art (Visual Art).",
      "Curriculum-linked resource packs for festival schools performances.",
    ],
    image: {
      src: "/media/concepts/young-at-art/teacher-pack-craft.jpg",
      alt: "Open linen-bound sketchbook with colourful handmade cut-paper geometric shapes lifting off the pages beside wooden coloured pencils",
      caption: "Visualisation: cut-paper classroom workbook",
    },
    tint: "yellow",
  },
];
