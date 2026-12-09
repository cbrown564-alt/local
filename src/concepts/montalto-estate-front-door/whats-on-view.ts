/* How a box-office listing reads to a visitor on a given day.

   Used twice with the same inputs: when the page is built, so the list is
   complete without scripting, and again in the browser, so a date that has
   passed since the last build drops away instead of lingering. */

export interface ShowDay {
  date: string;
  times: string[];
  available: number;
  soldOut: number;
}

export interface Show {
  id: string;
  name: string;
  venue: string;
  url: string;
  summary: string;
  days: ShowDay[];
}

export interface DayTickets {
  url: string;
  from: string;
  to: string;
  usualEntry: string;
  noSale: string[];
  soldOut: string[];
  entryExceptions: { date: string; entry: string }[];
}

export type ShowState = "available" | "limited" | "sold-out";

export interface ShowView {
  /** Two short lines for the date badge, e.g. "12–23" over "Dec". */
  badge: { top: string; bottom: string };
  when: string;
  state: ShowState;
  stateLabel: string;
  /** Set when some dates have gone: the first one still bookable. */
  next: string;
  /** Last day of the listing, for ordering and structured data. */
  first: string;
  last: string;
}

/** Today's date at the estate, as YYYY-MM-DD. */
export function londonDate(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

const asDate = (iso: string) => new Date(`${iso}T12:00:00Z`);

const part = (iso: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...options }).format(asDate(iso));

const dayOfMonth = (iso: string) => String(Number(iso.slice(8, 10)));
const monthLong = (iso: string) => part(iso, { month: "long" });
const monthShort = (iso: string) => part(iso, { month: "short" });
const sameMonth = (a: string, b: string) => a.slice(0, 7) === b.slice(0, 7);

/** "Fri 11 December" */
export const shortDay = (iso: string) => `${part(iso, { weekday: "short" })} ${dayOfMonth(iso)} ${monthLong(iso)}`;

/** "24 December" */
export const plainDay = (iso: string) => `${dayOfMonth(iso)} ${monthLong(iso)}`;

/** "12:00" becomes "12 noon", "18:00" becomes "6pm", "12:30" becomes "12:30pm". */
export function clock(time: string): string {
  const [hour, minute] = time.split(":").map(Number);
  if (hour === 12 && minute === 0) return "12 noon";
  const suffix = hour >= 12 ? "pm" : "am";
  const twelve = hour % 12 === 0 ? 12 : hour % 12;
  return minute === 0 ? `${twelve}${suffix}` : `${twelve}:${String(minute).padStart(2, "0")}${suffix}`;
}

const span = (first: string, last: string) =>
  sameMonth(first, last)
    ? `${dayOfMonth(first)} to ${plainDay(last)}`
    : `${plainDay(first)} to ${plainDay(last)}`;

const daysBetween = (first: string, last: string) =>
  Math.round((asDate(last).getTime() - asDate(first).getTime()) / 86_400_000) + 1;

export function describeShow(show: Show, today: string): ShowView | null {
  const days = show.days.filter((day) => day.date >= today);
  if (days.length === 0) return null;

  const first = days[0].date;
  const last = days[days.length - 1].date;
  const bookable = days.filter((day) => day.available > 0);

  let when: string;
  let badge: ShowView["badge"];
  if (days.length === 1) {
    const times = days[0].times.map(clock);
    const at = times.length === 1 ? `, ${times[0]}` : times.length === 2 ? `, ${times[0]} and ${times[1]}` : "";
    when = `${part(first, { weekday: "long" })} ${plainDay(first)}${at}`;
    badge = { top: dayOfMonth(first), bottom: monthShort(first) };
  } else {
    const everyDay = daysBetween(first, last) === days.length;
    const lead = everyDay ? "Daily" : `${days.length} dates`;
    when = everyDay && first === today ? `Daily until ${plainDay(last)}` : `${lead}, ${span(first, last)}`;
    badge = sameMonth(first, last)
      ? { top: `${dayOfMonth(first)}–${dayOfMonth(last)}`, bottom: monthShort(first) }
      : { top: `${dayOfMonth(first)} ${monthShort(first)}`, bottom: `to ${dayOfMonth(last)} ${monthShort(last)}` };
  }

  const someGone = days.some((day) => day.soldOut > 0);
  const state: ShowState = bookable.length === 0 ? "sold-out" : someGone ? "limited" : "available";
  const stateLabel = { "sold-out": "Sold out", limited: "Limited availability", available: "Tickets available" }[state];
  /* Only worth saying when the first date has gone and a later one has not. */
  const next = state === "limited" && bookable[0].date !== first ? `Next available ${shortDay(bookable[0].date)}` : "";

  return { badge, when, state, stateLabel, next, first, last };
}

/** What the box office says about general admission on one day. */
export function describeDayTickets(tickets: DayTickets, day: string, word: "today" | "tomorrow"): string {
  if (day < tickets.from || day > tickets.to) return "";
  if (tickets.noSale.includes(day)) return `No Trails & Gardens tickets are on sale for ${word}, ${plainDay(day)}.`;
  if (tickets.soldOut.includes(day)) return `Trails & Gardens tickets for ${word} have sold out.`;
  const entry = tickets.entryExceptions.find((exception) => exception.date === day)?.entry ?? tickets.usualEntry;
  return `On sale for ${word}. Entry ${entry}.`;
}
