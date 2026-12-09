/**
 * What's on at Montalto Estate, from the estate's own box office.
 *
 * Ticketsolve publishes every listing as a public XML feed. This reads it and
 * writes src/concepts/montalto-estate-front-door/whats-on.json, the snapshot
 * the home and visit pages render: each event with its dates and whether they
 * are bookable or sold out, plus the days on which Trails & Gardens day
 * tickets are, and are not, on sale.
 *
 * The feed sends no cross-origin header, so a visitor's browser cannot read it
 * directly. On the estate's own host the same parsing belongs behind a small
 * cached endpoint; here it is a snapshot, refreshed by running this script,
 * and the pages say when it was taken.
 *
 * If the feed cannot be reached the existing snapshot is left alone and the
 * script still exits cleanly, so it is safe to run ahead of a build.
 *
 *   node tools/pipeline/sync-montalto-whats-on.mjs
 *   node tools/pipeline/sync-montalto-whats-on.mjs --from saved-feed.xml
 */

import fs from "node:fs";
import path from "node:path";

const FEED_URL = "https://montaltoestate.ticketsolve.com/shows.xml";
const root = path.resolve(import.meta.dirname, "..", "..");
const target = path.join(root, "src", "concepts", "montalto-estate-front-door", "whats-on.json");

/**
 * Listings the box office keeps for its own purposes rather than as dated
 * events: each has a single far-off, sold-out date that does not match what
 * the listing describes. Shown as they stand they would tell visitors a free
 * weekly run and a weekly offer had sold out.
 */
const PLACEHOLDER_SHOWS = new Map([
  ["873659559", "Parkrun: free and weekly, held against one placeholder date"],
  ["873661220", "Seniors' Discount Tuesday: a weekly offer held against one placeholder date"],
]);

/** The general admission listing. It becomes the day-ticket calendar, not an event. */
const DAY_TICKET_TAG = "trails";

const NAMED_ENTITIES = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "’", lsquo: "‘",
  rdquo: "”", ldquo: "“", ndash: "–", mdash: "—", hellip: "…", pound: "£", euro: "€",
  eacute: "é", Eacute: "É", egrave: "è", agrave: "à", uuml: "ü", ouml: "ö", deg: "°", frac12: "½",
};

const decodeEntities = (text) =>
  text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&([a-z0-9]+);/gi, (whole, name) => NAMED_ENTITIES[name] ?? whole);

const cdata = (text) => text.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1");

/** Every <tag>…</tag> block, as { attrs, body }. Tags in this feed never nest inside themselves. */
const blocks = (xml, tag) =>
  [...xml.matchAll(new RegExp(`<${tag}\\b([^>]*)>([\\s\\S]*?)</${tag}>`, "g"))].map((m) => ({
    attrs: m[1],
    body: m[2],
  }));

const without = (xml, tag) => xml.replace(new RegExp(`<${tag}\\b[^>]*>[\\s\\S]*?</${tag}>`, "g"), "");

const field = (xml, tag) => {
  const found = blocks(xml, tag)[0];
  return found ? decodeEntities(cdata(found.body)).trim() : "";
};

const attr = (attrs, name) => attrs.match(new RegExp(`${name}="([^"]*)"`))?.[1] ?? "";

/** The listing's own opening lines as plain text, cut at a sentence end. */
function summarise(descriptionHtml, limit = 170) {
  const plain = decodeEntities(cdata(descriptionHtml))
    .replace(/<[^>]+>/g, " ")
    /* An emoji often stands where a full stop would: keep the break it marks. */
    .replace(/(?:\p{Extended_Pictographic}|️|‍|[\u{1F3FB}-\u{1F3FF}])+/gu, "\u0001")
    .replace(/\s+/g, " ")
    .replace(/([.!?])\s*\u0001/g, "$1")
    .replace(/\s*\u0001\s*/g, ". ")
    .replace(/\s+([.,!?])/g, "$1")
    .trim();
  const sentences = plain.match(/[^.!?]+[.!?]+/g) ?? [plain];
  let out = "";
  for (const sentence of sentences) {
    const next = `${out} ${sentence.trim()}`.trim();
    if (out && next.length > limit) break;
    out = next;
    if (out.length > limit * 0.6) break;
  }
  if (out.length <= limit) return out;
  /* One long sentence: stop at the last whole word that fits. */
  return `${out.slice(0, limit).replace(/[\s,;:]+\S*$/, "")}…`;
}

