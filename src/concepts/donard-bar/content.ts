export const business = {
  name: "Donard Bar",
  town: "Newcastle",
  address: "27 Main Street, Newcastle, Co. Down, BT33 0AD",
  phone: "028 4372 2614",
  phoneHref: "tel:+442843722614",
  email: "info@donardbar.co.uk",
  emailHref: "mailto:info@donardbar.co.uk",
  website: "https://donardbar.co.uk/",
  websiteLabel: "donardbar.co.uk",
  lat: 54.21385,
  lon: -5.88903,
};

export const dbImages = {
  hero: {
    jpg: "/media/concepts/donard-bar/tap-room-amber-stage.jpg",
    webp1265: "/media/concepts/donard-bar/tap-room-amber-stage-1265.webp",
    webp640: "/media/concepts/donard-bar/tap-room-amber-stage-640.webp",
    alt: "Warm-lit Newcastle bar and intimate tap room lounge with amber backlit bottle shelves, brass tap handles and live acoustic music corner",
    caption: "AI visualisation · Main Bar and The Tap Room evening atmosphere",
  },
  detail: {
    jpg: "/media/concepts/donard-bar/stone-baked-pizza-cocktails.jpg",
    webp1265: "/media/concepts/donard-bar/stone-baked-pizza-cocktails-1265.webp",
    webp640: "/media/concepts/donard-bar/stone-baked-pizza-cocktails-640.webp",
    alt: "Stone-baked pepperoni and goat's cheese pizza, buffalo chicken wings, steak tacos, amber cocktails and dark stout on a weathered oak table",
    caption: "AI visualisation · Stone-baked pizzas, wings, tacos and cocktails",
  },
};

export const pizzas = [
  { name: "The Basic", desc: "Classic Margherita.", price: "£10" },
  { name: "The Pepperoni", desc: "Double pepperoni with optional chilli flakes and basil.", price: "£11" },
  { name: "The Punter", desc: "Chicken, bacon and mushroom.", price: "£12" },
  { name: "The Don", desc: "Homemade Italian meatball, red onion, sun-dried tomatoes and pepperoni.", price: "£13" },
  { name: "The Goat", desc: "Chicken, goat's cheese, spinach and red onion.", price: "£13" },
  { name: "The Veggie 5", desc: "Sun-dried tomatoes, spinach, goat's cheese, red pepper and caramelised onion.", price: "£13" },
  { name: "The Taj", desc: "Tandoori chicken, spinach, red pepper chilli jam and cherry tomato.", price: "£14" },
  { name: "The Messi Mexican", desc: "Fajita chicken, jalapenos, caramelised onion, guacamole, sour cream and tortilla chips.", price: "£14" },
  { name: "BBQ Meat Feast", desc: "Homemade BBQ base, bacon, pepperoni, ham and Italian meatball.", price: "£15" },
];

export const barPlates = [
  { name: "Homemade Chicken Wings", desc: "Buffalo sauce with sour cream drizzle, or sticky hoisin with scallions, chilli and sesame.", price: "£8 / £10" },
  { name: "Homemade Chicken Goujons", desc: "Plain panko crumb or garlic herb and lemon, served with homemade chips.", price: "£10" },
  { name: "Tacos (Steak, Chicken or Veggie)", desc: "Mexican marinated rump steak, spiced chicken, or Cajun panko courgette with slaw and guacamole.", price: "2 for £9 · 3 for £11" },
  { name: "Loaded Fries", desc: "Garlic, crispy bacon, melted cheese and onion.", price: "£13" },
  { name: "Pane All'Aglio", desc: "Garlic pizza base finished with melted cheese.", price: "£9" },
];

export const weeklyRhythm = [
  { slot: "Monday – Friday, 5:00pm – 7:00pm", title: "Happy Hour", detail: "Pints £4.50 and selected bottles £3 across the bar." },
  { slot: "Friday from 9:00pm", title: "Tap Room Live Music", detail: "Free entry live band on our Tap Room stage to launch the weekend." },
  { slot: "Saturday, 8:00pm – 10:30pm", title: "Saturday Night Sessions", detail: "Live local musicians alongside cocktails and draught pours until 1:00am." },
  { slot: "Sunday, 4:00pm – 7:00pm", title: "Half-Price Pizzas & Live Music", detail: "Half-price pizzas from 4:00pm–7:00pm with live music from 4:00pm–6:30pm." },
];

export const dbMapMarkers = [
  { name: "Newcastle Promenade", lat: 54.2121, lon: -5.8878 },
  { name: "Donard Park", lat: 54.2059, lon: -5.8937 },
  { name: "Royal County Down", lat: 54.2185, lon: -5.8825 },
  { name: "Dundrum", lat: 54.2591, lon: -5.8442 },
];
