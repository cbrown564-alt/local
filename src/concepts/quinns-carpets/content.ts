import type { MapMarker } from "../_shell/LocalAreaMap.astro";
import type { SpecimenGroup } from "../_shell/SpecimenSheet.astro";

export const quinnsMeta = {
  businessName: "Quinns Carpets",
  mapName: "Quinns Carpets Newry",
  address: "Unit 8–9, ITEC Business Park, 52 Armagh Road, Newry, BT35 6DP",
  phone: "028 3026 4007",
  phoneHref: "tel:+442830264007",
  email: "p_quinnscarpets@outlook.com",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Unit+8-9+ITEC+Business+Park+52+Armagh+Road+Newry+BT35+6DP",
  coords: {
    lat: 54.18256,
    lon: -6.339994,
  },
} as const;

export interface FlooringDepartment {
  name: string;
  detail: string;
}

export const flooringDepartments: FlooringDepartment[] = [
  {
    name: "Carpets",
    detail: "Supplied and fitted for living rooms, bedrooms, halls, stairs and landings.",
  },
  {
    name: "Vinyl & LVT",
    detail: "Dry-back and click luxury vinyl options suited to kitchens, bathrooms and busy spaces.",
  },
  {
    name: "Solid & Laminate Wood",
    detail: "Wood and laminate flooring installed to Quick-Step Master Installer standards.",
  },
  {
    name: "Contract Flooring",
    detail: "Hard-wearing flooring supplied and fitted for shops, offices and commercial premises.",
  },
  {
    name: "Design Service",
    detail: "Practical guidance on colours, textures and room suitability before you order.",
  },
  {
    name: "Full Floor Preparation",
    detail: "Subfloor preparation carried out prior to fitting so the finished floor settles cleanly.",
  },
  {
    name: "Full Strip-Out & Disposal",
    detail: "Complete uplift and removal of old flooring and waste materials before installation.",
  },
];

export const quinnsSpecimenGroups: SpecimenGroup[] = [
  {
    id: "domestic",
    label: "Domestic Flooring",
    items: [
      {
        name: "Carpets",
        note: "Living rooms, bedrooms, hall, stairs and landings measured and fitted.",
        meta: "Domestic",
      },
      {
        name: "Vinyl & LVT",
        note: "Dry-back and click ranges for kitchens, bathrooms and high-traffic rooms.",
        meta: "Water-resistant",
      },
      {
        name: "Solid & Laminate Wood",
        note: "Fitted by a Quick-Step Master Installer across homes in Ireland.",
        meta: "Quick-Step",
      },
    ],
  },
  {
    id: "contract",
    label: "Commercial & Preparation",
    items: [
      {
        name: "Contract Flooring",
        note: "Shops, offices and commercial premises supplied and installed throughout Ireland.",
        meta: "Commercial",
      },
      {
        name: "Design Service",
        note: "Showroom and room guidance on colourways, textures and wear ratings.",
        meta: "Advice",
      },
      {
        name: "Full Floor Preparation",
        note: "Subfloor levelling and preparation ahead of carpet, wood, vinyl or LVT.",
        meta: "Subfloor",
      },
      {
        name: "Full Strip-Out & Disposal",
        note: "Removal of existing flooring and disposal of waste materials.",
        meta: "Clearance",
      },
    ],
  },
  {
    id: "showroom",
    label: "Newry Showroom & Hours",
    items: [
      {
        name: "Address",
        note: quinnsMeta.address,
        meta: "Newry",
      },
      {
        name: "Opening hours",
        note: "Call 028 3026 4007 for current showroom hours or to arrange a home measure.",
        meta: "By phone",
      },
      {
        name: "Direct contact",
        note: `${quinnsMeta.phone} · ${quinnsMeta.email}`,
        meta: "40+ years",
      },
    ],
  },
];

export const quinnsMapMarkers: MapMarker[] = [
  { name: "Armagh Road", lat: 54.1875, lon: -6.3535, note: "A28 corridor", side: "l" },
  { name: "Newry Canal", lat: 54.1782, lon: -6.334, note: "East of ITEC Park", side: "r" },
  { name: "Newry City Centre", lat: 54.1745, lon: -6.3408, note: "Short drive south", side: "b" },
  { name: "Bessbrook", lat: 54.198, lon: -6.394, note: "North-west", side: "t" },
];
