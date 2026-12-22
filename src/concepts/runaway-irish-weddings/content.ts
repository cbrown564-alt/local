import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Runaway Irish Weddings",
  shortName: "Runaway Irish Weddings",
  town: "Crossgar",
  address: "The Rocks, 10 The Craig Lane, Crossgar, BT30 9FE",
  phone: "07581 307133",
  phoneHref: "tel:+447581307133",
  email: "runawayirishweddings@gmail.com",
  emailHref: "mailto:runawayirishweddings@gmail.com",
  website: "https://runawayirishweddings.com/",
  lat: 54.376124,
  lon: -5.716212,
} as const;

export const rwImages = {
  hero: {
    jpg: "/media/concepts/runaway-irish-weddings/pondside-garden-ceremony.jpg",
    webp1265: "/media/concepts/runaway-irish-weddings/pondside-garden-ceremony-1265.webp",
    webp640: "/media/concepts/runaway-irish-weddings/pondside-garden-ceremony-640.webp",
    alt: "Wooden chairs facing a flower arch on a flagstone terrace beside a lily pond, with lights strung between trees",
    caption: "AI-generated visualisation · A small ceremony set out by the pond",
  },
  detail: {
    jpg: "/media/concepts/runaway-irish-weddings/wildflower-bouquet-workbench.jpg",
    webp1265: "/media/concepts/runaway-irish-weddings/wildflower-bouquet-workbench-1265.webp",
    webp640: "/media/concepts/runaway-irish-weddings/wildflower-bouquet-workbench-640.webp",
    alt: "Loose bouquet of garden roses, sweet pea, foxglove and fern tied with blue ribbon on a wooden workbench",
    caption: "AI-generated visualisation · Garden roses, sweet pea and fern",
  },
} as const;

export const rwDay = [
  { time: "12pm", hour: 12, title: "Guests arrive", text: "People find the garden, and each other." },
  { time: "1 to 2pm", hour: 13.5, title: "The ceremony", text: "By the pond, or indoors if the sky says so." },
  { time: "4 to 5pm", hour: 16.5, title: "The meal", text: "In the Floral Dining Room, or the courtyard when it's warm." },
  { time: "11pm", hour: 23, title: "Last song", text: "The evening ends. Your guests go home and you stay." },
] as const;

export const rwPlaces = [
  { name: "Pond terrace", note: "Our old favourite for a ceremony" },
  { name: "Wild flower meadow", note: "For the wild at heart" },
  { name: "Courtyard", note: "Fairy lights, and meals in summer" },
  { name: "Coastal Room", note: "Candlelit ceremonies indoors, seats 24" },
  { name: "Floral Dining Room", note: "Where the meal is served" },
  { name: "Summer House", note: "Yours for the night, with the hot tub" },
] as const;

export const rwAdds = [
  { name: "Two witnesses", price: 80, id: "witnesses" },
  { name: "Extra Summer House night", price: 250, id: "night" },
  { name: "Extra guest room", price: 150, id: "room" },
  { name: "Photographer", price: 500, id: "photo" },
] as const;

export const rwMarkers: MapMarker[] = [
  { name: "Crossgar", lon: -5.7603, lat: 54.3983, note: "Nearest village", side: "l" },
  { name: "Killyleagh", lon: -5.65, lat: 54.4003, note: "Castle and lough", side: "r" },
  { name: "Downpatrick", lon: -5.7156, lat: 54.3278, note: "Cathedral", side: "r" },
  { name: "Castle Ward", lon: -5.58, lat: 54.3685, note: "Strangford Lough", side: "r" },
];
