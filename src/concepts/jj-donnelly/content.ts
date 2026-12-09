export const donnellyDetails = {
  businessName: "J.J. Donnelly Menswear",
  address: "53 High Street, Ballynahinch, Co. Down, BT24 8AB",
  shortAddress: "53 High Street, Ballynahinch, BT24 8AB",
  phone: "028 9756 3478",
  phoneHref: "tel:+442897563478",
  mobile: "07495 036898",
  mobileHref: "tel:+447495036898",
  email: "info@jjdonnelly.co.uk",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=J.J.+Donnelly+Menswear+53+High+Street+Ballynahinch+BT24+8AB",
  coords: {
    lat: 54.401805,
    lon: -5.897675,
  },
};

/* ---------- Opening hours (week strip, Monday first) ---------- */

export interface ShopDay {
  /** JS weekday index, Sunday = 0 */
  index: number;
  name: string;
  short: string;
  /** [opens, closes] as HH:MM, or null when the shop is closed */
  hours: [string, string] | null;
}

export const shopWeek: ShopDay[] = [
  { index: 1, name: "Monday", short: "Mon", hours: null },
  { index: 2, name: "Tuesday", short: "Tue", hours: ["10:00", "17:00"] },
  { index: 3, name: "Wednesday", short: "Wed", hours: ["10:00", "17:00"] },
  { index: 4, name: "Thursday", short: "Thu", hours: ["10:00", "17:00"] },
  { index: 5, name: "Friday", short: "Fri", hours: ["10:00", "17:00"] },
  { index: 6, name: "Saturday", short: "Sat", hours: ["09:00", "17:00"] },
  { index: 0, name: "Sunday", short: "Sun", hours: null },
];

/* ---------- Hero: three ways in ---------- */

export const waysIn = [
  {
    title: "Tailored suits for men & boys",
    note: "Weddings, communions, race days, business",
    href: "#departments",
  },
  {
    title: "Wedding & formal hire",
    note: "Grooms, groomsmen, tuxedos",
    href: "#hire",
  },
  {
    title: "Casual wear & footwear",
    note: "Fourteen labels on the rail",
    href: "#brands",
  },
];

/* ---------- Wedding party planner ---------- */

export interface PartyRole {
  id: string;
  label: string;
  hint: string;
  singular: string;
  plural: string;
  min: number;
  max: number;
  start: number;
  /** Drawn smaller on the brief's rail */
  small?: boolean;
  /** Drawn in brass on the brief's rail */
  lead?: boolean;
}

export const partyRoles: PartyRole[] = [
  {
    id: "groom",
    label: "Groom",
    hint: "One, or both of you",
    singular: "groom",
    plural: "grooms",
    min: 0,
    max: 2,
    start: 1,
    lead: true,
  },
  {
    id: "bestman",
    label: "Best man",
    hint: "Standing beside the groom",
    singular: "best man",
    plural: "best men",
    min: 0,
    max: 3,
    start: 1,
  },
  {
    id: "groomsmen",
    label: "Groomsmen",
    hint: "Ushers included",
    singular: "groomsman",
    plural: "groomsmen",
    min: 0,
    max: 12,
    start: 3,
  },
  {
    id: "fathers",
    label: "Fathers of the couple",
    hint: "On either side of the aisle",
    singular: "father",
    plural: "fathers",
    min: 0,
    max: 4,
    start: 2,
  },
  {
    id: "boys",
    label: "Pageboys & boys",
    hint: "We fit boys' suits as well as men's",
    singular: "boy",
    plural: "boys",
    min: 0,
    max: 8,
    start: 0,
    small: true,
  },
];

export const hireModes = [
  { id: "hire", label: "Hire", sentence: "You would like to hire." },
  { id: "buy", label: "Buy", sentence: "You would like to buy." },
  {
    id: "unsure",
    label: "Not sure yet",
    sentence: "Hire or buy is still open, so we will talk it through.",
  },
];

export const styleDirections = [
  { id: "suit", label: "Tailored suit", icon: "notch" },
  { id: "tuxedo", label: "Tuxedo & black tie", icon: "shawl" },
  { id: "tweed", label: "Tweed & three-piece", icon: "waistcoat" },
  { id: "open", label: "Open to ideas", icon: "tape" },
];

/* ---------- The label wall ---------- */

export type BrandCategory = "all" | "tailoring" | "casual" | "footwear";

export interface BrandFilterOption {
  id: BrandCategory;
  label: string;
}

export const brandFilters: BrandFilterOption[] = [
  { id: "all", label: "All labels" },
  { id: "tailoring", label: "Suits & formal" },
  { id: "casual", label: "Smart casual" },
  { id: "footwear", label: "Footwear" },
];

export interface StockedBrand {
  name: string;
  category: Exclude<BrandCategory, "all">;
  tag: "Tailoring & formal" | "Smart casual" | "Outerwear & denim" | "Footwear";
  focus: string;
  /** Columns taken on the twelve-column wall */
  span: 2 | 3 | 4 | 5;
}

