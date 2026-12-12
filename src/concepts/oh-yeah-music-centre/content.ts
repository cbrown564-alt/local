/*
 * Oh Yeah Music Centre — Wave 15 (Belfast).
 *
 * Live-read verified on 12 December 2026 directly against ohyeahbelfast.com
 * (/mainvenue, /rehearsals, /dmcw, /contact, /aboutus, /events,
 * /soundofbelfast) and postcode BT1 2LG confirmed via api.postcodes.io
 * (54.602046, -5.926119, Belfast). Cross-checked with CCNI (NIC100904) and
 * Companies House (NI062936).
 *
 * Rulings kept out of guest copy:
 * - Poseur-table capacity is not published: the tool bounds it by the
 *   standing figure and says the team confirms numbers.
 * - Main-venue hire prices are not published (they depend on the event):
 *   no figure is shown anywhere.
 * - Lighting, backline, engineer and projection for the main venue are not
 *   published: the tool asks rather than offers.
 * - Venue is confirmed open and actively programming through Dec 2026 and
 *   Jan 2027 (incl. Out To Lunch 22–23 Jan 2027). Every brief still notes
 *   hires are subject to confirmation.
 */

export const OY_CONTACT = {
  businessName: "Oh Yeah Music Centre",
  address: "15–21 Gordon Street, Belfast BT1 2LG",
  street: "15–21 Gordon Street",
  town: "Belfast BT1 2LG",
  phone: "028 9031 0845",
  phoneHref: "tel:+442890310845",
  email: "info@ohyeahbelfast.com",
  emailHref: "mailto:info@ohyeahbelfast.com",
  daytimeHours: "Mon–Fri 9am–5pm · Sat 11am–5pm · Sun closed",
  charity: "NIC100904",
  company: "NI062936",
};

export interface Fact {
  figure: string;
  label: string;
}

/** The ruled fact grid in the hero. Every figure is from the main-venue page. */
export const OY_HERO_FACTS: Fact[] = [
  { figure: "290", label: "Standing" },
  { figure: "150", label: "Theatre" },
  { figure: "100", label: "Cabaret" },
  { figure: "10–23", label: "Hire hours, 7 days" },
  { figure: "01:00", label: "With a late licence" },
];

export interface Layout {
  id: string;
  name: string;
  /** Published maximum. null = not published, bounded by standing. */
  max: number | null;
  ceiling: number;
  blurb: string;
  img: string;
  alt: string;
  caption: string;
}

export const OY_STANDING_MAX = 290;

export const OY_LAYOUTS: Layout[] = [
  {
    id: "standing",
    name: "Standing",
    max: 290,
    ceiling: 290,
    blurb: "The open floor, cleared for a crowd.",
    img: "/media/concepts/oh-yeah-music-centre/layout-standing.svg",
    alt: "Plan of an open floor facing the front, filled with standing figures shown as dots",
    caption: "Illustration: open floor, not to scale",
  },
  {
    id: "theatre",
    name: "Theatre",
    max: 150,
    ceiling: 150,
    blurb: "Rows of chairs facing the front.",
    img: "/media/concepts/oh-yeah-music-centre/layout-theatre.svg",
    alt: "Plan of theatre-style rows of chairs with a centre aisle, facing the front",
    caption: "Illustration: theatre rows, not to scale",
  },
  {
    id: "cabaret",
    name: "Cabaret",
    max: 100,
    ceiling: 100,
    blurb: "Guests seated at tables.",
    img: "/media/concepts/oh-yeah-music-centre/layout-cabaret.svg",
    alt: "Plan of cabaret-style round tables with chairs around each, facing the front",
    caption: "Illustration: cabaret tables, not to scale",
  },
  {
    id: "poseur",
    name: "Poseur tables",
    max: null,
    ceiling: 290,
    blurb: "High tables with room to move around.",
    img: "/media/concepts/oh-yeah-music-centre/layout-poseur.svg",
    alt: "Plan of small high poseur tables spread over the floor, with standing figures around each",
    caption: "Illustration: poseur tables, not to scale",
  },
];

export interface VenueNote {
  term: string;
  detail: string;
}

export const OY_VENUE_NOTES: VenueNote[] = [
  { term: "Hours", detail: "Monday to Sunday, 10am to 11pm. Late licences to 1am are available for an additional fee. Daytime reception is open Mon–Fri 9am–5pm and Sat 11am–5pm." },
  { term: "Bar", detail: "A fully licensed bar equipped with 7 draft beer pumps, plus snacks, tea and coffee for alcohol-free events." },
  { term: "Sound & recording", detail: "A house PA system funded by the Arts Council of Northern Ireland, plus a Setmixer multitrack live-capture setup so artists can record their night." },
  { term: "Seating & exhibition", detail: "100 stackable chairs, tables and a seated lounge area. The NI Music Exhibition shares the ground floor and can be moved or removed if you need the space." },
  { term: "Access", detail: "The venue is on the ground floor and fully wheelchair accessible, with male, female and accessible toilets." },
  { term: "Hiring", detail: "Tell us what you are planning. Our events team reviews every enquiry and gets back to you to talk through the details." },
];

