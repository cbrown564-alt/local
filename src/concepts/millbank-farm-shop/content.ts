import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const MBF_CONTACT = {
  businessName: "Millbank Farm Shop",
  shopAddress: "28–30 Main Street, Saintfield, Co. Down, BT24 7AA",
  shortShopAddress: "28–30 Main Street, Saintfield, BT24 7AA",
  farmAddress: "11 Mill Road, Killinchy, Co. Down",
  since: "1889",
  phone: "028 9751 2692",
  phoneHref: "tel:+442897512692",
  email: "sales@millbankfarm.com",
  emailHref: "mailto:sales@millbankfarm.com",
  enquiryTo: "sales@millbankfarm.com (Millbank Farm Shop)",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Millbank+Farm+Shop+28-30+Main+Street+Saintfield+BT24+7AA",
  lat: 54.4604,
  lon: -5.8316,
} as const;

export interface BasketSpecimen {
  id: string;
  name: string;
  counter: string;
  unit: string;
  note: string;
  img: string;
  alt: string;
  defaultSelected?: boolean;
}

export const MBF_SPECIMENS: BasketSpecimen[] = [
  {
    id: "wheaten",
    name: "Fresh Wheaten Loaf",
    counter: "Bakery Table",
    unit: "Whole loaf",
    note: "Coarse buttermilk wheaten baked for the Main Street counter.",
    img: "/media/concepts/millbank-farm-shop/cutout-wheaten.webp",
    alt: "Whole crusty County Down wheaten loaf on a transparent background",
    defaultSelected: true,
  },
  {
    id: "cheese",
    name: "Farmhouse Cheddar Wedge",
    counter: "Deli & Dairy",
    unit: "Hand-cut wedge",
    note: "Mature local cheese selected to pair with crusty bread and chutneys.",
    img: "/media/concepts/millbank-farm-shop/cutout-cheese.webp",
    alt: "Wedge of aged farmhouse cheddar cheese on a transparent background",
    defaultSelected: true,
  },
  {
    id: "carrots",
    name: "Bunched County Down Carrots",
    counter: "Greengrocer",
    unit: "Seasonal bunch",
    note: "Earth-fresh roots gathered with feathery tops for roasting or soups.",
    img: "/media/concepts/millbank-farm-shop/cutout-carrots.webp",
    alt: "Fresh bunch of heritage carrots with green tops on a transparent background",
    defaultSelected: true,
  },
  {
    id: "jam",
    name: "Small-Batch Berry Preserve",
    counter: "Larder Shelves",
    unit: "Glass jar",
    note: "Fruit-rich preserve ready for scones, wheaten, and morning toast.",
    img: "/media/concepts/millbank-farm-shop/cutout-jam.webp",
    alt: "Jar of homemade berry jam with cloth lid on a transparent background",
  },
  {
    id: "apples",
    name: "Orchard Bramley & Eating Apples",
    counter: "Fruit Crates",
    unit: "Seasonal bag",
    note: "Crisp orchard apples for tarts, chutneys, and the kitchen fruit bowl.",
    img: "/media/concepts/millbank-farm-shop/cutout-apples.webp",
    alt: "Cluster of crisp orchard apples on a transparent background",
  },
];

export const MBF_FARM_STORIES = [
  {
    label: "11 Mill Road, Killinchy",
    title: "Six generations on the land since 1889",
    body: "Our family has farmed at Mill Road in Killinchy since 1889. Every shelf on Saintfield Main Street is shaped by the rhythm of the fields a few miles down the road.",
  },
  {
    label: "Pasture & Flock",
    title: "Sheep, broiler chickens & Highland cattle",
    body: "Alongside our sheep flock and broiler chickens, our Highland cows graze County Down pasture — part of a working mixed family farm rooted in practical stewardship.",
  },
  {
    label: "Cut From the Field",
    title: "Seasonal flowers & daily harvest",
    body: "Through the growing months, home-grown seasonal flowers sit beside fresh vegetables, local dairy, bakery trays, and pantry staples in Saintfield.",
  },
] as const;

export const MBF_PANTRY_ITEMS = [
  {
    title: "Takeaway Coffee",
    desc: "Freshly brewed barista coffees poured to order from 09:00 Tuesday to Saturday.",
  },
  {
    title: "Farm Shop Toasties",
    desc: "Pressed to order using cheeses, breads, meats, and chutneys straight off our own shop shelves.",
  },
  {
    title: "Fresh Smoothies",
    desc: "Blended daily from seasonal fruit and produce stocked in the farm shop.",
  },
] as const;

export const MBF_HOURS = [
  {
    place: "Millbank Farm Shop",
    days: "Monday – Saturday",
    hours: "09:00 – 17:30",
    note: "Closed Sundays · 28–30 Main Street, Saintfield",
  },
  {
    place: "The Pantry Counter",
    days: "Tuesday – Saturday",
    hours: "09:00 – 16:30",
    note: "Takeaway coffee, toasties & smoothies made from farm shop produce",
  },
] as const;

export const MBF_MAP_MARKERS: MapMarker[] = [
  {
    name: "Family Farm (11 Mill Rd, Killinchy)",
    lat: 54.4552,
    lon: -5.7025,
    note: "12 mins east · Est. 1889",
    side: "r",
  },
  {
    name: "Ballynahinch",
    lat: 54.4021,
    lon: -5.8965,
    note: "10 mins south-west",
    side: "l",
  },
  {
    name: "Comber",
    lat: 54.5503,
    lon: -5.7448,
    note: "14 mins north-east",
    side: "t",
  },
  {
    name: "Downpatrick",
    lat: 54.3265,
    lon: -5.7182,
    note: "18 mins south",
    side: "b",
  },
];
