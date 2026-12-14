export const business = {
  name: "Fastyre",
  shortName: "Fastyre",
  town: "Downpatrick",
  county: "County Down",
  unit: "Unit 19 Down Business Park",
  address: "Unit 19 Down Business Park, 46 Belfast Road, Downpatrick, County Down, BT30 9UP",
  postcode: "BT30 9UP",
  lat: 54.34514,
  lon: -5.73545,
  phone: "028 4461 6556",
  phoneHref: "tel:+442844616556",
  email: "enquiries@fastyre.co.uk",
  emailHref: "mailto:enquiries@fastyre.co.uk",
  website: "https://www.fastyre.co.uk/",
  websiteLabel: "fastyre.co.uk",
  hoursSummary: "Mon–Fri 9:00am – 5:00pm · Sat 9:00am – 12:00pm · Sun closed",
} as const;

export const bayHighlights = [
  "No appointment necessary · Drive straight in",
  "Over 20 years family-run in County Down",
  "New tyres only · Environmental disposal included",
  "Free tyre pressure, safety & wheel alignment checks",
  "Unit 19 Down Business Park, 46 Belfast Road",
] as const;

export interface TyreCategory {
  id: string;
  label: string;
  summary: string;
}

export const vehicleTyreClasses: readonly TyreCategory[] = [
  {
    id: "car-tyres",
    label: "Car Tyres",
    summary:
      "New tyres supplied, fitted and balanced for hatchbacks, saloons and estates across everyday and performance sizes.",
  },
  {
    id: "4x4-suv",
    label: "4×4 & SUV Tyres",
    summary:
      "Road, all-terrain and load-rated 4×4 and SUV fitments suited to County Down lanes and motorway miles.",
  },
  {
    id: "van-tyres",
    label: "Van Tyres",
    summary:
      "Commercial C-rated tyres for tradespeople and local fleets, fitted promptly with no appointment required.",
  },
  {
    id: "trailer-tyres",
    label: "Trailer Tyres",
    summary:
      "Heavy-duty trailer tyres checked for sidewall age, load rating and correct operating pressures.",
  },
  {
    id: "caravan-motorhome",
    label: "Caravan & Motorhome Tyres",
    summary:
      "Touring and motorhome tyre replacements inspected before seasonal trips and long-distance runs.",
  },
  {
    id: "motorbike-tyres",
    label: "Motorbike Tyres",
    summary:
      "Dedicated new motorcycle tyre fitting and balancing handled with care in the Belfast Road workshop.",
  },
] as const;

export interface WorkshopService {
  id: string;
  label: string;
  summary: string;
}

export const workshopServices: readonly WorkshopService[] = [
  {
    id: "laser-alignment",
    label: "Computerised Laser Wheel Alignment",
    summary:
      "Front, rear and 4-wheel computerised laser tracking to eliminate uneven shoulder wear and keep steering centred.",
  },
  {
    id: "puncture-repairs",
    label: "Puncture Repairs",
    summary:
      "Safe internal inspection and permanent vulcanised puncture repair whenever the tread structure permits.",
  },
  {
    id: "wheel-balancing",
    label: "Computerised Wheel Balancing",
    summary:
      "Precision spin balancing for smooth steering at dual-carriageway speeds and longer tyre life.",
  },
  {
    id: "tpms",
    label: "TPMS Servicing & Replacements",
    summary:
      "Tyre Pressure Monitoring System valve service kits, diagnostics and replacement sensors calibrated to your vehicle.",
  },
] as const;

export const freeChecks = [
  {
    title: "Free Tyre Pressure Check",
    detail: "Correct cold pressures for fuel economy & grip",
    body: "Call into Down Business Park at any time during workshop hours to have all four tyres and your spare checked to manufacturer pressure settings.",
  },
  {
    title: "Free Tyre Safety Check",
    detail: "Tread depth, sidewall condition & valve inspection",
    body: "Before a long drive or MOT booking, our fitters inspect every tread groove, shoulder and sidewall so you know exactly where your tyres stand.",
  },
  {
    title: "Free Wheel Alignment Check",
    detail: "Quick bay check for pulling or uneven wear",
    body: "If your steering wheel sits off-centre or edges are feathering, drive in for a free alignment check before committing to a full laser adjustment.",
  },
] as const;

export const quoteServices = [
  {
    id: "new-tyres",
    label: "New Tyre Replacement (pair or set)",
    note: "New tyres only, with balancing and environmental disposal of old casings included.",
  },
  {
    id: "laser-alignment",
    label: "Computerised 4-Wheel Laser Alignment",
    note: "Front, rear and 4-wheel laser geometry adjustment after inspection on our alignment bay.",
  },
  {
    id: "puncture-balancing",
    label: "Puncture Repair & Balancing",
    note: "Internal casing check, safe repair where viable and computerised wheel balancing.",
  },
  {
    id: "tpms",
    label: "TPMS Sensor Service / Replacement",
    note: "Tyre Pressure Monitoring System valve servicing, fault check and sensor replacement.",
  },
  {
    id: "free-check",
    label: "Free Pressure, Safety & Alignment Check",
    note: "Drive straight in for a free tyre pressure, tread safety and wheel alignment inspection.",
  },
] as const;

export const ftImages = {
  hero: {
    jpg: "/media/concepts/fastyre-downpatrick/downpatrick-tyre-bay.jpg",
    webp1265: "/media/concepts/fastyre-downpatrick/downpatrick-tyre-bay-1265.webp",
    webp640: "/media/concepts/fastyre-downpatrick/downpatrick-tyre-bay-640.webp",
    alt: "Clean modern drive-in tyre fitting bay with stacked new car and 4x4 tyres, vehicle lift and bright workshop lighting in Downpatrick",
    caption: "Drive-in tyre bays at Unit 19 Down Business Park, 46 Belfast Road, Downpatrick.",
  },
  detail: {
    jpg: "/media/concepts/fastyre-downpatrick/laser-wheel-alignment.jpg",
    webp1265: "/media/concepts/fastyre-downpatrick/laser-wheel-alignment-1265.webp",
    webp640: "/media/concepts/fastyre-downpatrick/laser-wheel-alignment-640.webp",
    alt: "Close-up of computerised laser wheel alignment equipment and precision alloy wheel calibration in a tyre workshop",
    caption: "Computerised front, rear and 4-wheel laser alignment and TPMS valve servicing.",
  },
} as const;

export const ftMapMarkers = [
  { name: "Downpatrick Centre", lon: -5.7165, lat: 54.3282, note: "4 min south", side: "r" as const },
  { name: "Killyleagh", lon: -5.6531, lat: 54.4008, note: "10 min north-east", side: "r" as const },
  { name: "Crossgar", lon: -5.7642, lat: 54.4015, note: "7 min north-west", side: "l" as const },
  { name: "Ballynahinch", lon: -5.8975, lat: 54.4018, note: "14 min west", side: "l" as const },
];
