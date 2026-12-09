/* Verified facts for Montalto Estate (Spa Road, Ballynahinch, County Down BT24 8PT).
   Every route, trail distance, opening hour, ticket price, supplier, and contact detail
   below is grounded in montaltoestate.com. */

import type { GlyphName } from "./glyphs";

export const BASE_ROUTE = "/for/montalto-estate-front-door";
export const MEDIA_BASE = "/media/concepts/montalto-estate-front-door";

export const ESTATE_CONTACT = {
  phone: "028 9756 6100",
  phoneHref: "tel:+442897566100",
  email: "info@montaltoestate.com",
  shopEmail: "shop@montaltoestate.com",
  ticketsEmail: "tickets@montaltoestate.com",
  address: "Spa Road, Ballynahinch, County Down, BT24 8PT",
  ticketsHref: "https://montaltoestate.ticketsolve.com/ticketbooth/shows",
  carriageHref: "https://thecarriagerooms.com/",
  estateHref: "https://montaltoestate.com/",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Montalto+Estate+Spa+Road+Ballynahinch+BT24+8PT",
};

export interface NavPage {
  id: "home" | "trails" | "cafe" | "weddings" | "corporate" | "visit";
  label: string;
  href: string;
  accent: string;
  accentSoft: string;
  /* The area's emblem from the glyph library, shown wherever it is offered
     as a choice. */
  glyph: GlyphName;
  /* One line a first-time visitor can act on, shown wherever the five areas
     are offered as a choice rather than as a bare list of names. */
  fact: string;
}

export const NAV_PAGES: NavPage[] = [
  {
    id: "trails",
    label: "Trails & Gardens",
    href: `${BASE_ROUTE}/trails-and-gardens/`,
    accent: "#1E5638",
    accentSoft: "#E6EFE9",
    glyph: "trails",
    fact: "Five trails and three gardens. Adults £9.10.",
  },
  {
    id: "cafe",
    label: "The Café",
    href: `${BASE_ROUTE}/the-cafe/`,
    accent: "#964B22",
    accentSoft: "#F5EAE2",
    glyph: "cafe",
    fact: "Walk in daily. No entrance fee.",
  },
  {
    id: "weddings",
    label: "Weddings",
    href: `${BASE_ROUTE}/weddings/`,
    accent: "#7A2E3F",
    accentSoft: "#F4E6E9",
    glyph: "weddings",
    fact: "Exclusive use of the house and courtyard.",
  },
  {
    id: "corporate",
    label: "Private & Corporate",
    href: `${BASE_ROUTE}/private-and-corporate/`,
    accent: "#264966",
    accentSoft: "#E5EDF4",
    glyph: "corporate",
    fact: "Meetings, private stays and group days.",
  },
  {
    id: "visit",
    label: "Plan Your Visit",
    href: `${BASE_ROUTE}/plan-your-visit/`,
    accent: "#8E681E",
    accentSoft: "#F4EFE1",
    glyph: "visit",
    fact: "Opening times, prices, parking and access.",
  },
];

/* The one action that stays in the header on each page. A couple planning a
   wedding has no use for "Book tickets"; a walker has no use for "Arrange a
   viewing". */
export interface PageAction {
  label: string;
  /* Phone-width wording: the wordmark, this action and the menu button share
     one 390px row. */
  short: string;
  href: string;
  external: boolean;
}

export const PAGE_ACTIONS: Record<NavPage["id"], PageAction> = {
  home: { label: "Book tickets", short: "Book tickets", href: ESTATE_CONTACT.ticketsHref, external: true },
  trails: { label: "Book tickets", short: "Book tickets", href: ESTATE_CONTACT.ticketsHref, external: true },
  cafe: { label: "Book Afternoon Tea", short: "Book tea", href: ESTATE_CONTACT.ticketsHref, external: true },
  weddings: { label: "Arrange a viewing", short: "Book a viewing", href: `${BASE_ROUTE}/weddings/#wedding-enquiry`, external: false },
  corporate: { label: "Start an enquiry", short: "Enquire", href: `${BASE_ROUTE}/private-and-corporate/#corporate-enquiry`, external: false },
  visit: { label: "Book tickets", short: "Book tickets", href: ESTATE_CONTACT.ticketsHref, external: true },
};

