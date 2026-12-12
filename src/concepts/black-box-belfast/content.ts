/* The Black Box, 18-22 Hill Street, Cathedral Quarter, Belfast.
   Live-read verified on 12 December 2026 directly against blackboxbelfast.com
   (/venue-hire/, /the-green-room-bar/, /contact/, /about/, /accessibility-faq/,
   /gig-buddies-projects/, /event/) and postcode BT1 2LA confirmed via
   api.postcodes.io (54.601449, -5.926969, Belfast). Cross-checked with CCNI
   (NIC100983) and Companies House (NI058233).

   Live-verified rates and details now restored:
   - Main venue evening hire (5pm–11.30pm): Mon–Wed £200+VAT, Thu & Sun £240+VAT,
     Fri & Sat £300+VAT; screen & projector hire £35+VAT; recommended freelance
     sound engineers £200+VAT per event; PRS fees (4% of box office) may apply.
   - Green Room evening hire: Sun–Wed 5pm–11.30pm, £120+VAT (open as a free-in
     public bar Thu–Sat 5pm–11pm with monthly exhibitions and Bailies coffee).
   - Gig Buddies, Black Moon (£6 entry, free PA tickets, 7–10pm) and Express
     Yourself! weekly Tuesday afternoon workshops confirmed active.
   - Office hours still disagree on the live site (Mon–Thu on /contact/,
     Mon–Fri on /accessibility-faq/), so conservative Mon–Thu is retained. */

export const BXB_CONTACT = {
  businessName: "The Black Box",
  fullName: "The Black Box & Green Room Bar",
  street: "18-22 Hill Street",
  town: "Belfast",
  postcode: "BT1 2LA",
  phone: "028 9024 4400",
  phoneHref: "tel:+442890244400",
  officeHours: "Monday to Thursday, 10am to 6pm",
  email: "admin@blackboxbelfast.com",
  emailHref: "mailto:admin@blackboxbelfast.com",
  charityNumber: "NIC100983",
  trustName: "The Black Box Trust",
  companyNumber: "NI058233",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=The+Black+Box+18-22+Hill+Street+Belfast+BT1+2LA",
  whatsOnHref: "https://www.blackboxbelfast.com/event/",
};

export type BxbRoomId = "main" | "green";
export type BxbLayoutId = "standing" | "theatre" | "cabaret";

export interface BxbRoom {
  id: BxbRoomId;
  name: string;
  short: string;
  blurb: string;
  kit: string[];
  capacity: Record<BxbLayoutId, number>;
}

/* Capacities from the venue-hire page; consistent across every extract. */
export const BXB_ROOMS: BxbRoom[] = [
  {
    id: "main",
    name: "The Main Black Box",
    short: "Main room",
    blurb:
      "Our main performance space, with a full PA, stage lighting, extra audio-visual kit and its own bar. Evening hire (5pm–11.30pm): Mon–Wed £200+VAT, Thu & Sun £240+VAT, Fri & Sat £300+VAT.",
    kit: ["Full PA", "Stage lighting", "Screen & projector (£35+VAT)", "Bar"],
    capacity: { standing: 240, theatre: 180, cabaret: 160 },
  },
  {
    id: "green",
    name: "The Green Room",
    short: "Green Room",
    blurb:
      "Our smaller room, with its own bar, small PA, screen and projector, for intimate gigs, readings, launches and workshops. Evening hire Sun–Wed (5pm–11.30pm) is £120+VAT; Thu–Sat it is open free-in as our bar with DJs and monthly exhibitions.",
    kit: ["Small PA", "Screen & projector", "Bar", "Monthly exhibition walls"],
    capacity: { standing: 60, theatre: 45, cabaret: 40 },
  },
];

export interface BxbLayout {
  id: BxbLayoutId;
  name: string;
  note: string;
  image: string;
  alt: string;
  caption: string;
}

