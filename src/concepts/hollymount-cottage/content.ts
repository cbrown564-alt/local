export const business = {
  name: "Hollymount Cottage",
  town: "Downpatrick",
  website: "https://www.hollymountcottage.com/",
  contact: "Ask about dates",
  href: "https://www.hollymountcottage.com/contact/",
  options: [
    {
      label: "The shore",
      text: "Pack a windproof layer for Murlough Beach. Check the tide and weather before setting off.",
      action: "Ask for local tips",
      url: "https://www.hollymountcottage.com/contact/",
    },
    {
      label: "The city",
      text: "Head into Downpatrick to see the stained glass and box pews at Down Cathedral. Check visiting times before you go.",
      action: "Down Cathedral",
      url: "https://downcathedral.org/",
    },
    {
      label: "Race day",
      text: "Check the fixture list at Downpatrick Racecourse before choosing your weekend.",
      action: "Race fixtures",
      url: "https://www.downpatrickracecourse.co.uk/all-fixtures",
    },
  ],
} as const;