export interface MapExperience {
  id: string;
  signpost: string;
  landmark: string;
  /* Short name printed beside the pin, and the side of the pin it sits on so
     the Carriage Rooms and Montalto House labels do not collide. */
  pin: string;
  pinSide: "left" | "right" | "top" | "bottom";
  glyph: GlyphName;
  accent: string;
  accentBg: string;
  x: number;
  y: number;
  /* Path on 1600x900 viewBox leading from the Spa Road Car Park (756, 756) */
  routePath: string;
  walkNote: string;
  headline: string;
  summary: string;
  essential: string;
  pageHref: string;
  pageLabel: string;
  actionLabel: string;
  actionHref: string;
  actionExternal: boolean;
  enquiryTopic?: string;
}

export const MAP_EXPERIENCES: MapExperience[] = [
  {
    id: "trails",
    signpost: "Trails & Gardens",
    landmark: "Lake Loop, Footbridge & Five Named Trails",
    pin: "Lake & trails",
    pinSide: "left",
    glyph: "trails",
    accent: "#1E5638",
    accentBg: "rgba(30, 86, 56, 0.14)",
    x: 432,
    y: 360,
    routePath: "M 756 756 L 732 690 C 660 688, 520 676, 442 624 C 314 538, 286 430, 432 360",
    walkNote: "5 trails from 0.9 km to 2.7 km · Dogs on leads welcome",
    headline: "Walk 400 acres of woodland trails and restored gardens",
    summary:
      "Cross the timber footbridge across the estate lake, wander the restored 1912 Lost Garden, and explore 245 alpine plant varieties across five marked routes.",
    essential: "Adult £9.10, Child £6.10. Pre-booking is not required; last admission is 1 hour before grounds close.",
    pageHref: `${BASE_ROUTE}/trails-and-gardens/`,
    pageLabel: "Explore Trails & Gardens",
    actionLabel: "Book day tickets",
    actionHref: ESTATE_CONTACT.ticketsHref,
    actionExternal: true,
  },
  {
    id: "gardens",
    signpost: "Walled & Lost Gardens",
    landmark: "Walled Garden, Alpine & Winter Gardens",
    pin: "Walled Garden",
    pinSide: "top",
    glyph: "gardens",
    accent: "#2D6B48",
    accentBg: "rgba(45, 107, 72, 0.14)",
    x: 758,
    y: 356,
    routePath: "M 756 756 L 732 690 C 788 648, 836 598, 836 534 C 836 476, 804 426, 758 356",
    walkNote: "5 mins from Car Park · Fully accessible Garden Walk (0.9 km)",
    headline: "Four seasons of planting inside the historic walls",
    summary:
      "From spring azaleas and rhododendrons on the fully accessible Garden Walk to nine collections of winter Hellebores and the restored 1912 glasshouse remains.",
    essential: "Included with Trails & Gardens admission or Annual Membership (£46 adult, £30 child).",
    pageHref: `${BASE_ROUTE}/trails-and-gardens/#gardens`,
    pageLabel: "View the gardens",
    actionLabel: "See ticket prices",
    actionHref: `${BASE_ROUTE}/plan-your-visit/#tickets`,
    actionExternal: false,
  },
  {
    id: "cafe",
    signpost: "The Café & Shop",
    landmark: "Courtyard Café, Deli & Local Makers Shop",
    pin: "Café & Shop",
    pinSide: "right",
    glyph: "cafe",
    accent: "#964B22",
    accentBg: "rgba(150, 75, 34, 0.14)",
    x: 1006,
    y: 594,
    routePath: "M 756 756 L 842 746 C 912 722, 976 664, 1006 594",
    walkNote: "2 mins flat path (37m from Shop) · No entrance fee",
    headline: "Walk-in County Down dining and bookable Afternoon Tea",
    summary:
      "Drop in seven days a week for breakfast, seasonal lunches, deli counter plates, and estate bakes featuring Springmount Farm, Ewing's Seafoods, and Draynes Farm.",
    essential: "No estate admission fee for The Café or Shop. Pre-book Friday and Saturday Afternoon Tea online (£35).",
    pageHref: `${BASE_ROUTE}/the-cafe/`,
    pageLabel: "Explore The Café",
    actionLabel: "Book Afternoon Tea",
    actionHref: ESTATE_CONTACT.ticketsHref,
    actionExternal: true,
  },
  {
    id: "weddings",
    signpost: "Weddings & Carriage Rooms",
    landmark: "The Carriage Rooms Courtyard & Parterre",
    pin: "Carriage Rooms",
    pinSide: "top",
    glyph: "weddings",
    accent: "#7A2E3F",
    accentBg: "rgba(122, 46, 63, 0.14)",
    x: 1034,
    y: 266,
    routePath: "M 756 756 L 876 768 C 1036 742, 1226 632, 1244 494 C 1252 432, 1188 378, 1034 266",
    walkNote: "Private estate drive · Exclusive-use celebrations",
    headline: "Exclusive-use weddings in The Carriage Rooms and House",
    summary:
      "Celebrate across restored stone courtyard rooms, private formal gardens, and Georgian Montalto House reserved solely for you and your wedding guests.",
    essential: "Private viewings and engagement packages arranged directly with our wedding specialists.",
    pageHref: `${BASE_ROUTE}/weddings/`,
    pageLabel: "Explore Weddings",
    actionLabel: "Visit The Carriage Rooms",
    actionHref: ESTATE_CONTACT.carriageHref,
    actionExternal: true,
    enquiryTopic: "Wedding at The Carriage Rooms",
  },
  {
    id: "corporate",
    signpost: "Montalto House & Corporate",
    landmark: "18th-Century Georgian Manor House",
    pin: "Montalto House",
    pinSide: "right",
    glyph: "corporate",
    accent: "#264966",
    accentBg: "rgba(38, 73, 102, 0.14)",
    x: 1208,
    y: 306,
    routePath: "M 756 756 L 876 768 C 1036 742, 1226 632, 1244 494 C 1254 418, 1236 356, 1208 306",
    walkNote: "Private drive · Conferences, private stays & Film/TV",
    headline: "Executive retreats, private dining and historic house tours",
    summary:
      "Host board meetings, private accommodation stays, group guided tours, or Luxury Afternoon Tea beneath original 1758 Robert West plastered ceilings.",
    essential: "Our events team responds to venue hire and group enquiries within 24 hours.",
    pageHref: `${BASE_ROUTE}/private-and-corporate/`,
    pageLabel: "Explore Private & Corporate",
    actionLabel: "Start an enquiry",
    actionHref: "#enquire",
    actionExternal: false,
    enquiryTopic: "Private & Corporate Events",
  },
  {
    id: "visit",
    signpost: "Visitor Centre & Seasonal",
    landmark: "Spa Road Entrance, Free Parking & Ticket Office",
    pin: "Visitor Centre",
    pinSide: "bottom",
    glyph: "visit",
    accent: "#8E681E",
    accentBg: "rgba(142, 104, 30, 0.14)",
    x: 794,
    y: 676,
    routePath: "M 756 756 L 794 676",
    walkNote: "5 accessible spaces (24m flat path) · Open 7 days",
    headline: "Opening times, accessibility, seasonal events and vouchers",
    summary:
      "Free on-site parking off Spa Road with lift access to The Shop, accessible toilets across the grounds, seasonal events, and both Trails and Café gift vouchers.",
    essential: "Autumn/Winter grounds open 9:30am to 4pm (last entry 3pm). Spring/Summer 9:30am to 5pm.",
    pageHref: `${BASE_ROUTE}/plan-your-visit/`,
    pageLabel: "Plan Your Visit",
    actionLabel: "Get directions",
    actionHref: ESTATE_CONTACT.mapsHref,
    actionExternal: true,
  },
];

