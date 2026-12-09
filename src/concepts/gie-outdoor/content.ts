import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const GIE_CONTACT = {
  businessName: "GIE Outdoor Furniture",
  address: "81 Glassdrummond Road, Crossmaglen, Newry, Co. Down, BT35 9DY",
  shortAddress: "81 Glassdrummond Road, Crossmaglen, BT35 9DY",
  phoneNi: "028 3086 1678",
  phoneNiHref: "tel:+442830861678",
  phoneRoi: "048 3086 1678",
  phoneRoiHref: "tel:04830861678",
  email: "orders@gieireland.com",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=81+Glassdrummond+Road+Crossmaglen+Newry+BT35+9DY",
} as const;

export interface RattanSet {
  id: string;
  tabLabel: string;
  name: string;
  price: string;
  usageLabel: string;
  summary: string;
  detail: string;
  guideWidthM: number;
  guideDepthM: number;
  ledger: Array<{ label: string; value: string }>;
}

export const GIE_RATTAN_SETS: RattanSet[] = [
  {
    id: "palma",
    tabLabel: "Palma Bistro (£370)",
    name: "Palma Rattan Bistro Set",
    price: "£370",
    usageLabel: "Morning coffee for two",
    summary: "Compact two-seat patio and balcony bistro set in real rattan.",
    detail:
      "Built for smaller terraces, courtyards and sunlit balconies where two comfortable assembled chairs and a neat table fit without crowding the space.",
    guideWidthM: 2.0,
    guideDepthM: 2.0,
    ledger: [
      { label: "Published price", value: "£370" },
      { label: "Layout", value: "Compact 2-seat patio or balcony bistro set" },
      { label: "Build standard", value: "Real rattan weave on an aluminium frame" },
      { label: "Included", value: "Assembled chairs, cushions included and free all-Ireland delivery" },
    ],
  },
  {
    id: "rivera",
    tabLabel: "Rivera Sofa (£770)",
    name: "Rivera Rattan Sofa Set",
    price: "£770",
    usageLabel: "Relaxed lounge",
    summary: "Relaxed outdoor lounge seating designed for unhurried afternoons.",
    detail:
      "A welcoming sofa-led patio arrangement for reading, conversation and weekend gatherings, supplied with cushions included and chairs ready assembled.",
    guideWidthM: 3.0,
    guideDepthM: 2.6,
    ledger: [
      { label: "Published price", value: "£770" },
      { label: "Layout", value: "Relaxed outdoor lounge seating set" },
      { label: "Build standard", value: "Real rattan weave on an aluminium frame" },
      { label: "Included", value: "Assembled chairs, cushions included and free all-Ireland delivery" },
    ],
  },
  {
    id: "maldives",
    tabLabel: "Maldives Corner (£1,200)",
    name: "Maldives Rattan Corner Sofa / Dining Set",
    price: "£1,200",
    usageLabel: "Corner lounge & dining",
    summary: "Versatile corner lounge and outdoor dining set for social patios.",
    detail:
      "Combines corner lounging with generous table seating so one patio footprint covers daytime relaxation and evening meals outdoors.",
    guideWidthM: 3.4,
    guideDepthM: 3.2,
    ledger: [
      { label: "Published price", value: "£1,200" },
      { label: "Layout", value: "Versatile corner lounge and dining set" },
      { label: "Build standard", value: "Real rattan weave on an aluminium frame" },
      { label: "Included", value: "Assembled chairs, cushions included and free all-Ireland delivery" },
    ],
  },
  {
    id: "valencia",
    tabLabel: "Valencia Dining (£1,400)",
    name: "Valencia Rattan Dining Set",
    price: "£1,400",
    usageLabel: "Full family dining",
    summary: "Full family outdoor dining set crafted for shared meals in the garden.",
    detail:
      "Our full dining centrepiece for larger patios and open lawns, delivered free across Ireland with assembled chairs and cushions included.",
    guideWidthM: 3.8,
    guideDepthM: 3.2,
    ledger: [
      { label: "Published price", value: "£1,400" },
      { label: "Layout", value: "Full family outdoor dining set" },
      { label: "Build standard", value: "Real rattan weave on an aluminium frame" },
      { label: "Included", value: "Assembled chairs, cushions included and free all-Ireland delivery" },
    ],
  },
];

export const GIE_BUILD_STANDARDS = [
  { label: "Frame & weave", value: "Aluminium frame with real rattan" },
  { label: "Ready to sit", value: "Assembled chairs with cushions included" },
  { label: "Delivery", value: "Free delivery on all items across Ireland" },
  { label: "Heritage", value: "Family owned and run since 1986" },
];

export const GIE_HOURS = [
  { days: "Monday to Friday", hours: "09:00 to 17:00" },
  { days: "Saturday & Sunday", hours: "Closed" },
];

export const GIE_MAP_MARKERS: MapMarker[] = [
  {
    name: "Crossmaglen Square",
    lat: 54.0785,
    lon: -6.6095,
    note: "West in Crossmaglen",
    side: "l",
  },
  {
    name: "Slieve Gullion Forest Park",
    lat: 54.1225,
    lon: -6.445,
    note: "Northeast upland park",
    side: "r",
  },
  {
    name: "Culloville",
    lat: 54.047,
    lon: -6.625,
    note: "Southwest border road",
    side: "b",
  },
  {
    name: "Newry",
    lat: 54.1755,
    lon: -6.34,
    note: "Northeast city link",
    side: "r",
  },
];
