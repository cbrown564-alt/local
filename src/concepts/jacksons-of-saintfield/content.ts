import type { MapMarker } from "../_shell/LocalAreaMap.astro";
import type { SpecimenGroup } from "../_shell/SpecimenSheet.astro";

export const JACKSONS_CONTACT = {
  businessName: "Jacksons of Saintfield",
  address: "Main Street, Saintfield, Co. Down, BT24 7AB",
  shortAddress: "Main Street, Saintfield, BT24 7AB",
  phone: "028 9751 1429",
  phoneHref: "tel:+442897511429",
  moiraName: "Jacksons of Moira",
  moiraAddress: "100 Main Street, Moira",
  moiraPhone: "028 9261 3660",
  moiraPhoneHref: "tel:+442892613660",
  email: "websales@jacksonsofsaintfield.com",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Jacksons+of+Saintfield+Main+Street+Saintfield+BT24+7AB",
} as const;

export interface DepartmentItem {
  id: string;
  label: string;
  dropdownTitle: string;
  dropdownDesc: string;
  heading: string;
  body: string;
  selectValue: string;
  previewImg: string;
  previewNote: string;
  ledger: Array<{ label: string; value: string }>;
}

export const JACKSONS_DEPARTMENTS: DepartmentItem[] = [
  {
    id: "cooks-emporium",
    label: "Cooks Emporium",
    dropdownTitle: "Cooks Emporium",
    dropdownDesc: "Le Creuset, Stellar, Judge, Belleek Living and Nespresso",
    heading: "Cast iron cookware, glassware and everyday kitchen essentials.",
    body: "Stocked for home cooks and wedding gift lists alike, our Cooks Emporium brings together enduring cookware, tableware, glassware and coffee machines in the heart of Saintfield.",
    selectValue: "Cooks Emporium",
    previewImg: "/media/concepts/jacksons-of-saintfield/jacksons-cookshop-hero-640.webp",
    previewNote: "Indicative Saintfield Cooks Emporium visualisation.",
    ledger: [
      { label: "Cookware", value: "Le Creuset, Stellar, Judge and Horwood" },
      { label: "Tableware & glass", value: "Belleek Living and Galway Glassware" },
      { label: "Coffee & kitchen", value: "Nespresso machines and kitchen essentials" },
      { label: "Gift registries", value: "Included in our Wedding & Gift List Service" },
    ],
  },
  {
    id: "hardware-homeware",
    label: "Hardware & Homeware",
    dropdownTitle: "Hardware & Homeware",
    dropdownDesc: "Power tools, Fleetwood Paint, Denby, small appliances and key cutting",
    heading: "Trade tools, decorating supplies, small appliances and practical services.",
    body: "From trusted power tools and Fleetwood Paint to dining ware, small electricals, key cutting and FLO GAS bottles, Hardware & Homeware serves homes and tradespeople across County Down.",
    selectValue: "Hardware & Homeware",
    previewImg: "/media/concepts/jacksons-of-saintfield/jacksons-cookshop-hero-640.webp",
    previewNote: "Indicative Saintfield department store visualisation.",
    ledger: [
      { label: "Tools & trade", value: "DeWalt, Makita, Bahco, Irwin, Stanley and Draper" },
      { label: "Paint & homeware", value: "Fleetwood Paint, Denby and Maxwell & Williams" },
      { label: "Small appliances", value: "Morphy Richards, De'Longhi, Tefal and Russell Hobbs" },
      { label: "In-store services", value: "Key cutting and FLO GAS bottles" },
    ],
  },
  {
    id: "boutique",
    label: "Jacksons 38 Boutique",
    dropdownTitle: "Jacksons 38 Boutique",
    dropdownDesc: "Ladies fashion, handbags, jewellery and family footwear",
    heading: "Seasonal fashion, accessories and footwear on Main Street.",
    body: "Jacksons 38 Boutique curates wearable ladies clothing, handbags, jewellery and comfort-led footwear from well-known European and British labels.",
    selectValue: "Jacksons 38 Boutique",
    previewImg: "/media/concepts/jacksons-of-saintfield/jacksons-boutique-garden-640.webp",
    previewNote: "Indicative boutique and lifestyle interiors visualisation.",
    ledger: [
      { label: "Ladies fashion", value: "Joules, White Stuff and Soaked in Luxury" },
      { label: "Footwear", value: "Tamaris, Geox, Marco Tozzi, Skechers, Lelli Kelly and Kickers" },
      { label: "Bags & finishing", value: "Fiorelli handbags and seasonal jewellery" },
    ],
  },
  {
    id: "lifestyle-garden",
    label: "Lifestyle Interiors & Garden",
    dropdownTitle: "Lifestyle Interiors & Garden",
    dropdownDesc: "Pergolas, garden furniture sets, outdoor kitchens and BBQs",
    heading: "Garden furniture, outdoor kitchens and year-round patio living.",
    body: "Discover dining and corner garden furniture sets, architectural pergolas, outdoor kitchens and barbecues designed for relaxed entertaining at home.",
    selectValue: "Lifestyle Interiors & Garden",
    previewImg: "/media/concepts/jacksons-of-saintfield/jacksons-boutique-garden-640.webp",
    previewNote: "Indicative boutique and lifestyle interiors visualisation.",
    ledger: [
      { label: "Garden seating", value: "Corner and dining garden furniture sets and Charles Taylor" },
      { label: "Outdoor structures", value: "Pergolas and outdoor kitchens" },
      { label: "Barbecues", value: "Weber and Campingaz BBQs" },
    ],
  },
  {
    id: "coffee-shop",
    label: "Coffee Shop",
    dropdownTitle: "Coffee Shop",
    dropdownDesc: "Welcoming in-store coffee stop along Main Street",
    heading: "A welcoming pause between departments along Main Street.",
    body: "Take a break during your visit to Saintfield in our in-store Coffee Shop, a relaxed meeting place right beside our Main Street departments.",
    selectValue: "Coffee Shop",
    previewImg: "/media/concepts/jacksons-of-saintfield/jacksons-cookshop-hero-640.webp",
    previewNote: "Indicative Saintfield Main Street department store visualisation.",
    ledger: [
      { label: "Setting", value: "Welcoming in-store coffee stop along Main Street" },
      { label: "Saintfield location", value: "Part of our five nearby locations in the centre of Saintfield" },
      { label: "Enquiries", value: "Telephone 028 9751 1429 for store information" },
    ],
  },
  {
    id: "health-store",
    label: "The Health Store",
    dropdownTitle: "The Health Store",
    dropdownDesc: "Wholefoods, natural wellness and everyday essentials",
    heading: "Wholefoods, natural wellness and everyday pantry staples.",
    body: "Stock up on natural wellness products, wholefoods and daily essentials alongside the rest of your Saintfield town shopping.",
    selectValue: "The Health Store",
    previewImg: "/media/concepts/jacksons-of-saintfield/jacksons-boutique-garden-640.webp",
    previewNote: "Indicative Saintfield lifestyle department visualisation.",
    ledger: [
      { label: "Range", value: "Wholefoods, natural wellness and everyday essentials" },
      { label: "Store support", value: "Ask our Saintfield team in person or call 028 9751 1429" },
    ],
  },
];

