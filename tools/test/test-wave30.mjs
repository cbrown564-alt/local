/** Run against an Astro preview of the production build. Exercises all 20
 * Wave 30 routes (/concepts/ at 390px and /for/ at 1280px). Uses local modal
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
    slug: "bradfor-rostrevor",
    alias: "bradfor-w30a",
    submit: "[data-bf-submit]",
    expectRecipient: "sales@bradfor.co.uk",
    phone: "tel:+442841738835",
    fields: { "#bf-notes": "Cabin seat cover shipset RFQ for Rostrevor" },
    expectText: "Part 21",
  },
  {
    slug: "cranfield-bay-holiday-park",
    alias: "cranfield-bay-w30b",
    submit: "[data-cb-submit]",
    expectRecipient: "cranfieldbay@milneholidayparks.co.uk",
    phone: "tel:+442841765242",
    fields: { "#cb-notes": "Saturday morning Willerby viewing by the beach" },
    expectText: "Ricky & Catherine",
  },
  {
    slug: "blue-print-pizza",
    alias: "blue-print-pizza-w30c",
    submit: "[data-bp-submit]",
    expectRecipient: "info@blueprintpizza.com",
    phone: "tel:+442830250596",
    fields: { "#bp-guests": "6", "#bp-notes": "6:30pm family supper in Ballybot House" },
    expectText: "6 people",
  },
  {
    slug: "kellys-golf-centre",
    alias: "kellys-golf-w30d",
    submit: "[data-kg-submit]",
    expectRecipient: "enquiries@kellysgolfcentre.com",
    phone: "tel:+442841773247",
    fields: { "#kg-tier": "adult", "#kg-notes": "Year-round Par 3 membership enquiry" },
    expectText: "£180",
  },
  {
    slug: "orchard-violins",
    alias: "orchard-violins-w30e",
    submit: "[data-ov-submit]",
    expectRecipient: "orchardviolins@gmail.com",
    phone: "tel:+447707014352",
    fields: { "#ov-violin": "collin-mezin-1947", "#ov-notes": "Saturday morning two-hour fiddle trial" },
    expectText: "£4,950",
  },
  {
    slug: "gary-patterson-architects",
    alias: "gary-patterson-w30f",
    submit: "[data-gp-submit]",
    expectRecipient: "info@garypattersonarchitects.com",
    phone: "tel:+442844881863",
    fields: { "#gp-notes": "PPS21 replacement dwelling near Strangford" },
    expectText: "Woodlea Studio",
  },
  {
    slug: "haugh-dental-care",
    alias: "haugh-dental-w30g",
    submit: "[data-hd-submit]",
    expectRecipient: "haughdentalcare@outlook.com",
    phone: "tel:+442841764210",
    fields: { "#hd-notes": "New patient check-up at 8:00am" },
    expectText: "£50",
  },
  {
    slug: "turley-brothers",
    alias: "turley-brothers-w30i",
    submit: "[data-tb-submit]",
    expectRecipient: "info@turleybros.com",
    phone: "tel:+442830266421",
    fields: { "#tb-notes": "140m2 golden granite resin bound driveway" },
    expectText: "Sheepbridge",
  },
  {
    slug: "the-little-shop-of-plants",
    alias: "little-shop-of-plants-w30j",
    submit: "[data-ls-submit]",
    expectRecipient: "joanne@thelittleshopofplants.co.uk",
    phone: "tel:+447515906451",
    fields: { "#ls-workshop": "terrarium", "#ls-places": "2", "#ls-notes": "Weekend Newcastle Terrarium Workshop" },
    expectText: "£90",
  },
  {
    slug: "bennetts-jewellers",
    alias: "bennetts-jewellers-w30k",
    submit: "[data-bj-submit]",
    expectRecipient: "info@bennettsjewellers.co.uk",
    phone: null,
    fields: { "#bj-notes": "Private Hill Street solitaire viewing" },
    expectText: "27 Hill Street",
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
  console.log(`Wave 30 E2E passed: ${cases.length * 2} routes verified.`);
} finally {
  await browser.close();
  localSrv?.server.close();
}
