import type { MapMarker } from "../_shell/LocalAreaMap.astro";
import type { SpecimenGroup } from "../_shell/SpecimenSheet.astro";

export const annettsFramingMeta = {
  businessName: "Annett's Picture Framing",
  mapName: "Annett's Framing",
  address: "29 Rath Road, Warrenpoint, Co. Down, BT34 3RX",
  phone: "028 4125 8081",
  phoneHref: "tel:+442841258081",
  email: "info@annettspictureframing.com",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=29+Rath+Road+Warrenpoint+BT34+3RX",
  coords: {
    lat: 54.108162,
    lon: -6.235031,
  },
} as const;

export interface CapabilityRow {
  stage: string;
  detail: string;
}

export const framingCapabilities: CapabilityRow[] = [
  {
    stage: "Concept & Design Review",
    detail: "Technical review of artwork schedules, profiles, proportions and glazing options.",
  },
  {
    stage: "Sampling",
    detail: "Pre-production frame, finish and mount samples supplied ahead of contract sign-off.",
  },
  {
    stage: "In-House Volume Manufacturing",
    detail: "Consistent batch production at our Warrenpoint workshop for multi-room and roll-out schedules.",
  },
  {
    stage: "Large-Format & Custom Mirrors",
    detail: "Oversized artwork framing and bespoke framed mirrors engineered for commercial interiors.",
  },
  {
    stage: "Bespoke Profiles, Mounts & Glazing",
    detail: "Tailored timber mouldings, custom finishes, precision mounts and architectural glazing.",
  },
  {
    stage: "Custom Packing, Pallet Shipping & Installation",
    detail: "Protective export crating, UK, Ireland and international pallet shipping plus on-site installation.",
  },
];

export interface ClientSector {
  name: string;
  detail: string;
}

export const clientSectors: ClientSector[] = [
  {
    name: "Interior Designers & Design Studios",
    detail: "Sample support, custom finishes and artwork framing matched to room schemes.",
  },
  {
    name: "Hospitality Groups & Hotels",
    detail: "Volume bedroom, corridor and public-area framing plus custom mirrors.",
  },
  {
    name: "Cruise-Ship & Maritime Refit Teams",
    detail: "Contract production, custom export packing and schedule-led logistics.",
  },
  {
    name: "Corporate Offices & Multi-Site Workplaces",
    detail: "Coordinated workplace framing across headquarters and regional sites.",
  },
  {
    name: "Retail & Visual Merchandising",
    detail: "Repeat display framing and large-format frames built for high-footfall spaces.",
  },
  {
    name: "Artists, Photographers & Galleries",
    detail: "Exhibition-ready profiles, archival mounts and bespoke glazing.",
  },
  {
    name: "Schools, Universities & Public Campuses",
    detail: "Durable framed displays and multi-room campus installations.",
  },
  {
    name: "Luxury Residential & Show Apartments",
    detail: "Bespoke timber profiles, custom mirrors and turnkey delivery.",
  },
];

export const annettsSpecimenGroups: SpecimenGroup[] = [
  {
    id: "capability",
    label: "End-to-End Capability",
    items: framingCapabilities.map((item) => ({
      name: item.stage,
      note: item.detail,
    })),
  },
  {
    id: "sectors",
    label: "Client Sectors",
    items: clientSectors.map((sector) => ({
      name: sector.name,
      note: sector.detail,
    })),
  },
  {
    id: "workshop",
    label: "Warrenpoint Workshop",
    items: [
      {
        name: "Address",
        note: annettsFramingMeta.address,
        meta: "Co. Down",
      },
      {
        name: "Heritage & Reach",
        note: "Over 30 years' experience serving the UK, Ireland and international framing projects.",
        meta: "30+ years",
      },
      {
        name: "Direct Contact",
        note: `${annettsFramingMeta.phone} · ${annettsFramingMeta.email}`,
        meta: "Enquiries",
      },
    ],
  },
];

export const annettsMapMarkers: MapMarker[] = [
  { name: "Warrenpoint Harbour", lat: 54.0975, lon: -6.2495, note: "Town waterfront", side: "l" },
  { name: "Rostrevor", lat: 54.1018, lon: -6.2015, note: "East along the coast", side: "r" },
  { name: "Newry", lat: 54.1755, lon: -6.3402, note: "North-west on A2", side: "t" },
  { name: "Carlingford Lough", lat: 54.065, lon: -6.185, note: "Sea lough", side: "b" },
];
