import type { MapMarker } from "../_shell/LocalAreaMap.astro";
import type { MorphState } from "../_shell/StateMorphStage.astro";

export const SK_CONTACT = {
  businessName: "SOAK Seaweed Baths",
  owner: "Dermot Devine",
  town: "Newcastle",
  address: "5–7 South Promenade, Newcastle, Co. Down, BT33 0EX",
  shortAddress: "5–7 South Promenade, Newcastle",
  parkingNote: "Free car park directly opposite premises",
  phone: "028 4372 6002",
  phoneHref: "tel:02843726002",
  email: "info@soakseaweedbaths.co.uk",
  emailHref: "mailto:info@soakseaweedbaths.co.uk",
  enquiryTo: "SOAK Seaweed Baths (info@soakseaweedbaths.co.uk)",
  lat: 54.202476,
  lon: -5.891812,
  mapsHref: "https://www.google.com/maps/search/?api=1&query=54.202476,-5.891812",
} as const;

export const SK_ATMOSPHERE_STATES: MorphState[] = [
  {
    id: "bath-morning",
    label: "Coastal Morning",
    sublabel: "Clear Dundrum Bay daylight across quiet bathing slate and warm cedar",
    src: "/media/concepts/soak-seaweed-baths/bath-morning.webp",
  },
  {
    id: "bath-steam",
    label: "Hot Seaweed Infusion",
    sublabel: "Steaming hot seawater steeped with hand-harvested Atlantic kelp",
    src: "/media/concepts/soak-seaweed-baths/bath-steam.webp",
  },
  {
    id: "bath-evening",
    label: "Evening Sanctuary",
    sublabel: "Candlelit coastal stillness open until 20:00 on Monday, Friday and Saturday",
    src: "/media/concepts/soak-seaweed-baths/bath-evening.webp",
  },
];

export const SK_RITUAL_STEPS = [
  {
    step: "01",
    label: "Step One",
    title: "Personal Steam Cabinet",
    body: "Unwind in your own private steam cabinet with your choice of music, gently warming muscles and opening the pores before your soak.",
  },
  {
    step: "02",
    label: "Step Two",
    title: "Hot Seawater & Atlantic Kelp",
    body: "Ease into a deep hot seawater bath steeped with hand-harvested, mineral-rich seaweed naturally packed with vitamins A to K.",
  },
  {
    step: "03",
    label: "Step Three",
    title: "Freshwater Jet Spa Shower",
    body: "Close the pores and step out feeling restorative calm under an invigorating freshwater jet spa shower inside your private room.",
  },
] as const;

export const SK_HOURS = [
  { day: "Monday", hours: "11:30 – 20:00" },
  { day: "Friday", hours: "11:30 – 20:00" },
  { day: "Saturday", hours: "11:30 – 20:00" },
] as const;

export interface TreatmentOption {
  id: string;
  label: string;
  categoryTag: string;
  summary: string;
  prepGuidance: string;
  productNote: string;
}

