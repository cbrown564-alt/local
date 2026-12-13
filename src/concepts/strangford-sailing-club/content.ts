export const business = {
  name: "Strangford Sailing Club",
  slug: "strangford-sailing-club",
  town: "Strangford",
  address: "Seafront Road, Castleward Estate, Strangford BT30 7LR",
  email: "secretary@strangfordsailingclub.com",
  phone: "",
  phoneHref: "",
  website: "https://strangfordsailingclub.com/",
} as const;

export const options = [
  {
    name: "Junior sailing",
    guide: "Toppers, Lasers and Optimists",
    ask: "Which training dates and entry requirements should we look at?",
  },
  {
    name: "Adult racing",
    guide: "Flying Fifteens and RS 400s sail year round",
    ask: "How can I get involved with club racing?",
  },
  {
    name: "Cruising",
    guide: "the cruiser fleet sails beyond the lough",
    ask: "Who can tell me about joining a cruise?",
  },
  {
    name: "Visiting by water",
    guide: "no dedicated visitor moorings. Check landing arrangements ahead of time",
    ask: "Could you advise on access and clubhouse arrangements for a visit?",
  },
] as const;
