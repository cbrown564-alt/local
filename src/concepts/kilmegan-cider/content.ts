import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const KMC_CONTACT = {
  businessName: "Kilmegan Cider",
  ciderMaker: "Andrew Boyd",
  address: "40 Kilmegan Road, Dundrum, Co. Down BT33 0NP",
  shortAddress: "40 Kilmegan Road, Dundrum, BT33 0NP",
  phone: "07751 380353",
  phoneHref: "tel:+447751380353",
  email: "andrew@kilmegancider.com",
  emailHref: "mailto:andrew@kilmegancider.com",
  lat: 54.2646,
  lon: -5.8811,
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Kilmegan+Cider+40+Kilmegan+Road+Dundrum+BT33+0NP",
};

export interface CiderStop {
  id: "real" | "farmhouse" | "elderflower" | "juice";
  /** id of the matching <g> in bottle-line-up.svg */
  bottleId: string;
  name: string;
  /** Short label printed under the bottle on the dryness scale */
  stop: string;
  tagline: string;
  summary: string;
  facts: string[];
  strength: string;
  pack: string;
  /** How one unit reads in a collection request line */
  unit: string;
  alcoholic: boolean;
}

export const KMC_CIDERS: CiderStop[] = [
  {
    id: "real",
    bottleId: "kmc-bottle-real",
    name: "Real Cider",
    stop: "Fully dry",
    tagline: "For the Purist",
    summary:
      "Our driest cider, made from 100% pure juice. A second fermentation in the bottle gives it a light natural carbonation.",
    facts: [
      "100% pure juice",
      "Not pasteurised or filtered",
      "Secondary in-bottle fermentation",
      "Light natural carbonation",
      "Contains natural sediment",
    ],
    strength: "6.8% ABV",
    pack: "Cases of 12\u00a0×\u00a0500ml",
    unit: "case of 12 × 500ml",
    alcoholic: true,
  },
  {
    id: "farmhouse",
    bottleId: "kmc-bottle-farmhouse",
    name: "Irish Farmhouse Cider",
    stop: "Medium dry",
    tagline: "Rack and cloth pressed",
    summary:
      "A medium dry cider made from 100% pure juice, sweetened with late season eating apple juice.",
    facts: [
      "100% pure juice",
      "Sweetened with late season eating apple juice",
      "Rack and cloth pressed",
    ],
    strength: "5.9% ABV",
    pack: "Cases of 12\u00a0×\u00a0500ml",
    unit: "case of 12 × 500ml",
    alcoholic: true,
  },
  {
    id: "elderflower",
    bottleId: "kmc-bottle-elderflower",
    name: "Elderflower Cider",
    stop: "Medium sweet",
    tagline: "A subtle floral finish",
    summary: "Our medium sweet cider, lighter in strength, infused with local wild elderflowers for a subtle floral finish.",
    facts: ["Medium sweet", "100% pure juice, unfiltered", "Suitable for vegans and gluten free", "Contains natural sediment"],
    strength: "4.0% ABV",
    pack: "Cases of 12\u00a0×\u00a0500ml",
    unit: "case of 12 × 500ml",
    alcoholic: true,
  },
  {
    id: "juice",
    bottleId: "kmc-bottle-juice",
    name: "Pure Apple Juice",
    stop: "Alcohol free",
    tagline: "Lightly sparkling",
    summary: "Our lightly sparkling apple juice. Non-alcoholic, with no added sugar.",
    facts: ["Lightly sparkling", "Non-alcoholic", "No added sugar", "Contains natural sediment"],
    strength: "No alcohol",
    pack: "Cases of 15\u00a0×\u00a0250ml",
    unit: "case of 15 × 250ml",
    alcoholic: false,
  },
];

export interface MakingStep {
  title: string;
  text: string;
}

export const KMC_MAKING: MakingStep[] = [
  {
    title: "Select",
    text: "We carefully select apple varieties from counties Down, Armagh and Tipperary.",
  },
  {
    title: "Press",
    text: "The apples go through a proper apple mill, then onto our traditional rack and cloth press.",
  },
  {
    title: "Ferment and mature",
    text: "We ferment and mature the juices together for up to 12 months.",
  },
  {
    title: "Bottle",
    text: "Only then do we bottle. Our Real Cider ferments a second time in the bottle.",
  },
];

export interface StoryMoment {
  year: string;
  text: string;
}

export const KMC_STORY: StoryMoment[] = [
  {
    year: "1967",
    text: "Andrew's father, Maurice Boyd, discovered the old orchard beside the farmhouse he and Anne had bought. It had been planted some seventy years before.",
  },
  {
    year: "2009",
    text: "Andrew and his wife Karen set about making a batch of cider. The first one went into a demijohn with champagne yeast.",
  },
];

export interface Award {
  when: string;
  what: string;
}

export const KMC_AWARDS: Award[] = [
  { when: "2015", what: "McKennas' Guides Best in Ireland" },
  {
    when: "2021",
    what: "International Brewing & Cider Awards Reserve Champion Trophy, plus ICC Silver (Real & Elderflower) and Bronze (Farmhouse)",
  },
  { when: "Great Taste", what: "2-star award for Pure Apple Juice and 1-star award for Elderflower Cider" },
];

export interface GroupExperience {
  id: "tour" | "school";
  name: string;
  short: string;
  duration: string;
  priceFrom: string;
  includes: string[];
}

export const KMC_GROUP = { min: 8, max: 20, initial: 10 };

export const KMC_EXPERIENCES: GroupExperience[] = [
  {
    id: "tour",
    name: "Tour & Taste",
    short: "Tour & Taste",
    duration: "About 90 minutes",
    priceFrom: "From £25 per person",
    includes: [
      "A stroll through the orchard to the cidery",
      "A tutored tasting of each of our ciders",
      "A glass of our sparkling apple juice",
      "Homemade wheaten bread, cheese, ham and chutneys",
    ],
  },
  {
    id: "school",
    name: "Cider School with Seasonal Fayre",
    short: "Cider School",
    duration: "About 3 hours",
    priceFrom: "From £38 per person",
    includes: ["A longer visit of about 3 hours", "A 3-course light lunch"],
  },
];

export const KMC_MAP_MARKERS: MapMarker[] = [
  { name: "Dundrum", lat: 54.259, lon: -5.844, note: "our village, on the A2", side: "r" },
  { name: "Newcastle", lat: 54.218, lon: -5.889, note: "south, via the A2", side: "l" },
  { name: "Castlewellan", lat: 54.258, lon: -5.943, note: "west", side: "l" },
  { name: "Downpatrick", lat: 54.328, lon: -5.715, note: "north-east", side: "t" },
];
