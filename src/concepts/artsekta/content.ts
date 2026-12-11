/*
 * ArtsEkta, Belfast. Typed facts for the concept front door.
 *
 * Sourcing (search-index extracts of artsekta.org.uk and belfastmela.org.uk,
 * 11 December 2026; the organisation's own pages could not be opened live):
 * - Charity NIC102412, company NI060389, founded 2006 by Dr Nisha Tandon OBE,
 *   "Ekta" as unity: /about-us/. Charity number and address cross-checked on
 *   the Charity Commission NI listing (via opencharities.uk) and Companies House.
 * - Phone 028 9023 1381 and admin@artsekta.org.uk: printed on the own-site
 *   Book Us pages and on the charity register listing.
 * - Every programme below comes from a /book-us/<page>/ extract. Facilitator
 *   head-counts ("over twenty" on Arts Workshops, "over 40" on Book Us)
 *   disagree, so no number is printed. Piñata is "Mexican" on one page and
 *   "Columbian" on another, so no nationality is printed.
 * - Olive Tree House spaces and access come from the venue page and the May
 *   2025 hire book. Room capacities are left off (one dated source).
 * - Belfast Mela 2026 (22–30 August) is past and is written in the past tense.
 *   The 2027 window (21–29 August) is the festival's own line in its 2026
 *   programme PDF; no other source confirms it yet.
 * No prices, fees, minimum group sizes or availability are published, so the
 * booking builder never shows any.
 */

export const EKT_CONTACT = {
  businessName: "ArtsEkta",
  venue: "Olive Tree House",
  street: "23 Fountain Street",
  city: "Belfast",
  postcode: "BT1 5EA",
  address: "Olive Tree House, 23 Fountain Street, Belfast BT1 5EA",
  phone: "028 9023 1381",
  phoneHref: "tel:+442890231381",
  email: "admin@artsekta.org.uk",
  emailHref: "mailto:admin@artsekta.org.uk",
  charityNumber: "NIC102412",
  companyNumber: "NI060389",
  melaSite: "belfastmela.org.uk",
  melaHref: "https://belfastmela.org.uk/",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Olive+Tree+House+23+Fountain+Street+Belfast+BT1+5EA",
};

export type EktFormat = "workshop" | "performance" | "experience";

export interface EktProgramme {
  id: string;
  name: string;
  /** Short line under the name on the card. */
  tag: string;
  blurb: string;
  /** Formats this programme is offered in, from its own Book Us page. */
  formats: EktFormat[];
  /** Pattern band used as the card's swatch (keys of EKT_BANDS). */
  band: EktBandId;
  /** Who it is made for, when the page says so. */
  madeFor?: string;
  /** Optional sub-choices the visitor can tick in the builder. */
  options?: { label: string; items: string[] };
}

export type EktBandId = "kolam" | "chevron" | "rosette" | "lattice" | "scallop" | "stars";

export const EKT_BANDS: Record<EktBandId, string> = {
  kolam: "/media/concepts/artsekta/band-kolam.svg",
  chevron: "/media/concepts/artsekta/band-chevron.svg",
  rosette: "/media/concepts/artsekta/band-rosette.svg",
  lattice: "/media/concepts/artsekta/band-lattice.svg",
  scallop: "/media/concepts/artsekta/band-scallop.svg",
  stars: "/media/concepts/artsekta/band-stars.svg",
};

/** Hero order, top to bottom. */
export const EKT_HERO_BANDS: EktBandId[] = ["stars", "chevron", "kolam", "rosette", "scallop", "lattice"];

export const EKT_ARTFORMS: string[] = [
  "Henna painting",
  "Chinese calligraphy",
  "Piñata making",
  "Polish paper cutting",
  "African drumming",
  "Rangoli",
  "Warli art",
  "Japanese origami",
  "Storytelling",
];