export interface NamedTrail {
  id: string;
  name: string;
  glyph: GlyphName;
  distance: string;
  duration: string;
  minutes: number;
  accessLevel: "full" | "easy" | "part" | "partial";
  accessibility: string;
  category: "accessible" | "gardens" | "woodland";
  summary: string;
}

export const NAMED_TRAILS: NamedTrail[] = [
  {
    id: "garden-walk",
    name: "The Garden Walk",
    glyph: "azalea",
    distance: "0.9 km (0.56 miles)",
    duration: "20 to 25 mins",
    minutes: 25,
    accessLevel: "full",
    accessibility: "Fully accessible",
    category: "accessible",
    summary:
      "An easy, level circuit at its finest in spring when deciduous azaleas and colourful rhododendrons come into full bloom.",
  },
  {
    id: "lake-trail",
    name: "The Lake Trail",
    glyph: "lake",
    distance: "Lakeside loop",
    duration: "30 to 40 mins",
    minutes: 40,
    accessLevel: "easy",
    accessibility: "Widely accessible, easy gradient",
    category: "accessible",
    summary:
      "Follows the mirror-calm estate water with broad views back toward Montalto House, the woodland bank, and wildfowl.",
  },
  {
    id: "lost-garden",
    name: "The Lost Garden Trail",
    glyph: "glasshouse",
    distance: "1.9 km (1.19 miles)",
    duration: "40 to 45 mins",
    minutes: 45,
    accessLevel: "partial",
    accessibility: "Partial (steep incline on exit)",
    category: "gardens",
    summary:
      "Leads past the historic glasshouse remains, the replica original rose arbour, and the stream bridge to the restored 1912 garden.",
  },
  {
    id: "woodland-trail",
    name: "The Woodland Trail",
    glyph: "woodland",
    distance: "2.2 km (1.38 miles)",
    duration: "60 mins",
    minutes: 60,
    accessLevel: "part",
    accessibility: "Accessible to Natural Play Area",
    category: "woodland",
    summary:
      "Winds through mature native and naturalised birch, beech, Douglas fir, and sycamore trees, passing the Natural Play Area and accessible facilities.",
  },
  {
    id: "history-trail",
    name: "The History Trail",
    glyph: "parkland",
    distance: "2.7 km (1.69 miles)",
    duration: "60 mins",
    minutes: 60,
    accessLevel: "partial",
    accessibility: "Partial (steps and steep inclines)",
    category: "woodland",
    summary:
      "Our longest loop across the 400-acre estate, linking historic estate landmarks, rolling parkland, and elevated County Down views.",
  },
];

