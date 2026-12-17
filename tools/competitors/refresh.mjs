#!/usr/bin/env node
/**
 * Quarterly NI competitor refresh & FK-safe D1 SQL generator (GET-only).
 *
 * Usage:
 *   node tools/competitors/refresh.mjs --sql-only
 *       Regenerate research/competitors/d1-competitors.sql using FK-safe
 *       ON CONFLICT DO UPDATE statements (preserves manual competitor_notes).
 *
 *   node tools/competitors/refresh.mjs [--direct-only] [--limit 20] [--id slug] [--write]
 *       Politely GET-probe competitor homepages, compare HTTP status / final URL /
 *       stack markers / £ price mentions against ni-web-services-competitors.json,
 *       and write a review diff report. Pass --write to persist updated checked_date
 *       and regenerate d1-competitors.sql. Never executes against remote D1.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const DIR = path.join(ROOT, "research", "competitors");
const COMP_PATH = path.join(DIR, "ni-web-services-competitors.json");
const FP_PATH = path.join(DIR, "crm-platform-footprint.json");
const SQL_PATH = path.join(DIR, "d1-competitors.sql");

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const flagVal = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : null;
};

const sqlQuote = (v) =>
  v == null ? "NULL" : "'" + String(v).replaceAll("'", "''") + "'";

export function generateD1Sql(compData, fpData) {
  const today = compData.meta?.generated || new Date().toISOString().slice(0, 10);
  const lines = [
    `-- Additive D1 migration & seed for mournemade-crm (FK-safe ON CONFLICT DO UPDATE). Generated ${today} from ni-web-services-competitors.json`,
    "CREATE TABLE IF NOT EXISTS competitors (id TEXT PRIMARY KEY, name TEXT NOT NULL, domain TEXT UNIQUE NOT NULL, council_area TEXT, town TEXT, tier TEXT, threat TEXT, pricing_transparency TEXT, company_number TEXT, checked_date TEXT NOT NULL, profile TEXT NOT NULL);",
    "CREATE INDEX IF NOT EXISTS competitors_council ON competitors(council_area);",
    "CREATE INDEX IF NOT EXISTS competitors_threat ON competitors(threat);",
    "CREATE TABLE IF NOT EXISTS business_competitors (business_id TEXT NOT NULL REFERENCES businesses(id), competitor_id TEXT NOT NULL REFERENCES competitors(id), relation TEXT NOT NULL CHECK(relation IN ('credited_builder','platform','same_town','same_trade')), evidence TEXT, checked_date TEXT NOT NULL, PRIMARY KEY (business_id, competitor_id, relation));",
    "CREATE TABLE IF NOT EXISTS competitor_notes (competitor_id TEXT NOT NULL REFERENCES competitors(id), rev INTEGER NOT NULL, entry TEXT NOT NULL, PRIMARY KEY (competitor_id, rev));",
  ];

  const compIds = new Set();
  for (const c of compData.competitors || []) {
    compIds.add(c.id);
    const vals = [
      sqlQuote(c.id),
      sqlQuote(c.name),
      sqlQuote(c.domain),
      sqlQuote(c.council_area ?? null),
      sqlQuote(c.town ?? null),
      sqlQuote(c.tier ?? null),
      sqlQuote(c.threat_to_mourne_made ?? null),
      sqlQuote(c.pricing_transparency ?? null),
      sqlQuote(c.company_number ?? null),
      sqlQuote(c.checked_date || today),
      sqlQuote(JSON.stringify(c)),
    ].join(",");
    lines.push(
      `INSERT INTO competitors VALUES (${vals}) ON CONFLICT(id) DO UPDATE SET name=excluded.name,domain=excluded.domain,council_area=excluded.council_area,town=excluded.town,tier=excluded.tier,threat=excluded.threat,pricing_transparency=excluded.pricing_transparency,company_number=excluded.company_number,checked_date=excluded.checked_date,profile=excluded.profile;`,
    );
  }

  const fpDate = fpData?.generated || today;
  for (const r of fpData?.rows || []) {
    for (const cid of r.competitor_ids || []) {
      if (!compIds.has(cid)) continue;
      const evidence = `footer credit link on ${r.name} site`;
      lines.push(
        `INSERT INTO business_competitors VALUES (${sqlQuote(r.business_id)},${sqlQuote(cid)},'credited_builder',${sqlQuote(evidence)},${sqlQuote(fpDate)}) ON CONFLICT(business_id,competitor_id,relation) DO UPDATE SET evidence=excluded.evidence,checked_date=excluded.checked_date;`,
      );
    }
  }
  return lines.join("\n") + "\n";
}

function detectTech(html, headers) {
  const found = [];
  const add = (label) => {
    if (!found.includes(label)) found.push(label);
  };
  const h = html.toLowerCase();
  if (h.includes("wp-content") || h.includes("wp-includes")) add("WordPress");
  if (h.includes("woocommerce")) add("WooCommerce");
  if (h.includes("elementor")) add("Elementor");
  if (h.includes("et-db") || h.includes("divi")) add("Divi");
  if (h.includes("wpbakery") || h.includes("vc_row")) add("WPBakery");
  if (h.includes("cdn.shopify.com") || h.includes("shopify.theme")) add("Shopify");
  if (h.includes("static1.squarespace.com")) add("Squarespace");
  if (h.includes("wixstatic.com") || h.includes("wix.com")) add("Wix");
  if (h.includes("webflow")) add("Webflow");
  if (h.includes("craftcms") || h.includes("cpresources")) add("Craft CMS");
  if (h.includes("astro-island") || h.includes("data-astro-cid")) add("Astro");
  if (h.includes("__next_data__") || h.includes("/_next/")) add("Next.js");
  if ((headers.get("server") || "").toLowerCase().includes("cloudflare") || headers.get("cf-ray"))
    add("Cloudflare");
  return found;
}

async function probeOne(c) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const res = await fetch(c.url || `https://${c.domain}/`, {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "User-Agent": "MourneMade-MarketResearch/1.0 (+GET-only)",
        Accept: "text/html,application/xhtml+xml",
      },
    });
    const html = (await res.text()).slice(0, 120000);
    const tech = detectTech(html, res.headers);
    const priceHits = [...new Set([...html.matchAll(/£\s*[0-9][0-9,]*(?:\s*\/\s*mo(?:nth)?)?/gi)].map((m) => m[0].replace(/\s+/g, " ")))].slice(0, 5);
    return {
      status: res.status,
      finalUrl: res.url,
      tech,
      priceHits,
    };
  } catch (err) {
    return {
      status: "fetch_failed",
      finalUrl: c.final_url || c.url,
      tech: [],
      priceHits: [],
      error: err.name || "Error",
    };
  } finally {
    clearTimeout(timeout);
  }
}

async function main() {
  const compData = JSON.parse(fs.readFileSync(COMP_PATH, "utf8"));
  const fpData = fs.existsSync(FP_PATH)
    ? JSON.parse(fs.readFileSync(FP_PATH, "utf8"))
    : null;

  if (flag("--sql-only")) {
    const sql = generateD1Sql(compData, fpData);
    fs.writeFileSync(SQL_PATH, sql, "utf8");
    console.log(
      `Regenerated ${path.relative(ROOT, SQL_PATH)} (${compData.competitors.length} competitors, FK-safe ON CONFLICT DO UPDATE).`,
    );
    return;
  }

  const today = new Date().toISOString().slice(0, 10);
  const directOnly = flag("--direct-only");
  const singleId = flagVal("--id");
  const limit = Number(flagVal("--limit") || 0);
  const write = flag("--write");

  let targets = compData.competitors;
  if (singleId) targets = targets.filter((c) => c.id === singleId);
  else if (directOnly)
    targets = targets.filter((c) => c.threat_to_mourne_made === "direct_local");
  if (limit > 0) targets = targets.slice(0, limit);

  console.log(`Probing ${targets.length} NI providers (GET-only)…`);
  const changes = [];
  const concurrency = 4;
  let idx = 0;

  async function worker() {
    while (idx < targets.length) {
      const c = targets[idx++];
      const res = await probeOne(c);
      const prevStatus = c.live_status;
      const statusChanged = String(prevStatus) !== String(res.status);
      const prevTech = new Set(c.own_site_tech || []);
      const addedTech = res.tech.filter((t) => !prevTech.has(t));
      const newPrices = !c.published_pricing && res.priceHits.length > 0;

      if (statusChanged || addedTech.length || newPrices) {
        changes.push({
          id: c.id,
          name: c.name,
          domain: c.domain,
          prevStatus,
          status: res.status,
          addedTech,
          priceHits: res.priceHits,
          hadPricing: Boolean(c.published_pricing),
        });
      }
      if (write) {
        c.live_status = res.status;
        c.final_url = res.finalUrl;
        c.checked_date = today;
        if (res.tech.length) {
          c.own_site_tech = [...new Set([...(c.own_site_tech || []), ...res.tech])];
        }
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, worker));

  const reportLines = [
    `# Competitor refresh diff · ${today}`,
    "",
    `Probed **${targets.length}** providers (GET-only). **${changes.length}** flagged for review.`,
    "",
    "| Provider | Domain | Status | New stack markers | £ mentions (review) |",
    "|---|---|---|---|---|",
    ...changes.map(
      (ch) =>
        `| ${ch.name} (\`${ch.id}\`) | ${ch.domain} | ${ch.prevStatus} → ${ch.status} | ${ch.addedTech.join(", ") || "—"} | ${!ch.hadPricing && ch.priceHits.length ? ch.priceHits.join("; ") : "—"} |`,
    ),
    "",
  ];
  const reportPath = path.join(DIR, `refresh-diff-${today}.md`);
  fs.writeFileSync(reportPath, reportLines.join("\n"), "utf8");
  console.log(`Wrote review report: ${path.relative(ROOT, reportPath)} (${changes.length} changes).`);

  if (write) {
    compData.meta = { ...(compData.meta || {}), last_refreshed: today };
    fs.writeFileSync(COMP_PATH, JSON.stringify(compData, null, 2) + "\n", "utf8");
    fs.writeFileSync(SQL_PATH, generateD1Sql(compData, fpData), "utf8");
    console.log("Updated ni-web-services-competitors.json and regenerated d1-competitors.sql.");
  }
}

if (import.meta.url === `file://${process.argv[1].replaceAll("\\", "/")}` || process.argv[1]?.endsWith("refresh.mjs")) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
