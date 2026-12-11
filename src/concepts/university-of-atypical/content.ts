/*
 * University of Atypical for Arts and Disability — concept content.
 *
 * Research layer (studio voice, never rendered): every fact below was read
 * from search-index extracts of universityofatypical.org on 11 December 2026
 * (the site itself is blocked from this container), cross-checked against the
 * Charity Commission for Northern Ireland record (via opencharities.uk) and
 * Companies House. Search-index verified, not live-read verified.
 *
 * Rulings recorded here so the guest page never has to narrate them:
 * - Gallery opening hours are left off. The contact page gives Tuesday to
 *   Friday 10am to 5.30pm, but older gallery pages give 11am to 4pm and
 *   11am to 5.30pm. The page asks visitors to ring first instead.
 * - Ledger Studio prices, capacities and hire hours come from a May 2024
 *   brochure and are left off; the hire block routes to an enquiry.
 * - Companion tickets appear in the 2024 Bounce programme only, so the tool
 *   asks the question rather than promising a free ticket.
 * - Easy Read and audio formats appear in the 2024 programme only; left out
 *   of the access-note options.
 * - Access requests have three published addresses (administration@,
 *   access@, ash@). The page routes everything to administration@, which the
 *   accessibility page names for alternative formats, and Ledger Studio hire
 *   to ledgerstudio@.
 * - Every funding scheme found was closed at 11 December 2026. They are shown
 *   as closed with no guessed next date. Bounce 2027 proposals closed at 4pm
 *   on Thursday 10 December 2026.
 */

export const UOA_CONTACT = {
  businessName: "University of Atypical",
  fullName: "University of Atypical for Arts and Disability",
  legalName: "Arts & Disability Forum",
  charityNumber: "NIC101588",
  companyNumber: "NI051776",
  address: "Ground Floor, Cathedral Quarter Workspaces, 109-113 Royal Avenue, Belfast BT1 1FF",
  shortAddress: "109-113 Royal Avenue, Belfast BT1 1FF",
  phone: "028 9023 9450",
  phoneHref: "tel:+442890239450",
  email: "administration@universityofatypical.org",
  emailHref: "mailto:administration@universityofatypical.org",
  studioEmail: "ledgerstudio@universityofatypical.org",
  studioEmailHref: "mailto:ledgerstudio@universityofatypical.org",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=University+of+Atypical+109-113+Royal+Avenue+Belfast+BT1+1FF",
} as const;

export interface UoaFact {
  label: string;
  detail: string;
}

/** Atypical Gallery access, from the accessibility and gallery pages. */
export const UOA_GALLERY_ACCESS: UoaFact[] = [
  { label: "Free to enter", detail: "Donations are welcome." },
  { label: "One level, no steps", detail: "The entrance is a glass door that opens automatically." },
  { label: "Hearing loop", detail: "There is a loop system in the gallery." },
  { label: "Accessible toilet", detail: "It is in the office behind the gallery." },
  { label: "Quiet space", detail: "Available on request." },
  { label: "Sensory pack", detail: "Ask a member of our team." },
  { label: "Large print and Braille", detail: "Ask us for gallery information in either format." },
];

/** Access that can be requested for Bounce events (2025 and 2026 event pages). */
export const UOA_BOUNCE_ACCESS: string[] = [
  "British Sign Language interpretation",
  "Irish Sign Language interpretation",
  "Audio description",
  "Captioning",
  "Large print and Braille",
  "Ear defenders",
  "A quiet space",
];

export interface UoaStrand {
  num: string;
  id: string;
  title: string;
  plain: string;
  href: string;
  linkLabel: string;
}

export const UOA_STRANDS: UoaStrand[] = [
  {
    num: "01",
    id: "gallery",
    title: "Atypical Gallery",
    plain:
      "The only permanent exhibition space on the island of Ireland for work by d/Deaf, disabled and neurodivergent artists. Free to visit.",
    href: "#gallery",
    linkLabel: "Visit the gallery",
  },
  {
    num: "02",
    id: "bounce",
    title: "Bounce Arts Festival",
    plain:
      "Our yearly festival of new work by d/Deaf, disabled and neurodivergent writers, actors, dancers, musicians, directors and poets.",
    href: "#bounce",
    linkLabel: "About Bounce",
  },
  {
    num: "03",
    id: "organisations",
    title: "Access for arts organisations",
    plain:
      "The Arts and Disability Access Awards: an access audit, a training course and access information videos for venues and companies.",
    href: "#organisations",
    linkLabel: "Work with us",
  },
  {
    num: "04",
    id: "artists",
    title: "Support for artists",
    plain:
      "Advice sessions, awards and opportunities for d/Deaf, disabled and neurodivergent artists in Northern Ireland.",
    href: "#funding",
    linkLabel: "Funding and awards",
  },
];

