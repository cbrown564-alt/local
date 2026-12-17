/** Run against an Astro preview of the production build. Exercises all 20
 * Wave 31 routes (/concepts/ at 390px and /for/ at 1280px). Uses local modal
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
    slug: "prep-house",
    alias: "prep-house-w31a",
    submit: "[data-ph-submit]",
    expectRecipient: "info@prephouse.co.uk",
    phone: "tel:+442844831837",
    fields: { "#ph-notes": "Weekly chilled pepper sauce batch for Crossgar butcher" },
    expectText: "Cooked Chilled Sauces",
  },
  {
    slug: "erth-engineering",
    alias: "erth-engineering-w31b",
    submit: "[data-ee-submit]",
    expectRecipient: "sales@erthengineering.co.uk",
    phone: "tel:+447803950333",
    fields: { "#ee-notes": "150hp tractor reseeding heavy Co Down grass pasture" },
    expectText: "Agriseeder",
  },
  {
    slug: "waring-bank",
    alias: "waring-bank-w31c",
    submit: "[data-wb-submit]",
    expectRecipient: "waringbank107@gmail.com",
    phone: "tel:+447745652126",
    fields: { "#wb-notes": "Early mountain breakfast before walking Rostrevor" },
    expectText: "Kilbroney Room",
  },
  {
    slug: "donard-bar",
    alias: "donard-bar-w31d",
    submit: "[data-db-submit]",
    expectRecipient: "info@donardbar.co.uk",
    phone: "tel:+442843722614",
    fields: { "#db-guests": "6", "#db-notes": "Sunday 5pm table for half-price pizzas and music" },
    expectText: "6 people",
  },
  {
    slug: "greenhill-ymca",
    alias: "greenhill-ymca-w31e",
    submit: "[data-gh-submit]",
    expectRecipient: "bookings@greenhill-ymca.org",
    phone: "tel:+442843723172",
    fields: { "#gh-notes": "Spring school residential with climbing and canoeing" },
    expectText: "Resource Centre",
  },
  {
    slug: "david-mcconkey-floral",
    alias: "david-mcconkey-w31f",
    submit: "[data-dm-submit]",
    expectRecipient: "info@davidmcconkey.co.uk",
    phone: "tel:+442897561117",
    fields: { "#dm-tables": "8", "#dm-notes": "Summer manor wedding with ivory roses" },
    expectText: "£1,460",
  },
  {
    slug: "scullion-and-green",
    alias: "scullion-and-green-w31g",
    submit: "[data-sg-submit]",
    expectRecipient: "mail@scullionandgreen.com",
    phone: "tel:+442844616411",
    fields: { "#sg-notes": "Residential conveyancing enquiry in Lecale" },
    expectText: "free initial 30-minute",
  },
  {
    slug: "masterson-opticians",
    alias: "masterson-opticians-w31h",
    submit: "[data-mo-submit]",
    expectRecipient: "mastersonopticians@outlook.com",
    phone: "tel:+442830262564",
    fields: { "#mo-notes": "Saturday morning frame styling and eye exam" },
    expectText: "FACE A FACE",
  },
  {
    slug: "kase-kilkeel",
    alias: "kase-kilkeel-w31i",
    submit: "[data-ka-submit]",
    expectRecipient: "engineering@kase.co.uk",
    phone: "tel:+442841762308",
    fields: { "#ka-notes": "Stainless packing line conveyor for Kilkeel plant" },
    expectText: "Conveyor Systems",
  },
  {
    slug: "ballycruttle-farm",
    alias: "ballycruttle-farm-w31j",
    submit: "[data-bf2-submit]",
    expectRecipient: "info@ballycruttlefarm.com",
    phone: "tel:+447738116580",
    fields: { "#bf2-coffee": "200", "#bf2-notes": "Thursday evening refill slot and beeswax wrap" },
    expectText: "£8.50",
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
  console.log(`Wave 31 E2E passed: ${cases.length * 2} routes verified.`);
} finally {
  await browser.close();
  localSrv?.server.close();
}
