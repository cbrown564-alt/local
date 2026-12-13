export const business = {
  name: "Mourne Fishbox",
  slug: "mourne-fishbox",
  town: "Kilkeel",
  address: "Kilkeel Harbour, County Down",
  email: "enquiries@mournefishbox.com",
  phone: "028 4176 4919",
  phoneHref: "tel:+442841764919",
  website: "https://www.mournefishbox.com/",
} as const;

export const options = [
  {
    name: "Daily Catch",
    portions: 10,
    price: 47,
    fish: "Cod, hake, haddock, salmon and mackerel or a substitute",
    url: "https://www.mournefishbox.com/product/daily-catch-fish-box-10-portions/",
  },
  {
    name: "Dinner for Two",
    portions: 8,
    price: 47.5,
    fish: "Halibut, salmon, cod and hake",
    url: "https://www.mournefishbox.com/product/dinner-for-two-box-8-portions/",
  },
  {
    name: "Salmon Box",
    portions: 10,
    price: 51.3,
    fish: "Salmon",
    url: "https://www.mournefishbox.com/product/salmon-box-10-portions/",
  },
] as const;
