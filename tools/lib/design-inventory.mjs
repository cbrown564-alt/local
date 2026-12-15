import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { designsFor, outreach } from "../../src/site/data/designs.js";

const root = fileURLToPath(new URL("../../", import.meta.url));
export function inventory() {
  const businesses = JSON.parse(fs.readFileSync(root + "src/site/data/portfolio.json", "utf8"))
    .map(({ slug: id, name, town, trade, line, tile, built }) =>
      ({ id, name, town, trade, line, tile, built, designs: designsFor(id), routes: [] }));
  businesses.push({ id: "donard-veterinary", name: "Donard Veterinary Clinic", town: "Newcastle",
    trade: "Health & care", designs: [], routes: [] });
  const index = new Map(businesses.map(b => [b.id, b]));
  const dir = root + "src/pages/for/";
  for (const key of fs.readdirSync(dir)) {
    const source = fs.readFileSync(dir + key + "/index.astro", "utf8");
    const id = Object.keys(outreach).find(k => outreach[k].includes(key))
      ?? source.match(/concepts\/([^/]+)/)?.[1];
    if (!index.has(id)) throw Error("Unmatched demonstration " + key);
    index.get(id).routes.push("/for/" + key + "/");
  }
  for (const b of businesses) {
    b.route = outreach[b.id] ? "/for/" + outreach[b.id][0] + "/" : b.routes[0];
    if (!b.route || !b.routes.includes(b.route)) throw Error("Missing demonstration " + b.id);
    if (!b.designs.length) b.designs.push({ name: "Website", path: b.route, status: "unlisted" });
  }
  return businesses;
}

/** The usual outreach link is already visible on Records. Show each other design once. */
export function crmInventory() {
  return inventory().map(b => {
    const demo = b.designs.find(d => d.path === b.route)
      ?? b.designs.find(d => d.status === "gallery");
    return { ...b, demonstration: demo.name,
      designs: b.designs.filter(d => d !== demo && ["featured", "gallery", "unlisted"].includes(d.status)) };
  });
}
