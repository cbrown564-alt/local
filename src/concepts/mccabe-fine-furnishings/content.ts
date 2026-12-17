export const business = {
  name: "McCabe Fine Furnishings",
  town: "Newry",
  address: "62 Downshire Road, Newry, Co. Down, BT34 1EE",
  phone: "028 3026 2695",
  phoneHref: "tel:+442830262695",
  email: "info@mccabesfurniture.com",
  emailHref: "mailto:info@mccabesfurniture.com",
  website: "https://www.mccabesfurniture.com/",
  websiteLabel: "mccabesfurniture.com",
  lat: 54.18275,
  lon: -6.33222,
};

export const mfImages = {
  hero: {
    jpg: "/media/concepts/mccabe-fine-furnishings/newry-bespoke-furniture-showroom.jpg",
    webp1265: "/media/concepts/mccabe-fine-furnishings/newry-bespoke-furniture-showroom-1265.webp",
    webp640: "/media/concepts/mccabe-fine-furnishings/newry-bespoke-furniture-showroom-640.webp",
    alt: "Sunlit furniture showroom gallery with an olive-velvet and oatmeal linen sofa, solid oak coffee table, woven wool rug and arched windows",
    caption: "AI visualisation · Fine furniture and interiors showroom in Newry",
  },
  detail: {
    jpg: "/media/concepts/mccabe-fine-furnishings/upholstery-swatches-solid-oak-craft.jpg",
    webp1265: "/media/concepts/mccabe-fine-furnishings/upholstery-swatches-solid-oak-craft-1265.webp",
    webp640: "/media/concepts/mccabe-fine-furnishings/upholstery-swatches-solid-oak-craft-640.webp",
    alt: "Belgian linen, herringbone wool and terracotta velvet upholstery swatches arranged on solid natural oak beside brass tacks, walnut leg sample and bouclé cushion",
    caption: "AI visualisation · Made-to-order upholstery swatches and solid timber craft",
  },
};

export const showroomDepartments = [
  {
    name: "Bespoke Sofas & Made-to-Order Seating",
    note: "Signature models including Addie, Basalt, Connemara, Fionn, Rowan, Theo, Vienna and Knightsbridge upholstered in your chosen fabric.",
  },
  {
    name: "Bespoke Headboards, Dining Chairs & Barstools",
    note: "Tailored upholstery and timber leg finishes built to coordinate seamlessly across open-plan kitchens and bedrooms.",
  },
  {
    name: "All-Oak Living, Dining & Bedroom Collections",
    note: "Curated ranges including Modern Country All Oak, Normandy, Portobello, Salisbury, Soho, Verona, Isabella and California.",
  },
  {
    name: "Beds & Natural-Filling Mattresses",
    note: "Divan, ottoman, upholstered and solid timber bed frames paired with pocket-sprung and natural-filling mattresses across every UK size.",
  },
  {
    name: "Interior Design Guidance",
    note: "One-to-one room planning inside one of Ireland's largest independent furniture and interiors showrooms.",
  },
  {
    name: "Free Local Delivery & Assembly",
    note: "Complimentary local delivery and in-room assembly included on all large furniture orders.",
  },
];

export const heritageNotes = [
  {
    title: "123 Years · One Family · Five Generations",
    note: "Five generations of the McCabe family advising Newry and County Down homes on lasting furniture made for decades, not one season.",
  },
  {
    title: "One of Ireland's Largest Showrooms",
    note: "Walk full room vignettes across living, dining, bedroom and bespoke upholstery departments on the Downshire Road.",
  },
  {
    title: "Late-Night Thursday Showroom",
    note: "Open until 7:00pm every Thursday alongside Monday to Wednesday, early Friday from 8:30am and Saturday viewing.",
  },
];

export interface ShowroomTrack {
  id: string;
  name: string;
  summary: string;
  guidance: string;
}

export const showroomTracks: ShowroomTrack[] = [
  {
    id: "bespoke-sofa",
    name: "Bespoke Sofa or Corner Suite",
    summary: "Choose from Addie, Basalt, Connemara, Fionn, Rowan, Theo, Vienna or Knightsbridge in your fabric.",
    guidance: "Bring approximate room dimensions or a floor sketch so our Newry team can pull matching fabric books.",
  },
  {
    id: "dining-living",
    name: "Dining & Living Room Collection",
    summary: "Modern Country All Oak, Normandy, Portobello, Salisbury, Soho, Verona and bespoke dining chairs.",
    guidance: "Free local delivery and assembly is included on all large furniture orders.",
  },
  {
    id: "bedroom-mattress",
    name: "Bedroom Furniture & Mattresses",
    summary: "Solid oak wardrobes, upholstered bed frames, bespoke headboards and natural-filling mattresses.",
    guidance: "Let us know your preferred bed size (Single, Small Double, Double, King or Super King).",
  },
  {
    id: "interior-design",
    name: "Interior Design & Showroom Appointment",
    summary: "Multi-room furnishing advice, upholstery coordination and Downshire Road showroom walk-through.",
    guidance: "Book a focused appointment or call in during showroom hours including Thursday late night until 7pm.",
  },
];

export const showroomSlots = [
  "Monday to Wednesday (9:00am to 5:30pm)",
  "Late-night Thursday (9:00am to 7:00pm)",
  "Friday (8:30am to 5:30pm)",
  "Saturday (9:00am to 5:00pm)",
];

export const mfMapMarkers = [
  { name: "Downshire Road Showroom", lat: 54.1828, lon: -6.3322 },
  { name: "Newry Centre", lat: 54.1751, lon: -6.3402 },
  { name: "Warrenpoint", lat: 54.1004, lon: -6.2546 },
  { name: "Rathfriland", lat: 54.2367, lon: -6.1592 },
];
