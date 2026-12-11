/* Belfast TradFest / Belfast Summer School of Traditional Music (Belfast).
 *
 * Search-index verified, 11 December 2026 (the organisation's own sites,
 * belfasttradfest.com and belfasttraditionalmusic.com, could not be live-read
 * from the build container). Class names, levels, ages and 2026 timetable
 * slots come from the indexed "Summer School 2026" masterclass page and FAQ.
 *
 * Rulings (see the wave shortlist for the full record):
 * - 2027 festival/summer-school dates: the private register reads 25 July to
 *   1 August 2027 from the homepage, but the search index only shows
 *   "August 2027". Sources disagree, so no 2027 day range is printed.
 * - Fees: indexed pages give £65 to £159 (rising to £199), a flat £99 and
 *   £150 per class for different years. None is confirmed for 2027, so no
 *   fee is printed; the finder ends in an enquiry instead.
 * - Telephone 028 9031 4981 and 173 University Street appear only on a
 *   third-party charity mirror, not on the organisation's own pages: left off.
 * - Tutors for 2027 are not announced; 2026 tutors are not listed as current.
 */

export const BTF_CONTACT = {
  businessName: "Belfast TradFest",
  legalName: "Belfast Summer School of Traditional Music",
  charityNumber: "NIC104823",
  email: "info@belfasttradfest.com",
  emailHref: "mailto:info@belfasttradfest.com",
  campus: "Ulster University, Belfast campus",
  campusAddress: "McCracken Building, 2–24 York Street, Belfast BT15 1AP",
} as const;

export type BtfLevel = "beginner" | "all" | "developing";
export type BtfSession = "morning" | "afternoon" | null;

export interface BtfClass {
  id: string;
  name: string;
  /** Instrument / discipline ids this class answers. */
  plays: string[];
  level: BtfLevel;
  /** Minimum age where the class page states one. */
  minAge: number | null;
  /** Children's classes only. */
  maxAge?: number;
  /** Slot it held on the 2026 timetable, where the index shows it. */
  session: BtfSession;
  /** Level not stated on the class page. */
  levelAsk?: boolean;
  blurb: string;
}

export interface BtfPlay {
  id: string;
  label: string;
}

export const BTF_PLAYS: BtfPlay[] = [
  { id: "whistle", label: "Tin whistle" },
  { id: "flute", label: "Flute" },
  { id: "fiddle", label: "Fiddle" },
  { id: "banjo", label: "Banjo" },
  { id: "harp", label: "Harp" },
  { id: "concertina", label: "Concertina" },
  { id: "accordion", label: "Button accordion" },
  { id: "pipes", label: "Uilleann pipes" },
  { id: "bodhran", label: "Bodhrán" },
  { id: "song", label: "Singing" },
  { id: "dance", label: "Dancing" },
  { id: "mixed", label: "Another instrument" },
];

