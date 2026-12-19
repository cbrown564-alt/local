import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Ark Community Gardens",
  shortName: "The Ark",
  charity: "Kairos Enterprises",
  town: "Newcastle",
  address: "2a Corrigs Road, Newcastle, Co. Down, BT33 0JZ",
  shortAddress: "2a Corrigs Road, Newcastle, BT33 0JZ",
  phone: "028 4321 8118",
  phoneHref: "tel:+442843218118",
  email: "info@arkcommunitygardens.org",
  emailHref: "mailto:info@arkcommunitygardens.org",
  website: "https://arkcommunitygardens.org/",
  lat: 54.230569,
  lon: -5.895119,
} as const;

export const arkImages = {
  hero: {
    jpg: "/media/concepts/ark-community-gardens/newcastle-polytunnel-raised-beds-mournes.jpg",
    webp1265: "/media/concepts/ark-community-gardens/newcastle-polytunnel-raised-beds-mournes-1265.webp",
    webp640: "/media/concepts/ark-community-gardens/newcastle-polytunnel-raised-beds-mournes-640.webp",
    alt: "Community garden and nursery raised beds of flowers and vegetables beside a polytunnel with the Mourne Mountains rising behind",
    caption:
      "AI-generated visualisation · Raised beds, nursery space and polytunnel grounds beside Corrigs Road, Newcastle",
  },
  bench: {
    jpg: "/media/concepts/ark-community-gardens/garden-potting-bench-woodworking-harvest.jpg",
    webp1265: "/media/concepts/ark-community-gardens/garden-potting-bench-woodworking-harvest-1265.webp",
    webp640: "/media/concepts/ark-community-gardens/garden-potting-bench-woodworking-harvest-640.webp",
    alt: "Timber potting and woodworking bench with terracotta herb pots, harvested carrots, cut sweet peas, garden trowel and wood shavings",
    caption:
      "AI-generated visualisation · Hands-on gardening, woodworking, crafts and shared harvests at The Ark",
  },
} as const;

export const programmes = [
  {
    id: "gardening",
    title: "Flowers, Fruit & Vegetables",
    detail:
      "Learn practical seasonal growing across acres of shared outdoor beds and nursery space beside the Burrendale Hotel in Newcastle.",
  },
  {
    id: "woodworking",
    title: "Woodworking & Creative Crafts",
    detail:
      "Develop hands-on workshop skills and creative talents in a relaxed, supportive shared space open to all experience levels.",
  },
  {
    id: "nutrition",
    title: "Food, Nutrition & Wellbeing",
    detail:
      "Connect fresh home-grown produce with everyday cooking, outdoor activity and friendship to strengthen health and mental wellbeing.",
  },
  {
    id: "farm-shop",
    title: "Ark Farm Shop & Volunteering",
    detail:
      "Visit the garden nursery and Ark Farm Shop, or join local volunteers helping care for the grounds and welcome neighbours.",
  },
] as const;

export const coreValues = [
  {
    name: "Caring",
    text: "Grounded in practical care for every person who comes through the gates, especially those navigating difficult seasons.",
  },
  {
    name: "Accountable",
    text: "Committed to integrity and transparency to the local community, partners and one another across Kairos Enterprises.",
  },
  {
    name: "Inclusive",
    text: "Open to individuals and groups of every age, background, denomination or faith without discrimination.",
  },
  {
    name: "Respectful",
    text: "Maintained through shared consideration, encouraging language and calm team discipline across every session.",
  },
] as const;

export const arkMapMarkers: MapMarker[] = [
  { name: "Newcastle Centre", lon: -5.889, lat: 54.214, note: "4 min south", side: "b" },
  { name: "Tollymore Park", lon: -5.932, lat: 54.223, note: "5 min west", side: "l" },
  { name: "Murlough Dunes", lon: -5.839, lat: 54.252, note: "6 min north-east", side: "r" },
  { name: "Dundrum", lon: -5.845, lat: 54.259, note: "7 min north-east", side: "t" },
];
