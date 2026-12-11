/* Imagine! Belfast Festival of Ideas and Politics — typed facts and tool data.

   Wave 15 research (11 December 2026), search-index verified, not live-read:
   the organisation's own pages imaginebelfast.com/ (home), /about-the-festival/,
   /2027-call-for-events/, /the-2026-festival/, /festival-faqs/, /get-involved/,
   /contact-us/ and /im_news/all-change-at-imagine/, cross-checked with the
   Charity Commission NI record mirrored at opencharities.uk/ni/101004 and
   Companies House NI614137.

   Rulings recorded here (studio voice, code comments only):
   - 2027 call for events: form opened 16 October 2026 and closed 20 November
     2026; decisions by mid-December 2026. Today is 11 December 2026, so the
     guest page says the 2027 call has closed and collects interest for the
     next call. The homepage index extract still calls the call open; the call
     page's own dates win.
   - The next call's dates are not published. The festival says it publicises
     its call every autumn (the about page says "every October"; older calls
     ran into November), so the page says "autumn" and no date.
   - The email address on the contact page is masked in the index and is NOT
     reconstructed. The brief is copied for the visitor to send through the
     contact page; the mm:enquiry event carries no address.
   - The 07714 mobile number appears only in a third-party charity mirror, not
     on the festival's own pages: left off.
   - "We take no corporate funding" (get-involved) sits beside a request for
     sponsorship introductions (2027 call): both left off.
   - 2026 figures come from the festival's own post-festival page (133 events,
     366 speakers and performers, 56 venues, 64% free or pay what you can).
     Pre-festival "120+ / 50+" publicity is superseded, not contradicted.
   - Formats and the six 2027 themes are the call page's own lists. Audience
     choices are ours, offered as a form, not as a claim about the programme.
   - Partner terms: "as a starting point" partners receive net ticket income
     minus box office fees and a 10% commission (2027 call page). Quoted as a
     starting point only. */

export const IMB_CONTACT = {
  businessName: "Imagine! Belfast",
  fullName: "Imagine! Belfast Festival of Ideas and Politics",
  company: "Imagine Belfast Ltd",
  charityNo: "NIC101004",
  companyNo: "NI614137",
  address: ["46 Hill Street", "Belfast", "BT1 2LB"],
  contactPage: "https://imaginebelfast.com/contact-us/",
  director: "Mags White-O’Kane",
};

export const IMB_DATES = {
  edition: "13th",
  festival: "5–11 April 2027",
  callOpened: "16 October 2026",
  callClosed: "20 November 2026",
  decisions: "mid-December 2026",
  volunteerBy: "15 January 2027",
  firstFestival: "March 2015",
};

export const IMB_2026 = [
  { figure: "133", label: "events" },
  { figure: "366", label: "speakers and performers" },
  { figure: "56", label: "venues across Belfast" },
  { figure: "64%", label: "free or pay what you can" },
];

export interface ImbTheme {
  id: string;
  name: string;
  prompt: string;
}

/* The six themes the 2027 call "would particularly welcome", rendered as the
   questions they open. The call says the list is not fixed. */
export const IMB_THEMES: ImbTheme[] = [
  { id: "deliberative", name: "Deliberative democracy", prompt: "What would happen if we let citizens decide?" },
  { id: "justice", name: "Social justice and equity", prompt: "Who is this city working for, and who is it not?" },
  { id: "economics", name: "Economics", prompt: "What would an economy built for here look like?" },
  { id: "climate", name: "Climate action", prompt: "What are we prepared to change, and how fast?" },
  { id: "digital", name: "Digital futures and AI", prompt: "Who decides what the machines decide?" },
  { id: "culture", name: "The impact of arts and culture", prompt: "What does culture do for a place like ours?" },
];

export const IMB_FORMATS = [
  "Talk",
  "Debate",
  "Discussion",
  "Performance",
  "Exhibition",
  "Workshop",
  "Film screening",
  "Family activity",
] as const;