/** "Entry 9:30am - 3pm" and "Entry 9:30am-12:00pm" both become "9:30am to 3pm"-style text. */
const entryWindow = (attribute) =>
  attribute
    .replace(/^entry\s*/i, "")
    .replace(/\s*-\s*/, " to ")
    .trim();

function parseFeed(xml) {
  const shows = [];
  let dayTickets = null;

  for (const venue of blocks(xml, "venue")) {
    const venueName = field(without(venue.body, "shows"), "name");

    for (const show of blocks(venue.body, "show")) {
      const id = attr(show.attrs, "id");
      const head = without(without(show.body, "events"), "images");
      const tags = blocks(head, "tag").map((t) => decodeEntities(cdata(t.body)).trim());

      const byDate = new Map();
      for (const event of blocks(show.body, "event")) {
        const start = field(event.body, "date_time_iso");
        const status = field(event.body, "status");
        const date = start.slice(0, 10);
        if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) continue;
        const day = byDate.get(date) ?? { date, times: [], available: 0, soldOut: 0, entry: "" };
        day.times.push(start.slice(11, 16));
        if (status === "available") day.available += 1;
        else day.soldOut += 1;
        day.entry ||= entryWindow(field(event.body, "event_attribute"));
        byDate.set(date, day);
      }
      const days = [...byDate.values()].sort((a, b) => a.date.localeCompare(b.date));
      if (days.length === 0) continue;

      if (tags.includes(DAY_TICKET_TAG)) {
        const onSale = days.filter((d) => d.available > 0);
        const entries = onSale.map((d) => d.entry).filter(Boolean);
        const usualEntry = mostCommon(entries);
        const dates = new Set(days.map((d) => d.date));
        dayTickets = {
          url: field(head, "url"),
          from: days[0].date,
          to: days.at(-1).date,
          usualEntry,
          /* Days inside the run with no ticket listed at all. */
          noSale: eachDate(days[0].date, days.at(-1).date).filter((d) => !dates.has(d)),
          soldOut: days.filter((d) => d.available === 0).map((d) => d.date),
          entryExceptions: onSale
            .filter((d) => d.entry && d.entry !== usualEntry)
            .map((d) => ({ date: d.date, entry: d.entry })),
        };
        continue;
      }

      if (PLACEHOLDER_SHOWS.has(id)) continue;

      shows.push({
        id,
        name: field(head, "name"),
        venue: venueName,
        url: field(head, "url"),
        summary: summarise(blocks(head, "description")[0]?.body ?? ""),
        days: days.map(({ date, times, available, soldOut }) => ({ date, times, available, soldOut })),
      });
    }
  }

  shows.sort((a, b) => a.days[0].date.localeCompare(b.days[0].date) || a.name.localeCompare(b.name));
  return { shows, dayTickets };
}

function mostCommon(values) {
  const counts = new Map();
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
  return [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "";
}

function eachDate(from, to) {
  const out = [];
  const cursor = new Date(`${from}T12:00:00Z`);
  const end = new Date(`${to}T12:00:00Z`);
  while (cursor <= end) {
    out.push(cursor.toISOString().slice(0, 10));
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }
  return out;
}

async function readFeed() {
  const fromIndex = process.argv.indexOf("--from");
  if (fromIndex !== -1) return fs.readFileSync(process.argv[fromIndex + 1], "utf8");
  const response = await fetch(FEED_URL, { headers: { accept: "application/xml" } });
  if (!response.ok) throw new Error(`Feed answered ${response.status}`);
  return response.text();
}

let xml;
try {
  xml = await readFeed();
} catch (error) {
  console.warn(`What's on: feed not reached (${error.message}). Snapshot left as it was.`);
  process.exit(0);
}

const { shows, dayTickets } = parseFeed(xml);
if (shows.length === 0 && !dayTickets) {
  console.warn("What's on: the feed held no listings. Snapshot left as it was.");
  process.exit(0);
}

const snapshot = { source: FEED_URL, fetchedAt: new Date().toISOString(), dayTickets, shows };
fs.writeFileSync(target, `${JSON.stringify(snapshot, null, 2)}\n`);

console.log(
  `What's on: ${shows.length} event${shows.length === 1 ? "" : "s"} written` +
    (dayTickets ? `, day tickets ${dayTickets.from} to ${dayTickets.to}.` : "."),
);
