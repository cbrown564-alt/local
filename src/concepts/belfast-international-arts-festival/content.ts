/* Belfast International Arts Festival: typed facts for the off-season front door.
 *
 * Sources (search-index extracts of belfastinternationalartsfestival.com, read
 * 11 December 2026, cross-checked with the NI charity register via
 * opencharities.uk / findthatcharity.uk, Companies House aggregators, the
 * Ulster Museum listing and Irish News coverage). The organisation's own site
 * could not be live-read from the build container.
 *
 * Rulings kept out of guest copy:
 * - Edition ordinal: the About page and homepage disagree (63rd / 64th), so
 *   no ordinal is used anywhere.
 * - 2026 start date: the programme cover says 14 October, one festival page
 *   says 13 October; the page says "mid-October" and only the verified close,
 *   8 November 2026, is given as a date.
 * - Opening and closing acts disagree between sources; neither is claimed.
 * - Venue count: "30" (homepage) vs "more than 30" (About); the page says
 *   "around 30".
 * - Visit Belfast box office email differs between pages (ticketing@ vs
 *   info@), so only the telephone number and Welcome Centre are given.
 * - The 2025 access line (028 9521 9740) is from a dated guide; left off.
 * - Named staff contacts for fundraising and community tickets are routed via
 *   the general enquiries address and addressed to the role instead.
 * - No 2027 dates are published; none are implied.
 */

export const BIAF_CONTACT = {
  businessName: "Belfast International Arts Festival",
  legalName: "Belfast Festival",
  charityNo: "NIC103560",
  companyNo: "NI631354",
  email: "enquiries@belfastinternationalartsfestival.com",
  emailHref: "mailto:enquiries@belfastinternationalartsfestival.com",
  phone: "028 9033 2261",
  phoneHref: "tel:02890332261",
  addressLines: [
    "4th Floor, Cathedral Quarter Managed Workspace",
    "109–113 Royal Avenue",
    "Belfast BT1 1FF",
  ],
  site: "https://belfastinternationalartsfestival.com/",
  newsletterHref: "https://belfastinternationalartsfestival.com/about-us/e-newsletter-sign-up/",
  supportHref: "https://belfastinternationalartsfestival.com/support-us/",
  corporateHref: "https://belfastinternationalartsfestival.com/about-us/corporate-membership/",
  accessHref: "https://belfastinternationalartsfestival.com/2026-festival/accessibility-information/",
  boxOffice: {
    name: "Visit Belfast box office",
    place: "Visit Belfast Welcome Centre, 9 Donegall Square North, Belfast BT1 5GB",
    phone: "028 9024 6609",
  },
};

/* Still on from the 2026 programme. Dates: Ulster Museum listing and Irish
   News (18 Oct 2026 to 3 Jan 2027), BIAF event page; free admission per the
   Irish News and BIAF's "free entry to all of our exhibitions" line. */
export const BIAF_STILL_ON = {
  title: "145th Royal Ulster Academy Annual Exhibition",
  where: "Ulster Museum, Belfast",
  until: "Sunday 3 January 2027",
  untilShort: "3 Jan 2027",
  body: "Work by Academy members, invited artists and artists selected through open submission. Part of our 2026 programme, and still on view into the new year.",
  admission: "Free admission",
};

/* ---------- The way-in matcher ---------- */

export type BiafRouteId =
  | "audience"
  | "volunteer"
  | "give"
  | "business"
  | "community"
  | "artist"
  | "venue";

export interface BiafChannel {
  label: string;
  detail: string;
  href?: string;
}

export interface BiafRoute {
  id: BiafRouteId;
  label: string;
  short: string;
  /** Who the note is addressed to, by role. */
  addressee: string;
  greeting: string;
  subject: string;
  summary: string;
  points: string[];
  channels: BiafChannel[];
  /** Questions the note asks, written in the sender's voice. */
  ask: string;
  /** Extra prompts for the sender, appended as blank lines to fill in. */
  prompts: string[];
}

const newsletter: BiafChannel = {
  label: "Our e-newsletter",
  detail: "News of upcoming events, discounts, and jobs and volunteering. Add a postal address if you would like our brochure.",
  href: BIAF_CONTACT.newsletterHref,
};

const enquiries: BiafChannel = {
  label: "General enquiries",
  detail: BIAF_CONTACT.email,
  href: BIAF_CONTACT.emailHref,
};