export const IMB_AUDIENCES = [
  { id: "everyone", label: "Anyone curious" },
  { id: "families", label: "Families and children" },
  { id: "young", label: "Young people" },
  { id: "community", label: "A particular community or neighbourhood" },
  { id: "practitioners", label: "People who work in the field" },
] as const;

export const IMB_SETTINGS = [
  { id: "belfast", label: "In person, in Belfast" },
  { id: "online", label: "Online" },
  { id: "hybrid", label: "Both: in the room and online" },
] as const;

export const IMB_TICKETS = [
  { id: "free", label: "Free" },
  { id: "pwyc", label: "Pay what you can" },
  { id: "ticketed", label: "Ticketed" },
] as const;

export const IMB_ACCESS = [
  { id: "stepfree", label: "Step-free access" },
  { id: "loop", label: "Hearing loop" },
  { id: "bsl", label: "BSL interpretation" },
  { id: "captions", label: "Live captions or subtitles" },
  { id: "quiet", label: "A quiet space or relaxed format" },
  { id: "seating", label: "Accessible seating" },
] as const;

export const IMB_VENUE_NEEDS = [
  { id: "own", label: "We have a venue in mind" },
  { id: "help", label: "We need help finding a venue" },
  { id: "na", label: "Online only, no venue needed" },
] as const;

export const IMB_CALL_STEPS = [
  {
    when: "Autumn",
    title: "The call opens",
    body: "We publish a call for events and invite ideas from individuals, groups and organisations.",
  },
  {
    when: "While the call is open",
    title: "You send an idea",
    body: "Ideas come in through our event submission form, read alongside our open call guidelines.",
  },
  {
    when: "By mid-December",
    title: "We decide",
    body: "Our committee takes shortlisted ideas forward. For 2027, final decisions are made by mid-December.",
  },
  {
    when: "Festival week",
    title: "The festival",
    body: "A week of events in venues across Belfast and online, most of them free or pay what you can.",
  },
];

export const IMB_PARTNER_OFFER = [
  "We can help find a venue for your event.",
  "We take care of festival marketing and ticketing.",
  "As a starting point, we pay partners the net income from tickets sold for their events, minus box office fees and a 10% commission.",
];

export const IMB_EXPECT = [
  {
    title: "Creative and imaginative",
    body: "Engaging, thought-provoking, and something people will remember.",
  },
  {
    title: "Affordable",
    body: "As financially accessible as possible. Please consider free or pay what you can tickets.",
  },
  {
    title: "Accessible and inclusive",
    body: "Open to the public and as fully accessible as you can make it.",
  },
  {
    title: "In Belfast, or online",
    body: "Every event takes place in the festival week, as a public event in Belfast, online, or both.",
  },
];

export const IMB_FAQ = [
  {
    q: "Do I need a ticket?",
    a: "Yes. All our events are open to the public and the vast majority are free. Book through our festival listings or Eventbrite. There is no box office, so tickets are booked online.",
  },
  {
    q: "How do free tickets work?",
    a: "Free events are first come, first served. You can add an optional donation when you book, which helps us run future festivals.",
  },
  {
    q: "What about access?",
    a: "We try to be as accessible as possible. Please tell us your requirements when you book. We offer a free personal assistant ticket for disabled people who need essential assistance.",
  },
  {
    q: "Where do events happen?",
    a: "In venues across the city, with some events online and some hybrid, so you can join from wherever you are.",
  },
];

export const IMB_INVOLVED = [
  {
    id: "volunteer",
    title: "Volunteer with the festival team",
    body: "Help us run the week. We are also looking for people to help with photography, filming and social media.",
    note: `Send an expression of interest by ${IMB_DATES.volunteerBy}.`,
  },
  {
    id: "fundraise",
    title: "Host a fundraiser",
    body: "We always need help with fundraising. Could you or your organisation host a fundraising event for the festival?",
    note: "Tell us what you have in mind.",
  },
  {
    id: "donate",
    title: "Give what you can",
    body: "Donations, no matter how small, keep most of our events free. You can also add a donation when you book a free ticket.",
    note: "Donations are taken securely by PayPal.",
  },
];
