export const business = {
  name: "Whytes of Crossgar",
  shortName: "Whytes of Crossgar",
  town: "Crossgar",
  county: "County Down",
  address: "47–55 Killyleagh Street, Crossgar, County Down, BT30 9DQ",
  postcode: "BT30 9DQ",
  lat: 54.39761,
  lon: -5.75815,
  phone: "028 4483 2880",
  phoneHref: "tel:+442844832880",
  email: "whytesofcrossgar@gmail.com",
  emailHref: "mailto:whytesofcrossgar@gmail.com",
  website: "https://www.whytesofcrossgar.co.uk/",
  websiteLabel: "whytesofcrossgar.co.uk",
} as const;

export const showroomHighlights = [
  "Family-run in Crossgar since 1899",
  "Own-transport NI & ROI delivery",
  "Free in-store collection within 5 working days",
  "German-engineered Rauch bedroom ranges",
  "Six full showroom departments",
] as const;

export const departments = [
  {
    id: "bedroom",
    title: "Bedroom & Rauch Wardrobes",
    summary:
      "Bed frames, bunk beds, bedside cabinets, chests, dressing tables and German-engineered Rauch wardrobes — including Marl 3-Door from £379, Subito Sliding from £599, Koblenz Sliding from £648 and Stuttgart Sliding from £895.",
  },
  {
    id: "mattresses",
    title: "Mattresses & Divans",
    summary:
      "Supportive mattresses, divan bases, complete divan sets, motorised adjustable beds and upholstered headboards ready to try in Crossgar.",
  },
  {
    id: "dining",
    title: "Dining Room",
    summary:
      "Solid dining tables, dining chairs, benches, sideboards, bar stools, bar tables and buffet hutches built for everyday family gatherings.",
  },
  {
    id: "living",
    title: "Living Room",
    summary:
      "Bookcases, coffee tables, hall tables, lamp tables, nests of tables, TV units and glass-fronted display units.",
  },
  {
    id: "upholstery",
    title: "Upholstery & Recliners",
    summary:
      "Sofas, corner suites, occasional chairs, footstools, sofa beds, recliner armchairs and supportive riser recliners.",
  },
  {
    id: "office",
    title: "Home Office & Accessories",
    summary:
      "Work-from-home desks, ergonomic office chairs, wall mirrors, framed pictures and Whytes gift vouchers.",
  },
] as const;

export const deliveryOptions = [
  {
    id: "ni-large",
    label: "Northern Ireland — Large Item Delivery (£100+ orders)",
    cost: 29.99,
    costLabel: "£29.99",
    detail: "Delivered directly by Whytes of Crossgar's own transport across Northern Ireland.",
  },
  {
    id: "roi-large",
    label: "Republic of Ireland — Large Item Delivery (£100+ orders)",
    cost: 59.99,
    costLabel: "£59.99",
    detail: "Delivered throughout the Republic of Ireland using our own furniture fleet.",
  },
  {
    id: "ni-small",
    label: "Northern Ireland — Small Item Courier (under £100)",
    cost: 17.99,
    costLabel: "£17.99",
    detail: "Standard courier delivery across Northern Ireland for smaller accessories and pieces.",
  },
  {
    id: "roi-small",
    label: "Republic of Ireland — Small Item Courier (under £100)",
    cost: 24.99,
    costLabel: "£24.99",
    detail: "Standard courier delivery throughout the Republic of Ireland.",
  },
  {
    id: "collect",
    label: "Collect In Store — Killyleagh Street, Crossgar",
    cost: 0,
    costLabel: "Free",
    detail: "Reserve online or by phone and collect from 47–55 Killyleagh Street (usually ready within 5 working days).",
  },
] as const;

export const wcImages = {
  hero: {
    jpg: "/media/concepts/whytes-of-crossgar/crossgar-furniture-gallery.jpg",
    webp1265: "/media/concepts/whytes-of-crossgar/crossgar-furniture-gallery-1265.webp",
    webp640: "/media/concepts/whytes-of-crossgar/crossgar-furniture-gallery-640.webp",
    alt: "Daylit County Down furniture showroom with warm limestone walls, herringbone oak flooring, solid oak dining table, bouclé chairs and walnut sideboard",
    caption: "Generations of solid timber, bedroom and living furniture on Killyleagh Street.",
  },
  detail: {
    jpg: "/media/concepts/whytes-of-crossgar/walnut-upholstery-craft.jpg",
    webp1265: "/media/concepts/whytes-of-crossgar/walnut-upholstery-craft-1265.webp",
    webp640: "/media/concepts/whytes-of-crossgar/walnut-upholstery-craft-640.webp",
    alt: "Close-up of tailored oatmeal herringbone wool upholstery, finely joined walnut furniture, ceramic lamp and fabric swatches in soft side light",
    caption: "Tailored upholstery, German bedroom engineering and personal showroom guidance.",
  },
} as const;

export const wcMapMarkers = [
  { name: "Downpatrick", lon: -5.7168, lat: 54.3265, note: "10 min south", side: "b" as const },
  { name: "Saintfield", lon: -5.8342, lat: 54.4602, note: "10 min north", side: "t" as const },
  { name: "Killyleagh", lon: -5.6508, lat: 54.4025, note: "9 min east", side: "r" as const },
  { name: "Ballynahinch", lon: -5.8977, lat: 54.4018, note: "12 min west", side: "l" as const },
];
