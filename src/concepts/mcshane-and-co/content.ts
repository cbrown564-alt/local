import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export interface OfficeLocation {
  id: "newry" | "kilkeel";
  town: string;
  label: string;
  address: string;
  postcode: string;
  phone: string;
  phoneHref: string;
  lat: number;
  lon: number;
  note: string;
}

export interface PracticeArea {
  num: string;
  title: string;
  category: string;
  summary: string;
}

export interface RouterOption {
  id: string;
  label: string;
  guidance: string;
}

export const business = {
  name: "McShane & Co",
  fullName: "McShane & Co Solicitors",
  town: "Newry",
  founded: "1973",
  motto: "McShanes, taking care of things.",
  email: "info@mcshaneandco.com",
  website: "https://www.mcshaneandco.com/",
  websiteLabel: "mcshaneandco.com",
  primaryPhone: "+44 (0) 28 3026 6611",
  primaryPhoneHref: "tel:+442830266611",
  primaryAddress: "34 Hill Street, Newry, Co. Down, BT34 1AR",
  lat: 54.174436,
  lon: -6.338558,
} as const;

export const offices: readonly OfficeLocation[] = [
  {
    id: "newry",
    town: "Newry",
    label: "Newry Chambers, 34 Hill Street, BT34 1AR",
    address: "34 Hill Street, Newry, Co. Down, BT34 1AR",
    postcode: "BT34 1AR",
    phone: "+44 (0) 28 3026 6611",
    phoneHref: "tel:+442830266611",
    lat: 54.174436,
    lon: -6.338558,
    note: "Georgian chambers on Hill Street serving Newry, Mourne and cross-border clients across Northern Ireland and the Republic of Ireland.",
  },
  {
    id: "kilkeel",
    town: "Kilkeel",
    label: "Kilkeel Office, 17A The Square, BT34 4AA",
    address: "17A The Square, Kilkeel, Co. Down, BT34 4AA",
    postcode: "BT34 4AA",
    phone: "+44 (0) 28 4176 2445",
    phoneHref: "tel:+442841762445",
    lat: 54.0604,
    lon: -6.0046,
    note: "Mourne coast office in The Square for local consultations, property conveyancing, wills and family law appointments.",
  },
];

export const mcsImages = {
  hero: {
    jpg: "/media/concepts/mcshane-and-co/newry-hill-street-georgian-law-chambers.jpg",
    webp1265: "/media/concepts/mcshane-and-co/newry-hill-street-georgian-law-chambers-1265.webp",
    webp640: "/media/concepts/mcshane-and-co/newry-hill-street-georgian-law-chambers-640.webp",
    alt: "Georgian legal chambers consultation room with tall sash windows, dark timber panelling, reference volumes and a quiet client table.",
    caption: "AI-generated visualisation · Georgian legal chambers consultation room, Hill Street, Newry.",
  },
  detail: {
    jpg: "/media/concepts/mcshane-and-co/conveyancing-legal-brief-desk-study.jpg",
    webp1265: "/media/concepts/mcshane-and-co/conveyancing-legal-brief-desk-study-1265.webp",
    webp640: "/media/concepts/mcshane-and-co/conveyancing-legal-brief-desk-study-640.webp",
    alt: "Close desk study of bound property deeds, conveyancing correspondence and fountain pen on dark solicitor timber.",
    caption: "AI-generated visualisation · Conveyancing deeds and legal correspondence desk study.",
  },
} as const;