export interface NamedGarden {
  name: string;
  glyph: GlyphName;
  figure: "art-alpine-garden" | "art-winter-garden" | "art-walled-garden";
  plateLabel: string;
  alt: string;
  highlight: string;
  season: string;
  summary: string;
}

export const NAMED_GARDENS: NamedGarden[] = [
  {
    name: "The Alpine Garden",
    glyph: "alpine",
    figure: "art-alpine-garden",
    plateLabel: "Plate I · Alpine",
    alt: "Indicative ink-and-watercolour botanical study of blue spring gentians, blush saxifrage, and mossy Mourne granite",
    highlight: "245 varieties of alpine plants",
    season: "Best in spring and autumn",
    summary:
      "Planted over two years with local specialist alpine growers and recognised by the Alpine Garden Society (Ulster Group) for its remarkable scale.",
  },
  {
    name: "The Winter Garden",
    glyph: "hellebore",
    figure: "art-winter-garden",
    plateLabel: "Plate II · Winter",
    alt: "Indicative ink-and-watercolour botanical study of nodding cream and plum hellebores, crimson dogwood stems, and woodland ferns",
    highlight: "Nine collections of Christmas roses",
    season: "Best in winter",
    summary:
      "A rare Northern Ireland winter garden pairing vibrant dogwood and willow stems with ornamental birch, cherry bark, and flowering Hellebores.",
  },
  {
    name: "The Lost Garden",
    glyph: "fernpath",
    figure: "art-walled-garden",
    plateLabel: "Plate III · 1912 Garden",
    alt: "Indicative ink-and-watercolour study of the red-brick 1912 walled garden archway, Victorian glasshouse gable, and climbing white roses",
    highlight: "Restored to its 1912 layout",
    season: "Open year round",
    summary:
      "Once overgrown and forgotten, now unearthed with winding gravel paths, restored stonework, and interpretative signage along the walk.",
  },
];

/* Spring & Summer runs 6 April to 31 August inclusive; every other day is
   Autumn & Winter. Month and day only, so the same data serves any year. */
