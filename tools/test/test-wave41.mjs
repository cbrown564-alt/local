/** Run against an Astro preview or built dist/ of the production site. Exercises all 20
 * Wave 41 routes (/concepts/ at 390px and /for/ at 1280px). Uses local modal
 * drafts only; never opens mail, calls a number, or submits a booking. */
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import puppeteer from "puppeteer-core";
import { findChrome } from "../lib/chrome.mjs";
import { projectRoot } from "../lib/public-slugs.mjs";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};

async function startDistServer() {
  const distDir = path.join(projectRoot, "dist");
  const server = http.createServer((req, res) => {
    const reqPath = decodeURIComponent((req.url || "/").split("?")[0]);
    let filePath = path.join(distDir, reqPath === "/" ? "index.html" : reqPath);
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, "index.html");
    }
    if (!fs.existsSync(filePath)) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }
    res.writeHead(200, { "Content-Type": MIME[path.extname(filePath)] || "application/octet-stream" });
    fs.createReadStream(filePath).pipe(res);
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  return { server, baseUrl: `http://127.0.0.1:${port}` };
}

const cases = [
  {
    slug: "cunningham-stone",
    alias: "cunningham-stone-w41a",
    submit: "[data-cs-submit]",
    expectRecipient: "info@cunninghamstone.com",
    phone: "tel:+442892810220",
    checks: [],
    fields: { "#cs-notes": "Two broken sandstone sills on a farmhouse" },
    expectText: "broken sandstone sills",
  },
  {
    slug: "kinelarty-pods",
    alias: "kinelarty-pods-w41b",
    submit: "[data-kp-submit]",
    expectRecipient: "stay@kinelartypods.com",
    phone: "tel:+447917368807",
    checks: ["#kp-campfire", "#kp-bbq2"],
    fields: { "#kp-nights": "3", "#kp-month": "July", "#kp-notes": "Two adults, two kids" },
    expectText: "£55",
  },
  {
    slug: "downeys-newry",
    alias: "downeys-newry-w41c",
    submit: "[data-dn-submit]",
    expectRecipient: "info@downeysnewry.com",
    phone: "tel:+442830262655",
    checks: [],
    fields: { "#dn-count": "2", "#dn-day": "Friday", "#dn-notes": "Nut allergy in the house" },
    expectText: "£50",
  },
  {
    slug: "runaway-irish-weddings",
    alias: "runaway-weddings-w41d",
    submit: "[data-rw-submit]",
    expectRecipient: "runawayirishweddings@gmail.com",
    phone: "tel:+447581307133",
    checks: [],
    fields: { "#rw-guests": "4", "#rw-month": "October", "#rw-notes": "Just our parents" },
    expectText: "from £1,500",
  },
  {
    slug: "hearty-farm-toys",
    alias: "hearty-farm-toys-w41e",
    submit: "[data-hf-submit]",
    expectRecipient: "santa.heartyfarmtoys@yahoo.co.uk",
    phone: "tel:+447733319260",
    checks: ["#hf-toy-0"],
    fields: { "#hf-notes": "Age 6, loves New Holland" },
    expectText: "BERG Buddy John Deere",
  },
  {
    slug: "rachel-bevan-architects",
    alias: "bevan-architects-w41f",
    submit: "[data-rb-submit]",
    expectRecipient: "bevanarchitects@gmail.com",
    phone: "tel:+442844830988",
    checks: [],
    fields: { "#rb-notes": "Roofless stone barn near Killyleagh" },
    expectText: "Roofless stone barn",
  },
  {
    slug: "hot-yoga-newry",
    alias: "hot-yoga-newry-w41g",
    submit: "[data-hy-submit]",
    expectRecipient: null,
    phone: "tel:+447476548184",
    checks: ["#hy-new"],
    fields: { "#hy-notes": "Weekday mornings" },
    expectText: "Weekday mornings",
  },
  {
    slug: "treeple",
    alias: "treeple-w41h",
    submit: "[data-tp-submit]",
    expectRecipient: "info@treeple.co.uk",
    phone: "tel:+442844218131",
    checks: [],
    fields: { "#tp-height": "15", "#tp-cut": "50", "#tp-count": "40", "#tp-notes": "Side gate only" },
    expectText: "Take off 7.5 m, leaving 7.5 m",
  },
  {
    slug: "the-animal-physio-ni",
    alias: "animal-physio-w41i",
    submit: "[data-ap-submit]",
    expectRecipient: "teresa@theanimalphysio-ni.com",
    phone: "tel:+447922168072",
    checks: [],
    fields: { "#ap-name": "Bramble", "#ap-notes": "Slow on the stairs" },
    expectText: "Bramble",
  },
  {
    slug: "susan-magee-millinery",
    alias: "susan-magee-w41j",
    submit: "[data-sm-submit]",
    expectRecipient: "susanmageemillinery@gmail.com",
    phone: "tel:+447765029765",
    checks: ["#sm-hair"],
    fields: { "#sm-date": "Early June", "#sm-notes": "Wide neckline" },
    expectText: "Early June",
  },
];

