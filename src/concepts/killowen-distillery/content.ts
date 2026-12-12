import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const KWD_CONTACT = {
  businessName: "Killowen Distillery",
  address: "29 Kilfeaghan Road, Killowen, BT34 3AW",
  email: "info@killowendistillery.com",
  emailHref: "mailto:info@killowendistillery.com",
  tourEmail: "shenda@killowendistillery.com",
  tourEmailHref: "mailto:shenda@killowendistillery.com",
  lat: 54.0753,
  lon: -6.1194,
  mapsHref: "https://www.google.com/maps/search/?api=1&query=29+Kilfeaghan+Road+Killowen+BT34+3AW",
};

/** The published terms of the Distillery Tour & Tasting. Every planner figure comes from here. */
export interface KwdTour {
  name: string;
  pricePerHead: number;
  giftCardPrice: number;
  minimumParty: number;
  servings: number;
  servingMl: number;
  duration: string;
  when: string;
  booking: string;
  /* Largest party the planner will count; bigger groups are sent to the message box. */
  plannerMax: number;
}

export const KWD_TOUR: KwdTour = {
  name: "Distillery Tour & Tasting",
  pricePerHead: 40,
  giftCardPrice: 40,
  minimumParty: 6,
  servings: 7,
  servingMl: 25,
  duration: "Approx. 1hr 30 mins",
  when: "Saturday at 1pm, generally the last Saturday of the month",
  booking: "Pre-booking is essential",
  plannerMax: 30,
};

export interface KwdStill {
  name: string;
  litres: string;
  note: string;
}

export const KWD_STILLS: KwdStill[] = [
  { name: "Christoir", litres: "1000 litres", note: "Handmade copper, fed by flame." },
  { name: "Broc", litres: "800 litres", note: "Handmade copper, fed by flame. Broc is the Irish for badger." },
];

export interface KwdWormStep {
  title: string;
  body: string;
}

export const KWD_WORM_STEPS: KwdWormStep[] = [
  { title: "Vapour in", body: "Spirit vapour leaves the still along the lyne arm." },
  { title: "The worm", body: "A coil of copper pipe winds down through the tub." },
  { title: "Cold water", body: "Water around the coil turns the vapour back to liquid." },
  { title: "Spirit out", body: "New make runs off at the foot of the worm." },
];

export interface KwdBottle {
  name: string;
  detail: string;
  price: string | null;
  note?: string;
}

export interface KwdShelf {
  id: string;
  title: string;
  lead: string;
  bottles: KwdBottle[];
}

export const KWD_SHELVES: KwdShelf[] = [
  {
    id: "poitin",
    title: "Poitín",
    lead: "Small batch, off flame-fed copper.",
    bottles: [
      {
        name: "Killowen Flame Fed Poitín",
        detail: "48%. Direct flame fired, double distilled, small batch.",
        price: "£30.00",
      },
      {
        name: "Pangur Irish Poitín",
        detail:
          "47%, 700ml. A blend of two poitíns from two distilleries across a lough from each other, rested in an ex-bourbon cask for ten weeks.",
        price: "£40.00",
        note: "Stock comes and goes. Ask before you set your heart on it.",
      },
      {
        name: "Cúige Poitín Collection",
        detail: "Wood-rested and limited.",
        price: "£199.00",
      },
    ],
  },
  {
    id: "whiskey",
    title: "Whiskey",
    lead: "Made to revive the character and tradition of real Irish whiskey.",
    bottles: [
      {
        name: "Signature Rum & Raisin",
        detail:
          "Single malt Irish whiskey. Five years in bourbon casks, finished in Killowen dark rum casks and PX sherry butts.",
        price: "£57.00",
      },
      {
        name: "Peated Rum & Raisin",
        detail: "",
        price: "£57.00",
      },
      {
        name: "Bonded Experimental Series",
        detail: "Bottled at cask strength. Zero filtration, zero colouring added and zero added water.",
        price: null,
      },
      {
        name: "Sagaland Part IV (Imbolc)",
        detail: "Mixed mashbill, non-peated, cask strength.",
        price: null,
      },
    ],
  },
  {
    id: "gin",
    title: "Gin",
    lead: "Seasonal native Irish botanicals, many handpicked locally.",
    bottles: [
      {
        name: "Native Irish Botanical Gin",
        detail: "700ml. Also in a 100ml can at £4.20.",
        price: "£30.00",
      },
      {
        name: "Killowen Blackberry, Rosemary & Orange Gin",
        detail: "40%, 700ml.",
        price: "£30.00",
      },
      {
        name: "Killowen Rhubarb, Heather & Hibiscus Gin",
        detail: "700ml.",
        price: "£30.00",
      },
      {
        name: "Killoween Gin",
        detail: "",
        price: "£31.50",
      },
      {
        name: "Gin? Never Spirit Drink",
        detail: "",
        price: "£65",
      },
    ],
  },
];

export const KWD_CASKS: string[] = ["Bourbon", "Killowen dark rum", "PX sherry"];

export const KWD_ENQUIRY_TYPES: string[] = [
  "Tour and tasting places",
  "Tour and tasting gift cards",
  "A question about a bottle",
  "Something else",
];

export const KWD_MAP_MARKERS: MapMarker[] = [
  { name: "Rostrevor", lon: -6.201, lat: 54.101, note: "to the north-west", side: "t" },
  { name: "Warrenpoint", lon: -6.253, lat: 54.099, note: "to the west-north-west", side: "l" },
  { name: "Kilkeel", lon: -5.993, lat: 54.062, note: "to the east", side: "r" },
  { name: "Newry", lon: -6.337, lat: 54.176, note: "to the north-west", side: "l" },
];
