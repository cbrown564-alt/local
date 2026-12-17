import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "George Graham & Sons",
  fullName: "George Graham & Sons Estate Agents",
  town: "Annalong",
  address: "230 Head Road, Annalong, Co. Down, BT34 4RJ",
  phone: "028 4176 4242",
  phoneHref: "tel:+442841764242",
  email: "info@georgegrahamandsons.co.uk",
  emailHref: "mailto:info@georgegrahamandsons.co.uk",
  website: "https://www.georgegrahamandsons.co.uk/",
  websiteLabel: "georgegrahamandsons.co.uk",
  experience: "Over 20 years serving Annalong, Kilkeel, Cranfield and the wider Mourne area",
  lat: 54.13166,
  lon: -5.93328,
};

export const ggImages = {
  hero: {
    jpg: "/media/concepts/george-graham-and-sons/mourne-coast-stone-home.jpg",
    webp1265: "/media/concepts/george-graham-and-sons/mourne-coast-stone-home-1265.webp",
    webp640: "/media/concepts/george-graham-and-sons/mourne-coast-stone-home-640.webp",
    alt: "Granite-built coastal residence overlooking the Irish Sea with the Mourne Mountains rising behind stone-walled gardens in warm evening light",
    caption: "AI visualisation · Coastal stone home along the Mourne shore",
  },
  detail: {
    jpg: "/media/concepts/george-graham-and-sons/coastal-key-handover-table.jpg",
    webp1265: "/media/concepts/george-graham-and-sons/coastal-key-handover-table-1265.webp",
    webp640: "/media/concepts/george-graham-and-sons/coastal-key-handover-table-640.webp",
    alt: "Rolled architectural floorplans tied with twine beside brass house keys on a woven leather fob, a linen notebook, brass compass and mug of tea by a window looking out onto stone-walled Mourne fields",
    caption: "AI visualisation · Valuation plans and completion key handover in Annalong",
  },
};

export interface PropertyDepartment {
  num: string;
  name: string;
  summary: string;
  focus: string;
}

export const propertyDepartments: PropertyDepartment[] = [
  {
    num: "01",
    name: "Residential Sales",
    summary:
      "Honest market appraisals, local photography and attentive sales progression for detached houses, chalet bungalows, semi-detached bungalows and coastal cottages across Mourne.",
    focus: "Annalong, Kilkeel, Cranfield and surrounding townlands",
  },
  {
    num: "02",
    name: "Lettings & Rentals",
    summary:
      "Practical tenant matching and straightforward residential rental guidance for local landlords and households relocating along the Mourne coast.",
    focus: "Private homes, village terraces and family rentals",
  },
  {
    num: "03",
    name: "Commercial Property",
    summary:
      "Sales and leasing support for high-street premises, workshops, storage units and business properties throughout South Down.",
    focus: "Town-centre units and local commercial premises",
  },
  {
    num: "04",
    name: "Land & Sites",
    summary:
      "Marketing building sites, coastal plots and agricultural land with clear boundaries, planning context and grounded local knowledge.",
    focus: "Coastal sites, rural plots and agricultural parcels",
  },
  {
    num: "05",
    name: "New Homes & Holiday / Park Homes",
    summary:
      "Dedicated guidance for new-build purchasers and buyers seeking coastal retreats and holiday park homes around Cranfield and the Mourne shoreline.",
    focus: "New developments and Cranfield holiday park homes",
  },
  {
    num: "06",
    name: "Mortgage Guidance",
    summary:
      "Plain-spoken signposting and coordination alongside your sale or purchase so financing milestones stay aligned from offer through to key handover.",
    focus: "First-time buyers, home movers and coastal purchasers",
  },
];

export interface MarketGuideExample {
  address: string;
  area: string;
  category: string;
  guide: string;
}

export const marketGuideExamples: MarketGuideExample[] = [
  {
    address: "33 Church Meadows",
    area: "Kilkeel",
    category: "Residential home",
    guide: "£185,000",
  },
  {
    address: "26 Dunnaval Road",
    area: "Kilkeel",
    category: "Detached rural home",
    guide: "£249,500",
  },
  {
    address: "33 Main Street",
    area: "Annalong",
    category: "Village residence",
    guide: "£190,000",
  },
  {
    address: "Cranfield Park Homes",
    area: "Cranfield",
    category: "Holiday & park homes",
    guide: "From £120,000",
  },
];

export interface EnquiryOption {
  id: string;
  label: string;
  detail: string;
  nextStep: string;
}

export const enquiryOptions: EnquiryOption[] = [
  {
    id: "valuation",
    label: "Book a Free Valuation",
    detail: "No-obligation home, site or land appraisal",
    nextStep: "We arrange a visit to your property and share comparable recent Mourne sales.",
  },
  {
    id: "buying",
    label: "Buying in Mourne",
    detail: "Detached houses, bungalows and village homes",
    nextStep: "We register your criteria and notify you of suitable homes coming to market.",
  },
  {
    id: "lettings",
    label: "Renting or Landlord Lettings",
    detail: "Residential rentals and landlord advice",
    nextStep: "We review current availability or discuss letting options for your property.",
  },
  {
    id: "land-commercial",
    label: "Land, Sites & Commercial",
    detail: "Coastal sites, rural plots and business premises",
    nextStep: "We discuss acreage, planning status or commercial requirements directly.",
  },
  {
    id: "holiday-park",
    label: "Holiday & Park Homes",
    detail: "Cranfield retreats and coastal park homes",
    nextStep: "We share current coastal park home availability and viewing times.",
  },
];

export const ggMapMarkers: MapMarker[] = [
  { name: "Annalong Harbour", lon: -5.9012, lat: 54.1072, note: "5 min south", side: "r" },
  { name: "Silent Valley", lon: -6.0002, lat: 54.1376, note: "10 min inland", side: "l" },
  { name: "Kilkeel", lon: -5.9936, lat: 54.0598, note: "14 min south", side: "l" },
  { name: "Cranfield", lon: -6.0685, lat: 54.0226, note: "20 min SW", side: "l" },
  { name: "Newcastle", lon: -5.8898, lat: 54.2122, note: "12 min north", side: "r" },
];