export const EKT_PROGRAMMES: EktProgramme[] = [
  {
    id: "one-world-day",
    name: "One World Day",
    tag: "Our schools programme",
    blurb:
      "Our very first project. Entry-level workshops in cultural awareness through the arts, for schools across Northern Ireland, led by artists and cultural facilitators from many countries. Sessions have included rangoli painting, origami, paper art, and African and Irish drumming.",
    formats: ["workshop"],
    band: "kolam",
    madeFor: "Schools",
  },
  {
    id: "arts-workshops",
    name: "Arts workshops",
    tag: "Built around your theme",
    blurb:
      "Bespoke workshops in music, dance, storytelling and the visual arts, designed around a theme or the learning you want from the day. Choose the folk arts you would like and we will match the facilitators.",
    formats: ["workshop"],
    band: "rosette",
    options: { label: "Which folk arts interest you?", items: EKT_ARTFORMS },
  },
  {
    id: "sada",
    name: "South Asian Dance Academy",
    tag: "Bollywood and classical dance",
    blurb:
      "Bollywood and classical performances and workshops across the island of Ireland, with several styles and packages. Book the Academy for an event or a workshop, or commission a piece made for your occasion.",
    formats: ["performance", "workshop"],
    band: "scallop",
    options: { label: "Which style?", items: ["Bollywood", "Classical", "Not sure yet"] },
  },
  {
    id: "flying-dragon",
    name: "Flying Dragon",
    tag: "Lion and dragon dance",
    blurb:
      "Playful lions and ferocious dragons, danced by martial artists with acrobatic feats to drums, gongs and cymbals. A traditional Chinese performance for big occasions, with workshops for events too.",
    formats: ["performance", "workshop"],
    band: "chevron",
  },
  {
    id: "world-music",
    name: "World Music and Dance",
    tag: "Musicians and dancers",
    blurb:
      "Musicians and dancers for your stage, drawn from our network across Northern Ireland and beyond: Indian dhol drummers, Chinese fan dancers, Irish trad music and dance, and many more.",
    formats: ["performance"],
    band: "stars",
  },
  {
    id: "little-bollywood",
    name: "Little Bollywood",
    tag: "Early years, with parents",
    blurb:
      "For our youngest dancers and their parents. Bollywood dancers and early years facilitators, a live DJ, props and costumes, and sensory decor and lights, in a specially decorated marquee.",
    formats: ["experience"],
    band: "scallop",
    madeFor: "Young children with their parents",
  },
  {
    id: "culture-land",
    name: "Culture Land",
    tag: "A journey across the globe",
    blurb:
      "An interactive arts and sensory journey for young audiences. Every child is handed a passport and a suitcase, then travels hut to hut through craft, sound, dance, stories and art.",
    formats: ["experience"],
    band: "lattice",
    madeFor: "Young audiences",
  },
  {
    id: "mini-mela",
    name: "Mini Mela",
    tag: "The Mela, at your event",
    blurb:
      "We re-create the Mela for your event and fit it into your day. Pick from a line-up of local world music and dance, global street theatre, a world food market, a bazaar, a wellbeing area and arts workshops.",
    formats: ["experience"],
    band: "stars",
    options: {
      label: "What would you like in it?",
      items: [
        "World music and dance line-up",
        "Global street theatre",
        "World food market",
        "Bazaar",
        "Wellbeing area",
        "Arts workshops",
      ],
    },
  },
  {
    id: "wellbeing",
    name: "World of Wellbeing",
    tag: "Calm, from many traditions",
    blurb:
      "Guided workshops and wellness experiences inspired by different cultures and traditions: yoga and meditation, sound healing, Qi-Gong and Reiki.",
    formats: ["workshop"],
    band: "kolam",
    options: {
      label: "Which sessions?",
      items: ["Yoga and meditation", "Sound healing", "Qi-Gong", "Reiki"],
    },
  },
];

export const EKT_FORMAT_LABELS: Record<EktFormat, string> = {
  workshop: "Workshop",
  performance: "Performance",
  experience: "Experience",
};

/** From the Seasonal Events page, in calendar order. */
export const EKT_OCCASIONS: string[] = [
  "Chinese New Year",
  "Holi",
  "St Patrick's Day",
  "Easter",
  "Eid al-Fitr",
  "The Twelfth",
  "Halloween",
  "Diwali",
  "Christmas",
  "New Year's Eve",
];

export const EKT_SETTINGS: string[] = [
  "Primary school",
  "Post-primary school",
  "Nursery or early years setting",
  "Youth group",
  "Community group",
  "Workplace or organisation",
  "Festival or public event",
  "Private celebration",
  "Something else",
];

export const EKT_AGES: string[] = [
  "Under 5, with parents",
  "Primary age (4 to 11)",
  "Secondary age (11 to 18)",
  "Adults",
  "All ages and families",
];

export const EKT_SPACES: string[] = [
  "School hall or gym",
  "Classroom",
  "Large room or function space",
  "Stage",
  "Outdoors",
  "Not sure yet",
];

export const EKT_ACCESS: string[] = [
  "Wheelchair users in the group",
  "Step-free route needed",
  "A quieter, sensory-friendly session",
  "Additional learning needs",
  "Sign language interpretation",
  "Other languages spoken in the group",
];

export interface EktSpace {
  name: string;
  floor: string;
  note: string;
}

export const EKT_HOUSE_SPACES: EktSpace[] = [
  { name: "Event Space", floor: "Ground floor", note: "Staging, sound, lighting and projection" },
  { name: "Gallery", floor: "Ground floor", note: "Beside the Event Space, with hanging wall" },
  { name: "Creative Studio", floor: "Upstairs", note: "Set up for workshops, materials provided" },
  { name: "Board Room", floor: "Upstairs", note: "Screen and fast wifi" },
  { name: "Dance Studio", floor: "Upstairs", note: "Home of the South Asian Dance Academy" },
  { name: "Actors Studio", floor: "Upstairs", note: "Rehearsals, sound and projector" },
  { name: "Wellbeing Studio", floor: "Upstairs", note: "A calm room for yoga and meditation" },
];

export interface EktMelaMoment {
  when: string;
  title: string;
  body: string;
}

export const EKT_MELA_2026: EktMelaMoment[] = [
  {
    when: "Saturday 22 August",
    title: "Mela Carnival",
    body: "The festival opened with the free Mela Carnival through the city centre.",
  },
  {
    when: "Sunday 23 August",
    title: "Earth Child",
    body: "Our twentieth-year celebration, a free evening spectacle with aerial performers at the Titanic Slipways.",
  },
  {
    when: "Sunday 30 August",
    title: "Mela Day",
    body: "The festival closed with Mela Day in Botanic Gardens.",
  },
];

export const EKT_MELA_NEXT = {
  window: "21 to 29 August 2027",
};
