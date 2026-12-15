import fs from "node:fs";
import { sourcePacks } from "../../src/site/data/designs.js";
import { inventory } from "../lib/design-inventory.mjs";
import { identity, evidence } from "../lib/business-match.mjs";

const read = p => fs.readFileSync(p, "utf8");
const json = p => JSON.parse(read(p));
const proposals = json(process.argv[2]).businesses;
const known = [];
function add(label, b) {
  known.push({ label, fields: identity(b) });
}
const owners = new Map();
for (const b of inventory()) {
  add(b.id, b);
  if (sourcePacks[b.id]) add(b.id, {slug: sourcePacks[b.id]});
  for (const r of b.routes) owners.set(r, b.id);
}
for (const slug of fs.readdirSync("archive/concepts")) {
  const { cut } = json("archive/concepts/" + slug + "/records.json");
  const source = cut["src/site/data/transformations.ts transformationCandidates"] ?? "";
  add("archive/" + slug, { slug, name: source.match(/name:\s*"([^"]+)"/)?.[1] ?? slug });
}
for (const slug of ["newcastle-dental","london-potters","hugh-anthony-interiors"]) add("study/" + slug, { slug, name: slug });
for (const b of json("src/site/data/businesses.json")) add("research/" + b.id, b);
for (const b of json("research/pipeline/verifications.json").records)
  add("verification/" + b.name, {...b, ...b.corrections});
for (const path of fs.globSync("research/demand/**/baseline.json")) {
  if (fs.realpathSync(path) === fs.realpathSync(process.argv[2])) continue;
  for (const b of json(path).businesses) add(b.slug, b);
}
for (const path of fs.globSync("research/demand/**/contact-verification.json")) {
  const approvals = json(path);
  if (!Array.isArray(approvals)) continue;
  for (const c of approvals) {
    if (c.slug && c.status === "accepted" && ["phones", "emails"].includes(c.kind))
      add(c.slug, { contact: c.value });
  }
}
for (const path of fs.globSync("research/demand/*wave*-shortlist.md")) {
  for (const line of read(path).split("\n")) {
    const id = owners.get(line.match(/\/for\/[\w-]+\//)?.[0]);
    if (id) add(id, { contact: line, website: line.match(/https?:\/\/[^\s|)]+/)?.[0],
      postcode: line.match(/BT\d{1,2}\s*\d[A-Z]{2}/i)?.[0] });
  }
}
// An optional local export supplements the imported CRM identities. No private fields are printed.
const crm = process.argv.indexOf("--crm");
if (crm > 0) for (const b of json(process.argv[crm+1])) add("CRM/" + b.id, b);

const decisions = ["improve", "alternative", "revisit", "distinct"];
for (const b of proposals) {
  const fields = identity(b), hits = new Map();
  for (const {label, fields: candidate} of known) {
    const matches = evidence(fields, candidate);
    if (matches.length) hits.set(label, new Set([...(hits.get(label) ?? []), ...matches]));
  }
  if (hits.size) {
    console.log(b.slug, ...Array.from(hits, ([key, reasons]) => key + " (" + [...reasons].join(", ") + ")"));
    const review = b.identity_review;
    if (!decisions.includes(review?.decision) || typeof review?.reason !== "string" || !review.reason.trim() || !hits.has(review?.match)) {
      console.error("Record identity_review with match, decision (" + decisions.join(", ") + ") and reason for " + b.slug);
      process.exitCode = 1;
    }
  }
  add("batch/" + b.slug, b);
}
