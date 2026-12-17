/** Run against an Astro preview or built dist/ of the production site. Exercises all 20
 * Wave 36 routes (/concepts/ at 390px and /for/ at 1280px). Uses local modal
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
    slug: "groupwork-coffee-roasters",
    alias: "groupwork-coffee-w36a",
    submit: "[data-gcr-submit]",
    expectRecipient: "hello@groupworkcoffee.com",
    phone: "tel:+442843725620",
    fields: { "#gcr-bags": "3", "#gcr-notes": "Wholebean espresso for Castlewellan collection" },
    expectText: "£36.00",
  },
  {
    slug: "papervale-trees",
    alias: "papervale-trees-w36b",
    submit: "[data-pvt-submit]",
    expectRecipient: "info@papervaletrees.com",
    phone: "tel:+442830850059",
    fields: { "#pvt-qty": "4", "#pvt-notes": "Sorbus Olympic Flame for Mourne foothills driveway" },
    expectText: "Rathfriland",
  },
  {
    slug: "slieve-gullion-getaways",
    alias: "slieve-gullion-getaways-w36c",
    submit: "[data-sgg-submit]",
    expectRecipient: "slievegulliongetaways@gmail.com",
    phone: "tel:+447713689393",
    fields: { "#sgg-nights": "2", "#sgg-notes": "Weekend stay near Killeavy Castle and Meigh" },
    expectText: "£200",
  },
  {
    slug: "the-oliver-restaurant",
    alias: "the-oliver-w36d",
    submit: "[data-olr-submit]",
    expectRecipient: null,
    phone: "tel:+442830447145",
    fields: { "#olr-guests": "6", "#olr-notes": "Friday evening rooftop terrace table on Mill Street" },
    expectText: "Mill Street",
  },
  {
    slug: "dunmore-off-road",
    alias: "dunmore-off-road-w36e",
    submit: "[data-dor-submit]",
    expectRecipient: "info@dunmoreoff-road.com",
    phone: "tel:+447747379910",
    fields: { "#dor-riders": "3", "#dor-notes": "Saturday morning enduro circuit and lower-yard warm-up" },
    expectText: "Ballynahinch",
  },
  {
    slug: "colum-lynch-photography",
    alias: "colum-lynch-photo-w36f",
    submit: "[data-clp-submit]",
    expectRecipient: "info@columlynchphotography.com",
    phone: "tel:+447793060992",
    fields: { "#clp-notes": "Architectural interiors and drone stills across South Down" },
    expectText: "South Down",
  },
  {
    slug: "hlb-mcgrady",
    alias: "hlb-mcgrady-w36g",
    submit: "[data-hlb-submit]",
    expectRecipient: null,
    phone: "tel:+442844616321",
    fields: { "#hlb-notes": "Year-end tax planning and audit consultation in Downpatrick" },
    expectText: "Downpatrick",
  },
  {
    slug: "feel-great-pilates",
    alias: "feel-great-pilates-w36h",
    submit: "[data-fgp-submit]",
    expectRecipient: "julie@feelgreatpilates.co.uk",
    phone: "tel:+447926761946",
    fields: { "#fgp-notes": "Monday 6pm Buff Bones trial on Newry Street Warrenpoint" },
    expectText: "Warrenpoint",
  },
  {
    slug: "kellys-warrenpoint",
    alias: "kellys-warrenpoint-w36i",
    submit: "[data-klw-submit]",
    expectRecipient: "retailenquiries@kellys-group.com",
    phone: "tel:+442841773674",
    fields: { "#klw-notes": "Sandtex masonry paint and Zinsser primer for Milltown East pickup" },
    expectText: "Warrenpoint",
  },
  {
    slug: "tony-patterson-sportsgrounds",
    alias: "tony-patterson-sports-w36j",
    submit: "[data-tps-submit]",
    expectRecipient: "info@tonypattersonsportsgrounds.com",
    phone: "tel:+442897510441",
    fields: { "#tps-notes": "All-weather synthetic pitch drainage and LED floodlighting in Saintfield" },
    expectText: "Saintfield",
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
        window.scrollTo(0, 0);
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
      } else if (item.phone) {
        assert.equal(actionHref, item.phone, `${route} phone-first action href`);
      }
      if (item.phone) {
        assert.equal(await page.$eval("[data-enq-phone] a", (a) => a.getAttribute("href")), item.phone);
      }
      await page.keyboard.press("Escape");
      console.log("PASS", route);
    }
  }

  assert.deepEqual(errors, [], `Uncaught page errors: ${errors.join("; ")}`);
  console.log(`Wave 36 E2E passed: ${cases.length * 2} routes verified.`);
} finally {
  await browser.close();
  localSrv?.server.close();
}
