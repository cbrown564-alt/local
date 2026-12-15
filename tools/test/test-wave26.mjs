/** Run against pnpm preview. Supply playwright-core via NODE_PATH if installed outside the project. */
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { findChrome } from "../lib/chrome.mjs";

const { chromium } = createRequire(import.meta.url)("playwright-core");
const base = process.env.BASE_URL || "http://localhost:4321";
const cases = [
  [
    "golden-thread-gallery",
    "8ht3",
    async (page) => {
      await page.selectOption("#weekday", "Monday");
      assert.match(await page.innerText("output"), /Closed/);
      await page.selectOption("#weekday", "Saturday");
      assert.match(await page.innerText("output"), /16:00/);
    },
  ],
  [
    "beat-carnival",
    "b7kd",
    async (page) => {
      await page.getByText("Youth music", { exact: true }).click();
      assert.match(await page.getAttribute("details[open] a", "href"), /Youth%20music/);
      await page.locator("summary").last().click();
      assert.match(await page.innerText("details[open]"), /costumes/);
    },
  ],
  [
    "ni-opera",
    "9m4j",
    async (page) => {
      await page.locator("summary").nth(1).click();
      assert.match(await page.innerText("details[open]"), /cellos/);
      await page.locator("summary").last().click();
      assert.match(await page.innerText("details[open]"), /Escamillo/);
    },
  ],
  [
    "accidental-theatre",
    "q2s7",
    async (page) => {
      for (const [label, path] of [
        ["Online", "on-air"],
        ["In person", "whats-on"],
      ]) {
        await page.getByRole("button", { name: label }).click();
        assert.equal(
          await page.getAttribute("article:visible a", "href"),
          "https://accidentaltheatre.co.uk/" + path,
        );
      }
    },
  ],
  [
    "outburst-arts",
    "y6rv",
    async (page) => {
      await page.getByRole("button", { name: "Writing" }).click();
      assert.equal(await page.locator("article:visible h3").innerText(), "catflap");
      await page.getByRole("button", { name: "All", exact: true }).click();
      assert.equal(await page.locator("article:visible").count(), 3);
    },
  ],
];

const browser = await chromium.launch({ executablePath: findChrome() });
try {
  for (const [slug, token, exercise] of cases) {
    for (const [width, path] of [
      [390, "concepts/" + slug],
      [1280, "for/" + slug + "-" + token],
    ]) {
      const page = await browser.newPage({ viewport: { width, height: 844 }, reducedMotion: "reduce" });
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.setDefaultTimeout(7500);
      assert.equal((await page.goto(base + "/" + path + "/")).status(), 200);
      assert.match(await page.getAttribute("meta[name=robots]", "content"), /noindex/);
      if (process.env.CAPTURE && width === 390)
        await page.screenshot({ path: process.env.CAPTURE + "/" + slug + ".jpg", fullPage: true });
      await exercise(page);
      assert.deepEqual(errors, []);
      console.log("PASS", path);
      await page.close();
    }
  }
} finally {
  await browser.close();
}
