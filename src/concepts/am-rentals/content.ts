import type { MapMarker } from "../_shell/LocalAreaMap.astro";
import type { SpecimenGroup } from "../_shell/SpecimenSheet.astro";

export const amRentalsMeta = {
  businessName: "AM Rentals",
  tradingAlso: "Irishmowers",
  mapName: "AM Rentals Newry",
  address: "4 Cornmarket, Newry, Northern Ireland, BT35 8BG",
  phoneNi: "028 3026 6665",
  phoneRoi: "0044 28 302 66665",
  phoneHref: "tel:+442830266665",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=4+Cornmarket+Newry+BT35+8BG",
  coords: {
    lat: 54.174138,
    lon: -6.342353,
  },
} as const;

export interface MachineryCategory {
  name: string;
  detail: string;
}

export const machineryCategories: MachineryCategory[] = [
  {
    name: "Ride-On Lawnmowers",
    detail:
      "Husqvarna, Honda, Bluebird, Cobra and Oleo-Mac conventional mid-deck, mulch-capable and Husqvarna front-deck riders.",
  },
  {
    name: "EGO Battery Zero-Turn Ride-Ons",
    detail:
      "EGO battery-powered zero-turn ride-on mowers combining rapid manoeuvrability with quiet cordless power.",
  },
  {
    name: "Robotic Auto Mowers",
    detail:
      "Husqvarna and Segway robotic lawnmowers for automated routine turf cutting.",
  },
  {
    name: "Walk-Behind Mowers",
    detail:
      "Petrol and battery pedestrian mowers for smaller gardens, lawns and trim sections.",
  },
  {
    name: "Handheld & Site Tools",
    detail:
      "Strimmers, multi-tools, hedgecutters, pole cutters, chainsaws, concrete saws, power washers, leaf blowers, Alpina sweepers, Billy Goat garden vacuums, generators and moss removal brushes.",
  },
];

export const workshopHighlights = [
  {
    label: "On-site workshops",
    value: "Extensive servicing and repair bays at 4 Cornmarket, Newry.",
  },
  {
    label: "All makes repaired",
    value: "We repair and service all makes and models regardless of where they were bought.",
  },
  {
    label: "Ireland-wide delivery",
    value: "Delivery arranged across Ireland, North and South.",
  },
  {
    label: "Established 1980",
    value: "Selling and servicing garden machinery from Newry for over four decades.",
  },
] as const;

export const amRentalsSpecimenGroups: SpecimenGroup[] = [
  {
    id: "mowers",
    label: "Ride-On & Robotic Mowers",
    items: [
      {
        name: "Ride-On Lawnmowers",
        note: "Husqvarna, Honda, Bluebird, Cobra and Oleo-Mac conventional mid-deck and mulch-capable tractors.",
        meta: "Mid-deck",
      },
      {
        name: "Husqvarna Front-Deck Riders",
        note: "Articulated front-mounted cutting decks for tight trees, beds and borders.",
        meta: "Front-deck",
      },
      {
        name: "EGO Battery Zero-Turn Ride-Ons",
        note: "Battery-powered zero-turn ride-on mowers for rapid, clean turf care.",
        meta: "Battery",
      },
      {
        name: "Robotic Auto Mowers",
        note: "Husqvarna and Segway robotic lawnmowers.",
        meta: "Robotic",
      },
      {
        name: "Walk-Behind Mowers",
        note: "Petrol and battery pedestrian lawnmowers.",
        meta: "Pedestrian",
      },
    ],
  },
  {
    id: "tools",
    label: "Handheld & Site Equipment",
    items: [
      {
        name: "Cutting & Pruning",
        note: "Strimmers, multi-tools, hedgecutters, pole cutters and chainsaws.",
        meta: "Garden",
      },
      {
        name: "Site & Surface Care",
        note: "Concrete saws, power washers, leaf blowers, generators and moss removal brushes.",
        meta: "Site tools",
      },
      {
        name: "Sweepers & Garden Vacuums",
        note: "Alpina sweepers and Billy Goat garden vacuums for grounds clearance.",
        meta: "Clearance",
      },
    ],
  },
  {
    id: "workshop",
    label: "Newry Workshop & Delivery",
    items: [
      {
        name: "Servicing & Repairs",
        note: "Extensive on-site Newry workshops repairing all makes and models regardless of where they were bought.",
        meta: "All makes",
      },
      {
        name: "Ireland-Wide Delivery",
        note: "Delivery available across Northern Ireland and the Republic of Ireland.",
        meta: "North & South",
      },
      {
        name: "Telephone",
        note: "NI: 028 3026 6665 · ROI: 0044 28 302 66665. Please call ahead before travelling.",
        meta: "Cornmarket",
      },
    ],
  },
];

export const amRentalsMapMarkers: MapMarker[] = [
  { name: "Newry Cornmarket", lat: 54.1748, lon: -6.3408, note: "Showroom & workshops", side: "t" },
  { name: "Hill Street", lat: 54.1765, lon: -6.3382, note: "City centre", side: "r" },
  { name: "Newry Canal", lat: 54.1795, lon: -6.3345, note: "Canal bank", side: "r" },
  { name: "Belfast Road", lat: 54.1925, lon: -6.323, note: "North A1 approach", side: "l" },
];