/** Arts and Disability Access Awards: the three parts, in our own order. */
export const UOA_ADAA_PARTS: UoaFact[] = [
  {
    label: "Access audit and improvement plan",
    detail:
      "You work with one of our trained Access Advisors, recruited for their disability experience and knowledge. Together you gather information, plan, improve and work towards accreditation.",
  },
  {
    label: "Making the Arts Accessible",
    detail:
      "An eight-week course of three-hour units, designed and led by d/Deaf, disabled and neurodivergent people and artists. Participants receive a certificate.",
  },
  {
    label: "Accessibility information videos",
    detail:
      "A video for your own website showing visitors your building, with British Sign Language, Irish Sign Language, captions and voice-over.",
  },
];

export interface UoaOpportunity {
  name: string;
  what: string;
  status: "closed" | "ask";
  statusText: string;
}

export const UOA_OPPORTUNITIES: UoaOpportunity[] = [
  {
    name: "Bounce 2027 proposals",
    what: "Proposals from disabled-led artists and organisations for next year's festival.",
    status: "closed",
    statusText: "Closed at 4pm on Thursday 10 December 2026. Thank you to everyone who sent one.",
  },
  {
    name: "Atypical Generation Fund",
    what: "£1,000 grants for 20 d/Deaf, disabled and neurodivergent artists in Northern Ireland.",
    status: "closed",
    statusText: "The 2026 round closed on 10 March 2026. The next round has not been announced.",
  },
  {
    name: "Sounds Atypical music grants",
    what: "Grants of £1,000 to £5,000, funded by Belfast City Council, for music events in Belfast.",
    status: "closed",
    statusText: "Six grants were awarded for events in 2026. The next round has not been announced.",
  },
  {
    name: "University of Atypical Graduate Award",
    what: "Mentoring, a solo exhibition and help developing your own access rider.",
    status: "closed",
    statusText: "Closed. The next round has not been announced.",
  },
  {
    name: "Support for Individual Artists",
    what: "Advice sessions for d/Deaf, disabled and neurodivergent artists applying to Arts Council of Northern Ireland funds.",
    status: "ask",
    statusText: "Ask us which funds are open now and book a session.",
  },
];

/* ------------------------------------------------------------------ */
/* Access note builder                                                 */
/* ------------------------------------------------------------------ */

export type UoaRole = "audience" | "artist" | "venue";

export interface UoaRoleDef {
  id: UoaRole;
  label: string;
  plain: string;
  noteTitle: string;
  eventLabel: string;
  eventHint: string;
}

export const UOA_ROLES: UoaRoleDef[] = [
  {
    id: "audience",
    label: "I am coming to an event or exhibition",
    plain: "Tell us what you need before you come, so it is ready when you arrive.",
    noteTitle: "Access request",
    eventLabel: "Which event or exhibition?",
    eventHint: "For example, a Bounce event or a gallery visit.",
  },
  {
    id: "artist",
    label: "I am an artist working with you",
    plain: "Build an access rider you can send to us, and to anyone else you work with.",
    noteTitle: "My access rider",
    eventLabel: "Which project, if any?",
    eventHint: "Leave blank if this rider is for any project.",
  },
  {
    id: "venue",
    label: "We are a venue or programmer",
    plain: "Tell us where your organisation wants to improve access, and what you would like help with.",
    noteTitle: "Access enquiry",
    eventLabel: "Your organisation or venue",
    eventHint: "Name and town.",
  },
];

export interface UoaProvision {
  id: string;
  group: string;
  label: string;
  /** What we offer, in plain English. Shown beside the checkbox. */
  offer: string;
  roles: UoaRole[];
  /** The sentence that goes into the note, first person. */
  line: Record<UoaRole, string> | { all: string };
  /** A question the note asks us back, if one is honest to ask. */
  question?: string;
  /** Needs about two weeks' notice. */
  notice?: boolean;
}

