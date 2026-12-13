/** Run against an Astro preview of the production build. Uses local drafts
 * only. Never opens mail, calls a number, or submits a booking. */
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
import puppeteer from "puppeteer-core";
import { findChrome } from "../lib/chrome.mjs";

const base = process.env.PREVIEW_URL || "http://127.0.0.1:4321";
const cases = [
  ["two-guys-coffee", "two-guys-t18c", { cups: 105, dose: 18, days: 6 }, "12 × 1 kg bags", ""],
  [
    "muddy-hands-pottery",
    "muddy-hands-m18p",
    { style: 2, colour: "Pink & blue <3" },
    "Gift card",
    "info@muddyhands.me",
  ],
  [
    "granite-podcast-studio",
    "granite-g18s",
    { format: 1, record: 2, edit: 1, voices: 4 },
    "£300 excluding VAT",
    "info@granitepodcaststudio.com",
    "tel:+442830442500",
  ],
  [
    "down-tents",
    "down-tents-d18m",
    { guests: 35, seats: 8 },
    "5 × 7 guests per table",
    "info@downtentstubs.com",
  ],
  [
    "slievenaman-goat-trail",
    "slievenaman-s18g",
    { trip: "At our school", adults: 4, kids: 28 },
    "32 visitors",
    "",
    "tel:+447792320936",
  ],
  [
    "castlescreen-farm",
    "castlescreen-c18f",
    { weight: 5, pack: 750 },
    "6 full packs of 750 g + 500 g left over",
    "hello@castlescreenfarm.co.uk",
    "tel:+447719807853",
  ],
  [
    "oakwood-glamping",
    "oakwood-o18k",
    { arrival: "2096-02-28", departure: "2096-03-01" },
    "2 nights",
    "info@oakwoodglamping.com",
    "tel:+447414828407",
  ],
  [
    "old-court-strangford",
    "old-court-o18w",
    { vows: 1, day: 63, later: 26 },
    "89 in the evening",
    "info@oldcourtstrangfordlough.co.uk",
  ],
  [
    "strangford-sailing-club",
    "strangford-s18c",
    { fleet: 3 },
    "no dedicated visitor moorings",
    "secretary@strangfordsailingclub.com",
  ],
  [
    "seahorse-polo",
    "seahorse-t18r",
    { activity: 1, riders: 4, boots: 2 },
    "£490 total",
    "seahorsepolo@gmail.com",
    "tel:+447784731929",
  ],
];
const browser = await puppeteer.launch({
  executablePath: findChrome(),
  args: process.env.CHROME_NO_SANDBOX ? ["--no-sandbox"] : [],
});
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const set = (values) =>
    page.evaluate((fields) => {
      for (const [id, v] of Object.entries(fields)) {
        const field = document.getElementById(id);
        field.value = String(v);
        field.dispatchEvent(new Event("input", { bubbles: true }));
      }
    }, values);
  const blocked = () => page.$eval("[data-review]", (b) => b.disabled);
  if (process.env.CAPTURE_DIR) mkdirSync(process.env.CAPTURE_DIR, { recursive: true });
  for (const [slug, alias, values, expected, email, phone] of cases) {
    for (const [route, width] of [
      [`concepts/${slug}`, 390],
      [`for/${alias}`, 1280],
    ]) {
      await page.setViewport({ width, height: 844 });
      const response = await page.goto(`${base}/${route}/`, { waitUntil: "load" });
      assert.equal(response.status(), 200, route);
      await page.waitForSelector("[data-review]", { visible: true, timeout: 5000 });
      assert.match(await page.$eval("meta[name=robots]", (m) => m.content), /noindex/);
      assert.ok(
        (await page.$eval('meta[property="og:image"]', (m) => m.content)).endsWith(`/og/${slug}.jpg`),
      );
      assert.ok(await page.$eval(".photo img", (img) => img.naturalWidth > 0));
      await page.evaluate(() => document.fonts.ready);
      if (process.env.CAPTURE_DIR && width === 390)
        await page.screenshot({ path: `${process.env.CAPTURE_DIR}/${slug}.jpg` });
      if (slug === "oakwood-glamping") {
        assert.equal(await blocked(), true);
        await set({ arrival: "2096-02-28", departure: "2096-02-27" });
        assert.equal(await blocked(), true);
        await set({ arrival: "2001-01-01", departure: "2001-01-03" });
        assert.equal(await blocked(), true);
      }
      if (slug === "granite-podcast-studio") {
        await set({ voices: 5 });
        assert.equal(await blocked(), true);
      }
      if (slug === "seahorse-polo") {
        await set({ riders: 2, boots: 3 });
        assert.equal(await blocked(), true);
        await set({ riders: 7, boots: 0 });
        assert.equal(await blocked(), true);
      }
      if (slug === "two-guys-coffee") {
        await set({ days: 8 });
        assert.equal(await blocked(), true);
      }
      await set(values);
      assert.equal(await blocked(), false, route);
      assert.ok((await page.$eval("output", (el) => el.textContent)).includes(expected), route);
      if (phone)
        assert.equal(
          await page.$eval('.mm-mobile-dock a[href^="tel:"]', (a) => a.getAttribute("href")),
          phone,
        );
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0, route);
      if (!email) {
        if (slug === "slievenaman-goat-trail") {
          const calendar = () => page.$eval("#enquire a[href*=book-online]", (a) => a.hidden);
          assert.equal(await calendar(), true);
          await set({ trip: "At Slievenaman" });
          assert.equal(await calendar(), false);
        } else {
          assert.ok(await page.$('#enquire a[href="https://www.twoguyscoffee.co.uk/pages/wholesale"]'));
        }
        // Keep the host clipboard untouched during the test.
        await page.evaluate(() =>
          Object.defineProperty(navigator, "clipboard", {
            value: {
              writeText: async (text) => {
                window.copied = text;
              },
            },
          }),
        );
        await page.click("[data-review]");
        await page.waitForFunction(
          () =>
            window.copied?.includes(" ") &&
            document.querySelector("[data-planner] [role=status]").innerText.includes("Copied"),
        );
        assert.ok(await page.evaluate((text) => window.copied.includes(text), expected));
      } else {
        await page.click("[data-review]");
        await page.waitForSelector(".mm-enquiry-dialog[open]", { timeout: 2500 });
        const mail = new URL(await page.$eval("[data-enq-mail]", (el) => el.href));
        assert.equal(mail.protocol, "mailto:");
        assert.equal(mail.pathname, email);
        assert.ok(mail.searchParams.get("body").includes(expected));
        if (phone) assert.equal(await page.$eval("[data-enq-phone] a", (a) => a.getAttribute("href")), phone);
        if (slug === "muddy-hands-pottery")
          assert.ok(mail.searchParams.get("body").includes("Pink & blue <3"));
        await page.keyboard.press("Escape");
      }
      assert.deepEqual(errors, []);
      console.log("PASS", route);
    }
  }
} finally {
  await browser.close();
}