/* ---------- Event brief builder ---------- */

export interface Choice {
  id: string;
  label: string;
}

export const OY_USES: Choice[] = [
  { id: "gig", label: "Gig or live show" },
  { id: "launch", label: "Single, EP or album launch" },
  { id: "talk", label: "Talk, panel or conference" },
  { id: "party", label: "Private party or celebration" },
  { id: "community", label: "Community or workshop event" },
  { id: "other", label: "Something else" },
];

export const OY_TECH: Choice[] = [
  { id: "pa", label: "Use of the house PA" },
  { id: "engineer", label: "A sound engineer on the night" },
  { id: "own-backline", label: "We are bringing our own backline" },
  { id: "backline", label: "We need backline (amps, kit)" },
  { id: "lights", label: "Stage lighting" },
  { id: "screen", label: "Projector or screen" },
  { id: "dj", label: "DJ set-up" },
];

/** House PA is published; everything else is a question for the team. */
export const OY_TECH_PUBLISHED = new Set(["pa"]);

export const OY_BAR: Choice[] = [
  { id: "bar", label: "Bar open" },
  { id: "dry", label: "Alcohol-free, tea and coffee" },
  { id: "none", label: "No bar service" },
  { id: "unsure", label: "Not decided" },
];

export const OY_EXHIBITION: Choice[] = [
  { id: "stay", label: "Exhibition can stay as it is" },
  { id: "move", label: "We need the exhibition moved" },
  { id: "unsure", label: "Not sure yet" },
];

export const OY_ACCESS: Choice[] = [
  { id: "wheelchair", label: "Wheelchair users in the audience" },
  { id: "performer", label: "A performer or speaker with access needs" },
  { id: "seating", label: "Some seating at a standing event" },
  { id: "quiet", label: "A quieter space nearby" },
];

export const OY_TICKETS: Choice[] = [
  { id: "own", label: "We sell tickets through our own platform" },
  { id: "free-door", label: "Free, open door" },
  { id: "free-ticketed", label: "Free, but ticketed or registered" },
  { id: "invite", label: "Invitation only" },
  { id: "undecided", label: "Not decided yet" },
];

/* ---------- Rooms beyond the main venue ---------- */

export interface Room {
  name: string;
  people: string;
  prices: string[];
  note: string;
}

export const OY_ROOMS: Room[] = [
  {
    name: "Small rehearsal room",
    people: "4–6 people",
    prices: ["£10 for one hour", "£25 for three hours"],
    note: "Strummerville Rehearsal Rooms: Pearl Export kit, twin guitar heads and cabs, bass combo, vocal PA and mics. Mon, Tue, Thu, Fri 5pm–10pm; Sat 11am–5pm (book 1–2 weeks ahead).",
  },
  {
    name: "Large rehearsal room",
    people: "6–8 people",
    prices: ["£12.50 for one hour", "£32 for three hours"],
    note: "Strummerville Rehearsal Rooms: full backline with Peavey 8-channel mixer and vocal PA. Mon, Tue, Thu, Fri 5pm–10pm; Sat 11am–5pm (book 1–2 weeks ahead).",
  },
  {
    name: "Capital Xtra Songwriting Room",
    people: "Up to 8 people",
    prices: ["£15 for one hour", "£60 half day", "£100 full day"],
    note: "Equipped with three iMacs running Logic 10, MIDI keyboards, audio interfaces, Kawai digital piano and studio monitors.",
  },
  {
    name: "David McWilliams Room",
    people: "Up to 25 people",
    prices: ["£25 an hour"],
    note: "Second-floor meeting room via wheelchair-accessible lift, with 15 power sockets, flipcharts on request, projector support and stackable seating for up to 30.",
  },
];

export const OY_WORK: { title: string; body: string }[] = [
  {
    title: "A home for music",
    body: "Four people came together in 2005 with a shared vision, and we opened our doors in 2007 in a converted whiskey warehouse in the Cathedral Quarter. We are a charity and social enterprise, here for emerging and established musicians alike.",
  },
  {
    title: "Sound of Belfast",
    body: "Our annual festival celebrates the music of Belfast, a UNESCO City of Music.",
  },
  {
    title: "NI Music Prize",
    body: "The flagship night of Sound of Belfast, honouring the best of Northern Ireland's music.",
  },
  {
    title: "NI Music Exhibition",
    body: "Memorabilia from Snow Patrol, Van Morrison, Stiff Little Fingers and more, on our ground floor.",
  },
  {
    title: "Community and outreach",
    body: "Donations fund free rehearsal and recording space, youth mentoring and events that showcase new talent.",
  },
];

export const OY_GETTING_HERE: VenueNote[] = [
  { term: "Train", detail: "Lanyon Place and York Street stations are each a 10 to 15 minute walk." },
  { term: "Bus", detail: "The nearest stops are on Queen's Square and High Street." },
  { term: "Bike", detail: "A Belfast Bikes dock is just around the corner, with a bike rack at the end of Gordon Street." },
  { term: "On foot", detail: "We are in a pedestrianised part of the Cathedral Quarter, with a step-free entrance." },
];
