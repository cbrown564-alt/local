export const business = {
  name: "Erth Engineering",
  town: "Seaforde",
  address: "22 Dunnanew Road, Seaforde, Downpatrick, Co. Down, BT30 8PJ",
  phone: "07803 950333",
  phoneHref: "tel:+447803950333",
  officePhone: "028 44 811211",
  officePhoneHref: "tel:+442844811211",
  salesPhone: "028 44 811992",
  salesPhoneHref: "tel:+442844811992",
  irelandPhone: "+353 87 291 2286",
  irelandPhoneHref: "tel:+353872912286",
  email: "sales@erthengineering.co.uk",
  emailHref: "mailto:sales@erthengineering.co.uk",
  officeEmail: "office@erthengineering.co.uk",
  website: "https://www.erthengineering.co.uk/",
  websiteLabel: "erthengineering.co.uk",
  lat: 54.32454,
  lon: -5.82879,
  founded: 1997,
};

export const eeImages = {
  hero: {
    jpg: "/media/concepts/erth-engineering/seaforde-agriseeder-pasture.jpg",
    webp1265: "/media/concepts/erth-engineering/seaforde-agriseeder-pasture-1265.webp",
    webp640: "/media/concepts/erth-engineering/seaforde-agriseeder-pasture-640.webp",
    alt: "Forest-green direct seed drill working across County Down pasture with rolling drumlins and the Mourne Mountains on the horizon",
    caption: "AI visualisation · Direct seeding across County Down grassland",
  },
  detail: {
    jpg: "/media/concepts/erth-engineering/panbuster-steel-tines-workshop.jpg",
    webp1265: "/media/concepts/erth-engineering/panbuster-steel-tines-workshop-1265.webp",
    webp640: "/media/concepts/erth-engineering/panbuster-steel-tines-workshop-640.webp",
    alt: "Close-up of powder-coated forest-green steel subsoiler tine legs, coulter discs and hydraulic rams inside a fabrication workshop",
    caption: "AI visualisation · Heavy-duty subsoiler legs and steel fabrication",
  },
};

export interface MachineRange {
  id: string;
  name: string;
  scope: string;
  summary: string;
  models: string[];
  benefit: string;
}

export const machineRanges: MachineRange[] = [
  {
    id: "agriseeder",
    name: "Agriseeder Direct Seed Drill",
    scope: "Grassland & arable direct drilling",
    summary:
      "Originated as a grass drill in 2014 and evolved into a multifunctional direct drill establishing crops with minimal soil disturbance.",
    models: [
      "Agriseeder E-Series",
      "Agriseeder Pro / Pro X Series",
      "Agriseeder Folding",
    ],
    benefit: "Lower fuel usage, less labour and strong root establishment without inversion.",
  },
  {
    id: "grass-panbuster",
    name: "Grass Panbuster Subsoiler",
    scope: "Pasture drainage & compaction relief",
    summary:
      "Lifts compacted sub-surface pans cleanly beneath established swards to restore soil aeration, drainage and grass yield.",
    models: [
      "Panbuster X",
      "Compact / Eco Panbuster",
      "Shearbolt Panbuster",
    ],
    benefit: "Restores soil fertility and drainage while keeping the surface level.",
  },
  {
    id: "arable-panbuster",
    name: "Arable Panbuster & Panbuster Drill",
    scope: "Arable tillage & modular single-pass",
    summary:
      "Heavy arable subsoilers and the modular Panbuster Drill combining twenty years of Panbuster and Agriseeder engineering.",
    models: [
      "3 Leg Arable Panbuster",
      "V Form 5 Leg Arable Panbuster",
      "Panbuster LD Toolbar",
      "Modular Panbuster Drill",
    ],
    benefit: "Ultra-low power demand with lower capital and single-pass establishment.",
  },
  {
    id: "complementary",
    name: "Disk Aerator, Front Harrow & Press",
    scope: "Supporting soil conditioning",
    summary:
      "Purpose-built County Down implements engineered to work solo or paired ahead of drills and subsoilers in varied soil conditions.",
    models: ["Disk Aerator", "Front Harrow", "Front Press"],
    benefit: "Practical, durable soil conditioning built for farmers and contractors.",
  },
];

export const exportRegions = [
  { region: "UK & Ireland", detail: "Direct factory support from Seaforde plus local and national distributors." },
  { region: "Mainland Europe", detail: "Active distributor network spanning France, Spain and the Netherlands." },
  { region: "Southern Hemisphere & Americas", detail: "Working in pastures across Australia, New Zealand, Chile and Canada." },
];

export const eeMapMarkers = [
  { name: "Seaforde", lat: 54.3106, lon: -5.8398 },
  { name: "Clough", lat: 54.2903, lon: -5.8364 },
  { name: "Downpatrick", lat: 54.3272, lon: -5.7161 },
  { name: "Newcastle", lat: 54.2139, lon: -5.889 },
];