const localSrv = process.env.PREVIEW_URL ? null : await startDistServer();
const base = process.env.PREVIEW_URL || localSrv.baseUrl;

const browser = await puppeteer.launch({
  executablePath: findChrome(),
  args: process.env.CHROME_NO_SANDBOX ? ["--no-sandbox"] : [],
});

try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));

  for (const item of cases) {
    for (const [route, width] of [
      [`concepts/${item.slug}`, 390],
      [`for/${item.alias}`, 1280],
    ]) {
      await page.setViewport({ width, height: 844 });
      const response = await page.goto(`${base}/${route}/`, { waitUntil: "load" });
      assert.equal(response.status(), 200, `${route} status`);

      const robots = await page.$eval("meta[name=robots]", (m) => m.content);
      assert.match(robots, /noindex/, `${route} noindex`);

      const ogImg = await page.$eval('meta[property="og:image"]', (m) => m.content);
      assert.ok(ogImg.endsWith(`/og/${item.slug}.jpg`), `${route} og:image ${ogImg}`);

      const stats = await page.evaluate(async () => {
        const imgs = [...document.querySelectorAll("main img")];
        for (const img of imgs) {
          img.scrollIntoView({ behavior: "instant", block: "center" });
          if (!img.complete) {
            await new Promise((resolve) => {
              img.addEventListener("load", resolve, { once: true });
              img.addEventListener("error", resolve, { once: true });
              setTimeout(resolve, 4000);
            });
          }
        }
        window.scrollTo({ top: 0, behavior: "instant" });
        const loaded = imgs.filter((img) => img.complete && img.naturalWidth > 0);
        const sections = document.querySelectorAll("main section").length;
        const overflow = document.documentElement.scrollWidth - window.innerWidth;
        return { imgCount: imgs.length, loadedCount: loaded.length, sections, overflow };
      });
      assert.ok(stats.imgCount >= 2, `${route} expected >=2 images, got ${stats.imgCount}`);
      assert.equal(stats.loadedCount, stats.imgCount, `${route} all images loaded`);
      assert.ok(stats.sections >= 4, `${route} expected >=4 sections, got ${stats.sections}`);
      assert.equal(stats.overflow, 0, `${route} horizontal overflow ${stats.overflow}px at ${width}px`);

      if (item.phone) {
        const dockTel = await page.$eval('.mm-mobile-dock a[href^="tel:"]', (a) => a.getAttribute("href"));
        assert.equal(dockTel, item.phone, `${route} mobile dock tel`);
      }
      const dockCount = await page.$$eval(".mm-mobile-dock", (d) => d.length);
      assert.equal(dockCount, 1, `${route} expected one mobile dock, got ${dockCount}`);
      if (width < 600) {
        await page.evaluate(() => {
          const hero = document.querySelector("main > section:first-child");
          window.scrollTo({ top: hero.getBoundingClientRect().bottom + window.scrollY + 40, behavior: "instant" });
        });
        await page.waitForSelector(".mm-mobile-dock.is-visible", { timeout: 4000 });
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      }

      if (item.checks.length > 0) {
        await page.evaluate((checks) => {
          for (const sel of checks) {
            const el = document.querySelector(sel);
            if (!el) throw new Error(`Missing checkbox ${sel}`);
            if (!el.checked) el.click();
          }
        }, item.checks);
      }

      if (Object.keys(item.fields).length > 0) {
        await page.evaluate((fields) => {
          for (const [sel, val] of Object.entries(fields)) {
            const el = document.querySelector(sel);
            if (!el) throw new Error(`Missing control ${sel}`);
            el.value = String(val);
            el.dispatchEvent(new Event("input", { bubbles: true }));
            el.dispatchEvent(new Event("change", { bubbles: true }));
          }
        }, item.fields);
      }

      await page.click(item.submit);
      await page.waitForSelector(".mm-enquiry-dialog[open]", { timeout: 4000 });
      const previewText = await page.$eval("[data-enq-preview]", (el) => el.textContent || "");
      assert.ok(
        previewText.includes(item.expectText),
        `${route} modal should include "${item.expectText}" (got: ${previewText.slice(0, 180)})`,
      );
      const actionHref = await page.$eval("[data-enq-mail]", (a) => a.href);
      if (item.expectRecipient) {
        const mail = new URL(actionHref);
        assert.equal(mail.protocol, "mailto:", `${route} mailto protocol`);
        assert.equal(mail.pathname, item.expectRecipient, `${route} recipient ${item.expectRecipient}`);
      }
      if (item.phone) {
        assert.equal(await page.$eval("[data-enq-phone] a", (a) => a.getAttribute("href")), item.phone);
      }
      await page.keyboard.press("Escape");
      console.log("PASS", route);
    }
  }

  assert.deepEqual(errors, [], `Uncaught page errors: ${errors.join("; ")}`);
  console.log(`Wave 41 E2E passed: ${cases.length * 2} routes verified.`);
} finally {
  await browser.close();
  localSrv?.server.close();
}