export const UOA_GROUPS: { id: string; title: string; roles: UoaRole[] }[] = [
  { id: "communication", title: "Communication", roles: ["audience", "artist"] },
  { id: "information", title: "Written information", roles: ["audience", "artist"] },
  { id: "spaces", title: "Getting in and getting around", roles: ["audience", "artist"] },
  { id: "senses", title: "Calm and comfort", roles: ["audience", "artist"] },
  { id: "support", title: "Support", roles: ["audience", "artist"] },
  { id: "programmes", title: "What we would like help with", roles: ["venue"] },
  { id: "areas", title: "Where we want to improve", roles: ["venue"] },
];

export const UOA_PROVISIONS: UoaProvision[] = [
  {
    id: "bsl",
    group: "communication",
    label: "British Sign Language (BSL) interpretation",
    offer: "We book interpreters on request. Please ask at least two weeks ahead.",
    roles: ["audience", "artist"],
    line: { all: "I need a British Sign Language interpreter." },
    question: "Can you let me know once an interpreter is confirmed?",
    notice: true,
  },
  {
    id: "isl",
    group: "communication",
    label: "Irish Sign Language (ISL) interpretation",
    offer: "We book interpreters on request. Please ask at least two weeks ahead.",
    roles: ["audience", "artist"],
    line: { all: "I need an Irish Sign Language interpreter." },
    question: "Can you let me know once an interpreter is confirmed?",
    notice: true,
  },
  {
    id: "captions",
    group: "communication",
    label: "Captioning",
    offer: "Available on request for events.",
    roles: ["audience", "artist"],
    line: { all: "I need captions for anything spoken." },
    notice: true,
  },
  {
    id: "ad",
    group: "communication",
    label: "Audio description",
    offer: "Available on request. The Ledger Studio has audio description equipment.",
    roles: ["audience", "artist"],
    line: { all: "I need audio description." },
    question: "Will audio description be live, or through a headset?",
    notice: true,
  },
  {
    id: "large-print",
    group: "information",
    label: "Large print",
    offer: "Gallery information and festival materials, on request.",
    roles: ["audience", "artist"],
    line: { all: "Please send me written information in large print." },
  },
  {
    id: "braille",
    group: "information",
    label: "Braille",
    offer: "On request. Please ask in advance.",
    roles: ["audience", "artist"],
    line: { all: "Please send me written information in Braille." },
    notice: true,
  },
  {
    id: "step-free",
    group: "spaces",
    label: "Step-free access",
    offer: "Our gallery is on one level with an automatic door. The Ledger Studio is step-free.",
    roles: ["audience", "artist"],
    line: { all: "I need a step-free route in and around the space." },
    question: "Is the whole route step-free at the venue, including the way to the seats or stage?",
  },
  {
    id: "toilet",
    group: "spaces",
    label: "Accessible toilet",
    offer: "At the gallery it is in the office behind the gallery. The Ledger Studio has accessible toilets.",
    roles: ["audience", "artist"],
    line: { all: "I need an accessible toilet close by." },
    question: "Where is the nearest accessible toilet?",
  },
  {
    id: "loop",
    group: "spaces",
    label: "Hearing loop",
    offer: "The gallery has a loop system.",
    roles: ["audience", "artist"],
    line: { all: "I use a hearing loop." },
    question: "Is there a working hearing loop, and where should I sit to use it?",
  },
  {
    id: "dog",
    group: "spaces",
    label: "Assistance dog",
    offer: "Assistance dogs are welcome at the Ledger Studio.",
    roles: ["audience", "artist"],
    line: { all: "I will be coming with my assistance dog." },
    question: "Can you confirm my assistance dog is welcome at this venue?",
  },
  {
    id: "quiet",
    group: "senses",
    label: "A quiet space",
    offer: "Available on request at the gallery and at Bounce.",
    roles: ["audience", "artist"],
    line: { all: "I may need a quiet space where I can take a break." },
    question: "Where will the quiet space be?",
  },
  {
    id: "ear",
    group: "senses",
    label: "Ear defenders",
    offer: "You can ask for these at Bounce events.",
    roles: ["audience", "artist"],
    line: { all: "I would like ear defenders." },
  },
  {
    id: "sensory",
    group: "senses",
    label: "Sensory pack",
    offer: "Available at the gallery.",
    roles: ["audience"],
    line: { all: "I would like a sensory pack." },
  },
  {
    id: "companion",
    group: "support",
    label: "I come with a companion or personal assistant",
    offer: "Ask us about companion tickets for the event you are booking.",
    roles: ["audience", "artist"],
    line: {
      audience: "I will come with a companion or personal assistant.",
      artist: "I work with a companion or personal assistant, who will be with me.",
      venue: "",
    },
    question: "Is there a free ticket or place for my companion?",
  },
  {
    id: "advice",
    group: "support",
    label: "An advice session about funding",
    offer: "Our Support for Individual Artists sessions help with Arts Council of Northern Ireland applications.",
    roles: ["artist"],
    line: { all: "I would like an advice session about applying for funding." },
    question: "Which funds are open at the moment, and when could we meet?",
  },
  {
    id: "audit",
    group: "programmes",
    label: "An access audit and improvement plan",
    offer: "With one of our trained Access Advisors, as part of the Arts and Disability Access Awards.",
    roles: ["venue"],
    line: { all: "We would like an access audit and improvement plan with one of your Access Advisors." },
    question: "How long does the audit take, and what do you need from us before it starts?",
  },
  {
    id: "course",
    group: "programmes",
    label: "The Making the Arts Accessible course",
    offer: "Eight weeks of three-hour units, led by d/Deaf, disabled and neurodivergent people.",
    roles: ["venue"],
    line: { all: "We would like some of our staff to take the Making the Arts Accessible course." },
    question: "When does the next course start, and how many of our staff can join?",
  },
  {
    id: "video",
    group: "programmes",
    label: "An accessibility information video",
    offer: "For your own website, with BSL, ISL, captions and voice-over.",
    roles: ["venue"],
    line: { all: "We would like an accessibility information video for our website." },
  },
  {
    id: "deaf-awareness",
    group: "programmes",
    label: "Deaf Awareness training",
    offer: "Tailored to your team.",
    roles: ["venue"],
    line: { all: "We would like Deaf Awareness training for our team." },
  },
  {
    id: "bsl-classes",
    group: "programmes",
    label: "British Sign Language classes for staff",
    offer: "BSL courses for people who work in the arts.",
    roles: ["venue"],
    line: { all: "We would like British Sign Language classes for some of our staff." },
  },
  {
    id: "champion",
    group: "programmes",
    label: "The three-year Accessibility Champion route",
    offer: "Take part across three years, keep improving, and hold Accessibility Champion status for three years.",
    roles: ["venue"],
    line: { all: "We are interested in working towards Accessibility Champion status over three years." },
  },
  {
    id: "studio",
    group: "programmes",
    label: "Hiring the Ledger Studio",
    offer: "Our step-free room for workshops, training, talks, meetings and performances.",
    roles: ["venue"],
    line: { all: "We would like to hire the Ledger Studio." },
    question: "Is the Ledger Studio free on our dates, and what would it cost, including any interpretation or captioning?",
  },
  {
    id: "area-physical",
    group: "areas",
    label: "Our building and physical access",
    offer: "",
    roles: ["venue"],
    line: { all: "Our building and physical access." },
  },
  {
    id: "area-marketing",
    group: "areas",
    label: "Our website and marketing",
    offer: "",
    roles: ["venue"],
    line: { all: "Our website and marketing." },
  },
  {
    id: "area-bsl",
    group: "areas",
    label: "Sign language and captioning",
    offer: "",
    roles: ["venue"],
    line: { all: "Sign language and captioning at our events." },
  },
  {
    id: "area-policy",
    group: "areas",
    label: "Our policies",
    offer: "",
    roles: ["venue"],
    line: { all: "Our policies." },
  },
  {
    id: "area-recruit",
    group: "areas",
    label: "How we recruit",
    offer: "",
    roles: ["venue"],
    line: { all: "How we recruit staff and volunteers." },
  },
  {
    id: "area-artists",
    group: "areas",
    label: "How we work with disabled artists",
    offer: "",
    roles: ["venue"],
    line: { all: "How we work with d/Deaf, disabled and neurodivergent artists." },
  },
];

/** Questions every note of a given role asks, after the provision questions. */
export const UOA_STANDING_QUESTIONS: Record<UoaRole, string[]> = {
  audience: ["Could you confirm by email what will be in place for me?"],
  artist: ["Who should I talk to if something in this rider changes during the project?"],
  venue: ["What would this cost, and is any of it funded?", "Who would be our contact on your team?"],
};

export const UOA_NOTICE_QUESTION =
  "Some of these need about two weeks' notice. If my date is sooner than that, what can you still arrange?";
