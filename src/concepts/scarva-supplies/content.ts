export const business = {
  name: "Scarva",
  town: "Banbridge",
  website: "https://www.scarva.com/",
  contact: "Shop clays",
  href: "https://www.scarva.com/en/Clays/c-9.aspx",
  options: [
    {
      label: "No kiln",
      text: "Choose a non-firing clay for decorative pieces. Follow the drying instructions on the pack.",
      action: "Non-firing clay",
      url: "https://www.scarva.com/en/Non-Firing-Clays/c-580.aspx",
    },
    {
      label: "Earthenware",
      text: "Check the firing range of both clay and glaze against the programme your studio uses.",
      action: "Earthenware",
      url: "https://www.scarva.com/en/Earthenware-Clays/c-627.aspx",
    },
    {
      label: "Stoneware",
      text: "Match the clay to the final firing temperature. Test the shrinkage before making a set.",
      action: "Stoneware",
      url: "https://www.scarva.com/en/Stoneware-Clays/c-628.aspx",
    },
  ],
} as const;