export const SUMMER_SEASON = { start: [4, 6], end: [8, 31] } as const;

/* Grounds hours in the form the "today" line needs: when the gates open, when
   they close, and the last admission an hour before. Minutes past midnight. */
export const GROUNDS_TODAY = {
  winter: { opens: "9:30am", closes: "4:00pm", lastEntry: "3:00pm", closesAt: 16 * 60 },
  summer: { opens: "9:30am", closes: "5:00pm", lastEntry: "4:00pm", closesAt: 17 * 60 },
} as const;

export const SEASONAL_HOURS = {
  winter: {
    label: "Autumn & Winter",
    dates: "1 September to 5 April",
    grounds: "Monday to Sunday, 9:30am to 4:00pm (last admission 3:00pm)",
    cafeBreakfast: "9:30am to 12:00pm",
    cafeLunch: "12:00pm to 3:00pm",
    cafeDeli: "9:30am to 3:30pm",
    cafeDrinks: "9:30am to 4:00pm",
    shop: "Monday to Sunday, 10:30am to 4:30pm (Christmas Shop 10:30am to 4:00pm)",
  },
  summer: {
    label: "Spring & Summer",
    dates: "6 April to 31 August",
    grounds: "Monday to Sunday, 9:30am to 5:00pm (last admission 4:00pm)",
    cafeBreakfast: "9:30am to 12:00pm",
    cafeLunch: "12:00pm to 3:00pm",
    cafeDeli: "9:30am to 4:00pm",
    cafeDrinks: "9:30am to 4:30pm",
    shop: "Monday to Sunday, 9:30am to 4:30pm",
  },
};

/* ---------------------------------------------------------------------------
   Who answers what.

   The estate publishes an inbox for each team, and each enquiry type belongs to one of
   them: weddings and anything held in The Carriage Rooms go to the weddings
   and events team (thecarriagerooms.com/contact), school and nursery visits to
   the ticket office (montaltoestate.com/plan-your-visit/groups), and house
   hire, groups, film and everything else to the estate office
   (montaltoestate.com/contact), with gift vouchers to the shop. Keys are the
   `value`s the enquiry forms send.
   --------------------------------------------------------------------------- */

export interface EnquiryTeam {
  /** How the form names the team, after "Goes to". */
  name: string;
  email: string;
}

export const ENQUIRY_TEAMS = {
  weddings: { name: "the weddings and events team at The Carriage Rooms", email: "info@thecarriagerooms.com" },
  estate: { name: "the Montalto Estate office", email: ESTATE_CONTACT.email },
  tickets: { name: "the Montalto ticket office", email: ESTATE_CONTACT.ticketsEmail },
  shop: { name: "The Shop at Montalto", email: ESTATE_CONTACT.shopEmail },
} as const satisfies Record<string, EnquiryTeam>;

export const ENQUIRY_ROUTES: Record<string, keyof typeof ENQUIRY_TEAMS> = {
  "Wedding at The Carriage Rooms": "weddings",
  "Wedding stay at Montalto House": "weddings",
  "The Carriage Rooms": "weddings",
  "Conference at The Carriage Rooms": "weddings",
  "Engagement Package": "estate",
  "Private & Corporate Events": "estate",
  "Montalto House Accommodation": "estate",
  "Montalto House Afternoon Tea": "estate",
  "Groups & Schools": "estate",
  "Film & TV Location Hire": "estate",
  "Café & Shop Gift Vouchers": "shop",
  "School & Nursery Visit": "tickets",
};

/* ---------------------------------------------------------------------------
   The wedding day, in the order a couple lives it. Every capacity, room name
   and policy is as published on thecarriagerooms.com (ceremony, reception,
   evening party, accommodation, food and drink, and wedding FAQs pages).
   --------------------------------------------------------------------------- */