export const stockedBrands: StockedBrand[] = [
  {
    name: "Benetti",
    category: "tailoring",
    tag: "Tailoring & formal",
    focus: "Men's and boys' suits, waistcoats and occasion tailoring fitted in store.",
    span: 3,
  },
  {
    name: "Cavani",
    category: "tailoring",
    tag: "Tailoring & formal",
    focus: "Structured tweed, three-piece suits and wedding party styling.",
    span: 3,
  },
  {
    name: "Marc Darcy",
    category: "tailoring",
    tag: "Tailoring & formal",
    focus: "Heritage-inspired suits, blazers and smart waistcoats for formal occasions.",
    span: 3,
  },
  {
    name: "Vichi",
    category: "tailoring",
    tag: "Tailoring & formal",
    focus: "Clean tailored silhouettes and formal shirting.",
    span: 3,
  },
  {
    name: "Scott & Wade",
    category: "tailoring",
    tag: "Tailoring & formal",
    focus: "Classic formal tailoring and coordinated accessories for weddings and events.",
    span: 4,
  },
  {
    name: "Fynch-Hatton",
    category: "casual",
    tag: "Smart casual",
    focus: "Everyday knitwear, crisp shirts and seasonal layering.",
    span: 4,
  },
  {
    name: "Mineral",
    category: "casual",
    tag: "Smart casual",
    focus: "Contemporary casual jackets, shirts and weekend menswear.",
    span: 2,
  },
  {
    name: "Carabou",
    category: "casual",
    tag: "Smart casual",
    focus: "Dependable everyday shirts, chinos and relaxed menswear staples.",
    span: 2,
  },
  {
    name: "Sea Barrier",
    category: "casual",
    tag: "Outerwear & denim",
    focus: "Practical jackets, knitwear and coastal-ready casual clothing.",
    span: 4,
  },
  {
    name: "Duke Clothing",
    category: "casual",
    tag: "Smart casual",
    focus: "Comfortable casual staples and generous-fit everyday clothing.",
    span: 5,
  },
  {
    name: "Wrangler",
    category: "casual",
    tag: "Outerwear & denim",
    focus: "Classic denim and durable casual trousers.",
    span: 3,
  },
  {
    name: "Escape Footwear",
    category: "footwear",
    tag: "Footwear",
    focus: "Smart dress shoes and versatile casual footwear.",
    span: 5,
  },
  {
    name: "Front London",
    category: "footwear",
    tag: "Footwear",
    focus: "Polished formal footwear to finish wedding and business suiting.",
    span: 4,
  },
  {
    name: "Marcozzi",
    category: "footwear",
    tag: "Footwear",
    focus: "Tailored brogues, oxfords and smart weekend shoes.",
    span: 3,
  },
];

/* ---------- Departments triptych ---------- */

export const enquiryDepartments = [
  "Wedding & formal suit hire",
  "Tuxedo & black-tie hire",
  "Men's tailored suit",
  "Boys' suit fitting",
  "Casual wear & footwear",
  "Click & collect or brand enquiry",
];

export interface Department {
  id: string;
  title: string;
  detail: string;
  points: string[];
  actionLabel: string;
  actionHref: string;
  /** Enquiry department selected when the action is used, if any */
  enquiry?: string;
}

export const departments: Department[] = [
  {
    id: "suits",
    title: "Men's & boys' tailored suits",
    detail:
      "Fitted in store on High Street for weddings, communions, confirmations, race days and business wear.",
    points: ["Weddings", "Communions", "Confirmations", "Race days", "Business"],
    actionLabel: "Book a suit fitting",
    actionHref: "#enquire",
    enquiry: "Men's tailored suit",
  },
  {
    id: "hire",
    title: "Wedding & formal hire",
    detail:
      "Coordinated groom, groomsmen and black-tie tuxedo hire with attentive fitting advice from over 40 years in menswear.",
    points: ["Grooms", "Groomsmen", "Tuxedos", "Black tie"],
    actionLabel: "Plan the wedding party",
    actionHref: "#hire",
  },
  {
    id: "casual",
    title: "Casual wear & footwear",
    detail:
      "Knitwear, shirts, chinos, jackets and waistcoats for County Down weekends and smart-casual evenings, with dress shoes and everyday footwear to finish.",
    points: ["Knitwear", "Shirts", "Chinos", "Jackets", "Dress shoes"],
    actionLabel: "See the labels on the rail",
    actionHref: "#brands",
  },
];

/* ---------- Map ---------- */

export const donnellyMapMarkers = [
  {
    name: "Saintfield",
    lat: 54.4602,
    lon: -5.8342,
    note: "North-east",
    side: "t" as const,
  },
  {
    name: "Crossgar",
    lat: 54.4015,
    lon: -5.764,
    note: "East",
    side: "r" as const,
  },
  {
    name: "Downpatrick",
    lat: 54.3288,
    lon: -5.7157,
    note: "South-east",
    side: "r" as const,
  },
  {
    name: "Clough",
    lat: 54.294,
    lon: -5.838,
    note: "South",
    side: "r" as const,
  },
  {
    name: "Dromore",
    lat: 54.414,
    lon: -6.149,
    note: "West",
    side: "l" as const,
  },
];
