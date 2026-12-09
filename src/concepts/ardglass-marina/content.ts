import type { SpecimenGroup } from "../_shell/SpecimenSheet.astro";

export const ardglassDetails = {
  name: "Ardglass Marina",
  address: "19 Quay Street, Ardglass, Co. Down, BT30 7SA",
  phone: "07711 232525",
  phoneHref: "tel:+447711232525",
  vhf: "VHF Channel 12",
  vhfNote: "Contact Harbour Master on VHF Channel 12 before entering",
  motorhomeBookingHref: "https://ardglassmarina.com/motorhomes",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Ardglass+Marina+19+Quay+Street+Ardglass+BT30+7SA",
  coords: {
    lat: 54.259979,
    lon: -5.606772,
  },
};

export const pilotageReadings = [
  {
    label: "VHF & Harbour Master",
    value: "VHF Channel 12 (contact Harbour Master before entering)",
  },
  {
    label: "Initial Waypoint",
    value: "54° 15.350′ N, 005° 35.474′ W (½ mile off South Pier, centre of white sector of Ardglass Lighthouse)",
  },
  {
    label: "Lighthouse & Approach",
    value: "308° to 314° (Iso. WRG 4s, 10m white tower) · Approach course 311° T",
  },
  {
    label: "South Pier Light",
    value: "54° 15.655′ N, 005° 36.150′ W (Fl R 3s 5M)",
  },
  {
    label: "Tidal Constants",
    value: "+0h 23m HW Belfast · MHWS 5.2m · MHWN 4.2m · MLWN 1.7m · MLWS 0.7m",
  },
  {
    label: "Admiralty & Imray Charts",
    value: "AC0633 (Ardglass & Killough Harbours), AC0044-0 (Nose of Howth to Ballyquintin Point), SC 5612.3A & B, Imray C62 (Ardglass Harbour Plan)",
  },
  {
    label: "Deep-Water Pontoon Berths",
    value: "Approx. 50 chain-fixed pontoon berths, open 24 hours a day all year round. Visitors pontoon takes vessels up to 20 metres (proceed to any vacant berth on first pontoon, or second pontoon if full).",
  },
];

export const motorhomeFacts = [
  {
    label: "Serviced harbourside pitches",
    detail: "Opened in 2019 with 6 serviced pitches, each with electric and water hookup beside the quay.",
  },
  {
    label: "Gate & utility facilities",
    detail: "Secure electric gate with keypad access, plus chemical toilet and grey water disposal on site.",
  },
  {
    label: "Quayside setting",
    detail: "Landscaped picnic tables and BBQ area overlooking the harbour. Pets welcome.",
  },
  {
    label: "Arrival & departure",
    detail: "Check-in after 14:00, check-out before 12:00. Book pitches directly online at ardglassmarina.com/motorhomes.",
  },
];

export const shoreFacilities = [
  {
    group: "Security & access",
    detail: "CCTV security, 24-hour access all year round, two breakwaters and sheltered deep water.",
  },
  {
    group: "Pontoon utilities",
    detail: "Electricity and water at the berth plus free WiFi across the marina.",
  },
  {
    group: "Washrooms & crew lounge",
    detail: "Newly refurbished shower block (including disabled facilities), kitchen, laundry room and book and DVD swap library.",
  },
  {
    group: "Storage & local repairs",
    detail: "Boat storage area on site and contacts available for local boat repairs.",
  },
];

export const pilotageBriefingGroups: SpecimenGroup[] = [
  {
    id: "charts-approach",
    label: "Charts & Approach",
    items: [
      {
        name: "Charts",
        note: "AC0633 (Ardglass & Killough Harbours), AC0044-0 (Nose of Howth to Ballyquintin Point), SC 5612.3A & B, Imray C62 (Ardglass Harbour Plan).",
        meta: "Reference charts",
      },
      {
        name: "Initial Waypoint",
        note: "54° 15.350′ N, 005° 35.474′ W (½ mile off South Pier, centre of white sector of Ardglass Lighthouse).",
        meta: "Approach fix",
      },
      {
        name: "Ardglass Lighthouse",
        note: "White sector 308° to 314° (Iso. WRG 4s, 10m white tower). Approach course 311° T.",
        meta: "311° T",
      },
      {
        name: "South Pier Light",
        note: "54° 15.655′ N, 005° 36.150′ W (Fl R 3s 5M).",
        meta: "Port entry",
      },
    ],
  },
  {
    id: "tides-berthing",
    label: "Tides & Berthing",
    items: [
      {
        name: "Tidal Difference",
        note: "+0h 23m HW Belfast. Midway between Carlingford and Bangor, just south of Strangford Lough entrance.",
        meta: "+0h 23m HW Belfast",
      },
      {
        name: "Tidal Heights",
        note: "MHWS 5.2m · MHWN 4.2m · MLWN 1.7m · MLWS 0.7m.",
        meta: "Chart Datum",
      },
      {
        name: "VHF & Visitors Pontoon",
        note: "Contact Harbour Master on VHF Channel 12 before entering. Visitors pontoon takes vessels up to 20 metres (proceed to any vacant berth on first pontoon, or second pontoon if full).",
        meta: "VHF Ch 12 · 20m max",
      },
      {
        name: "Marina Access",
        note: "Approx. 50 chain-fixed pontoon berths protected by two breakwaters, open 24 hours a day all year round.",
        meta: "24h all year",
      },
    ],
  },
  {
    id: "motorhome-checkin",
    label: "Motorhome Check-In",
    items: [
      {
        name: "Check-In & Check-Out",
        note: "Check-in after 14:00 and check-out before 12:00. Secure electric gate with keypad access.",
        meta: "14:00 in · 12:00 out",
      },
      {
        name: "6 Serviced Pitches",
        note: "Opened 2019 with electric and water hookup, chemical toilet disposal and grey water disposal.",
        meta: "6 pitches",
      },
      {
        name: "Amenities & Pets",
        note: "Landscaped picnic tables and BBQ area, refurbished shower block (incl. disabled facilities), kitchen, laundry room, free WiFi and pets welcome.",
        meta: "Pets welcome",
      },
      {
        name: "Online Booking & Enquiries",
        note: "Book motorhome pitches online at ardglassmarina.com/motorhomes or call general enquiries on 07711 232525.",
        meta: "07711 232525",
      },
    ],
  },
];

export const ardglassMapMarkers = [
  { name: "Ardglass Lighthouse", lat: 54.258, lon: -5.55, note: "308° to 314° white sector", side: "r" as const },
  { name: "Ardglass Golf Club", lat: 54.298, lon: -5.635, note: "Cliff-top links north", side: "l" as const },
  { name: "Strangford Narrows", lat: 54.365, lon: -5.555, note: "Lough entrance north", side: "r" as const },
  { name: "Killough Bay", lat: 54.235, lon: -5.65, note: "Adjacent bay south-west", side: "l" as const },
];