export const BIAF_ROUTES: BiafRoute[] = [
  {
    id: "audience",
    greeting: "Dear festival team,",
    label: "Come to the festival",
    short: "Audience",
    addressee: "the festival team",
    subject: "Hearing about the next festival",
    summary:
      "Our next programme has not been announced yet. Until it is, the e-newsletter is the best way to hear about events, and the Royal Ulster Academy exhibition is still on at the Ulster Museum.",
    points: [
      "During the festival, tickets are sold through the Visit Belfast box office at the Welcome Centre on Donegall Square North, 028 9024 6609. Some events at partner venues are booked with the venue.",
      "Embrace, our free programme, brings free events, workshops and artist talks to each festival.",
    ],
    channels: [newsletter, enquiries],
    ask: "Could you let me know when the next festival programme is published?",
    prompts: ["What I enjoy most:"],
  },
  {
    id: "volunteer",
    greeting: "Dear festival team,",
    label: "Volunteer with us",
    short: "Volunteer",
    addressee: "the festival team",
    subject: "Volunteering at the festival",
    summary:
      "Each autumn we recruit Volunteer Ambassadors: our people on the ground, meeting audiences, gathering their feedback and recommending events. You need to be 18 or over.",
    points: [
      "Calls for volunteers open ahead of each festival, with an application form and a closing date.",
      "Volunteering openings go out in our e-newsletter, so signing up is the surest way to catch the next call.",
    ],
    channels: [newsletter, enquiries],
    ask: "I would like to volunteer at the next festival. Could you let me know when applications open?",
    prompts: ["I am 18 or over: yes", "Times I could usually help (evenings, weekends, daytime):"],
  },
  {
    id: "give",
    greeting: "Dear fundraising team,",
    label: "Give as an individual",
    short: "Give",
    addressee: "our fundraising team",
    subject: "Supporting the festival",
    summary:
      "We are a not-for-profit organisation and a registered charity. You can give once or monthly, and a Gift Aid declaration adds to your gift at no extra cost to you.",
    points: [
      "Donations are made through the Support Us page of our website.",
      "If you have a question about giving, write to our fundraising team through our general enquiries address.",
    ],
    channels: [
      {
        label: "Support Us",
        detail: "One-off and monthly donations, with Gift Aid.",
        href: BIAF_CONTACT.supportHref,
      },
      enquiries,
    ],
    ask: "I would like to support the festival and have a question about giving.",
    prompts: ["My question:"],
  },
  {
    id: "business",
    greeting: "Dear fundraising team,",
    label: "Join as a business",
    short: "Business",
    addressee: "our fundraising team",
    subject: "Corporate membership",
    summary:
      "Our corporate membership scheme, launched in 2024, lets local businesses support the festival. We can tailor a package for your organisation.",
    points: [
      "Benefits include priority booking, complimentary tickets to selected festival events, ticket discounts and acknowledgement in the festival programme.",
      "Members can also help widen community involvement through workshops, taking part in events and volunteering.",
    ],
    channels: [
      {
        label: "Corporate membership",
        detail: "What the scheme includes.",
        href: BIAF_CONTACT.corporateHref,
      },
      enquiries,
    ],
    ask: "We would like to talk about a corporate membership package.",
    prompts: ["Our business:", "Roughly how many staff:"],
  },
  {
    id: "community",
    greeting: "Dear fundraising team,",
    label: "Bring a community group",
    short: "Community group",
    addressee: "our fundraising team, about Community Tickets",
    subject: "Community Tickets",
    summary:
      "Community Tickets are free or reduced-price tickets to festival events for community groups whose members would otherwise face barriers to coming to the arts.",
    points: [
      "Tickets are offered for selected events once a festival programme is published.",
      "Groups we have welcomed range from new mothers and asylum seekers to visually impaired young people and people at risk of homelessness.",
    ],
    channels: [enquiries, newsletter],
    ask: "Our group would like to be considered for Community Tickets at the next festival.",
    prompts: ["Our group and who it supports:", "Roughly how many people:"],
  },
  {
    id: "artist",
    greeting: "Dear festival team,",
    label: "Artist, company or producer",
    short: "Artist",
    addressee: "the festival team",
    subject: "Introducing our work",
    summary:
      "When we have a call for artists or participants, we publish it on our news pages and in our e-newsletter. In 2025 we sought dancers for a new work.",
    points: [
      "To introduce your work or your company, write to us with a short description and links.",
      "The Royal Ulster Academy runs its own open submission for the Annual Exhibition shown in our programme. Apply through the Academy.",
    ],
    channels: [newsletter, enquiries],
    ask: "I would like to introduce my work to the festival team.",
    prompts: ["Who we are and what we make:", "Links (video, website):", "Where we are based:"],
  },
  {
    id: "venue",
    greeting: "Dear General Manager,",
    label: "Venue or partner organisation",
    short: "Venue partner",
    addressee: "the General Manager",
    subject: "Partnering with the festival",
    summary:
      "Our festival runs across venues all over the city: theatres, concert halls, galleries, studios, churches and public spaces.",
    points: [
      "If your venue or organisation would like to talk about hosting festival events or working with us, write to the General Manager through our general enquiries address.",
      "Tell us about your spaces, capacity and access, and the times of year they are usually free.",
    ],
    channels: [enquiries],
    ask: "We would like to talk about working with the festival.",
    prompts: ["Our venue or organisation:", "Spaces and capacity:", "Access (step-free, hearing loop, etc.):"],
  },
];

/* ---------- Artforms: the strands of the 2026 programme ---------- */

export interface BiafArtform {
  id: string;
  label: string;
  /** What this strand looked like at the 2026 festival (past tense). */
  lastTime: string;
}

