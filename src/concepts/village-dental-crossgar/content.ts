export const business = {
  name: "The Village Dental Practice",
  town: "Crossgar",
  address: "33 Downpatrick Street, Crossgar, Co. Down, BT30 9EA",
  phone: "028 4483 0111",
  phoneHref: "tel:+442844830111",
  email: "thevillagedentalpractice@live.com",
  emailHref: "mailto:thevillagedentalpractice@live.com",
  website: "https://www.vdpcrossgar.co.uk/",
  websiteLabel: "vdpcrossgar.co.uk",
  lat: 54.39619,
  lon: -5.76111,
};

export const vdImages = {
  hero: {
    jpg: "/media/concepts/village-dental-crossgar/crossgar-daylight-dental-suite.jpg",
    webp1265: "/media/concepts/village-dental-crossgar/crossgar-daylight-dental-suite-1265.webp",
    webp640: "/media/concepts/village-dental-crossgar/crossgar-daylight-dental-suite-640.webp",
    alt: "Calm sunlit boutique dental treatment room with an ergonomic ivory chair, pale oak cabinetry and soft eucalyptus accent wall",
    caption: "AI visualisation · Calm daylight treatment suite on Downpatrick Street, Crossgar",
  },
  detail: {
    jpg: "/media/concepts/village-dental-crossgar/calm-dental-consultation-reception.jpg",
    webp1265: "/media/concepts/village-dental-crossgar/calm-dental-consultation-reception-1265.webp",
    webp640: "/media/concepts/village-dental-crossgar/calm-dental-consultation-reception-640.webp",
    alt: "Welcoming village dental reception corner with fluted pale oak desk, stoneware vase of fresh eucalyptus and oatmeal armchairs in soft daylight",
    caption: "AI visualisation · Reception and patient consultation space in Crossgar",
  },
};

export const clinicians = [
  {
    name: "Dr Orla McCormick (BDS)",
    role: "Principal Dentist · GDC 80522",
    bio: "Originally from Crossgar and a 2002 Glasgow University graduate, Orla opened The Village Dental Practice in July 2009 after NHS and private practice in Glasgow and Donaghadee.",
  },
  {
    name: "Dr Fiona McClelland (BDS)",
    role: "Associate Dentist · GDC 228074",
    bio: "From Ballynahinch and a 2012 Newcastle University graduate, Fiona is a member of SAAD with a special interest in supporting young and nervous patients.",
  },
  {
    name: "Dr Emily Howard (BDS Hons PGDIP)",
    role: "Associate Dentist",
    bio: "Graduated with honours from Queen's University Belfast in 2022, delivering calm preventative and restorative care for local families.",
  },
];

export const treatments = [
  {
    name: "Dental Check-Ups & Screening",
    note: "Comprehensive checks of teeth, gums and soft tissues including routine mouth cancer screening at every visit.",
  },
  {
    name: "Hygiene & Gum Health",
    note: "Preventative hygiene maintenance and gum disease treatment supporting lifelong oral health.",
  },
  {
    name: "Restorative Care",
    note: "Composite and amalgam fillings, root canal treatment, crowns, bridges and custom dentures.",
  },
  {
    name: "Whitening & Cosmetic Dentistry",
    note: "Safe dentist-led teeth whitening and natural cosmetic enhancements with itemised written treatment estimates.",
  },
  {
    name: "Nervous Patient Care",
    note: "Unhurried appointments tailored for anxious adults and children across Crossgar and Downpatrick.",
  },
  {
    name: "Facial Aesthetics & Hyperhidrosis",
    note: "Clinician-delivered anti-wrinkle and hyperhidrosis treatments following consultation.",
  },
];

export interface CareOption {
  id: string;
  name: string;
  monthly: number;
  summary: string;
  detail: string;
}

export const careOptions: CareOption[] = [
  {
    id: "membership",
    name: "Practice Plan Membership (£13.00 / mo)",
    monthly: 13.0,
    summary: "1 routine check-up + 1 hygiene visit per year, 20% off standard treatments.",
    detail: "Includes worldwide dental emergency assistance; children under 18 may be seen under NHS (conditions apply).",
  },
  {
    id: "membership-plus",
    name: "Practice Plan Membership Plus (£17.50 / mo)",
    monthly: 17.5,
    summary: "2 routine check-ups + 2 hygiene visits per year, 20% off standard treatments.",
    detail: "Twice-yearly preventative cover plus 20% off standard treatments and worldwide emergency cover.",
  },
  {
    id: "new-patient",
    name: "New Adult Patient Check-Up",
    monthly: 0,
    summary: "Pay-as-you-go consultation with an itemised personal treatment estimate.",
    detail: "Welcoming new adult patients from Crossgar, Downpatrick and surrounding villages.",
  },
  {
    id: "cosmetic",
    name: "Teeth Whitening or Cosmetic Consultation",
    monthly: 0,
    summary: "Discuss whitening, crowns, composite bonding or facial aesthetics with our dentists.",
    detail: "Written fee estimate provided after clinical assessment before any treatment begins.",
  },
];

export const vdMapMarkers = [
  { name: "Downpatrick", lat: 54.3272, lon: -5.7161 },
  { name: "Killyleagh", lat: 54.4021, lon: -5.6531 },
  { name: "Saintfield", lat: 54.4601, lon: -5.8342 },
  { name: "Ballynahinch", lat: 54.4023, lon: -5.8959 },
];