export const SK_TREATMENTS: TreatmentOption[] = [
  {
    id: "seaweed-bath",
    label: "Seaweed Baths",
    categoryTag: "Signature 3-Step Ritual",
    summary:
      "The authentic SOAK bathhouse ritual across our six private rooms: personal steam cabinet with your own music, deep hot seawater and hand-harvested seaweed bath, and freshwater jet spa shower.",
    prepGuidance:
      "Arrive a few minutes ahead using the free car park opposite 5–7 South Promenade. Bring swimwear if you prefer to wear it, or enjoy full privacy in your own room; bring a playlist on your phone for the steam cabinet.",
    productNote:
      "Irish handmade natural seaweed skincare and bath infusions used in our rooms are also available in the bathhouse shop.",
  },
  {
    id: "massage",
    label: "Massage",
    categoryTag: "Holistic All-Seaweed Therapy",
    summary:
      "Restorative body massage using nourishing marine-infused oils, tailored to release tension after coastal walks beneath the Mournes.",
    prepGuidance:
      "Let our team know any areas of tightness or pressure preferences when confirming your appointment. Free parking sits directly across South Promenade.",
    productNote:
      "Ask in the treatment rooms about Irish handmade natural seaweed oils to continue recovery at home.",
  },
  {
    id: "face",
    label: "For Your Face",
    categoryTag: "Revitalising Seaweed Facials",
    summary:
      "Mineral-rich revitalising facials harnessing natural Atlantic kelp vitamins A to K to hydrate, calm and refresh weather-exposed skin.",
    prepGuidance:
      "Arrive with clean skin if convenient and let us know of any sensitivities when we confirm your session. Easy parking is opposite the promenade entrance.",
    productNote:
      "Explore our Irish handmade natural seaweed facial range in the Newcastle shop after your treatment.",
  },
  {
    id: "feet",
    label: "For Your Feet",
    categoryTag: "Coastal Foot Ritual",
    summary:
      "Soothing mineral care designed to revive tired feet and ankles, ideal after tackling Slieve Donard or walking the Dundrum Bay shoreline.",
    prepGuidance:
      "Wear relaxed, easy-to-slip-off footwear so you can head straight back along South Promenade feeling light on your feet.",
    productNote:
      "Irish handmade natural seaweed balms and soak blends are stocked at reception.",
  },
  {
    id: "maternity",
    label: "Maternity",
    categoryTag: "Gentle Expectant Care",
    summary:
      "Thoughtfully adapted holistic treatments created for expectant mothers seeking calm, comfort and gentle mineral nourishment.",
    prepGuidance:
      "Please share your stage of pregnancy in the booking enquiry so our therapists can prepare the most comfortable positioning and water temperature for you.",
    productNote:
      "Gentle Irish handmade natural seaweed body care is available to view in the shop.",
  },
  {
    id: "wraps-exfoliation",
    label: "Wraps & Exfoliation",
    categoryTag: "Mineral Body Conditioning",
    summary:
      "Full-body seaweed wraps and natural coastal exfoliation treatments to buff away dryness and replenish skin with marine minerals.",
    prepGuidance:
      "Wear loose, comfortable layers for afterwards and avoid applying heavy body lotions immediately before arrival.",
    productNote:
      "Take home Irish handmade natural seaweed scrubs and salts from our treatment rooms and shop.",
  },
  {
    id: "packages",
    label: "Packages",
    categoryTag: "Combined Bath & Holistic Spa",
    summary:
      "Pair the three-step hot seaweed bath with holistic face, foot, wrap or massage treatments for an unhurried coastal retreat.",
    prepGuidance:
      "Allow extra unhurried time on South Promenade; free car parking is directly opposite so there is no rush returning to your vehicle.",
    productNote:
      "Packages also make memorable SOAK Gift Vouchers, with Irish handmade seaweed products available to gift alongside.",
  },
];

export const SK_TREATMENT_PILLARS = [
  "Seaweed Baths",
  "Massage",
  "For Your Face",
  "For Your Feet",
  "Maternity",
  "Wraps",
  "Exfoliation",
  "Packages",
] as const;

export const SK_MAP_MARKERS: MapMarker[] = [
  {
    name: "Slieve Donard",
    lat: 54.1803,
    lon: -5.9208,
    note: "Trailhead minutes from South Promenade",
    side: "l",
  },
  {
    name: "Dundrum",
    lat: 54.2591,
    lon: -5.8442,
    note: "~8 min north on A2",
    side: "r",
  },
  {
    name: "Castlewellan",
    lat: 54.2594,
    lon: -5.9395,
    note: "~10 min inland via A50",
    side: "l",
  },
  {
    name: "Annalong",
    lat: 54.1092,
    lon: -5.9034,
    note: "~12 min south along the A2 coast",
    side: "r",
  },
];
