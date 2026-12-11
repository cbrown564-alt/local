import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const ECC_CONTACT = {
  businessName: "East Coast Coaches",
  address: "Rivermount House, Rathfriland Road, Newry BT34 1LE",
  addressLines: ["Rivermount House", "Rathfriland Road", "Newry BT34 1LE"],
  phone: "028 3020 3020",
  phoneHref: "tel:+442830203020",
  belfastPhone: "028 95 600279",
  belfastPhoneHref: "tel:+442895600279",
  email: "info@eastcoastcoaches.com",
  emailHref: "mailto:info@eastcoastcoaches.com",
  lat: 54.1923,
  lon: -6.3105,
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=East+Coast+Coaches+Rivermount+House+Rathfriland+Road+Newry+BT34+1LE",
} as const;

export interface HoursRow {
  days: string;
  hours: string;
}

export const ECC_HOURS: HoursRow[] = [
  { days: "Monday to Friday", hours: "9am to 5pm" },
  { days: "Saturday", hours: "Closed" },
  { days: "Sunday", hours: "Closed" },
];

/* ---- Fleet: the seven seat counts we publish ---- */

export interface FleetSize {
  seats: number;
  /** id of the matching <g> in fleet-line-up.svg */
  svgId: string;
  name: string;
  /** horizontal centre of the vehicle in the line-up, as a percentage */
  xPct: number;
  /** seats across one row in the plan view (the rear bench holds one more) */
  perRow: number;
  /** seats in each row of the plan view, front to rear */
  rows: number[];
}

const planRows = (seats: number): { perRow: number; rows: number[] } => {
  const perRow = seats <= 16 ? 3 : 4;
  const bench = seats <= 8 ? 3 : perRow + 1;
  const rest = seats - bench;
  const rows: number[] = Array.from({ length: Math.floor(rest / perRow) }, () => perRow);
  if (rest % perRow > 0) rows.push(rest % perRow);
  rows.push(bench);
  return { perRow, rows };
};

const size = (seats: number, name: string, xPct: number): FleetSize => ({
  seats,
  svgId: `ecc-v-${seats}`,
  name,
  xPct,
  ...planRows(seats),
});

export const ECC_FLEET: FleetSize[] = [
  size(8, "8-seat minibus", 4.61),
  size(16, "16-seat minibus", 14.14),
  size(33, "33-seat coach", 25.93),
  size(53, "53-seat coach", 40.29),
  size(55, "55-seat coach", 56.25),
  size(57, "57-seat coach", 72.71),
  size(70, "70-seat coach", 90.36),
];

export const ECC_MAX_PASSENGERS = 280;
export const ECC_DEFAULT_PASSENGERS = 42;

/** Plan view of one vehicle, front to the right. Seats are emitted front to rear. */
export function seatPlanSvg(fleet: FleetSize, filled: number): string {
  const pitch = 18;
  const cab = 42;
  const height = fleet.perRow === 4 ? 98 : 80;
  const width = 12 + fleet.rows.length * pitch + cab;
  const laneY = fleet.perRow === 4 ? [9, 27, 57, 75] : [9, 27, 57];
  let seatIndex = 0;
  let seats = "";
  fleet.rows.forEach((count, rowIndex) => {
    const x = width - cab - (rowIndex + 1) * pitch + 2;
    const isBench = rowIndex === fleet.rows.length - 1;
    for (let j = 0; j < count; j++) {
      const y = isBench ? 9 + (j * (height - 32)) / Math.max(1, count - 1) : (laneY[j] ?? 9);
      const cls = seatIndex < filled ? "ecc-seat is-filled" : "ecc-seat";
      seats += `<rect class="${cls}" x="${x}" y="${+y.toFixed(1)}" width="14" height="14" rx="4"/>`;
      seatIndex++;
    }
  });
  const body = `M13 1.5H${width - 30}Q${width - 1.5} 1.5 ${width - 1.5} 30V${height - 30}Q${width - 1.5} ${height - 1.5} ${width - 30} ${height - 1.5}H13Q1.5 ${height - 1.5} 1.5 ${height - 13}V13Q1.5 1.5 13 1.5Z`;
  const shown = Math.min(filled, fleet.seats);
  return (
    `<svg class="ecc-plan-svg" viewBox="0 0 ${width} ${height}" style="width:min(100%, ${Math.round(width * 1.9)}px)" role="img" aria-label="${fleet.name} seen from above with ${shown} of ${fleet.seats} seats filled">` +
    `<path class="ecc-plan-body" d="${body}"/>` +
    `<path class="ecc-plan-screen" d="M${width - 13} 16Q${width - 6} ${height / 2} ${width - 13} ${height - 16}"/>` +
    `<rect class="ecc-plan-driver" x="${width - cab + 6}" y="${height - 25}" width="14" height="14" rx="4"/>` +
    `<circle class="ecc-plan-wheel" cx="${width - cab + 28}" cy="${height - 18}" r="5"/>` +
    seats +
    `</svg>`
  );
}

