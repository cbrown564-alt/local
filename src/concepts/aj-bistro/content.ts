export const business = {
  name: "AJ's Diner",
  alsoKnownAs: "AJ Bistro",
  town: "Crossgar",
  address: "49 Downpatrick Street, Crossgar, Co. Down, BT30 9EA",
  phone: "028 4483 2657",
  phoneHref: "tel:+442844832657",
  website: "https://ajsdinercrossgar.co.uk/",
  websiteLabel: "ajsdinercrossgar.co.uk",
  hours: "Tuesday to Sunday, 10:00am to 8:00pm (Closed Mondays)",
  lat: 54.39619,
  lon: -5.76111,
};

export const ajImages = {
  hero: {
    jpg: "/media/concepts/aj-bistro/crossgar-modern-diner-table.jpg",
    webp1265: "/media/concepts/aj-bistro/crossgar-modern-diner-table-1265.webp",
    webp640: "/media/concepts/aj-bistro/crossgar-modern-diner-table-640.webp",
    alt: "Bright modern dining room with upholstered booths, warm pendant lights and freshly laid tables inside a Crossgar diner",
    caption: "AI visualisation · Bright modern dining room booths and tables at AJ's Diner in Crossgar",
  },
  detail: {
    jpg: "/media/concepts/aj-bistro/ulster-breakfast-lasagne-spread.jpg",
    webp1265: "/media/concepts/aj-bistro/ulster-breakfast-lasagne-spread-1265.webp",
    webp640: "/media/concepts/aj-bistro/ulster-breakfast-lasagne-spread-640.webp",
    alt: "All-day diner spread featuring an Ulster full breakfast with soda and potato bread, homemade lasagne with salad and peas, and ice cream sundaes",
    caption: "AI visualisation · Full breakfast, home-made lasagne and Maud's ice cream served all day",
  },
};

export type MenuGroupId = "breakfast-mains" | "sandwiches-jackets" | "specials-icecream";

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  group: MenuGroupId;
  detail: string;
}

export const menuItems: MenuItem[] = [
  {
    id: "full-breakfast",
    name: "AJ's Full Breakfast",
    category: "Breakfast",
    group: "breakfast-mains",
    detail:
      "2 sausages, 2 bacon, 2 fried eggs, soda and potato bread, hash brown, mushrooms and grilled tomato.",
  },
  {
    id: "classic-burger",
    name: "AJ's Classic Burger",
    category: "Burgers & Mains",
    group: "breakfast-mains",
    detail:
      "1/2lb pure beef burger finished with a bacon and cheese melt, served in a toasted bun with coleslaw.",
  },
  {
    id: "home-made-lasagne",
    name: "Home Made Lasagne",
    category: "Burgers & Mains",
    group: "breakfast-mains",
    detail:
      "Rich ground beef lasagne served with side salad, garden peas, coleslaw and your choice of side.",
  },
  {
    id: "open-sandwiches-salads",
    name: "Open Sandwiches & Salads",
    category: "Sandwiches & Jackets",
    group: "sandwiches-jackets",
    detail:
      "Freshly prepared tuna, chicken, ham or beef served with crisp salad and your choice of dressing.",
  },
  {
    id: "jacket-potatoes",
    name: "Jacket Potatoes",
    category: "Sandwiches & Jackets",
    group: "sandwiches-jackets",
    detail:
      "Filled to order with garden vegetables, prawn Marie Rose, chicken, tuna and sweetcorn, or bacon and cheese melt.",
  },
  {
    id: "daily-specials",
    name: "Daily Specials",
    category: "Specials & Ice Cream",
    group: "specials-icecream",
    detail:
      "Changing kitchen specials cooked fresh Tuesday to Sunday, available to enjoy in the diner or to take away.",
  },
  {
    id: "mauds-ice-cream",
    name: "Maud's Ice Cream",
    category: "Specials & Ice Cream",
    group: "specials-icecream",
    detail:
      "Scooped in vanilla, chocolate, strawberry, Belgian choc chip and mint choc chip.",
  },
];

export const dinerHighlights = [
  {
    title: "Walk-ins welcome, bookings for 6+",
    detail:
      "Drop in any time Tuesday to Sunday from 10:00am to 8:00pm for breakfast, lunch or dinner. Table bookings are taken for parties of six or more.",
  },
  {
    title: "Phone-in takeaways",
    detail:
      "Call 028 4483 2657 and choose the takeaway option to order hot meals and daily specials for collection on Downpatrick Street.",
  },
  {
    title: "Convenient village parking",
    detail:
      "On-street parking sits right outside on Downpatrick Street, with Market Square car park just a two-minute walk away.",
  },
];

export const ajMapMarkers = [
  { name: "Market Square Car Park (2 min walk)", lat: 54.3976, lon: -5.7628 },
  { name: "Tobar Mhuire (0.6 mi)", lat: 54.4018, lon: -5.7519 },
  { name: "Killyleagh (5.5 mi)", lat: 54.4013, lon: -5.6531 },
  { name: "Downpatrick (5.5 mi)", lat: 54.3279, lon: -5.7161 },
];