export const WEDDING_DAY = [
  {
    id: "ceremony",
    label: "Ceremony",
    glyph: "rings",
    figure: "photo-wedding-ceremony",
    figureKind: "photo",
    figureCaption: "The Banquet Hall · Listed stone walls and timber beams",
    figureAlt: "Indicative view inside The Banquet Hall stone ceremony room with arched oak doors, floral urn, and glowing candles",
    title: "Three settings for your vows",
    lead: "Licensed for religious weddings, civil marriages, civil partnerships and humanist weddings.",
    places: [
      { name: "The Banquet Hall", fact: "Up to 180 guests", detail: "Stone walls and exposed beams inside the listed Carriage Rooms." },
      { name: "The Walled Garden", fact: "Outdoors in the warmer months", detail: "A flowering arch, fountain and glasshouse, with an indoor option if the weather turns." },
      { name: "The Boathouse", fact: "Up to 12 people", detail: "Beside the lake with Montalto House behind you. Weather dependent." },
    ],
  },
  {
    id: "reception",
    label: "Reception",
    glyph: "coupes",
    figure: "art-carriage-etching",
    figureKind: "etching",
    figureCaption: "The Carriage Rooms courtyard arch · Pine-ink elevation",
    figureAlt: "Indicative pine-ink architectural elevation of the arched stone courtyard entrance at The Carriage Rooms with climbing roses",
    title: "Drinks in The Orangery, dinner in the hall",
    lead: "Guests are welcomed in The Orangery and drift through The Garden Room and Walled Garden before the wedding breakfast.",
    places: [
      { name: "The Orangery & Garden Room", fact: "Drinks reception", detail: "Bright rooms opening onto the Walled Garden and the meadow beyond." },
      { name: "The Banquet Hall", fact: "Up to 180 guests", detail: "Original stone walls, sculpted arches and wooden beams of an 18th-century mill." },
      { name: "Your caterer", fact: "No set packages", detail: "Menus are written with you by Yellow Door, Posh Nosh, Olive & Vine, Top Nosh or Arbutus." },
    ],
  },
  {
    id: "evening",
    label: "Evening",
    glyph: "dance",
    figure: "photo-sawmill-evening",
    figureKind: "photo",
    figureCaption: "The Sawmill · Sprung timber dance floor and bar",
    figureAlt: "Indicative warm evening view of The Sawmill reception room with polished timber dance floor, stone walls, fairy lights, and dark-oak bar",
    title: "Downstairs to The Sawmill",
    lead: "After the wedding breakfast you walk straight into your first dance.",
    places: [
      { name: "The Sawmill", fact: "Sprung dance floor", detail: "Lighting and sound tailored to your band or DJ, with generous seating." },
      { name: "The Bar", fact: "Just off the main room", detail: "Standing room only, so the party stays together." },
      { name: "Evening guests", fact: "Welcome", detail: "Invite additional guests to join you for the evening." },
    ],
  },
  {
    id: "stay",
    label: "Stay",
    glyph: "key",
    figure: "photo-chinese-room",
    figureKind: "photo",
    figureCaption: "Montalto House · Nine ensuite bedrooms by the lake",
    figureAlt: "Indicative Georgian interior inside Montalto House looking out across rolling County Down parkland",
    title: "Wake up in Montalto House",
    lead: "The Georgian house by the lake is an optional extra for the night of your wedding.",
    places: [
      { name: "Nine ensuite bedrooms", fact: "Up to 18 guests", detail: "Each double room is finished differently." },
      { name: "The library", fact: "A nightcap after the party", detail: "Somewhere quiet to go over the day." },
      { name: "The family kitchen", fact: "Breakfast together", detail: "Home-cooked or continental, then a stroll around the lake and gardens." },
    ],
  },
] as const satisfies readonly { glyph: GlyphName; [key: string]: unknown }[];

export const WEDDING_FACTS = [
  { term: "Yours alone", glyph: "key", detail: "One celebration a day. The Carriage Rooms and all their grounds are exclusively yours for the whole day." },
  { term: "Guest numbers", glyph: "guests", detail: "Up to 180 guests including the wedding party, and generally from around 50. Smaller days are welcome to ask." },
  { term: "Holding a date", glyph: "calendar", detail: "A date is held provisionally for two weeks." },
  { term: "Viewings", glyph: "door", detail: "By appointment, so the venue is yours to walk through." },
  { term: "Catering", glyph: "cloche", detail: "Venue hire does not include catering. Our approved caterers quote for a menu written around you." },
] as const satisfies readonly { glyph: GlyphName; [key: string]: unknown }[];
