/** Run against an Astro preview of the production build. Uses local drafts
 * only. Never opens mail, calls a number, or submits a booking. */
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
import puppeteer from "puppeteer-core";
import { findChrome } from "../lib/chrome.mjs";

const base = process.env.PREVIEW_URL || "http://127.0.0.1:4321";
const cases = [
  ["lick-gelato", "lick-g17p", { serves: 16, days: 6 }, "96 servings", "info@lickgelato.com"],
  ["mourne-dew-distillery", "mourne-dew-d17w", { message: "A & B <3" }, "A & B <3", "lydia@mournedew.com"],
  ["hillen-architects", "hillen-h17a", { stage: 3 }, "Tender services", "info@hillenarchitects.com"],
  [
    "the-gadget-xchange",
    "gadget-x17d",
    { branch: 1 },
    "Newcastle desk",
    "info@gadgetxchange.co.uk",
    "tel:+442843219346",
  ],
  [
    "newcastle-community-cinema",
    "cinema-c17n",
    { hours: 2, event: 1 },
    "from £37.00",
    "bookings@newcastlecinema.org",
  ],
  [
    "mourne-fishbox",
    "fishbox-f17k",
    { box: 1, meals: 5 },
    "6 spare\n2 × Dinner for Two at £47.50 = £95.00",
    "enquiries@mournefishbox.com",
  ],
  [
    "newry-city-afc",
    "newry-city-a17f",
    { side: "Visiting team", fans: 601 },
    "Group exceeds stand capacity",
    "info@newrycityafc.co.uk",
  ],
  [
    "south-down-signs",
    "south-down-s17n",
    { wide: 300, high: 40, copy: "WWWWWWWWWW" },
    "1.20 m²",
    "sdsigns@live.co.uk",
  ],
  [
    "royal-county-down-golf-club",
    "royal-down-r17g",
    { links: 1, date: "2027-10-15" },
    "£300 green fees",
    "golf@royalcountydown.org",
    "tel:+442843723314",
  ],
  [
    "killeavy-castle-estate",
    "killeavy-k17t",
    { classic: 1, sparkling: 2 },
    "£125",
    "info@killeavycastle.com",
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
      if (slug === "royal-county-down-golf-club") {
        await set({ date: "2027-04-20" });
        assert.equal(await blocked(), false);
        await set({ links: 1 });
        assert.equal(await blocked(), true);
        await set({ date: "2027-10-16" });
        assert.equal(await blocked(), true);
      }
      if (slug === "killeavy-castle-estate") {
        await set({ classic: 0, sparkling: 0 });
        assert.equal(await blocked(), true);
        await set({ classic: 1, time: "16:00" });
        assert.equal(await blocked(), true);
        await set({ time: "15:45" });
      }
      if (slug === "mourne-dew-distillery") assert.equal(await blocked(), true);
      if (slug === "lick-gelato") {
        await set({ days: 8 });
        assert.equal(await blocked(), true);
      }
      await set(values);
      assert.equal(await blocked(), false, route);
      assert.ok((await page.$eval("output", (el) => el.textContent)).includes(expected), route);
      if (slug === "south-down-signs")
        assert.ok(
          await page.evaluate(
            () =>
              document.querySelector("#word").getComputedTextLength() <=
              document.querySelector("#panel").getBBox().width,
          ),
        );
      if (phone)
        assert.equal(
          await page.$eval('.mm-mobile-dock a[href^="tel:"]', (a) => a.getAttribute("href")),
          phone,
        );
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0, route);
      await page.click("[data-review]");
      await page.waitForSelector(".mm-enquiry-dialog[open]", { timeout: 2500 });
      const mail = new URL(await page.$eval("[data-enq-mail]", (el) => el.href));
      assert.equal(mail.protocol, "mailto:");
      assert.equal(mail.pathname, email);
      assert.ok(mail.searchParams.get("body").includes(expected));
      if (phone) assert.equal(await page.$eval("[data-enq-phone] a", (a) => a.getAttribute("href")), phone);
      await page.keyboard.press("Escape");
      assert.deepEqual(errors, []);
      console.log("PASS", route);
    }
  }
} finally {
  await browser.close();
}
