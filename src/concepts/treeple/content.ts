import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Treeple Ltd",
  shortName: "Treeple",
  town: "Downpatrick",
  address: "7 Tullynaskeagh Road, Downpatrick, BT30 7EJ",
  phone: "028 4421 8131",
  phoneHref: "tel:+442844218131",
  email: "info@treeple.co.uk",
  emailHref: "mailto:info@treeple.co.uk",
  website: "https://treeple.co.uk/",
  lat: 54.303522,
  lon: -5.634806,
} as const;

export const tpImages = {
  hero: {
    jpg: "/media/concepts/treeple/tall-conifer-hedge-reduction.jpg",
    webp1265: "/media/concepts/treeple/tall-conifer-hedge-reduction-1265.webp",
    webp640: "/media/concepts/treeple/tall-conifer-hedge-reduction-640.webp",
    alt: "Garden conifer hedge, tall and shaggy on the left and cut to half the height with a level top on the right",
    caption: "AI-generated visualisation · A conifer hedge part way through a reduction",
  },
  detail: {
    jpg: "/media/concepts/treeple/arborist-rope-saw-ash-logs.jpg",
    webp1265: "/media/concepts/treeple/arborist-rope-saw-ash-logs-1265.webp",
    webp640: "/media/concepts/treeple/arborist-rope-saw-ash-logs-640.webp",
    alt: "Orange climbing helmet, coiled rope, karabiners and a pruning saw resting on freshly cut logs in woodland",
    caption: "AI-generated visualisation · Climbing kit on fresh-cut logs",
  },
} as const;

export const tpWork = [
  { name: "Tree removal", note: "Felled in one, or taken down in pieces with ropes where space is tight." },
  { name: "Conifer hedge reductions", note: "Up to half the height, with one or both faces cut back." },
  { name: "Crown thinning", note: "Rubbing and doubled branches out, light in." },
  { name: "Pruning", note: "Height or spread reduced, natural shape kept." },
  { name: "Stump grinding", note: "Below ground level, so you can plant again." },
  { name: "Hedge cutting", note: "Regrowth trimmed and shrubs shaped." },
  { name: "Overhead line clearance", note: "Some jobs need NIE to switch the power off first." },
  { name: "Firewood processing", note: "Cut to the length you want, for you to stack and season." },
  { name: "Garden maintenance", note: "Overgrown borders and creepers brought back into line." },
  { name: "Woodland schemes", note: "Management, consultancy and advice." },
] as const;

export const tpMarkers: MapMarker[] = [
  { name: "Killyleagh", lon: -5.65, lat: 54.4003, side: "r" },
  { name: "Crossgar", lon: -5.7603, lat: 54.3983, side: "l" },
  { name: "Annacloy", lon: -5.779, lat: 54.356, side: "l" },
  { name: "Newcastle", lon: -5.89, lat: 54.2167, side: "l" },
  { name: "Hillsborough", lon: -6.084, lat: 54.462, side: "b" },
];