export const BTF_CLASSES: BtfClass[] = [
  {
    id: "whistle-sing",
    name: "Whistle & Sing",
    plays: ["whistle", "song"],
    level: "beginner",
    minAge: 5,
    session: "morning",
    blurb: "Whistle and song together, for beginners aged five and up.",
  },
  {
    id: "whistle-beginners",
    name: "Beginners Tin Whistle",
    plays: ["whistle"],
    level: "beginner",
    minAge: null,
    session: "morning",
    blurb: "The whistle from the first notes, taught by ear.",
  },
  {
    id: "whistle",
    name: "Tin Whistle",
    plays: ["whistle"],
    level: "developing",
    minAge: null,
    session: "morning",
    blurb: "Tunes and style for whistle players with the basics in hand.",
  },
  {
    id: "flute",
    name: "Flute",
    plays: ["flute"],
    level: "developing",
    minAge: null,
    session: "morning",
    blurb: "Tunes and style for intermediate and advanced flute players.",
  },
  {
    id: "fiddle",
    name: "Fiddle",
    plays: ["fiddle"],
    level: "developing",
    minAge: null,
    session: "morning",
    blurb: "Tunes and style for intermediate and advanced fiddlers.",
  },
  {
    id: "banjo",
    name: "Banjo",
    plays: ["banjo"],
    level: "developing",
    minAge: null,
    session: "afternoon",
    blurb: "Tunes and style for intermediate and advanced banjo players.",
  },
  {
    id: "harp",
    name: "Harp",
    plays: ["harp"],
    level: "developing",
    minAge: null,
    session: "morning",
    blurb: "Tunes and style for intermediate and advanced harpers.",
  },
  {
    id: "concertina",
    name: "Concertina",
    plays: ["concertina"],
    level: "developing",
    minAge: null,
    session: "morning",
    blurb: "Tunes and style on the concertina for intermediate and advanced players.",
  },
  {
    id: "accordion",
    name: "Button Accordion",
    plays: ["accordion"],
    level: "developing",
    minAge: null,
    session: "morning",
    blurb: "Tunes and style on the button box for intermediate and advanced players.",
  },
  {
    id: "pipes",
    name: "Uilleann Pipes",
    plays: ["pipes"],
    level: "developing",
    minAge: null,
    session: "morning",
    blurb: "Tunes and style for intermediate and advanced pipers.",
  },
  {
    id: "bodhran-beginners",
    name: "Bodhrán for Beginners",
    plays: ["bodhran"],
    level: "beginner",
    minAge: null,
    session: "afternoon",
    blurb: "The bodhrán from the first beat, for complete beginners.",
  },
  {
    id: "bodhran",
    name: "Bodhrán",
    plays: ["bodhran"],
    level: "developing",
    minAge: null,
    session: null,
    blurb: "For intermediate and advanced bodhrán players.",
  },
  {
    id: "singing",
    name: "Traditional Singing",
    plays: ["song"],
    level: "all",
    minAge: null,
    session: "morning",
    blurb: "Songs from the tradition, learned by ear. Open to every level.",
  },
  {
    id: "amhranaiocht",
    name: "Amhránaíocht",
    plays: ["song"],
    level: "all",
    minAge: null,
    session: "morning",
    blurb: "Singing in Irish, open to every level.",
  },
  {
    id: "sean-nos",
    name: "Sean-nós Dancing",
    plays: ["dance"],
    level: "all",
    minAge: null,
    session: "morning",
    blurb: "Sean-nós steps, open to every level.",
  },
  {
    id: "set-dancing",
    name: "Set Dancing",
    plays: ["dance"],
    level: "all",
    minAge: null,
    session: "morning",
    blurb: "Set dancing, open to every level.",
  },
  {
    id: "sean-nos-kids",
    name: "Sean-nós Dance for Kids",
    plays: ["dance"],
    level: "all",
    minAge: 5,
    maxAge: 17,
    session: "afternoon",
    blurb: "Sean-nós steps for children aged five and up.",
  },
  {
    id: "mixed",
    name: "Mixed Instruments",
    plays: ["mixed"],
    level: "all",
    levelAsk: true,
    minAge: 18,
    session: null,
    blurb: "A class for adult players across instruments.",
  },
];

export interface BtfOption {
  id: string;
  label: string;
  hint?: string;
}

export const BTF_EXPERIENCE: BtfOption[] = [
  { id: "new", label: "Just starting", hint: "New to the instrument, song or dance" },
  { id: "some", label: "Under two years", hint: "Playing a while, still building" },
  { id: "two", label: "Two years or more", hint: "Ready for intermediate and advanced" },
];

export const BTF_AGES: BtfOption[] = [
  { id: "u5", label: "Under 5" },
  { id: "5-6", label: "5 or 6" },
  { id: "7-17", label: "7 to 17" },
  { id: "18", label: "18 and over" },
];

/* Representative age for each band, used for min/max checks. */
export const BTF_AGE_RANGE: Record<string, [number, number]> = {
  u5: [0, 4],
  "5-6": [5, 6],
  "7-17": [7, 17],
  "18": [18, 120],
};

export const BTF_LEVEL_LABEL: Record<BtfLevel, string> = {
  beginner: "Beginners",
  all: "All levels",
  developing: "Intermediate to advanced",
};

export const BTF_ASKS: BtfOption[] = [
  { id: "dates", label: "Tell me when 2027 registration opens" },
  { id: "bursary", label: "Ask about a bursary" },
  { id: "family", label: "Ask about family places" },
  { id: "stay", label: "Ask about accommodation" },
];

export const BTF_TOPICS = [
  "Summer School classes",
  "Bursaries and fees",
  "Changing class or instrument",
  "The festival",
  "Something else",
] as const;
