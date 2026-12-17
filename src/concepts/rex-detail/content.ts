export interface StudioDiscipline {
  code: string;
  title: string;
  summary: string;
}

export interface StudioCredential {
  metric: string;
  title: string;
  body: string;
}

export const business = {
  name: "REX Detail",
  town: "Crossgar",
  address: "49 Annacloy Road, Annacloy, Crossgar, County Down, BT30 9AQ",
  shortAddress: "Annacloy, Crossgar · GYEON Prime Studio",
  phone: "07834 071 524",
  phoneHref: "tel:+447834071524",
  email: "hello@rexdetail.co.uk",
  emailHref: "mailto:hello@rexdetail.co.uk",
  website: "https://www.rexdetail.co.uk/",
  websiteLabel: "rexdetail.co.uk",
  founded: 2019,
  lat: 54.364585,
  lon: -5.774818,
} as const;

export const rxImages = {
  hero: {
    jpg: "/media/concepts/rex-detail/annacloy-detailing-bay.jpg",
    webp1265: "/media/concepts/rex-detail/annacloy-detailing-bay-1265.webp",
    webp640: "/media/concepts/rex-detail/annacloy-detailing-bay-640.webp",
    alt: "Dark architectural detailing studio bay with overhead hexagonal LED inspection lighting reflecting cleanly across a glossy dark graphite coupe",
    caption:
      "AI visualisation · Dark LED studio bay arranged for precision paintwork inspection and protection.",
  },
  detail: {
    jpg: "/media/concepts/rex-detail/paint-correction-finish.jpg",
    webp1265: "/media/concepts/rex-detail/paint-correction-finish-1265.webp",
    webp640: "/media/concepts/rex-detail/paint-correction-finish-640.webp",
    alt: "Close-up macro view of tight spherical water beading on deep metallic dark blue corrected paintwork coated with ceramic protection",
    caption:
      "AI visualisation · Tight hydrophobic water beading on machine-corrected metallic paintwork.",
  },
} as const;

export const disciplines: readonly StudioDiscipline[] = [
  {
    code: "01",
    title: "Multi-Stage Paint Correction",
    summary:
      "Controlled machine polishing under calibrated studio lighting to remove swirl marks, wash marring and dullness before locking in surface protection.",
  },
  {
    code: "02",
    title: "GYEON Ceramic Coatings",
    summary:
      "Certified GYEON Prime coating installations delivering deep optical clarity, UV resistance and crisp hydrophobic water behaviour tailored to how the vehicle is driven.",
  },
  {
    code: "03",
    title: "Self-Healing Paint Protection Film (PPF)",
    summary:
      "Impact-absorbing, self-healing GYEON PPF installed in Northern Ireland by 1 of 2 certified GYEON PPF installers to guard high-wear panels against stone chips and road grit.",
  },
  {
    code: "04",
    title: "Leather Restoration & Tailored Protection Packages",
    summary:
      "Interior leather care and restoration paired with bespoke protection plans and maintenance guidance built around each vehicle following inspection.",
  },
];

export const credentials: readonly StudioCredential[] = [
  {
    metric: "1 of 3 in NI",
    title: "GYEON Certified Detailer",
    body: "Recognised as one of three GYEON Certified Detailers in Northern Ireland, giving owners access to studio-only GYEON Prime ceramic protection systems.",
  },
  {
    metric: "1 of 2 in NI",
    title: "GYEON PPF Installer",
    body: "One of only two certified GYEON Paint Protection Film installers in Northern Ireland, fitting self-healing film in a clean, light-controlled Annacloy bay.",
  },
  {
    metric: "Est. 2019",
    title: "Quality over Quantity · GYEON Essentials",
    body: "Operating on a focused, unhurried studio schedule since 2019, alongside a walk-in GYEON Essentials reseller counter for safe wash and maintenance products.",
  },
];

export const conditionOptions: readonly string[] = [
  "Brand-New Delivery Protection",
  "Swirl Marks & Light Wash Marring",
  "Weathered Paint & Interior Refresh",
];

export const rxMapMarkers = [
  { name: "Crossgar", lon: -5.764, lat: 54.402, note: "5 mins · A7 north", side: "t" as const },
  { name: "Downpatrick", lon: -5.716, lat: 54.328, note: "8 mins · A7 south", side: "r" as const },
  { name: "Ballynahinch", lon: -5.896, lat: 54.401, note: "12 mins · West", side: "l" as const },
  { name: "Saintfield", lon: -5.833, lat: 54.457, note: "14 mins · Belfast route", side: "l" as const },
  { name: "Killyleagh", lon: -5.654, lat: 54.403, note: "14 mins · Strangford Lough", side: "r" as const },
  { name: "Newcastle", lon: -5.891, lat: 54.212, note: "22 mins · South Down", side: "l" as const },
];
