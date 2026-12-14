export interface PrintJobSpec {
  id: string;
  name: string;
  guidePrice: string;
  detail: string;
  minOrder: string;
  vatNote: string;
}

export const P2_CONTACT = {
  businessName: "Plus2Print",
  address: "22 Irish Street, Downpatrick, BT30 6BP",
  town: "Downpatrick",
  postcode: "BT30 6BP",
  phone: "028 4461 2225",
  phoneHref: "tel:+442844612225",
  email: "shop@plus2print.com",
  walkInHours: "Monday to Friday, 10:00am to 1:00pm (no appointment needed for document printing, copying, scanning, or laminating)",
  lat: 54.328265,
  lon: -5.714731,
  mapHref: "https://www.google.com/maps/search/?api=1&query=22+Irish+Street+Downpatrick+BT30+6BP",
} as const;

export const P2_MEDIA = {
  hero: {
    src: "/media/concepts/plus2print-downpatrick/printshop-embroidery-hero.jpg",
    srcset:
      "/media/concepts/plus2print-downpatrick/printshop-embroidery-hero-640.webp 640w, /media/concepts/plus2print-downpatrick/printshop-embroidery-hero-1265.webp 1265w",
    alt: "Stacked matte paper stocks, colour swatch fans, spools of navy, crimson, and gold thread, and a folded workwear polo on a birch worktable (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of the Downpatrick print and embroidery bench.",
  },
  stitch: {
    src: "/media/concepts/plus2print-downpatrick/stitch-thread-detail.jpg",
    srcset:
      "/media/concepts/plus2print-downpatrick/stitch-thread-detail-640.webp 640w, /media/concepts/plus2print-downpatrick/stitch-thread-detail-1265.webp 1265w",
    alt: "Multi-needle embroidery heads stitching satin thread cleanly onto dark canvas workwear fabric (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of in-house garment embroidery stitching.",
  },
} as const;

export const P2_JOBS: PrintJobSpec[] = [
  {
    id: "flyers-500",
    name: "500 A5 Full-Colour Flyers Offer",
    guidePrice: "£40 for 500",
    detail: "Our most popular local offer: 500 single-sided A5 flyers on 120gsm paper. DL, A5, and A4 available from 50 to 5,000 (DL from £15 for 50).",
    minOrder: "From 50 flyers",
    vatNote: "No VAT on flyers",
  },
  {
    id: "business-cards",
    name: "Business Cards",
    guidePrice: "From £14",
    detail: "Budget or laminated cards, single or double sided, printed in-house on Irish Street.",
    minOrder: "Small runs welcome",
    vatNote: "Confirm spec when ordering",
  },
  {
    id: "posters-banners",
    name: "Posters & Outdoor PVC Banners",
    guidePrice: "Posters from £10 · Banners from £30",
    detail: "A2, A1, and A0 shop or event posters, plus outdoor PVC and mesh banners and pull-up display stands.",
    minOrder: "From 1 unit",
    vatNote: "Confirm eyelets & sizing",
  },
  {
    id: "embroidery",
    name: "In-House Garment Embroidery",
    guidePrice: "Quoted by logo & garment",
    detail: "Polos, hoodies, softshells, hi-vis workwear, caps, hospitality uniforms, and club kit stitched in-house.",
    minOrder: "No minimum order (from 1 garment)",
    vatNote: "Send logo file for stitch quote",
  },
  {
    id: "tshirts",
    name: "Full-Colour Printed T-Shirts & Hoodies",
    guidePrice: "£8 front · £13 front & back (+ garment)",
    detail: "Single shirts, staff wear, event runs, and club tees printed in full colour with no minimum quantity.",
    minOrder: "No minimum order",
    vatNote: "Bulk event pricing available",
  },
  {
    id: "memorial",
    name: "Memorial Cards, Bookmarkers & Wallet Cards",
    guidePrice: "From £38 for 10",
    detail: "Folded or single cards with photograph, dates, and verse finished in high-gloss laminate, designed with care for families across County Down.",
    minOrder: "From 10 cards",
    vatNote: "Proof checked with family before print",
  },
];

export const P2_SECTORS = [
  "Local trades & builders (hi-vis, polos, van-ready flyers)",
  "Pubs, cafés & restaurants (menus, posters, embroidered aprons)",
  "Sports clubs & schools (training tops, hoodies, pitch banners)",
  "Walk-in counter (phone, email, or USB document printing Mon–Fri 10am–1pm)",
];

export const P2_MAP_MARKERS = [
  { name: "Ardglass", lon: -5.6097, lat: 54.2608, note: "12 min coast", side: "r" as const },
  { name: "Crossgar", lon: -5.7641, lat: 54.4005, note: "10 min drive", side: "l" as const },
  { name: "Killyleagh", lon: -5.6518, lat: 54.4008, note: "12 min drive", side: "r" as const },
  { name: "Strangford", lon: -5.5553, lat: 54.3712, note: "15 min drive", side: "r" as const },
];
