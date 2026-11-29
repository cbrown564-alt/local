/* Wood Innovations — the eight range families, in the business's own terms.
   Every line below restates copy already carried by this pack; nothing here
   adds a price, size, thickness, certification or stock figure. */

export interface Range {
  id: string;
  no: string;
  /** Short name under the board */
  short: string;
  title: string;
  /** Value sent with an enquiry */
  value: string;
  lines: [string, string, string];
  /** How the range is drawn when it is opened full-bleed */
  drawn: "floor" | "wall" | "sheet";
}

export const ranges: Range[] = [
  {
    id: "lignum",
    no: "01",
    short: "Lignum signature",
    title: "Lignum signature range",
    value: "Lignum signature range",
    lines: [
      "Engineered oak in plank, herringbone and chevron.",
      "Curated for independent retailers, architects and residential developments.",
      "Compatible with underfloor heating when fitted to guidance.",
    ],
    drawn: "floor",
  },
  {
    id: "engineered",
    no: "02",
    short: "Engineered hardwood",
    title: "Engineered hardwood",
    value: "Engineered hardwood",
    lines: [
      "A real hardwood wear layer bonded over a cross-plied core.",
      "Built to resist seasonal movement.",
      "Brushed matte lacquer and oiled natural finishes.",
    ],
    drawn: "floor",
  },
  {
    id: "solid",
    no: "03",
    short: "Solid hardwood",
    title: "Solid hardwood",
    value: "Solid hardwood",
    lines: [
      "Traditional full-thickness timber planks.",
      "Sandable, for long-service character.",
      "Moisture testing and adhesive advice from our trade desk.",
    ],
    drawn: "floor",
  },
  {
    id: "parquet",
    no: "04",
    short: "Herringbone & chevron oak",
    title: "Herringbone & chevron oak",
    value: "Herringbone and chevron oak",
    lines: [
      "Left-and-right tongue-and-groove blocks.",
      "Cut for crisp mitred alignment.",
      "Matched stair nosings, trims and transition profiles.",
    ],
    drawn: "floor",
  },
  {
    id: "laminate",
    no: "05",
    short: "Laminate",
    title: "Laminate",
    value: "Laminate",
    lines: [
      "Scratch-resistant wood and stone decors.",
      "Engineered for busy family homes and retail refits.",
      "Precision click profiles reduce on-site fitting time.",
    ],
    drawn: "floor",
  },
  {
    id: "vinyl",
    no: "06",
    short: "Waterproof vinyl",
    title: "Waterproof vinyl",
    value: "Waterproof vinyl",
    lines: [
      "Waterproof cores for bathrooms and kitchens.",
      "Ready for high-traffic commercial floors.",
      "Specify with Aquaply wall panels for wet rooms.",
    ],
    drawn: "floor",
  },
  {
    id: "aquaply",
    no: "07",
    short: "Aquaply wall panels",
    title: "Aquaply wall panels",
    value: "Aquaply wall panels",
    lines: [
      "Tongue-and-groove wall panelling.",
      "Suited to bathrooms, kitchens and wet rooms.",
      "End caps and sealants supplied on the same dispatch.",
    ],
    drawn: "wall",
  },
  {
    id: "subfloor",
    no: "08",
    short: "Subfloor accessories",
    title: "Subfloor accessories",
    value: "Subfloor accessories",
    lines: [
      "Underlays, adhesives and damp-proof membranes.",
      "Mouldings and maintenance oils.",
      "Held alongside timber stock in Carnbane.",
    ],
    drawn: "sheet",
  },
];
