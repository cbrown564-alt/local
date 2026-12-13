/** Run against an Astro preview of the production build. Exercises all 20
 * Wave 20 routes (/concepts/ at 390px and /for/ at 1280px). Uses local modal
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
    slug: "feedwell-dog-food",
    alias: "feedwell-mill-w20a",
    submit: "[data-fw-submit]",
    expectRecipient: "info@feedwell.com",
    phone: "tel:+442843778765",
    fields: { "#fw-location": "Castlewellan" },
    expectText: "Castlewellan",
  },
  {
    slug: "eastcoast-seafoods",
    alias: "eastcoast-fish-w20b",
    submit: "[data-ec-submit]",
    expectRecipient: "028 4484 1196",
    expectHref: "tel:+442844841196",
    phone: "tel:+442844841196",
    fields: { "#ec-notes": "Two sides smoked salmon for Saturday" },
    expectText: "smoked salmon",
  },
  {
    slug: "good-craic-gifts",
    alias: "good-craic-w20c",
    submit: "[data-gcg-submit]",
    expectRecipient: "goodcraicgifts@gmail.com",
    phone: "tel:+447936977029",
    fields: { "#gcg-note": "Anniversary hamper for Rostrevor" },
    expectText: "Anniversary hamper",
  },
  {
    slug: "adrian-curran-guitars",
    alias: "curran-guitar-w20d",
    submit: "[data-acg-submit]",
    expectRecipient: "07799 771970",
    expectHref: "tel:+447799771970",
    phone: "tel:+447799771970",
    fields: {},
    expectText: "£",
  },
  {
    slug: "the-hub-newry",
    alias: "hub-newry-w20e",
    submit: "[data-thn-submit]",
    expectRecipient: "info@thehubnewry.com",
    phone: "tel:+442830260122",
    fields: { "#thn-note": "Two-person design studio tour next Tuesday" },
    expectText: "design studio",
  },
  {
    slug: "watsons-flowers",
    alias: "watsons-florist-w20f",
    submit: '#enquire button[type="submit"]',
    expectRecipient: "watsonsflowers@outlook.com",
    phone: "tel:+442897561444",
    fields: { "#wf-town": "Delivery to Saintfield", "#wf-sender": "Claire Boyd", "#wf-card": "With love from Ballynahinch" },
    expectText: "Saintfield",
  },
  {
    slug: "threadmark-newry",
    alias: "threadmark-w20g",
    submit: '#enquire button[type="submit"]',
    expectRecipient: "tanya1.hollywood@btinternet.com",
    phone: "tel:+442830849339",
    fields: { "#tm-name": "Mourne Agri Contracting", "#tm-notes": "Left chest crest on navy gilets" },
    expectText: "navy gilets",
  },
  {
    slug: "mourne-yoga",
    alias: "mourne-yoga-w20h",
    submit: '#enquire button[type="submit"]',
    expectRecipient: "mourneyogainfo@gmail.com",
    phone: "tel:+447966028249",
    fields: { "#my-name": "Aisling Byrne", "#my-notes": "First class for back mobility" },
    expectText: "Aisling Byrne",
  },
  {
    slug: "rostrevor-holidays",
    alias: "rostrevor-stays-w20i",
    submit: '#enquire button[type="submit"]',
    expectRecipient: "info@rostrevorholidays.com",
    phone: "tel:+447754709111",
    fields: { "#rh-name": "The Gallagher Family", "#rh-guests": "6", "#rh-nights": "4" },
    expectText: "Gallagher",
  },
  {
    slug: "accessorised-by-elite",
    alias: "elite-warrenpoint-w20j",
    submit: '#enquire button[type="submit"]',
    expectRecipient: "hello@accessorisedbyelite.com",
    phone: "tel:+442830317540",
    fields: { "#ae-name": "Sinead Keenan", "#ae-palette": "Sage green silk", "#ae-size": "UK 6" },
    expectText: "Sage green",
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
      assert.ok(previewText.includes(item.expectText), `${route} modal should include "${item.expectText}"`);
      if (item.expectHref) {
        const actionHref = await page.$eval("[data-enq-mail]", (a) => a.getAttribute("href"));
        assert.equal(actionHref, item.expectHref, `${route} phone-only modal action href`);
      } else {
        const mail = new URL(await page.$eval("[data-enq-mail]", (a) => a.href));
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
  console.log(`Wave 20 E2E passed: ${cases.length * 2} routes verified.`);
} finally {
  await browser.close();
  localSrv?.server.close();
}
