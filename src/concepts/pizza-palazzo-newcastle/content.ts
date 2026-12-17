export const business = {
  name: "Pizza Palazzo",
  town: "Newcastle",
  address: "98 Main Street, Newcastle, Co. Down, BT33 0AE",
  phone: "028 4372 6444",
  phoneHref: "tel:+442843726444",
  website: "https://pizzapalazzo.com/",
  websiteLabel: "pizzapalazzo.com",
  lat: 54.2118,
  lon: -5.88993,
};

export const ppImages = {
  hero: {
    jpg: "/media/concepts/pizza-palazzo-newcastle/newcastle-stone-oven-pizza-hearth.jpg",
    webp1265: "/media/concepts/pizza-palazzo-newcastle/newcastle-stone-oven-pizza-hearth-1265.webp",
    webp640: "/media/concepts/pizza-palazzo-newcastle/newcastle-stone-oven-pizza-hearth-640.webp",
    alt: "Glowing brick and stone pizza oven behind a freshly stone-baked Margherita pizza resting on a flour-dusted wooden peel over dark slate with fresh basil",
    caption: "AI visualisation · Stone-oven baking on Main Street, Newcastle",
  },
  detail: {
    jpg: "/media/concepts/pizza-palazzo-newcastle/fresh-dough-stone-baked-margherita.jpg",
    webp1265: "/media/concepts/pizza-palazzo-newcastle/fresh-dough-stone-baked-margherita-1265.webp",
    webp640: "/media/concepts/pizza-palazzo-newcastle/fresh-dough-stone-baked-margherita-640.webp",
    alt: "Two stone-baked pizzas on seasoned wooden boards beside bowls of tomato sauce, fresh basil and hand-stretched homemade pizza dough",
    caption: "AI visualisation · Homemade dough and classic stone-baked pizzas",
  },
};

export interface PizzaItem {
  id: string;
  num: string;
  name: string;
  toppings: string;
  prices: { "10": number; "12": number; "14": number };
}

export const pizzas: PizzaItem[] = [
  {
    id: "margherita",
    num: "01",
    name: "Margherita",
    toppings: "Cheese & tomato",
    prices: { "10": 8.0, "12": 9.5, "14": 10.5 },
  },
  {
    id: "funghi",
    num: "02",
    name: "Funghi",
    toppings: "Cheese, tomato & mushroom",
    prices: { "10": 9.0, "12": 10.5, "14": 12.5 },
  },
  {
    id: "pepperoni",
    num: "06",
    name: "Pepperoni",
    toppings: "Cheese, tomato & pepperoni",
    prices: { "10": 9.2, "12": 10.7, "14": 13.5 },
  },
  {
    id: "salerno",
    num: "07",
    name: "Salerno",
    toppings: "Cheese, tomato, mushroom & ham",
    prices: { "10": 9.4, "12": 11.5, "14": 13.5 },
  },
  {
    id: "venezia",
    num: "10",
    name: "Venezia",
    toppings: "Cheese, tomato, mushroom, onion & peppers",
    prices: { "10": 10.0, "12": 12.2, "14": 14.2 },
  },
  {
    id: "marinara",
    num: "13",
    name: "Marinara",
    toppings: "Cheese, tomato, tuna & prawn",
    prices: { "10": 10.2, "12": 12.5, "14": 14.5 },
  },
  {
    id: "volcano",
    num: "16",
    name: "Volcano",
    toppings: "Cheese, chilli sauce, pepperoni, onion & garlic",
    prices: { "10": 10.5, "12": 12.7, "14": 14.2 },
  },
  {
    id: "quattro-stagione",
    num: "19",
    name: "Quattro Stagione",
    toppings: "Cheese, tomato, mushroom, peppers, ham & salami",
    prices: { "10": 10.7, "12": 13.0, "14": 14.5 },
  },
  {
    id: "special",
    num: "20",
    name: "Special",
    toppings: "Cheese, tomato, mushroom, peppers, ham, pepperoni & salami",
    prices: { "10": 11.5, "12": 13.4, "14": 15.1 },
  },
  {
    id: "tutte-le-carni",
    num: "21",
    name: "Tutte Le Carni",
    toppings: "Cheese, tomato, salami, pepperoni, bacon & ham",
    prices: { "10": 12.0, "12": 13.7, "14": 15.9 },
  },
];

export const ovenPillars = [
  {
    name: "27 Years on Main Street",
    note: "A family-run Newcastle pizzeria built on recipes perfected across nearly three decades.",
  },
  {
    name: "Fresh Homemade Dough Daily",
    note: "Hand-prepared dough baked directly on our hot stone oven deck seven days a week.",
  },
  {
    name: "Collection or Local Delivery",
    note: "Call 028 4372 6444 straight to the counter or order via the Pizza Palazzo Newcastle app.",
  },
];

export const ppMapMarkers = [
  { name: "Newcastle Promenade", lat: 54.2124, lon: -5.8878 },
  { name: "Donard Park", lat: 54.2051, lon: -5.8935 },
  { name: "Murlough Beach", lat: 54.2442, lon: -5.8331 },
  { name: "Tollymore Forest", lat: 54.2225, lon: -5.9436 },
];
