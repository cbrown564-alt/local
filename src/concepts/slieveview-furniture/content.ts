export const business = {
  name: "Slieveview Furniture",
  town: "Camlough",
  address: "27a Newry Road, Camlough, Newry, Co. Down, BT35 7JP",
  hours: "Monday to Saturday, 10:00am – 5:00pm (Closed Sunday)",
  phone: "028 3083 0672",
  phoneHref: "tel:+442830830672",
  marqueeContact: "Sean",
  marqueePhone: "07976 214269",
  marqueePhoneHref: "tel:+447976214269",
  website: "https://slieveviewfurniture.com/",
  websiteLabel: "slieveviewfurniture.com",
  financeDisclosure:
    "Finance options available subject to status via Ideal4Finance. SLIEVE VIEW FURNITURE (NEWRY) LIMITED is an introducer appointed representative of Ideal Sales Solutions Ltd T/A Ideal4Finance, credit broker not a lender, FRN 703401.",
  lat: 54.18256,
  lon: -6.40255,
};

export const svfImages = {
  hero: {
    jpg: "/media/concepts/slieveview-furniture/camlough-handcrafted-sofa-showroom.jpg",
    webp1265: "/media/concepts/slieveview-furniture/camlough-handcrafted-sofa-showroom-1265.webp",
    webp640: "/media/concepts/slieveview-furniture/camlough-handcrafted-sofa-showroom-640.webp",
    alt: "Warm sunlit furniture showroom displaying handcrafted Irish upholstered sofas, textured cushions and solid timber occasional tables",
    caption: "AI visualisation · Handcrafted Irish-made suites in the Camlough showroom",
  },
  detail: {
    jpg: "/media/concepts/slieveview-furniture/garden-terrace-dining-set.jpg",
    webp1265: "/media/concepts/slieveview-furniture/garden-terrace-dining-set-1265.webp",
    webp640: "/media/concepts/slieveview-furniture/garden-terrace-dining-set-640.webp",
    alt: "Outdoor terrace dining table with weather-ready woven chairs and garden stoneware arranged beside dry-stone walls",
    caption: "AI visualisation · Garden furniture sets and outdoor living pieces",
  },
};

export const departments = [
  {
    name: "Sofas & Irish-Made Suites",
    tag: "Tailor-made on the island of Ireland",
    note: "Handcrafted upholstered suites tailored to suit your room proportions and seating layout, alongside ready-to-view showroom collections.",
  },
  {
    name: "Living",
    tag: "Lounge furniture & occasional pieces",
    note: "Sideboards, coffee tables, console tables, display units and finishing homeware and gifts chosen for lived-in sitting rooms.",
  },
  {
    name: "Dining",
    tag: "Tables, chairs & dressers",
    note: "Everyday family kitchen tables and larger extending dining sets built to gather around comfortably.",
  },
  {
    name: "Bedroom",
    tag: "Beds, mattresses & storage",
    note: "Supportive mattresses, upholstered and timber bed frames, chests and bedside furniture you can try in person in Camlough.",
  },
  {
    name: "Sliderobes",
    tag: "Made-to-fit sliding wardrobes",
    note: "Space-saving sliding wardrobe layouts planned around alcoves, eaves and bedroom wall runs.",
  },
  {
    name: "Garden Furniture & Ornaments",
    tag: "Patio sets & outdoor accents",
    note: "Terrace dining sets, outdoor lounge seating and garden ornaments to furnish patios and lawns through the warmer months.",
  },
];

export const routerModes = [
  {
    id: "bespoke-suite",
    name: "Bespoke Irish-Made Suite",
    summary: "Tailor-made sofas and armchairs handcrafted on the island of Ireland.",
    note: "Bring room dimensions or sofa wall lengths when calling or visiting our Camlough showroom.",
    department: "showroom" as const,
  },
  {
    id: "living-dining-bedroom",
    name: "Living, Dining & Bedroom Showroom",
    summary: "Sofas, dining tables, beds, mattresses, occasional furniture and gifts.",
    note: "Our Newry Road showroom is open Monday to Saturday, 10:00am – 5:00pm (closed Sunday).",
    department: "showroom" as const,
  },
  {
    id: "sliderobes",
    name: "Fitted Sliderobes",
    summary: "Sliding wardrobe configurations planned for your bedroom dimensions.",
    note: "Share approximate wall width and door finish preferences when speaking with the showroom.",
    department: "showroom" as const,
  },
  {
    id: "garden-furniture",
    name: "Garden Furniture & Terrace Sets",
    summary: "Outdoor dining sets, garden lounge seating and stoneware ornaments.",
    note: "Ring the Camlough showroom to check current floor displays and seasonal availability.",
    department: "showroom" as const,
  },
  {
    id: "marquee-hire",
    name: "Event Marquee Hire (Direct to Sean)",
    summary: "Marquees for parties, family functions, fundraisers and corporate events.",
    note: "Routes directly to Sean on 07976 214269 to confirm marquee sizing, event date and venue access.",
    department: "marquee" as const,
  },
];

export const svfMapMarkers = [
  { name: "Camlough", lat: 54.1846, lon: -6.4094, note: "2 min west" },
  { name: "Newry", lat: 54.1751, lon: -6.3402, note: "8 min east" },
  { name: "Bessbrook", lat: 54.1981, lon: -6.3941, note: "5 min north" },
  { name: "Slieve Gullion", lat: 54.1228, lon: -6.4331, note: "12 min south" },
];
