export interface LaundryTariffRow {
  item: string;
  price: string;
  note: string;
}

export interface RepairTariffRow {
  item: string;
  price: string;
  note: string;
}

export interface WorkshopStandard {
  title: string;
  summary: string;
}

export const business = {
  name: "Seeconnell Saddlery Workshop",
  town: "Castlewellan",
  address: "16 Macinish Road, Castlewellan, County Down, BT31 9LT",
  shortAddress: "Castlewellan, County Down · SMS Qualified",
  phone: "07837 783824",
  phoneHref: "tel:+447837783824",
  email: "saddleryworkshop@outlook.com",
  emailHref: "mailto:saddleryworkshop@outlook.com",
  website: "https://equinelaundry-seeconnell.com/",
  websiteLabel: "equinelaundry-seeconnell.com",
  lat: 54.316846,
  lon: -5.964625,
} as const;

export const ssImages = {
  hero: {
    jpg: "/media/concepts/seeconnell-saddlery/saddlery-leather-bench.jpg",
    webp1265: "/media/concepts/seeconnell-saddlery/saddlery-leather-bench-1265.webp",
    webp640: "/media/concepts/seeconnell-saddlery/saddlery-leather-bench-640.webp",
    alt: "Saddler workbench with hand-stitched chestnut bridle leather straps, solid brass buckles, wooden stitching clam, waxed linen thread, beeswax and awls beside a timber window",
    caption:
      "AI visualisation · Hand-stitched bridle leather, solid brass hardware and traditional stitching clam on a saddlery bench.",
  },
  detail: {
    jpg: "/media/concepts/seeconnell-saddlery/clean-turnout-rugs.jpg",
    webp1265: "/media/concepts/seeconnell-saddlery/clean-turnout-rugs-1265.webp",
    webp640: "/media/concepts/seeconnell-saddlery/clean-turnout-rugs-640.webp",
    alt: "Whitewashed stone tack room with freshly washed and air-dried navy, forest green and burgundy turnout rugs folded on slatted timber shelves beside leather bridles on brass hooks",
    caption:
      "AI visualisation · Clean, air-dried turnout rugs folded on slatted shelves alongside oiled leather bridles.",
  },
} as const;

export const workshopSpecs: readonly { label: string; value: string }[] = [
  { label: "Qualification", value: "Society of Master Saddlers Qualified" },
  { label: "Rug Wash", value: "Biodegradable Nikwax® · Rainwater Pre-Wash" },
  { label: "Drying & Turnaround", value: "Air Dried Only · 10 to 14 Days" },
  { label: "Yard Collection", value: "10+ Rugs Across South Down" },
];

export const laundryTariff: readonly LaundryTariffRow[] = [
  {
    item: "Standard Turnout Rug",
    price: "£12",
    note: "Rainwater pre-wash, biodegradable Nikwax® wash and natural air drying.",
  },
  {
    item: "Full Neck Turnout Rug",
    price: "£16",
    note: "Full-length neck and body wash; air dried to protect waterproof membranes.",
  },
  {
    item: "Hand Reproofing",
    price: "£12",
    note: "Applied by hand on washed turnout rugs only, never machine-dosed.",
  },
  {
    item: "Stable Rug",
    price: "£10",
    note: "Deep clean for quilted stable rugs, naturally air dried.",
  },
  {
    item: "Cooler, Fleece or Flysheet",
    price: "£8",
    note: "Gentle wash cycle protecting breathable weaves and fleece pile.",
  },
  {
    item: "Saddlecloth or Numnah",
    price: "£6",
    note: "Bulk discount available on batches of 10 or more.",
  },
  {
    item: "Calf Coats",
    price: "£6",
    note: "Bulk discount available on batches of 10 or more.",
  },
];

export const rugRepairTariff: readonly RepairTariffRow[] = [
  {
    item: "Rug Patches",
    price: "From £4",
    note: "Reinforced outer and lining repairs on washed rugs only for biosecurity.",
  },
  {
    item: "Cross Surcingles",
    price: "£8",
    note: "Heavy-duty webbing and fittings replaced cleanly.",
  },
  {
    item: "Buckles & Clips",
    price: "£3",
    note: "Chest clips, leg strap triggers and belly buckles replaced.",
  },
  {
    item: "Front Straps",
    price: "£4",
    note: "Chest straps renewed and stitched for secure turnout wear.",
  },
];

export const saddleryRepairs: readonly RepairTariffRow[] = [
  {
    item: "Girth Straps",
    price: "£12 each",
    note: "Add £25 if the saddle panel needs to be dropped for access.",
  },
  {
    item: "Long Riding Boot Zips",
    price: "£25 / boot",
    note: "New heavy-duty zips fitted cleanly into long leather riding boots.",
  },
  {
    item: "Rein Billets",
    price: "£10 / rein",
    note: "Worn billets replaced and hand-stitched in matching bridle leather.",
  },
  {
    item: "General Re-stitching",
    price: "£18 / hour",
    note: "Traditional saddle-stitch repairs for tack and everyday yard leatherwork.",
  },
];

export const bespokeItems: readonly WorkshopStandard[] = [
  {
    title: "Bespoke Bridles & Headcollars",
    summary:
      "Individually measured and hand-stitched bridles, yard headcollars and yearling halters cut from quality leather with solid fittings.",
  },
  {
    title: "Plaited Leather Dog Collars",
    summary:
      "Hand-plaited leather collars made on the Castlewellan bench to match working tack and daily countryside wear.",
  },
  {
    title: "Clear Workshop Scope",
    summary:
      "Focused on saddlery repairs, bespoke leatherwork and industrial equine rug laundry. Harness repairs and saddle fitting are not undertaken.",
  },
];

export const washProcessSteps: readonly WorkshopStandard[] = [
  {
    title: "Rainwater Pre-Wash & Biodegradable Nikwax®",
    summary:
      "Heavy mud and hair are lifted in a rainwater pre-wash before industrial washing with biodegradable Nikwax® formulated for technical turnout fabrics.",
  },
  {
    title: "Air Dried, Never Tumble Dried",
    summary:
      "Every rug is air dried naturally on a 10 to 14 day turnaround so taped seams, fills and waterproof coatings are never degraded by tumble heat.",
  },
  {
    title: "Biosecurity & Yard Collection",
    summary:
      "Rug repairs are carried out on washed rugs only to protect yard biosecurity. Collection and delivery is arranged for 10 or more rugs across South Down (£1/mile outside a 10-mile radius), with workshop drop-offs by prior arrangement.",
  },
];

export const catchmentTowns: readonly string[] = [
  "Castlewellan",
  "Newcastle",
  "Ballynahinch",
  "Downpatrick",
  "Dromara",
  "Banbridge",
  "Dromore",
  "Warrenpoint",
  "Newry",
];

export const ssMapMarkers = [
  { name: "Castlewellan", lon: -5.939, lat: 54.259, note: "8 mins · Nearest town", side: "r" as const },
  { name: "Newcastle", lon: -5.891, lat: 54.212, note: "16 mins · Mourne coast", side: "r" as const },
  { name: "Ballynahinch", lon: -5.896, lat: 54.401, note: "15 mins · North Down yards", side: "r" as const },
  { name: "Downpatrick", lon: -5.716, lat: 54.328, note: "22 mins · Lecale", side: "r" as const },
  { name: "Banbridge", lon: -6.268, lat: 54.348, note: "24 mins · A1 corridor", side: "l" as const },
  { name: "Newry", lon: -6.34, lat: 54.176, note: "30 mins · South Down", side: "l" as const },
];
