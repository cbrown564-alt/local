export const business = {
  name: "Rodgers Fishing Tackle",
  town: "Newry",
  address: "Online orders",
  contact: "info@rodgersfishingtackle.com",
  href: "mailto:info@rodgersfishingtackle.com",
  website: "https://www.rodgersfishingtackle.com/",
  options: [
    {
      label: "Fly",
      copy: "Starting out? Look through the complete kits before picking separate pieces.",
      action: "Fly fishing kits",
      url: "https://rodgersfishingtackle.com/product-category/fly-rods/fly-fishing-kits/",
    },
    {
      label: "Coarse",
      copy: "Browse tackle for a day on the bank.",
      action: "Coarse tackle",
      url: "https://rodgersfishingtackle.com/product-category/coarse-sea-fishing/coarse/",
    },
    {
      label: "Sea",
      copy: "Pack for a trip to the coast.",
      action: "Sea tackle",
      url: "https://rodgersfishingtackle.com/product-category/coarse-sea-fishing/sea/",
    },
  ],
} as const;
