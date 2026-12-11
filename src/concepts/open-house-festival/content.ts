/* Open House Festival, Bangor. Facts are search-index verified against
   openhousefestival.com (about, court-house, walled-garden, ward-park,
   seaside-revival, visitor-information, volunteer pages and the volunteer
   handbook PDF) and cross-checked with CCNI / the 2024-25 trustees' report,
   Visit Ards and North Down and the National Lottery project listing,
   11 December 2026. Rulings live in the wave shortlist, not on the page:
   - No phone number: the only number (028 9148 2053) comes from tourism
     listings, not the charity's own pages. Email only.
   - No programme items or dates: the 2026 festival (1-31 August) and its
     Picnic in the Park Sundays have passed and no 2027 dates are published.
   - No venue-hire offer: no hire terms, rooms for hire or prices were found.
   - The volunteer coordinator's personal address is not used; info@ only. */

export const OHF_CONTACT = {
  businessName: "Open House Festival",
  legalName: "Open House Festival Limited",
  email: "info@openhousefestival.com",
  emailHref: "mailto:info@openhousefestival.com",
  venue: "The Court House",
  street: "16 Quay Street",
  town: "Bangor",
  postcode: "BT20 5ED",
  charity: "NIC103648",
  company: "NI042872",
  mapsHref: "https://www.google.com/maps/search/?api=1&query=The+Court+House+16+Quay+Street+Bangor+BT20+5ED",
};

export interface OhfVenue {
  id: string;
  name: string;
  kicker: string;
  image: { src: string; alt: string; caption: string; width: number; height: number };
  lead: string;
  facts: { label: string; text: string }[];
}

export const OHF_VENUES: OhfVenue[] = [
  {
    id: "court-house",
    name: "The Court House",
    kicker: "All year · 16 Quay Street",
    image: {
      src: "/media/concepts/open-house-festival/tickets-and-glass.svg",
      alt: "Illustration of two show tickets, a glass and a microphone on a wooden bar under festoon lights",
      caption: "Illustration: tickets and a glass on a bar",
      width: 800,
      height: 560,
    },
    lead:
      "Our own venue, on the seafront opposite the McKee Clock. Live music, comedy, film, theatre, spoken word, food and drink, with free and ticketed events through the year.",
    facts: [
      { label: "Seats or standing", text: "Shows here can be seated, standing or a mix of both. Each event listing says which." },
      { label: "The bar", text: "The Court House is fully licensed." },
      { label: "Parking", text: "There is plenty of cheap or free parking in Bangor city centre." },
      { label: "Access", text: "Nearly all our venues are fully accessible to wheelchair users. Get in touch about any access needs before you come." },
    ],
  },
  {
    id: "walled-garden",
    name: "The Walled Garden",
    kicker: "August · Bangor Castle",
    image: {
      src: "/media/concepts/open-house-festival/garden-canopy.svg",
      alt: "Illustration of a white stretch tent canopy over rows of chairs and a stage inside an old brick garden wall, with trees beyond",
      caption: "Illustration: a stretch tent in a walled garden",
      width: 800,
      height: 560,
    },
    lead:
      "Our summer stage in the Walled Garden at Bangor Castle. A stretch tent canopy covers the audience and the stage, so the rain should not stop the show.",
    facts: [
      { label: "Seats", text: "Events in the Walled Garden are unreserved seating, so come in good time for the spot you want." },
      { label: "Tickets", text: "Bring your ticket on your phone. We scan the QR code as you come in." },
      { label: "Parking", text: "The garden is well signposted, with free parking and an accessible space beside the front entrance." },
      { label: "Access", text: "If you have access needs, get in touch with us before the night." },
    ],
  },
  {
    id: "ward-park",
    name: "Picnic in the Park",
    kicker: "Summer Sundays · Ward Park",
    image: {
      src: "/media/concepts/open-house-festival/park-bandstand.svg",
      alt: "Illustration of a bandstand in a park on a sunny afternoon, with picnic blankets, a camping chair and a basket on the grass",
      caption: "Illustration: a bandstand on a summer Sunday",
      width: 800,
      height: 560,
    },
    lead:
      "Free Sunday afternoon music at the Ward Park Bandstand on Castle Street. No ticket needed. Bring a picnic, a blanket or a camping chair, and the suncream.",
    facts: [
      { label: "Start time", text: "The music starts at 3pm. Come about half an hour early if you want a spot near the front." },
      { label: "Food and drink", text: "Bring your own refreshments. Barbecues are not permitted." },
      { label: "Leave no trace", text: "Take your rubbish home to recycle, or use the recycling hub in the park." },
      { label: "Access", text: "The park has concrete paths, and there is an accessible area for anyone with particular needs. Accessible parking is on Park Drive and beside the Carnegie Library." },
    ],
  },
  {
    id: "seafront",
    name: "Seaside Revival",
    kicker: "On the seafront",
    image: {
      src: "/media/concepts/open-house-festival/vintage-car.svg",
      alt: "Illustration of a rounded vintage car in cream and coral, parked on a promenade with a striped awning behind it",
      caption: "Illustration: a vintage car on a promenade",
      width: 800,
      height: 560,
    },
    lead:
      "Our vintage festival celebrates Bangor in its heyday as a seaside resort, with a classic car and bike show, vintage stalls, music and dancing along the seafront.",
    facts: [
      { label: "Next date", text: "We have not announced the next Seaside Revival yet. Write to us and ask to hear when we do." },
      { label: "Where", text: "Along Bangor seafront, in the heart of the city." },
    ],
  },
];

