/** Run against an Astro preview of the production build. Exercises all 20
 * Wave 28 routes (/concepts/ at 390px and /for/ at 1280px). Uses local modal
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
    slug: "mourne-luxury-glamping",
    alias: "mourne-glamping-w28a",
    submit: "[data-mg-submit]",
    expectRecipient: "mourneluxuryglamping@gmail.com",
    phone: null,
    fields: { "#mg-nights": "2", "#mg-notes": "Anniversary weekend facing Slieve Binnian" },
    expectText: "£300",
  },
  {
    slug: "murlough-house",
    alias: "murlough-house-w28b",
    submit: "[data-mh-submit]",
    expectRecipient: "info@murloughhouse.org",
    phone: "tel:+442843751480",
    fields: { "#mh-guests": "10", "#mh-notes": "Autumn fellowship retreat near Murlough Beach" },
    expectText: "10 guests",
  },
  {
    slug: "first-and-last-bar",
    alias: "first-and-last-w28c",
    submit: "[data-fl-submit]",
    expectRecipient: "info@firstandlastbar.com",
    phone: "tel:+442841752091",
    fields: { "#fl-group": "8", "#fl-notes": "Monday Traditional Session on The Square" },
    expectText: "Warrenpoint",
  },
  {
    slug: "mackins-newry",
    alias: "mackins-newry-w28d",
    submit: "[data-mk-submit]",
    expectRecipient: "info@mackinsnewry.com",
    phone: "tel:+442830266526",
    fields: { "#mk-qty": "2x 8ft 650kg Calf Creep Feeders", "#mk-notes": "Dublin Road collection" },
    expectText: "650kg",
  },
  {
    slug: "saintfield-physiotherapy",
    alias: "saintfield-physio-w28f",
    submit: "[data-sp-submit]",
    expectRecipient: "info@activehealthsolutions.co.uk",
    phone: "tel:+447876394647",
    fields: { "#sp-notes": "Sports knee assessment and 1:1 Pilates on Main Street" },
    expectText: "31 Main Street",
  },
  {
    slug: "tranquil-waters-spa",
    alias: "tranquil-waters-w28g",
    submit: "[data-tw-submit]",
    expectRecipient: "tranquilwatersdayspa6@gmail.com",
    phone: "tel:+442830250900",
    fields: { "#tw-notes": "Thursday evening Harley Hot Stone massage for two" },
    expectText: "Michelle Coulter",
  },
  {
    slug: "mcwhirter-the-jeweller",
    alias: "mcwhirter-jeweller-w28h",
    submit: "[data-mw-submit]",
    expectRecipient: "info@mcwhirterthejeweller.com",
    phone: "tel:+442830263032",
    fields: { "#mw-notes": "Engagement ring viewing with Ross on Saturday" },
    expectText: "64 Hill Street",
  },
  {
    slug: "idanceirish",
    alias: "idance-irish-w28i",
    submit: "[data-id-submit]",
    expectRecipient: "sales@idanceirish.com",
    phone: "tel:+442844831043",
    fields: { "#id-size": "UK Junior 4", "#id-notes": "Crossgar collection before Saturday feis" },
    expectText: "£25.99",
  },
  {
    slug: "robsons-family-karate",
    alias: "robsons-karate-w28j",
    submit: "[data-rk-submit]",
    expectRecipient: "info@rfkarate.com",
    phone: "tel:+447825748658",
    fields: { "#rk-students": "2", "#rk-notes": "Free trial for ages 5 and 9 in Newry" },
    expectText: "first class free",
  },
  {
    slug: "seamus-fitzsimons",
    alias: "seamus-fitzsimons-w28k",
    submit: "[data-sf-submit]",
    expectRecipient: "funeral@seamusfitzsimons.co.uk",
    phone: "tel:+442844612563",
    fields: { "#sf-notes": "Pre-paid funeral plan information request" },
    expectText: "£2,550",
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
      const mail = new URL(await page.$eval("[data-enq-mail]", (a) => a.href));
      assert.equal(mail.protocol, "mailto:", `${route} mailto protocol`);
      assert.equal(mail.pathname, item.expectRecipient, `${route} recipient ${item.expectRecipient}`);
      if (item.phone) {
        assert.equal(await page.$eval("[data-enq-phone] a", (a) => a.getAttribute("href")), item.phone);
      }
      await page.keyboard.press("Escape");
      console.log("PASS", route);
    }
  }

  assert.deepEqual(errors, [], `Uncaught page errors: ${errors.join("; ")}`);
  console.log(`Wave 28 E2E passed: ${cases.length * 2} routes verified.`);
} finally {
  await browser.close();
  localSrv?.server.close();
}
