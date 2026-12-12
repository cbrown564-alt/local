/* Belfast TradFest / Belfast Summer School of Traditional Music (Belfast).
 *
 * Live-read verified on 12 December 2026 directly against belfasttradfest.com
 * (/, /masterclass, /faqs, /who-we-are, /bursary-sponsorship, /group-bookings,
 * /accommodation; belfasttraditionalmusic.com 301-redirects here) and postcode
 * BT15 1AP confirmed via api.postcodes.io (54.604829, -5.929645, Belfast).
 *
 * Live-verified 2027 updates:
 * - 9th edition festival dates: Sun 25 July – Sun 1 August 2027.
 * - Summer School 2027: Mon 26 – Fri 30 July 2027 at Ulster University Belfast
 *   campus (McCracken Building registration Mon 9am morning / 1pm afternoon).
 * - 2027 Masterclass fees live on /masterclass: Early Bird £99 (until 5 Jan
 *   2027, 5pm GMT), Standard £169 (until 30 April), Late Rate £199 (from 1 May).
 * - Bursary sponsorship: £150 (1 student) to £2,000 (15 students).
 * - Scale on /who-we-are: over 50,000 attendees annually, 1,100+ Summer School
 *   participants, 100+ annual bursaries; produces St. Patrick's Music Festival
 *   for Belfast City Council.
 * - 2027 masterclass list updated to include live morning & afternoon options.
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

export const BTF_2027 = {
  edition: "9th edition",
  festivalDates: "25 July – 1 August 2027",
  schoolDates: "Monday 26 – Friday 30 July 2027",
  earlyBird: "£99 until 5 January 2027 (5pm GMT)",
  standardFee: "£169 until 30 April",
  lateFee: "£199 from 1 May",
  bursarySponsor: "From £150 per student",
  attendees: "50,000+",
  participants: "1,100+",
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
  { id: "pipes", label: "Pipes (Uilleann / Highland / Smallpipes)" },
  { id: "bodhran", label: "Bodhrán & Snare" },
  { id: "accompaniment", label: "Guitar, Piano & Mandolin" },
  { id: "song", label: "Singing" },
  { id: "dance", label: "Dancing" },
  { id: "mixed", label: "Ensemble, Strings & Other" },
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
    id: "pipes-beginners",
    name: "Beginners Bagpipes",
    plays: ["pipes"],
    level: "beginner",
    minAge: null,
    session: "morning",
    blurb: "Highland bagpipes for beginners, no experience necessary.",
  },
  {
    id: "pipes",
    name: "Uilleann Pipes",
    plays: ["pipes"],
    level: "developing",
    minAge: null,
    session: "morning",
    blurb: "Tunes and style for intermediate and advanced uilleann pipers.",
  },
  {
    id: "highland-pipes",
    name: "Highland Bagpipes & Smallpipes",
    plays: ["pipes"],
    level: "developing",
    minAge: null,
    session: "morning",
    blurb: "Separate morning classes for Highland bagpipes and smallpipes (2+ years' experience).",
  },
  {
    id: "bodhran-beginners",
    name: "Beginners Bodhrán",
    plays: ["bodhran"],
    level: "beginner",
    minAge: null,
    session: "morning",
    blurb: "Morning and afternoon beginner classes; bodhráns provided if needed.",
  },
  {
    id: "bodhran",
    name: "Bodhrán & Snare Drum",
    plays: ["bodhran"],
    level: "developing",
    minAge: null,
    session: "morning",
    blurb: "Intermediate and advanced classes in bodhrán and pipe-band snare drum.",
  },
  {
    id: "accompaniment-guitar",
    name: "Guitar & Mandolin / Bouzouki",
    plays: ["accompaniment"],
    level: "developing",
    minAge: null,
    session: "morning",
    blurb: "Guitar accompaniment (morning and afternoon) plus morning Mandolin / Bouzouki.",
  },
  {
    id: "piano",
    name: "Piano Accompaniment",
    plays: ["accompaniment"],
    level: "developing",
    minAge: null,
    session: "morning",
    blurb: "Morning and afternoon sessions for pianists with 2+ years' playing (no prior trad experience required; bring your own keyboard).",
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
    name: "Mixed Instruments (18+)",
    plays: ["mixed"],
    level: "developing",
    minAge: 18,
    session: "morning",
    blurb: "Adults-only morning class for intermediate and advanced players across instruments.",
  },
  {
    id: "strings-composing",
    name: "Cello & Viola in Trad / Composing",
    plays: ["mixed"],
    level: "developing",
    minAge: null,
    session: "morning",
    blurb: "Morning masterclasses for bowed strings in traditional music and Composing in the Tradition.",
  },
  {
    id: "ensemble",
    name: "Traditional Music Ensemble (12+)",
    plays: ["mixed"],
    level: "developing",
    minAge: 12,
    session: "afternoon",
    blurb: "Afternoon ensemble playing for intermediate and advanced musicians aged 12 and over.",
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
  { id: "dates", label: "Book or ask about 2027 Early Bird (£99 until 5 Jan)" },
  { id: "bursary", label: "Ask about a bursary place" },
  { id: "family", label: "Ask about group or family bookings" },
  { id: "stay", label: "Hear when 2027 campus accommodation opens" },
];

export const BTF_TOPICS = [
  "Summer School classes",
  "Bursaries and fees",
  "Changing class or instrument",
  "The festival",
  "Something else",
] as const;
