/*
 * Cathedral Quarter Arts Festival (CQAF), Belfast — Wave 15 concept.
 *
 * Every fact here is search-index verified (11 December 2026) against the
 * festival's own domain (cqaf.com: about, history, info, festival venues and
 * the CQAF 2026 strand pages), cross-checked with the Charity Commission NI /
 * OpenCharities record 102275, Belfast City Council's event listing and Discover
 * NI. The festival's site could not be read live from this container.
 *
 * Rulings (full detail in the coordinator report):
 * - Venue notes describe the 2026 festival (29 April – 10 May 2026) in the past
 *   tense. Nothing from 2026 is offered as upcoming.
 * - CQAF 2027 dates are not published: none are given. The index shows an
 *   "OTL 2027" homepage with January listings, but individual 2027 events were
 *   not cross-confirmed, so no 2027 event, date or price is listed.
 * - Golden Thread Gallery and Ulster Sports Club appear in 2026 listings, but
 *   their current street locations were not confirmed (Golden Thread has
 *   announced a move), so they sit in the "further afield" list with no address.
 * - Typhoid Mary is listed at two different venues across pages: left off.
 * - Prices and Ticketsolve booking links are left to the live box office.
 * - The own site gives sean@cqaf.com for general enquiries; info@cqaf.com is only
 *   on a third-party listing, so the note goes to sean@cqaf.com.
 */

export const CQF_CONTACT = {
  businessName: "Cathedral Quarter Arts Festival",
  shortName: "CQAF",
  addressLines: ["Unit 8, Northern Whig House", "3 Bridge Street", "Belfast BT1 1LU"],
  phone: "028 9023 2403",
  phoneHref: "tel:+442890232403",
  email: "sean@cqaf.com",
  emailHref: "mailto:sean@cqaf.com",
  charity: "NIC102275",
  company: "NI039697",
  boxOfficePhone: "028 9024 6609",
  boxOfficeHref: "tel:+442890246609",
} as const;

export type CqfStrandId = "music" | "theatre" | "comedy" | "words" | "sound-vision" | "visual-arts";

export interface CqfStrand {
  id: CqfStrandId;
  label: string;
  line: string;
}

/** The six strands the 2026 programme was published under on cqaf.com. */
export const CQF_STRANDS: CqfStrand[] = [
  {
    id: "music",
    label: "Music",
    line: "From the opening concert at the Empire Music Hall to St Anne’s Cathedral, the Black Box and the Deer’s Head.",
  },
  {
    id: "theatre",
    label: "Theatre",
    line: "Plays upstairs at the MAC, in the back rooms of the quarter and further afield.",
  },
  {
    id: "comedy",
    label: "Comedy",
    line: "Stand-up nights in the Black Box on Hill Street.",
  },
  {
    id: "words",
    label: "Words",
    line: "Conversations, readings and talks with writers, poets and thinkers.",
  },
  {
    id: "sound-vision",
    label: "Sound & Vision",
    line: "Film nights with Belfast’s cinema clubs, live commentary and audio-visual shows.",
  },
  {
    id: "visual-arts",
    label: "Visual Arts",
    line: "Exhibitions with galleries across the quarter, many running on after the festival.",
  },
];

export interface CqfStop {
  id: string;
  n: number;
  name: string;
  street: string;
  strands: CqfStrandId[];
  /** What we programmed here at CQAF 2026 (past tense). */
  in2026: string;
  /** Position on the 1000 × 700 schematic, as percentages. */
  x: number;
  y: number;
}

export const CQF_OFFICE = {
  name: "Festival office",
  street: "Northern Whig House, Bridge Street",
  x: 53,
  y: 85,
};

