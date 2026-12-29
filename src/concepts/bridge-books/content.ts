export const business = {
  name: "Bridge Books",
  town: "Dromore",
  address: "3 Bridge Street",
  contact: "028 9269 9899",
  href: "tel:+442892699899",
  website: "https://bridgebooksdromore.co.uk/",
  options: [
    {
      label: "A mystery",
      copy: "Pull a page-turner from Crime and Thriller.",
      action: "Browse crime",
      url: "https://bridgebooksdromore.co.uk/product-category/fiction/crime-and-thriller/",
    },
    {
      label: "A short read",
      copy: "Dip into a collection, one poem at a time.",
      action: "Browse poetry",
      url: "https://bridgebooksdromore.co.uk/product-category/poetry/",
    },
    {
      label: "A young reader",
      copy: "Explore the middle grade shelf for a new adventure.",
      action: "Middle grade fiction",
      url: "https://bridgebooksdromore.co.uk/product-category/middle-grade/",
    },
  ],
} as const;
