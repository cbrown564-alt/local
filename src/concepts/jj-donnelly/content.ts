import type { SpecimenGroup } from "../_shell/SpecimenSheet.astro";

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

export type BrandCategory = "all" | "tailoring" | "casual" | "footwear";

export interface BrandFilterOption {
  id: BrandCategory;
  label: string;
  enquiryTopic: string;
}

export const brandFilters: BrandFilterOption[] = [
  { id: "all", label: "All labels", enquiryTopic: "Store fitting appointment" },
  { id: "tailoring", label: "Suits & formal", enquiryTopic: "Men's or boys' tailored suit" },
  { id: "casual", label: "Smart casual", enquiryTopic: "Casual wear & knitwear" },
  { id: "footwear", label: "Footwear", enquiryTopic: "Formal or casual footwear" },
];

export interface StockedBrand {
  name: string;
  category: Exclude<BrandCategory, "all">;
  department: string;
  focus: string;
}

export const stockedBrands: StockedBrand[] = [
  {
    name: "Benetti",
    category: "tailoring",
    department: "Tailoring & menswear",
    focus: "Men's and boys' suits, waistcoats and occasion tailoring fitted in store.",
  },
  {
    name: "Cavani",
    category: "tailoring",
    department: "Tailoring & formal",
    focus: "Structured tweed, three-piece suits and wedding party styling.",
  },
  {
    name: "Marc Darcy",
    category: "tailoring",
    department: "Tailoring & formal",
    focus: "Heritage-inspired suits, blazers and smart waistcoats for formal occasions.",
  },
  {
    name: "Vichi",
    category: "tailoring",
    department: "Tailoring & shirts",
    focus: "Clean tailored silhouettes and formal shirting stocked on High Street.",
  },
  {
    name: "Scott & Wade",
    category: "tailoring",
    department: "Tailoring & occasion",
    focus: "Classic formal tailoring and coordinated accessories for weddings and events.",
  },
  {
    name: "Fynch-Hatton",
    category: "casual",
    department: "Smart casual",
    focus: "Everyday knitwear, crisp shirts and seasonal layering.",
  },
  {
    name: "Mineral",
    category: "casual",
    department: "Smart casual",
    focus: "Contemporary casual jackets, shirts and weekend menswear.",
  },
  {
    name: "Carabou",
    category: "casual",
    department: "Smart casual",
    focus: "Dependable everyday shirts, chinos and relaxed menswear staples.",
  },
  {
    name: "Sea Barrier",
    category: "casual",
    department: "Outerwear & casual",
    focus: "Practical jackets, knitwear and coastal-ready casual clothing.",
  },
  {
    name: "Duke Clothing",
    category: "casual",
    department: "Casual wear",
    focus: "Comfortable casual staples and generous-fit everyday clothing.",
  },
  {
    name: "Wrangler",
    category: "casual",
    department: "Denim & chinos",
    focus: "Classic denim and durable casual trousers.",
  },
  {
    name: "Escape Footwear",
    category: "footwear",
    department: "Formal & casual footwear",
    focus: "Smart dress shoes and versatile casual footwear.",
  },
  {
    name: "Front London",
    category: "footwear",
    department: "Formal & casual footwear",
    focus: "Polished formal footwear to finish wedding and business suiting.",
  },
  {
    name: "Marcozzi",
    category: "footwear",
    department: "Formal & casual footwear",
    focus: "Tailored brogues, oxfords and smart weekend shoes.",
  },
];