export const practiceAreas: readonly PracticeArea[] = [
  {
    num: "01",
    title: "Residential Property",
    category: "Property",
    summary:
      "Buying and selling homes across Northern Ireland and the Republic of Ireland, with written fee quotations provided from the outset.",
  },
  {
    num: "02",
    title: "Personal Injury",
    category: "Litigation",
    summary:
      "Clear, practical representation for accidents and clinical negligence claims, backed by regular case progress reviews.",
  },
  {
    num: "03",
    title: "Wills, Enduring Powers of Attorney & Trusts",
    category: "Private Client",
    summary:
      "Thoughtful estate planning, drafting of wills, enduring powers of attorney and family trusts tailored to your circumstances.",
  },
  {
    num: "04",
    title: "Administration of Estates",
    category: "Private Client",
    summary:
      "Careful, measured guidance for executors and families through probate, letters of administration and estate distribution.",
  },
  {
    num: "05",
    title: "Family Law",
    category: "Family",
    summary:
      "Discreet, constructive advice on divorce, separation, financial settlements, children's arrangements and domestic violence protection.",
  },
  {
    num: "06",
    title: "Commercial Property",
    category: "Commercial",
    summary:
      "Buying, selling, leasing and refinancing commercial premises and development land on both sides of the border.",
  },
  {
    num: "07",
    title: "Commercial Disputes",
    category: "Commercial",
    summary:
      "Strategic dispute resolution and litigation for businesses, directors, partnerships and contractual disagreements.",
  },
  {
    num: "08",
    title: "Company & Employment Advice",
    category: "Commercial",
    summary:
      "Ongoing corporate, governance and workplace employment counsel for employers, senior executives and employees.",
  },
  {
    num: "09",
    title: "Licensing",
    category: "Regulatory",
    summary:
      "Applications, renewals and transfers for hospitality, entertainment and intoxicating liquor licences.",
  },
  {
    num: "10",
    title: "Criminal Representation",
    category: "Advocacy",
    summary:
      "Experienced representation and advice for police station interviews, magistrates' courts and higher criminal proceedings.",
  },
  {
    num: "11",
    title: "Defamation & Privacy",
    category: "Media & Reputation",
    summary:
      "Measured protection of personal and corporate reputation, defamation advice and privacy remedies.",
  },
];

export const routerAreas: readonly RouterOption[] = [
  {
    id: "Residential Property",
    label: "Residential Property",
    guidance: "Written fee quotation provided before you instruct us for buying or selling.",
  },
  {
    id: "Wills & Estate Planning",
    label: "Wills & Estate Planning",
    guidance: "Covers wills, enduring powers of attorney, trusts and administration of estates.",
  },
  {
    id: "Family Law",
    label: "Family Law",
    guidance: "Confidential consultation with a dedicated named solicitor on separation, children or protection matters.",
  },
  {
    id: "Personal Injury",
    label: "Personal Injury",
    guidance: "Assessment for accident and clinical negligence claims with regular case progress reviews.",
  },
  {
    id: "Commercial & Employment",
    label: "Commercial & Employment",
    guidance: "Commercial property, business disputes, company matters, employment advice, defamation and privacy.",
  },
  {
    id: "Licensing & Criminal",
    label: "Licensing & Criminal",
    guidance: "Prompt guidance on licensing applications, renewals and criminal court representation.",
  },
];

export const jurisdictions = [
  "Northern Ireland",
  "Republic of Ireland",
  "Cross-border NI & ROI",
] as const;

export const standardsPillars = [
  {
    title: "Dual-Jurisdiction Practice",
    summary:
      "Qualified and licensed to practise in both Northern Ireland and the Republic of Ireland, allowing one firm to handle cross-border property, commercial and family instructions smoothly.",
  },
  {
    title: "ISO EN 9001 Quality Standard",
    summary:
      "The first law firm in Northern Ireland to achieve the ISO EN 9001 quality standard, reflecting disciplined file management and clear client communication.",
  },
  {
    title: "Dedicated Named Solicitor",
    summary:
      "Every client works directly with a dedicated named solicitor supported by regular case progress reviews and written fee quotations for residential conveyancing.",
  },
] as const;

export const mcsMapMarkers: MapMarker[] = [
  { name: "Kilkeel Office", lon: -6.0046, lat: 54.0604, note: "17A The Square · 30 min", side: "l" },
  { name: "Warrenpoint", lon: -6.251, lat: 54.101, note: "12 min via A2", side: "r" },
  { name: "Rostrevor", lon: -6.197, lat: 54.101, note: "18 min via A2", side: "t" },
  { name: "Banbridge", lon: -6.269, lat: 54.349, note: "18 min via A1", side: "r" },
  { name: "Dundalk Corridor", lon: -6.355, lat: 54.045, note: "Cross-border A1/N1", side: "l" },
];
