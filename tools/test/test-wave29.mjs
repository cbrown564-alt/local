/** Run against an Astro preview of the production build. Exercises all 20
 * Wave 29 routes (/concepts/ at 390px and /for/ at 1280px). Uses local modal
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
    slug: "rooney-fish",
    alias: "rooney-fish-w29a",
    submit: "[data-rf-submit]",
    expectRecipient: "sales@rooneyfish.com",
    phone: "tel:+442841763071",
    fields: { "#rf-notes": "Weekly hospitality order from Kilkeel Harbour" },
    expectText: "-100°C",
  },
  {
    slug: "kiltariff-hall",
    alias: "kiltariff-hall-w29b",
    submit: "[data-kh-submit]",
    expectRecipient: "info@kiltariffhall.co.uk",
    phone: "tel:+447793021609",
    fields: { "#kh-guests": "2", "#kh-nights": "2", "#kh-notes": "Red Kite walk with Shelagh" },
    expectText: "£240",
  },
  {
    slug: "the-garden-room",
    alias: "garden-room-w29c",
    submit: "[data-gr-submit]",
    expectRecipient: "hello@thegardenroomcafe.co.uk",
    phone: null,
    fields: { "#gr-guests": "4", "#gr-notes": "Saturday sunroom Afternoon Tea" },
    expectText: "£130.00",
  },
  {
    slug: "oceanauts-diving",
    alias: "oceanauts-diving-w29d",
    submit: "[data-od-submit]",
    expectRecipient: "info@oceanautsdiving.com",
    phone: "tel:+447479051453",
    fields: { "#od-notes": "First dive experience on Carlingford Lough" },
    expectText: "38 Springfield Road",
  },
  {
    slug: "quoile-yacht-club",
    alias: "quoile-yacht-club-w29f",
    submit: "[data-qyc-submit]",
    expectRecipient: "info@quoileyachtclub.com",
    phone: "tel:+447795152430",
    fields: { "#qyc-nights": "3", "#qyc-vessel": "32ft cruising sloop" },
    expectText: "£60",
  },
  {
    slug: "sir-hans-sloane-centre",
    alias: "hans-sloane-w29g",
    submit: "[data-shs-submit]",
    expectRecipient: "elizabeth@sirhanssloanecentre.co.uk",
    phone: "tel:+447896254153",
    fields: { "#shs-hours": "3", "#shs-group": "14 craft workshop attendees" },
    expectText: "£75",
  },
  {
    slug: "fletcher-architects",
    alias: "fletcher-architects-w29h",
    submit: "[data-fa-submit]",
    expectRecipient: "info@fletcherarchitects.co.uk",
    phone: "tel:+442843778710",
    fields: { "#fa-notes": "PPS21 rural replacement dwelling near Castlewellan" },
    expectText: "Barry Fletcher",
  },
  {
    slug: "the-powerhouse-newry",
    alias: "powerhouse-newry-w29i",
    submit: "[data-ph-submit]",
    expectRecipient: "enquiries@thepowerhousenewry.com",
    phone: "tel:+447754071258",
    fields: { "#ph-notes": "60-minute pelvic health assessment enquiry" },
    expectText: "£120",
  },
  {
    slug: "byrne-monumental-works",
    alias: "byrne-monumental-w29j",
    submit: "[data-bmw-submit]",
    expectRecipient: "byrnemonumental@btconnect.com",
    phone: "tel:+442830800161",
    fields: { "#bmw-notes": "Antique granite headstone sketch for local parish" },
    expectText: "2D & 3D",
  },
  {
    slug: "shutterfly-ni",
    alias: "shutterfly-ni-w29k",
    submit: "[data-sf-submit]",
    expectRecipient: "hello@shutterflyni.co.uk",
    phone: "tel:+442843798222",
    fields: { "#sf-dims": "Bay window 2400x1500mm in Newcastle" },
    expectText: "50% deposit",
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
  console.log(`Wave 29 E2E passed: ${cases.length * 2} routes verified.`);
} finally {
  await browser.close();
  localSrv?.server.close();
}