export const departmentLedger = [
  {
    term: "Men's & Boys' Tailored Suits",
    detail:
      "Fitted in store on High Street for weddings, communions, confirmations, race days and business wear.",
  },
  {
    term: "Wedding & Formal Suit Hire",
    detail:
      "Coordinated groom, groomsmen and black-tie tuxedo hire with attentive fitting advice from over 40 years in menswear.",
  },
  {
    term: "Casual Wear",
    detail:
      "Knitwear, shirts, chinos, jackets and waistcoats curated for County Down weekends and smart-casual evenings.",
  },
  {
    term: "Formal & Casual Footwear",
    detail:
      "Dress shoes and everyday footwear from Escape Footwear, Front London and Marcozzi.",
  },
  {
    term: "Delivery & Click & Collect",
    detail:
      "Free UK & Ireland shipping over £75 and free click & collect from 53 High Street, Ballynahinch.",
  },
];

export const weddingAndBrandGuideGroups: SpecimenGroup[] = [
  {
    id: "wedding-hire",
    label: "Groom & Groomsmen Hire",
    items: [
      {
        name: "Wedding & Formal Suit Hire",
        note: "Coordinated suits and formalwear for grooms, best men, fathers and page boys fitted in Ballynahinch.",
        meta: "By appointment",
      },
      {
        name: "Tuxedos & Black-Tie Hire",
        note: "Evening dress suits and formal accessories prepared for dinners, formals and weddings.",
        meta: "Formal hire",
      },
      {
        name: "Over 40 years of local fitting experience",
        note: "Serving Downpatrick, Ballynahinch and County Down families across generations.",
        meta: "Est. 40+ years",
      },
    ],
  },
  {
    id: "suits",
    label: "Men's & Boys' Suits",
    items: [
      {
        name: "Tailored Suiting Labels",
        note: "Stocking Benetti, Vichi, Cavani, Marc Darcy and Scott & Wade across men's and boys' sizing.",
        meta: "High Street store",
      },
      {
        name: "Waistcoats, Shirts & Finishing Pieces",
        note: "Build a complete three-piece outfit or smart jacket-and-chino combination in one visit.",
        meta: "Personal fitting",
      },
    ],
  },
  {
    id: "casual-footwear",
    label: "Casual & Footwear Brands",
    items: [
      {
        name: "Casual Wear & Outerwear",
        note: "Fynch-Hatton, Mineral, Carabou, Sea Barrier, Duke Clothing and Wrangler across knitwear, shirts, chinos and jackets.",
        meta: "Everyday labels",
      },
      {
        name: "Formal & Casual Footwear",
        note: "Escape Footwear, Front London and Marcozzi stocked to pair with both suiting and casual wear.",
        meta: "In-store fitting",
      },
      {
        name: "Shipping & Collection",
        note: "Free UK & Ireland shipping over £75 and free click & collect from our Ballynahinch store.",
        meta: "Over £75 free",
      },
    ],
  },
  {
    id: "store-fitting",
    label: "Store Fitting Info",
    items: [
      {
        name: "53 High Street, Ballynahinch, BT24 8AB",
        note: "Visit the High Street menswear store serving Ballynahinch and Downpatrick.",
        meta: "Co. Down",
      },
      {
        name: "Store Opening Hours",
        note: "Tuesday to Friday 10:00 to 17:00, Saturday 09:00 to 17:00, closed Sunday and Monday.",
        meta: "Tue to Sat",
      },
      {
        name: "Direct Telephone & Mobile",
        note: "Store 028 9756 3478, mobile 07495 036898 or email info@jjdonnelly.co.uk.",
        meta: "Direct contact",
      },
    ],
  },
];

export const donnellyMapMarkers = [
  {
    name: "Ballynahinch High Street",
    lat: 54.4026,
    lon: -5.8992,
    note: "Town centre parking nearby",
    side: "l" as const,
  },
  {
    name: "Montalto Estate",
    lat: 54.3915,
    lon: -5.9085,
    note: "3 mins south-west",
    side: "b" as const,
  },
  {
    name: "Saintfield",
    lat: 54.4602,
    lon: -5.8342,
    note: "A7 north-east",
    side: "t" as const,
  },
  {
    name: "Downpatrick",
    lat: 54.3282,
    lon: -5.7165,
    note: "Serving Downpatrick & district",
    side: "r" as const,
  },
];