export const SAINTFIELD_HOURS = [
  { days: "Monday to Saturday", hours: "09:00 to 17:45" },
  { days: "Sunday", hours: "Closed" },
];

export const STORE_LOCATIONS = [
  {
    name: "Jacksons of Saintfield",
    detail: "Main Street, Saintfield, Co. Down, BT24 7AB. Six departments across five nearby locations. Monday to Saturday, 09:00 to 17:45; Sunday closed. Tel 028 9751 1429.",
  },
  {
    name: "Jacksons of Moira",
    detail: "100 Main Street, Moira. Monday to Saturday, 09:30 to 17:15. Tel 028 9261 3660.",
  },
  {
    name: "Wedding & Gift List Service",
    detail: "Build a curated gift registry across Cooks Emporium, tableware, homeware and lifestyle departments with help from our family-run team.",
  },
  {
    name: "Gift Vouchers",
    detail: "Jacksons gift vouchers can be arranged for friends, family and wedding guests across our departments.",
  },
];

export const JACKSONS_SPECIMEN_GROUPS: SpecimenGroup[] = [
  {
    id: "departments",
    label: "Six Departments",
    items: [
      {
        name: "Hardware & Homeware",
        note: "DeWalt, Makita, Bahco, Irwin, Stanley, Draper, Fleetwood Paint, Denby, Maxwell & Williams, Morphy Richards, De'Longhi, Tefal, Russell Hobbs, key cutting and FLO GAS bottles.",
        meta: "Saintfield",
      },
      {
        name: "Cooks Emporium",
        note: "Le Creuset, Stellar, Judge, Belleek Living, Galway Glassware, Horwood, Nespresso, cookware and kitchen essentials.",
        meta: "Saintfield",
      },
      {
        name: "Jacksons 38 Boutique",
        note: "Ladies fashion, handbags, jewellery and footwear including Joules, White Stuff, Tamaris, Geox, Marco Tozzi, Skechers, Soaked in Luxury, Lelli Kelly, Kickers and Fiorelli.",
        meta: "Main Street",
      },
      {
        name: "Lifestyle Interiors & Garden",
        note: "Pergolas, corner and dining garden furniture sets, outdoor kitchens, Weber and Campingaz BBQs, and Charles Taylor.",
        meta: "Garden & home",
      },
      {
        name: "Coffee Shop",
        note: "Welcoming in-store coffee stop along Main Street.",
        meta: "In store",
      },
      {
        name: "The Health Store",
        note: "Wholefoods, natural wellness and everyday essentials.",
        meta: "Saintfield",
      },
    ],
  },
  {
    id: "wedding-gifts",
    label: "Wedding & Gift Lists",
    items: [
      {
        name: "Wedding & Gift List Service",
        note: "Personal assistance choosing cookware, tableware, glassware and homeware for couples registering a list with Jacksons of Saintfield.",
        meta: "By enquiry",
      },
      {
        name: "Gift Vouchers",
        note: "Available directly from our stores for birthdays, anniversaries, new homes and wedding gifts.",
        meta: "All departments",
      },
      {
        name: "Direct list enquiries",
        note: "Email websales@jacksonsofsaintfield.com or telephone 028 9751 1429 to arrange an appointment or ask about an existing list.",
        meta: "028 9751 1429",
      },
    ],
  },
  {
    id: "stores",
    label: "Stores & Hours",
    items: [
      {
        name: "Jacksons of Saintfield",
        note: "Main Street, Saintfield, Co. Down, BT24 7AB. Six departments across five nearby locations in the centre of Saintfield.",
        meta: "Mon to Sat, 09:00 to 17:45",
      },
      {
        name: "Saintfield Sunday hours",
        note: "Our Saintfield stores are closed on Sundays.",
        meta: "Sun Closed",
      },
      {
        name: "Jacksons of Moira",
        note: "100 Main Street, Moira. Telephone 028 9261 3660.",
        meta: "Mon to Sat, 09:30 to 17:15",
      },
    ],
  },
];

export const JACKSONS_MAP_MARKERS: MapMarker[] = [
  {
    name: "Rowallane Garden",
    lat: 54.448,
    lon: -5.818,
    note: "South of Saintfield",
    side: "r",
  },
  {
    name: "Saintfield Main Street",
    lat: 54.474,
    lon: -5.865,
    note: "Five nearby store locations",
    side: "l",
  },
  {
    name: "Ballynahinch",
    lat: 54.4018,
    lon: -5.8977,
    note: "Southwest along A21",
    side: "l",
  },
  {
    name: "Crossgar",
    lat: 54.4024,
    lon: -5.7644,
    note: "Southeast along A7",
    side: "r",
  },
];
