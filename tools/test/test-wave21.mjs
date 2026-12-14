/** Run against an Astro preview of the production build. Exercises all 20
 * Wave 21 routes (/concepts/ at 390px and /for/ at 1280px). Uses local modal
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
    slug: "jn-wine",
    alias: "jn-wine-w21a",
    submit: "[data-jn-submit]",
    expectRecipient: "shop@jnwine.com",
    phone: "tel:+442844830091",
    fields: { "#jn-notes": "Left-bank Bordeaux case for Crossgar" },
    expectText: "Bordeaux",
  },
  {
    slug: "hannaway-hilltown",
    alias: "hannaway-kitchens-w21b",
    submit: "[data-hh-submit]",
    expectRecipient: "info@hannawayhilltown.com",
    phone: "tel:+442840630737",
    fields: { "#hh-town": "Rathfriland" },
    expectText: "Rathfriland",
  },
  {
    slug: "enniskeen-country-house",
    alias: "enniskeen-house-w21c",
    submit: "[data-ek-submit]",
    expectRecipient: "info@enniskeenhotel.com",
    phone: "tel:+442843722392",
    fields: { "#ek-notes": "Two nights with Mourne Honey Afternoon Tea" },
    expectText: "Afternoon Tea",
  },
  {
    slug: "saint-patrick-centre",
    alias: "saint-patrick-w21d",
    submit: "[data-sp-submit]",
    expectRecipient: "info@saintpatrickcentre.com",
    phone: "tel:+442844619000",
    fields: { "#sp-visitors": "4", "#sp-notes": "Family visit plus Garden Cafe" },
    expectText: "£35.00",
  },
  {
    slug: "down-jewellers",
    alias: "down-jewellers-w21e",
    submit: "[data-dj-submit]",
    expectRecipient: "downjewellers@gmail.com",
    phone: "tel:+442844613395",
    fields: { "#dj-notes": "Shaped gold wedding band consultation" },
    expectText: "Shaped gold",
  },
  {
    slug: "mourne-archery",
    alias: "mourne-archery-w21f",
    submit: "[data-ma-submit]",
    expectRecipient: "info@mournearchery.co.uk",
    phone: "tel:+447519882372",
    fields: { "#ma-count": "6", "#ma-notes": "Saturday family shoot" },
    expectText: "£90",
  },
  {
    slug: "adam-annett-and-sons",
    alias: "adam-annett-w21g",
    submit: "[data-aa-submit]",
    expectRecipient: "adam@adamannett.co.uk",
    phone: "tel:+442841769996",
    fields: { "#aa-notes": "Evening valuation near Kilkeel harbour" },
    expectText: "Kilkeel harbour",
  },
  {
    slug: "cherry-cottage-garden-centre",
    alias: "cherry-cottage-w21h",
    submit: "[data-cc-submit]",
    expectRecipient: "028 4175 4911",
    expectHref: "tel:+442841754911",
    phone: "tel:+442841754911",
    fields: { "#cc-notes": "Evergreen hedging and 8x6 shed" },
    expectText: "Evergreen hedging",
  },
  {
    slug: "bellinis-newry",
    alias: "bellinis-newry-w21i",
    submit: "[data-bn-submit]",
    expectRecipient: "reception@bellinisnewry.com",
    phone: "tel:+442830833822",
    fields: { "#bn-guests": "8", "#bn-notes": "Saturday evening cocktails and dining" },
    expectText: "cocktails",
  },
  {
    slug: "saintfield-dental-care",
    alias: "saintfield-dental-w21j",
    submit: "[data-sd-submit]",
    expectRecipient: "saintfielddentalcare@gmail.com",
    phone: "tel:+442897519055",
    fields: { "#sd-notes": "Tuesday late evening new patient visit" },
    expectText: "Tuesday late evening",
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
  console.log(`Wave 21 E2E passed: ${cases.length * 2} routes verified.`);
} finally {
  await browser.close();
  localSrv?.server.close();
}