export const BXB_LAYOUTS: BxbLayout[] = [
  {
    id: "standing",
    name: "Standing",
    note: "Open floor in front of the stage. Best for gigs and club nights.",
    image: "/media/concepts/black-box-belfast/layout-standing.svg",
    alt: "Illustrated floor plan of a room set for standing: an open floor of people in front of a stage, with the bar along one side",
    caption: "Illustration: standing layout, not to scale",
  },
  {
    id: "theatre",
    name: "Theatre rows",
    note: "Rows of chairs facing the stage. Best for plays, talks, screenings and readings.",
    image: "/media/concepts/black-box-belfast/layout-theatre.svg",
    alt: "Illustrated floor plan of a room set theatre style: rows of chairs facing a stage, with an aisle down the middle",
    caption: "Illustration: theatre rows, not to scale",
  },
  {
    id: "cabaret",
    name: "Cabaret",
    note: "Round tables of four chairs. Best for comedy, cabaret, quizzes and dinners in the round.",
    image: "/media/concepts/black-box-belfast/layout-cabaret.svg",
    alt: "Illustrated floor plan of a room set cabaret style: round tables, each with four chairs, facing a stage",
    caption: "Illustration: cabaret tables, not to scale",
  },
];

export interface BxbEventType {
  id: string;
  label: string;
  /** Suggested starting layout when the type is picked. */
  layout: BxbLayoutId;
}

export const BXB_EVENT_TYPES: BxbEventType[] = [
  { id: "gig", label: "Live music", layout: "standing" },
  { id: "comedy", label: "Comedy", layout: "cabaret" },
  { id: "theatre", label: "Theatre or cabaret", layout: "theatre" },
  { id: "festival", label: "Festival event", layout: "standing" },
  { id: "club", label: "Club night", layout: "standing" },
  { id: "talk", label: "Talk, reading or screening", layout: "theatre" },
  { id: "conference", label: "Conference or meeting", layout: "theatre" },
  { id: "launch", label: "Launch, fundraiser or social", layout: "cabaret" },
];

export interface BxbChoice {
  id: string;
  label: string;
  /** Line for the "who provides" table in the brief. */
  brief: string;
  /** Question raised in the brief when this choice is made, if any. */
  ask?: string;
}

export interface BxbDuty {
  id: "engineer" | "tickets" | "door" | "kit";
  title: string;
  house: string;
  choices: BxbChoice[];
}

/* The "house" line on each duty is what the venue-hire page says. Everything
   the page does not settle becomes a question in the brief, not an answer. */
export const BXB_DUTIES: BxbDuty[] = [
  {
    id: "engineer",
    title: "Sound engineer",
    house:
      "A sound engineer is not included in room hire. We keep a list of recommended freelance engineers permitted to use our system (current rates £200+VAT per event).",
    choices: [
      {
        id: "house-list",
        label: "Book one from your recommended list",
        brief: "Hirer to book a freelance engineer from the Black Box recommended list.",
        ask: "Please send your list of recommended freelance engineers.",
      },
      {
        id: "own",
        label: "We have our own engineer",
        brief: "Hirer bringing their own engineer.",
        ask: "Can an engineer from outside your list run the house system, and what do you need from them beforehand?",
      },
      {
        id: "none",
        label: "No amplified sound needed",
        brief: "No engineer planned: no amplified sound.",
        ask: "Do we still need an engineer for a microphone or the house PA?",
      },
      {
        id: "unsure",
        label: "Not sure yet",
        brief: "Engineer to be decided.",
        ask: "Do we need an engineer for this kind of event?",
      },
    ],
  },
  {
    id: "tickets",
    title: "Ticketing",
    house:
      "Sell through our box office on Ticketsolve, which carries a 12.5% service charge, or use your own ticketing provider.",
    choices: [
      {
        id: "black-box",
        label: "Sell through the Black Box box office",
        brief: "Tickets sold by the Black Box on Ticketsolve (12.5% service charge).",
        ask: "How is the 12.5% service charge applied, and when are ticket sales settled with us?",
      },
      {
        id: "own",
        label: "We'll use our own ticketing provider",
        brief: "Hirer selling tickets through their own provider.",
        ask: "Do you need a guest list or door list from us on the night?",
      },
      {
        id: "free",
        label: "Free or invitation only",
        brief: "No tickets on sale: free or invitation only.",
        ask: "How should we count people in so we stay within capacity?",
      },
      {
        id: "unsure",
        label: "Not sure yet",
        brief: "Ticketing to be decided.",
      },
    ],
  },
  {
    id: "door",
    title: "Door and front of house",
    house:
      "The bar is always ours, run under our theatre licence. Tell us who will look after your door and your audience.",
    choices: [
      {
        id: "our-people",
        label: "We'll staff our own door",
        brief: "Door and front of house staffed by the hirer.",
        ask: "What do you need from our door team, and who is the duty manager on the night?",
      },
      {
        id: "ask-venue",
        label: "Please tell us what you provide",
        brief: "Door and front of house: hirer asks what the venue provides.",
        ask: "What front-of-house and door staffing comes with the hire, and is there a cost?",
      },
      {
        id: "unsure",
        label: "Not sure yet",
        brief: "Door and front of house to be agreed.",
        ask: "Who looks after the door and front of house for an event like ours?",
      },
    ],
  },
  {
    id: "kit",
    title: "Screen or projection",
    house: "Screen and projector hire is £35+VAT in the main room, and the Green Room has a screen and projector. Tell us early if you need visuals or film.",
    choices: [
      {
        id: "no",
        label: "Not needed",
        brief: "No projection needed.",
      },
      {
        id: "house",
        label: "We'd like to use yours",
        brief: "Hirer would like to use a venue screen and projector.",
        ask: "Is a screen and projector available for our room and date, and what does it cost?",
      },
      {
        id: "own",
        label: "We'll bring our own",
        brief: "Hirer bringing their own projection equipment.",
        ask: "Where can we set up our own projector and screen?",
      },
    ],
  },
];

