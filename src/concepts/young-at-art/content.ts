/*
 * Young at Art (Belfast) — business facts and planner data.
 *
 * Search-index verified, not live-read (Wave 15, 11 December 2026). The
 * organisation's own site could not be fetched from the build container, so
 * every fact below comes from search-index extracts of youngatart.co.uk,
 * cross-checked against one public listing where possible:
 *   - Address, phone: youngatart.co.uk header/footer extracts; Charity
 *     Commission NI / opencharities NIC102564; irishtheatre.ie listing.
 *   - Charity NIC102564, company NI037755: youngatart.co.uk/donate/ extract;
 *     Companies House NI037755 (active, incorporated 19 January 2000).
 *   - Belfast Children's Festival 4–13 March 2027: youngatart.co.uk home and
 *     /belfast-childrens-festival/ extracts; go-to-ireland.com listing.
 *   - Schools offer (selected performances allocated to primary and
 *     post-primary schools, age range by production, curriculum-linked
 *     resource packs, subsidised ticketing schemes, CPD): festival page extract.
 *   - Access offer (relaxed performances, touch tours, sensory-friendly spaces,
 *     BSL, audio description, captioning "where possible", details on each
 *     event listing): youngatart.co.uk/accessibility/ extract.
 *   - Baby Rave, YAA Collective, Resilient Child: their own pages on
 *     youngatart.co.uk and the 2024-25 annual report extract.
 *   - Festival since 1998: 2023-24 annual report and 2015 launch release.
 *
 * Rulings (left off): no email address (only third-party or dated listings
 * show one; the organisation's own route is its contact form and phone), no
 * office hours, no ticket prices, no 2027 performance titles, venues or
 * times, no edition number (sources count editions inconsistently), no CPD
 * course names or prices (2019 listing only), no Creative Child (current
 * status unknown), no staff names.
 */

export const YAA_CONTACT = {
  businessName: "Young at Art",
  legalName: "Young at Art Ltd",
  street: "Cotton Court, 30–42 Waring Street",
  city: "Belfast",
  postcode: "BT1 2ED",
  phone: "028 9023 0660",
  phoneHref: "tel:+442890230660",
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
      "Made for families with children under 4.",
      "Baby Rave can tour. Ask our Creative Producer about bringing it to your town or venue.",
    ],
    image: {
      src: "/media/concepts/young-at-art/baby-rave.svg",
      alt: "Cut-paper collage of a mirror ball on a string with coloured light beams and musical notes",
      caption: "Illustration: a paper mirror ball",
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
      src: "/media/concepts/young-at-art/collective-talk.svg",
      alt: "Cut-paper collage of two speech bubbles, a paintbrush and dabs of paint",
      caption: "Illustration: speech bubbles and a paintbrush",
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
      src: "/media/concepts/young-at-art/growing-plant.svg",
      alt: "Cut-paper collage of a flowering plant growing from a pot under a paper sun",
      caption: "Illustration: a paper plant",
    },
    tint: "green",
  },
  {
    id: "teachers",
    kicker: "Teachers · all year",
    title: "Resources and training",
    body: "Every schools performance at the festival comes with classroom resources linked to the curriculum, designed by our Education team. We also run CPD training for teachers.",
    facts: ["Resource packs for festival performances.", "Ask us about CPD for your staff."],
    image: {
      src: "/media/concepts/young-at-art/resource-pack.svg",
      alt: "Cut-paper collage of an open book with a paper star, circle, triangle and square lifting off its pages",
      caption: "Illustration: a pop-up resource pack",
    },
    tint: "yellow",
  },
];
