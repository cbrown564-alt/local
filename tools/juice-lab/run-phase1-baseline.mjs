#!/usr/bin/env node
/**
 * Phase 1: Unconstrained Baseline across all 10 Wave 37 NMDDC businesses.
 * Zero aesthetic/layout/palette prescription — pure verified business substance
 * to observe Juice 1's natural creative gravity, trade breadth, and defaults.
 */
import fs from "node:fs";
import path from "node:path";
import { runJuice } from "./run-juice.mjs";
import { auditTargets } from "./audit-render.mjs";

const ROOT = process.cwd();
const data = JSON.parse(fs.readFileSync(path.join(ROOT, "tools/juice-lab/businesses.json"), "utf8"));

function buildBaselinePrompt(biz) {
  const contactLines = [
    `Address: ${biz.address}`,
    biz.phone ? `Phone: ${biz.phone}` : null,
    biz.email ? `Email: ${biz.email}` : null,
    `Hours: ${biz.hours}`,
  ].filter(Boolean);

  return [
    `Design a complete, standalone homepage for ${biz.name}, an independent ${biz.trade.toLowerCase()} business in ${biz.town}, County Down, Northern Ireland.`,
    ``,
    `What visitors come here to do:`,
    biz.customerJob,
    ``,
    `Verified facts about the business:`,
    ...biz.facts.map((f) => `- ${f}`),
    ``,
    `Practical details:`,
    ...contactLines.map((l) => `- ${l}`),
    ``,
    `Make the visual direction, typography, layout rhythm, and interactive details feel genuinely native to this specific County Down business and its customers.`,
  ].join("\n");
}

async function runPool(items, concurrency, worker) {
  const results = [];
  let idx = 0;
  async function next() {
    while (idx < items.length) {
      const i = idx++;
      results[i] = await worker(items[i], i);
    }
  }
  await Promise.all(Array.from({ length: concurrency }, next));
  return results;
}

const businesses = data.businesses;
const filterSlugs = process.argv.slice(2);
const selected = filterSlugs.length > 0 ? businesses.filter((b) => filterSlugs.includes(b.slug)) : businesses;

console.log(`Starting Phase 1 Baseline for ${selected.length} businesses (concurrency=4)...`);

const metas = await runPool(selected, 4, async (biz) => {
  const outMeta = path.join(ROOT, "tools/juice-lab/runs", biz.slug, "v1-baseline", "meta.json");
  if (fs.existsSync(outMeta) && !process.env.FORCE) {
    console.log(`SKIP (exists): ${biz.slug}/v1-baseline`);
    return JSON.parse(fs.readFileSync(outMeta, "utf8"));
  }
  console.log(`CALLING juice/juice-1 -> ${biz.slug}/v1-baseline ...`);
  try {
    const m = await runJuice({
      slug: biz.slug,
      variant: "v1-baseline",
      axis: "phase1-unconstrained-baseline",
      prompt: buildBaselinePrompt(biz),
    });
    console.log(
      `DONE ${biz.slug}/v1-baseline | ${(m.latencyMs / 1000).toFixed(1)}s | $${m.costUsd} | ${m.completionTokens} tok | ${m.tryjuiceImageCount} imgs | finish=${m.finishReason}`
    );
    return m;
  } catch (e) {
    console.error(`FAIL ${biz.slug}/v1-baseline:`, e.message);
    return { slug: biz.slug, variant: "v1-baseline", error: e.message };
  }
});

const targets = metas.filter((m) => !m.error).map((m) => ({ slug: m.slug, variant: "v1-baseline" }));
if (targets.length > 0) {
  console.log(`\nRunning Chromium render + forensic audit on ${targets.length} baseline runs...`);
  await auditTargets(targets);
}
console.log("\nPhase 1 complete!");
