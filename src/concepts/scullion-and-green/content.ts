export const business = {
  name: "Scullion & Green",
  fullName: "Scullion & Green Solicitors",
  town: "Downpatrick",
  address: "50 St Patricks Avenue, Downpatrick, Co. Down, BT30 6DW",
  phone: "028 4461 6411",
  phoneHref: "tel:+442844616411",
  outOfHours: "077 0715 1141",
  outOfHoursHref: "tel:+447707151141",
  email: "mail@scullionandgreen.com",
  emailHref: "mailto:mail@scullionandgreen.com",
  website: "https://scullionandgreen.com/",
  websiteLabel: "scullionandgreen.com",
  hours: "Monday – Friday, 9:00am – 5:00pm",
  founded: 1984,
  lat: 54.32648,
  lon: -5.71677,
};

export const sgImages = {
  hero: {
    jpg: "/media/concepts/scullion-and-green/downpatrick-georgian-chambers.jpg",
    webp1265: "/media/concepts/scullion-and-green/downpatrick-georgian-chambers-1265.webp",
    webp640: "/media/concepts/scullion-and-green/downpatrick-georgian-chambers-640.webp",
    alt: "Serene Georgian townhouse legal consultation room with tall sash windows, walnut conference table, navy upholstery and bound volumes",
    caption: "AI visualisation · Private consultation chambers in Downpatrick",
  },
  detail: {
    jpg: "/media/concepts/scullion-and-green/walnut-deeds-fountain-pen.jpg",
    webp1265: "/media/concepts/scullion-and-green/walnut-deeds-fountain-pen-1265.webp",
    webp640: "/media/concepts/scullion-and-green/walnut-deeds-fountain-pen-640.webp",
    alt: "Archival cream property deeds tied with crimson-bronze ribbon beside a brass fountain pen, leather notebook and glasses on walnut",
    caption: "AI visualisation · Conveyancing deeds and wills preparation",
  },
};

export interface LegalPractice {
  id: string;
  name: string;
  scope: string;
  summary: string;
}

export const legalPractices: LegalPractice[] = [
  {
    id: "conveyancing",
    name: "Conveyancing & Property Law",
    scope: "Residential, commercial & leases",
    summary:
      "Buying, selling, leasing and transferring residential or commercial property across Northern Ireland with clear milestone updates.",
  },
  {
    id: "wills-estates",
    name: "Wills, Succession & Administration of Estates",
    scope: "Probate, trusts & IHT planning",
    summary:
      "Thoughtfully drafted wills accounting for dependents and Inheritance Tax, estate administration and convenient home visits when preferred.",
  },
  {
    id: "family",
    name: "Family Matters",
    scope: "Led by Nicola Burns",
    summary:
      "Compassionate, discreet representation in divorce, separation, child residence and contact arrangements, and family home ownership.",
  },
  {
    id: "litigation-criminal",
    name: "Criminal Matters, Litigation & Judicial Review",
    scope: "Court representation & Legal Aid",
    summary:
      "Dedicated advocacy across criminal defence, civil litigation, judicial review and Legal Aid eligibility advice.",
  },
  {
    id: "commercial-licensing",
    name: "Commercial Services & Liquor Licensing",
    scope: "Northern Ireland businesses & hospitality",
    summary:
      "Practical commercial legal advice alongside Northern Ireland liquor licensing applications, renewals and transfers.",
  },
];

export const clientCommitments = [
  {
    title: "Free initial 30-minute appointment",
    detail: "Discuss your legal position clearly at no charge for your first 30-minute consultation before instructing us.",
  },
  {
    title: "Home & workplace visits across NI",
    detail: "Balancing family, mobility or work commitments can be difficult; we regularly arrange home and work visits across Northern Ireland.",
  },
  {
    title: "Out-of-hours telephone support",
    detail: "Alongside our St Patrick's Avenue office hours (Mon–Fri 9am–5pm), urgent enquiries can reach 077 0715 1141.",
  },
];

export const sgMapMarkers = [
  { name: "Downpatrick Courthouse", lat: 54.3278, lon: -5.7145 },
  { name: "Down Cathedral", lat: 54.3267, lon: -5.7204 },
  { name: "Strangford", lat: 54.3712, lon: -5.5561 },
  { name: "Crossgar", lat: 54.4018, lon: -5.7644 },
];