/* Volunteer roles, in the handbook's own terms. The team-leader role is
   offered only to people who have volunteered with Open House before. */
export interface OhfRole {
  id: string;
  name: string;
  detail: string;
  experienced?: boolean;
}

export const OHF_ROLES: OhfRole[] = [
  {
    id: "front-of-house",
    name: "Front of house",
    detail: "Selling and collecting tickets, handing out wristbands and programmes, and helping anyone who has forgotten their ticket.",
  },
  {
    id: "stewarding",
    name: "Stewarding",
    detail: "Showing people to seats, bars, toilets, exits and first aid, keeping the venue safe and tidy, and reporting hazards to staff.",
  },
  {
    id: "set-up",
    name: "Set-up and tidy",
    detail: "Getting a venue ready before the doors open, seating, and litter picking once the crowd heads home.",
  },
  {
    id: "team-leader",
    name: "Team leader",
    detail: "Leading a team on the night. For volunteers who already have a festival with us behind them.",
    experienced: true,
  },
];

export const OHF_PARTS = [
  { id: "august", name: "The August festival", note: "A month of shows across Bangor" },
  { id: "court-house", name: "The Court House", note: "Shows through the year on Quay Street" },
  { id: "picnic", name: "Picnic in the Park", note: "Free Sunday afternoons in Ward Park" },
  { id: "revival", name: "Seaside Revival", note: "Our vintage day on the seafront" },
];

export const OHF_INTERESTS = ["Live music", "Comedy", "Books and spoken word", "Film", "Theatre", "Family days"];

export const OHF_DAYS = [
  { id: "mon", short: "Mon", name: "Monday" },
  { id: "tue", short: "Tue", name: "Tuesday" },
  { id: "wed", short: "Wed", name: "Wednesday" },
  { id: "thu", short: "Thu", name: "Thursday" },
  { id: "fri", short: "Fri", name: "Friday" },
  { id: "sat", short: "Sat", name: "Saturday" },
  { id: "sun", short: "Sun", name: "Sunday" },
];

export const OHF_TIMES = [
  { id: "day", name: "Daytime" },
  { id: "eve", name: "Evening" },
];

export const OHF_AUGUST_AMOUNTS = [
  "Not this August",
  "A shift or two",
  "About one shift a week",
  "Most weekends",
  "As much as you can use",
];

/* From the trustees' report for the year to 31 March 2025 (summer 2024). */
export const OHF_VOLUNTEER_YEAR = { label: "Summer 2024", volunteers: 100, shifts: 438, hours: 1696 };

export const OHF_STORY = [
  { year: "1999", title: "Founded in Belfast", body: "Open House began as a festival in Belfast." },
  { year: "2013", title: "Moved to Bangor", body: "We brought the festival to Bangor and made the seaside city our home." },
  { year: "2022", title: "The Court House opens", body: "The Victorian former bank and court on Quay Street opened its doors as our own venue in October 2022." },
  { year: "Today", title: "All year round", body: "A month-long festival every August, Seaside Revival, a year-round programme at the Court House, and one-off shows in Belfast." },
];

export const OHF_ENQUIRY_TOPICS = [
  "Volunteering",
  "Tickets for a show",
  "Access needs for an event",
  "The Court House",
  "Hearing about next August",
  "Something else",
];