export interface BxbAccessNeed {
  id: string;
  label: string;
  ask: string;
}

export const BXB_ACCESS_NEEDS: BxbAccessNeed[] = [
  {
    id: "wheelchair",
    label: "Wheelchair users are coming",
    ask: "Wheelchair users are expected. Where are the wheelchair spaces in our layout, and what is the accessible toilet like?",
  },
  {
    id: "pa",
    label: "Some guests come with a personal assistant",
    ask: "Some guests will come with a personal assistant. Can PA tickets be free for our event, as they are at Black Box events?",
  },
  {
    id: "changing-places",
    label: "Someone may need a Changing Places toilet",
    ask: "A guest may need a Changing Places toilet. Which nearby facility do you partner with, and how do we arrange it?",
  },
  {
    id: "relaxed",
    label: "We'd like a relaxed or quieter set-up",
    ask: "We would like a relaxed set-up (lower volume, house lights up, a quiet space). What can you do?",
  },
  {
    id: "interpretation",
    label: "BSL, captions or a hearing loop",
    ask: "We plan BSL interpretation or captions, or need to know about a hearing loop. Where can an interpreter or screen stand?",
  },
];

/* Venue-hire page conditions shown as "house rules" and copied into the brief. */
export const BXB_HOUSE_RULES = [
  {
    title: "Evening hire, 5pm to 11.30pm",
    body: "Main room evening hire runs 5pm–11.30pm (Mon–Wed £200+VAT, Thu & Sun £240+VAT, Fri & Sat £300+VAT). Green Room evening hire runs Sun–Wed 5pm–11.30pm (£120+VAT).",
  },
  {
    title: "No sound checks before 5pm on weekdays",
    body: "We have offices above the main room, so from Monday to Friday sound checks start at 5pm.",
  },
  {
    title: "Bar until 11pm",
    body: "We run under a theatre licence: the bar closes at 11pm and the room is cleared half an hour later.",
  },
  {
    title: "Engineer not included",
    body: "Room hire does not include a sound engineer. Recommended freelance engineers permitted to use the system are currently £200+VAT per event.",
  },
  {
    title: "Your tickets, or ours",
    body: "Sell through our Ticketsolve box office (12.5% service charge) or bring your own ticketing provider. Music events may be liable to PRS fees (currently 4% of box office).",
  },
  {
    title: "No wedding receptions",
    body: "We no longer hire either room for wedding receptions.",
  },
];

export const BXB_NIGHTS = [
  { title: "Live music", body: "Touring bands, folk and trad, blues, local headliners and festival shows." },
  { title: "Comedy", body: "Stand-up nights, tour previews and Saturday afternoon comedy." },
  { title: "Theatre & cabaret", body: "Plays, musical theatre cabaret, circus and live art." },
  { title: "Festivals", body: "Shows for Belfast's festivals, from the arts to the blues." },
  { title: "Club nights", body: "DJs, open decks and Black Moon, our disabled-led club night." },
  { title: "Talks & film", body: "Literature, screenings, walking tours, launches and fundraisers." },
];