/** Venues inside the quarter, numbered roughly north to south. */
export const CQF_STOPS: CqfStop[] = [
  {
    id: "ulster-university",
    n: 1,
    name: "Ulster University, Belfast campus",
    street: "York Street",
    strands: ["visual-arts", "words"],
    in2026:
      "Hannah Casey-Brogan’s Iarmhaireacht hung in the university’s Art Gallery, and Philip Hoare talked about William Blake in Lecture Theatre 2.",
    x: 62,
    y: 24,
  },
  {
    id: "sunflower",
    n: 2,
    name: "The Sunflower",
    street: "Union Street",
    strands: ["music", "sound-vision"],
    in2026:
      "Music nights, and our closing-night screening of A Mighty Wind in tribute to Catherine O’Hara.",
    x: 25,
    y: 35.5,
  },
  {
    id: "st-annes",
    n: 3,
    name: "St Anne’s Cathedral",
    street: "Donegall Street",
    strands: ["music"],
    in2026: "Kate Rusby played to a sold-out cathedral on Saturday 2 May.",
    x: 45,
    y: 55,
  },
  {
    id: "mac",
    n: 4,
    name: "The MAC",
    street: "St Anne’s Square",
    strands: ["music", "theatre", "visual-arts"],
    in2026:
      "Laraaji in concert, a one-man Hamlet upstairs, and Kwok Tsui’s Many Moons Ago in the galleries.",
    x: 59,
    y: 53,
  },
  {
    id: "john-hewitt",
    n: 5,
    name: "The John Hewitt",
    street: "Donegall Street",
    strands: ["visual-arts"],
    in2026: "Transience: The Pedro Donald Collection, shared with the Black Box Green Room.",
    x: 37.5,
    y: 61,
  },
  {
    id: "exchange-place",
    n: 6,
    name: "Beanbag Cinema & Exchange Place",
    street: "5 Exchange Place",
    strands: ["sound-vision", "visual-arts"],
    in2026:
      "A sold-out Great Silence with the Lonesome Dove Cinema Club, and a Bbeyond performance commission by Elaine McGinn in the lane.",
    x: 57.5,
    y: 66.5,
  },
  {
    id: "belfast-exposed",
    n: 7,
    name: "Belfast Exposed",
    street: "Donegall Street",
    strands: ["visual-arts"],
    in2026:
      "BIEN (British? Irish? Either? Neither?), three linked exhibitions on identity in Northern Ireland.",
    x: 46,
    y: 68.5,
  },
  {
    id: "black-box",
    n: 8,
    name: "The Black Box",
    street: "Hill Street",
    strands: ["music", "comedy", "visual-arts"],
    in2026:
      "Stand-up from Rob Newman and Tiff Stevenson, gigs, and Transience in the Green Room. In January it hosted Out to Lunch with the Ulster Orchestra.",
    x: 66.5,
    y: 71,
  },
  {
    id: "oh-yeah",
    n: 9,
    name: "Oh Yeah Centre",
    street: "Gordon Street",
    strands: ["music"],
    in2026: "Gigs in Belfast’s music hub, on our 2026 music listings.",
    x: 69,
    y: 57,
  },
  {
    id: "deers-head",
    n: 10,
    name: "The Deer’s Head",
    street: "Lower Garfield Street",
    strands: ["music", "theatre"],
    in2026: "Gigs, and Susannah Dickey’s Into the Wreck.",
    x: 21,
    y: 77.5,
  },
];

export interface CqfFurther {
  id: string;
  name: string;
  where?: string;
  strands: CqfStrandId[];
  in2026: string;
}

/** 2026 venues beyond the edge of the schematic. */
export const CQF_FURTHER: CqfFurther[] = [
  {
    id: "empire",
    name: "The Empire Music Hall",
    strands: ["music"],
    in2026: "Our opening concert with Robert Finley, and The Unthanks the next night.",
  },
  {
    id: "assembly",
    name: "Assembly Buildings Conference Centre",
    where: "Fisherwick Place",
    strands: ["words"],
    in2026: "Louis Theroux in conversation.",
  },
  {
    id: "mandela",
    name: "Mandela Hall",
    strands: ["music", "sound-vision"],
    in2026: "Max Cooper’s 3D/AV live show, and Death in Vegas.",
  },
  {
    id: "carlisle",
    name: "Carlisle Memorial Church",
    where: "North Belfast",
    strands: ["music", "words"],
    in2026:
      "Beth Orton and Landless, and a celebration of Derek Mahon with Stephen Rea, Katy Mahon and Stephen Sexton, with the Seamus Heaney Centre.",
  },
  {
    id: "crescent",
    name: "The Crescent Arts Centre",
    strands: ["words"],
    in2026: "Henry Normal and Jan Brierton.",
  },
  {
    id: "ulster-sports-club",
    name: "Ulster Sports Club",
    strands: ["sound-vision", "music"],
    in2026: "Battlefield Earth with live commentary, and the Irish premiere of Dance Freak with Normal Cinema Club.",
  },
  {
    id: "golden-thread",
    name: "Golden Thread Gallery",
    strands: ["visual-arts"],
    in2026: "Frédéric Huska’s Traces of A Traumatic Future and Sharon Kelly’s Disposal of Fullness.",
  },
  {
    id: "duncairn",
    name: "The Duncairn",
    where: "North Belfast",
    strands: ["music"],
    in2026: "Concerts on our 2026 music listings.",
  },
];

export const CQF_TOPICS = [
  "Access at a venue",
  "Tickets and booking",
  "Festival news and the mailing list",
  "Artists and companies",
  "Supporting the festival",
  "Something else",
] as const;

export const CQF_HISTORY = [
  {
    year: "1999",
    title: "An idea for the quarter",
    body: "The festival company was set up in the autumn of 1999, with seed funding from the Laganside Corporation, the Arts Council of Northern Ireland and Belfast City Council.",
  },
  {
    year: "2000",
    title: "The first festival",
    body: "A modest first edition in May 2000: about 45 events over seven days.",
  },
  {
    year: "Then",
    title: "Every year since",
    body: "We became an annual festival, and a limited company with charitable status.",
  },
  {
    year: "Now",
    title: "Two festivals a year",
    body: "Eleven days each April and May, regularly over 150 shows in some 30 venues, and Out to Lunch through January.",
  },
];
