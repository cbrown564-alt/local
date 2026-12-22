import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "The Animal Physio NI",
  shortName: "The Animal Physio NI",
  town: "Castlewellan",
  address: "11 Burrenreagh Road, Castlewellan, BT31 9HH",
  phone: "07922 168072",
  phoneHref: "tel:+447922168072",
  email: "teresa@theanimalphysio-ni.com",
  emailHref: "mailto:teresa@theanimalphysio-ni.com",
  website: "https://www.theanimalphysio-ni.com/",
  lat: 54.245152,
  lon: -5.959351,
} as const;

export const apImages = {
  hero: {
    jpg: "/media/concepts/the-animal-physio-ni/collie-underwater-treadmill.jpg",
    webp1265: "/media/concepts/the-animal-physio-ni/collie-underwater-treadmill-1265.webp",
    webp640: "/media/concepts/the-animal-physio-ni/collie-underwater-treadmill-640.webp",
    alt: "Black and white collie standing chest-deep in a glass-sided underwater treadmill in a green-tiled room",
    caption: "AI-generated visualisation · A collie in an underwater treadmill. In our sessions a therapist is always in with your pet",
  },
  detail: {
    jpg: "/media/concepts/the-animal-physio-ni/dog-rehab-mat-balance-kit.jpg",
    webp1265: "/media/concepts/the-animal-physio-ni/dog-rehab-mat-balance-kit-1265.webp",
    webp640: "/media/concepts/the-animal-physio-ni/dog-rehab-mat-balance-kit-640.webp",
    alt: "Golden labrador lying relaxed on a padded green mat beside low poles and balance cushions",
    caption: "AI-generated visualisation · Mat, poles and balance cushions",
  },
} as const;

export const apCare = [
  { group: "By hand", items: ["Massage and soft tissue work", "Stretching and passive movement", "Joint mobilisation", "Kinesiology taping"] },
  { group: "In the water", items: ["Underwater treadmill, with a therapist in beside your pet", "Warm water, with the depth and speed set for each animal"] },
  { group: "With equipment", items: ["Muscle stimulation (machines can be hired for home)", "Pulsed electromagnetic therapy", "Therapeutic ultrasound", "Laser and red light therapy"] },
  { group: "At home", items: ["An exercise programme made for your pet", "Written advice you can go back to"] },
] as const;

export const apSteps = [
  { when: "Before you come", title: "Your vet says yes", text: "We need written consent from your vet, so we know your pet's history and medication. You'll have two short forms to fill in too." },
  { when: "First visit", title: "An hour, or a little more", text: "Questions first, while your pet has a sniff around. Then Teresa looks at how they move, and there's time for a short treatment." },
  { when: "Afterwards", title: "It's all written down", text: "You get a report on what was found and what to do at home. Your vet gets a copy." },
  { when: "From then on", title: "45-minute sessions", text: "Most of the time goes on treatment, and the plan changes as your pet does." },
] as const;

export const apMarkers: MapMarker[] = [
  { name: "Castlewellan", lon: -5.943, lat: 54.2575, note: "Nearest town", side: "r" },
  { name: "Newcastle", lon: -5.89, lat: 54.2167, note: "Seafront", side: "r" },
  { name: "Rathfriland", lon: -6.1578, lat: 54.2365, note: "Hill town", side: "l" },
  { name: "Ballynahinch", lon: -5.8975, lat: 54.4022, note: "Market town", side: "r" },
];
