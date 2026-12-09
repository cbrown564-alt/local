import type { MapMarker } from "../_shell/LocalAreaMap.astro";
import type { SpecimenGroup } from "../_shell/SpecimenSheet.astro";

export const SAMUELS_CONTACT = {
  businessName: "Samuel's Antique Emporium",
  mapBusinessName: "Samuel's Antiques",
  address: "39 High Street, Ballynahinch, Co. Down, BT24 8AB",
  shortAddress: "39 High Street, Ballynahinch, BT24 8AB",
  phone: "07553 475771",
  phoneHref: "tel:+447553475771",
  email: "info@samuelsantiqueemporium.co.uk",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Samuels+Antique+Emporium+39+High+Street+Ballynahinch+BT24+8AB",
} as const;

export interface CollectionCategory {
  id: string;
  label: string;
  heading: string;
  summary: string;
  detail: string;
  selectValue: string;
  highlights: string[];
}

export const SAMUELS_CATEGORIES: CollectionCategory[] = [
  {
    id: "victorian-furniture",
    label: "Victorian furniture",
    heading: "Victorian-era furniture chosen for character and proportion.",
    summary: "Period timber pieces sourced for lived-in rooms and discerning interiors.",
    detail:
      "Stock turns over as individual pieces are discovered. Get in touch before travelling to Ballynahinch if you are looking for a specific era, finish or room piece.",
    selectValue: "Victorian-era furniture",
    highlights: [
      "Curated Victorian-era furniture pieces in the heart of Ballynahinch",
      "Individual items selected for period detail and original character",
      "Call 07553 475771 or email ahead to check pieces currently on the floor",
    ],
  },
  {
    id: "vintage-retro",
    label: "Vintage & retro",
    heading: "Vintage finds and charming retro decor for home styling.",
    summary: "Distinctive twentieth-century accents that sit naturally alongside period furniture.",
    detail:
      "From charming retro home decor to standout vintage talking points, our High Street emporium pairs classic antiques with nostalgic pieces full of personality.",
    selectValue: "Vintage & retro decor",
    highlights: [
      "Vintage items and charming retro decor selected piece by piece",
      "Ideal for thoughtful gifts, styling accents and interior projects",
      "Available to view in person at 39 High Street or enquire remotely",
    ],
  },
  {
    id: "collectibles",
    label: "Rare collectibles",
    heading: "One-of-a-kind collectibles for dedicated collectors.",
    summary: "Small-scale curiosities, display objects and unusual finds you rarely meet twice.",
    detail:
      "Because many pieces are genuinely one-of-a-kind, collectors regularly telephone or email with their areas of interest so we can confirm what is currently in stock.",
    selectValue: "One-of-a-kind collectibles",
    highlights: [
      "One-of-a-kind collectibles curated across changing High Street stock",
      "Direct sourcing enquiries welcomed by email or telephone",
      "Selected pieces also listed through our online eBay shop",
    ],
  },
  {
    id: "remote-buying",
    label: "eBay & remote buying",
    heading: "Browse from afar via our eBay shop with PayPal purchasing.",
    summary: "Buy selected antiques and collectibles online wherever you are based.",
    detail:
      "Alongside browsing in Ballynahinch, Samuel's Antique Emporium sells online through our eBay shop with PayPal purchasing. Contact us directly with questions on any piece.",
    selectValue: "Online eBay shop & remote purchasing",
    highlights: [
      "Online eBay shop with PayPal purchasing available for remote buyers",
      "Direct email and telephone guidance before committing to a piece",
      "In-person viewing at 39 High Street, Ballynahinch by calling ahead",
    ],
  },
];

export const SALON_HIGHLIGHTS = [
  {
    title: "Curated High Street emporium",
    note: "Antiques, Victorian-era furniture, vintage pieces, charming retro decor and one-of-a-kind collectibles in Ballynahinch.",
  },
  {
    title: "Online eBay shop with PayPal",
    note: "Selected items are offered online via eBay with PayPal purchasing for collectors further afield.",
  },
  {
    title: "Confirm before travelling",
    note: "Call 07553 475771 or email info@samuelsantiqueemporium.co.uk before making a special journey.",
  },
];

export const SOURCING_LEDGER = [
  {
    title: "Visiting 39 High Street",
    detail:
      "Located in the heart of Ballynahinch, Co. Down (BT24 8AB). Opening times are not published as fixed hours, so please ring 07553 475771 or email before travelling.",
  },
  {
    title: "Collector & sourcing notes",
    detail:
      "Looking for a particular Victorian piece, vintage accent or collectible? Send your brief to info@samuelsantiqueemporium.co.uk and we will let you know what is currently in the emporium.",
  },
  {
    title: "Online eBay shop & PayPal",
    detail:
      "Remote buyers can purchase selected listings through our eBay shop using PayPal, or enquire directly for details on pieces currently on display.",
  },
];

export const SAMUELS_SPECIMEN_GROUPS: SpecimenGroup[] = [
  {
    id: "victorian",
    label: "Victorian Furniture",
    items: [
      {
        name: "Victorian-era furniture",
        note: "Curated period furniture selected for craftsmanship, patina and character in our Ballynahinch emporium.",
        meta: "39 High Street",
      },
      {
        name: "Changing floor stock",
        note: "Pieces are individual finds; telephone 07553 475771 or email ahead for current availability.",
        meta: "By enquiry",
      },
    ],
  },
  {
    id: "vintage",
    label: "Vintage & Retro Decor",
    items: [
      {
        name: "Vintage homeware & objects",
        note: "Hand-picked vintage items chosen to bring warmth and story to period or contemporary rooms.",
        meta: "Curated stock",
      },
      {
        name: "Charming retro decor",
        note: "Distinctive retro decorative pieces for shelves, mantels, studies and gifting.",
        meta: "In store & online",
      },
    ],
  },
  {
    id: "collectibles",
    label: "Rare Collectibles",
    items: [
      {
        name: "One-of-a-kind collectibles",
        note: "Unusual curiosities and singular collector's pieces discovered across our changing stock.",
        meta: "One-off pieces",
      },
      {
        name: "Collector enquiries",
        note: "Email info@samuelsantiqueemporium.co.uk with what you collect to hear about relevant pieces.",
        meta: "Direct contact",
      },
    ],
  },
  {
    id: "remote",
    label: "Remote Purchasing & Visit Info",
    items: [
      {
        name: "Online eBay shop",
        note: "Selected antiques, vintage pieces and collectibles available online with PayPal purchasing.",
        meta: "PayPal accepted",
      },
      {
        name: "Before you travel",
        note: "Call 07553 475771 or email info@samuelsantiqueemporium.co.uk to confirm opening times before visiting 39 High Street, Ballynahinch, BT24 8AB.",
        meta: "07553 475771",
      },
    ],
  },
];

export const SAMUELS_MAP_MARKERS: MapMarker[] = [
  {
    name: "Ballynahinch Market Square",
    lat: 54.414,
    lon: -5.926,
    note: "Heart of Ballynahinch",
    side: "l",
  },
  {
    name: "Montalto Estate",
    lat: 54.3895,
    lon: -5.8825,
    note: "Just south of town",
    side: "r",
  },
  {
    name: "Saintfield",
    lat: 54.4602,
    lon: -5.8342,
    note: "Northeast along A21",
    side: "r",
  },
  {
    name: "Spa",
    lat: 54.3742,
    lon: -5.8965,
    note: "South along Spa Road",
    side: "b",
  },
];
