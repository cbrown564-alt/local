import assert from "node:assert/strict";
import fs from "node:fs";
import { inventory, crmInventory } from "../lib/design-inventory.mjs";
import { evidence, identity, normal } from "../lib/business-match.mjs";
import { publicDesigns, variants, outreach } from "../../src/site/data/designs.js";

const read = p => fs.readFileSync(p, "utf8");
const owners = inventory(), records = crmInventory();
const paths = new Set(), names = new Set();
const gallery = read("dist/gallery/index.html"), home = read("dist/index.html");
const archive = new Set(fs.readdirSync("archive/concepts"));
const active = fs.readdirSync("src/pages/concepts");
assert.equal(owners.length, active.length + 1);
assert.equal(new Set(owners.map(b => b.id)).size, owners.length);
for (const id of Object.keys(variants)) assert(active.includes(id), id);
const publicSources = new Set();
for (const b of owners) {
  if (active.includes(b.id)) {
    const source = read("src/pages/concepts/" + b.id + "/index.astro").match(/concepts\/([^"']+\.astro)/)?.[1];
    assert(source && !publicSources.has(source), "Missing or duplicate gallery source " + b.id);
    publicSources.add(source);
  }
  const name = normal(b.name) + "/" + normal(b.town);
  assert(!names.has(name), "Repeated business " + name);
  names.add(name);
  if (outreach[b.id]) assert.deepEqual(b.routes.slice().sort(), outreach[b.id].map(k => "/for/"+k+"/").sort());
  for (const route of b.routes) assert(fs.existsSync("dist" + route + "index.html"), route);
  for (const d of b.designs) {
    assert(!paths.has(d.path), d.path);
    paths.add(d.path);
    const file = "dist" + d.path + "index.html";
    if (d.status === "study") {
      assert(!fs.existsSync(file), "Published study " + d.path);
      continue;
    }
    const html = read(file);
    assert.match(html, /name="robots" content="noindex/, file);
    if (d.status === "unlisted") continue;
    assert(gallery.includes('href="' + d.path + '"'), d.path);
    if (d.status === "featured") assert(home.includes('href="' + d.path + '"'), d.path);
    for (const alt of publicDesigns(b.id)) if (alt.path !== d.path) assert(html.includes('href="' + alt.path + '"'), d.path);
    if (variants[b.id]) assert(!/href="\/(for|workbench)\//.test(html), "Private link on " + d.path);
  }
}
assert(!/href="\/(for|workbench)\//.test(gallery));
assert(!fs.existsSync("dist/workbench"));
assert.equal(records.flatMap(b => b.designs).some(d => d.status === "study"), false);
assert.equal(records.find(b=>b.id==="enniskeen-country-house").route, "/for/enniskeen-dysn/");
assert.equal(records.find(b=>b.id==="montalto-estate").route, "/for/montalto-estate-front-door/");
assert.deepEqual(evidence(identity({name:"NearyNógs", phone:"+44 28 4372 2392", website:"https://www.enniskeenhotel.co.uk/"}),
  identity({name:"Nearynogs", phone:"02843722392", website:"enniskeenhotel.co.uk"})), ["name","domain","phone"]);
assert.deepEqual(evidence(identity({town:"Newry"}),identity({town:"Newry"})), []);
assert.deepEqual(evidence(identity({phone:"028 4377 0714"}),identity({phone:"+44 28 4377 0714"})), ["phone"]);
console.log(owners.length, "businesses,", paths.size, "designs,", active.filter(k => archive.has(k)).length, "returned from archive");