/* ---- Quote builder options ---- */

export interface TripType {
  id: string;
  label: string;
  hint: string;
}

export const ECC_TRIP_TYPES: TripType[] = [
  {
    id: "private",
    label: "Private hire or day trip",
    hint: "Your own vehicle for the day, wherever the group is going.",
  },
  {
    id: "concert",
    label: "Concert or event",
    hint: "One pick-up and one coach, so the whole group arrives together.",
  },
  {
    id: "sports",
    label: "Sports team or club",
    hint: "Tell us about kit and equipment in your notes so we can plan for it.",
  },
  {
    id: "wedding",
    label: "Wedding",
    hint: "Add the ceremony and reception times in your notes.",
  },
  {
    id: "corporate",
    label: "Corporate",
    hint: "Add pick-up points and timings in your notes.",
  },
  {
    id: "shore",
    label: "Cruise shore excursion (Dublin Port or Belfast Harbour)",
    hint: "Bus travel to Dublin Port and Belfast Harbour. Tell us your ship day.",
  },
  {
    id: "other",
    label: "Other",
    hint: "Describe the trip in your notes and we will take it from there.",
  },
];

export const ECC_PICKUP_TOWNS: string[] = ["Newry", "Warrenpoint", "Bessbrook", "Camlough", "Hilltown"];
export const ECC_DESTINATIONS: string[] = ["Belfast", "Dublin", "Dublin Port", "Belfast Harbour"];

/* ---- Services we run ---- */

export interface Service {
  title: string;
  body: string;
  tripId: string;
  linkLabel: string;
}

export const ECC_SERVICES: Service[] = [
  {
    title: "Private coach and minibus hire",
    body: "Your own vehicle for the day, from an 8-seat minibus to a 70-seat coach. Tell us the group and we match the size.",
    tripId: "private",
    linkLabel: "Size a private hire",
  },
  {
    title: "Shore excursions",
    body: "Bus travel to Dublin Port and Belfast Harbour for cruise days. Send us your ship date and the size of your party.",
    tripId: "shore",
    linkLabel: "Size a shore excursion",
  },
  {
    title: "Concert and event coaches",
    body: "Travel to concerts and events together, with one pick-up and everyone on the same coach.",
    tripId: "concert",
    linkLabel: "Size an event coach",
  },
  {
    title: "Group travel, UK and Ireland",
    body: "Airport transfers, weddings, school outings, golf tours and corporate travel across Ireland and the UK.",
    tripId: "other",
    linkLabel: "Size a longer journey",
  },
];

export const ECC_MAP_MARKERS: MapMarker[] = [
  { name: "Warrenpoint", lat: 54.099, lon: -6.253, note: "via A2", side: "r" },
  { name: "Bessbrook", lat: 54.196, lon: -6.393, note: "north-west of Newry", side: "l" },
  { name: "Camlough", lat: 54.179, lon: -6.405, note: "west of Newry", side: "b" },
  { name: "Hilltown", lat: 54.195, lon: -6.144, note: "east of Newry", side: "r" },
];
