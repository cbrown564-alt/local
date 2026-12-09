export const bedwinContact = {
  businessName: "Bedwin Soft Furnishings",
  email: "info@bedwinsoftfurnishing.com",
  instagramHandle: "@bedwinsoftfurnishing",
  instagramHref: "https://www.instagram.com/bedwinsoftfurnishing/",
  kilkeel: {
    name: "Kilkeel Showroom & Workroom",
    address: "142 Newry Road, Kilkeel, Co. Down, BT34 4ET",
    shortAddress: "142 Newry Road, Kilkeel, BT34 4ET",
    phone: "028 4176 3284",
    phoneHref: "tel:+442841763284",
    mapsHref:
      "https://www.google.com/maps/search/?api=1&query=Bedwin+Soft+Furnishings+142+Newry+Road+Kilkeel+BT34+4ET",
    hours: [
      { days: "Monday to Saturday", time: "09:00 to 17:30" },
      { days: "Sunday", time: "Closed" },
    ],
  },
  banbridge: {
    name: "Banbridge Showroom",
    address: "71 Bridge Street, Banbridge, BT32 3JU",
    shortAddress: "71 Bridge Street, Banbridge, BT32 3JU",
    phone: "028 4066 2610",
    phoneHref: "tel:+442840662610",
    mapsHref:
      "https://www.google.com/maps/search/?api=1&query=Bedwin+Soft+Furnishings+71+Bridge+Street+Banbridge+BT32+3JU",
    hours: [
      { days: "Monday to Saturday", time: "09:00 to 17:00" },
      { days: "Sunday", time: "Closed" },
    ],
  },
} as const;

export interface WorkroomCategory {
  id: string;
  label: string;
  lead: string;
  items: { name: string; detail: string }[];
}

export const workroomCategories: WorkroomCategory[] = [
  {
    id: "curtains",
    label: "Curtains & tracks",
    lead: "Curtains cut, lined and hand-finished in our own workroom for homes and contract interiors.",
    items: [
      {
        name: "Made-to-measure curtains",
        detail: "Tailored to your exact window proportions with your choice of heading and multiple linings.",
      },
      {
        name: "Ready-made curtains",
        detail: "Curated ready-to-hang collections stocked across our Kilkeel and Banbridge showrooms.",
      },
      {
        name: "Curtain poles and tracks",
        detail: "Decorative poles plus manual and remote-control curtain rails measured and fitted neatly.",
      },
      {
        name: "Full call-out service",
        detail: "We visit your property, measure your windows, manufacture in our own workroom and return to fit.",
      },
    ],
  },
  {
    id: "blinds",
    label: "Blinds & shutters",
    lead: "Precision-fitted window blinds and interior shutters for standard, bay and roof windows.",
    items: [
      {
        name: "Roman and pleated blinds",
        detail: "Soft tailored Roman blinds made in our workroom alongside crisp pleated and conservatory blinds.",
      },
      {
        name: "Plantation shutters",
        detail: "Architectural interior shutters measured and installed for light control and lasting privacy.",
      },
      {
        name: "Wooden and aluminium Venetians",
        detail: "Clean horizontal slat control in warm timber tones or moisture-resistant aluminium finishes.",
      },
      {
        name: "Roller, vertical and Velux blinds",
        detail: "Practical everyday blinds for kitchens, bedrooms, patio doors and pitched roof windows.",
      },
    ],
  },
  {
    id: "furnishings",
    label: "Soft furnishings & paint",
    lead: "Coordinated bedroom textiles, accents and architectural colour under one roof.",
    items: [
      {
        name: "Bedding and bedlinen",
        detail: "Duvets, pillows, duvet covers and bedlinen selected for comfort and lasting finish.",
      },
      {
        name: "Cushions and throws",
        detail: "Available ready-made or made-to-measure to tie upholstery and drapery together.",
      },
      {
        name: "Home accessories",
        detail: "Finishing pieces curated to complement curtains, blinds and seasonal room updates.",
      },
      {
        name: "Zoffany Paints",
        detail: "Stockists of Zoffany Paints so wall tones can be matched directly against fabric pattern books.",
      },
    ],
  },
  {
    id: "houses",
    label: "Fabric & wallpaper houses",
    lead: "Browse pattern books across ten leading British and European fabric and wallpaper houses.",
    items: [
      {
        name: "Heritage & botanical houses",
        detail: "Sanderson, Zoffany and Voyage collections spanning archival prints, wovens and wallcoverings.",
      },
      {
        name: "Contemporary pattern & colour",
        detail: "Harlequin, Scion, Romo and VillaNova fabrics and wallpapers for expressive modern rooms.",
      },
      {
        name: "Everyday plains, textures & linings",
        detail: "iliv, Prestigious Textiles (PT) and Fryetts covering textured plains, velvets and contract weaves.",
      },
    ],
  },
];

export const calloutSteps = [
  {
    label: "Property visit",
    detail: "We come to your home or commercial premises with fabric books and hardware advice.",
  },
  {
    label: "Exact window measure",
    detail: "Every recess, bay angle, radiator clearance and track span is measured on site.",
  },
  {
    label: "Own-workroom making",
    detail: "Curtains, Roman blinds, cushions and throws are manufactured in our own workroom.",
  },
  {
    label: "Return fitting",
    detail: "We return to install poles, manual or remote-control rails, blinds, shutters and dress your drapery.",
  },
];
