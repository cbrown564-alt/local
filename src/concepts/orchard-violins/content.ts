export const business = {
  name: "Orchard Violins",
  shortName: "Orchard Violins",
  town: "Newtownhamilton",
  place: "Ring of Gullion",
  county: "County Armagh",
  address: "54 Ballymoyer Road, Newtownhamilton, BT35 0AN",
  postcode: "BT35 0AN",
  lat: 54.21639,
  lon: -6.5312,
  phone: "07707 014352",
  phoneHref: "tel:+447707014352",
  email: "orchardviolins@gmail.com",
  emailHref: "mailto:orchardviolins@gmail.com",
  website: "https://www.orchardviolins.com/",
  websiteLabel: "orchardviolins.com",
} as const;

export interface ViolinItem {
  id: string;
  name: string;
  code: string;
  origin: string;
  price: number;
  note: string;
}

export const featuredViolins: readonly ViolinItem[] = [
  {
    id: "modern-strad-450",
    name: "Modern Stradivari Violin",
    code: "Workshop Setup",
    origin: "Precision set up for ease of play",
    price: 450,
    note: "Accessible player's instrument prepared for clear tone and comfortable action.",
  },
  {
    id: "modern-strad-750",
    name: "Modern Stradivari Violin (OV750)",
    code: "OV750",
    origin: "Upgraded workshop selection",
    price: 750,
    note: "Selected and adjusted by Justin Toner with 14-day refund and 60-day exchange cover.",
  },
  {
    id: "mirecourt-vuillaume",
    name: "Mirecourt French JB Vuillaume Copy c.1930",
    code: "OV260421",
    origin: "Mirecourt, France · c.1930",
    price: 1650,
    note: "Classic early 20th-century French workshop model offering warmth and strong value.",
  },
  {
    id: "georges-apparut",
    name: "Georges Apparut Atelier Violin 1932",
    code: "IV260420",
    origin: "Mirecourt, France · 1932",
    price: 1950,
    note: "Authentic Mirecourt atelier instrument set up for traditional and classical repertoire.",
  },
  {
    id: "gustave-villaume",
    name: "Gustave Villaume Atelier Violin c.1935",
    code: "OV26104",
    origin: "Nancy, France · c.1935",
    price: 2500,
    note: "Fine French maker's atelier violin available for private two-hour trial in Newtownhamilton.",
  },
  {
    id: "collin-mezin-1947",
    name: "Violin by Collin-Mezin 1947",
    code: "OV26105",
    origin: "France · 1947",
    price: 4950,
    note: "Investment-grade named French instrument alongside Eugene Langonet Nantes 1954 (£4,950).",
  },
];

export interface RepairService {
  id: string;
  label: string;
  price: number;
  priceText: string;
  note: string;
}

export const repairServices: readonly RepairService[] = [
  { id: "rehair-collect", label: "Bow Rehair (Collection only)", price: 50, priceText: "£50", note: "Fresh hair fitted in the workshop" },
  { id: "rehair-post", label: "Bow Rehair (Postal service incl. tube)", price: 65, priceText: "£65", note: "Includes protective return postal tube" },
  { id: "bow-wrap", label: "Bow wrap & thumb grip (Silver-plated)", price: 60, priceText: "£60", note: "New silver-plated winding and leather grip" },
  { id: "bridge-adj", label: "Bridge adjustment / lowering", price: 30, priceText: "£30", note: "Action tailored for comfortable playability" },
  { id: "bridge-teller", label: "New Standard Teller Maple Bridge fitted", price: 40, priceText: "£40", note: "Carved and fitted to your violin's top plate" },
  { id: "bridge-aubert", label: "Aubert Deluxe Maple Bridge fitted", price: 60, priceText: "£60", note: "Upgraded seasoned French maple bridge" },
  { id: "soundpost", label: "Sound Post replacement & adjustment", price: 30, priceText: "£30", note: "Positioned for balanced tone across all strings" },
  { id: "seams", label: "Re-glue of open joints / seams (min 48hr)", price: 50, priceText: "£50", note: "Hide-glue seam closing with 48-hour cure" },
  { id: "pegs-4", label: "Replacement of 4 Ebony Pegs", price: 40, priceText: "£40", note: "Four matched ebony pegs fitted smoothly" },
  { id: "fingerboard", label: "Fingerboard & nut replacement", price: 150, priceText: "£150", note: "New ebony fingerboard and carved top nut" },
];

export const ovImages = {
  hero: {
    jpg: "/media/concepts/orchard-violins/orchard-violins-workbench.jpg",
    webp1265: "/media/concepts/orchard-violins/orchard-violins-workbench-1265.webp",
    webp640: "/media/concepts/orchard-violins/orchard-violins-workbench-640.webp",
    alt: "Warm north-lit timber workbench displaying an antique amber-varnished violin on green baize cloth beside a bow, maple bridges and brass finger-plane",
    caption: "AI visualisation · Handcrafted French and German violins prepared on the workshop bench.",
  },
  detail: {
    jpg: "/media/concepts/orchard-violins/french-violin-scroll-varnish.jpg",
    webp1265: "/media/concepts/orchard-violins/french-violin-scroll-varnish-1265.webp",
    webp640: "/media/concepts/orchard-violins/french-violin-scroll-varnish-640.webp",
    alt: "Macro still life of an antique handcrafted violin scroll with chestnut-amber varnish, carved ebony pegs and silver-mounted bow frog",
    caption: "AI visualisation · Aged oil varnish, ebony pegs and bow craftsmanship.",
  },
} as const;

export const ovMapMarkers = [
  { name: "Whitecross", lon: -6.489, lat: 54.229, note: "2.1 miles north-east", side: "r" as const },
  { name: "Newtownhamilton", lon: -6.571, lat: 54.187, note: "5 min south-west", side: "l" as const },
  { name: "Bessbrook & Camlough", lon: -6.395, lat: 54.191, note: "15 min east", side: "r" as const },
  { name: "Newry & M1 / A1", lon: -6.340, lat: 54.175, note: "20 min east (50 min Belfast / 70 min Dublin)", side: "r" as const },
];