export const BIAF_ARTFORMS: BiafArtform[] = [
  {
    id: "theatre",
    label: "Theatre",
    lastTime: "The Lyric's own production of Brian Friel's Faith Healer with Conleth Hill, and Big Telly's Darren Jackson's Wedding.",
  },
  {
    id: "dance",
    label: "Dance",
    lastTime: "Nōs from Luail, a triple bill with work by Akram Khan, Oona Doherty and Liz Roche.",
  },
  {
    id: "music",
    label: "Music",
    lastTime: "Orchestra Baobab from Senegal, and Ed O'Brien's Blue Morpho at the Ulster Hall.",
  },
  {
    id: "visual",
    label: "Visual arts",
    lastTime: "Exhibitions at Craft NI, the Naughton Gallery, Golden Thread Gallery and Queen Street Studios, and the Royal Ulster Academy at the Ulster Museum, still on until 3 January 2027.",
  },
  {
    id: "film",
    label: "Film",
    lastTime: "Film sat alongside visual arts in our programme.",
  },
  {
    id: "talks",
    label: "Talks & ideas",
    lastTime: "Sebastian Barry, Simon Mayo, Jan Carson, Bette Adriaanse and Brian Eno.",
  },
  {
    id: "immersive",
    label: "Immersive arts",
    lastTime: "New in 2026: HOME by our artist-in-residence Rory Friers at Studio Ulster, and Lost Communications: Underwater.",
  },
  {
    id: "free",
    label: "Free events",
    lastTime: "Embrace, our free programme of events, workshops and creative learning, with free entry to all our exhibitions.",
  },
];

/* ---------- Access: what the 2026 access information offered ---------- */

export interface BiafAccess {
  id: string;
  label: string;
  detail: string;
}

export const BIAF_ACCESS: BiafAccess[] = [
  {
    id: "companion",
    label: "A free companion ticket",
    detail:
      "If you need someone to help you attend, their ticket is free. Book it through the Visit Belfast box office, or through the venue's own box office for events at partner venues.",
  },
  {
    id: "bsl",
    label: "BSL interpretation",
    detail: "Interpreted performances have a signer beside the stage. We list them in our access information.",
  },
  {
    id: "ad",
    label: "Audio description",
    detail:
      "Described performances use a personal headset. Some productions build description into the show itself.",
  },
  {
    id: "captions",
    label: "Captioning",
    detail: "We list captioned events in our access information for each festival.",
  },
  {
    id: "easyread",
    label: "Easy-read guides & audio notes",
    detail: "Some shows come with an easy-read guide or audio notes to help you prepare.",
  },
  {
    id: "other",
    label: "Something else",
    detail: "Seating, step-free routes, quiet space or anything else: tell us what you need.",
  },
];

/* ---------- The 2026 festival, as a past edition ---------- */

export const BIAF_2026 = {
  when: "Mid-October to 8 November 2026",
  events: "200+",
  venues: "around 30",
  strands: [
    { name: "Theatre & Dance", note: "New work and visiting companies across the city's stages." },
    { name: "Music", note: "From Senegal to the Ulster Hall." },
    { name: "Visual Arts & Film", note: "Exhibitions in galleries large and small." },
    { name: "Talks & Ideas", note: "Writers, artists and broadcasters in conversation." },
    { name: "Immersive Arts", note: "New in 2026, including HOME by our artist-in-residence." },
    { name: "Embrace", note: "Our free programme of events, workshops and creative learning." },
  ],
  venuesNamed: [
    "Lyric Theatre",
    "The MAC",
    "Ulster Hall",
    "Ulster Museum",
    "Queen's Film Theatre",
    "Studio Ulster",
    "SARC",
    "Golden Thread Gallery",
    "Naughton Gallery",
    "Craft NI",
    "Queen Street Studios",
  ],
};

/* ---------- Since 1962 ---------- */

export const BIAF_HISTORY = [
  {
    year: "1962",
    title: "A student festival",
    body: "The first festival grew out of student societies at Queen's University Belfast.",
  },
  {
    year: "to 2015",
    title: "Hosted by Queen's",
    body: "For more than fifty years the festival was hosted by the university.",
  },
  {
    year: "2015",
    title: "Independent",
    body: "We became an independent charity and company limited by guarantee, and took the name Belfast International Arts Festival.",
  },
  {
    year: "2024",
    title: "Corporate membership",
    body: "Local businesses began supporting the festival through our corporate membership scheme.",
  },
  {
    year: "2026",
    title: "Immersive Arts",
    body: "A new strand of immersive work joined theatre, dance, music, visual arts, film and talks.",
  },
];

export const BIAF_INDEX = [
  { n: "01", id: "between", label: "Between festivals" },
  { n: "02", id: "way-in", label: "Find your way in" },
  { n: "03", id: "still-on", label: "Still on" },
  { n: "04", id: "festival-2026", label: "The 2026 festival" },
  { n: "05", id: "access", label: "Access" },
  { n: "06", id: "since-1962", label: "Since 1962" },
  { n: "07", id: "write", label: "Write to us" },
];
